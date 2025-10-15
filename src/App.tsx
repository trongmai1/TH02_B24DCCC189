import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./components/WeatherApp";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";

export default function App() {
  return (
    <Router>
      <nav
        style={{
          display: "flex",
          gap: "1rem",
          margin: "1rem",
          background: "#282c34",
          padding: "10px",
          borderRadius: "8px",
        }}
      >
        <Link style={{ color: "#fff" }} to="/">Bài 1 - Thời tiết</Link>
        <Link style={{ color: "#fff" }} to="/students">Bài 2 - Sinh viên</Link>
        <Link style={{ color: "#fff" }} to="/news">Bài 3 - Tin tức</Link>
      </nav>

      <div style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<WeatherApp />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
}
