import { useState } from "react";

export default function App() {

  const [news, setNews] = useState("");
  const [result, setResult] = useState("");

  function checkNews() {

    if (news.trim() === "") {
      setResult("Please enter news");
      return;
    }

    if (news.toLowerCase().includes("shocking")) {
      setResult("❌ FAKE NEWS");
    } else {
      setResult("✅ REAL NEWS");
    }
  }

  return (
    <div style={{textAlign:"center", marginTop:"100px"}}>

      <h1>Fake News Detector</h1>

      <textarea
        value={news}
        onChange={(e)=>setNews(e.target.value)}
      />

      <br/><br/>

      <button onClick={checkNews}>
        Check
      </button>

      <h2>{result}</h2>

    </div>
  );
}
