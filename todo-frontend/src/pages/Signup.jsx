import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom';

const Signup = () => {


  const navigater =useNavigate();    //hook used to navigate to next page

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("")


    function signupbtn()
    {
     
          if (!username ) {
            setError("Please fill username");
            return;
          }
          if (!password) {
            setError("Please fill password");
            return;
          }
          if (!confirmPassword) {
            setError("Please fill connfirm password");
            return;
          }
          if (password !== confirmPassword) {
            setError("Please fill password");
            return;
          }

          setError("");
          navigater('/signin');
    }

    function userNamechange(e) {
      setUsername(e.target.value);
    }

    function userPasswordchange(e) {
      setPassword(e.target.value);
    }

    function userConfirmPasswordChange(e) {
      setConfirmPassword(e.target.value);
    }




  return (
    
      <div className="min-h-screen flex items-center justify-center bg-black">

            <form className="bg-white p-6 w-full max-w-md">
              <h1 className="text-2xl font-bold text-center mb-6 ">Sign-Up</h1>


              <div className="mb-6">
                <label className=" text-lg font-medium ">Username</label>
                <input
                  placeholder="Enter username"
                  className="w-full mt-2 px-3 py-2 border rounded-3xl "
                  value={username}
                  onChange={userNamechange}
                />
              </div>

        
              <div className="mb-6">
                <label className="text-lg font-medium ">Password</label>
                <input
                  
                  placeholder="Enter password"
                  className="w-full  mt-2 px-3 py-2 border rounded-3xl "
                  value={password}
                  onChange={userPasswordchange}
                />
              </div>

              <div className="mb-6">
                <label className=" text-lg font-medium">Confirm Password</label>
                <input
                  placeholder="Confirm password"
                  className="w-full  mt-2 px-3 py-2 border rounded-3xl "
                  value={confirmPassword}
                  onChange={userConfirmPasswordChange}
                />
              </div>

                {error && (<p className="text-red-600 text-sm mb-4 text-center">{error}</p>)}

        
              <button
                type="button"
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-green-600 " onClick={signupbtn}>
                Sign Up
              </button>
            </form>
    </div>
  )
}

export default Signup
