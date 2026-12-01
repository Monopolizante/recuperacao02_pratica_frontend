import { useQuery } from "@tanstack/react-query"
import get  from "../services/personagens"

export default function Teste (){
    const {isLoading, error, data} = useQuery({queryKey:["PrimeiraQuery"], 
        queryFn: get
    })
    if(isLoading){return "Carregando"}
    if (error){console.log(error)}
    console.log(data)
    return(
        <div>
            <p>Texto</p>
        </div>
    )
}