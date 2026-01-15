import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../api/hooks/useAuth';
import { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[]; // Rôles autorisés pour accéder à la route
}

export function ProtectedRoute({
  children,
  allowedRoles,
}: Readonly<ProtectedRouteProps>) {
  const { user, loading } = useAuth(); // Récupère l'utilisateur depuis le contexte
  const location = useLocation();

  if (loading) {
    //Ajouter un loader si les données de l'utilisateur sont encore en chargement
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    // Si l'utilisateur n'est pas connecté, redirige-le vers la page de login
    
    return <Navigate to="/login" state={{ from: location }} replace />;
  }




  if (allowedRoles && !user.roles.some(role => allowedRoles.includes(role))) {
    return <Navigate to="/unauthorized" replace />;
  }
  console.log("USER dans ProtectedRoute", user);

  // Si l'utilisateur est authentifié et a les bons rôles, afficher les enfants (la page protégée)
  return <>{children}</>;
}
