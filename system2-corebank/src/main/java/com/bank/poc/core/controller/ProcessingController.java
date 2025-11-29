package com.bank.poc.core.controller;

import com.bank.poc.core.dto.*;
import com.bank.poc.core.entity.Transaction;
import com.bank.poc.core.service.CardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class ProcessingController {
    
    @Autowired
    private CardService cardService;
    
    @PostMapping("/process")
    public ResponseEntity<TransactionResponse> processTransaction(@RequestBody TransactionRequest request) {
        TransactionResponse response = cardService.processTransaction(request);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/transactions")
    public ResponseEntity<List<Transaction>> getAllTransactions() {
        List<Transaction> transactions = cardService.getAllTransactions();
        return ResponseEntity.ok(transactions);
    }
    
    @GetMapping("/transactions/{cardNumber}")
    public ResponseEntity<List<Transaction>> getTransactionsByCard(@PathVariable String cardNumber) {
        List<Transaction> transactions = cardService.getTransactionsByCardNumber(cardNumber);
        return ResponseEntity.ok(transactions);
    }
    
    @GetMapping("/balance/{cardNumber}")
    public ResponseEntity<CardBalanceResponse> getCardBalance(@PathVariable String cardNumber) {
        CardBalanceResponse balance = cardService.getCardBalance(cardNumber);
        if (balance == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(balance);
    }
}