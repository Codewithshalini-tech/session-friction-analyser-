export default function Home() {
  return (
    <section className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100 px-10 py-16">
      
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-extrabold leading-tight text-slate-900">
          Product Analytics &
          <span className="block text-blue-600 mt-2">
            Visual User Insights
          </span>
        </h1>

        <p className="mt-6 text-lg text-slate-600 max-w-2xl">
          Understand how users interact with your product in real time.
          Identify friction points, optimize user journeys, and make
          data-driven decisions with confidence.
        </p>

        
        
      </div>

      {/* Feature Cards */}
      <div className="max-w-6xl mx-auto mt-20 grid grid-cols-3 gap-8">
        <Feature
          title="Session Intelligence"
          desc="Track user behavior at session level and detect friction in real time."
        />
        <Feature
          title="Friction Scoring"
          desc="Quantify user frustration using rage clicks, errors, and delays."
        />
        <Feature
          title="Visual Analytics"
          desc="Clear dashboards that convert raw events into meaningful insights."
        />
      </div>
    </section>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
      <p className="mt-3 text-slate-600">{desc}</p>
    </div>
  );
}
