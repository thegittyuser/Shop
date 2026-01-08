function Shop({ addToCart }) {
  const products = [
    { id: 1, title: "Product 1", price: 500 },
    { id: 2, title: "Product 2", price: 400 },
    { id: 3, title: "Product 3", price: 300 },
    { id: 4, title: "Product 4", price: 600 },
    { id: 5, title: "Product 5", price: 450 },
    { id: 6, title: "Product 6", price: 550 },
    { id: 7, title: "Product 7", price: 800 },
    { id: 8, title: "Product 8", price: 1000 },
  ];

  return (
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
      {products.map((item) => (
        <div
          key={item.id}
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

          <button
            style={{
              padding: "10px 22px",
              backgroundColor: "#222",
              color: "#fff",
              border: "none",
              borderRadius: "30px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Shop;
