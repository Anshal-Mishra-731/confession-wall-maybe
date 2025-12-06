import serviceAuth from "../interaction/auth.js";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice.js";
import Button from "./Button.jsx";
import Input from "./Input";
import {useForm} from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const login = async (data) => {
        try {
            const response = await serviceAuth.login(data);
            if (response) {
                const UserData = await serviceAuth.getCurrentUser();
                if (UserData) {
                    dispatch(login(UserData.data));
                }
                navigate("/");
            }
        } catch (error) {
            console.error("Login failed:", error);
        }
    }

    return (
        <div className='flex items-center justify-center w-full'>
            <div className= 'mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10'>
                <p className="mt-2 text-center text-base text-black/60">
                Don&apos;t have any account?&nbsp;
                <Link
                    to="/signup"
                    className="font-medium text-primary transition-all duration-200 hover:underline"
                >
                    Sign Up
                </Link>
                </p>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
            </div>

            <form onSubmit={handleSubmit(login)} className="mt-8">
                <div className="space-y-5">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        {...register("email", { 
                            required: true,
                            validate: {
                                matchPattern: (value) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value) || "Invalid email address"
                        }})}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", { 
                            required: true
                        })}
                    />
                    <Button type="submit">Sign in</Button>
                </div>
            </form>
        </div>
    )
}