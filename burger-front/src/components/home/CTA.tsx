import {
    motion,
} from "framer-motion";

export default function CTA() {
    return (
        <section className="
            py-40
            relative
            overflow-hidden
        ">
            {/* animated gradient */}

            <motion.div
                animate={{
                    rotate: 360,
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="
                    absolute
                    w-[1200px]
                    h-[1200px]
                    bg-yellow-500/20
                    blur-[200px]
                    rounded-full
                    top-1/2
                    left-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                "
            />

            <div className="
                relative
                z-10
                max-w-5xl
                mx-auto
                text-center
            ">
                <motion.h2
                    animate={{
                        y: [
                            0,
                            -20,
                            0,
                        ],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                    }}
                    className="
                        text-7xl
                        font-black
                    "
                >
                    Seu próximo burger
                    <br />

                    te espera.
                </motion.h2>
            </div>
        </section>
    );
}