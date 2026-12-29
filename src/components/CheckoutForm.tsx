import { FormEvent, useState } from "react";
import { createPaymentIntent, CartItem } from "../lib/api";

export function CheckoutForm({ items }: { items: CartItem[] }) {
  const [email, setEmail] = useState("");
  const [promo, setPromo] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const total = items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      await createPaymentIntent({ amount: total, currency: "USD", email });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} aria-label="Checkout">
      <label>
        Email
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Promo code
        <input value={promo} onChange={(e) => setPromo(e.target.value.toUpperCase())} placeholder="ACME10" />
      </label>
      <p>Total: {(total / 100).toFixed(2)} USD</p>
      <button disabled={status === "submitting" || items.length === 0}>Pay now</button>
      {status === "done" && <p role="status">Payment authorised</p>}
      {status === "error" && <p role="alert">Payment failed, try again</p>}
    </form>
  );
}
