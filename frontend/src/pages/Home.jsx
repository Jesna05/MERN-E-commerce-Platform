import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

import skincare from "../assets/skincare.jpg";
import haircare from "../assets/haircare.jpg";
import bodycare from "../assets/bodycare.jpg";

function Home() {
    const navigate = useNavigate();

  const categories = [
    {
      name: "Skincare",
      image: skincare,
    },
    {
      name: "Hair Care",
      image: haircare,
    },
    {
      name: "Cosmetics",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    },
    {
      name: "Body Care",
      image: bodycare,
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Your Beauty, Our Passion</h1>

          <p>
            Explore exclusive skincare, cosmetics, and haircare collections with amazing offers and fast delivery.
          </p>

         <button
  className="shop-btn"
  onClick={() => navigate("/products")}
>
  Explore Collection
</button>
        </div>
      </section>

      <section className="category-section"
      id ="categories">
        <h2 className="category-title">
          Shop By Category
        </h2>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products/${cat.name}`}
              style={{
                textDecoration: "none",
              }}
            >
              <div className="category-card">
                <img
                  src={cat.image}
                  alt={cat.name}
                />

                <div className="overlay">
                  <h3>{cat.name}</h3>

                  <p>
                    Discover premium products →
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;