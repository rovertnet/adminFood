import VisitorsChart from "../components/VisitorsChart";

const stats = [
  {
    title: "Plats disponibles",
    value: "120", // nombre total de plats dans le menu
    change: "+8%",
    color: "text-green-400",
  },
  {
    title: "Commandes du jour",
    value: "75", // commandes enregistrées aujourd'hui
    change: "+15%",
    color: "text-green-400",
  },
  {
    title: "Clients servis",
    value: "60", // nombre de clients uniques
    change: "+10%",
    color: "text-green-400",
  },
  {
    title: "Chiffre d'affaires",
    value: "450 €", // CA du jour ou période choisie
    change: "+12%",
    color: "text-green-400",
  },
];

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Stat cards */}
      {stats.map((s, i) => (
        <div key={i} className="bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="text-sm text-gray-300">{s.title}</h3>
          <p className="text-2xl font-bold text-white">{s.value}</p>
          <span className={s.color}>{s.change}</span>
        </div>
      ))}

      {/* Chart */}
      <div className="md:col-span-2 bg-gray-800 p-4 rounded-lg shadow">
        <VisitorsChart />
      </div>
    </div>
  );
}
