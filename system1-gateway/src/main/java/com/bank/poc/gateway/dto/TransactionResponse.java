package com.bank.poc.gateway.dto;

import lombok.Data;

@Data
public class TransactionResponse {
    private boolean success;
    private String message;
    private String transactionId;
    private double newBalance;
    
    public static TransactionResponse success(String message, String transactionId, double newBalance) {
        TransactionResponse response = new TransactionResponse();
        response.setSuccess(true);
        response.setMessage(message);
        response.setTransactionId(transactionId);
        response.setNewBalance(newBalance);
        return response;
    }
    
    public static TransactionResponse failure(String message) {
        TransactionResponse response = new TransactionResponse();
        response.setSuccess(false);
        response.setMessage(message);
        return response;
    }
}