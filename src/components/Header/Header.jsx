// Header.jsx
// Amazon-style header with correct MOBILE search behavior
// Laptop/Desktop logic unchanged

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import Location from "./Location";
import AccountMenu from "./AccountMenu";
import CartIcon from "./CartIcon";
import MenuIcon from "@mui/icons-material/Menu";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-[#131921] text-white z-50">
      
      {/* ===== DESKTOP & TABLET HEADER ===== */}
      <div className="hidden md:block h-[64px]">
        <div className="max-w-[1280px] mx-auto h-full px-3">
          <div className="flex items-center h-full gap-3">

            <Logo />

            <div className="hidden lg:flex">
              <Location />
            </div>

            <div className="flex-1 max-w-[700px]">
              <SearchBar />
            </div>

            <div className="flex items-center gap-6">
              <AccountMenu />
              <CartIcon />
            </div>

          </div>
        </div>
      </div>

      {/* ===== MOBILE HEADER ===== */}
      <div className="md:hidden">
        
        {/* MOBILE TOP ROW */}
        <div className="flex items-center justify-between px-3 h-[56px]">
          
          {/* Menu */}
          <MenuIcon />

          {/* Logo */}
          <Logo />

          {/* Cart */}
          <CartIcon />
        </div>

        {/* MOBILE SEARCH ROW (FULL WIDTH) */}
        <div className="px-3 pb-2">
          <SearchBar />
        </div>
      </div>
    </header>
  );
}
