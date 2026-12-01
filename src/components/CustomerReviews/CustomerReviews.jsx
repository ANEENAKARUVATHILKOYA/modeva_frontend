import { useRef } from "react";
import "./CustomerReviews.css";

const reviews = [
  {
    name: "Sarah M.",
    review:
      "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    name: "Alex K.",
    review:
      "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    name: "James L.",
    review:
      "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
  },
  {
    name: "Moori D.",
    review:
      "Great quality, beautiful designs, and a smooth shopping experience. I absolutely love the collection and will definitely shop again!",
  },
  {
    name: "Emily R.",
    review:
      "I found exactly what I was looking for. The clothes are comfortable, stylish, and worth every penny. Highly recommended!",
  },
];

function CustomerReviews() {
  const sliderRef = useRef(null);

  const scrollReviews = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "left" ? -270 : 270,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="customer-reviews">
      <div className="reviews-header">
        <h2>OUR HAPPY CUSTOMERS</h2>

        <div className="reviews-arrows">
          <button onClick={() => scrollReviews("left")} aria-label="Previous reviews">
            ←
          </button>
          <button onClick={() => scrollReviews("right")} aria-label="Next reviews">
            →
          </button>
        </div>
      </div>

      <div className="reviews-slider" ref={sliderRef}>
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <div className="review-stars">★★★★★</div>

            <div className="review-customer">
              <h3>{review.name}</h3>
              <span className="verified-icon">✓</span>
            </div>

            <p>"{review.review}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CustomerReviews;
