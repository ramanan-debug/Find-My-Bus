import Navbar from "../components/common/Navbar";
import Search from "./Search";

function Home() {
  return (
    <>
      <Navbar />

      <section className="bg-blue-100 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-blue-700">
            Find Your Perfect Bus Journey
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Search buses, choose seats, and book tickets in minutes.
          </p>

          <div className="mt-10">
            <Search />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;