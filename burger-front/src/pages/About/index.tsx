import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="min-h-screen pt-40 pb-32">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <span className="text-yellow-500 uppercase tracking-[0.3em] text-sm">
                        Sobre nós
                    </span>

                    <h1 className="text-6xl font-black mt-6 leading-none">
                        Não vendemos
                        <br />
                        apenas burgers.
                    </h1>

                    <p className="text-zinc-400 text-lg leading-relaxed mt-8">
                        Criamos experiências gastronômicas com ingredientes
                        premium, blends exclusivos e aquele sabor feito na
                        brasa que marca memória.
                    </p>
                </motion.div>

                <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    src="https://images.unsplash.com/photo-1550547660-d9450f859349"
                    alt="About"
                    className="rounded-3xl"
                />
            </div>
        </section>
    );
}