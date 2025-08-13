"use server";
import { prisma } from "./lib/prisma";
import { setUserSession, clearUserSession } from "./lib/auth";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";

export async function signup(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "").trim();

  if (!name || !email || !password) {
    throw new Error("Tous les champs sont requis");
  }

  if (password.length < 6) {
    throw new Error("Le mot de passe doit contenir au moins 6 caractères");
  }

  // Vérifier si l'email existe déjà
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error("Cet email est déjà utilisé");
  }

  // Hasher le mot de passe
  const hashedPassword = await bcrypt.hash(password, 12);

  // Créer l'utilisateur
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  // Créer la session
  await setUserSession(user.id);
}

export async function signin(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "").trim();

  if (!email || !password) {
    throw new Error("Email et mot de passe requis");
  }

  // Trouver l'utilisateur
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error("Email ou mot de passe incorrect");
  }

  // Vérifier le mot de passe
  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    throw new Error("Email ou mot de passe incorrect");
  }

  // Créer la session
  await setUserSession(user.id);
}

export async function signout() {
  await clearUserSession();
  redirect("/");
}
