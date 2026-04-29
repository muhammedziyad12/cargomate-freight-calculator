import CalculatorForm from "./components/CalculatorForm";
import Logo from "./components/Logo";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex flex-col items-center p-4">

      {/* Header */}
      <div className="w-full max-w-3xl flex justify-between items-center mb-6">
        <Logo />
        <span className="text-sm text-gray-500">
          Freight Calculator
        </span>
      </div>

      {/* Card */}
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-900 text-center">
          Freight Cost Calculator
        </h1>

        <p className="text-center text-gray-500 mt-1 mb-6">
          Guangzhou → Jebel Ali
        </p>

        <CalculatorForm />
      </div>

      {/* Footer */}
      <p className="text-xs text-gray-800 mt-6">
        © 2026 CargoMate. All rights reserved.
      </p>
    </main>
  );
}
