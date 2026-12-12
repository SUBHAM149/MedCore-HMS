
package com.medcore.hms.modules.auth.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.auth.dto.request.LoginRequest;
import com.medcore.hms.modules.auth.dto.request.RegisterRequest;
import com.medcore.hms.modules.auth.dto.response.AuthResponse;
import com.medcore.hms.modules.refreshtoken.entity.RefreshToken;
import com.medcore.hms.modules.refreshtoken.service.RefreshTokenService;
import com.medcore.hms.modules.role.entity.Role;
import com.medcore.hms.modules.role.enums.RoleName;
import com.medcore.hms.modules.role.repository.RoleRepository;
import com.medcore.hms.modules.user.entity.User;
import com.medcore.hms.modules.user.enums.UserStatus;
import com.medcore.hms.modules.user.repository.UserRepository;
import com.medcore.hms.security.JwtTokenProvider;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final RefreshTokenService refreshTokenService;

    public AuthService(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtTokenProvider jwtTokenProvider,
            RefreshTokenService refreshTokenService) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtTokenProvider = jwtTokenProvider;
        this.refreshTokenService = refreshTokenService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "Email is already registered");
        }

        // Find default PATIENT role
        Role patientRole = roleRepository.findByName(RoleName.PATIENT)
                .orElseThrow(() -> new IllegalStateException(
                        "PATIENT role not found. Please create the role first."));

        User user = new User();

        user.setFirstName(request.getFirstName().trim());
        user.setLastName(request.getLastName().trim());
        user.setEmail(email);
        user.setPhoneNumber(request.getPhoneNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setStatus(UserStatus.ACTIVE);

        // Assign PATIENT role
        user.setRole(patientRole);

        User savedUser = userRepository.save(user);

        return generateAuthResponse(
                savedUser, "Registration successful");
    }

    public AuthResponse login(LoginRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        email,
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return generateAuthResponse(user, "Login successful");
    }

    private AuthResponse generateAuthResponse(
            User user, String message) {

        String accessToken =
                jwtTokenProvider.generateToken(user.getEmail());

        RefreshToken refreshToken =
                refreshTokenService.createRefreshToken(user);

        return new AuthResponse(
                accessToken,
                refreshToken.getToken(),
                "Bearer",
                user.getId(),
                user.getEmail(),
                message
        );
    }
}
