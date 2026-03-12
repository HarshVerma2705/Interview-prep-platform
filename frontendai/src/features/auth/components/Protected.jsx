import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";

const Protected = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <main><div className="form-container">Loading...</div></main>
    }
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
}

export default Protected;
