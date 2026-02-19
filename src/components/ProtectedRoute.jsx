import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { admin, loading } = useAuth();

  if (loading) return null; // Or a loading spinner

  if (!admin || admin.role !== 'ADMIN') {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;