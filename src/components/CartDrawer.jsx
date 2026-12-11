import { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  if (!cartOpen) return null;

  const freeShippingThreshold = 500;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      setCartOpen(false);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer Panel */}
      <aside
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        aria-label="Shopping Cart"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#8a286d]" />
            <h2 className="text-base font-semibold text-neutral-900">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping meter */}
        <div className="bg-neutral-50 px-6 py-3 border-b border-neutral-200">
          <p className="text-xs text-neutral-600 mb-1.5">
            {remaining === 0
              ? 'You unlocked complimentary white-glove delivery!'
              : `Add $${remaining.toFixed(0)} more for free white-glove delivery`}
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full bg-[#8a286d] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="h-14 w-14 text-emerald-600 mb-3" />
              <h3 className="text-lg font-semibold text-neutral-900">Order Confirmed!</h3>
              <p className="mt-1 text-sm text-neutral-500 max-w-xs">
                Thank you for shopping with Looma Home. Your order details are on the way.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-12 w-12 text-neutral-300 mb-3" />
              <p className="text-sm font-medium text-neutral-700">Your cart is empty</p>
              <p className="mt-1 text-xs text-neutral-500">
                Explore our living room collection to find your centerpiece.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {cart.map((item) => (
                <li key={`${item.id}-${item.color}`} className="flex gap-4 py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-md object-cover bg-neutral-100"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-neutral-900">
                          {item.name}
                        </h3>
                        <p className="text-xs text-neutral-500">{item.color}</p>
                      </div>
                      <p className="text-sm font-semibold text-neutral-900">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.color, -1)}
                          aria-label="Decrease quantity"
                          className="p-1 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.color, 1)}
                          aria-label="Increase quantity"
                          className="p-1 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.color)}
                        aria-label="Remove item"
                        className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkedOut && (
          <div className="border-t border-neutral-200 bg-neutral-50 px-6 py-4">
            <div className="flex items-center justify-between text-sm font-semibold text-neutral-900 mb-4">
              <span>Subtotal</span>
              <span>${cartSubtotal.toLocaleString()}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-sm bg-[#8a286d] py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#731f5a] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
