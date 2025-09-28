import { render, screen, fireEvent } from "@testing-library/react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";

// Mock next/navigation
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

describe("Navbar", () => {
  const mockUsePathname = usePathname as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the logo and all navigation links", () => {
    mockUsePathname.mockReturnValue("/");
    render(<Navbar />);

    // Logo
    expect(screen.getByAltText("RG Events Logo")).toBeInTheDocument();
    expect(screen.getByLabelText("RG Events Homepage")).toBeInTheDocument();

    // Nav links
    expect(screen.getByRole("link", { name: /about/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /services/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /contact/i })).toBeInTheDocument();

    // Home link → multiple (desktop + mobile), assert count >= 1
    const homeLinks = screen.getAllByRole("link", { name: /home/i });
    expect(homeLinks.length).toBeGreaterThanOrEqual(1);
  });

  it("highlights the active link", () => {
    mockUsePathname.mockReturnValue("/about");
    render(<Navbar />);

    // About should be active
    const aboutLink = screen.getByRole("link", { name: /about/i });
    expect(aboutLink).toHaveClass("text-yellow-400");
    expect(aboutLink).toHaveAttribute("aria-current", "page");

    // One of the Home links should NOT be active
    const homeLinks = screen.getAllByRole("link", { name: /home/i });
    expect(
      homeLinks.some((link) => !link.classList.contains("text-yellow-400"))
    ).toBe(true);
  });

  it("toggles the mobile menu when hamburger button is clicked", () => {
    mockUsePathname.mockReturnValue("/");
    render(<Navbar />);

    const menuButton = screen.getByLabelText("Toggle navigation menu");

    // Initially closed
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    // Open menu
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    // Now we should see mobile Home link too
    const homeLinks = screen.getAllByRole("link", { name: /home/i });
    expect(homeLinks.length).toBeGreaterThan(1);

    // Close menu
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
