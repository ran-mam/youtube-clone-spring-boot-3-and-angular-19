package com.back.test.dto.req;

import jakarta.validation.constraints.Size;

public record ChangePasswordReq(
        @Size(min=4, max = 8, message = "old password must be between 4 and 8 characters")
        String oldPassword,

        @Size(min=4, max = 8, message = "old password must be between 4 and 8 characters")
        String newPassword,

        @Size(min=4, max = 8, message = "old password must be between 4 and 8 characters")
        String confirmPassword) 
        {}
