package com.acadex.backend.auth.service;

import org.springframework.stereotype.Service;

import com.acadex.backend.auth.dto.LoginRequestDto;
import com.acadex.backend.auth.dto.AuthResponseDto;

@Service
public interface AuthService {
    
    //public void registerUser(RegisterRequest request);

	public AuthResponseDto login(LoginRequestDto request) throws Exception ;
}