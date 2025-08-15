package com.tubewell.repository;

import com.tubewell.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByCustomerId(Long customerId);
    
    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.customer.id = :customerId")
    Double getTotalPaymentsByCustomerId(Long customerId);
}
