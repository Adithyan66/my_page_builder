import { Sidebar } from "./components/sidebar/Sidebar"
import { BlocksProvider } from "./context/BlocksProvider"


function App() {

  return (
    <BlocksProvider>
      <Sidebar></Sidebar>
    </BlocksProvider>
      
  )
}

export default App
