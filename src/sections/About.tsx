import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const animateSection = (el: HTMLElement) => {
      gsap.from(el, {
        opacity: 0,
        y: -50,
        duration: 1,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    };

    if (sectionRef.current) animateSection(sectionRef.current);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="About" className="py-[80px] lg:pt-[120px] 100vw relative h-full lg:min-h-[60vh] flex">
      <div ref={sectionRef} style={{ opacity: 0 }} className="max-w-5xl mx-6 lg:mx-auto flex-col md:flex-row flex">
        <div className="w-full">
          <div className="about-bg h-[20rem] lg:h-[35rem] lg:mr-[80px]"></div>
        </div>
        <div className="w-full flex flex-wrap items-start content-start mt-10 lg:mt-0">
          <div className="section-title flex items-center w-full text-[var(--font-color2)]">
            <div className="dot"></div>
            <div className="dot"></div>
            <h5 className="ml-1.5 text-lg font-semibold">About</h5>
          </div>
          <h2 className="section-heading w-full text-3xl lg:text-4xl font-medium pt-4 text-[var(--theme-color2)]">Empowering You to Thrive</h2>
          <div className="w-full pt-4 text-[var(--font-color2)] font-medium leading-7">
            <p>
              Seasoned HR professional and certified life coach dedicated to helping individuals and businesses thrive. As the VP of HR and co-owner of FitFuel Coaching, she combines her extensive expertise in human resources with a passion for personal and professional development to guide clients toward their goals. Jenilsa's holistic approach empowers people to unlock their full potential, whether in their careers, health, or personal lives.
            </p>
          </div>
          <div className="flex w-full mt-[60px] pb-6 border-b border-gray-300 font-medium">
            <div className="container flex flex-wrap mx-auto relative w-full items-stretch">
              <div className="w-full lg:w-[14%] text-[var(--theme-color2)]">2025</div>
              <div className="w-8/12 lg:w-[64%]">HR Professional of the Year, Runner Up</div>
              <div className="w-4/12 lg:w-[22%] flex content-end text-[var(--font-color2)]">SHRM Florida</div>
            </div>
          </div>
          <div className="flex w-full mt-[30px] pb-6 border-b border-gray-300 font-medium">
            <div className="container flex flex-wrap mx-auto relative w-full items-stretch">
              <div className="w-full lg:w-[14%] text-[var(--theme-color2)]">2025</div>
              <div className="w-8/12 lg:w-[64%]">Women of Influence &amp; Innovation</div>
              <div className="w-4/12 lg:w-[22%] flex content-end text-[var(--font-color2)]">Lifestyle</div>
            </div>
          </div>
          <div className="flex w-full mt-[30px] pb-6 border-b border-gray-300 font-medium">
            <div className="container flex flex-wrap mx-auto relative w-full items-stretch">
              <div className="w-full lg:w-[14%] text-[var(--theme-color2)]">2025</div>
              <div className="w-8/12 lg:w-[64%]">HR Professional of the Year</div>
              <div className="w-4/12 lg:w-[22%] flex content-end text-[var(--font-color2)]">Palm Beach County SHRM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About