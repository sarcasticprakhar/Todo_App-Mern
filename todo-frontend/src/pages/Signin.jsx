import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'

const Signin = () => {

    const navigator=useNavigate(); //hook used to navigate to next page
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("")



  function signinbtn()
  {
          if (!username ) {
            setError("Please fill username");
            return;
          }
          if (!password) {
            setError("Please fill password");
            return;
          }

          setError("");
    navigator('/manage');
  }
    function userNamechange(e) {
      setUsername(e.target.value);
    }

    function userPasswordchange(e) {
      setPassword(e.target.value);
    }

  return (
   <div className="min-h-screen flex items-center justify-center bg-black">
      <form className="bg-white p-6  w-full max-w-md ">
        <h1 className="text-2xl font-bold text-center mb-6">Sign-In</h1>


                <div className="mb-6">
                  <label className=" text-lg font-medium mb-1">Username</label>
                  <input
                    placeholder="Enter username"
                    className="w-full  mt-2 px-3 py-2 border rounded-3xl "
                    value={username}
                    onChange={userNamechange}
                  />
                </div>

  
                <div className="mb-6">
                  <label className=" text-lg font-medium mb-1">Password</label>
                  <input
                    placeholder="Enter password"
                    className="w-full  mt-2 px-3 py-2 border rounded-3xl "
                    value={password}
                  onChange={userPasswordchange}
                  />
                </div>
        
                <button
                type="button"
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-green-600 " onClick={signinbtn}>
                Sign In
                </button>
      </form>
    </div>
  )
}

export default Signin
