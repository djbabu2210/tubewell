package com.tubewell.repository;

import com.tubewell.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByMobileNumber(String mobileNumber);
    
    @Query("SELECT c FROM Customer c LEFT JOIN FETCH c.timeEntries LEFT JOIN FETCH c.payments WHERE c.id = :id")
    Optional<Customer> findByIdWithDetails(Long id);
}
