
import { useState } from "react";
import { Link, useOutletContext, useNavigate } from "react-router-dom";

function AddBlog() {
  const { getFoods } = useOutletContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", formData.name);
    data.append("price", formData.price);
    data.append("quantity", formData.quantity);
    data.append("description", formData.description);

    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      const response = await fetch("http://localhost:3000/food", {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        throw new Error("Operation failed");
      }

      await getFoods();

      alert("Blog Added Successfully!");

      setFormData({
        name: "",
        price: "",
        quantity: "",
        description: "",
        image: null,
      });

      navigate("/");
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <section className="add-blog-section">
      <div className="add-blog-container">
        <div className="add-blog-form-wrapper">
          <h2>Add New Blog</h2>

          <span className="form-tag">
            CREATE SOMETHING DELICIOUS
          </span>

          <form className="add-blog-form" onSubmit={handleSubmit}>
            <label>Food Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter food name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <div className="form-row">
              <div>
                <label>Price</label>

                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Quantity</label>

                <input
                  type="number"
                  name="quantity"
                  placeholder="Enter quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label>Description</label>

            <textarea
              name="description"
              placeholder="Write your food description..."
              value={formData.description}
              onChange={handleChange}
              required
            />

            <label>Food Image</label>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              required
            />

            <div className="form-buttons">
              <Link to="/" className="back-home-btn">
                ← Back to Home
              </Link>

              <button type="submit">
                Publish Blog →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default AddBlog;
