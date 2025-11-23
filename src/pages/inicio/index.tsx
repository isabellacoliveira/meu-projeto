import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./styles.css";
import { Outlet, useNavigate } from "react-router-dom";
import loguinho from "../../assets/loguinho.png";
import MainBanner from "../main-banner/ui";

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
                onClick={() => navigate("entregas-2025")}
                className="botoes"
              >
                Entregas 2025
              </Nav.Link>
              <Nav.Link onClick={() => navigate("skills")} className="botoes">
                Destaques 2025
              </Nav.Link>
              <Nav.Link onClick={() => navigate("skills")} className="botoes">
                Palestras/Apresentações
              </Nav.Link>{" "}
              <Nav.Link onClick={() => navigate("skills")} className="botoes">
                Mentorias
              </Nav.Link>{" "}
              <Nav.Link onClick={() => navigate("timeline")} className="botoes">
                Linha do Tempo
              </Nav.Link>{" "}
              <Nav.Link onClick={() => navigate("alem-das-entregas")} className="botoes">
                Além das entregas
              </Nav.Link>{" "}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <MainBanner />
      <Outlet />
    </>
  );
}

export default Inicio;
