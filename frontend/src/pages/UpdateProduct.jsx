import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function UpdateProduct() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    discountPrice: "",
    stock: "",
    category: "",
    images: "",
  });

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    const res = await axios.get(
      `http://localhost:3005/product/${slug}`
    );

    setProduct(res.data);
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const updateProduct = async () => {
    try {
      await axios.put(
        `http://localhost:3005/product/update/${product._id}`,
        product
      );

      alert("Product Updated");

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">

        <h2>Update Product</h2>

        <input className="form-control mb-2"
          name="name"
          value={product.name}
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          name="slug"
          value={product.slug}
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          name="description"
          value={product.description}
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          name="price"
          value={product.price}
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          name="discountPrice"
          value={product.discountPrice}
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          name="stock"
          value={product.stock}
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          name="category"
          value={product.category}
          onChange={handleChange}
        />

        <input className="form-control mb-3"
          name="images"
          value={product.images}
          onChange={handleChange}
        />

        <button
          className="btn btn-success"
          onClick={updateProduct}
        >
          Update Product
        </button>

      </div>
    </div>
  );
}

export default UpdateProduct;