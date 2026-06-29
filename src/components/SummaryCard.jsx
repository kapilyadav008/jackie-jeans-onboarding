export default function SummaryCard({ answers }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">
        Your Fit Profile
      </h2>

      <div className="space-y-3">

        <Item label="Height" value={answers?.height} />
        <Item label="Weight" value={answers?.weight || "Skipped"} />
        <Item label="Waist" value={answers?.waist} />
        <Item label="Hip" value={answers?.hip} />
        <Item label="Waist Fit" value={answers?.waistFit} />
        <Item label="Rise" value={answers?.rise} />
        <Item label="Thigh Fit" value={answers?.thighFit} />

        <div>
          <p className="font-semibold">
            Brands
          </p>

          {answers?.brands?.length ? (
            <ul className="list-disc ml-6 mt-2">
              {answers.brands.map((brand) => (
                <li key={brand}>
                  {brand}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">
              None selected
            </p>
          )}
        </div>

        <Item
          label="Biggest Frustration"
          value={answers?.frustration}
        />

      </div>
    </div>
  );
}

function Item({ label, value }) {
  return (
    <div className="flex justify-between border-b py-2">
      <span className="font-medium">{label}</span>
      <span>{value || "-"}</span>
    </div>
  );
}