import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      navigate("/profile");
    } catch (error) {
      alert(error.message);
    }
  };

  const inputClass = "peer border border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:border-purple-300";
  return (
    <div>
      <h1 className="text-xl md:text-2xl font-bold mb-6">Signin to your PopX account</h1>
      <form className="flex flex-col space-y-6 pb-24" onSubmit={handleLogin}>

        {/* Email */}
        <div className="relative w-full">
          <input
            type="email"
            id="email"
            placeholder="Email"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
           <label
              htmlFor="fullname"
              className=" rounded-lg origin-[0] peer-placeholder-shown:top-1/2
               peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 
               peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 peer-focus:text-purple-600 absolute left-4 top-1 z-10 -translate-y-4 scale-75 transform cursor-text select-none bg-white px-2 text-md text-purple-600 duration-300 font-medium mb-2"
            >
              Enter Email*
            </label>

        </div>

        {/* Password */}
        <div className="relative w-full">
          <input
            type="password"
            id="password"
            placeholder="Password"
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
           <label
              htmlFor="fullname"
              className=" rounded-lg origin-[0] peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 peer-focus:text-purple-600 absolute left-4 top-1 z-10 -translate-y-4 scale-75 transform cursor-text select-none bg-white px-2 text-md text-purple-600 duration-300 font-medium mb-2"
            >
              Enter Password*
            </label>

        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  )
}

export default Login;

