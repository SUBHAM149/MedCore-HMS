
package com.medcore.hms.modules.user.service.impl;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.exception.DuplicateResourceException;
import com.medcore.hms.exception.ResourceNotFoundException;
import com.medcore.hms.modules.user.dto.request.UserRequest;
import com.medcore.hms.modules.user.dto.response.UserResponse;
import com.medcore.hms.modules.user.entity.User;
import com.medcore.hms.modules.user.enums.UserStatus;
import com.medcore.hms.modules.user.mapper.UserMapper;
import com.medcore.hms.modules.user.repository.UserRepository;
import com.medcore.hms.modules.user.service.UserService;
import com.medcore.hms.modules.role.entity.Role;
import com.medcore.hms.modules.role.enums.RoleName;
import com.medcore.hms.modules.role.repository.RoleRepository;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final RoleRepository roleRepository;

    public UserServiceImpl(
            UserRepository userRepository,
            UserMapper userMapper,
            PasswordEncoder passwordEncoder,
            RoleRepository roleRepository) {

        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
        this.roleRepository = roleRepository;
    }

    @Override
    public UserResponse createUser(UserRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new DuplicateResourceException(
                    "User already exists with email: " + email);
        }

        RoleName roleName = request.getRoleName() != null
                ? request.getRoleName()
                : RoleName.PATIENT;

        Role role = findRoleByName(roleName);

        User user = new User();

        user.setFirstName(request.getFirstName().trim());
        user.setLastName(request.getLastName().trim());
        user.setEmail(email);
        user.setPhoneNumber(request.getPhoneNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setStatus(UserStatus.ACTIVE);
        user.setRole(role);

        User savedUser = userRepository.save(user);

        return userMapper.toResponse(savedUser);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getUserById(Long id) {

        User user = findUserById(id);

        return userMapper.toResponse(user);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }

    @Override
    public UserResponse updateUser(Long id, UserRequest request) {

        User user = findUserById(id);

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmailAndIdNot(email, id)) {
            throw new DuplicateResourceException(
                    "Email already belongs to another user: " + email);
        }

        user.setFirstName(request.getFirstName().trim());
        user.setLastName(request.getLastName().trim());
        user.setEmail(email);
        user.setPhoneNumber(request.getPhoneNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        if (request.getRoleName() != null) {
            user.setRole(findRoleByName(request.getRoleName()));
        }

        User updatedUser = userRepository.save(user);

        return userMapper.toResponse(updatedUser);
    }

    @Override
    public void deleteUser(Long id) {

        User user = findUserById(id);
        user.setStatus(UserStatus.INACTIVE);
        userRepository.save(user);
    }

    private Role findRoleByName(RoleName roleName) {

        return roleRepository.findByName(roleName)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Role not found: " + roleName));
    }

    private User findUserById(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "User not found with ID: " + id));
    }
}
