import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import img_life_coaching from "../assets/life-coaching.webp";
import img_fit_coaching from "../assets/fitfuel-coaching.webp";
import img_hr_consulting from "../assets/hr-capital-advisors.webp";
import logo_lifecoach from "../assets/ccc-logo.webp";
import logo_hr from "../assets/hr-logo.webp";
import logo_fitfuel from "../assets/fitfuel-logo.webp";
import { BsArrowRightCircle } from "react-icons/bs";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function Services() {
    const article1Ref = useRef(null);
    const article2Ref = useRef(null);
    const article3Ref = useRef(null);

    useGSAP(() => {
        const animateSection = (el: HTMLElement) => {
            gsap.from(el, {
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power2.inOut',
                stagger: 0.3,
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
                stagger: 0.5,
                ease: 'power2.inOut',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                },
            });
        };

        if (article1Ref.current) animateSection(article1Ref.current);
        if (article2Ref.current) animateSection(article2Ref.current);
        if (article3Ref.current) animateSection(article3Ref.current);

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <section id="Services" className="px-6 py-20 lg:px-[120px] lg:py-[60px] w-full relative h-full lg:h-screen flex bg-[var(--color-bg)]">
            <div className="flex-1">
                <div className="section-title flex items-center w-full text-[var(--font-color2)]">
                    <div className="dot"></div>
                    <div className="dot"></div>
                    <h5 className="ml-1.5 text-lg font-semibold">Services</h5>
                </div>
                <article ref={article1Ref} style={{ opacity: 0 }} className="mt-8 py-8 border border-l-0 border-r-0 border-gray-400">
                    <div className="container flex-col lg:flex-row flex">
                        <div className="mr-20 overflow-hidden w-full lg:w-[545px] flex-shrink-0">
                            <picture className="group overflow-hidden relative before:content-[''] before:absolute before:inset-0 before:bg-black before:opacity-60 before:z-10 hover:cursor-pointer">
                                <div className="logo w-60 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                                    <img src={logo_lifecoach} alt="Clarity Compass Coaching" />
                                </div>
                                <img className="transition-all duration-700 ease-in-out transform group-hover:scale-110" src={img_life_coaching} alt="Clarity Compass Coaching" loading="lazy" />
                            </picture>
                        </div>
                        <div className="flex flex-col justify-between">
                            <div className="info">
                                <h3 className="section-heading w-full text-2xl lg:text-4xl font-medium pt-4 text-[var(--theme-color2)]">Clarity Compass Coaching</h3>
                                <p className="w-full pt-4 text-sm text-[var(--font-color2)] font-medium leading-6">
                                    At Clarity Compass Coaching, you'll work with a certified and experienced life coach dedicated to your growth and success. Every coaching session is tailored to your unique needs, ensuring a personalized approach in a confidential and judgment-free space. You'll gain practical tools and strategies you can use in real life, all with the flexibility of virtual or in-person sessions to fit your schedule.
                                </p>
                            </div>
                            <div className="flex flex-start lg:justify-end w-full mt-8">
                                <a href="https://claritycompasscoaching.net/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lg font-medium text-[var(--color-theme)] hover:text-[var(--theme-color2)] transition-all duration-300">Visit Site <BsArrowRightCircle className="text-2xl" /></a>
                            </div>
                        </div>
                    </div>
                </article>
                <article ref={article2Ref} style={{ opacity: 0 }} className="py-8 border-t-0 border border-l-0 border-r-0 border-gray-400">
                    <div className="container flex-col lg:flex-row flex">
                        <div className="mr-20 overflow-hidden w-full lg:w-[545px] flex-shrink-0">
                            <picture className="group overflow-hidden relative before:content-[''] before:absolute before:inset-0 before:bg-black before:opacity-60 before:z-10 hover:cursor-pointer">
                                <div className="logo w-60 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                                    <img src={logo_hr} alt="HR Capital Advisors" />
                                </div>
                                <img className="transition-all duration-700 ease-in-out transform group-hover:scale-110" src={img_hr_consulting} alt="HR Capital Advisors" loading="lazy" />
                            </picture>
                        </div>
                        <div className="flex flex-col justify-between">
                            <div className="info">
                                <h3 className="section-heading w-full text-2xl lg:text-4xl font-medium pt-4 text-[var(--theme-color2)]">HR Capital Advisors</h3>
                                <p className="w-full pt-4 text-sm text-[var(--font-color2)] font-medium leading-6">
                                    HR Capital Advisors offers tailored HR solutions designed to help businesses grow and protect their workforce. We partner with organizations to build strong, efficient HR foundations through services like HR compliance, employee relations, and talent development. Our goal is to provide expert guidance that aligns with your business goals and empowers your people.
                                </p>
                            </div>
                            <div className="flex flex-start lg:justify-end w-full mt-8">
                                <a href="https://hrcapitaladvisors.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lg font-medium text-[var(--color-theme)] hover:text-[var(--theme-color2)] transition-all duration-300">Visit Site <BsArrowRightCircle className="text-2xl" /></a>
                            </div>
                        </div>
                    </div>
                </article>
                <article ref={article3Ref} style={{ opacity: 0 }} className="py-8 border-t-0 border border-l-0 border-r-0 border-gray-400">
                    <div className="container flex-col lg:flex-row flex">
                        <div className="mr-20 overflow-hidden w-full lg:w-[545px] flex-shrink-0">
                            <picture className="group overflow-hidden relative before:content-[''] before:absolute before:inset-0 before:bg-black before:opacity-60 before:z-10 hover:cursor-pointer">
                                <div className="logo w-60 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                                    <img src={logo_fitfuel} alt="FitFuel Coaching" />
                                </div>
                                <img className="transition-all duration-700 ease-in-out transform group-hover:scale-110" src={img_fit_coaching} alt="FitFuel Coaching" loading="lazy" />
                            </picture>
                        </div>
                        <div className="flex flex-col justify-between">
                            <div className="info">
                                <h3 className="section-heading w-full text-2xl lg:text-4xl font-medium pt-4 text-[var(--theme-color2)]">FitFuel Coaching</h3>
                                <p className="w-full pt-4 text-sm text-[var(--font-color2)] font-medium leading-6">
                                    At FitFuel Coaching, we believe fitness is more than a number on a scale—it's about strength, energy, confidence, and the ability to fully show up for your life. Whether you're just starting your journey, returning after a break, or ready to level up, we're here to guide and empower you every step of the way.
                                </p>
                            </div>
                            <div className="flex flex-start lg:justify-end w-full mt-8">
                                <a href="https://fitfuelcoaching.net/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lg font-medium text-[var(--color-theme)] hover:text-[var(--theme-color2)] transition-all duration-300">Visit Site <BsArrowRightCircle className="text-2xl" /></a>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    )
}

export default Services