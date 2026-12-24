package com.feedconnect.service;

import com.feedconnect.dto.DonationRequest;
import com.feedconnect.dto.DonationResponse;
import com.feedconnect.entity.DonationClaim;
import com.feedconnect.entity.DonationStatus;
import com.feedconnect.entity.FoodDonation;
import com.feedconnect.entity.User;
import com.feedconnect.repository.DonationClaimRepository;
import com.feedconnect.repository.FoodDonationRepository;
import com.feedconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationService {

    private final FoodDonationRepository foodDonationRepository;
    private final DonationClaimRepository donationClaimRepository;
    private final UserRepository userRepository;

    public DonationResponse createDonation(String donorEmail, DonationRequest request) {
        User donor = userRepository.findByEmail(donorEmail)
                .orElseThrow(() -> new IllegalArgumentException("Donor not found: " + donorEmail));

        FoodDonation donation = FoodDonation.builder()
                .donor(donor)
                .title(request.getTitle())
                .description(request.getDescription())
                .foodType(request.getFoodType())
                .quantityServings(request.getQuantityServings())
                .expiryTime(request.getExpiryTime())
                .pickupAddress(request.getPickupAddress())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .imageUrl(request.getImageUrl())
                .status(DonationStatus.AVAILABLE)
                .build();

        return mapToResponse(foodDonationRepository.save(donation));
    }

    public List<DonationResponse> getAvailableDonations() {
        return foodDonationRepository.findByStatus(DonationStatus.AVAILABLE)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<DonationResponse> getDonationsByDonor(String donorEmail) {
        User donor = userRepository.findByEmail(donorEmail)
                .orElseThrow(() -> new IllegalArgumentException("Donor not found: " + donorEmail));

        return foodDonationRepository.findByDonor(donor)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public DonationResponse claimDonation(Long donationId, String ngoEmail, String notes) {
        FoodDonation donation = foodDonationRepository.findById(donationId)
                .orElseThrow(() -> new IllegalArgumentException("Donation not found with id: " + donationId));

        if (donation.getStatus() != DonationStatus.AVAILABLE) {
            throw new IllegalStateException("Donation is no longer available to claim.");
        }

        User ngo = userRepository.findByEmail(ngoEmail)
                .orElseThrow(() -> new IllegalArgumentException("NGO not found: " + ngoEmail));

        donation.setStatus(DonationStatus.CLAIMED);
        foodDonationRepository.save(donation);

        DonationClaim claim = DonationClaim.builder()
                .donation(donation)
                .ngo(ngo)
                .notes(notes)
                .build();
        donationClaimRepository.save(claim);

        return mapToResponse(donation);
    }

    private DonationResponse mapToResponse(FoodDonation donation) {
        return DonationResponse.builder()
                .id(donation.getId())
                .donorId(donation.getDonor().getId())
                .donorName(donation.getDonor().getName())
                .title(donation.getTitle())
                .description(donation.getDescription())
                .foodType(donation.getFoodType())
                .quantityServings(donation.getQuantityServings())
                .expiryTime(donation.getExpiryTime())
                .pickupAddress(donation.getPickupAddress())
                .latitude(donation.getLatitude())
                .longitude(donation.getLongitude())
                .imageUrl(donation.getImageUrl())
                .status(donation.getStatus())
                .createdAt(donation.getCreatedAt())
                .build();
    }
}