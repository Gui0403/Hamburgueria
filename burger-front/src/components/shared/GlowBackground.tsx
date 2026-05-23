export default function GlowBackground() {
    return (
        <div
            className="
                absolute
                inset-0
                overflow-hidden
                pointer-events-none
            "
        >
            <div
                className="
                    absolute
                    top-0
                    left-1/2
                    -translate-x-1/2
                    w-[600px]
                    h-[600px]
                    bg-yellow-500/20
                    blur-[160px]
                    rounded-full
                "
            />
        </div>
    );
}