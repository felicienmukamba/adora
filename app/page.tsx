import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, BookOpen, Users, Award, MapPin, Phone, Mail, ArrowRight } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl text-gray-900">Collège Adora</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost">Connexion</Button>
              </Link>
              <Link href="/students/login">
                <Button>Espace Élève</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Excellence Éducative au cœur de <span className="text-blue-600">Bukavu</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Collège Adora forme les leaders de demain avec un enseignement de qualité, 
                des valeurs solides et une vision pour l'avenir de la RDC.
              </p>
              <div className="flex gap-4">
                <Link href="/login">
                  <Button size="lg" className="gap-2">
                    Accéder au Portail
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/students/login">
                  <Button size="lg" variant="outline">
                    Espace Élève
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold">25+</div>
                    <div className="text-sm opacity-90">Années d'expérience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold">500+</div>
                    <div className="text-sm opacity-90">Élèves inscrits</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold">98%</div>
                    <div className="text-sm opacity-90">Taux de réussite</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold">50+</div>
                    <div className="text-sm opacity-90">Enseignants qualifiés</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Pourquoi choisir Collège Adora ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Enseignement de Qualité</h3>
              <p className="text-gray-600">
                Programme académique rigoureux conforme aux standards nationaux et internationaux
              </p>
            </div>
            <div className="text-center p-6 rounded-xl bg-indigo-50 hover:bg-indigo-100 transition-colors">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Équipe Pédagogique</h3>
              <p className="text-gray-600">
                Enseignants qualifiés et expérimentés dédiés à la réussite de chaque élève
              </p>
            </div>
            <div className="text-center p-6 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Valeurs et Discipline</h3>
              <p className="text-gray-600">
                Environnement structuré favorisant l'excellence et le respect mutuel
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Situé au cœur de Bukavu
              </h2>
              <p className="text-lg opacity-90 mb-8">
                Notre établissement est idéalement situé pour offrir un environnement 
                d'apprentissage sûr et accessible à tous les familles de la région.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5" />
                  <span>Avenue de la Paix, Bukavu, RDC</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5" />
                  <span>+243 900 000 000</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5" />
                  <span>contact@college-adora.com</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-4">Horaires d'ouverture</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span>7h00 - 17h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span>8h00 - 12h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span>Fermé</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Prêt à rejoindre notre communauté éducative ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Inscrivez votre enfant dès aujourd'hui et offrez-lui les meilleures chances de réussite.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="gap-2">
                Créer un compte
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/students/login">
              <Button size="lg" variant="outline">
                Portail Élève
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-6 w-6" />
                <span className="font-bold text-lg">Collège Adora</span>
              </div>
              <p className="text-gray-400">
                Former les leaders de demain avec excellence et intégrité.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liens Rapides</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/login" className="hover:text-white">Connexion</Link></li>
                <li><Link href="/students/login" className="hover:text-white">Espace Élève</Link></li>
                <li><Link href="/dashboard" className="hover:text-white">Administration</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Avenue de la Paix, Bukavu
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  +243 900 000 000
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  contact@college-adora.com
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 Collège Adora. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
