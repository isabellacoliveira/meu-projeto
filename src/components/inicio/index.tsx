import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./styles.css";
import { Outlet, useNavigate } from "react-router-dom";
import loguinho from "../../assets/loguinho.png";
import Principal from "../principal";
import { AdditionToDeliveries } from "../addition-to-deliveries/ui";
import { Timeline } from "../timeline/timeline/ui";

function Inicio() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar expand="lg" className="custom-navbar">
        <Container>
          <Navbar.Brand onClick={() => navigate("/")}>
            <img src={loguinho} alt="" className="loguinho" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link
                onClick={() => navigate("destaques")}
                className="botoes"
              >
                Squad Auto
              </Nav.Link>
              <Nav.Link onClick={() => navigate("entregas")} className="botoes">
                Entregas Técnicas
              </Nav.Link>
              <Nav.Link onClick={() => navigate("skills")} className="botoes">
                Evolução 2025
              </Nav.Link>
              <Nav.Link onClick={() => navigate("skills")} className="botoes">
                Palestras/Apresentações
              </Nav.Link>{" "}
              {/*itau/fora */}
              <Nav.Link onClick={() => navigate("skills")} className="botoes">
                Mentorias
              </Nav.Link>{" "}
              {/* front/pdi/angular */}
              <Nav.Link onClick={() => navigate("timeline")} className="botoes">
                Linha do Tempo
              </Nav.Link>{" "}
              <Nav.Link onClick={() => navigate("alem-das-entregas")} className="botoes">
                Além das entregas
              </Nav.Link>{" "}
              {/* academica/profissional/itau */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Principal />
      <Outlet />
    </>
  );
}

export default Inicio;
