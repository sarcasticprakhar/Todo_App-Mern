import React from 'react'

const Users = () => {
  return (
  <div className="p-6 bg-amber-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">User List</h1>

      <div className="bg-white shadow-md">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-black text-left text-white border">
              <th className="p-3 border">UserName</th>
              <th className="p-3 border">Password</th>
            </tr>
          </thead>
          <tbody>
            
              <tr className="hover:bg-white">
                <td className="p-3 border"> Prakhar</td>
                <td className="p-3 border">Prakhar123</td>
              </tr>
          
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Users
