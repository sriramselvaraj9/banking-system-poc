package com.bank.poc.core.dto;

import lombok.Data;

@Data
public class CardBalanceResponse {
    private String cardNumber;
    private double balance;
    private String customerName;
    
    public static CardBalanceResponse from(String cardNumber, double balance, String customerName) {
        CardBalanceResponse response = new CardBalanceResponse();
        response.setCardNumber(cardNumber);
        response.setBalance(balance);
        response.setCustomerName(customerName);
        return response;
    }
}