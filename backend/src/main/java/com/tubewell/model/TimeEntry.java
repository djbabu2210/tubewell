package com.tubewell.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonBackReference;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "time_entries")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TimeEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    @JsonBackReference
    private Customer customer;
    
    @Column(nullable = false)
    private LocalDate date;
    
    @Column(nullable = false)
    private LocalTime fromTime;
    
    @Column(nullable = false)
    private LocalTime toTime;
    
    @Column(nullable = false)
    private Double hours; // Calculated duration in hours
    
    @Column(nullable = false)
    private Double amount; // hours * hourly rate (40 Rs)
    
    private static final Double HOURLY_RATE = 40.0;
    
    @PrePersist
    @PreUpdate
    public void calculateAmountAndHours() {
        if (fromTime != null && toTime != null) {
            // Calculate duration in hours
            long minutes = java.time.Duration.between(fromTime, toTime).toMinutes();
            this.hours = minutes / 60.0;
            this.amount = this.hours * HOURLY_RATE;
        }
    }
}
