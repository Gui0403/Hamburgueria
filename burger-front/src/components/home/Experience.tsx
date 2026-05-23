import {
    motion,
    useScroll,
    useTransform,
} from "framer-motion";

import {
    useRef,
} from "react";

const steps = [
    {
        title: "Blend Premium",
        image:
            "https://images.unsplash.com/photo-1520072959219-c595dc870360",
    },

    {
        title: "Brasa Intensa",
        image:
            "https://images.unsplash.com/photo-1558030006-450675393462",
    },

    {
        title: "Montagem Brutal",
        image:
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    },

    {
        title: "Entrega Rápida",
        image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
];

export default function Experience() {
    const ref = useRef(null);

    const { scrollYProgress } =
        useScroll({
            target: ref,
            offset: [
                "start start",
                "end end",
            ],
        });

    return (
        <section
            ref={ref}
            className="
                py-[300px]
                relative
                overflow-hidden
            "
        >
            {/* background glow */}

            <motion.div
                animate={{
                    opacity: [
                        0.2,
                        0.4,
                        0.2,
                    ],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                }}
                className="
                    absolute
                    top-1/2
                    left-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                    w-[1000px]
                    h-[1000px]
                    bg-yellow-500/10
                    blur-[80px]
                    rounded-full
                "
            />

            <div className="
                max-w-7xl
                mx-auto
                px-6
                relative
                z-10
            ">
                {/* title */}

                <motion.h2
                    initial={{
                        opacity: 0,
                        y: 100,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 1,
                    }}
                    className="
                        text-7xl
                        md:text-8xl
                        font-black
                        mb-40
                        leading-none
                    "
                >
                    A experiência
                    <br />

                    <span className="
                        text-yellow-500
                        italic
                    ">
                        cinematográfica.
                    </span>
                </motion.h2>

                {/* steps */}

                <div className="
                    relative
                    flex
                    flex-col
                    gap-40
                ">
                    {steps.map(
                        (
                            step,
                            index
                        ) => {
                            const start =
                                index * 0.25;

                            const end =
                                start + 0.25;

                            const scale =
                                useTransform(
                                    scrollYProgress,
                                    [start, end],
                                    [0.6, 1]
                                );

                            const opacity =
                                useTransform(
                                    scrollYProgress,
                                    [start, end],
                                    [0.2, 1]
                                );

                            const y =
                                useTransform(
                                    scrollYProgress,
                                    [start, end],
                                    [200, 0]
                                );

                            const glowX =
                                useTransform(
                                    scrollYProgress,
                                    [start, end],
                                    [
                                        "0%",
                                        "100%",
                                    ]
                                );

                            return (
                                <div
                                    key={
                                        step.title
                                    }
                                    className="
                                        relative
                                    "
                                >
                                    {/* animated line */}

                                    {index <
                                        steps.length -
                                        1 && (
                                            <div
                                                className="
                                                absolute
                                                top-1/2
                                                left-[50%]
                                                w-[2px]
                                                h-[200px]
                                                bg-zinc-800
                                                translate-y-40
                                            "
                                            >
                                                {/* glow */}

                                                <motion.div
                                                    style={{
                                                        top: glowX,
                                                    }}
                                                    className="
                                                    absolute
                                                    left-1/2
                                                    -translate-x-1/2
                                                    w-6
                                                    h-6
                                                    rounded-full
                                                    bg-yellow-500
                                                    blur-sm
                                                    shadow-[0_0_80px_#facc15]
                                                "
                                                />
                                            </div>
                                        )}

                                    {/* card */}

                                    <motion.div
                                        style={{
                                            scale,
                                            opacity,
                                            y,
                                        }}
                                        className="
                                            relative
                                            bg-zinc-950/80
                                            border
                                            border-zinc-900
                                            rounded-[40px]
                                            overflow-clip
                                            grid
                                            lg:grid-cols-2
                                            items-center
                                        "
                                    >
                                        {/* image */}

                                        <motion.div
                                            animate={{
                                                scale: [
                                                    1,
                                                    1.05,
                                                    1,
                                                ],
                                            }}
                                            transition={{
                                                duration: 6,
                                                repeat:
                                                    Infinity,
                                            }}
                                            className="
                                                h-full
                                                overflow-hidden
                                            "
                                        >
                                            <img
                                                src={
                                                    step.image
                                                }
                                                alt={
                                                    step.title
                                                }
                                                className="
                                                    w-full
                                                    h-full
                                                    object-cover
                                                    min-h-[500px]
                                                    will-change-transform
                                                "
                                            />
                                        </motion.div>

                                        {/* content */}

                                        <div
                                            className="
                                                p-14
                                            "
                                        >
                                            <span
                                                className="
                                                    text-yellow-500
                                                    uppercase
                                                    tracking-[0.3em]
                                                    text-sm
                                                "
                                            >
                                                STEP 0
                                                {index +
                                                    1}
                                            </span>

                                            <h3
                                                className="
                                                    text-6xl
                                                    font-black
                                                    mt-8
                                                    leading-none
                                                "
                                            >
                                                {
                                                    step.title
                                                }
                                            </h3>

                                            <p
                                                className="
                                                    text-zinc-400
                                                    text-xl
                                                    mt-8
                                                    leading-relaxed
                                                "
                                            >
                                                Uma etapa
                                                cuidadosamente
                                                criada
                                                para gerar
                                                uma experiência
                                                absurda.
                                            </p>
                                        </div>

                                        {/* glow */}

                                        <div
                                            className="
                                                absolute
                                                inset-0
                                                pointer-events-none
                                            "
                                        >
                                            <motion.div
                                                animate={{
                                                    opacity:
                                                        [
                                                            0.2,
                                                            0.5,
                                                            0.2,
                                                        ],
                                                }}
                                                transition={{
                                                    duration: 4,
                                                    repeat:
                                                        Infinity,
                                                }}
                                                className="
                                                    absolute
                                                    inset-0
                                                    bg-yellow-500/5
                                                "
                                            />
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        }
                    )}
                </div>
            </div>
        </section>
    );
}