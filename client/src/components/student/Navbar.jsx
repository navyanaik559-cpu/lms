import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {

  const {navigate, isEducator} = useContext(AppContext)
  const location = useLocation();
  const isCourseListPage = location.pathname.includes("/course-list");

  const { openSignIn } = useClerk();
  const { user, isLoaded } = useUser();

  if (!isLoaded) return null; 
  return (
    <div
      className={`flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b border-gray-300 py-4 ${
        isCourseListPage ? "bg-white" : "bg-cyan-100/70"
      }`}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 cursor-pointer">
        <img onClick={()=> navigate('/')} src="/logo.png" alt="Logo" className="w-10 lg:w-12" />
        <h1 className="text-xl lg:text-2xl font-bold text-gray-800">
          LearnHub
        </h1>
      </Link>

      {/* Desktop */}
      <div className="hidden md:flex items-center gap-5 text-gray-600">
        <div>
          {user && (
            <>
              <button onClick={()=> {navigate('/educator')}}>{isEducator ? 'Educator Dashboard' : 
              'Become Educator'}</button>
              {" | "}
              <Link to="/my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="bg-blue-600 text-white px-5 py-2 rounded-full"
          >
            Create Account
          </button>
        )}
      </div>

      {/* Mobile */}
      <div className="md:hidden flex items-center gap-4 text-gray-600">
        <div className="flex items-center gap-1 sm:gap-2 max-sm:text-xs">
          {user && (
            <>
               <button onClick={()=> {navigate('/educator')}}>{isEducator ? 'Educator Dashboard' : 
              'Become Educator'}</button>
              {" | "}
              <Link to="/my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>

        {user ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <button onClick={() => openSignIn()}>
            <img
              src={assets.user_icon}
              alt="User"
              className="w-8 h-8 rounded-full cursor-pointer"
            />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;