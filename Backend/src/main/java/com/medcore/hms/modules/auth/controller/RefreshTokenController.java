
package com.medcore.hms.modules.auth.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.medcore.hms.modules.auth.dto.request.RefreshTokenRequest;
import com.medcore.hms.modules.auth.dto.response.RefreshTokenResponse;
import com.medcore.hms.modules.refreshtoken.entity.RefreshToken;
import com.medcore.hms.modules.refreshtoken.service.RefreshTokenService;
import com.medcore.hms.security.JwtTokenProvider;

@RestController
@RequestMapping("/api/v1/auth")
public class RefreshTokenController {

    private final RefreshTokenService refreshTokenService;
    private final JwtTokenProvider jwtTokenProvider;

    public RefreshTokenController(
            RefreshTokenService refreshTokenService,
            JwtTokenProvider jwtTokenProvider) {

        this.refreshTokenService = refreshTokenService;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<RefreshTokenResponse> refreshToken(
            @Valid @RequestBody RefreshTokenRequest request) {

        RefreshToken refreshToken =
                refreshTokenService.findByToken(
                        request.getRefreshToken()
                );

        refreshTokenService.verifyExpiration(refreshToken);

        String newAccessToken =
                jwtTokenProvider.generateToken(
                        refreshToken.getUser().getEmail()
                );

        return ResponseEntity.ok(
                new RefreshTokenResponse(
                        newAccessToken,
                        refreshToken.getToken(),
                        "Bearer",
                        "Access token refreshed successfully"
                )
        );
    }
}
