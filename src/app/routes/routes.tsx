import { Route, BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import Destaques from "../../pages/destaques/ui";
import { Timeline } from "../../pages/timeline/timeline/ui";
import { AdditionToDeliveries } from "../../pages/addition-to-deliveries/ui";
import Footer from "../../widgets/rodape/ui";
import HeaderButtonsList from "../../features/onboarding/header-button-list/ui";
import Introduction from "../../widgets/introduction/ui";
import { LecturesPresentation } from "../../pages/lectures-presentation/ui";
import { Mentoring } from "../../pages/mentoring/ui";

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<HeaderButtonsList />}>
          <Route path="/entregas-2025" element={<Destaques />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/alem-das-entregas" element={<AdditionToDeliveries />} />
          <Route path="/mentorias" element={<Mentoring />} />
          <Route path="/palestras-apresentacoes" element={<LecturesPresentation />} />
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
