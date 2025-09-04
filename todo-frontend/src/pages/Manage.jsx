import React from 'react'

const Manage = () => {
  return (
   <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Create Todo</h1>

    
        <div className="mb-6">
          <label className="text-lg font-medium">Todo</label>
          <input
            placeholder="Enter todo"
            className="w-full border border-gray-300 rounded px-3 py-2 mt-3"
          />
        </div>

     
        <div className="mb-6">
          <label className="text-lg font-medium mb-1">Difficulty</label>
          <select className="w-full border border-gray-300 rounded px-3 py-2 mt-3">
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

       
        <button className="w-full text-lg bg-black text-white py-2 rounded hover:bg-green-200">
          save
        </button>
      </div>
    </div>
  )
}

export default Manage
