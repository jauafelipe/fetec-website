import { Routes, Route } from "react-router-dom";
import "./App.css";
import "./animations.css";
import { BackgroundOverlay } from "./Components/BackgroundOverlay/BackgroundOverlay";
import { Home } from "./pages/Home/Home";
import { Projetos } from "./pages/Projetos/Projetos";
import { Header } from "./Components/Header/Header";
import Servicos from "./pages/Servicos/Servicos";
import { Contacto } from "./pages/Contato/Contato";
import { Footer } from "./Components/Footer/Footer";


function App() {
    return (
        <>
    <BackgroundOverlay />
    <div className="app-content">
    <Header />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/contato" element={<Contacto />} />
        </Routes>
        <Footer />
    </div>
        </>
    );
}

export default App;