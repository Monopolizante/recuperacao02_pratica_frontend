interface CardProps {
    name: string;
    height: string;
    gender: string
}

export default function Card({ name, height, gender  }: CardProps){
    return (
        <>
        <div>
            <div className="flex justify-center align-middle bg-cyan-500 text-center">
                <p>{gender}</p>
                <p>{name}</p>
                <div className="text-center justify-between">
                    <p>Altura</p>
                    <p>{height}</p>
                </div>
            </div>
        </div>
        </>
    )
}