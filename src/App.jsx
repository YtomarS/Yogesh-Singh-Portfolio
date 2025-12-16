import About from "./components/About"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import Projects from "./components/Projects"


function App() {
  return (
    <main className="min-h-screen bg-[#0C0E13] text-white">
      <Navbar />
      <section id="home"> <Home /></section>
      <section id="projects"> <Projects /></section>
      <section id="about"> <About /></section>
      <section id="contact"> <Contact /></section> 
      <section id="footer"> <Footer /> </section> 
    </main>
  );
}

export default App;