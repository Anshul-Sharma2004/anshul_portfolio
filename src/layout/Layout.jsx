// import { Outlet } from 'react-router-dom'
// import Header from '../components/Header'

// // import React from 'react'

// function Layout() {
//   return (
//     <>
//    <Header/>
//    <Outlet/>
//    </>
//   )
// }

// export default Layout


import { Outlet } from "react-router-dom";
import Header from "../components/Header"; // Apne Header file ka path check karein

export default function Layout() {
  return (
    <div style={{ backgroundColor: "var(--color-ivory)" }}>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}