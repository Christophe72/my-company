import { getCurrentUser } from "../lib/auth";
import { signout } from "../auth-actions";
import { SubmitButton } from "./submit-button";
import Link from "next/link";

export async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Ma Société
            </Link>
          </div>

          <nav className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-700">Bonjour, {user.name}</span>
                <Link
                  href="/clients"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Clients
                </Link>
                <form action={signout} className="inline">
                  <SubmitButton className="bg-red-600 text-white hover:bg-red-700">
                    Déconnexion
                  </SubmitButton>
                </form>
              </>
            ) : (
              <div className="space-x-2">
                <Link
                  href="/signin"
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Connexion
                </Link>
                <Link
                  href="/signup"
                  className="bg-blue-600 text-white hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Inscription
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
