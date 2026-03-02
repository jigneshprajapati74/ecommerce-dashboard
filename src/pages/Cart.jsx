import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Cart() {
  const [cart, setCart] = useState([]);
  const exchangeRate = 83; // USD to INR

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const updateQuantity = (id, type) => {
    let updatedCart = cart.map((item) => {
      if (item.id === id) {
        if (type === "increase") {
          return { ...item, quantity: item.quantity + 1 };
        } else if (type === "decrease" && item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 };
        }
      }
      return item;
    });

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * exchangeRate * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Cart</h1>

        {cart.length === 0 && <p>Your cart is empty.</p>}

        {cart.map((item) => {
          const priceInRupees = Math.round(item.price * exchangeRate);

          return (
            <div
              key={item.id}
              className="flex justify-between items-center border p-4 mb-4 rounded"
            >
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p>₹ {priceInRupees}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, "decrease")}
                  className="px-2 bg-gray-300 rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, "increase")}
                  className="px-2 bg-gray-300 rounded"
                >
                  +
                </button>

                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}

        <h2 className="text-xl font-bold mt-4">
          Total: ₹ {Math.round(total)}
        </h2>
      </div>
    </>
  );
}

export default Cart;