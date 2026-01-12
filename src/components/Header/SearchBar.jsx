import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar() {
  return (
    <div className="flex w-full h-[40px]">
      <input
        className="flex-1 px-3 text-black rounded-l-md outline-none"
        placeholder="Search products"
      />
      <button className="bg-orange-400 px-4 rounded-r-md">
        <SearchIcon className="text-black" />
      </button>
    </div>
  );
}
