import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query"
import Teste from "./features/Teste"


const queryClient = new QueryClient()

function App() {

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Teste />
      </QueryClientProvider>    
    </>
  )
}

export default App
