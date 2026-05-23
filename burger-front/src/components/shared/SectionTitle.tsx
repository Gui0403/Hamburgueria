interface Props {
    badge: string;
    title: string;
    highlight?: string;
    description?: string;
    center?: boolean;
}

export default function SectionTitle({
    badge,
    title,
    highlight,
    description,
    center,
}: Props) {
    return (
        <div
            className={
                center ? "text-center" : ""
            }
        >
            <span
                className="
                    text-yellow-500
                    uppercase
                    tracking-[0.3em]
                    text-sm
                "
            >
                {badge}
            </span>

            <h2
                className="
                    text-5xl
                    md:text-7xl
                    font-black
                    mt-6
                    leading-none
                "
            >
                {title}

                {highlight && (
                    <>
                        <br />

                        <span className="text-yellow-500 italic">
                            {highlight}
                        </span>
                    </>
                )}
            </h2>

            {description && (
                <p
                    className="
                        text-zinc-400
                        text-lg
                        mt-8
                        max-w-2xl
                        leading-relaxed
                        mx-auto
                    "
                >
                    {description}
                </p>
            )}
        </div>
    );
}