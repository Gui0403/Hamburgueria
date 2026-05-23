import {
    useEffect,
    useState,
} from "react";

import { motion } from "framer-motion";

import BurgerCard from "../../components/burger/BurgerCard";

import Section from "../../components/shared/Section";
import Container from "../../components/shared/Container";
import SectionTitle from "../../components/shared/SectionTitle";
import Divider from "../../components/shared/Divider";

import { api } from "../../services/api";

import type { Burger } from "../../types/Burger";

import { LoadingScreen } from "../../utils/LoadingScreen";

export default function Menu() {
    const [burgers, setBurgers] =
        useState<Burger[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    useEffect(() => {
        async function loadBurgers() {
            try {
                setError(null);

                const response =
                    await api.get("/burgers");

                setBurgers(response.data);

            } catch (err) {
                console.log(err);

                setError(
                    "Erro ao carregar burgers"
                );

            } finally {
                setLoading(false);
            }
        }

        loadBurgers();
    }, []);

    if (loading) {
        return <LoadingScreen />;
    }

    if (error) {
        return (
            <Section
                className="
                    min-h-screen
                    flex
                    items-center
                    justify-center
                "
            >
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.9,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                    }}
                    className="
                        text-center
                    "
                >
                    <h2
                        className="
                            text-5xl
                            font-black
                            text-red-500
                        "
                    >
                        Ops...
                    </h2>

                    <p
                        className="
                            text-zinc-400
                            mt-6
                            text-xl
                        "
                    >
                        {error}
                    </p>
                </motion.div>
            </Section>
        );
    }

    if (burgers.length === 0) {
        return (
            <Section
                className="
                    min-h-screen
                    flex
                    items-center
                    justify-center
                "
            >
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    className="
                        text-center
                    "
                >
                    <h2
                        className="
                            text-6xl
                            font-black
                        "
                    >
                        Nenhum burger
                        <br />

                        cadastrado.
                    </h2>

                    <p
                        className="
                            text-zinc-500
                            mt-8
                            text-xl
                        "
                    >
                        Cadastre burgers
                        no painel admin.
                    </p>
                </motion.div>
            </Section>
        );
    }

    return (
        <>
            <Section
                className="
                    pt-40
                    pb-24
                    min-h-screen
                "
            >
                <Container>
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 40,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.8,
                        }}
                    >
                        <SectionTitle
                            badge="Cardápio premium"
                            title="Escolha"
                            highlight="Seu Ritual."
                            description="
                                Burgers artesanais
                                preparados na brasa
                                com ingredientes
                                premium selecionados.
                            "
                        />
                    </motion.div>

                    <Divider />

                    <motion.div
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        transition={{
                            delay: 0.3,
                            duration: 0.8,
                        }}
                        className="
                            grid
                            md:grid-cols-2
                            xl:grid-cols-3
                            gap-10
                            mt-20
                        "
                    >
                        {burgers.map(
                            (burger, index) => (
                                <motion.div
                                    key={burger.id}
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
                                        delay:
                                            index *
                                            0.1,
                                    }}
                                >
                                    <BurgerCard
                                        burger={
                                            burger
                                        }
                                    />
                                </motion.div>
                            )
                        )}
                    </motion.div>
                </Container>
            </Section>
        </>
    );
}