import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  Alert,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  AppBar,
  Toolbar,
  IconButton,
  Chip,
} from '@mui/material';
import {
  AccountBalance,
  Logout,
  Send,
  Refresh,
  TrendingUp,
  Receipt,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  apiService,
  TransactionRequest,
  Transaction,
  CardBalanceResponse,
} from '../services/api';

export default function CustomerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [balance, setBalance] = useState<CardBalanceResponse | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchData = async () => {
    if (!user?.cardNumber) return;

    try {
      const [balanceData, transactionsData] = await Promise.all([
        apiService.getCardBalance(user.cardNumber),
        apiService.getTransactionsByCard(user.cardNumber),
      ]);

      setBalance(balanceData);
      setTransactions(transactionsData);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to fetch data' });
    }
  };

  const handleTopUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.cardNumber || !amount) return;

    setIsLoading(true);
    setMessage(null);

    try {
      const request: TransactionRequest = {
        cardNumber: user.cardNumber,
        pin: '1234', // In real app, this would be entered by user
        amount: parseFloat(amount),
        type: 'topup',
      };

      const response = await apiService.submitTransaction(request);

      if (response.success) {
        setMessage({ type: 'success', text: response.message });
        setAmount('');
        fetchData(); // Refresh data
      } else {
        setMessage({ type: 'error', text: response.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Transaction failed' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusColor = (status: string) => {
    return status === 'SUCCESS' ? 'success' : 'error';
  };

  useEffect(() => {
    fetchData();
  }, [user?.cardNumber]);

  return (
    <>
      {/* App Bar */}
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Toolbar>
          <AccountBalance sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Customer Dashboard - {balance?.customerName || 'Loading...'}
          </Typography>
          <IconButton color="inherit" onClick={() => fetchData()}>
            <Refresh />
          </IconButton>
          <IconButton color="inherit" onClick={handleLogout}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {message && (
          <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        )}

        <Grid container spacing={3}>
          {/* Balance Card */}
          <Grid item xs={12} md={4}>
            <Card sx={{ background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <AccountBalance sx={{ mr: 1 }} />
                  <Typography variant="h6">Account Balance</Typography>
                </Box>
                <Typography variant="h3" component="div">
                  ${balance?.balance?.toFixed(2) || '0.00'}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Card: ****{user?.cardNumber?.slice(-4)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Top-up Form */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <TrendingUp sx={{ mr: 1, color: 'success.main' }} />
                  <Typography variant="h6">Top-Up Account</Typography>
                </Box>
                <Box component="form" onSubmit={handleTopUp}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Amount"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        inputProps={{ min: '0.01', step: '0.01' }}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={isLoading}
                        startIcon={<Send />}
                        sx={{
                          background: 'linear-gradient(45deg, #4CAF50 30%, #45a049 90%)',
                          '&:hover': {
                            background: 'linear-gradient(45deg, #45a049 30%, #4CAF50 90%)',
                          },
                        }}
                      >
                        {isLoading ? 'Processing...' : 'Top-Up'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Transaction History */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Receipt sx={{ mr: 1 }} />
                  <Typography variant="h6">Transaction History</Typography>
                </Box>
                {transactions.length > 0 ? (
                  <Paper variant="outlined">
                    <List>
                      {transactions.map((transaction, index) => (
                        <React.Fragment key={transaction.id}>
                          <ListItem>
                            <ListItemText
                              primary={
                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                  <Box>
                                    <Typography variant="subtitle1" component="span">
                                      {transaction.type.toUpperCase()} - ${transaction.amount.toFixed(2)}
                                    </Typography>
                                    <Chip
                                      label={transaction.status}
                                      color={getStatusColor(transaction.status)}
                                      size="small"
                                      sx={{ ml: 1 }}
                                    />
                                  </Box>
                                  <Typography variant="body2" color="text.secondary">
                                    {formatDate(transaction.timestamp)}
                                  </Typography>
                                </Box>
                              }
                              secondary={transaction.reason}
                            />
                          </ListItem>
                          {index < transactions.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                    </List>
                  </Paper>
                ) : (
                  <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 4 }}>
                    No transactions found
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}