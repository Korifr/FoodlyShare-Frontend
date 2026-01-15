import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HomePage } from './pages/HomePage/HomePage';
import { RecipePage } from './pages/Recipe/RecipePage';
import { CreateRecipePage } from './pages/Recipe/CreateRecipePage';
import { UserPage }from './pages/UserProfile/UserPage';
import { Dashboard } from './pages/Dashboard/DashBoard';
import { CategoryList } from './components/Dashboard/Content/CategoryList';
import { UserList } from './components/Dashboard/Content/UserList';
import { CountryList } from './components/Dashboard/Content/CountryList';
import { TagList } from './components/Dashboard/Content/TagList';
import { IngredientList } from './components/Dashboard/Content/IngredientList';
import { MeasuringUnitList } from './components/Dashboard/Content/MeasuringUnitList';
import { ProtectedRoute } from './components/Auth/ProtectedRoute';
import { AllRecipes } from './pages/Recipe/AllRecipes';
import { AuthPage } from './pages/Auth/AuthPage';
import { ResetPassword } from './pages/Auth/ResetPassword';
import { ActivateAccount } from './pages/Auth/ActivateAccount';
import { RecipeList } from './components/Dashboard/Content/RecipeList';



// const ALLOWED_DASHBOARD_ROLES = ['ROLE_ADMIN', 'ROLE_MODERATOR'];


const router = createBrowserRouter([
  {
    path: '/login',
    element: <AuthPage />,
  },
  {
    path: '/register',
    element: <AuthPage />,
  },
  {
    path: '/reset-password',
    element: <ResetPassword />,
  },
  {
    path: '/activate',
    element: <ActivateAccount />,
  },
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: "/recipes",
    element: <AllRecipes />
  },

  {
    path: '/recipe/:id',
    element: <RecipePage />
  },
  {
    path: '/recipe/name',
    element: <RecipePage />
  },
  
  {
    path: '/recipe/create',
    element: <CreateRecipePage />
  },

  {
    path: '/user/:id',
    element: <UserPage />
  },
  {
    path: '/me',
    element: (
      <ProtectedRoute>
        <UserPage />
      </ProtectedRoute>
    )
  },
  {
    path: '/dashboard',
    element: 
    <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
    <Dashboard /></ProtectedRoute> // TODO : a régler le problème de redirection du login
    ,
    children: [
      {
        index: true,
        element: <UserList />, // Page par défaut quand on accède à /dashboard
      },
      {
        path: 'users',
        element: <UserList />,
      },
      {
        path: 'recipes',
        element: <RecipeList />,
      },
      {
        path: 'category',
        element: <CategoryList />,
      },
      {
        path: 'country',
        element: <CountryList />,
      },
      {
        path: 'ingredient',
        element: <IngredientList />,
      },
      {
        path: 'measuring-unit',
        element: <MeasuringUnitList />,
      },
      {
        path: 'tag',
        element: <TagList />,
      },
    ]
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}