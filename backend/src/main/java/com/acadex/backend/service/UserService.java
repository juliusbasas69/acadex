package com.acadex.backend.service;

import org.springframework.stereotype.Service;

import com.acadex.backend.dto.response.PageResponseDto;

@Service
public class UserService {
    
    public PageResponseDto<UserResponseDto> getAllUsers(int page, String search) throws Exception;

    public void createUser(UserRequest request);

    public UserResponseDto findUserById(String encryptedId)  throws Exception;

    public void editUser(String encryptedId, UserRequest request)  throws Exception;

    public void deleteUser(String encryptedId) throws Exception;
}
