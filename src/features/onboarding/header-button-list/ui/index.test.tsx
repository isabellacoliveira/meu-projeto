import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import HeaderButtonsList from ".";
import { ContentService } from "../../../../shared/services/content-service/ContentService";

// 🔥 mock direto da classe (e não do módulo inteiro)
const mockContent = {
  firstButton: {
    routeToNavigate: "/home",
    image: "logo.png",
    alt: "Logo Alt",
  },
  buttons: [
    { title: "Sobre", routeToNavigate: "/sobre" },
    { title: "Contato", routeToNavigate: "/contato" },
  ],
};

const MockContentService = jest.fn().mockImplementation(() => ({
  getContent: jest.fn().mockReturnValue(mockContent),
}));

// mock do MainBanner
jest.mock("../../../../pages/main-banner/ui", () => ({
  __esModule: true,
  default: () => <div data-testid="main-banner" />,
}));

// mock do react-bootstrap collapse
jest.mock("react-bootstrap", () => {
  const original = jest.requireActual("react-bootstrap");
  return {
    __esModule: true,
    ...original,
    Navbar: {
      ...original.Navbar,
      Collapse: ({ children }: { children?: React.ReactNode }) => (
        <div data-testid="mock-collapse">{children}</div>
      ),
    },
  };
});

describe("HeaderButtonsList", () => {
  it("renderiza o logo corretamente", async () => {
    render(
      <MemoryRouter>
        <HeaderButtonsList contentService={new MockContentService()} />
      </MemoryRouter>
    );

    const logo = await screen.findByAltText("Logo Alt");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "logo.png");
  });

  it("renderiza os botões corretamente", async () => {
    render(
      <MemoryRouter>
        <HeaderButtonsList contentService={new MockContentService()} />
      </MemoryRouter>
    );

    await screen.findByAltText("Logo Alt");

    expect(screen.getByText("Sobre")).toBeInTheDocument();
    expect(screen.getByText("Contato")).toBeInTheDocument();
  });

  it("navega ao clicar nos botões (sem erro)", async () => {
    render(
      <MemoryRouter>
        <HeaderButtonsList contentService={new MockContentService()} />
      </MemoryRouter>
    );

    await screen.findByAltText("Logo Alt");

    fireEvent.click(screen.getByText("Sobre"));
    // se não quebrar, passou
  });
});
