import Hero from "../components/home/Hero";
import SearchForm from "../components/home/SearchForm";
import Features from "../components/home/Features";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Hero />
      <SearchForm />
      <Features />
      <WhyChooseUs />
      <Footer />
    </>
  );
}

export default Home;