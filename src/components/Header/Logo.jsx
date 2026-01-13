// Logo.jsx
// Displays brand info from Redux data

export default function Logo({ logo }) {
  return (
    <div>
      <div className="text-xl font-bold text-orange-400">
        {logo.title}
      </div>
      <div className="text-xs text-gray-300 hidden sm:block">
        {logo.slogan}
      </div>
    </div>
  );
}
