import React from 'react';
import {useNavigate } from 'react-router-dom';


const Welcome = () => {
  const nav=useNavigate()  //hook used to navigate to next page

  function signinbtn()
  {
    nav("/signin");
  }
  function signupbtn()
  {
    nav("/signup");
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black gap-7">
      
      <h1 className="text-7xl font-bold mb-4 text-white ">Welcome to Todo App by Prakhar</h1>
      <p className="text-4xl text-violet-500 mb-6 italic"> Maintain history of your todos </p>

      
        <button className="px-6 py-2 bg-green-400 text-white rounded-4xl hover:bg-blue-700" onClick={signinbtn}>Sign In</button>
        <button className="px-5 py-2 bg-green-400 text-white rounded-4xl hover:bg-blue-700" onClick={signupbtn}>Sign Up</button>
    


    </div>
  );
};

export default Welcome;
