import "./Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter">
      <h2>
        STAY UPTO DATE ABOUT
        <br />
        OUR LATEST OFFERS
      </h2>

      <form className="newsletter-form">
        <div className="newsletter-input">
          <span>✉</span>
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
        </div>

        <button type="submit">Subscribe to Newsletter</button>
      </form>
    </section>
  );
}

export default Newsletter;
