import { useEffect, useState } from "react";
import { CheckoutForm } from "./components/CheckoutForm";
import { fetchCart, CartItem } from "./lib/api";

export function App() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCart().then(setItems).catch(() => setError("Unable to load cart"));
  }, []);

  return (
    <main className="app">
      <h1>ACME Checkout</h1>
      {error && <p role="alert">{error}</p>}
      <ul>
        {items.map((it) => (
          <li key={it.id}>{it.name} — {it.quantity} × {(it.unitPrice / 100).toFixed(2)} {it.currency}</li>
        ))}
      </ul>
      <CheckoutForm items={items} />
    </main>
  );
}
