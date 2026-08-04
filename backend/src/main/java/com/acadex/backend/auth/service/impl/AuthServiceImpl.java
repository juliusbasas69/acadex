package com.acadex.backend.auth.service.impl;

import static com.acadex.backend.common.constant.CommonConstant.*;
import static com.acadex.backend.common.constant.MessageConstant.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.acadex.backend.auth.dto.AuthResponseDto;
import com.acadex.backend.auth.dto.LoginRequestDto;
import com.acadex.backend.auth.service.AuthService;
import com.acadex.backend.auth.service.JwtService;
import com.acadex.backend.common.exception.AuthException;
import com.acadex.backend.common.util.CipherUtil;
import com.acadex.backend.dao.entity.UserEntity;
import com.acadex.backend.logic.UserLogic;

@Service
public class AuthServiceImpl implements AuthService{

    @Autowired
    private UserLogic userLogic;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public AuthResponseDto login(LoginRequestDto request) throws Exception {
        
        UserEntity user = userLogic.findUserByEmail(request.email());

	    if (user == null) {
	        throw new AuthException(INVALID_CREDENTIALS);
	    }

	    if (!passwordEncoder.matches(request.password(), user.getPassword())) {
	        throw new AuthException(INVALID_CREDENTIALS);
	    }
	    
	    String token = jwtService.generateToken(user);
	    
	    return new AuthResponseDto(CipherUtil.encrypt(String.valueOf(user.getId())),
	    		user.getEmail(), 
	    		user.getRole(),
                user.getEmail(),
	    		token);
      
    }
}
