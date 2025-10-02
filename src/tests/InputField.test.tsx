import { render, screen } from "@testing-library/react";
import { InputField } from "../components/components";
import userEvent from "@testing-library/user-event";

test("renders InputField with label", () => {
  render(<InputField label="Name" placeholder="Enter name" />);
  expect(screen.getByLabelText("Name")).toBeInTheDocument();
});

test("shows error message when invalid", () => {
  render(<InputField label="Email" invalid errorMessage="Invalid email" />);
  expect(screen.getByText("Invalid email")).toBeInTheDocument();
});
