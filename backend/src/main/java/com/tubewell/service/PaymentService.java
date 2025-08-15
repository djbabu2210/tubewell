package com.tubewell.service;

import com.tubewell.dto.PaymentDTO;
import com.tubewell.model.Customer;
import com.tubewell.model.Payment;
import com.tubewell.repository.CustomerRepository;
import com.tubewell.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private CustomerService customerService;

    public List<PaymentDTO> getPaymentsByCustomerId(Long customerId) {
        return paymentRepository.findByCustomerId(customerId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public PaymentDTO createPayment(PaymentDTO paymentDTO) {
        Optional<Customer> customerOpt = customerRepository.findById(paymentDTO.getCustomerId());
        if (customerOpt.isPresent()) {
            Payment payment = new Payment();
            payment.setCustomer(customerOpt.get());
            payment.setDate(paymentDTO.getDate() != null ? paymentDTO.getDate() : LocalDate.now());
            payment.setAmount(paymentDTO.getAmount());
            
            Payment savedPayment = paymentRepository.save(payment);
            
            // Update customer's pending balance
            customerService.updatePendingBalance(paymentDTO.getCustomerId());
            
            return convertToDTO(savedPayment);
        }
        return null;
    }

    public PaymentDTO updatePayment(Long id, PaymentDTO paymentDTO) {
        Optional<Payment> paymentOpt = paymentRepository.findById(id);
        if (paymentOpt.isPresent()) {
            Payment payment = paymentOpt.get();
            payment.setDate(paymentDTO.getDate() != null ? paymentDTO.getDate() : LocalDate.now());
            payment.setAmount(paymentDTO.getAmount());
            
            Payment updatedPayment = paymentRepository.save(payment);
            
            // Update customer's pending balance
            customerService.updatePendingBalance(payment.getCustomer().getId());
            
            return convertToDTO(updatedPayment);
        }
        return null;
    }

    public boolean deletePayment(Long id) {
        Optional<Payment> paymentOpt = paymentRepository.findById(id);
        if (paymentOpt.isPresent()) {
            Long customerId = paymentOpt.get().getCustomer().getId();
            paymentRepository.deleteById(id);
            
            // Update customer's pending balance
            customerService.updatePendingBalance(customerId);
            return true;
        }
        return false;
    }

    private PaymentDTO convertToDTO(Payment payment) {
        PaymentDTO dto = new PaymentDTO();
        dto.setId(payment.getId());
        dto.setCustomerId(payment.getCustomer().getId());
        dto.setDate(payment.getDate());
        dto.setAmount(payment.getAmount());
        return dto;
    }
}
