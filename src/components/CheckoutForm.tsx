import { FormEvent, useState } from "react";
import { createPaymentIntent, CartItem } from "../lib/api";

export function CheckoutForm({ items }: { items: CartItem[] }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const total = items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
  const cartEmpty = items.length === 0;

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
      <p>Total: {(total / 100).toFixed(2)} USD</p>
      <button
        type="submit"
        disabled={status === "submitting" || cartEmpty}
        aria-describedby={cartEmpty ? "pay-empty-hint" : undefined}
      >
        Pay now
      </button>
      {cartEmpty && (
        <p id="pay-empty-hint" className="pay-hint">
          Add an item to continue
        </p>
      )}
      {status === "done" && <p role="status">Payment authorised</p>}
      {status === "error" && <p role="alert">Payment failed, try again</p>}
    </form>
  );
}
