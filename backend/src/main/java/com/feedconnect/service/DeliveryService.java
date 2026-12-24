package com.feedconnect.service;

import com.feedconnect.dto.DeliveryRequest;
import com.feedconnect.dto.DeliveryResponse;
import com.feedconnect.entity.Delivery;
import com.feedconnect.entity.DonationClaim;
import com.feedconnect.entity.DonationStatus;
import com.feedconnect.entity.FoodDonation;
import com.feedconnect.entity.User;
import com.feedconnect.repository.DeliveryRepository;
import com.feedconnect.repository.DonationClaimRepository;
import com.feedconnect.repository.FoodDonationRepository;
import com.feedconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DeliveryService {

    private final DeliveryRepository deliveryRepository;
    private final DonationClaimRepository donationClaimRepository;
    private final FoodDonationRepository foodDonationRepository;
    private final UserRepository userRepository;

    @Transactional
    public DeliveryResponse assignVolunteer(DeliveryRequest request) {
        DonationClaim claim = donationClaimRepository.findById(request.getClaimId())
                .orElseThrow(() -> new IllegalArgumentException("Claim not found with id: " + request.getClaimId()));

        User volunteer = userRepository.findById(request.getVolunteerId())
                .orElseThrow(() -> new IllegalArgumentException("Volunteer not found with id: " + request.getVolunteerId()));

        Delivery delivery = Delivery.builder()
                .claim(claim)
                .volunteer(volunteer)
                .status("ASSIGNED")
                .assignedAt(LocalDateTime.now())
                .build();

        return mapToResponse(deliveryRepository.save(delivery));
    }

    @Transactional
    public DeliveryResponse updateStatus(Long deliveryId, String newStatus) {
        Delivery delivery = deliveryRepository.findById(deliveryId)
                .orElseThrow(() -> new IllegalArgumentException("Delivery not found with id: " + deliveryId));

        delivery.setStatus(newStatus);

        if ("PICKED_UP".equalsIgnoreCase(newStatus)) {
            delivery.setPickedUpAt(LocalDateTime.now());
            FoodDonation donation = delivery.getClaim().getDonation();
            donation.setStatus(DonationStatus.PICKED_UP);
            foodDonationRepository.save(donation);
        } else if ("DELIVERED".equalsIgnoreCase(newStatus)) {
            delivery.setDeliveredAt(LocalDateTime.now());
            FoodDonation donation = delivery.getClaim().getDonation();
            donation.setStatus(DonationStatus.DELIVERED);
            foodDonationRepository.save(donation);
        }

        return mapToResponse(deliveryRepository.save(delivery));
    }

    public List<DeliveryResponse> getDeliveriesByVolunteer(String volunteerEmail) {
        User volunteer = userRepository.findByEmail(volunteerEmail)
                .orElseThrow(() -> new IllegalArgumentException("Volunteer not found: " + volunteerEmail));

        return deliveryRepository.findByVolunteer(volunteer)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private DeliveryResponse mapToResponse(Delivery delivery) {
        FoodDonation donation = delivery.getClaim().getDonation();
        return DeliveryResponse.builder()
                .id(delivery.getId())
                .claimId(delivery.getClaim().getId())
                .donationId(donation.getId())
                .donationTitle(donation.getTitle())
                .pickupAddress(donation.getPickupAddress())
                .volunteerId(delivery.getVolunteer().getId())
                .volunteerName(delivery.getVolunteer().getName())
                .status(delivery.getStatus())
                .assignedAt(delivery.getAssignedAt())
                .pickedUpAt(delivery.getPickedUpAt())
                .deliveredAt(delivery.getDeliveredAt())
                .build();
    }
}