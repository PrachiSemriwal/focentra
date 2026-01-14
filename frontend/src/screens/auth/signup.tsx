import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Api from "../../app/api";
import ErrorWidget from "../../components/errorwidgets";
import InputField from "../../components/ui/inputfield";
import { LOCAL_USER_ID } from "../../app/constant";

export default function SignupScreen() {
  const navigate = useNavigate();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!fullname || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await Api.post("/user/create", {
        fullname,
        email,
        password,
      });

      if (!res.data || !res.data.success) {
        setError(res.data?.message || "Signup failed");
        return;
      }

      const userId = res.data.data._id;

      // ✅ STORE USER ID
      localStorage.setItem(LOCAL_USER_ID, userId);

      // 🔍 DEBUG (REMOVE LATER)
      console.log("SIGNUP userId:", localStorage.getItem(LOCAL_USER_ID));

      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <video
        src="/shaper.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />


      <div className="relative z-10 min-h-screen flex items-center justify-center px-50">
        <div className="flex-1">
            <h1 className="text-5xl font-extrabold bg-linear-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Focentra ✦
            </h1>
            <p className="text-white/60 text-2xl">Center your focus. Control your day.</p>
          </div>
        <div className="rotating-border w-[420px] max-w-full">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-3xl bg-white/10 backdrop-blur-xl p-6"
          >
            <h2 className="text-2xl font-bold text-center mb-5">
              Create Account
            </h2>

            {error && <ErrorWidget error={error} />}

            <form onSubmit={handleSignup} className="space-y-4">
              <InputField
                placeholder="Full Name"
                type="text"
                onChange={(e: any) => setFullname(e.target.value)}
                icon=""
                color=""
              />

              <InputField
                placeholder="Email"
                type="email"
                onChange={(e: any) => setEmail(e.target.value)}
                icon=""
                color=""
              />

              <InputField
                placeholder="Password"
                type="password"
                onChange={(e: any) => setPassword(e.target.value)}
                icon=""
                color=""
              />

              <InputField
                placeholder="Confirm Password"
                type="password"
                onChange={(e: any) =>
                  setConfirmPassword(e.target.value)
                }
                icon=""
                color=""
              />

              <button
                disabled={loading}
                className="w-full py-3 rounded-xl font-bold
                           bg-linear-to-r from-pink-400 to-orange-400"
              >
                {loading ? "Creating..." : "Sign Up"}
              </button>

              <div className="text-center text-sm">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-500 font-bold underline">
                  Login
                </Link>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
