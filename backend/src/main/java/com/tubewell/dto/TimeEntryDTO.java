package com.tubewell.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TimeEntryDTO {
    private Long id;
    private Long customerId;
    private LocalDate date;
    private LocalTime fromTime;
    private LocalTime toTime;
    private Double hours;
    private Double amount;
}
