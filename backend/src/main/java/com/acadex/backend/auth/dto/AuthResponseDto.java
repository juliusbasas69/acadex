package com.acadex.backend.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponseDto {

    private String encrpytedId;
	
	private String email;
	
	private String role;

	private String fullName;
	
	private String token;
}
