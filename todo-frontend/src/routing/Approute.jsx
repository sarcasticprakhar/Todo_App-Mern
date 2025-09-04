import React from 'react'
import { Routes, Route } from 'react-router-dom'
import App from '../App'
import Welcome from '../pages/Welcome'
import Signup from '../pages/Signup'
import Signin from '../pages/Signin'

import Manage from '../pages/Manage'
import Users from '../pages/Users'
import AddUser from '../pages/AddUser'

const Approute = () => {
  return (
    
    <Routes>
      
      <Route path="/" element={<Welcome />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />

      <Route element={<App />}>
        <Route path="manage" element={<Manage />} />
        <Route path="users" element={<Users />} />
        <Route path="adduser" element={<AddUser />} />
      </Route>
    </Routes>
     
  )
}

export default Approute
