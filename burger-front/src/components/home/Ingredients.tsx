export default function Ingredients() {
    return (
        <section className="py-32 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                <div>
                    <span className="text-yellow-500 uppercase tracking-[0.3em] text-sm">
                        Ingredientes
                    </span>

                    <h2 className="text-6xl font-black mt-6 leading-none">
                        Qualidade que
                        <br />
                        <span className="text-yellow-500 italic">
                            você sente.
                        </span>
                    </h2>

                    <p className="text-zinc-400 text-lg leading-relaxed mt-8">
                        Ingredientes frescos e selecionados para entregar
                        sempre o melhor sabor.
                    </p>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1600891964092-4316c288032e"
                    alt="Ingredients"
                    className="rounded-3xl"
                />
            </div>
        </section>
    );
}