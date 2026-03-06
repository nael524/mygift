import { useState, useEffect } from "react";
import "./App.css";

import foto1 from "./assets/foto1.jpg";
import foto2 from "./assets/foto2.jpg";

function App() {

  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("menu");
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const [big, setBig] = useState(false);
  const [run, setRun] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3500);
  }, []);

  const moveButton = () => {

    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 80);

    setBtnPos({ x, y });
    setRun(true);
    setBig(true);

    setTimeout(() => {
      setBig(false);
    }, 1200);
  };

  /* LOADING */

  if (loading) {
    return (
      <div className="loading-screen">

        <div className="loader-wrapper">
          <div className="pulse-circle"></div>
          <div className="heart">💙</div>

          <div className="orbit orbit1">🤍</div>
          <div className="orbit orbit2">💙</div>
          <div className="orbit orbit3">🤍</div>
        </div>

        <p className="loading-text">Wait baby...</p>

      </div>
    );
  }

  /* MENU */

  if (page === "menu") {
    return (
      <div className="menu-screen">

        <h1 className="title">Halo Baby 💙</h1>
        <p className="subtitle">
          Mau lanjut lihat sesuatu yang spesial?
        </p>

        <div className="button-group">

          <button
            className={`btn-primary ${big ? "big-btn" : ""}`}
            onClick={() => setPage("home")}
          >
            💙 Masuk
          </button>

          <button
            className={`btn-secondary ${run ? "run-away" : ""}`}
            onMouseEnter={moveButton}
            style={run ? { left: btnPos.x, top: btnPos.y } : {}}
          >
            🤍 Nanti Aja
          </button>

        </div>

      </div>
    );
  }

  /* HOME / SURPRISE PAGE */

  return (
    <div className="home-screen">

      <div className="photo-section">

        <div className="polaroid p1">
          <img src={foto1} alt="" />
          <p>Our Moment</p>
        </div>

        <div className="polaroid p2">
          <img src={foto2} alt="" />
          <p>Sweet Day</p>
        </div>

        <div className="polaroid p3">
          <img src={foto1} alt="" />
          <p>Memories</p>
        </div>

      </div>

      <div className="birthday-layout">

        <div className="photo-section">
          <img src={foto1} className="photo photo1" />
          <img src={foto2} className="photo photo2" />
        </div>

        <div className="message-card">

          <div className="tag">ALWAYS ONLY</div>

          <h2>MISSION: HAPPY LEVEL UP DAY!</h2>

          <p>
            Hi baby! <br/><br/>
            Happy special 25th birthday cintaku! 🤍🤍  
            Dikehidupan ini, adek beruntung karena memiliki kakak didalam hidup adek.
          </p>

          <p>
            Sayang.. adek berdoa semoga Tuhan selalu berada di setiap langkah kakak ya,
            semoga semua keinginan kakak di tahun kemarin, tahun ini dan tahun berikutnya
            terwujud.
          </p>

          <p className="signature">
            Happy birthday, and may each of your days be filled with
            extraordinary joy and achievements! 🎉🎂
          </p>

        </div>

      </div>

    </div>
  );
}

export default App;