import { render, screen, fireEvent } from "@testing-library/react";
import Button from "@/components/Button"; // Adjust path if necessary

describe("Button", () => {
  it("renders a primary button with correct text", () => {
    render(<Button variant="primary">Click Me</Button>);
    const button = screen.getByRole("button", { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("bg-accent"); // Primary variant uses accent color
  });

  it("renders a secondary button", () => {
    render(<Button variant="secondary">Learn More</Button>);
    const button = screen.getByRole("button", { name: /learn more/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("bg-secondary");
  });

  it("renders a ghost button", () => {
    render(<Button variant="ghost">View Details</Button>);
    const button = screen.getByRole("button", { name: /view details/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("text-primary"); // Ghost variant uses primary text color
  });

  it("calls onClick handler when clicked", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Submit</Button>);
    const button = screen.getByRole("button", { name: /submit/i });
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("disables the button when isLoading is true", () => {
    render(<Button isLoading>Loading...</Button>);
    const button = screen.getByRole("button"); // no accessible name since children aren't rendered
    expect(button).toBeDisabled();
    expect(button).toHaveClass("opacity-50 cursor-not-allowed");
    // Ensure the spinner is present
    expect(button.querySelector("svg")).toBeInTheDocument();
  });

  it("renders with custom class names", () => {
    render(<Button className="w-full">Full Width</Button>);
    const button = screen.getByRole("button", { name: /full width/i });
    expect(button).toHaveClass("w-full");
  });
});
