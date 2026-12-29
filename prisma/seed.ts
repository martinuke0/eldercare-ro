import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.caregiver.createMany({
    data: [
      { name: 'Maria Popescu', city: 'Cluj-Napoca', ratePerHour: 95, skills: 'Personal hygiene, Medication, Companionship', verified: true, phone: '0740123456' },
      { name: 'Ion Ionescu', city: 'București', ratePerHour: 110, skills: 'Mobility assistance, Meal prep, Light cleaning', verified: true },
      { name: 'Elena Dumitru', city: 'Timișoara', ratePerHour: 85, skills: 'Companionship, Shopping, Basic care', verified: false },
    ],
  })
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => { console.error(e); prisma.$disconnect(); process.exit(1) })
