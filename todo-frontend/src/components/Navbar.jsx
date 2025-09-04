import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Navbar = () => {
   const navi=  useNavigate();        //hook used to navigate to next page
  
  function LogOut()
  {
    navi('/');
  }



  return (
    <div>
      <nav className="flex justify-between bg-black text-white py-2 px-4">

            <div className="font-bold text-xl py-2">Prakhar's Task</div>
            <div className="flex items-center gap-4">
                <span>Welcome Prakhar !</span>
                       
            <button className="px-3 py-1 rounded bg-green-400" onClick={LogOut}>LoggedOut</button>
            </div>  
      </nav>
    </div>
  )
}

export default Navbar
