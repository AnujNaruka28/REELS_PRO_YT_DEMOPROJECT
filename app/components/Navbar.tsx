"use client";

import {useState, useEffect} from "react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export const Navbar = () => {
  const { data: session , status } = useSession();
  const [loggedIn,setLoggedIn] = useState<boolean>(false);
  useEffect(() => {
    if(status === "authenticated") setLoggedIn(true);
  }, [status]);

  return (
    <div className="navbar bg-[#6a040f] shadow-sm pt-4 w-[1440px]">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          
        </div>
        <Link className="btn btn-ghost text-xl" href={"/"}>ReelsPro</Link>
      </div>
      <div className="navbar-end flex space-x-4">
        {
          (!loggedIn) ? (
           <>
              <Link className="btn" href={"/login"}>LogIn</Link>
              <Link className="btn" href={"/register"}>Register</Link>
           </>
          ) : (
            <>
              <Link className="btn" href={"/profile"}>Profile</Link>
              <button className="btn" onClick={() => signOut()}>LogOut</button>
            </>
          )
        }
        
      </div>
    </div>
  ); 
};

