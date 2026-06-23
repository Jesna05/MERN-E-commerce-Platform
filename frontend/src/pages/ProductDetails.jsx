import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate,Link } from "react-router-dom";

function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
  try {
    console.log("Slug:", slug);

    const res = await axios.get(
      `http://localhost:3005/product/${slug}`
    );

    console.log("Response:", res.data);

    setProduct(res.data);
  } catch (error) {
    console.log(error);
  }
};

const addToCart = () => {
  const user =
    JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please Login First");
    return;
  }

  const cartKey = `cart_${user.email}`;

  let cart =
    JSON.parse(
      localStorage.getItem(cartKey)
    ) || [];

  const existing =
    cart.find(
      (item) =>
        item._id === product._id
    );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem(
    cartKey,
    JSON.stringify(cart)
  );

  alert("Added To Cart");
};

const deleteProduct = async () => {
  if (
    !window.confirm(
      "Are you sure you want to delete?"
    )
  )
    return;

  try {
    await axios.delete(
      `http://localhost:3005/product/delete/${product._id}`
    );

    alert("Deleted Successfully");

    navigate("/");
  } catch (error) {
    console.log(error);
  }
};
  <div className="d-flex gap-2">

  {product && (
  <Link
    to={`/update-product/${product.slug}`}
    className="btn btn-warning"
  >
    Update Product
  </Link>
)}

  <button
    className="btn btn-danger"
    onClick={deleteProduct}
  >
    Delete Product
  </button>

  <button
    className="btn btn-success"
    onClick={addToCart}
  >
    Add To Cart
  </button>

</div>

  if (!product) {
    return (
      <div className="container mt-5">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <div className="row">
          <div className="col-md-5">
            <img
              src={product.images}
              alt={product.name}
              className="img-fluid rounded"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/400x400?text=No+Image";
              }}
            />
          </div>

          <div className="col-md-7">
            <h1>{product.name}</h1>

            <p className="mt-3">
              {product.description}
            </p>

            <h3 className="text-success">
              ₹{product.price}
            </h3>

            <p>
              <strong>Category:</strong>{" "}
              {product.category}
            </p>

            <p>
              <strong>Stock:</strong>{" "}
              {product.stock}
            </p>

            <div className="d-flex gap-2">

  <Link
    to={`/update-product/${product.slug}`}
    className="btn btn-warning"
  >
    Update Product
  </Link>

  <button
    className="btn btn-danger"
    onClick={deleteProduct}
  >
    Delete Product
  </button>

  <button
    className="btn btn-success"
    onClick={addToCart}
  >
    Add To Cart
  </button>

</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;