package com.acadex.backend.controller;

import static com.acadex.backend.common.constant.MessageConstant.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.acadex.backend.common.validation.group.CreateValidationGroup;
import com.acadex.backend.common.validation.group.EditValidationGroup;
import com.acadex.backend.dto.request.UserRequestDto;
import com.acadex.backend.dto.response.ErrorResponseDto;
import com.acadex.backend.dto.response.PageResponseDto;
import com.acadex.backend.dto.response.SuccessResponseDto;
import com.acadex.backend.dto.response.UserResponseDto;
import com.acadex.backend.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {
    
    @Autowired
    private UserService userService;

    @GetMapping("/test")
    public String test(){
        return "test";
    }
    
    @GetMapping
    public ResponseEntity<PageResponseDto<UserResponseDto>> getAllUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "") String search) {

        try {

            PageResponseDto<UserResponseDto> response = userService.getAllUsers(page, search);

            return ResponseEntity
                    .status(HttpStatus.OK)
                    .body(response);

        } catch (Exception e) {
            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .build();
        }
    }

    @PostMapping("/create/student")
    public ResponseEntity<?> createStudent(
        @Validated(CreateValidationGroup.class) @RequestBody UserRequestDto request
    ){

        try{

            userService.createUser(request);

            return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new SuccessResponseDto(USER_CREATED_MESSAGE));
            
        } catch(Exception e){
            e.printStackTrace();
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponseDto(UNEXPECTED_ERROR_MESSAGE));
        }
    }

    @GetMapping("/edit/{encryptedId}")
    public ResponseEntity<?> showEditUser(@PathVariable("encryptedId") String encryptedId){

        try{

            UserResponseDto response = userService.findUserById(encryptedId);

            return ResponseEntity
                .status(HttpStatus.OK)
                .body(response);

        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponseDto(UNEXPECTED_ERROR_MESSAGE));
        }
    }

    @PostMapping("/edit/{encryptedId}")
    public ResponseEntity<?> editUser(
        @PathVariable("encryptedId") String encryptedId,
        @Validated(EditValidationGroup.class) @RequestBody UserRequestDto request
    ){
        try{
            userService.editUser(encryptedId, request);
            
            return ResponseEntity
                .status(HttpStatus.OK)
                .body(new SuccessResponseDto(USER_UPDATED_MESSAGE));

        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponseDto(UNEXPECTED_ERROR_MESSAGE));
        }
    }

    @PostMapping("/delete/{encryptedId}")
    public ResponseEntity<?> deleteUser(@PathVariable("encryptedId") String encryptedId){

        try{

            userService.deleteUser(encryptedId);

            return ResponseEntity
                .status(HttpStatus.OK)
                .body(new SuccessResponseDto(USER_DELETED_MESSAGE));

        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponseDto(UNEXPECTED_ERROR_MESSAGE));
        }
    }
}
