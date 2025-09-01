import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";   // ✅ Import Footer

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Projects />
      <Resume />
      <Contact />
      <Footer />   {/* ✅ Footer Added */}
    </>
  );
}

export default App;
