// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// // import App from './App.jsx'
// import './App.css';
// import Layout from './layout/Layout';
// import Home from './pages/Home';
// import About from './pages/About';
// import Projects from './pages/Projects';
// import Technology from './pages/Technologies';
// import Contact from './pages/Contact';
// import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider
// } from 'react-router-dom';

// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path="" element={<Layout/>}>
//        <Route index element={<Home />} />
//       <Route path="about" element={<About />} />
//       <Route path="projects" element={<Projects />} />
//       <Route path="technology" element={<Technology />} />
//       <Route path="contact" element={<Contact />} />
//     </Route>
//   )
// )

// createRoot(document.getElementById('root')).render(

//   <StrictMode>
//     <RouterProvider router={router}/>
//   </StrictMode>

// )



// import Home from "./pages/Home";
// import About from "./pages/About";
// import Projects from "./pages/Projects";
// import Technology from "./pages/Technologies";
// import Contact from "./pages/Contact";

// export default function App() {
//   return (
//     <div style={{ backgroundColor: "var(--color-ivory)" }}>
//       <div id="home">
//         <Home />
//       </div>

//       <div
//         id="about"
//         className="border-t"
//         style={{ borderColor: "var(--color-border)" }}
//       >
//         <About />
//       </div>

//       <div
//         id="projects"
//         className="border-t"
//         style={{ borderColor: "var(--color-border)" }}
//       >
//         <Projects />
//       </div>

//       <div
//         id="technology"
//         className="border-t"
//         style={{ borderColor: "var(--color-border)" }}
//       >
//         <Technology />
//       </div>

//       <div
//         id="contact"
//         className="border-t"
//         style={{ borderColor: "var(--color-border)" }}
//       >
//         <Contact />
//       </div>
//     </div>
//   );
// }


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <App />
    </BrowserRouter>
  </StrictMode>
);