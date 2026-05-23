import {
    motion,
} from "framer-motion";

import {
    Link,
} from "react-router-dom";

import {
    Globe,
    Share2,
    Send,
    MapPin,
    Phone,
    Mail,
} from "lucide-react";

const navigation = [
    {
        name: "Home",
        path: "/",
    },
    {
        name: "Cardápio",
        path: "/menu",
    },
    {
        name: "Sobre",
        path: "/about",
    },
    {
        name: "Contato",
        path: "/contact",
    },
];

const socials = [
    {
        icon: Globe,
        link: "#",
    },
    {
        icon: Share2,
        link: "#",
    },
    {
        icon: Send,
        link: "#",
    },
];

export default function Footer() {
    return (
        <footer
            className="
                relative
                overflow-hidden
                border-t
                border-zinc-900
                bg-black
                py-24
            "
        >
            {/* animated background */}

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
                    w-[900px]
                    h-[900px]
                    bg-yellow-500/10
                    blur-[180px]
                    rounded-full
                    top-1/2
                    left-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                "
            />

            {/* particles */}

            <div className="
                absolute
                inset-0
                overflow-hidden
            ">
                {[...Array(15)].map(
                    (_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [
                                    0,
                                    -120,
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

            <div
                className="
                    relative
                    z-10
                    max-w-7xl
                    mx-auto
                    px-6
                    grid
                    lg:grid-cols-4
                    gap-20
                "
            >
                {/* brand */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                >
                    <motion.h2
                        animate={{
                            textShadow: [
                                "0 0 10px rgba(250,204,21,0.2)",
                                "0 0 40px rgba(250,204,21,0.8)",
                                "0 0 10px rgba(250,204,21,0.2)",
                            ],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                        }}
                        className="
                            text-4xl
                            font-black
                            text-yellow-500
                        "
                    >
                        IRON BURGER
                    </motion.h2>

                    <p
                        className="
                            text-zinc-500
                            mt-6
                            leading-relaxed
                            max-w-sm
                        "
                    >
                        Uma experiência premium
                        criada para quem ama
                        burgers absurdamente
                        saborosos.
                    </p>

                    {/* socials */}

                    <div
                        className="
                            flex
                            gap-4
                            mt-8
                        "
                    >
                        {socials.map(
                            (
                                social,
                                index
                            ) => {
                                const Icon =
                                    social.icon;

                                return (
                                    <motion.a
                                        key={
                                            index
                                        }
                                        href={
                                            social.link
                                        }
                                        whileHover={{
                                            scale: 1.2,
                                            y: -5,
                                        }}
                                        whileTap={{
                                            scale: 0.9,
                                        }}
                                        className="
                                            w-12
                                            h-12
                                            rounded-2xl
                                            border
                                            border-zinc-800
                                            flex
                                            items-center
                                            justify-center
                                            hover:border-yellow-500
                                            hover:text-yellow-500
                                            transition
                                        "
                                    >
                                        <Icon
                                            size={
                                                20
                                            }
                                        />
                                    </motion.a>
                                );
                            }
                        )}
                    </div>
                </motion.div>

                {/* navigation */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        delay: 0.1,
                    }}
                >
                    <h3
                        className="
                            text-xl
                            font-black
                            mb-8
                        "
                    >
                        Navegação
                    </h3>

                    <div
                        className="
                            flex
                            flex-col
                            gap-5
                        "
                    >
                        {navigation.map(
                            (item) => (
                                <motion.div
                                    key={
                                        item.name
                                    }
                                    whileHover={{
                                        x: 10,
                                    }}
                                >
                                    <Link
                                        to={
                                            item.path
                                        }
                                        className="
                                            text-zinc-400
                                            hover:text-yellow-500
                                            transition
                                            text-lg
                                        "
                                    >
                                        {
                                            item.name
                                        }
                                    </Link>
                                </motion.div>
                            )
                        )}
                    </div>
                </motion.div>

                {/* contact */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        delay: 0.2,
                    }}
                >
                    <h3
                        className="
                            text-xl
                            font-black
                            mb-8
                        "
                    >
                        Contato
                    </h3>

                    <div
                        className="
                            flex
                            flex-col
                            gap-6
                            text-zinc-400
                        "
                    >
                        <div
                            className="
                                flex
                                items-center
                                gap-4
                            "
                        >
                            <MapPin
                                size={20}
                            />

                            <span>
                                São Paulo,
                                Brasil
                            </span>
                        </div>

                        <div
                            className="
                                flex
                                items-center
                                gap-4
                            "
                        >
                            <Phone
                                size={20}
                            />

                            <span>
                                +55 11
                                99999-9999
                            </span>
                        </div>

                        <div
                            className="
                                flex
                                items-center
                                gap-4
                            "
                        >
                            <Mail
                                size={20}
                            />

                            <span>
                                contato@ironburger.com
                            </span>
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        delay: 0.3,
                    }}
                    className="
                        bg-zinc-950/80
                        backdrop-blur-xl
                        border
                        border-zinc-900
                        rounded-[32px]
                        p-8
                    "
                >
                    <span
                        className="
                            text-yellow-500
                            uppercase
                            tracking-[0.3em]
                            text-xs
                        "
                    >
                        Delivery premium
                    </span>

                    <h3
                        className="
                            text-3xl
                            font-black
                            mt-6
                            leading-tight
                        "
                    >
                        Seu próximo
                        burger está
                        te esperando.
                    </h3>

                    <p
                        className="
                            text-zinc-500
                            mt-6
                            leading-relaxed
                        "
                    >
                        Peça agora e viva
                        uma experiência
                        absurda.
                    </p>

                    <motion.button
                        whileHover={{
                            scale: 1.05,
                        }}
                        whileTap={{
                            scale: 0.95,
                        }}
                        className="
                            w-full
                            mt-8
                            bg-yellow-500
                            text-black
                            py-4
                            rounded-2xl
                            font-black
                        "
                    >
                        Fazer Pedido
                    </motion.button>
                </motion.div>
            </div>

            {/* bottom */}

            <motion.div
                initial={{
                    opacity: 0,
                }}
                whileInView={{
                    opacity: 1,
                }}
                viewport={{
                    once: true,
                }}
                transition={{
                    delay: 0.5,
                }}
                className="
                    relative
                    z-10
                    max-w-7xl
                    mx-auto
                    px-6
                    mt-20
                    pt-10
                    border-t
                    border-zinc-900
                    flex
                    flex-col
                    md:flex-row
                    justify-between
                    gap-6
                    text-zinc-600
                    text-sm
                "
            >
                <p>
                    © 2026 IRON BURGER.
                    Todos os direitos
                    reservados.
                </p>

                <div className="
                    flex
                    gap-6
                ">
                    <a
                        href="#"
                        className="
                            hover:text-yellow-500
                            transition
                        "
                    >
                        Privacidade
                    </a>

                    <a
                        href="#"
                        className="
                            hover:text-yellow-500
                            transition
                        "
                    >
                        Termos
                    </a>
                </div>
            </motion.div>
        </footer>
    );
}