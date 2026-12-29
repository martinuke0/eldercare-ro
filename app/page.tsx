const caregivers = [
  { name: 'Maria P.', experience: '8 ani', city: 'București', rating: 4.9 },
  { name: 'Ion D.', experience: '5 ani', city: 'Cluj', rating: 4.7 },
  { name: 'Ana S.', experience: '12 ani', city: 'Timișoara', rating: 5.0 },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-green-50">
      <header className="bg-green-700 text-white p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold">ElderCare.ro</h1>
        </div>
      </header>

      <section className="py-20 text-center max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4">Îngrijire de calitate pentru seniori</h2>
        <p className="text-xl text-gray-700 mb-8">
          România îmbătrânește rapid. Doar 0,23% dintre seniori primesc îngrijiri la domiciliu finanțate. Familiile caută soluții sigure.
        </p>
        <button className="bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-semibold">
          Găsește îngrijitor
        </button>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        {caregivers.map(c => (
          <div key={c.name} className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-lg">{c.name}</h3>
            <p>{c.experience} experiență · {c.city}</p>
            <p className="mt-2">⭐ {c.rating}</p>
            <button className="mt-4 w-full bg-green-100 text-green-800 py-2 rounded">Contactează</button>
          </div>
        ))}
      </section>
    </main>
  )
}