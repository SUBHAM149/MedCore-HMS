
package com.medcore.hms.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

public final class PasswordUtil {

    private static final PasswordEncoder PASSWORD_ENCODER =
            new BCryptPasswordEncoder();

    private PasswordUtil() {
        // Prevent object creation
    }

    public static String encodePassword(String password) {
        return PASSWORD_ENCODER.encode(password);
    }

    public static boolean matchesPassword(
            String rawPassword,
            String encodedPassword) {

        return PASSWORD_ENCODER.matches(
                rawPassword,
                encodedPassword
        );
    }
}
