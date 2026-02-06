import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const items = cart?.items || [];
  const totalQuantity = cart?.totalQuantity || 0;
  const totalPrice = cart?.totalPrice || 0;

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "30px",
        borderRadius: "12px",
        backgroundColor: "#f9fafb",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        🛒 Shopping Cart
      </h2>

      <button
        onClick={() =>
          dispatch(
            addToCart({
              id: Date.now(),
              name: "Sample Product",
              price: 1000,
            })
          )
        }
        style={{
          padding: "10px 16px",
          backgroundColor: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Add Sample Product
      </button>

      {items.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>
          Cart is empty
        </p>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h4 style={{ margin: "0 0 8px 0" }}>{item.name}</h4>
              <p style={{ margin: "4px 0" }}>Price: ₹{item.price}</p>
              <p style={{ margin: "4px 0" }}>
                Quantity: {item.quantity}
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => dispatch(increaseQuantity(item.id))}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#16a34a",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                +
              </button>

              <button
                onClick={() => dispatch(decreaseQuantity(item.id))}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#f59e0b",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                -
              </button>

              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#dc2626",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      <div
        style={{
          marginTop: "20px",
          paddingTop: "20px",
          borderTop: "2px solid #e5e7eb",
        }}
      >
        <h3>Total Items: {totalQuantity}</h3>
        <h3>Total Price: ₹{totalPrice}</h3>

        {items.length > 0 && (
          <button
            onClick={() => dispatch(clearCart())}
            style={{
              marginTop: "10px",
              padding: "10px 16px",
              backgroundColor: "#ef4444",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Clear Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Cart;
