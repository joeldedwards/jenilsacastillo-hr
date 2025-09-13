import { motion, useScroll } from "framer-motion"
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div
        className="progress-bar"
        style={{ scaleX: scrollYProgress }}
      />
      <Hero />
      <About />
      <Services />
      <Footer />
    </>
  )
}

export default App
