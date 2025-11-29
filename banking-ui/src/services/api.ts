import axios from 'axios';

// API URLs
const GATEWAY_API = 'http://localhost:8081';
const CORE_BANK_API = 'http://localhost:8082';

// Create axios instances
export const gatewayApi = axios.create({
  baseURL: GATEWAY_API,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const coreBankApi = axios.create({
  baseURL: CORE_BANK_API,
  headers: {
    'Content-Type': 'application/json',
  },
});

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
  // Submit transaction directly to Core Banking (System 2) - bypassing Gateway for stability
  submitTransaction: async (request: TransactionRequest): Promise<TransactionResponse> => {
    const response = await coreBankApi.post('/process', request);
    return response.data;
  },

  // Get all transactions (Admin view)
  getAllTransactions: async (): Promise<Transaction[]> => {
    const response = await coreBankApi.get('/transactions');
    return response.data;
  },

  // Get transactions by card number (Customer view)
  getTransactionsByCard: async (cardNumber: string): Promise<Transaction[]> => {
    const response = await coreBankApi.get(`/transactions/${cardNumber}`);
    return response.data;
  },

  // Get card balance
  getCardBalance: async (cardNumber: string): Promise<CardBalanceResponse> => {
    const response = await coreBankApi.get(`/balance/${cardNumber}`);
    return response.data;
  },
};