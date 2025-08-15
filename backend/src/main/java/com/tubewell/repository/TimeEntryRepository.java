package com.tubewell.repository;

import com.tubewell.model.TimeEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TimeEntryRepository extends JpaRepository<TimeEntry, Long> {
    List<TimeEntry> findByCustomerId(Long customerId);
    
    @Query("SELECT SUM(t.hours) FROM TimeEntry t WHERE t.customer.id = :customerId")
    Double getTotalHoursByCustomerId(Long customerId);
    
    @Query("SELECT SUM(t.amount) FROM TimeEntry t WHERE t.customer.id = :customerId")
    Double getTotalAmountByCustomerId(Long customerId);
}
