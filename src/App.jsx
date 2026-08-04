import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home" ;
import Models from "./pages/Models";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import cars from "./data/car";
import ModelDetail from "./pages/ModelDetail";
import Login from "./components/Login"
import Signup from "./components/Signup";
import  LogOut from "./components/LogOut";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <>

    <Routes>
      <Route element={<Layout/>}>
        <Route
  path="/"
  element={
    <ProtectedRoute>
      <Home cars={cars} />
    </ProtectedRoute>
  }
/>

<Route
  path="/models"
  element={
    <ProtectedRoute>
      <Models />
    </ProtectedRoute>
  }
/>

<Route
  path="/gallery"
  element={
    <ProtectedRoute>
      <Gallery />
    </ProtectedRoute>
  }
/>

<Route
  path="/about"
  element={
    <ProtectedRoute>
      <About />
    </ProtectedRoute>
  }
/>

<Route
  path="/contact"
  element={
    <ProtectedRoute>
      <Contact />
    </ProtectedRoute>
  }
/>

<Route
  path="/model/:id"
  element={
    <ProtectedRoute>
      <ModelDetail />
    </ProtectedRoute>
  }
/>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/logout" element={<LogOut />} />

      </Route>
    </Routes>

    </>
  );
}

export default App;