const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function createAdminUser() {
  try {
    // Vérifier si un utilisateur admin existe déjà
    const existingAdmin = await prisma.user.findUnique({
      where: { email: "admin@test.com" },
    });

    if (existingAdmin) {
      console.log("❌ L'utilisateur admin existe déjà");
      return;
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash("admin123", 12);

    // Créer l'utilisateur admin
    const admin = await prisma.user.create({
      data: {
        name: "Administrateur",
        email: "admin@test.com",
        password: hashedPassword,
      },
    });

    console.log("✅ Utilisateur admin créé avec succès !");
    console.log(`📧 Email: admin@test.com`);
    console.log(`🔑 Mot de passe: admin123`);
    console.log(`🆔 ID: ${admin.id}`);
  } catch (error) {
    console.error(
      "❌ Erreur lors de la création de l'utilisateur admin:",
      error
    );
  } finally {
    await prisma.$disconnect();
  }
}

createAdminUser();
