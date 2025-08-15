package com.tubewell.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CustomerDTO {
    private Long id;
    private String name;
    private String mobileNumber;
    private String image;
    private Double pendingBalance;
    private Double totalHours;
    private Double totalAmount;
}
