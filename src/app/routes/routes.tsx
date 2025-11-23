import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Rodape from "../../components/rodape";
import Inicio from "../../pages/inicio";
import Iniciar from "../../pages/iniciar";
import Destaques from "../../pages/destaques";
import { Timeline } from "../../pages/timeline/timeline/ui";
import { AdditionToDeliveries } from "../../pages/addition-to-deliveries/ui";


function AppRoutes() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Inicio />} >
                    <Route index element={<Iniciar />} />
                    <Route path="/entregas" element={<Iniciar />} />
                    <Route path="/entregas-2025" element={<Destaques />} />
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
