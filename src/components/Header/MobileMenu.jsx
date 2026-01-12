// Import Material UI menu icon
import MenuIcon from "@mui/icons-material/Menu";

/**
 * MobileMenu component
 * Hamburger menu for mobile screens
 */
export default function MobileMenu() {
  return (
    <div className="md:hidden cursor-pointer">
      <MenuIcon fontSize="large" />
    </div>
  );
}
