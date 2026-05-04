import { useEffect } from "react";

function App() {
  useEffect(() => {
    window.location.replace("https://help-us-grow-1.preview.emergentagent.com/site/index.html");
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        fontFamily: "system-ui, sans-serif",
        background: "#FBF6EE",
        color: "#1B1F23",
      }}
    >
      <p>Loading InAmigos Foundation site…</p>
    </div>
  );
}

export default App;
