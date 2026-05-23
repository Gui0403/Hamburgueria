import {
    motion,
    useScroll,
    useTransform,
} from "framer-motion";

import { Link } from "react-router-dom";

import {
    useRef,
} from "react";

import Button from "../shared/Button";
import Container from "../shared/Container";
import Section from "../shared/Section";
import burgerImage from "@/assets/burger.png";

export default function Hero() {
    const ref = useRef(null);

    const { scrollYProgress } =
        useScroll({
            target: ref,
            offset: [
                "start start",
                "end start",
            ],
        });

    const rotate =
        useTransform(
            scrollYProgress,
            [0, 1],
            [0, 25]
        );

    const scale =
        useTransform(
            scrollYProgress,
            [0, 1],
            [1, 1.4]
        );

    const y =
        useTransform(
            scrollYProgress,
            [0, 1],
            [0, 400]
        );

    return (
        <Section
            ref={ref}
            className="
                min-h-screen
                flex
                items-center
                overflow-hidden
                relative
            "
        >
            {/* animated background */}

            <motion.div
                animate={{
                    backgroundPosition: [
                        "0% 50%",
                        "100% 50%",
                        "0% 50%",
                    ],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="
                    absolute
                    inset-0
                    opacity-20
                    bg-[radial-gradient(circle_at_center,#facc15,transparent_60%)]
                    bg-[length:200%_200%]
                "
            />

            {/* particles */}

            <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map(
                    (_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [
                                    0,
                                    -100,
                                ],
                                opacity: [
                                    0,
                                    1,
                                    0,
                                ],
                            }}
                            transition={{
                                duration:
                                    4 +
                                    Math.random() *
                                    4,
                                repeat:
                                    Infinity,
                                delay:
                                    Math.random() *
                                    5,
                            }}
                            className="
                                absolute
                                w-2
                                h-2
                                bg-yellow-500
                                rounded-full
                            "
                            style={{
                                left: `${Math.random() * 100}%`,
                                bottom:
                                    "-20px",
                            }}
                        />
                    )
                )}
            </div>

            <Container
                className="
                    relative
                    z-10
                    grid
                    lg:grid-cols-2
                    gap-20
                    items-center
                "
            >
                {/* TEXT */}

                <motion.div
                    style={{ y }}
                >
                    <motion.span
                        initial={{
                            opacity: 0,
                            y: 40,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        className="
                            text-yellow-500
                            uppercase
                            tracking-[0.3em]
                            text-sm
                        "
                    >
                        Smash Premium
                    </motion.span>

                    <motion.h1
                        initial={{
                            opacity: 0,
                            y: 60,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            delay: 0.2,
                        }}
                        className="
                            text-7xl
                            md:text-9xl
                            font-black
                            leading-none
                            mt-6
                        "
                    >
                        O Burger
                        <br />

                        Que Move
                        <br />

                        <span className="text-yellow-500 italic">
                            Você.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        transition={{
                            delay: 0.4,
                        }}
                        className="
                            text-zinc-400
                            text-xl
                            mt-8
                            max-w-xl
                        "
                    >
                        Uma experiência
                        cinematográfica.
                    </motion.p>

                    <motion.div
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        transition={{
                            delay: 0.6,
                        }}
                        className="
                            flex
                            gap-4
                            mt-10
                        "
                    >
                        <Link to="/menu">
                            <Button>
                                Ver Cardápio
                            </Button>
                        </Link>

                        <Button
                            variant="secondary"
                        >
                            Fazer Pedido
                        </Button>
                    </motion.div>
                </motion.div>

                {/* 3D BURGER */}

                <motion.div
                    style={{
                        rotate,
                        scale,
                    }}
                    animate={{
                        y: [
                            0,
                            -20,
                            0,
                        ],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="
                        relative
                        perspective-[2000px]
                    "
                >
                    <motion.img
                        src={burgerImage}
                        alt="Burger"
                        className="
                            drop-shadow-[0_50px_80px_rgba(250,204,21,0.5)]
                        "
                    />
                </motion.div>
            </Container>
        </Section>
    );
}