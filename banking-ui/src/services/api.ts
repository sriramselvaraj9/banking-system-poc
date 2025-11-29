// Banking System API - Demo Mode for Vercel Deployment
// This version uses simulated data instead of backend services for demonstration purposes

// Transaction types
export interface TransactionRequest {
  cardNumber: string;
  pin: string;
  amount: number;
  type: 'withdraw' | 'topup';
}

export interface TransactionResponse {
  success: boolean;
  message: string;
  transactionId?: string;
  newBalance?: number;
}

export interface Transaction {
  id: number;
  cardNumber: string;
  type: string;
  amount: number;
  timestamp: string;
  status: string;
  reason: string;
}

export interface CardBalanceResponse {
  cardNumber: string;
  balance: number;
  customerName: string;
}

// API Functions
export const apiService = {
  // Submit transaction - For demo purposes, simulate transaction processing
  submitTransaction: async (_request: TransactionRequest): Promise<TransactionResponse> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Demo transaction processing (replace with real API in production)
    return {
      success: true,
      message: "Transaction completed successfully (Demo Mode)",
      transactionId: Math.floor(Math.random() * 10000).toString(),
      newBalance: Math.random() * 1000 + 500 // Random balance for demo
    };
  },

  // Get all transactions (Admin view) - Demo mode
  getAllTransactions: async (): Promise<Transaction[]> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Demo all transactions data
    const allTransactions: Transaction[] = [
      {
        id: 1,
        cardNumber: '4123456789012345',
        type: 'topup',
        amount: 100.0,
        timestamp: '2025-11-29T10:00:00',
        status: 'completed', 
        reason: 'Account credit'
      },
      {
        id: 2,
        cardNumber: '4123456789012345', 
        type: 'withdraw',
        amount: 50.0,
        timestamp: '2025-11-29T11:30:00',
        status: 'completed',
        reason: 'ATM withdrawal'
      },
      {
        id: 3,
        cardNumber: '4987654321098765',
        type: 'topup',
        amount: 200.0,
        timestamp: '2025-11-29T12:45:00', 
        status: 'completed',
        reason: 'Bank transfer'
      },
      {
        id: 4,
        cardNumber: '4987654321098765',
        type: 'withdraw', 
        amount: 75.0,
        timestamp: '2025-11-29T13:20:00',
        status: 'completed',
        reason: 'Online payment'
      }
    ];
    
    return allTransactions;
  },

  // Get transactions by card number - Demo mode  
  getTransactionsByCard: async (cardNumber: string): Promise<Transaction[]> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Demo transaction history
    const demoTransactions: Transaction[] = [
      {
        id: 1,
        cardNumber,
        type: 'topup',
        amount: 100.0,
        timestamp: '2025-11-29T10:00:00',
        status: 'completed',
        reason: 'Account credit'
      },
      {
        id: 2, 
        cardNumber,
        type: 'withdraw',
        amount: 50.0,
        timestamp: '2025-11-29T11:30:00',
        status: 'completed',
        reason: 'ATM withdrawal'
      },
      {
        id: 3,
        cardNumber,
        type: 'topup', 
        amount: 25.0,
        timestamp: '2025-11-29T14:15:00',
        status: 'completed',
        reason: 'Mobile topup'
      }
    ];
    
    return demoTransactions;
  },

  // Get card balance - Demo mode
  getCardBalance: async (cardNumber: string): Promise<CardBalanceResponse> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Demo data based on card number
    const demoBalances: Record<string, CardBalanceResponse> = {
      '4123456789012345': {
        cardNumber: '4123456789012345',
        balance: 950.00,
        customerName: 'John Doe'
      },
      '4987654321098765': {
        cardNumber: '4987654321098765', 
        balance: 500.00,
        customerName: 'Jane Smith'
      }
    };
    
    return demoBalances[cardNumber] || {
      cardNumber,
      balance: 0,
      customerName: 'Unknown Customer'
    };
  },
};