import { useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, Calendar, Award } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: BookOpen,
      title: 'Apprentissage',
      description: 'Accès aux cours, devoirs et ressources pédagogiques',
    },
    {
      icon: Users,
      title: 'Communication',
      description: 'Échanges entre parents, élèves et professeurs',
    },
    {
      icon: Calendar,
      title: 'Organisation',
      description: 'Emplois du temps, calendrier et planning',
    },
    {
      icon: Award,
      title: 'Suivi',
      description: 'Notes, évaluations et progression scolaire',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <GraduationCap className="w-20 h-20 text-blue-600" />
          </div>
          <h1 className="text-5xl mb-4 text-gray-900">Bienvenue à École Numérique</h1>
          <p className="text-xl text-gray-600 mb-8">
            Plateforme complète de gestion scolaire pour élèves, parents, professeurs et administrateurs
          </p>
          <button
            onClick={() => navigate('/login')}
            className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg"
          >
            Se connecter
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-3xl mb-6 text-gray-900 text-center">Accès Rapide</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 border border-gray-200 rounded-lg text-center hover:bg-blue-50 transition-colors cursor-pointer">
              <p className="text-lg text-gray-900">👨‍🎓 Élèves</p>
              <p className="text-sm text-gray-600 mt-2">Accédez à vos cours et devoirs</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg text-center hover:bg-green-50 transition-colors cursor-pointer">
              <p className="text-lg text-gray-900">👨‍👩‍👧 Parents</p>
              <p className="text-sm text-gray-600 mt-2">Suivez la scolarité de vos enfants</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg text-center hover:bg-purple-50 transition-colors cursor-pointer">
              <p className="text-lg text-gray-900">👨‍🏫 Professeurs</p>
              <p className="text-sm text-gray-600 mt-2">Gérez vos classes et notes</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg text-center hover:bg-orange-50 transition-colors cursor-pointer">
              <p className="text-lg text-gray-900">👨‍💼 Admin</p>
              <p className="text-sm text-gray-600 mt-2">Administration de l'école</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center text-gray-600">
          <p className="mb-2">Comptes de démonstration :</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <code className="bg-gray-100 px-3 py-1 rounded">eleve@ecole.fr</code>
            <code className="bg-gray-100 px-3 py-1 rounded">parent@ecole.fr</code>
            <code className="bg-gray-100 px-3 py-1 rounded">prof@ecole.fr</code>
            <code className="bg-gray-100 px-3 py-1 rounded">admin@ecole.fr</code>
          </div>
          <p className="text-xs mt-2 text-gray-500">(Mot de passe : n'importe quoi)</p>
        </div>
      </div>
    </div>
  );
}
