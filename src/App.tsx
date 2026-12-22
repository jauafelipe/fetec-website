import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import "./animations.css";
import { BackgroundOverlay } from "./Components/BackgroundOverlay/BackgroundOverlay";
import { Home } from "./pages/Home/Home";
import { Header } from "./Components/Header/Header";
import { Footer } from "./Components/Footer/Footer";


const Projetos = lazy(() => import("./pages/Projetos/Projetos").then(m => ({ default: m.Projetos })));
const Servicos = lazy(() => import("./pages/Servicos/Servicos"));
const Contacto = lazy(() => import("./pages/Contato/Contato").then(m => ({ default: m.Contacto })));

function App() {
    return (
        <>
    <BackgroundOverlay />
    <div className="app-content">
    <Header />
        <Suspense fallback={null}>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/contato" element={<Contacto />} />
        </Routes>
        </Suspense>
        <Footer />
    </div>
        </>
    );
}

export default App;