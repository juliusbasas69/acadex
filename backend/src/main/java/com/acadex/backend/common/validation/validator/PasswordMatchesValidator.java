package com.acadex.backend.common.validation.validator;

import java.util.Objects;

import com.acadex.backend.common.constant.MessageConstant;
import com.acadex.backend.common.validation.PasswordMatches;
import com.acadex.backend.dto.request.UserRequestDto;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class PasswordMatchesValidator
        implements ConstraintValidator<PasswordMatches, UserRequestDto> {

    @Override
    public boolean isValid(
            UserRequestDto request,
            ConstraintValidatorContext context) {

        if (request == null) {
            return true;
        }

        // Don't validate if both are null (use @NotBlank for create)
        if (request.password() == null && request.confirmPassword() == null) {
            return true;
        }

        if (!Objects.equals(request.password(), request.confirmPassword())) {

            context.disableDefaultConstraintViolation();

            context.buildConstraintViolationWithTemplate(
                    MessageConstant.PASSWORDS_DO_NOT_MATCH)
                   .addPropertyNode("password")
                   .addConstraintViolation();

            return false;
        }

        return true;
    }
}
