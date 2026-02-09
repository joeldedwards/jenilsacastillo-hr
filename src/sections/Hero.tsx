import { FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import Header from "../components/Header";

function Hero() {
    return (
        <section id="Home" className="w-full relative min-h-[60vh] flex-col md:flex-row flex">
            <Header />
            <div className="flex flex-col flex-wrap mx-auto relative w-full bg-[var(--color-bg)]">
                <div className="mt-[7rem] lg:mt-[10rem] ml-[1.75rem] mr-[1.75rem] lg:ml-[3.75rem] lg:mr-[3.75rem]">
                    <p>
                        Jenilsa Castillo is a VP of HR and certified life coach with expertise in human resources, career development, and health and wellness.
                    </p>
                </div>
                <div className="social-icons mt-[32px] ml-[1.75rem] mr-[1.75rem] lg:mr-[3.75rem] lg:ml-[3.75rem] pt-[1.75rem] border-t-1 border-stone-300 flex gap-4">
                    <a
                        href="https://www.linkedin.com/in/jenilsacastillo/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="p-[10px] border rounded-full transition-all duration-500 ease-in-out border-stone-400 hover:bg-[var(--theme-color2)] hover:text-white group">
                        <FaLinkedinIn
                            className="text-[var(--theme-color2)] group-hover:text-white transition-all duration-500 ease-in-out" />
                    </a>
                    <a
                        href="https://www.instagram.com/hrcapitaladvisors"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="p-[10px] border rounded-full transition-all duration-500 ease-in-out border-stone-400 hover:bg-[var(--theme-color2)] hover:text-white group">
                        <FaInstagram
                            className="text-[var(--theme-color2)] group-hover:text-white transition-all duration-500 ease-in-out" />
                    </a>
                </div>
                <h1 className="text-3xl lg:text-5xl  pt-[100px] lg:pt-[340px] mb-0 pl-[1.75rem] lg:pl-[3.75rem] text-[var(--theme-color2)]">Jenilsa Castillo</h1>
                <div className="section-title flex items-center pt-[1rem] pr-[3.75rem] pb-[3.75rem] pl-[1.75rem] lg:pl-[3.75rem] text-[var(--font-color2)]">
                    <div className="dot"></div>
                    <div className="dot"></div>
                    <h4 className="ml-1.5 text-sm lg:text-lg font-semibold">VP of HR, MSHRM, SHRM-CP, CPC</h4>
                </div>
            </div>
            <div className="hero-bg w-full min-h-[50vh] lg:min-h-full"></div>
        </section>
    )
}

export default Hero