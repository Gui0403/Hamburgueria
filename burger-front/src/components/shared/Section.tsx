import { forwardRef, type ReactNode } from "react";

interface Props {
    children: ReactNode;
    className?: string;
}

const Section = forwardRef<HTMLElement, Props>(
    ({ children, className = "" }, ref) => (
        <section
            ref={ref}
            className={`
                py-32
                relative
                overflow-hidden
                ${className}
            `}
        >
            {children}
        </section>
    )
);

export default Section;