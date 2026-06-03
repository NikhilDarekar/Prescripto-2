// // import React, { useContext, useEffect, useState } from "react";
// // import { AppContext } from "../context/AppContext";
// // import axios from "axios";
// // import { toast } from "react-toastify";
// // import { useNavigate } from "react-router-dom";

// // const Login = () => {
// //   const { backendUrl, token, setToken } = useContext(AppContext);
// //   const navigate = useNavigate();

// //   const [state, setState] = useState("Sign Up");

// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [name, setName] = useState("");

// //   const onSubmitHandler = async (event) => {
// //     event.preventDefault();

// //     try {
// //       if (state === "Sign Up") {
// //         const { data } = await axios.post(backendUrl + "/api/user/register", {
// //           name,
// //           email,
// //           password,
// //         });
// //         if (data.success) {
// //           localStorage.setItem("token", data.token);
// //           setToken(data.token);
// //         } else {
// //           toast.error(data.message);
// //         }
// //       } else {
// //         const { data } = await axios.post(backendUrl + "/api/user/login", {
// //           email,
// //           password,
// //         });
// //         if (data.success) {
// //           localStorage.setItem("token", data.token);
// //           setToken(data.token);
// //         } else {
// //           toast.error(data.message);
// //         }
// //       }
// //     } catch (error) {
// //       toast.error(error.message);
// //     }
// //   };

// //   useEffect(() => {
// //     if (token) {
// //       navigate("/");
// //     }
// //   }, [token]);

// //   return (
// //     <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
// //       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
// //         <p className="text-2xl font-semibold">
// //           {state === "Sign Up" ? "Create Account" : "Login"}
// //         </p>
// //         <p>
// //           Please {state === "Sign Up" ? "sign up" : "log in"} to book
// //           appointment
// //         </p>
// //         {state === "Sign Up" && (
// //           <div className="w-full">
// //             <p>Full Name</p>
// //             <input
// //               className="border border-zinc-300 rounded w-full p-2 mt-1"
// //               type="text"
// //               onChange={(e) => setName(e.target.value)}
// //               value={name}
// //               required
// //             />
// //           </div>
// //         )}

// //         <div className="w-full">
// //           <p>Email</p>
// //           <input
// //             className="border border-zinc-300 rounded w-full p-2 mt-1"
// //             type="email"
// //             onChange={(e) => setEmail(e.target.value)}
// //             value={email}
// //             required
// //           />
// //         </div>
// //         <div className="w-full">
// //           <p>Password</p>
// //           <input
// //             className="border border-zinc-300 rounded w-full p-2 mt-1"
// //             type="password"
// //             onChange={(e) => setPassword(e.target.value)}
// //             value={password}
// //             required
// //           />
// //         </div>
// //         <button
// //           type="submit"
// //           className="bg-primary text-white w-full py-2 rounded-md text-base"
// //         >
// //           {state === "Sign Up" ? "Create Account" : "Login"}
// //         </button>
// //         {state === "Sign Up" ? (
// //           <p>
// //             Already have an account?{" "}
// //             <span
// //               onClick={() => setState("Login")}
// //               className="text-primary underline cursor-pointer"
// //             >
// //               Login here
// //             </span>
// //           </p>
// //         ) : (
// //           <p>
// //             Create a new account?{" "}
// //             <span
// //               onClick={() => setState("Sign Up")}
// //               className="text-primary underline cursor-pointer"
// //             >
// //               click here
// //             </span>
// //           </p>
// //         )}
// //       </div>
// //     </form>
// //   );
// // };

// // export default Login;



// // import React, { useContext, useState } from "react";
// // import { AppContext } from "../context/AppContext";
// // import axios from "axios";
// // import { toast } from "react-toastify";
// // import { useNavigate, Link } from "react-router-dom";

// // const Login = () => {
// //   const { backendUrl, setToken } = useContext(AppContext);
// //   const navigate = useNavigate();

// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   const onSubmitHandler = async (event) => {
// //     event.preventDefault();
// //     try {
// //       const { data } = await axios.post(backendUrl + "/api/user/login", {
// //         email,
// //         password,
// //       });

// //       if (data.success && data.token) {
// //         localStorage.setItem("token", data.token); // store as plain string
// //         setToken(data.token);
// //         navigate("/"); // redirect only after success
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error(error.message);
// //     }
// //   };

