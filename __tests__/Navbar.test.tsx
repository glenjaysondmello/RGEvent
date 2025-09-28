import { render, screen, fireEvent } from "@testing-library/react";
import { useRouter, usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";

// Mock Next.js hooks
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

describe("Navbar", () => {
  const mockUseRouter = useRouter as jest.Mock;
  const mockUsePathname = usePathname as jest.Mock;

  beforeEach(() => {
    mockUseRouter.mockReturnValue({
      push: jest.fn(),
    });
  });

  it("renders the logo and navigation links", () => {
    mockUsePathname.mockReturnValue("/"); // Mock current path
    render(<Navbar />);

    expect(screen.getByAltText("RG Events Logo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /about/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /services/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /contact/i })).toBeInTheDocument();
  });

  it("highlights the current active link", () => {
    mockUsePathname.mockReturnValue("/about");
    render(<Navbar />);

    const homeLink = screen.getByRole("link", { name: /home/i });
    const aboutLink = screen.getByRole("link", { name: /about/i });

    expect(homeLink).not.toHaveClass("text-primary");
    expect(aboutLink).toHaveClass("text-primary");
  });

  it("toggles mobile menu on hamburger icon click", () => {
    mockUsePathname.mockReturnValue("/");
    render(<Navbar />);

    // Mobile menu should be hidden by default on desktop view or not fully rendered
    // We can simulate a smaller screen or just check for the button
    const menuButton = screen.getByLabelText("Toggle navigation menu");
    fireEvent.click(menuButton);

    // After click, the mobile menu links should appear (assuming it's a mobile view)
    // For this test, we verify the button icon changes or state
    expect(menuButton).toHaveAttribute("aria-expanded", "true"); // Simulate expanded state
  });
});
