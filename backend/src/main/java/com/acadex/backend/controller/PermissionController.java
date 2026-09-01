package com.acadex.backend.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/permissions")
public class PermissionController {
    
    @GetMapping
    public String getAllPermissions(@RequestParam String param) {
        return new String();
    }
    
}
