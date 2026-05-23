import { motion } from "framer-motion";

import BurgerImage from "./BurgerImage";
import BurgerPrice from "./BurgerPrice";
import BurgerBadge from "./BurgerBadge";

import type { Burger } from "../../types/Burger";

interface Props {
    burger: Burger;
}

export default function BurgerCard({
    burger,
}: Props) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 40,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{ once: true }}
            whileHover={{
                y: -10,
            }}
            transition={{
                duration: 0.5,
            }}
            className="
                group
                bg-zinc-950
                rounded-[32px]
                overflow-hidden
                border
                border-zinc-900
                relative
            "
        >
            <BurgerBadge />

            <BurgerImage
                image={burger.image}
                alt={burger.name}
            />

            <div className="p-8">
                <h2 className="
                    text-3xl
                    font-black
                ">
                    {burger.name}
                </h2>

                <p className="
                    text-zinc-400
                    mt-4
                    leading-relaxed
                ">
                    {burger.description}
                </p>

                <BurgerPrice
                    price={burger.price}
                />

                <button
                    className="
                        w-full
                        mt-8
                        bg-yellow-500
                        text-black
                        py-4
                        rounded-2xl
                        font-black
                        hover:scale-[1.02]
                        transition
                    "
                >
                    Pedir Agora
                </button>
            </div>
        </motion.article>
    );
}