import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Card,
  CardContent,
  Grid,
  Alert,
} from '@mui/material';
import {
  AccountBalance,
  Logout,
  Refresh,
  AdminPanelSettings,
  Assessment,
} from '@mui/icons-material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { apiService, Transaction } from '../services/api';

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchTransactions = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      const data = await apiService.getAllTransactions();
      setTransactions(data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to fetch transactions' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'ID',
      width: 80,
    },
    {
      field: 'cardNumber',
      headerName: 'Card Number',
      width: 150,
      renderCell: (params) => `****${params.value.slice(-4)}`,
    },
    {
      field: 'type',
      headerName: 'Type',
      width: 100,
      renderCell: (params) => (
        <Box
          sx={{
            color: params.value === 'topup' ? 'success.main' : 'primary.main',
            fontWeight: 'bold',
          }}
        >
          {params.value.toUpperCase()}
        </Box>
      ),
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 120,
      type: 'number',
      renderCell: (params) => `$${params.value.toFixed(2)}`,
    },
    {
      field: 'timestamp',
      headerName: 'Timestamp',
      width: 180,
      renderCell: (params) => new Date(params.value).toLocaleString(),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Box
          sx={{
            px: 1,
            py: 0.5,
            borderRadius: 1,
            color: 'white',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            bgcolor: params.value === 'SUCCESS' ? 'success.main' : 'error.main',
          }}
        >
          {params.value}
        </Box>
      ),
    },
    {
      field: 'reason',
      headerName: 'Reason',
      width: 200,
      flex: 1,
    },
  ];

  // Calculate statistics
  const successfulTransactions = transactions.filter(t => t.status === 'SUCCESS');
  const totalAmount = successfulTransactions.reduce((sum, t) => sum + t.amount, 0);
  const topUps = successfulTransactions.filter(t => t.type === 'topup');
  const withdrawals = successfulTransactions.filter(t => t.type === 'withdraw');

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <>
      {/* App Bar */}
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Toolbar>
          <AdminPanelSettings sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Super Admin Dashboard
          </Typography>
          <IconButton color="inherit" onClick={fetchTransactions}>
            <Refresh />
          </IconButton>
          <IconButton color="inherit" onClick={handleLogout}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        {message && (
          <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        )}

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <Assessment sx={{ mr: 1 }} />
                  <Typography variant="h6">Total Transactions</Typography>
                </Box>
                <Typography variant="h3">{transactions.length}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(45deg, #4CAF50 30%, #45a049 90%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <AccountBalance sx={{ mr: 1 }} />
                  <Typography variant="h6">Total Amount</Typography>
                </Box>
                <Typography variant="h3">${totalAmount.toFixed(0)}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(45deg, #FF9800 30%, #F57C00 90%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <Typography variant="h6">Top-ups</Typography>
                </Box>
                <Typography variant="h3">{topUps.length}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(45deg, #9C27B0 30%, #8E24AA 90%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <Typography variant="h6">Withdrawals</Typography>
                </Box>
                <Typography variant="h3">{withdrawals.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Transactions Table */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              All System Transactions
            </Typography>
            <Box sx={{ height: 600, width: '100%' }}>
              <DataGrid
                rows={transactions}
                columns={columns}
                loading={isLoading}
                pageSizeOptions={[5, 10, 25, 50]}
                initialState={{
                  pagination: {
                    paginationModel: { pageSize: 10 },
                  },
                  sorting: {
                    sortModel: [{ field: 'timestamp', sort: 'desc' }],
                  },
                }}
                sx={{
                  '& .MuiDataGrid-root': {
                    border: 'none',
                  },
                  '& .MuiDataGrid-cell': {
                    borderBottom: '1px solid #f0f0f0',
                  },
                  '& .MuiDataGrid-columnHeaders': {
                    backgroundColor: '#f5f5f5',
                    borderBottom: '1px solid #e0e0e0',
                  },
                }}
              />
            </Box>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}