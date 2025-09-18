import Navbar from "./components/Navbar.js";
import Hero from "./components/Hero.js";
import About from "./components/About.js";
import Skill from "./components/Skill.js";


/*  import Home from "./pages/Home";*/
import Work from "./pages/Work";
/* import Reviews from "./pages/Reviews";*/
import Contact from "./pages/Contact";


function App() {
  return (
    <div className="bg-zinc-900 text-white">
      {/* Navbar oben */}
      <Navbar />
      <Hero />
      <About />
      <Skill />
     

      {/* Sections */}
      <section id="home" >
       {/* <Home />*/}
      
      </section>

      <section id="work">
        <Work />
      </section>

      <section id="reviews">
      {/* <Reviews />*/}
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

export default App;
