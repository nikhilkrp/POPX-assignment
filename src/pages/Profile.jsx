import React, { useEffect, useState } from 'react';
import { auth } from "../firebase"; // adjust path
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate("/"); // redirect if not logged in
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className=''>
      <h1 className="text-xl md:text-2xl font-bold mb-8 ">Account Settings</h1>

      {user && (
        <div className="flex items-center space-x-4  bg-gray-100 rounded-lg shadow p-4">
          <img
            src="https://imgcdn.stablediffusionweb.com/2024/4/17/6d71579f-ecef-42de-b83e-c0cb8179130c.jpg"
            alt="profile"
            className="w-24 h-24 rounded-full object-cover"
          />

          <div>
            {/* Display email and name */}
            <h2 className="text-lg font-semibold">{user.displayName || "User"}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p>Company XYZ</p>
          </div>
        </div>
      )}

      <button
        onClick={handleLogout}
        className="mt-6 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
      >
        Logout
      </button>

      <hr className="my-8 border-t-2 border-dotted border-gray-400" />
      <div className="h-[40vh]"></div>
      <hr className="my-8 border-t-2 border-dotted border-gray-400" />
    </div>
  );
};

export default Profile;

