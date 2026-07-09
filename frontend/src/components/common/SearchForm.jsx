import { useState } from "react";

function SearchForm({ onSearch }) {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!source || !destination) {
      alert("Please enter source and destination");
      return;
    }

    onSearch(source, destination);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Source"
        value={source}
        onChange={(e) => setSource(e.target.value)}
      />

      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchForm;