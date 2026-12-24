package com.feedconnect.repository;

import com.feedconnect.entity.DonationStatus;
import com.feedconnect.entity.FoodDonation;
import com.feedconnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FoodDonationRepository extends JpaRepository<FoodDonation, Long> {

    List<FoodDonation> findByStatus(DonationStatus status);

    List<FoodDonation> findByDonor(User donor);

    List<FoodDonation> findByStatusAndFoodType(DonationStatus status, String foodType);
}