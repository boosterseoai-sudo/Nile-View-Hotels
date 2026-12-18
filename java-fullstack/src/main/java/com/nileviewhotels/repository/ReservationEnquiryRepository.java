package com.nileviewhotels.repository;

import com.nileviewhotels.model.ReservationEnquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReservationEnquiryRepository extends JpaRepository<ReservationEnquiry, Long> {
    List<ReservationEnquiry> findAllByOrderByCreatedAtDesc();
}
