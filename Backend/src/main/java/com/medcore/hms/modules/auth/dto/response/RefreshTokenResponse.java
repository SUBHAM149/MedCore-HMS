
package com.medcore.hms.modules.auth.dto.response;

public class RefreshTokenResponse {

    private String accessToken;
    private String refreshToken;
    private String tokenType;
    private String message;

    public RefreshTokenResponse() {
    }

    public RefreshTokenResponse(
            String accessToken,
            String refreshToken,
            String tokenType,
            String message) {

        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.tokenType = tokenType;
        this.message = message;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public void setAccessToken(String accessToken) {
        this.accessToken = accessToken;
    }

    public String getRefreshToken() {
        return refreshToken;
    }

    public void setRefreshToken(String refreshToken) {
        this.refreshToken = refreshToken;
    }

    public String getTokenType() {
        return tokenType;
    }

    public void setTokenType(String tokenType) {
        this.tokenType = tokenType;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
