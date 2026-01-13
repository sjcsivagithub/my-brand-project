import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function CartIcon({ count }) {
  return (
    <div className="relative flex items-center cursor-pointer min-w-[80px]">
      <ShoppingCartIcon />
      <span className="absolute -top-1 left-3 bg-orange-400 text-black text-xs px-1 rounded-full">
        {count}
      </span>
      <span className="ml-1 font-bold hidden sm:block">Cart</span>
    </div>
  );
}
