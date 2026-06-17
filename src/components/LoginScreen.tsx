import { useState } from "react";
import { verifyPassword, setSession } from "../utils/storage";

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [lockTimer, setLockTimer] = useState(0);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (locked) return;
    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }
    if (verifyPassword(password)) {
      setSession();
      setError("");
      onLogin();
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= 5) {
        setLocked(true);
        let t = 30;
        setLockTimer(t);
        const interval = setInterval(() => {
          t--;
          setLockTimer(t);
          if (t <= 0) {
            clearInterval(interval);
            setLocked(false);
            setAttempts(0);
            setLockTimer(0);
          }
        }, 1000);
      }
      setError(`Incorrect password. ${5 - newAttempts} attempts remaining.`);
      setPassword("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-900 relative overflow-hidden px-6">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-400 rounded-full opacity-10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-indigo-400 rounded-full opacity-10 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-sm">
        {/* Logo / App Icon */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-2xl shadow-purple-900 mb-5">
            <img src="/icon-512.png" alt="MbFlower Wellness" className="w-full h-full object-cover" 
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).parentElement!.innerHTML = '<span class="text-5xl flex items-center justify-center w-full h-full bg-gradient-to-br from-pink-400 via-purple-400 to-violet-500">🌸</span>'; }} />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">MbFlower Wellness</h1>
          <p className="text-purple-300 text-sm mt-2 text-center">Your Complete Health & Spiritual Journey</p>
          <div className="flex gap-2 mt-4">
            <span className="text-xs bg-purple-700/50 text-purple-200 px-2 py-1 rounded-full">🏃 Fitness</span>
            <span className="text-xs bg-purple-700/50 text-purple-200 px-2 py-1 rounded-full">🥗 Nutrition</span>
            <span className="text-xs bg-purple-700/50 text-purple-200 px-2 py-1 rounded-full">✝️ Spirit</span>
            <span className="text-xs bg-purple-700/50 text-purple-200 px-2 py-1 rounded-full">🧠 Mind</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-white font-semibold text-lg mb-1 text-center">Welcome Back</h2>
          <p className="text-purple-300 text-xs text-center mb-6">Enter your password to continue</p>

          <div className="relative mb-4">
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter password..."
              disabled={locked}
              className="w-full bg-white/10 border border-white/20 text-white placeholder-purple-300 rounded-xl px-4 py-3.5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent disabled:opacity-50"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white text-lg transition-colors"
            >
              {showPass ? "🙈" : "👁️"}
            </button>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-400/30 text-red-200 text-xs rounded-lg px-3 py-2 mb-4">
              ⚠️ {error}
            </div>
          )}

          {locked && (
            <div className="bg-yellow-500/20 border border-yellow-400/30 text-yellow-200 text-xs rounded-lg px-3 py-2 mb-4">
              🔒 Too many attempts. Try again in {lockTimer}s
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={locked || !password.trim()}
            className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold py-3.5 rounded-xl hover:from-violet-600 hover:to-purple-700 active:scale-95 transition-all duration-200 shadow-lg shadow-purple-900/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {locked ? `🔒 Locked (${lockTimer}s)` : "Unlock App →"}
          </button>
        </div>

        <p className="text-purple-400 text-xs text-center mt-6">
          🔐 Your data is encrypted and stored locally on your device
        </p>

        {/* Feature Pills */}
        <div className="mt-6 grid grid-cols-2 gap-2">
          {[
            { icon: "⚖️", text: "Weight Loss Program" },
            { icon: "📖", text: "KJV Bible" },
            { icon: "🍽️", text: "700+ Recipes" },
            { icon: "🏋️", text: "Workout Library" },
          ].map((f, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="text-lg">{f.icon}</span>
              <span className="text-purple-200 text-xs">{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
