import "./App.css";
import { Aboutpage } from "./pages/Aboutpage";
import { Homepage } from "./pages/Homepage";
import { Navbar } from "./components/layout/Navbar";
import { Portfolio } from "./pages/portfolio";
import { Services } from "./pages/Servicespage";
import { Route, Routes } from "react-router-dom";
function App() {
  return (
    <div className="bg-black text-white min-h-screen relative px-4">
      <Navbar />
      <Routes location={location}>
        <Route path="/" Component={Homepage} />
        <Route path="/services" Component={Services} />
        <Route path="/about" Component={Aboutpage} />
        <Route path="portfolio" Component={Portfolio} />
      </Routes>
    </div>
  );
}

export default App;
