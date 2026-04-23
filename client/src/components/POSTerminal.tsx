import { useState } from "react";
import { Trash2, Plus, Minus, DollarSign, X } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface POSTerminalProps {
  onTransactionComplete: (total: number, items: number) => void;
}

/**
 * POSTerminal Component - Sylla POS
 * Warm Professional Design
 * - Interactive product grid with quick add buttons
 * - Real-time cart calculation
 * - Payment processing interface
 * - Smooth animations and transitions
 */

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Coffee", price: 4.99 },
  { id: 2, name: "Espresso", price: 3.99 },
  { id: 3, name: "Cappuccino", price: 5.99 },
  { id: 4, name: "Latte", price: 5.49 },
  { id: 5, name: "Croissant", price: 3.50 },
  { id: 6, name: "Muffin", price: 4.00 },
  { id: 7, name: "Sandwich", price: 7.99 },
  { id: 8, name: "Salad", price: 8.99 },
];

export default function POSTerminal({ onTransactionComplete }: POSTerminalProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const addToCart = (product: (typeof SAMPLE_PRODUCTS)[0]) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setShowSuccess(true);
    setTimeout(() => {
      onTransactionComplete(total, itemCount);
      setCart([]);
      setShowSuccess(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-4xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>New Transaction</h2>
        <button
          onClick={() => setCart([])}
          className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Grid */}
        <div className="lg:col-span-2">
          <div className="card-sylla-lg">
            <h3 className="text-2xl text-foreground mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Products</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {SAMPLE_PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="p-4 bg-muted hover:bg-secondary/20 rounded-xl transition-all duration-300 hover:shadow-md text-left group"
                >
                  <p className="font-body font-semibold text-foreground group-hover:text-accent transition-colors">
                    {product.name}
                  </p>
                  <p className="text-body-sm text-muted-foreground mt-2">
                    ${product.price.toFixed(2)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <div className="card-sylla-lg bg-gradient-to-br from-accent/5 to-accent/10 sticky top-24">
            <h3 className="text-2xl text-foreground mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Cart</h3>

            {cart.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-body-md text-muted-foreground">Cart is empty</p>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-white rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-body font-semibold text-foreground text-sm">
                          {item.name}
                        </p>
                        <p className="text-body-sm text-muted-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-muted rounded transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-body font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-muted rounded transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 hover:bg-destructive/10 text-destructive rounded transition-colors ml-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="border-t-2 border-border pt-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="text-body-md text-muted-foreground">Items:</p>
                    <p className="font-body font-semibold text-foreground">{itemCount}</p>
                  </div>
                  <div className="flex justify-between items-center bg-secondary/20 p-3 rounded-lg">
                    <p className="text-body-lg font-semibold text-foreground">Total:</p>
                    <p className="text-3xl text-accent" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>${total.toFixed(2)}</p>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    disabled={showSuccess}
                    className={`w-full py-4 rounded-full font-body font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      showSuccess
                        ? "bg-secondary text-secondary-foreground"
                        : "btn-sylla-primary"
                    }`}
                  >
                    {showSuccess ? (
                      <>
                        <span>✓ Success!</span>
                      </>
                    ) : (
                      <>
                        <DollarSign size={20} />
                        Complete Sale
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
