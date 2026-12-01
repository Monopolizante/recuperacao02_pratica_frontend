import Card from "../components/card"
import { usePersons } from "../hooks/usePersons"

export default function Teste() {
    
    const { data } =  usePersons()

    console.log(usePersons())
    console.log(data)
     return (
        <div className="grid grid-cols-3 gap-8">
            {
                data?.map((dados, index) => (
                    <Card
                        key={index} 
                        name={dados.name}
                        height={dados.height}
                        gender={dados.gender}
                    />
                ))
            }
        </div>
    )
}