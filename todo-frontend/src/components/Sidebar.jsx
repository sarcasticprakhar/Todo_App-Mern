import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className="w-64   min-h-screen bg-black text-white p-4 sticky top-0">
     
      <nav className="flex flex-col gap-3 ">
        
       
        <Link to="/manage"  className="hover:bg-rose-500">Manage</Link>
        <Link  to="/users"  className="hover:bg-rose-500">User List</Link>
        <Link to="/adduser" className="hover:bg-rose-500">Add User</Link>
      </nav>
    </aside>
  )
}

export default Sidebar
