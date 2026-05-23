import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function Badge({
    children,
}: Props) {
    return (
        <span
            className="
                inline-flex
                bg-yellow-500
                text-black
                px-4
                py-2
                rounded-full
                text-xs
                font-black
                uppercase
                tracking-wider
            "
        >
            {children}
        </span>
    );
}