import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener(
                "scroll",
                handleScroll
            );
        };
    }, []);

    return (
        <header
            className={`
                fixed
                top-0
                left-0
                w-full
                z-50
                transition-all
                duration-300
                ${scrolled
                    ? "bg-black/70 backdrop-blur-xl border-b border-zinc-900"
                    : "bg-transparent"
                }
            `}
        >
            <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                <h1 className="text-2xl font-black text-yellow-500">
                    IRON BURGER
                </h1>

                <nav className="hidden md:flex gap-10 text-sm uppercase tracking-wider">
                    <Link to="/">Home</Link>
                    <Link to="/Menu">Cardápio</Link>
                    <Link to="/about">Sobre</Link>
                    <Link to="/contact">Contato</Link>
                </nav>

                <button
                    className="
                        border
                        border-yellow-500
                        px-6
                        py-3
                        rounded-xl
                        hover:bg-yellow-500
                        hover:text-black
                        transition
                    "
                >
                    Peça Agora
                </button>
            </div>
        </header>
    );
}