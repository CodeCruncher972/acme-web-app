import axios from "axios";

export interface CartItem { id: string; name: string; quantity: number; unitPrice: number; currency: string; }

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api", timeout: 15000 });

export async function fetchCart(): Promise<CartItem[]> {
  const { data } = await api.get("/v1/cart");
  return data.items ?? [];
}

export async function createPaymentIntent(input: { amount: number; currency: string; email: string }) {
  const { data } = await api.post("/v1/payment-intents", input, { headers: { "Idempotency-Key": crypto.randomUUID() } });
  return data;
}
