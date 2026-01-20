export default function RageClickChart({ value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold mb-2">Rage Clicks</h3>
      <div className="w-full bg-slate-200 h-3 rounded">
        <div
          className="bg-red-500 h-3 rounded"
          style={{ width: `${value * 20}%` }}
        />
      </div>
    </div>
  );
}
