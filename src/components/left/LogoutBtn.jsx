import { useDispatch } from "react-redux";
import serviceAuth from "../../interaction/auth";
import { logout } from "../../store/authSlice";

function LogoutBtn() {
    const dispatch = useDispatch();
    const handleLogout = () => {
        serviceAuth.logout().then(() => {
            dispatch(logout());
        });
    }
    return (
        <button 
        className="logout-btn cursor-pointer"
        onClick={handleLogout}> 
        LogoutBtn </button>
    )
}
export default LogoutBtn;