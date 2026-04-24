import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { GraduationCap, LogOut, Home, BookOpen, Users, Calendar, FileText, Settings } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavigationLinks = () => {
    if (!user) return [];

    const commonLinks = [
      { to: '/dashboard', icon: Home, label: 'Tableau de bord' },
    ];

    switch (user.role) {
      case 'student':
        return [
          ...commonLinks,
          { to: '/notes', icon: FileText, label: 'Mes Notes' },
          { to: '/emploi-du-temps', icon: Calendar, label: 'Emploi du temps' },
          { to: '/devoirs', icon: BookOpen, label: 'Devoirs' },
        ];
      case 'parent':
        return [
          ...commonLinks,
          { to: '/enfants', icon: Users, label: 'Mes Enfants' },
          { to: '/suivi', icon: FileText, label: 'Suivi Scolaire' },
          { to: '/communication', icon: BookOpen, label: 'Messages' },
        ];
      case 'teacher':
        return [
          ...commonLinks,
          { to: '/classes', icon: Users, label: 'Mes Classes' },
          { to: '/notes-gestion', icon: FileText, label: 'Gestion Notes' },
          { to: '/devoirs-gestion', icon: BookOpen, label: 'Devoirs' },
        ];
      case 'admin':
        return [
          ...commonLinks,
          { to: '/utilisateurs', icon: Users, label: 'Utilisateurs' },
          { to: '/statistiques', icon: FileText, label: 'Statistiques' },
          { to: '/parametres', icon: Settings, label: 'Paramètres' },
        ];
      default:
        return commonLinks;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <GraduationCap className="w-8 h-8 text-blue-600" />
                <span className="font-semibold text-xl text-gray-900">École Numérique</span>
              </Link>
            </div>

            <div className="flex items-center gap-6">
              {isAuthenticated && (
                <>
                  <span className="text-sm text-gray-700">
                    Bonjour, <span className="font-medium">{user?.name}</span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Déconnexion
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {isAuthenticated && (
          <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)]">
            <nav className="p-4 space-y-2">
              {getNavigationLinks().map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        )}

        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
