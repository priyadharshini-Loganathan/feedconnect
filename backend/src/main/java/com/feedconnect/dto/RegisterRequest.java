package com.feedconnect.dto;

import com.feedconnect.entity.Role;
import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String phone;
    private Role role;
    private String organizationName;
    private String address;
    private Double latitude;
    private Double longitude;
}