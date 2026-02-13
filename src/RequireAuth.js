import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import UserContext from "./context/UserContext";

function RequireAuth({ children }) {
    const { user, loading } = useContext(UserContext);
    const location = useLocation();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
}

export default RequireAuth;
