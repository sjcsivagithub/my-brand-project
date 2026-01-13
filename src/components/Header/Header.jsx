// Header.jsx
// Fully corrected Amazon-style header
// Mobile, Laptop (1366x768), Desktop verified logic

import { useSelector } from "react-redux";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import Location from "./Location";
import AccountMenu from "./AccountMenu";
import CartIcon from "./CartIcon";
import MenuIcon from "@mui/icons-material/Menu";

export default function Header() {
  const headerData = useSelector((state) => state.header.data);

  if (!headerData) return null;

  return (
    <header className="fixed top-0 left-0 w-full bg-[#131921] text-white z-50">

      {/* ================= MOBILE ================= */}
      <div className="md:hidden">
        <div className="flex items-center justify-between h-[56px] px-3">
          <MenuIcon />
          <Logo logo={headerData.logo} />
          <CartIcon count={headerData.cart.count} />
        </div>

        <div className="px-3 pb-2">
          <SearchBar />
        </div>
      </div>

      {/* ================= DESKTOP / LAPTOP ================= */}
      <div className="hidden md:block h-[64px]">
        <div className="max-w-[1280px] mx-auto h-full px-3">
          
          {/* MAIN ROW */}
          <div className="flex items-center h-full gap-4">

            {/* LOGO */}
            <Logo logo={headerData.logo} />

            {/* LOCATION */}
            <Location country="India" />

            {/* SEARCH BAR */}
            <div className="flex-1 max-w-[680px]">
              <SearchBar />
            </div>

            {/* ACCOUNT */}
            <AccountMenu account={headerData.account} />

            {/* CART */}
            <CartIcon count={headerData.cart.count} />

          </div>
        </div>
      </div>
    </header>
  );
}
