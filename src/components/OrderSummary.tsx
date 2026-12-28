import { CartItem } from "../lib/api";

export function OrderSummary({ items }: { items: CartItem[] }) {
  const total = items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
  const currency = items[0]?.currency ?? "USD";
  return (
    <section aria-label="Order summary" className="order-summary">
      <h2>Order summary</h2>
      <p>{items.length} item(s) — {(total / 100).toFixed(2)} {currency}</p>
    </section>
  );
}
