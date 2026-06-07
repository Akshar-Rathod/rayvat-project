import { useNavigate } from "react-router-dom";
import isAuthenticated from "../utils/auth";

const ProtectedRoute = ({ children }) => {
    const navigate = useNavigate();
    if (!isAuthenticated()) {
        navigate("/");
    }
    return children;
}

export default ProtectedRoute;