import { useState } from "react";
import SearchForm from "../components/common/SearchForm";
import BusCard from "../components/common/BusCard";
import { searchTrips } from "../services/searchService";

function Search() {
  const [trips, setTrips] = useState([]);

  const handleSearch = async (source, destination) => {
    try {
      const data = await searchTrips(source, destination);
      setTrips(data.trips);
    } catch (error) {
      console.error(error);
      alert("Search failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>🚍 Find My Bus</h1>

      <SearchForm onSearch={handleSearch} />

      {trips.length === 0 ? (
        <p>No buses found.</p>
      ) : (
        trips.map((trip) => (
          <BusCard key={trip.id} trip={trip} />
        ))
      )}
    </div>
  );
}

export default Search;