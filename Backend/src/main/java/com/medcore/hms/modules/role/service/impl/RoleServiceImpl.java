
package com.medcore.hms.modules.role.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.exception.DuplicateResourceException;
import com.medcore.hms.exception.ResourceNotFoundException;
import com.medcore.hms.modules.role.dto.request.RoleRequest;
import com.medcore.hms.modules.role.dto.response.RoleResponse;
import com.medcore.hms.modules.role.entity.Role;
import com.medcore.hms.modules.role.mapper.RoleMapper;
import com.medcore.hms.modules.role.repository.RoleRepository;
import com.medcore.hms.modules.role.service.RoleService;

@Service
@Transactional
public class RoleServiceImpl implements RoleService {

    private final RoleRepository roleRepository;
    private final RoleMapper roleMapper;

    public RoleServiceImpl(
            RoleRepository roleRepository,
            RoleMapper roleMapper) {

        this.roleRepository = roleRepository;
        this.roleMapper = roleMapper;
    }

    @Override
    public RoleResponse createRole(RoleRequest request) {

        if (roleRepository.existsByName(request.getName())) {
            throw new DuplicateResourceException(
                    "Role already exists: " + request.getName());
        }

        Role role = new Role();

        role.setName(request.getName());
        role.setDescription(request.getDescription());
        role.setStatus(Status.ACTIVE);

        Role savedRole = roleRepository.save(role);

        return roleMapper.toResponse(savedRole);
    }

    @Override
    @Transactional(readOnly = true)
    public RoleResponse getRoleById(Long id) {

        Role role = findRoleById(id);

        return roleMapper.toResponse(role);
    }

    @Override
    @Transactional(readOnly = true)
    public List<RoleResponse> getAllRoles() {

        return roleRepository.findAll()
                .stream()
                .map(roleMapper::toResponse)
                .toList();
    }

    @Override
    public RoleResponse updateRole(Long id, RoleRequest request) {

        Role role = findRoleById(id);

        if (roleRepository.existsByNameAndIdNot(request.getName(), id)) {
            throw new DuplicateResourceException(
                    "Role already exists: " + request.getName());
        }

        role.setName(request.getName());
        role.setDescription(request.getDescription());

        Role updatedRole = roleRepository.save(role);

        return roleMapper.toResponse(updatedRole);
    }

    @Override
    public void deleteRole(Long id) {

        Role role = findRoleById(id);

        role.setStatus(Status.INACTIVE);

        roleRepository.save(role);
    }

    private Role findRoleById(Long id) {

        return roleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Role not found with ID: " + id));
    }
}
