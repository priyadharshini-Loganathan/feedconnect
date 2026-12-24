package com.feedconnect.controller;

import com.feedconnect.dto.DeliveryRequest;
import com.feedconnect.dto.DeliveryResponse;
import com.feedconnect.service.DeliveryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/deliveries")
@RequiredArgsConstructor
public class DeliveryController {

    private final DeliveryService deliveryService;

    @PostMapping("/assign")
    public ResponseEntity<DeliveryResponse> assignVolunteer(@RequestBody DeliveryRequest request) {
        return ResponseEntity.ok(deliveryService.assignVolunteer(request));
    }

    @PatchMapping("/{deliveryId}/status")
    public ResponseEntity<DeliveryResponse> updateStatus(
            @PathVariable Long deliveryId,
            @RequestParam String status
    ) {
        return ResponseEntity.ok(deliveryService.updateStatus(deliveryId, status));
    }

    @GetMapping("/my-deliveries")
    public ResponseEntity<List<DeliveryResponse>> getMyDeliveries(Authentication authentication) {
        return ResponseEntity.ok(deliveryService.getDeliveriesByVolunteer(authentication.getName()));
    }
}