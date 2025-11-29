package com.bank.poc.gateway.controller;

import com.bank.poc.gateway.dto.TransactionRequest;
import com.bank.poc.gateway.dto.TransactionResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@CrossOrigin(origins = "*")
public class TransactionController {
    
    @Autowired
    private RestTemplate restTemplate;
    
    private static final String SYSTEM2_URL = "http://localhost:8082";
    
    @PostMapping("/transaction")
    public ResponseEntity<TransactionResponse> handleTransaction(@RequestBody TransactionRequest request) {
        // Validate input
        if (request.getCardNumber() == null || request.getCardNumber().trim().isEmpty()) {
            return ResponseEntity.badRequest().body(TransactionResponse.failure("Card number is required"));
        }
        
        if (request.getPin() == null || request.getPin().trim().isEmpty()) {
            return ResponseEntity.badRequest().body(TransactionResponse.failure("PIN is required"));
        }
        
        if (request.getAmount() <= 0) {
            return ResponseEntity.badRequest().body(TransactionResponse.failure("Amount must be greater than 0"));
        }
        
        if (request.getType() == null || 
            (!request.getType().equalsIgnoreCase("withdraw") && !request.getType().equalsIgnoreCase("topup"))) {
            return ResponseEntity.badRequest().body(TransactionResponse.failure("Type must be either 'withdraw' or 'topup'"));
        }
        
        // Check card range routing - only cards starting with '4' are supported
        if (!request.getCardNumber().startsWith("4")) {
            return ResponseEntity.badRequest().body(TransactionResponse.failure("Card range not supported"));
        }
        
        try {
            // Forward to System 2
            TransactionResponse response = restTemplate.postForObject(
                SYSTEM2_URL + "/process", 
                request, 
                TransactionResponse.class
            );
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                .body(TransactionResponse.failure("System temporarily unavailable. Please try again later."));
        }
    }
}