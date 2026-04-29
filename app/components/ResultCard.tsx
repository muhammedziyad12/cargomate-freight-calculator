export default function ResultCard({ data }: any) {
  return (
    <div className="mt-6 bg-gray-50 p-4 rounded-xl shadow-inner">
      <h2 className="font-semibold mb-3 text-gray-800">
        Calculation Breakdown
      </h2>

      <div className="space-y-2 text-sm text-gray-700">
        <p>Weight CBM: {data.weightCBM.toFixed(2)}</p>
        <p>Actual CBM: {data.actualCBM}</p>

        <p className="font-medium">
          Chargeable CBM: {data.chargeableCBM.toFixed(2)}
        </p>

        <hr />

        <p>Freight Cost: ${data.freightCost.toFixed(2)}</p>
        <p>Documentation: ${data.documentationCharge}</p>

        <hr />

        <p className="font-bold text-lg text-gray-900">
          Total: ${data.total.toFixed(2)}
        </p>
      </div>
    </div>
  );
}