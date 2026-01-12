// Location.jsx
// Delivery location section

import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Location() {
  return (
    <div className="flex items-center gap-1 cursor-pointer">
      <LocationOnIcon fontSize="small" />
      <div className="text-xs leading-tight">
        <p className="text-gray-300">Deliver to</p>
        <p className="font-bold">India</p>
      </div>
    </div>
  );
}
