function Cart({ cartItems }) {
  return (
    <>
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
              justifyContent: "center", // CENTER CONTENT
              alignItems: "center",
              rowGap: "10px",
            }}
          >
            <h2
              style={{
                fontSize: "22px",
                fontWeight: "700",
                color: "#333",
                marginBottom: "8px",
              }}
            >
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
                marginBottom: "10px",
              }}
            >
              Rs {item.price}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
export default Cart;
