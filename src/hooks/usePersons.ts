import { useQuery } from "@tanstack/react-query";
import { personService } from "../services/index";


export function usePersons() {
    return useQuery({ 
        queryKey: ["getPersons"], 
        queryFn: personService,
    })
}
