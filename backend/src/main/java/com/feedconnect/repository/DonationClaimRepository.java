package com.feedconnect.repository;

import com.feedconnect.entity.DonationClaim;
import com.feedconnect.entity.FoodDonation;
import com.feedconnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DonationClaimRepository extends JpaRepository<DonationClaim, Long> {

    Optional<DonationClaim> findByDonation(FoodDonation donation);

    List<DonationClaim> findByNgo(User ngo);
}