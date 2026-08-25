package com.acadex.backend.dto.request;

import static com.acadex.backend.common.constant.MessageConstant.*;

import com.acadex.backend.common.validation.PasswordMatches;
import com.acadex.backend.common.validation.group.CreateValidationGroup;
import com.acadex.backend.common.validation.group.EditValidationGroup;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

// @PasswordMatches(
//     groups={CreateValidationGroup.class, EditValidationGroup.class},
//     message = PASSWORDS_DO_NOT_MATCH
// )
public record StudentRequestDto(
    
    @NotBlank(
        message = FIRST_NAME_REQUIRED, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Size(
        max = 12, 
        message = FIRST_NAME_MAX_LENGTH, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    String firstName,

    @NotBlank(
        message = FAMILY_NAME_REQUIRED, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Size(
        max = 12, 
        message = FAMILY_NAME_MAX_LENGTH, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    String familyName,

    @NotBlank(
        message = EMAIL_REQUIRED, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Email(
        message = EMAIL_INVALID, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Size(
        max = 50, 
        message = FAMILY_NAME_MAX_LENGTH, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    String email,

    @NotBlank(
        message = PASSWORD_REQUIRED, 
        groups={CreateValidationGroup.class})
    @Size(
        max = 16, 
        message = PASSWORD_MAX_LENGTH, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Size(
        min = 8, 
        message = PASSWORD_MIN_LENGTH, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Pattern(
        regexp = "^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]+$", 
        message = PASSWORD_ALPHANUMERIC, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    String password,

    @NotBlank(
        message = CONFIRM_PASSWORD_REQUIRED, 
        groups={CreateValidationGroup.class})
    @Size(
        max = 16, 
        message = CONFIRM_PASSWORD_MAX_LENGTH, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Size(
        min = 8, 
        message = PASSWORD_MIN_LENGTH, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    @Pattern(
        regexp = "^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]+$", 
        message = PASSWORD_ALPHANUMERIC, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    String confirmPassword,

    @NotBlank(
        message = ROLE_REQUIRED, 
        groups={CreateValidationGroup.class, EditValidationGroup.class})
    String role
) {
}
