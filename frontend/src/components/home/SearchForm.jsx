function SearchForm() {
  return (
    <div
      style={{
        background: "white",
        padding: "30px",
        margin: "-40px auto 40px",
        width: "80%",
        borderRadius: "12px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
      }}
    >
      <h2>Search Buses</h2>

      <br />

      <input
        placeholder="From"
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        placeholder="To"
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        type="date"
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button
        style={{
          padding: "10px 20px",
          background: "#1565c0",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Search Bus
      </button>
    </div>
  );
}

export default SearchForm;