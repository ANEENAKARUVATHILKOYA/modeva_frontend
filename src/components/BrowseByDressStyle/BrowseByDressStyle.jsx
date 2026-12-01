
import "./BrowseByDressStyle.css";
import casualImage from "../../assets/images//modeva/casual.png";
import formalImage from "../../assets/images/modeva/formal.png";
import partyImage from "../../assets/images/modeva/party.png";
import gymImage from "../../assets/images/modeva/gym.png";

function BrowseByDressStyle() {
  const dressStyles = [
    { name: "Casual", image: casualImage },
    { name: "Formal", image: formalImage },
    { name: "Party", image: partyImage },
    { name: "Gym", image: gymImage },
  ];

  return (
    <section className="browse-dress-style">
      <h2>BROWSE BY DRESS STYLE</h2>

      <div className="dress-style-grid">
        {dressStyles.map((style) => (
          <div className="dress-style-card" key={style.name}>
            <img src={style.image} alt={style.name} />
            <h3>{style.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BrowseByDressStyle;

