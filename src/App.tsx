import { motion, useScroll } from "framer-motion"
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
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
