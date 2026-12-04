
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useOutletContext } from "react-router-dom";

function EditFood() {
  const { id } = useParams();
  const { foods, getFoods } = useOutletContext();
  const navigate = useNavigate();

  const selectedFood = foods.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    if (selectedFood) {
      setFormData({
        name: selectedFood.name || "",
        price: selectedFood.price || "",
        quantity: selectedFood.quantity || "",
        description: selectedFood.description || "",
        image: null,
      });
    }
  }, [selectedFood]);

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
      const response = await fetch(
        `http://localhost:3000/food/${id}`,
        {
          method: "PUT",
          body: data,
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      await getFoods();

      alert("Food Updated Successfully!");

      navigate("/menu");
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  };

  if (!selectedFood) {
    return <h2 className="loading-food">Food Not Found!</h2>;
  }

  return (
    <section className="add-blog-section">
      <div className="add-blog-container">
        <div className="add-blog-form-wrapper">
          <h2>Edit Food</h2>

          <span className="form-tag">
            UPDATE YOUR FOOD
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

            <p>
              Current Image: {selectedFood.image}
            </p>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
            />

            <div className="form-buttons">
              <Link to="/menu" className="back-home-btn">
                ← Back to Menu
              </Link>

              <button type="submit">
                Update Food →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default EditFood;
