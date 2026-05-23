import type {
    ButtonHTMLAttributes,
    ReactNode,
} from "react";

interface Props
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary";
}

export default function Button({
    children,
    variant = "primary",
    className = "",
    ...props
}: Props) {
    return (
        <button
            className={`
                px-8
                py-4
                rounded-2xl
                font-black
                transition-all
                duration-300
                hover:scale-105

                ${variant === "primary"
                    ? `
                            bg-yellow-500
                            text-black
                            hover:brightness-110
                        `
                    : `
                            border
                            border-zinc-700
                            text-white
                            hover:bg-zinc-900
                        `
                }

                ${className}
            `}
            {...props}
        >
            {children}
        </button>
    );
}