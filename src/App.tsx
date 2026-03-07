import { Canvas } from "./components/canvas/Canvas"
import { Sidebar } from "./components/sidebar/Sidebar"
import { BlocksProvider } from "./context/BlocksProvider"


function App() {

  return (
    <BlocksProvider>
       <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-4 p-4 sm:h-screen sm:flex-row sm:gap-6 sm:overflow-hidden sm:p-6">
          <aside className="w-full shrink-0 sm:w-72">
            <Sidebar />
          </aside>
          <main className="min-w-0 overflow-x-hidden sm:flex-1 sm:overflow-y-auto">
            <Canvas />
          </main>
        </div>
      </div>
    </BlocksProvider>
      
  )
}

export default App
