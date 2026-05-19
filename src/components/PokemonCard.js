import { useState } from "react";

const PokemonCard = ({ data }) => {
  const [isHovered, setIsHovered] = useState(false);

  // --- Inline Styles ---
  const styles = {
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "15px",
      boxShadow: isHovered 
        ? "0 10px 20px rgba(0, 0, 0, 0.15)" 
        : "0 4px 8px rgba(0, 0, 0, 0.08)",
      padding: "20px",
      textAlign: "center",
      maxWidth: "220px",
      width: "100%",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      transform: isHovered ? "translateY(-5px)" : "translateY(0)",
      border: "1px solid #e0e0e0",
      fontFamily: "sans-serif",
      cursor: "pointer",
    },
    title: {
      fontSize: "1.2rem",
      color: "#333",
      letterSpacing: "1px",
      margin: "0 0 10px 0",
    },
    imgContainer: {
      backgroundColor: "#f5f5f5",
      borderRadius: "50%",
      width: "120px",
      height: "120px",
      margin: "0 auto 15px auto",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    img: {
      width: "96px",
      height: "96px",
    },
    info: {
      fontSize: "0.9rem",
      color: "#666",
      margin: "5px 0",
      fontWeight: "500",
    },
  };

  return (
    <div 
      style={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h2 style={styles.title}>{data.name.toUpperCase()}</h2>

      <div style={styles.imgContainer}>
        <img
          style={styles.img}
          src={data.sprites.front_default}
          alt={data.name}
        />
      </div>

      {/* Note: PokeAPI height is in decimeters, weight is in hectograms */}
      <p style={styles.info}>Height: {data.height / 10} m</p>
      <p style={styles.info}>Weight: {data.weight / 10} kg</p>
    </div>
  );
};

export default PokemonCard;