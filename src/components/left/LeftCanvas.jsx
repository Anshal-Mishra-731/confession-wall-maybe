import { ProfileBtn, LogoutBtn, Button } from "../index.js";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


function LeftCanvas() {
    const navigate = useNavigate();
    const authState = useSelector((state) => state.auth.isAuthenticated);

    const navItems = [
        {
            name: 'Home',
            slug: '/',
            active: authState
        },
        {
            name: 'Post',
            slug: '/post',
            active: authState
        },
        {
            name: 'Login',
            slug: '/login',
            active: !authState
        },{
            name: 'Signup',
            slug: '/signup', 
            active: !authState
        },
    ]
    return (
        <div className="bg-black w-1/4 min-h-screen text-white">
            <nav>
                <ul>
                    {
                        //Probably not "authstate lmao depends on more things we'll see later"
                        <ProfileBtn />
                    }
                    {navItems.map((item) => 
                        item.active? (
                            <li key={item.name}>
                                <Button
                                    onClick={() => navigate(item.slug)}
                                    className='cursor-pointer'
                                >{item.name}</Button>
                            </li>
                        ) : (null)
                    )}
                    {
                        authState ? <LogoutBtn /> : null
                    }
                </ul>
            </nav>
        </div>
    )
}
export default LeftCanvas;