package com.acadex.backend.auth.dto;

public record LoginRequestDto(

    String email,
    String password
) {
}
