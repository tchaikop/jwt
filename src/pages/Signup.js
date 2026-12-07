import { useState } from "react";
import api from "../api/api";

function Signup({ onSignupSuccess }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSignup = async () => {
        try {
            const res = await api.post("/api/auth/signup", {
                username,
                password,
            });
            setMessage(typeof res.data === "string" ? res.data : "회원가입 성공");
            setUsername("");
            setPassword("");

            if (onSignupSuccess) {
                onSignupSuccess();
            }
        } catch (err) {
            const errorMsg =
                typeof err.response?.data === "string"
                    ? err.response.data
                    : "회원가입에 실패했습니다.";
            setMessage(errorMsg);
        }
    };

    return (
        <div>
            <h2>회원가입</h2>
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

            <button type="button" onClick={handleSignup}>
                회원가입
            </button>

            {message && <p>{message}</p>}
        </div>
    );
}

export default Signup;