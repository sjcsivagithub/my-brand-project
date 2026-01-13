// Location.jsx
// Desktop delivery location block

import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Location({ country }) {
  return (
    <div className="flex items-center gap-1 cursor-pointer min-w-[140px]">
      <LocationOnIcon fontSize="small" />
      <div className="text-xs leading-tight">
        <div className="text-gray-300">Deliver to</div>
        <div className="font-bold">{country}</div>
      </div>
    </div>
  );
}
