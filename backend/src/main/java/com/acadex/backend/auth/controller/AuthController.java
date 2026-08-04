package com.acadex.backend.auth.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.acadex.backend.auth.dto.LoginRequestDto;
import com.acadex.backend.auth.dto.AuthResponseDto;
import com.acadex.backend.auth.service.AuthService;
import com.acadex.backend.dto.response.ErrorResponseDto;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService authService;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto request){
        try{
            AuthResponseDto response = authService.login(request);

            return ResponseEntity
                .status(HttpStatus.OK)
                .body(response);

        }catch(Exception e){

            return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body(new ErrorResponseDto(
                    e.getMessage()
                ));
        }
    }

    @PostMapping("/logout")
    public void logout(){
        
    }
}

