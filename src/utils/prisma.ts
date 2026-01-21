// import { PrismaClient } from '@prisma/client'

// const prismaClientSingleton = () => {
//   // في إصدار 7، الـ Client هيقرأ الإعدادات لوحده من prisma.config.ts
//   return new PrismaClient()
// }

// type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>

// const globalForPrisma = globalThis as unknown as {
//   prisma: PrismaClientSingleton | undefined
// }

// const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

// export default prisma

// if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma