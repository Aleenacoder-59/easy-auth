// // src/SignupForm.jsx
// import { useState } from "react";

// export default function SignupForm() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSignup = (e) => {
//     e.preventDefault();
//     alert(`Signing up with:\nEmail: ${email}\nPassword: ${password}`);
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center min-vh-100 bg-primary">
//       <div className="bg-white p-4 rounded" style={{ width: "350px" }}>
//         <h4 className="mb-3 text-center">Signup Form</h4>
//         <form onSubmit={handleSignup}>
//           <div className="mb-3">
//             <input
//               type="email"
//               className="form-control"
//               placeholder="Email Address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <input
//               type="password"
//               className="form-control"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-primary w-100 mb-2">
//             Signup
//           </button>

//           <p className="text-center mb-0">
//             Already a member?{" "}
//             <a href="/login" className="text-decoration-none">
//               Login now
//             </a>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }