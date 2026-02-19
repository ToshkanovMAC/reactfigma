import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import PopularProducts from "./components/PopularProducts";
import Contact from "./components/Contact";
import Footer from "./components/Footer";



function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <ProductList />
      <PopularProducts />
      <Contact />
      <Footer />

    </div>
  );
}

export default App;
