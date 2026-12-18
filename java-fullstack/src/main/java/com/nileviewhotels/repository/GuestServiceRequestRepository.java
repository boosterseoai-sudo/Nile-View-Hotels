package com.nileviewhotels.repository;

import com.nileviewhotels.model.GuestServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GuestServiceRequestRepository extends JpaRepository<GuestServiceRequest, Long> {
    List<GuestServiceRequest> findAllByOrderByCreatedAtDesc();
}
