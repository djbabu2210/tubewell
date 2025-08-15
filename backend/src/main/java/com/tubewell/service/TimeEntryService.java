package com.tubewell.service;

import com.tubewell.dto.TimeEntryDTO;
import com.tubewell.model.Customer;
import com.tubewell.model.TimeEntry;
import com.tubewell.repository.CustomerRepository;
import com.tubewell.repository.TimeEntryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class TimeEntryService {

    @Autowired
    private TimeEntryRepository timeEntryRepository;
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private CustomerService customerService;

    public List<TimeEntryDTO> getTimeEntriesByCustomerId(Long customerId) {
        return timeEntryRepository.findByCustomerId(customerId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public TimeEntryDTO createTimeEntry(TimeEntryDTO timeEntryDTO) {
        Optional<Customer> customerOpt = customerRepository.findById(timeEntryDTO.getCustomerId());
        if (customerOpt.isPresent()) {
            TimeEntry timeEntry = new TimeEntry();
            timeEntry.setCustomer(customerOpt.get());
            timeEntry.setDate(timeEntryDTO.getDate());
            timeEntry.setFromTime(timeEntryDTO.getFromTime());
            timeEntry.setToTime(timeEntryDTO.getToTime());
            
            // Calculate hours and amount
            long minutes = Duration.between(timeEntryDTO.getFromTime(), timeEntryDTO.getToTime()).toMinutes();
            double hours = minutes / 60.0;
            double amount = hours * 40.0; // 40 Rs per hour
            
            timeEntry.setHours(hours);
            timeEntry.setAmount(amount);
            
            TimeEntry savedTimeEntry = timeEntryRepository.save(timeEntry);
            
            // Update customer's pending balance
            customerService.updatePendingBalance(timeEntryDTO.getCustomerId());
            
            return convertToDTO(savedTimeEntry);
        }
        return null;
    }

    public TimeEntryDTO updateTimeEntry(Long id, TimeEntryDTO timeEntryDTO) {
        Optional<TimeEntry> timeEntryOpt = timeEntryRepository.findById(id);
        if (timeEntryOpt.isPresent()) {
            TimeEntry timeEntry = timeEntryOpt.get();
            timeEntry.setDate(timeEntryDTO.getDate());
            timeEntry.setFromTime(timeEntryDTO.getFromTime());
            timeEntry.setToTime(timeEntryDTO.getToTime());
            
            // Recalculate hours and amount
            long minutes = Duration.between(timeEntryDTO.getFromTime(), timeEntryDTO.getToTime()).toMinutes();
            double hours = minutes / 60.0;
            double amount = hours * 40.0; // 40 Rs per hour
            
            timeEntry.setHours(hours);
            timeEntry.setAmount(amount);
            
            TimeEntry updatedTimeEntry = timeEntryRepository.save(timeEntry);
            
            // Update customer's pending balance
            customerService.updatePendingBalance(timeEntry.getCustomer().getId());
            
            return convertToDTO(updatedTimeEntry);
        }
        return null;
    }

    public boolean deleteTimeEntry(Long id) {
        Optional<TimeEntry> timeEntryOpt = timeEntryRepository.findById(id);
        if (timeEntryOpt.isPresent()) {
            Long customerId = timeEntryOpt.get().getCustomer().getId();
            timeEntryRepository.deleteById(id);
            
            // Update customer's pending balance
            customerService.updatePendingBalance(customerId);
            return true;
        }
        return false;
    }

    private TimeEntryDTO convertToDTO(TimeEntry timeEntry) {
        TimeEntryDTO dto = new TimeEntryDTO();
        dto.setId(timeEntry.getId());
        dto.setCustomerId(timeEntry.getCustomer().getId());
        dto.setDate(timeEntry.getDate());
        dto.setFromTime(timeEntry.getFromTime());
        dto.setToTime(timeEntry.getToTime());
        dto.setHours(timeEntry.getHours());
        dto.setAmount(timeEntry.getAmount());
        return dto;
    }
}
