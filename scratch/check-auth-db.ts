import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany();
  const accounts = await prisma.account.findMany();
  console.log("USERS:", JSON.stringify(users, null, 2));
  console.log("ACCOUNTS:", JSON.stringify(accounts, null, 2));
}

main().catch(console.error);
