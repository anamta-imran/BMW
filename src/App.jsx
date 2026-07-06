import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home" ;
import Models from "./pages/Models";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import cars from "./data/car";
import ModelDetail from "./pages/ModelDetail";

function App() {
  return (
    <>

    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home cars={cars} />} />
        <Route path="/models" element={<Models />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/model/:id" element={<ModelDetail />}/>
      </Route>
    </Routes>

    </>
  );
}

export default App;