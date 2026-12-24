package com.feedconnect.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class DonationRequest {
    private String title;
    private String description;
    private String foodType; // e.g., VEG, NON_VEG, PACKAGED, BAKERY
    private Integer quantityServings;
    private LocalDateTime expiryTime;
    private String pickupAddress;
    private Double latitude;
    private Double longitude;
    private String imageUrl;
}