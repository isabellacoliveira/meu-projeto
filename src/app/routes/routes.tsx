import { Route, BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import Destaques from "../../pages/destaques";
import { Timeline } from "../../pages/timeline/timeline/ui";
import { AdditionToDeliveries } from "../../pages/addition-to-deliveries/ui";
import Footer from "../../components/rodape/ui";
import Introduction from "../../components/introduction/ui";
import HeaderButtonsList from "../../components/header-button-list/ui";

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<HeaderButtonsList />}>
          <Route path="/entregas-2025" element={<Destaques />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/alem-das-entregas" element={<AdditionToDeliveries />} />
        </Route>
        <Route path="/*" element={<Destaques />} />
      </Routes>
      {location.pathname === "/" && <Introduction />}
      <Footer />
    </>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
