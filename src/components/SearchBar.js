import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [name, setName] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) onSearch(name.trim().toLowerCase()); 
  };

  // --- Inline Styles ---
  const styles = {
    form: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
      margin: "20px auto",
      maxWidth: "500px",
      width: "100%",
      padding: "0 15px",
    },
    input: {
      flex: 1,
      padding: "12px 20px",
      fontSize: "16px",
      border: isFocused ? "2px solid #ffcb05" : "2px solid #3b4cca", // Pokémon blue & yellow colors
      borderRadius: "30px",
      outline: "none",
      backgroundColor: "#fff",
      color: "#333",
      boxShadow: isFocused ? "0 0 8px rgba(255, 203, 5, 0.5)" : "0 2px 5px rgba(0,0,0,0.1)",
      transition: "all 0.3s ease",
    },
    button: {
      padding: "12px 24px",
      fontSize: "16px",
      fontWeight: "bold",
      color: "#fff",
      backgroundColor: "#ef5350", // Pokeball Red
      border: "none",
      borderRadius: "30px",
      cursor: "pointer",
      boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      transition: "background-color 0.2s ease, transform 0.1s ease",
    },
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Enter Pokémon name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={styles.input}
      />
      <button 
        type="submit" 
        style={styles.button}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#e53935")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ef5350")}
        onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
        onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;