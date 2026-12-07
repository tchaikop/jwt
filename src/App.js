import { useEffect, useState } from "react";
import "./App.css";
import api from "./api/api";
import BoardList from "./pages/BoardList";
import BoardWrite from "./pages/BoardWrite";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");

  const checkLogin = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      return;
    }

    try {
      const res = await api.get("/api/auth/me");
      setUser(res.data.username);
    } catch (err) {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setPage("login");
  };

  return (
    <div className="App">
      <h1>JWT 게시판</h1>

      {user ? (
        <div>
          <p>{user}님 환영합니다</p>
          <button type="button" onClick={handleLogout}>
            로그 아웃
          </button>
          <button type="button" onClick={() => setPage("write")}>
            글쓰기
          </button>
          {page === "write" && (
            <button type="button" onClick={() => setPage("home")}>
              목록으로
            </button>
          )}
          <hr />

          {page === "write" ? (
            <BoardWrite onCreated={() => setPage("home")} />
          ) : (
            <BoardList />
          )}
        </div>
      ) : (
        <div>
          <div>
            <button type="button" onClick={() => setPage("login")}>
              로그인
            </button>
            <button type="button" onClick={() => setPage("signup")}>
              회원가입
            </button>
          </div>

          {page === "login" && <Login onLoginSuccess={checkLogin} />}
          {page === "signup" && (
            <Signup onSignupSuccess={() => setPage("login")} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;