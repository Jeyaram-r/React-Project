import { Typography, TextField, CircularProgress } from "@mui/material";
import {
    CommonGrid2,
    CustomDiv,
} from "../../../components/StyledComponent";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SnackBar from "../../../components/SnackBar";
import { loginUser, registerUser } from "../../../redux/axios/Axios";
export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const [snackbar, setSnackbar] = useState({
        message: "",
        open: false,
    });
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (token) {
            navigate("/home");
        }

    }, []);
    // LOGIN
    const handleLogin = async () => {

        try {

            setLoading(true);

            const response = await loginUser({
                email,
                password,
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            setSnackbar({
                message: "Login Successful",
                open: true,
            });

            setTimeout(() => {
                navigate("/home");
            }, 1000);

        } catch (error) {

            setSnackbar({
                message:
                    error?.response?.data?.message ||
                    "Login Failed",
                open: true,
            });

        } finally {

            setLoading(false);

        }
    };
    const [signup, setSignup] = useState(false);
    // SIGNUP
    const handleSignup = async () => {
        setSignup(true)
        try {

            setLoading(true);

            const response = await registerUser({
                email,
                password,
            });

            setSnackbar({
                message:
                    response.data.message ||
                    "Registration Successful",
                open: true,
            });

            setEmail("");
            setPassword("");

        } catch (error) {

            setSnackbar({
                message:
                    error?.response?.data?.message ||
                    "Registration Failed",
                open: true,
            });

        } finally {

            setLoading(false);
            setSignup(false);

        }
    };

    // SNACKBAR CLOSE
    const handleCloseSnackbar = () => {

        setSnackbar((prev) => ({
            ...prev,
            open: false,
        }));

    };

    return (
        <CustomDiv className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-white to-blue-50 flex justify-center items-center px-4">

            <CommonGrid2
                className="
            w-full max-w-5xl
            bg-white/90 backdrop-blur-sm
            rounded-3xl shadow-2xl
            overflow-hidden
            grid grid-cols-1 md:grid-cols-2
        "
            >

                {/* LEFT SIDE */}
                <CommonGrid2
                    className="
                hidden md:flex
                flex-col justify-center
                bg-gradient-to-br from-blue-600 to-indigo-700
                text-white
                p-12
                relative
            "
                >

                    <Typography
                        variant="h3"
                        fontWeight="bold"
                        className="leading-tight"
                    >
                        Welcome Back 👋
                    </Typography>

                    <Typography className="mt-5 text-blue-100 text-lg leading-7">
                        Login System Based on the JWT using the Node.js and Mongo db
                    </Typography>

                    <CommonGrid2 className="mt-10 flex flex-col gap-5">

                        <CommonGrid2 className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                            <Typography fontWeight="bold">
                                Secure Authentication
                            </Typography>

                            <Typography className="text-sm text-blue-100 mt-1">
                                JWT based login and signup system
                            </Typography>
                        </CommonGrid2>

                        <CommonGrid2 className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                            <Typography fontWeight="bold">
                                Fast & Responsive
                            </Typography>

                            <Typography className="text-sm text-blue-100 mt-1">
                                Optimized React + Vite experience
                            </Typography>
                        </CommonGrid2>

                    </CommonGrid2>

                </CommonGrid2>

                {/* RIGHT SIDE */}
                <CommonGrid2 className="flex flex-col justify-center p-8 md:p-12">

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        className="text-gray-800"
                    >
                        {signup ? "Create Account" : "Login Account"}
                    </Typography>

                    <Typography className="mt-2 text-gray-500">
                        {signup
                            ? "Create your account to continue"
                            : "Login to continue your dashboard"}
                    </Typography>

                    <CommonGrid2 className="flex flex-col gap-5 mt-8">

                        {/* EMAIL */}
                        <CommonGrid2>

                            <Typography className="mb-2 font-medium text-gray-700">
                                Email Address
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                type="email"
                                placeholder="Enter your email"
                                size="medium"
                                value={email}
                                disabled={loading}
                                onChange={(e) => setEmail(e.target.value)}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "12px",
                                        backgroundColor: "#f9fafb",
                                    },
                                }}
                            />

                        </CommonGrid2>

                        {/* PASSWORD */}
                        <CommonGrid2>

                            <Typography className="mb-2 font-medium text-gray-700">
                                Password
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                type="password"
                                placeholder="Enter your password"
                                size="medium"
                                value={password}
                                disabled={loading}
                                onChange={(e) => setPassword(e.target.value)}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "12px",
                                        backgroundColor: "#f9fafb",
                                    },
                                }}
                            />

                        </CommonGrid2>

                        {/* BUTTON */}
                        <button
                            onClick={
                                signup
                                    ? handleSignup
                                    : handleLogin
                            }
                            disabled={loading}
                            className={`
                        h-12 w-full rounded-xl
                        text-white font-semibold text-base
                        transition-all duration-300
                        shadow-md mt-2
                        flex justify-center items-center
                        cursor-pointer
                        ${loading
                                    ? "bg-blue-300 cursor-not-allowed"
                                    : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.01]"
                                }
                    `}
                        >
                            {loading
                                ? "Please wait..."
                                : signup
                                    ? "Create Account"
                                    : "Login"}
                        </button>

                        {/* TOGGLE */}
                        <CommonGrid2 className="flex justify-center items-center mt-3">

                            <Typography className="text-gray-500 text-sm">
                                {signup
                                    ? "Already have an account?"
                                    : "Don't have an account?"}
                            </Typography>

                            <button
                                onClick={() => setSignup(!signup)}
                                className="
                            cursor-pointer
                            ml-2 text-blue-600
                            font-semibold text-sm
                            hover:text-blue-700
                            transition
                        "
                            >
                                {signup ? "Login" : "Signup"}
                            </button>

                        </CommonGrid2>

                    </CommonGrid2>

                </CommonGrid2>

            </CommonGrid2>

            <SnackBar
                handleClose={handleCloseSnackbar}
                snackbarstate={snackbar}
            />

        </CustomDiv>
    );
}