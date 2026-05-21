import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "@/services/api";

interface BurgerFormData {
    name: string;
    description: string;
    price: string;
    image: File | null;
}

export default function CreateBurger() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState<BurgerFormData>({
        name: "",
        description: "",
        price: "",
        image: null,
    });

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleImageChange(
        e: ChangeEvent<HTMLInputElement>
    ) {
        const file = e.target.files?.[0] ?? null;

        setForm((prev) => ({
            ...prev,
            image: file,
        }));
    }

    async function handleSubmit(
        e: FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        if (!form.name || !form.price) {
            alert("Preencha nome e preço.");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("name", form.name);
            formData.append(
                "description",
                form.description
            );

            formData.append("price", form.price);

            if (form.image) {
                formData.append(
                    "image",
                    form.image
                );
            }

            await api.post("/burgers", formData, {
                headers: {
                    "Content-Type":
                        "multipart/form-data",
                },
            });

            setForm({
                name: "",
                description: "",
                price: "",
                image: null,
            });

            navigate("/admin");

        } catch (error: any) {
            console.error(
                error?.response?.data || error
            );

            alert(
                error?.response?.data?.message ||
                "Erro ao criar burger."
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <section
            className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-black
                text-white
                p-6
            "
        >
            <form
                onSubmit={handleSubmit}
                className="
                    w-full
                    max-w-xl
                    bg-zinc-900
                    p-10
                    rounded-3xl
                    space-y-6
                    border
                    border-zinc-800
                "
            >
                <div className="space-y-2">
                    <h1
                        className="
                            text-4xl
                            font-black
                        "
                    >
                        Novo Burger
                    </h1>

                    <p className="text-zinc-400">
                        Cadastre um novo burger
                        no sistema.
                    </p>
                </div>

                <input
                    type="text"
                    name="name"
                    placeholder="Nome do burger"
                    value={form.name}
                    onChange={handleChange}
                    className="
                        w-full
                        p-4
                        rounded-xl
                        bg-zinc-950
                        border
                        border-zinc-800
                        outline-none
                        focus:border-yellow-500
                    "
                />

                <textarea
                    name="description"
                    placeholder="Descrição"
                    value={form.description}
                    onChange={handleChange}
                    rows={5}
                    className="
                        w-full
                        p-4
                        rounded-xl
                        bg-zinc-950
                        border
                        border-zinc-800
                        outline-none
                        resize-none
                        focus:border-yellow-500
                    "
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    name="price"
                    placeholder="Preço"
                    value={form.price}
                    onChange={handleChange}
                    className="
                        w-full
                        p-4
                        rounded-xl
                        bg-zinc-950
                        border
                        border-zinc-800
                        outline-none
                        focus:border-yellow-500
                    "
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="
                        w-full
                        p-4
                        rounded-xl
                        bg-zinc-950
                        border
                        border-zinc-800
                        file:mr-4
                        file:px-4
                        file:py-2
                        file:border-0
                        file:rounded-lg
                        file:bg-yellow-500
                        file:text-black
                        file:font-bold
                    "
                />

                {form.image && (
                    <img
                        src={URL.createObjectURL(
                            form.image
                        )}
                        alt="Preview"
                        className="
                            w-full
                            h-60
                            object-cover
                            rounded-2xl
                        "
                    />
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="
                        w-full
                        py-4
                        rounded-xl
                        font-black
                        bg-yellow-500
                        text-black
                        transition
                        hover:opacity-90
                        disabled:opacity-50
                        disabled:cursor-not-allowed
                    "
                >
                    {loading
                        ? "Criando..."
                        : "Criar Burger"}
                </button>
            </form>
        </section>
    );
}