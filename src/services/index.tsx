import axios from "axios"

export async function personService() {
    const response = await axios.get("https://swapi.info/api/people")
    console.log(response)
    return response.data
}