import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>MODEVA</h2>
          <p>
            We have clothes that suit your style and
            which you're proud to wear. From women
            to men.
          </p>

          <div className="footer-socials">
            <a href="#">𝕏</a>
            <a href="#">f</a>
            <a href="#">◎</a>
            <a href="#">◉</a>
          </div>
        </div>

        <div className="footer-column">
          <h3>COMPANY</h3>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Works</a>
          <a href="#">Career</a>
        </div>

        <div className="footer-column">
          <h3>HELP</h3>
          <a href="#">Customer Support</a>
          <a href="#">Delivery Details</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="footer-column">
          <h3>FAQ</h3>
          <a href="#">Account</a>
          <a href="#">Manage Deliveries</a>
          <a href="#">Orders</a>
          <a href="#">Payments</a>
        </div>

        <div className="footer-column">
          <h3>RESOURCES</h3>
          <a href="#">Free eBooks</a>
          <a href="#">Development Tutorial</a>
          <a href="#">How to - Blog</a>
          <a href="#">Youtube Playlists</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Modeva © 2026, All Rights Reserved</p>

        <div className="payment-methods">
          <span>VISA</span>
          <span>Mastercard</span>
          <span>PayPal</span>
          <span>G Pay</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;