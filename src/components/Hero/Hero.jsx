
import { Link } from "react-router-dom";
import "./Hero.css";
import heroBanner from "../../assets/images/modeva/singlebanner.png";

function Hero() {
  return (
    <section className="hero">
      {/* Fashion background image */}
      <img
        src={heroBanner}
        alt="MODEVA Fashion Collection"
        className="hero-background"
      />

      {/* Hero content */}
      <div className="hero-container">
        <div className="hero-content">
          <h1>FIND CLOTHES THAT MATCH YOUR STYLE</h1>

          <p className="hero-description">
            Browse through our diverse range of meticulously crafted
            garments, designed to bring out your individuality and
            cater to your sense of style.
          </p>

          <Link to="/products" className="hero-shop-btn">
            Shop Now
          </Link>

          <div className="hero-stats">
            <div className="hero-stat">
              <h2>200+</h2>
              <p>International Brands</p>
            </div>

            <div className="hero-stat">
              <h2>2,000+</h2>
              <p>High-Quality Products</p>
            </div>

            <div className="hero-stat">
              <h2>30,000+</h2>
              <p>Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
