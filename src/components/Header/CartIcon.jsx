import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function CartIcon() {
  return (
    <div className="relative flex items-center cursor-pointer">
      <ShoppingCartIcon />
      <span className="absolute -top-1 left-3 bg-orange-400 text-black text-xs px-1 rounded-full">
        2
      </span>
      <span className="ml-1 font-bold hidden sm:block">Cart</span>
    </div>
  );
}
