import type {
    TextareaHTMLAttributes,
} from "react";

interface Props
    extends TextareaHTMLAttributes<HTMLTextAreaElement> { }

export default function Textarea({
    className = "",
    ...props
}: Props) {
    return (
        <textarea
            className={`
                w-full
                p-5
                rounded-2xl
                bg-zinc-950
                border
                border-zinc-800
                outline-none
                focus:border-yellow-500
                transition
                ${className}
            `}
            {...props}
        />
    );
}