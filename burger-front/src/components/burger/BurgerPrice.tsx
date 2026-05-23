interface Props {
    price: number;
}

export default function BurgerPrice({
    price,
}: Props) {
    return (
        <div className="mt-6">
            <span className="
                text-3xl
                font-black
                text-yellow-500
            ">
                R$ {price.toFixed(2)}
            </span>
        </div>
    );
}