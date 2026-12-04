
import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./style.css";

import logo from "./img/logo.png";
import food from "./img/food.png";
import insta from "./img/insta.png";
import facebook from "./img/facebook.png";
import x from "./img/x.png";
import youtube from "./img/youtube.png";

function Food() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  const getFoods = async () => {
    try {
      const response = await fetch("http://localhost:3000/food");
      const data = await response.json();
      setFoods(data);
    } catch (error) {
      console.log("Error fetching food:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFoods();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <header className="navbar">
        <Link to="/" className="logo">
          <img src={logo} alt="FlavorHub Logo" />
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/add-blog">Add Blog</Link>
          <Link to="/menu">Menu</Link>
        </nav>

        <div className="nav-right">
          <button className="signin">Sign in</button>
        </div>
      </header>

      {loading ? (
        <h2 className="loading-food">Loading Foods...</h2>
      ) : location.pathname === "/" ? (
        <>
          <section
            className="hero"
            style={{ backgroundImage: `url(${food})` }}
          >
            <div className="hero-content">
              <h1>Where Every Craving Finds Its Flavor.</h1>

              <p>
                Cravings made fresh, flavors made unforgettable.
                Discover your favorites and let every bite bring
                a little happiness to your day. Freshly made,
                full of flavor, and always worth the craving.
                Your next favorite meal is just a click away.
              </p>

              <Link to="/menu" className="view-list">
                View list
              </Link>
            </div>
          </section>

          <section className="food-menu">
            <h2>Explore Our Menu</h2>

            <p className="menu-subtitle">
              Discover delicious dishes made just for you.
            </p>

            <div className="food-grid">
              {foods.map((item) => (
                <div className="food-card" key={item.id}>
                  <img
                    src={`http://localhost:3000/img/${item.image}`}
                    alt={item.name}
                    className="food-image"
                  />

                  <div className="food-details">
                    <h3>{item.name}</h3>
                    <h4>₹{item.price}</h4>

                    <Link
                      to={`/food/${item.id}`}
                      className="read-more"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <Outlet context={{ foods, setFoods, getFoods }} />
      )}

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-info">
            <img
              src={logo}
              alt="FlavorHub Logo"
              className="footer-logo"
            />

            <p>
              Enjoy delicious food made with fresh ingredients.
              We bring your favourite meals right to your doorstep,
              making every bite unforgettable.
            </p>

            <div className="social-links">
              <a href="#" className="img">
                <img src={insta} alt="Instagram" />
              </a>

              <a href="#" className="img">
                <img src={facebook} alt="Facebook" />
              </a>

              <a href="#" className="img">
                <img src={x} alt="X" />
              </a>

              <a href="#" className="img">
                <img src={youtube} alt="YouTube" />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3>COMPANY</h3>
            <Link to="/">Home</Link>
            <Link to="/add-blog">Add Blog</Link>
            <Link to="/menu">Menu</Link>
          </div>

          <div className="footer-contact">
            <h3>GET IN TOUCH</h3>
            <p>+91 12345-67890</p>
            <p>contact@flavorhub.com</p>
          </div>
        </div>

        <div className="footer-line"></div>

        <div className="footer-copyright">
          Copyright © 2026 FlavorHub - All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default Food;
