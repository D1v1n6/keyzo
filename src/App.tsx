import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import WhatsAppCTA from "./components/WhatsAppCTA";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Products />
        <About />
        <WhatsAppCTA />
      </main>

      <Footer />
    </>
  );
}

export default App;