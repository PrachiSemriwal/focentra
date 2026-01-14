// import { motion } from "framer-motion";
// import React, { useState } from "react";

// const LoginScreen: React.FC = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log({ email, password });
//   };

//   return (
//     <div className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[#1f3440] p-6">

//       {/* Animated Background Blobs */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 0.5, scale: 1 }}
//         transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
//         className="absolute top-10 left-10 w-72 h-72 bg-[#2a4453] rounded-full blur-3xl opacity-40"
//       ></motion.div>

//       <motion.div
//         initial={{ opacity: 0, scale: 1 }}
//         animate={{ opacity: 0.5, scale: 1.2 }}
//         transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
//         className="absolute bottom-10 right-10 w-80 h-80 bg-[#2a4453] rounded-full blur-3xl opacity-30"
//       ></motion.div>

//       {/* Login Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="relative w-full max-w-md bg-white/10 backdrop-blur-xl p-10 rounded-3xl border border-white/20 shadow-xl"
//       >
//         <motion.h1
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="text-4xl font-bold text-white text-center"
//         >
//           Welcome Back 👋
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.4 }}
//           className="text-white/70 text-center mt-2 mb-8"
//         >
//           Continue your progress & goals
//         </motion.p>

//         {/* Form */}
//         <form onSubmit={handleLogin} className="space-y-6">
//           <div>
//             <label className="text-white font-medium">Email</label>
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="your@email.com"
//               className="w-full mt-2 p-3 bg-white/20 text-white rounded-xl outline-none border border-white/30 focus:border-white placeholder-white/60"
//             />
//           </div>

//           <div>
//             <label className="text-white font-medium">Password</label>
//             <input
//               type="password"
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="••••••••"
//               className="w-full mt-2 p-3 bg-white/20 text-white rounded-xl outline-none border border-white/30 focus:border-white placeholder-white/60"
//             />
//           </div>

//           <motion.button
//             whileHover={{ scale: 1.03 }}
//             whileTap={{ scale: 0.97 }}
//             type="submit"
//             className="w-full py-3 text-lg font-semibold bg-white text-[#1f3440] rounded-xl shadow-md hover:bg-gray-100 transition"
//           >
//             Login
//           </motion.button>
//         </form>

//         {/* Signup Text */}
//         <p className="text-center text-white/70 mt-8">
//           New here?{" "}
//           <span className="text-white font-semibold cursor-pointer hover:underline">
//             Create an Account
//           </span>
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default LoginScreen;
