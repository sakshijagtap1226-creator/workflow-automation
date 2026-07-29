import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/auth/login",
                {
                    username,
                    password,
                }
            );

            localStorage.setItem(
                "token",
                response.data.access_token
            );

            navigate("/dashboard");

        }

        catch (err) {

            setError("Invalid Username or Password");

        }

    };

    return (

        <div
            style={{
                width: "350px",
                margin: "100px auto",
                padding: "30px",
                borderRadius: "10px",
                boxShadow: "0 0 10px gray",
                background: "white"
            }}
        >

            <h2
                style={{
                    textAlign: "center",
                    marginBottom: "20px"
                }}
            >
                Login
            </h2>

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px"
                    }}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px"
                    }}
                    required
                />

                {error && (

                    <p
                        style={{
                            color: "red"
                        }}
                    >
                        {error}
                    </p>

                )}

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Login
                </button>

            </form>

        </div>

    );
}

export default Login;