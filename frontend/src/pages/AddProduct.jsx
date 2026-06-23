import axios from "axios";
import { useState } from "react";

function AddProduct() {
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

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3005/product/addproduct",
        product
      );

      alert(res.data.msg);

      // Form values will remain after adding product
      // because we are NOT resetting state

    } catch (err) {
      console.log(err);
      alert("Failed to add product");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center py-5"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "600px",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4">
          Add Product
        </h2>

        <input
          className="form-control mb-3"
          name="name"
          value={product.name}
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="slug"
          value={product.slug}
          placeholder="Slug"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="description"
          value={product.description}
          placeholder="Description"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="price"
          value={product.price}
          placeholder="Price"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="discountPrice"
          value={product.discountPrice}
          placeholder="Discount Price"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="stock"
          value={product.stock}
          placeholder="Stock"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="category"
          value={product.category}
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          className="form-control mb-4"
          name="images"
          value={product.images}
          placeholder="Image URL"
          onChange={handleChange}
        />

        <button
          className="btn btn-success w-100"
          onClick={addProduct}
        >
          Add Product
        </button>
      </div>
    </div>
  );
}

export default AddProduct;