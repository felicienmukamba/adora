import { Metadata } from "next";
import LoginForm from "@/components/auth/login-form";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { GraduationCap } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Connexion | Collège Adora",
  description: "Portail de connexion au système de gestion scolaire du Collège Adora",
};

export default async function LoginPage() {
  const session = await getServerSession(authOptions);

  // Redirection si l'utilisateur est déjà connecté
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="bg-blue-700 p-3 rounded-full mb-4 shadow-lg">
          <GraduationCap className="h-12 w-12 text-white" />
        </div>
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Collège Adora
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Système de gestion et d'archivage des pièces scolaires
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          <LoginForm />
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-500">Vous êtes un élève ?</span>{' '}
            <Link href="/students/login" className="font-medium text-blue-600 hover:text-blue-500">
              Accédez au Portail Élève
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
