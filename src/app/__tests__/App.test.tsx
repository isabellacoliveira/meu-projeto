import { render, screen } from '@testing-library/react';
import App from '../../App';
import "@testing-library/jest-dom";

test("renderiza o logo do Itaú", () => {
  render(<App />);
  const logo = screen.getByAltText("Logo do Itaú");
  expect(logo).toBeInTheDocument();
});

test("renderiza o texto de boas-vindas", () => {
  render(<App />);
  expect(
    screen.getByText(/Seja bem-vindo\(a\)! Aqui você encontra minhas entregas/i)
  ).toBeInTheDocument();
});

test("renderiza o rodapé", () => {
  render(<App />);
  expect(screen.getByText(/Desenvolvido por Isabella/i)).toBeInTheDocument();
});