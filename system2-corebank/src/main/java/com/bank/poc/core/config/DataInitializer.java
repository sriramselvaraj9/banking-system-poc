package com.bank.poc.core.config;

import com.bank.poc.core.entity.Card;
import com.bank.poc.core.repository.CardRepository;
import com.bank.poc.core.service.CardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private CardRepository cardRepository;
    
    @Autowired
    private CardService cardService;
    
    @Override
    public void run(String... args) throws Exception {
        // Seed initial card data
        if (cardRepository.count() == 0) {
            Card card = new Card();
            card.setCardNumber("4123456789012345");
            card.setPinHash(cardService.hashPin("1234"));
            card.setBalance(1000.00);
            card.setCustomerName("John Doe");
            cardRepository.save(card);
            
            // Add another card for testing
            Card card2 = new Card();
            card2.setCardNumber("4987654321098765");
            card2.setPinHash(cardService.hashPin("5678"));
            card2.setBalance(500.00);
            card2.setCustomerName("Jane Smith");
            cardRepository.save(card2);
            
            System.out.println("Initial card data seeded successfully!");
        }
    }
}