import serviceAuth from "../interaction/auth";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../store/authSlice"; 
import Button from "./Button";
import Input from "./Input";
import { useForm } from "react-hook-form";

function SignUp() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const signUp = async (data) => {
        try {
            const response = await serviceAuth.createAccount(data);
            if (response) {
                const UserData = await serviceAuth.getCurrentUser()
                if (UserData) {
                    dispatch(login(UserData.data));
                    navigate("/");
                }
            }
        } catch (error) {
            console.error("Sign Up failed:", error.message);
        }
    }

    reurn (
        <div className="flex items-center justify-center">
            <div className="mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10">
                <h2 className="text-center text-2xl font-bold leading-tight">Create a new account</h2>
            </div>
            <form onSubmit={handleSubmit(signUp)} className="mt-8">
                <div className="space-y-5">
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        {...register("email", {
                            required: true,
                            validate: {
                                matchPattern: (value) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value) || "Invalid email address"
                            }
                        })}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Create a password"
                        {...register("password", { required: true })}
                    />
                    <Input
                        label="Username"
                        type="text"
                        placeholder="Choose a username"
                        {...register("username", { required: true })}
                    />
                    <Button type="submit" className="w-full">
                        Sign Up
                    </Button>
                </div>
            </form>
        </div>
    )
}
export default SignUp;