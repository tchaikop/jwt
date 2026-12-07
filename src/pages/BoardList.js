import { useEffect, useState } from "react";
import api from "../api/api";

function BoardList() {
  const [boardList, setBoardList] = useState([]);

  const getBoardList = async () => {
    try {
      const res = await api.get("/api/board/list");
      setBoardList(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      alert("글이 없네");
    }
  };

  useEffect(() => {
    getBoardList();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/board/${id}`);
      alert("글이 삭제 되었다");
      getBoardList();
    } catch (err) {
      alert(err.response?.data?.message || err.response?.data || "글 삭제 실패");
    }
  };

  return (
    <div>
      <h2>게시판</h2>
      <table border="1" style={{ width: "800px" }}>
        <thead>
          <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성자</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {boardList.length === 0 ? (
            <tr>
              <td colSpan="4">등록된 글이 없어.</td>
            </tr>
          ) : (
            boardList.map((board) => (
              <tr key={board.id}>
                <td>{board.id}</td>
                <td>{board.title}</td>
                <td>{board.author ?? board.username ?? ""}</td>
                <td>
                  <button type="button" onClick={() => handleDelete(board.id)}>
                    삭제
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BoardList;