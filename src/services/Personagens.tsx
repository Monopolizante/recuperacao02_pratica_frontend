import axios from "axios"
export default async function get(){
    const response =  await axios.get("https://swapi.info/api/people") 
    console.log(response)
    return response
}