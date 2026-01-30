import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./compoenet/navbar.jsx";
import StudentList from "./StudentList.jsx";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";

function App() {

  // ✅ Mouse glow effect hook (must be here)
  useEffect(() => {
    const glow = document.createElement("div");
    glow.className = "mouse-glow";
    document.body.appendChild(glow);

    const moveGlow = (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", moveGlow);

    return () => {
      window.removeEventListener("mousemove", moveGlow);
      glow.remove();
    };
  }, []);

  return (
    <>
      {/* ✅ Floating particles */}
      <div className="particles">
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: Math.random() * 100 + "%",
              animationDuration: 10 + Math.random() * 20 + "s",
              animationDelay: Math.random() * 10 + "s"
            }}
          />
        ))}
      </div>

      <Navbar />

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/edit/:id" element={<EditStudent />} />
      </Routes>
    </>
  );
}

export default App;
