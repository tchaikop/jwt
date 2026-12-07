import { useState } from "react";
import api from "../api/api";

function BoardWrite({ onCreated }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleWrite = async (e) => {  
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 입력해 줘.");
      return;
    }

    try {
      await api.post("/api/board", { title, content });
      alert("게시글이 등록되었다.");
      setTitle("");
      setContent("");
      if (onCreated) {
        onCreated();
      }
    } catch (err) {
      alert(err.response?.data?.message || err.response?.data || "글 등록 실패");
    }
  };

  return (
    <div>
      <h2>게시글 작성</h2>
      <form onSubmit={handleWrite}>
        <input
          type="text"
          placeholder="제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <textarea
          placeholder="내용"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <br />
        <button type="submit">등록</button>
      </form>
    </div>
  );
}

export default BoardWrite;