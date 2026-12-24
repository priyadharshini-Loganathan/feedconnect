package com.feedconnect.repository;

import com.feedconnect.entity.Delivery;
import com.feedconnect.entity.DonationClaim;
import com.feedconnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DeliveryRepository extends JpaRepository<Delivery, Long> {

    Optional<Delivery> findByClaim(DonationClaim claim);

    List<Delivery> findByVolunteer(User volunteer);

    List<Delivery> findByStatus(String status);
}