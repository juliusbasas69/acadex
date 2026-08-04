package com.acadex.backend.service.impl;

import static com.acadex.backend.common.constant.CommonConstant.*;
import static com.acadex.backend.common.constant.MessageConstant.*;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.acadex.backend.common.constant.MessageConstant;
import com.acadex.backend.common.util.CipherUtil;
import com.acadex.backend.common.util.DateUtil;
import com.acadex.backend.dao.entity.UserEntity;
import com.acadex.backend.dto.request.UserRequestDto;
import com.acadex.backend.dto.response.PageResponseDto;
import com.acadex.backend.dto.response.PaginationResponseDto;
import com.acadex.backend.dto.response.UserResponseDto;
import com.acadex.backend.logic.UserLogic;
import com.acadex.backend.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserLogic userLogic;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public PageResponseDto<UserResponseDto> getAllUsers(int page, String search) throws Exception{
        
        Page<UserEntity> users = userLogic.getAllUsers(page, search);

        return PageResponseDto.<UserResponseDto>builder()
            .content(
                users.getContent()
                    .stream()
                    .map(user -> {
                        try {
                            return UserResponseDto.builder()
                                .encryptedId(CipherUtil.encrypt(String.valueOf(user.getId())))
                                // .firstName(user.getFirstName())
                                // .familyName(user.getFamilyName())
                                .email(user.getEmail())
                                .createdAt(user.getCreatedAt())
                                .updatedAt(user.getUpdatedAt())
                                .role(user.getRole())
                                .build();
                        } catch (Exception e) {
                            return null;
                        }
                    }    
                ).toList()
            )
            .pagination(PaginationResponseDto.builder()
                .page(users.getNumber())
                .totalPages(users.getTotalPages())
                .totalElements(users.getTotalElements())
                .hasNext(users.hasNext())
                .hasPrevious(users.hasPrevious())
                .build()           
            )       
            .build();
    }

    @Override
    public void createUser(UserRequestDto request) {
        
        UserEntity newUser = UserEntity.builder()
            // .firstName(request.firstName())
            // .familyName(request.familyName())
            .email(request.email())
            .password(passwordEncoder.encode(request.password()))
            .createdAt(DateUtil.now())
            .updatedAt(DateUtil.now())
            .role(request.role())
            .build();

        userLogic.saveUser(newUser);
    }

    @Override
    public UserResponseDto findUserById(String encryptedId) throws Exception{

        int id = Integer.parseInt(CipherUtil.decrypt(encryptedId));

        Optional<UserEntity> user = userLogic.findUserById(id);

        UserEntity userEntity = user.orElseThrow(() -> 
            new RuntimeException(USER_NOT_FOUND)
        );
        
        return UserResponseDto.builder()
            .encryptedId(encryptedId)
            .email(userEntity.getEmail())
            .role(userEntity.getRole())
            .build();
    }

    @Override
    public void editUser(String encryptedId, UserRequestDto request)  throws Exception{
        
        int id = Integer.parseInt(CipherUtil.decrypt(encryptedId));

        Optional<UserEntity> user = userLogic.findUserById(id);

        UserEntity userEntity = user.orElseThrow(() ->
            new RuntimeException(MessageConstant.USER_NOT_FOUND)
        );

        // userEntity.setFirstName(request.firstName());
        // userEntity.setFamilyName(request.familyName());
        userEntity.setEmail(request.email());
        if (request.password() != null) {
            userEntity.setPassword(passwordEncoder.encode(request.password()));
        }
        userEntity.setUpdatedAt(DateUtil.now());
        userEntity.setRole(request.role());

        userLogic.saveUser(userEntity);
    }

    @Override
    public void deleteUser(String encryptedId) throws Exception {
        
        int id = Integer.parseInt(CipherUtil.decrypt(encryptedId));

        Optional<UserEntity> user = userLogic.findUserById(id);

        UserEntity userEntity = user.orElseThrow(() ->
            new RuntimeException(USER_NOT_FOUND)
        );

        userEntity.setDeleted(IS_DELETED);
        userEntity.setUpdatedAt(DateUtil.now());

        userLogic.saveUser(userEntity);
    }
    
}

