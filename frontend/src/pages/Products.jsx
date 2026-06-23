import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const { category } = useParams();

  useEffect(() => {
    getProducts();
  }, [category]);

  const getProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3005/product/products"
      );

      if (category) {
        const filtered = res.data.filter(
          (item) =>
            item.category?.toLowerCase() ===
            category.toLowerCase()
        );

        setProducts(filtered);
      } else {
        setProducts(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Search Filter
  const filteredProducts = products.filter((item) =>
    item.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        {category
          ? `${category} Products`
          : "Products"}
      </h1>

      {/* Search Bar */}
      <input
        className="form-control mb-4"
        placeholder="🔍 Search Products..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          borderRadius: "30px",
          padding: "15px 20px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "25px",
        }}
      >
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              key={item._id}
              className="card product-card"
            >
              <img
                src={item.images}
                alt={item.name}
                className="card-img-top product-img"
              />

              <div className="card-body">
                <span
                  className="badge mb-2"
                  style={{
                    background: "#ffe5f1",
                    color: "#d977a9",
                  }}
                >
                  {item.category}
                </span>

                <h5 className="fw-bold">
                  {item.name}
                </h5>

                <p className="price">
                  ₹{item.price}
                </p>

                <Link
                  to={`/product/${item.slug}`}
                  className="btn primary-btn w-100"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))
        ) : (
          <h3
            style={{
              textAlign: "center",
              gridColumn: "1 / -1",
              color: "#777",
            }}
          >
            No products found
          </h3>
        )}
      </div>
    </div>
  );
}

export default Products;