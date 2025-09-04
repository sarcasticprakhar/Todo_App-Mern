import Sidebar from "./components/Sidebar"
import { Outlet } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"

import { Route } from "react-router-dom"


function App() {
  return (
    
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>        
      </>
  )
}

export default App
