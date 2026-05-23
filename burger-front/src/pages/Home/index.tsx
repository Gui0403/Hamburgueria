import CTA from "@/components/home/CTA";
import Experience from "@/components/home/Experience";
import FeaturedBurger from "@/components/home/FeaturedBurger";
import Hero from "@/components/home/Hero";
import Ingredients from "@/components/home/Ingredients";
import Testimonials from "@/components/home/Testimonials";


export default function Home() {
    return (
        <>
            <Hero />
            <FeaturedBurger />
            <Experience />
            <Ingredients />
            <Testimonials />
            <CTA />
        </>
    );
}