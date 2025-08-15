package com.tubewell.service;

import com.tubewell.dto.CustomerDTO;
import com.tubewell.model.Customer;
import com.tubewell.repository.CustomerRepository;
import com.tubewell.repository.TimeEntryRepository;
import com.tubewell.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private TimeEntryRepository timeEntryRepository;
    
    @Autowired
    private PaymentRepository paymentRepository;

    public List<CustomerDTO> getAllCustomers() {
        return customerRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public Optional<CustomerDTO> getCustomerById(Long id) {
        return customerRepository.findById(id)
                .map(this::convertToDTO);
    }

    public CustomerDTO createCustomer(CustomerDTO customerDTO) {
        Customer customer = new Customer();
        customer.setName(customerDTO.getName());
        customer.setMobileNumber(customerDTO.getMobileNumber());
        customer.setImage(customerDTO.getImage());
        customer.setPendingBalance(0.0);
        
        Customer savedCustomer = customerRepository.save(customer);
        return convertToDTO(savedCustomer);
    }

    public CustomerDTO updateCustomer(Long id, CustomerDTO customerDTO) {
        Optional<Customer> existingCustomer = customerRepository.findById(id);
        if (existingCustomer.isPresent()) {
            Customer customer = existingCustomer.get();
            customer.setName(customerDTO.getName());
            customer.setMobileNumber(customerDTO.getMobileNumber());
            customer.setImage(customerDTO.getImage());
            
            Customer savedCustomer = customerRepository.save(customer);
            return convertToDTO(savedCustomer);
        }
        return null;
    }

    public boolean deleteCustomer(Long id) {
        if (customerRepository.existsById(id)) {
            customerRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public void updatePendingBalance(Long customerId) {
        Optional<Customer> customerOpt = customerRepository.findById(customerId);
        if (customerOpt.isPresent()) {
            Customer customer = customerOpt.get();
            
            Double totalAmount = timeEntryRepository.getTotalAmountByCustomerId(customerId);
            Double totalPayments = paymentRepository.getTotalPaymentsByCustomerId(customerId);
            
            if (totalAmount == null) totalAmount = 0.0;
            if (totalPayments == null) totalPayments = 0.0;
            
            customer.setPendingBalance(totalAmount - totalPayments);
            customerRepository.save(customer);
        }
    }

    private CustomerDTO convertToDTO(Customer customer) {
        CustomerDTO dto = new CustomerDTO();
        dto.setId(customer.getId());
        dto.setName(customer.getName());
        dto.setMobileNumber(customer.getMobileNumber());
        dto.setImage(customer.getImage());
        dto.setPendingBalance(customer.getPendingBalance());
        
        Double totalHours = timeEntryRepository.getTotalHoursByCustomerId(customer.getId());
        Double totalAmount = timeEntryRepository.getTotalAmountByCustomerId(customer.getId());
        
        dto.setTotalHours(totalHours != null ? totalHours : 0.0);
        dto.setTotalAmount(totalAmount != null ? totalAmount : 0.0);
        
        return dto;
    }
}
