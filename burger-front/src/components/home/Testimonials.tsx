const testimonials = [
    {
        name: "Rafael M.",
        text: "O melhor burger que já comi.",
    },
    {
        name: "Camila T.",
        text: "Experiência absurda do começo ao fim.",
    },
    {
        name: "Lucas P.",
        text: "Sabor incrível e entrega rápida.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-32 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-6">
                <span className="text-yellow-500 uppercase tracking-[0.3em] text-sm">
                    Depoimentos
                </span>

                <h2 className="text-6xl font-black mt-6 leading-none">
                    Quem prova,
                    <br />
                    <span className="text-yellow-500 italic">
                        recomenda.
                    </span>
                </h2>

                <div className="grid md:grid-cols-3 gap-10 mt-20">
                    {testimonials.map((item) => (
                        <div
                            key={item.name}
                            className="bg-zinc-950 p-10 rounded-3xl border border-zinc-900"
                        >
                            <h3 className="text-2xl font-black">
                                {item.name}
                            </h3>

                            <p className="text-zinc-400 mt-6 leading-relaxed">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}