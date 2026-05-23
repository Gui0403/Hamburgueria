export function LoadingScreen() {
    return (
        <div className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-black
        ">
            <div className="text-center">
                <div className="
                    w-16
                    h-16
                    border-4
                    border-yellow-500
                    border-t-transparent
                    rounded-full
                    animate-spin
                    mx-auto
                " />

                <p className="
                    text-zinc-400
                    mt-6
                    uppercase
                    tracking-[0.3em]
                    text-sm
                ">
                    Carregando experiência...
                </p>
            </div>
        </div>
    );
}