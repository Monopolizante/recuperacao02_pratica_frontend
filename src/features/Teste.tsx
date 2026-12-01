import Card from "../components/card"
import { usePersons } from "../hooks/usePersons"

export default function Teste() {
    /*     const {data: persons} = useQuery({queryKey:["PrimeiraQuery"], 
            queryFn: get
        }) */
    const { data: persons } = usePersons()

    console.log(persons)
    return (
        <div>
            {
                persons.data.map((person) => (
                    <Card props={person} />
                ))
            }
        </div>
    )
}