// AccountMenu.jsx
// Account & Orders blocks aligned correctly

export default function AccountMenu({ account }) {
  return (
    <div className="flex items-center gap-6 min-w-[260px]">

      {/* ACCOUNT */}
      <div className="cursor-pointer text-xs leading-tight">
        <div className="text-gray-300">{account.greeting}</div>
        <div className="font-bold text-sm">
          {account.accountText}
        </div>
      </div>

      {/* ORDERS */}
      <div className="cursor-pointer text-xs leading-tight">
        <div className="text-gray-300">Returns</div>
        <div className="font-bold text-sm">
          {account.ordersText}
        </div>
      </div>

    </div>
  );
}
