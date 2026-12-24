package com.feedconnect.controller;

import com.feedconnect.dto.DonationRequest;
import com.feedconnect.dto.DonationResponse;
import com.feedconnect.service.DonationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donations")
@RequiredArgsConstructor
public class DonationController {

    private final DonationService donationService;

    @PostMapping
    public ResponseEntity<DonationResponse> createDonation(
            @RequestBody DonationRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(donationService.createDonation(authentication.getName(), request));
    }

    @GetMapping("/public/available")
    public ResponseEntity<List<DonationResponse>> getAvailableDonations() {
        return ResponseEntity.ok(donationService.getAvailableDonations());
    }

    @GetMapping("/my-donations")
    public ResponseEntity<List<DonationResponse>> getMyDonations(Authentication authentication) {
        return ResponseEntity.ok(donationService.getDonationsByDonor(authentication.getName()));
    }

    @PostMapping("/{donationId}/claim")
    public ResponseEntity<DonationResponse> claimDonation(
            @PathVariable Long donationId,
            @RequestParam(required = false) String notes,
            Authentication authentication
    ) {
        return ResponseEntity.ok(donationService.claimDonation(donationId, authentication.getName(), notes));
    }
}