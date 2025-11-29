package com.bank.poc.core.service;

import com.bank.poc.core.dto.*;
import com.bank.poc.core.entity.Card;
import com.bank.poc.core.entity.Transaction;
import com.bank.poc.core.repository.CardRepository;
import com.bank.poc.core.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.List;
import java.util.Optional;

@Service
public class CardService {
    
    @Autowired
    private CardRepository cardRepository;
    
    @Autowired
    private TransactionRepository transactionRepository;
    
    public String hashPin(String pin) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(pin.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-256 algorithm not available", e);
        }
    }
    
    public TransactionResponse processTransaction(TransactionRequest request) {
        // 1. Find card
        Optional<Card> cardOpt = cardRepository.findById(request.getCardNumber());
        if (cardOpt.isEmpty()) {
            logFailedTransaction(request, "Invalid card");
            return TransactionResponse.failure("Invalid card");
        }
        
        Card card = cardOpt.get();
        
        // 2. Validate PIN hash
        String hashedInputPin = hashPin(request.getPin());
        if (!card.getPinHash().equals(hashedInputPin)) {
            logFailedTransaction(request, "Invalid PIN");
            return TransactionResponse.failure("Invalid PIN");
        }
        
        // 3. Check balance for withdrawal
        if ("withdraw".equalsIgnoreCase(request.getType())) {
            if (card.getBalance() < request.getAmount()) {
                logFailedTransaction(request, "Insufficient balance");
                return TransactionResponse.failure("Insufficient balance");
            }
            card.setBalance(card.getBalance() - request.getAmount());
        } else if ("topup".equalsIgnoreCase(request.getType())) {
            card.setBalance(card.getBalance() + request.getAmount());
        } else {
            logFailedTransaction(request, "Invalid transaction type");
            return TransactionResponse.failure("Invalid transaction type");
        }
        
        // 4. Update balance
        cardRepository.save(card);
        
        // 5. Save successful transaction log
        Transaction transaction = new Transaction();
        transaction.setCardNumber(request.getCardNumber());
        transaction.setType(request.getType());
        transaction.setAmount(request.getAmount());
        transaction.setStatus("SUCCESS");
        transaction.setReason("Transaction completed successfully");
        Transaction savedTransaction = transactionRepository.save(transaction);
        
        return TransactionResponse.success(
            "Transaction completed successfully", 
            savedTransaction.getId().toString(),
            card.getBalance()
        );
    }
    
    private void logFailedTransaction(TransactionRequest request, String reason) {
        Transaction transaction = new Transaction();
        transaction.setCardNumber(request.getCardNumber());
        transaction.setType(request.getType());
        transaction.setAmount(request.getAmount());
        transaction.setStatus("FAILED");
        transaction.setReason(reason);
        transactionRepository.save(transaction);
    }
    
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }
    
    public List<Transaction> getTransactionsByCardNumber(String cardNumber) {
        return transactionRepository.findByCardNumberOrderByTimestampDesc(cardNumber);
    }
    
    public CardBalanceResponse getCardBalance(String cardNumber) {
        Optional<Card> cardOpt = cardRepository.findById(cardNumber);
        if (cardOpt.isEmpty()) {
            return null;
        }
        Card card = cardOpt.get();
        return CardBalanceResponse.from(card.getCardNumber(), card.getBalance(), card.getCustomerName());
    }
}