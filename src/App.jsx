import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Loader from "./components/Loader";
import Toast from "./components/Toast";
import DashboardPage from "./pages/DashboardPage";
import GeneratePage from "./pages/GeneratePage";
import LikedPage from "./pages/LikedPage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";
import CommunityPage from "./pages/Community";
import TemplatesPage from "./pages/TemplatesPage";

const toastDefault = { message: "", visible: false };

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [likedPrompts, setLikedPrompts] = useState(() => JSON.parse(localStorage.getItem("likedPrompts") || "[]"));
  const [recentPrompts, setRecentPrompts] = useState(() => JSON.parse(localStorage.getItem("recentPrompts") || "[]"));
  const [filters, setFilters] = useState({ templateCategory: "all", recentCategory: "all", search: "" });
  const [toast, setToast] = useState(toastDefault);
  const [user, setUser] = useState({
    isLoggedIn: localStorage.getItem("isLoggedIn") === "true",
    email: localStorage.getItem("userEmail") || "Guest",
    promptCount: Number(localStorage.getItem("promptCount") || "0"),
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("likedPrompts", JSON.stringify(likedPrompts));
  }, [likedPrompts]);

  useEffect(() => {
    localStorage.setItem("recentPrompts", JSON.stringify(recentPrompts));
  }, [recentPrompts]);

  useEffect(() => {
    localStorage.setItem("promptCount", String(user.promptCount));
    localStorage.setItem("userEmail", user.email);
    localStorage.setItem("isLoggedIn", String(user.isLoggedIn));
  }, [user]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const showToast = (message) => {
    setToast({ message, visible: true });
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => setToast(toastDefault), 2000);
  };

  const toggleTheme = () => setTheme((current) => (current === "light" ? "dark" : "light"));

  const toggleLike = (template) => {
    setLikedPrompts((current) => {
      const existingIndex = current.findIndex((item) => item.prompt === template.prompt);
      if (existingIndex >= 0) {
        return current.filter((item) => item.prompt !== template.prompt);
      }
      return [...current, template];
    });
  };

  const removeLiked = (prompt) => {
    setLikedPrompts((current) => current.filter((item) => item.prompt !== prompt));
  };

  const copyText = async (text, message = "Prompt copied to clipboard!") => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      showToast(message);
    }
  };

  const downloadPrompt = (title, prompt) => {
    const blob = new Blob([prompt], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.URL.revokeObjectURL(url);
  };

  const saveGeneratedPrompt = (record) => {
    setRecentPrompts((current) => [record, ...current].slice(0, 25));
    setUser((current) => ({ ...current, promptCount: current.promptCount + 1 }));
  };

  const login = (email) => {
    setUser((current) => ({ ...current, isLoggedIn: true, email, promptCount: Number(localStorage.getItem("promptCount") || current.promptCount || 0) }));
    navigate("/");
  };

  const appContext = useMemo(
    () => ({
      sidebarOpen,
      setSidebarOpen,
      theme,
      toggleTheme,
      likedPrompts,
      toggleLike,
      removeLiked,
      recentPrompts,
      setRecentPrompts,
      filters,
      setFilters,
      copyText,
      downloadPrompt,
      saveGeneratedPrompt,
      showToast,
      user,
      login,
    }),
    [sidebarOpen, theme, likedPrompts, recentPrompts, filters, user],
  );

  if (loading) {
    return <Loader visible={loading} />;
  }

  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage app={appContext} />} />
        <Route path="/" element={<DashboardPage app={appContext} />} />
        <Route path="/templates" element={<TemplatesPage app={appContext} />} />
        <Route path="/liked" element={<LikedPage app={appContext} />} />
        <Route path="/generate" element={<GeneratePage app={appContext} />} />
        <Route path="/settings" element={<SettingsPage app={appContext} />} />
        <Route path="/community" element={<CommunityPage app={appContext} />} />
      </Routes>
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}

export default App;
