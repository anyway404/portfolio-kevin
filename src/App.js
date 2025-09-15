import Navbar from "./components/Navbar.js";


import Home from "./pages/Home";
import Work from "./pages/Work";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";


function App() {
  return (
    <div className="bg-gray-100">
      {/* Navbar oben */}
      <Navbar />

      {/* Sections */}
      <section id="home">
        <Home />
      </section>

      <section id="work">
        <Work />
      </section>

      <section id="reviews">
        <Reviews />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

export default App;
