import { useState } from "react";
import api from "../api/api";

function Login({ onLoginSuccess }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async () => {
        try {
            const res = await api.post("/api/auth/login", {
                username,
                password,
            });

            const token = res.data?.token;
            if (token) {
                localStorage.setItem("token", token);
            }

            setMessage("로그인 성공");
            setPassword("");

            if (onLoginSuccess) {
                await onLoginSuccess();
            }
        } catch (err) {
            const errorMsg =
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "아이디 또는 비밀번호가 올바르지 않습니다.";
            setMessage(errorMsg);
        }
    };

    return (
        <div>
            <h2>로그인</h2>
            <input
                type="text"
                placeholder="아이디"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <br />

            <input
                type="password"
                placeholder="비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br />

            <button type="button" onClick={handleLogin}>
                로그인
            </button>

            {message && <p>{message}</p>}
        </div>
    );
}

export default Login;