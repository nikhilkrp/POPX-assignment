import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created successfully!");
      navigate("/profile");
    } catch (error) {
      alert(error.message);
    }
  };

  const inputClass = "peer border border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:border-purple-600 hover:border-purple-500";


  return (
    <div>
      <h1 className="text-xl md:text-2xl font-bold mb-6">Create your PopX account</h1>
      <form className="flex flex-col space-y-6" onSubmit={handleSignup}>

        {/* Full Name */}
        <div className="relative w-full">
          <input
            type="text"
            id="fullname"
            placeholder="Full Name"
            className={inputClass}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <label
              htmlFor="fullname"
              className=" rounded-lg origin-[0] peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 peer-focus:text-purple-600 absolute left-4 top-1 z-10 -translate-y-4 scale-75 transform cursor-text select-none bg-white px-2 text-md text-purple-600 duration-300 font-medium mb-2"
            >
              Enter Full Name*
            </label>
        </div>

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
              className=" rounded-lg origin-[0] peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 peer-focus:text-purple-600 absolute left-4 top-1 z-10 -translate-y-4 scale-75 transform cursor-text select-none bg-white px-2 text-md text-purple-600 duration-300 font-medium mb-2"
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

        {/* Company Name */}
        <div className="relative w-full">
          <input
            type="text"
            id="company"
            placeholder="Company Name"
            className={inputClass}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <label
              htmlFor="fullname"
              className=" rounded-lg origin-[0] peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 peer-focus:text-purple-600 absolute left-4 top-1 z-10 -translate-y-4 scale-75 transform cursor-text select-none bg-white px-2 text-md text-purple-600 duration-300 font-medium mb-2"
            >
              Company Name*
            </label>
        </div>

        {/* Mobile Number */}
        <div className="relative w-full">
          <input
            type="tel"
            id="mobile"
            placeholder="Enter Mobile"
            className={inputClass}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        <label
              htmlFor="fullname"
              className=" rounded-lg origin-[0] peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 peer-focus:text-purple-600 absolute left-4 top-1 z-10 -translate-y-4 scale-75 transform cursor-text select-none bg-white px-2 text-md text-purple-600 duration-300 font-medium mb-2"
            >
              Enter Mobile Number*
            </label>
        </div>

        {/* Radio buttons */}
        <div>
          <p className="text-sm text-gray-800 mb-2 font-medium">Are you an Agency?</p>
          <div className="flex space-x-6">
            <label className="flex items-center space-x-2">
              <input type="radio" name="agency" value="yes" className="accent-purple-600" />
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" name="agency" value="no" className="accent-purple-600" />
              <span>No</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Create Account
        </button>
      </form>
    </div>
  )
}

export default SignUp;



