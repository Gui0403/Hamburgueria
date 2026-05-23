import {
    motion,
} from "framer-motion";

import Section from "../shared/Section";
import Container from "../shared/Container";
import SectionTitle from "../shared/SectionTitle";
import AnimatedText from "../shared/AnimatedText";

export default function FeaturedBurger() {
    return (
        <Section className="border-t border-zinc-900">
            <Container
                className="
                    grid
                    lg:grid-cols-2
                    gap-20
                    items-center
                "
            >
                <AnimatedText>
                    <SectionTitle
                        badge="Nosso clássico"
                        title="Monster"
                        highlight="Burger"
                        description="
                            Blend artesanal de 180g,
                            cheddar cremoso,
                            bacon caramelizado
                            e molho da casa.
                        "
                    />
                </AnimatedText>

                <motion.img
                    initial={{
                        opacity: 0,
                        scale: 0.8,
                    }}
                    whileInView={{
                        opacity: 1,
                        scale: 1,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 1,
                    }}
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
                    alt="Burger"
                    className="
                        rounded-[40px]
                    "
                />
            </Container>
        </Section>
    );
}