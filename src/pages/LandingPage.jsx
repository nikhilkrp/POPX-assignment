import React from 'react'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
    const navigate = useNavigate();
    return (
        <div>
            <div className='flex flex-col items-start mt-28 gap-4'>
                <div className="flex flex-col items-start space-y-2 mb-12">
                    {[1, 2, 3, 4, 5].map((num, i) => (
                        <div key={i} className="w-6 h-6 flex items-center justify-center rounded-full bg-yellow-400 text-white font-bold hover:bg-blue-500 cursor-pointer" style={{ marginLeft: `${i * 16}px` }}>
                            {num}
                        </div>
                    ))}
                </div>
                <h1 className='font-bold text-3xl'>Welcome to PopX</h1>
                <p className='text-gray-600 font-semibold'>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                <div className='flex flex-col w-full gap-4'>
                    <button onClick={() => navigate("/signup")} className='font-semibold text-white py-2 bg-[#6B2CF2] px-4 rounded-lg cursor-pointer hover:scale-105 hover:bg-[#5A1AEB]'>Create Account</button>
                    <button onClick={() => navigate("/login")} className='font-semibold  py-2 bg-[#9466F2] px-4 rounded-lg cursor-pointer hover:scale-105 hover:bg-[#A280ED]' >Already Registered? Login</button>
                </div>

            </div>
        </div>
    )
}

export default LandingPage
