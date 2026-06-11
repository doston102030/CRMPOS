import React, { useEffect, useState } from "react";
import { AppProvider } from "./store";
import { ToastHost } from "./ui";
import Landing from "./screens/Landing";
import KassaScreen from "./screens/KassaScreen";
import AdminScreen from "./screens/AdminScreen";

function Shell() {
  const [screen, setScreen] = useState("landing");
  useEffect(() => {
    const id = "arome-fonts";
    if (!document.getElementById(id)) {
      const l = document.createElement("link"); l.id = id; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap";
      document.head.appendChild(l);
    }
  }, []);
  if (screen === "landing") return <Landing onChoose={setScreen} />;
  if (screen === "kassa") return <KassaScreen onExit={() => setScreen("landing")} />;
  return <AdminScreen onKassa={() => setScreen("kassa")} onExit={() => setScreen("landing")} />;
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
      <ToastHost />
    </AppProvider>
  );
}
