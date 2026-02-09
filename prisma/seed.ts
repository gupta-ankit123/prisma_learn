import { PrismaClient } from '../generated/prisma/client'
const prisma = new PrismaClient()

async function seed() {
    await prisma.user.createMany({
        data: [
            { name: "Ankit", email: "ankitgupta@gmail.com" },
            { name: "Bob", email: "bob@gmail.com" }
        ]
    })
}

seed().then(() => prisma.$disconnect())
