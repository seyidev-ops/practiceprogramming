import { useEffect, useState } from 'react';
import { useSearchParams, Link as RouterLink } from 'react-router-dom';
// This page uses Material UI (MUI) components instead of Bootstrap, so you can see a second UI library.
import { Card, CardContent, Typography, Button, Alert, CircularProgress, Divider, Box } from '@mui/material';
import { api, money } from '../api.js';

export default function PaymentResult() {
  const [params] = useSearchParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const cancelled = params.get('cancelled');

  useEffect(() => {
    if (cancelled) return;
    api('/payments/verify', {
      method: 'POST',
      body: { orderId: params.get('orderId'), sessionId: params.get('session_id'), demo: Boolean(params.get('demo')) },
    }).then(setOrder).catch((e) => setError(e.message));
  }, [params, cancelled]);

  return (
    <Box sx={{ maxWidth: 520, mx: 'auto', my: 6, px: 2 }}>
      <Card elevation={3}>
        <CardContent sx={{ textAlign: 'center', p: 4 }}>
          {cancelled && <Alert severity="warning">Payment was cancelled. Your order is saved but not paid.</Alert>}
          {error && <Alert severity="error">{error}</Alert>}
          {!cancelled && !error && !order && <CircularProgress color="error" />}
          {order && (
            <>
              <Typography variant="h2" component="div">{order.status === 'paid' ? '🎉' : '⚠️'}</Typography>
              <Typography variant="h5" gutterBottom>
                {order.status === 'paid' ? 'Payment successful!' : 'Payment not completed'}
              </Typography>
              <Typography color="text.secondary">Order #{order._id.slice(-6).toUpperCase()} from {order.restaurant_name}</Typography>
              <Divider sx={{ my: 2 }} />
              {order.items.map((i) => (
                <Typography key={i.item_id} variant="body2">{i.quantity} × {i.name} — {money(i.price * i.quantity)}</Typography>
              ))}
              <Typography variant="h6" sx={{ mt: 1 }}>Total: {money(order.total)}</Typography>
              {order.payment?.provider === 'demo' && (
                <Alert severity="info" sx={{ mt: 2, textAlign: 'left' }}>
                  Demo mode: no real money moved. Add a Stripe test key to the backend .env to use real test payments.
                </Alert>
              )}
            </>
          )}
          <Button component={RouterLink} to="/" variant="contained" color="error" sx={{ mt: 3 }}>Back to home</Button>
        </CardContent>
      </Card>
    </Box>
  );
}
