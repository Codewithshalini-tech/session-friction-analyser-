export default function Sessions() {
  return (
    <section id="sessions" className="p-10 bg-white">

      <h2 className="text-3xl font-bold text-slate-800">
        User Sessions
      </h2>

      <p className="mt-2 text-slate-600">
        Analyze user sessions and identify friction points.
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border">
        <table className="min-w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 font-semibold">Session ID</th>
              <th className="p-4 font-semibold">User</th>
              <th className="p-4 font-semibold">Duration</th>
              <th className="p-4 font-semibold">Friction</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="p-4">S-1023</td>
              <td className="p-4">User A</td>
              <td className="p-4">4m 32s</td>
              <td className="p-4 text-green-600 font-semibold">Low</td>
            </tr>

            <tr className="border-t">
              <td className="p-4">S-1024</td>
              <td className="p-4">User B</td>
              <td className="p-4">2m 10s</td>
              <td className="p-4 text-yellow-600 font-semibold">Medium</td>
            </tr>

            <tr className="border-t">
              <td className="p-4">S-1025</td>
              <td className="p-4">User C</td>
              <td className="p-4">1m 05s</td>
              <td className="p-4 text-red-600 font-semibold">High</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
