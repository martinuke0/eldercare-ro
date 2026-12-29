import Link from 'next/link'

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">ElderCare RO</h1>
      <p className="text-lg mb-6">
        Verified caregivers for your parents in Romania. Remote reports for families abroad.
      </p>
      <div className="space-x-4">
        <Link href="/caregivers" className="bg-blue-600 text-white px-6 py-3 rounded-lg inline-block">
          Find Caregivers
        </Link>
        <Link href="/request" className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg inline-block">
          Request Care
        </Link>
      </div>
    </main>
  )
}
