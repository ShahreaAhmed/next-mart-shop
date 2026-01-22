// "use client";

// import { auth } from '@/lib/firebase.config';
// import { onAuthStateChanged, signOut } from 'firebase/auth';
// import { LogOut } from 'lucide-react';
// import Link from 'next/link'
// import React, { useEffect, useState } from 'react'

// export default function NavBar() {

//     const [user, setUser] = useState(null);

//     // Firebase auth listener
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
//       setUser(currentUser);

//       if (currentUser) {
//         // USER LOGGED IN → TOKEN SET TO COOKIE
//         const token = await currentUser.getIdToken();
//         document.cookie = `token=${token}; path=/;`;
//       } else {
//         // USER LOGGED OUT → TOKEN REMOVE
//         document.cookie =
//           "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT;";
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   const signOutUser = async () => {
//     try {
//       await signOut(auth);
//       setUser(null);

//       // REMOVING COOKIE ON LOGOUT
//       document.cookie =
//         "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT;";
//     } catch (error) {
//       console.error("Sign out error:", error);
//     }
//   };


//    const links = (
//     <>
//       <Link href="/">Home</Link>
//       <Link href="/products">Items</Link>
//       <Link href="/about">AboutUs</Link>
//       <Link href="/contract">Contract</Link>
//     </>
//   );

//   return (
    
       
// //         <div className="navbar bg-base-100 shadow-sm">
// //   <div className="navbar-start">
// //     <div className="dropdown">
// //       <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
// //         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
// //       </div>
// //       <ul
// //         tabIndex="-1"
// //         className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
// //         <li><a>Item 1</a></li>
// //         <li>
// //           <a>Parent</a>
// //           <ul className="p-2">
// //             <li><a>Submenu 1</a></li>
// //             <li><a>Submenu 2</a></li>
// //           </ul>
// //         </li>
// //         <li><a>Item 3</a></li>
// //       </ul>
// //     </div>
// //     <a className="btn btn-ghost text-xl">daisyUI</a>
// //   </div>
// //   <div className="navbar-center hidden lg:flex">
// //     <ul className="menu menu-horizontal px-1 gap-3">
// //       {links}
// //     </ul>
// //   </div>
// //   <div className="navbar-end">
// //     <a className="btn">Button</a>
// //   </div>
// // </div>



// <div className="md:navbar min-h-16 pt-3 bg-base-100 shadow-sm sticky top-0 z-50">
//       <div className="md:w-11/12 md:mx-auto md:flex">
//         <div className="navbar-start">
//           <div className="dropdown">
//             <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h8m-8 6h16"
//                 />
//               </svg>
//             </div>
//             <ul
//               tabIndex="-1"
//               className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold"
//             >
//               {links}
//             </ul>
//           </div>
//           <h1 className='font-bold text-[26px]'><span className='font-bold text-[#008fcc] text-3xl'>Next</span> Mart</h1>
//         </div>

//         <div className="navbar-center hidden lg:flex">
//           <ul className="menu menu-horizontal px-1 gap-4 font-semibold">
//             {links}
//           </ul>
//         </div>

//         <div className="navbar-end gap-2">
//           {user ? (
//             <div className="dropdown dropdown-end z-50 pr-3">
//               <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
//                 <div className="w-9 border-2 border-gray-300 rounded-full">
//                   <img
//                     alt="User Avatar"
//                     referrerPolicy="no-referrer"
//                     src={
//                       user.photoURL ||
//                       "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
//                     }
//                   />
//                 </div>
//               </div>
//               <ul
//                 tabIndex="-1"
//                 className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
//               >
//                 <div className="pb-3 border-b border-b-gray-200">
//                   <li className="text-sm font-bold">{user.displayName || "User"}</li>
//                   <li className="text-xs">{user.email}</li>
//                 </div>

//                 <li className="mt-3">
//                   <Link href="/addProduct">Add Product</Link>
//                 </li>

//                 <li>
//                   <Link href="/manageProduct">Manage Products</Link>
//                 </li>

//                 <li>
//                   <button
//                     onClick={signOutUser}
//                     className="btn btn-xs text-left bg-gradient-to-r from-pink-500 to-red-500 text-white"
//                   >
//                     <LogOut size={18} /> Logout
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           ) : (
//             <div className="flex">
//               <Link
//                 href="/login"
//                 className="btn rounded-full border-gray-300 btn-sm bg-gradient-to-r from-pink-500 to-red-500 text-white"
//               >
//                 Login
//               </Link>

//               <Link
//                 href="/register"
//                 className="btn rounded-full border-gray-300 btn-sm bg-gradient-to-r from-pink-500 to-red-500 text-white"
//               >
//                 Register
//               </Link>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
    
//   )
// }



"use client";

import { auth } from "@/lib/firebase.config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function NavBar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // ✅ Firebase login user
        setUser({
          email: currentUser.email,
          displayName: currentUser.displayName || "User",
          photoURL: currentUser.photoURL || "https://i.pravatar.cc/150",
          uid: currentUser.uid,
          isMock: false,
        });
      } else {
        // ✅ Mock login user cookie
        const userCookie = document.cookie
          .split("; ")
          .find((row) => row.startsWith("user="));
        if (userCookie) {
          try {
            const userData = JSON.parse(decodeURIComponent(userCookie.split("=")[1]));
            setUser({
              ...userData,
              photoURL: userData.photoURL || "https://i.pravatar.cc/150",
            });
          } catch {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const signOutUser = async () => {
    try {
      // ✅ Firebase sign out
      await signOut(auth);

      // ✅ Delete mock login cookies
      ["user", "isLoggedIn"].forEach(
        (name) =>
          (document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT;`)
      );

      setUser(null);
      router.push("/login");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const links = (
    <>
      <Link href="/">Home</Link>
      <Link href="/products">Items</Link>
      <Link href="/about">AboutUs</Link>
      <Link href="/contract">Contract</Link>
    </>
  );

  return (
    <div className="w-full md:navbar min-h-16 pt-3 bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="w-full max-w-7xl flex mx-auto">
        <div className=" ml-2 navbar-start">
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
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold"
            >
              {links}
            </ul>
          </div>
          <h1 className="font-bold text-[26px]">
            <span className="font-bold text-[#008fcc] text-3xl">Next</span> Mart
          </h1>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-4 font-semibold">{links}</ul>
        </div>

        <div className="navbar-end gap-2">
          {user ? (
            <div className="dropdown dropdown-end z-50 pr-3">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-9 border-2 border-gray-300 rounded-full overflow-hidden">
                  <img
                    alt="User Avatar"
                    referrerPolicy="no-referrer"
                    src={user?.photoURL || "https://i.pravatar.cc/150"}
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
              >
                <div className="pb-3 border-b border-b-gray-200 px-2">
                  <li className="text-sm font-bold">{user.displayName || "Admin"}</li>
                  <li className="text-xs text-gray-500 truncate">{user.email}</li>
                </div>

                <li className="mt-3">
                  <Link href="/addProduct">Add Product</Link>
                </li>

                <li>
                  <Link href="/manageProduct">Manage Products</Link>
                </li>

                <li className="mt-2">
                  <button
                    onClick={signOutUser}
                    className="btn btn-xs flex justify-start bg-gradient-to-r from-pink-500 to-red-500 text-white border-none hover:opacity-90"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link
                href="/login"
                className="btn rounded-full border-gray-300 btn-sm bg-gradient-to-r from-pink-500 to-red-500 text-white"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn rounded-full border-gray-300 btn-sm bg-gradient-to-r from-pink-500 to-red-500 text-white"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
