import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Inicio from "../../pages/inicio";
import Destaques from "../../pages/destaques";
import { Timeline } from "../../pages/timeline/timeline/ui";
import { AdditionToDeliveries } from "../../pages/addition-to-deliveries/ui";
import Footer from "../../components/rodape/ui";


function AppRoutes() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Inicio />} >
                    <Route path="/entregas-2025" element={<Destaques />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/alem-das-entregas" element={<AdditionToDeliveries />} />
                </Route>
                <Route path="/*" element={<Destaques />} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default AppRoutes;
