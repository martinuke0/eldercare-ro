import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function CaregiversPage() {
  const caregivers = await prisma.caregiver.findMany({
    orderBy: { verified: 'desc' },
  })

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Available Caregivers</h1>
      <div className="grid gap-4">
        {caregivers.map((c) => (
          <div key={c.id} className="border rounded-lg p-4 bg-white">
            <div className="flex justify-between">
              <h2 className="text-xl font-semibold">{c.name}</h2>
              {c.verified && <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Verified</span>}
            </div>
            <p className="text-gray-600">{c.city} · {c.ratePerHour} RON/hour</p>
            <p className="mt-2">{c.skills}</p>
          </div>
        ))}
        {caregivers.length === 0 && <p>No caregivers yet. Seed some data.</p>}
      </div>
    </main>
  )
}
