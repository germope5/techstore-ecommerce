import Stripe from 'stripe';
import { appConfig } from '../../config/app-config';

// Initialize a singleton instance of the Stripe client
const stripeKey = appConfig.integrations.paymentGateway.apiKey || 'sk_test_mockkey';

export const stripe = new Stripe(stripeKey, {
  apiVersion: '2023-10-16' as any, // Using stable API version
});

export const createPaymentIntent = async (amount: number, currency: string = 'usd') => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency,
    });
    return paymentIntent;
  } catch (error) {
    console.error("Error creating Stripe PaymentIntent:", error);
    throw error;
  }
};
