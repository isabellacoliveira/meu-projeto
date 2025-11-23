import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import styles from "./styles.module.css"; 
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { HeaderButtonsContent } from "../interface/header-buttons.interface";
import { ContentService } from "../../../../shared/services/content-service/ContentService";
import { ContentKey } from "../../../../entities/ContentKey";
import MainBanner from "../../../../pages/main-banner/ui";

const contentService = new ContentService();

function HeaderButtonsList() {
  const [content, setContent] = useState<HeaderButtonsContent | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const data = contentService.getContent<HeaderButtonsContent>(
      ContentKey.OTHER_CONTENTS
    );
    if (data) {
      setContent(data);
    }
  }, []);

  return (
    <>
      <Navbar expand="lg" className="custom-navbar">
        <Container>
          <Navbar.Brand
            onClick={() =>
              navigate(content?.firstButton?.routeToNavigate ?? "/")
            }
          >
            <img
              src={content?.firstButton?.image}
              alt={content?.firstButton?.alt}
              className={styles.loguinho}
            />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              {content?.buttons.map((button, index) => (
                <Nav.Link
                  onClick={() => navigate(button.routeToNavigate)}
                  className={styles.botoes}
                  key={index}
                >
                  {button.title}
                </Nav.Link>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <MainBanner />
      <Outlet />
    </>
  );
}

export default HeaderButtonsList;
