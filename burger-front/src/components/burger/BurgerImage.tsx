interface Props {
    image: string;
    alt: string;
}

export default function BurgerImage({
    image,
    alt,
}: Props) {
    const imageUrl = image
        ? `http://localhost:8000/storage/${image}`
        : "https://images.unsplash.com/photo-1568901346375-23c9450c58cd";

    return (
        <div className="overflow-hidden">
            <img
                src={imageUrl}
                alt={alt}
                className="
                    w-full
                    h-72
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                "
            />
        </div>
    );
}