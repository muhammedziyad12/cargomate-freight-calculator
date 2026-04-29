export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold w-9 h-9 flex items-center justify-center rounded-xl shadow-md">
        CM
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-semibold text-gray-900 text-lg">
          CargoMate
        </span>
        <span className="text-xs text-gray-500">
          Smart Freight Calculator
        </span>
      </div>
    </div>
  );
}