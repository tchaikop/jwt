import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

function BoardEdit({ id: propId, onComplete }) {
  const params = useParams();
  const navigate = useNavigate();
  const id = propId ?? params.id;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!id) return;

    const getBoard = async () => {
      try {
        const res = await api.get(`/api/board/${id}`);
        setTitle(res.data.title ?? "");
        setContent(res.data.content ?? "");
      } catch (err) {
        alert("게시글을 불러오지 못했다");
      }
    };

    getBoard();
  }, [id]);

  const handleUpdate = async () => {
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 입력해 줘.");
      return;
    }

    try {
      await api.put(`/api/board/${id}`, {
        title,
        content,
      });
      alert("수정성공");
      if (onComplete) {
        onComplete();
      } else if (params.id) {
        navigate(-1);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.response?.data || "글 수정 실패");
    }
  };

  return (
    <div>
      <h2>게시글 수정</h2>
      <div>
        제목 :
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        내용 :
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <br />
        <button type="button" onClick={handleUpdate}>
          수정하기
        </button>
      </div>
    </div>
  );
}

export default BoardEdit;