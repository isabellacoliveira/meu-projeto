import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Inicio from "./components/inicio";
import Iniciar from "./components/iniciar";
import Trajetoria from "./components/trajetoria";
import Skills from "./components/skills";
import Destaques from "./components/destaques";
import Rodape from "./components/rodape";
import { Timeline } from "./components/timeline/timeline/ui";
import { AdditionToDeliveries } from "./components/addition-to-deliveries/ui";

function AppRoutes() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Inicio />} >
                    <Route index element={<Iniciar />} />
                    <Route path="/entregas" element={<Iniciar />} />
                    <Route path="/entregas-2025" element={<Destaques />} />
                    <Route path="/skills" element={<Skills />} />
                    <Route path="/trajetoria" element={<Trajetoria />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/alem-das-entregas" element={<AdditionToDeliveries />} />
                </Route>
                
                <Route path="/*" element={<Destaques />} />
            </Routes>
            <Rodape />
        </Router>
    );
}

export default AppRoutes;
