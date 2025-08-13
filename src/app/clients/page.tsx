import { prisma } from "../lib/prisma";
import { getCurrentUser } from "../lib/auth";
import {
  createClient,
  updateClientAction,
  deleteClientAction,
} from "./actions";
import { SubmitButton } from "./submit-button";
import { redirect } from "next/navigation";

export default async function ClientsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/signin");
  }

  const clients = await prisma.client.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="space-y-8 p-8">
      <h1 className="text-2xl font-bold">Gestion des Clients</h1>

      <section>
        <h2 className="text-xl font-semibold">Ajouter un client</h2>
        <form action={createClient} className="grid gap-3 sm:grid-cols-3">
          <input
            name="name"
            placeholder="Nom"
            className="border p-2 rounded"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
            required
          />
          <input
            name="phone"
            placeholder="Téléphone"
            className="border p-2 rounded"
          />
          <div className="sm:col-span-3">
            <SubmitButton>Ajouter</SubmitButton>
          </div>
        </form>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Liste des clients</h2>
        {clients.length === 0 ? (
          <p className="text-gray-500">
            Aucun client trouvé. Ajoutez votre premier client ci-dessus.
          </p>
        ) : (
          <ul className="divide-y border rounded">
            {clients.map((client) => (
              <li key={client.id} className="p-3 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span>
                    {client.name} – {client.email}
                    {client.phone ? ` · ${client.phone}` : ""}
                  </span>
                  <form action={deleteClientAction}>
                    <input type="hidden" name="id" value={client.id} />
                    <SubmitButton>Supprimer</SubmitButton>
                  </form>
                </div>
                <form
                  action={updateClientAction}
                  className="grid gap-2 sm:grid-cols-3"
                >
                  <input type="hidden" name="id" value={client.id} />
                  <input
                    name="name"
                    defaultValue={client.name}
                    className="border p-2 rounded"
                    required
                  />
                  <input
                    name="email"
                    type="email"
                    defaultValue={client.email}
                    className="border p-2 rounded"
                    required
                  />
                  <input
                    name="phone"
                    defaultValue={client.phone || ""}
                    className="border p-2 rounded"
                  />
                  <div className="sm:col-span-3">
                    <SubmitButton>Mettre à jour</SubmitButton>
                  </div>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
