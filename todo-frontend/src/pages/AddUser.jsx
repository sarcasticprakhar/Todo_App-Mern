
import React from 'react'

const AddUser = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50 border-2">

            <form className="bg-white p-6 w-full max-w-md">
              <h1 className="text-2xl font-bold text-center mb-6 ">Add User</h1>


              <div className="mb-6">
                <label className=" text-lg font-medium ">Username</label>
                <input
                  placeholder="Enter username"
                  className="w-full mt-2 px-3 py-2 border rounded-3xl "
                  
                />
              </div>

        
              <div className="mb-6">
                <label className="text-lg font-medium ">Password</label>
                <input
                  
                  placeholder="Enter password"
                  className="w-full  mt-2 px-3 py-2 border rounded-3xl "
                  
                />
              </div>         

        
              <button
                type="button"
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-green-600 ">
                Add 
              </button>
            </form>
    </div>
     
    
  )
}

export default AddUser
