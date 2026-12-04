
import { Link, useParams, useNavigate, useOutletContext } from "react-router-dom";

function SingleFood() {
  const { id } = useParams();
  const { foods } = useOutletContext();
  const navigate = useNavigate();

  const selectedFood = foods.find(
    (item) => item.id === Number(id)
  );

  const currentIndex = foods.findIndex(
    (item) => item.id === Number(id)
  );

  if (!selectedFood) {
    return (
      <section className="single-food">
        <h2 className="loading-food">Food Not Found!</h2>
        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </section>
    );
  }

  return (
        <section className="single-food">
            <div className="single-food-container">
              <div className="single-food-image">
                <img
                  src={`http://localhost:3000/img/${selectedFood.image}`}
                  alt={selectedFood.name}
                />
              </div>
              <div className="single-food-content">
                <span className="food-category">TASTE THE DIFFERENCE</span>
                <h1>{selectedFood.name}</h1>
                <p className="single-description">
                  {selectedFood.description ||
                    "Enjoy this delicious food, freshly prepared with fresh and quality ingredients. Perfect for satisfying your cravings!"}
                </p>
                <div className="single-price">
                  <div>
                    <span>Our Price</span>
                    <h2>₹{selectedFood.price}</h2>
                  </div>
                  <div className="quantity-box">
                    <span>Available Quantity</span>
                    <h3>{selectedFood.quantity}</h3>
                  </div>
                </div>
                <div className="food-navigation">
                  <button
                    onClick={() => {
                      if (currentIndex > 0) {
                        navigate(`/food/${foods[currentIndex - 1].id}`);
                      }
                    }}
                    disabled={currentIndex <= 0}
                  >
                    ←
                  </button>
                  <Link to="/" className="back-home">
                    Back to Home
                  </Link>
                  <button
                    onClick={() => {
                      if (currentIndex < foods.length - 1) {
                        navigate(`/food/${foods[currentIndex + 1].id}`);
                      }
                    }}
                    disabled={currentIndex < 0 || currentIndex >= foods.length - 1}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
        </section>
  );
}

export default SingleFood;
