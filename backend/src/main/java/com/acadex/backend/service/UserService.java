package com.acadex.backend.service;

import org.springframework.stereotype.Service;

import com.acadex.backend.dto.request.UserRequestDto;
import com.acadex.backend.dto.response.PageResponseDto;
import com.acadex.backend.dto.response.UserResponseDto;

@Service
public interface UserService {
    
    public PageResponseDto<UserResponseDto> getAllUsers(int page, String search) throws Exception;

    public void createUser(UserRequestDto request);

    public UserResponseDto findUserById(String encryptedId)  throws Exception;

    public void editUser(String encryptedId, UserRequestDto request)  throws Exception;

    public void deleteUser(String encryptedId) throws Exception;
}
