package com.feedconnect.dto;

import com.feedconnect.entity.DonationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DonationResponse {
    private Long id;
    private Long donorId;
    private String donorName;
    private String title;
    private String description;
    private String foodType;
    private Integer quantityServings;
    private LocalDateTime expiryTime;
    private String pickupAddress;
    private Double latitude;
    private Double longitude;
    private String imageUrl;
    private DonationStatus status;
    private LocalDateTime createdAt;
}