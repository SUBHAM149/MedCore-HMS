
package com.medcore.hms.validation;

import java.util.regex.Pattern;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class PhoneNumberValidator
        implements ConstraintValidator<ValidPhoneNumber, String> {

    private static final Pattern PHONE_PATTERN =
            Pattern.compile("^\\+?[1-9]\\d{9,14}$");

    @Override
    public boolean isValid(
            String phoneNumber,
            ConstraintValidatorContext context) {

        if (phoneNumber == null || phoneNumber.isBlank()) {
            return true;
        }

        return PHONE_PATTERN.matcher(phoneNumber).matches();
    }
}