// //   return (
// //     <form
// //       onSubmit={onSubmitHandler}
// //       className="min-h-[80vh] flex items-center"
// //     >
// //       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
// //         <p className="text-2xl font-semibold">Login</p>
// //         <p>Please log in to book appointment</p>

// //         {/* EMAIL */}
// //         <div className="w-full">
// //           <p>Email</p>
// //           <input
// //             className="border border-zinc-300 rounded w-full p-2 mt-1"
// //             type="email"
// //             onChange={(e) => setEmail(e.target.value)}
// //             value={email}
// //             required
// //           />
// //         </div>

// //         {/* PASSWORD */}
// //         <div className="w-full">
// //           <p>Password</p>
// //           <input
// //             className="border border-zinc-300 rounded w-full p-2 mt-1"
// //             type="password"
// //             onChange={(e) => setPassword(e.target.value)}
// //             value={password}
// //             required
// //           />
// //         </div>

// //         {/* BUTTON */}
// //         <button
// //           type="submit"
// //           className="bg-primary text-white w-full py-2 rounded-md text-base"
// //         >
// //           Login
// //         </button>

// //         <p>
// //           Don’t have an account?{" "}
// //           <Link to="/signup" className="text-primary underline">
// //             Create one here
// //           </Link>
// //         </p>
// //       </div>
// //     </form>
// //   );
// // };

// // export default Login;








// import React, { useContext, useState } from "react";
// import { AppContext } from "../context/AppContext";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { useNavigate, Link } from "react-router-dom";

// const Login = () => {
//   const { backendUrl, setToken } = useContext(AppContext);
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     try {
//       const { data } = await axios.post(backendUrl + "/api/user/login", {
//         email,
//         password,
//       });

//       if (data.success && data.token) {
//         localStorage.setItem("token", data.token);
//         setToken(data.token);
//         navigate("/"); // redirect after successful login
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   return (
//     <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
//       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
//         <p className="text-2xl font-semibold">Login</p>
//         <p>Please log in to book appointment</p>

//         {/* EMAIL */}
//         <div className="w-full">
//           <p>Email</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-1"
//             type="email"
//             onChange={(e) => setEmail(e.target.value)}
//             value={email}
//             required
//           />
//         </div>

//         {/* PASSWORD */}
//         <div className="w-full">
//           <p>Password</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-1"
//             type="password"
//             onChange={(e) => setPassword(e.target.value)}
//             value={password}
//             required
//           />
//         </div>

//         {/* BUTTON */}
//         <button
//           type="submit"
//           className="bg-primary text-white w-full py-2 rounded-md text-base"
//         >
//           Login
//         </button>

//         <p>
//           Don’t have an account?{" "}
//           <Link to="/login" className="text-primary underline cursor-pointer">
//             Create one here
//           </Link>
//         </p>
//       </div>
//     </form>
//   );
// };

// export default Login;






import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  // mode decides which form to show
  const [mode, setMode] = useState("login"); // "login" or "signup"

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (mode === "signup") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });

        if (data.success && data.token) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          navigate("/"); // redirect after signup
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });

        if (data.success && data.token) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          navigate("/"); // redirect after login
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
        <p className="text-2xl font-semibold">
          {mode === "signup" ? "Create Account" : "Login"}
        </p>
        <p>
          Please {mode === "signup" ? "sign up" : "log in"} to book appointment
        </p>

        {/* NAME only for signup */}
        {mode === "signup" && (
          <div className="w-full">
            <p>Full Name</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-1"
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
        )}

        {/* EMAIL */}
        <div className="w-full">
          <p>Email</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="w-full">
          <p>Password</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="bg-primary text-white w-full py-2 rounded-md text-base"
        >
          {mode === "signup" ? "Sign Up" : "Login"}
        </button>

        {/* SWITCH LINKS */}
        {mode === "signup" ? (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => setMode("login")}
              className="text-primary underline cursor-pointer"
            >
              Login here
            </span>
          </p>
        ) : (
          <p>
            Don’t have an account?{" "}
            <span
              onClick={() => setMode("signup")}
              className="text-primary underline cursor-pointer"
            >
              Create one here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
