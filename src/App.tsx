import { Canvas } from "./components/canvas/Canvas"
import { Sidebar } from "./components/sidebar/Sidebar"
import { BlocksProvider } from "./context/BlocksProvider"


function App() {

  return (
    <BlocksProvider>
       <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-4 bg-gradient-to-br from-sky-50/60 via-white to-pink-50/60 p-4 sm:flex-row sm:gap-6 sm:p-6">
          <aside className="w-full shrink-0 sm:w-72">
            <Sidebar />
          </aside>
          <main className="min-w-0 flex-1">
            <Canvas />
          </main>
        </div>
      </div>
    </BlocksProvider>
      
  )
}

export default App
