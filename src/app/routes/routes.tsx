import { Route, BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import Deliveries from "../../pages/deliveries/ui";
import { Timeline } from "../../pages/timeline/timeline/ui";
import { AdditionToDeliveries } from "../../pages/addition-to-deliveries/ui";
import Footer from "../../widgets/rodape/ui";
import HeaderButtonsList from "../../features/onboarding/header-button-list/ui";
import Introduction from "../../widgets/introduction/ui";
import { LecturesPresentation } from "../../pages/lectures-presentation/ui";

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<HeaderButtonsList />}>
          <Route path="/entregas-2025" element={<Deliveries />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/alem-das-entregas" element={<AdditionToDeliveries />} />
          <Route path="/palestras-apresentacoes" element={<LecturesPresentation />} />
          <Route path="/feedbacks" element={<LecturesPresentation />} />
        </Route>
        <Route path="/*" element={<Deliveries />} />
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
