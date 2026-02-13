import { useContext, useEffect } from "react";
import UserContext from "./context/UserContext";
import { useNavigate } from "react-router-dom";

function Logout() {
    const { logout } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        logout();
        navigate("/login");
    }, [logout, navigate]);

    return <div>Logging out...</div>;
}

export default Logout;
