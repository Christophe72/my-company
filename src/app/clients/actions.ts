"use server";
import { prisma } from "../lib/prisma";
import { revalidatePath } from "next/cache";

export async function createClient(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim() || null;

  if (!name || !email) throw new Error("Nom et email sont requis");

  await prisma.client.create({
    data: { name, email, phone: phone || undefined },
  });
  revalidatePath("/clients");
}

export async function updateClient(id: number, formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim() || null;

  await prisma.client.update({
    where: { id },
    data: { name, email, phone: phone || undefined },
  });
  revalidatePath("/clients");
}

export async function deleteClient(id: number) {
  await prisma.client.delete({ where: { id } });
  revalidatePath("/clients");
}

export async function deleteClientAction(formData: FormData) {
  "use server";
  const id = parseInt(String(formData.get("id")));
  await deleteClient(id);
}

export async function updateClientAction(formData: FormData) {
  "use server";
  const id = parseInt(String(formData.get("id")));
  const clientFormData = new FormData();
  clientFormData.set("name", String(formData.get("name")));
  clientFormData.set("email", String(formData.get("email")));
  clientFormData.set("phone", String(formData.get("phone")));
  await updateClient(id, clientFormData);
}
