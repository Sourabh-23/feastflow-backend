require("dotenv").config();
const prisma = require("./src/config/prisma");

async function main() {
  const user = await prisma.user.create({
    data: {
      name: "Test User",
      email: "test@feastflow.com",
      passwordHash: "not-a-real-hash",
    },
  });
  console.log("Created:", user);

  const count = await prisma.user.count();
  console.log("Total users:", count);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());