import { useState } from "react";

function Checkout({ cartItems }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.address ||
      !formData.phone
    ) {
      alert("Please fill all details");
      return;
    }

    console.log("Order Details:", formData);
    console.log("Cart Items:", cartItems);

    alert("Order placed successfully!");
  };

  return (
    <>
      {/* CART ITEMS */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
          justifyContent: "center",
          // backgroundColor: "bisque",
          padding: "30px",
        }}
      >
        {cartItems.map((item, index) => (
          <div
            key={index}
            style={{
              width: "300px",
              height: "320px",
              background: "linear-gradient(135deg, #ffffff, #fff4e6)",
              borderRadius: "18px",
              padding: "20px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              rowGap: "10px",
            }}
          >
            <h2 style={{ fontSize: "22px", fontWeight: "700" }}>
              {item.title}
            </h2>

            <span
              style={{
                backgroundColor: "#ff7a18",
                color: "#fff",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "18px",
                fontWeight: "600",
              }}
            >
              Rs {item.price}
            </span>
          </div>
        ))}
      </div>

      {/* CHECKOUT FORM */}
      <div
        style={{
          maxWidth: "500px",
          margin: "40px auto",
          padding: "25px",
          borderRadius: "16px",
          backgroundColor: "#fff",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Delivery Details
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          value={formData.address}
          onChange={handleChange}
          style={{ ...inputStyle, height: "80px" }}
        />

        <button
          onClick={placeOrder}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "18px",
            fontWeight: "600",
            backgroundColor: "#ff7a18",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          Place Order
        </button>
      </div>
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

export default Checkout;
