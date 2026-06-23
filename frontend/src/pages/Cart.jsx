import { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const cartKey =
    user && `cart_${user.email}`;

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const items =
      JSON.parse(
        localStorage.getItem(cartKey)
      ) || [];

    setCart(items);
  };

  const updateCart = (updatedCart) => {
    localStorage.setItem(
      cartKey,
      JSON.stringify(updatedCart)
    );

    setCart(updatedCart);
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    updateCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id
        ? {
            ...item,
            quantity:
              item.quantity > 1
                ? item.quantity - 1
                : 1,
          }
        : item
    );

    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => item._id !== id
    );

    updateCart(updatedCart);
  };

  const totalItems = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );

  const buyNow = () => {
    alert(
      `Order Placed Successfully!\n\nTotal Amount: ₹${totalPrice}`
    );

    localStorage.removeItem(cartKey);

    setCart([]);
  };

  return (
    <div className="container mt-5">

      <h1 className="mb-4">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <div className="row">

          {/* Products Section */}
          <div className="col-md-8">

            {cart.map((item) => (
              <div
                className="card cart-item mb-4 p-3 shadow-sm"
                key={item._id}
              >
                <div className="row">

                  <div className="col-md-4">
                    <img
                      src={item.images}
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{
                        height: "250px",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  <div className="col-md-8">

                    <h3>{item.name}</h3>

                    <h4 className="text-success">
                      ₹{item.price}
                    </h4>

                    <p>
                      Quantity:
                      {" "}
                      {item.quantity}
                    </p>

                    <p>
                      Total:
                      {" "}
                      ₹
                      {item.price *
                        item.quantity}
                    </p>

                    <div className="d-flex gap-2">

                      <button
                        className="btn btn-success"
                        onClick={() =>
                          increaseQty(
                            item._id
                          )
                        }
                      >
                        +
                      </button>

                      <button
                        className="btn btn-warning"
                        onClick={() =>
                          decreaseQty(
                            item._id
                          )
                        }
                      >
                        -
                      </button>

                      <button
                        className="btn btn-danger"
                        onClick={() =>
                          removeItem(
                            item._id
                          )
                        }
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* Bill Section */}
          <div className="col-md-4">

            <div
  className="card bill-card shadow-lg p-4"
  style={{
    position: "sticky",
    top: "20px",
  }}
>
  <h4>Price Details</h4>

  <div
    style={{
      background: "#fff0f7",
      padding: "15px",
      borderRadius: "15px",
      marginTop: "15px",
    }}
  >
    <p>
      Total Items: <strong>{totalItems}</strong>
    </p>

    <p>
      Sub Total: <strong>₹{totalPrice}</strong>
    </p>

    <p>
      Delivery: <strong>Free</strong>
    </p>

    <hr />

    <h4
      style={{
        color: "#d977a9",
        fontWeight: "bold",
      }}
    >
      Grand Total: ₹{totalPrice}
    </h4>
  </div>

  <button
    className="btn primary-btn w-100 mt-3"
    onClick={buyNow}
  >
    Buy Now
  </button>
</div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;