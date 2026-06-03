// // import { createContext, useEffect, useState } from "react";
// // import axios from "axios";
// // import { toast } from "react-toastify";

// // export const AppContext = createContext();

// // const AppContextProvider = (props) => {
// //   const currencySymbol = "$";
// //   const backendUrl = import.meta.env.VITE_BACKEND_URL;

// //   const [doctors, setDoctors] = useState([]);
// //   const [token, setToken] = useState(
// //     localStorage.getItem("token") ? localStorage.getItem("token") : false
// //   );
// //   const [userData, setUserData] = useState(false);

// //   const getDoctorsData = async () => {
// //     try {
// //       const { data } = await axios.get(backendUrl + "/api/doctor/list");
// //       if (data.success) {
// //         setDoctors(data.doctors);
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error(error.message);
// //     }
// //   };

// //   const loadUserProfileData = async () => {
// //     try {
// //       const { data } = await axios.get(backendUrl + "/api/user/get-profile", {
// //         headers: { token },
// //       });
// //       if (data.success) {
// //         setUserData(data.user);
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       console.log(error);
// //       toast.error(error.message);
// //     }
// //   };

// //   const value = {
// //     doctors,
// //     getDoctorsData,
// //     currencySymbol,
// //     token,
// //     setToken,
// //     backendUrl,
// //     userData,
// //     setUserData,
// //     loadUserProfileData,
// //   };

// //   useEffect(() => {
// //     getDoctorsData();
// //   }, []);

// //   useEffect(() => {
// //     if (token) {
// //       loadUserProfileData();
// //     } else {
// //       setUserData(false);
// //     }
// //   }, [token]);

// //   return (
// //     <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
// //   );
// // };

// // export default AppContextProvider;



// import { createContext, useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { doctors as doctorsData } from "../assets/assets";

// export const AppContext = createContext();

// const AppContextProvider = ({ children }) => {

//   const currencySymbol = "$";

//   const backendUrl = import.meta.env.VITE_BACKEND_URL;

//   // fallback local doctors data
//   const [doctors, setDoctors] = useState(doctorsData);

//   const [token, setToken] = useState(
//     localStorage.getItem("token") || false
//   );

//   const [userData, setUserData] = useState(false);

//   // Get Doctors Data
//   const getDoctorsData = async () => {

//     try {

//       const { data } = await axios.get(
//         backendUrl + "/api/doctor/list"
//       );

//       console.log("Doctors API Response:", data);

//       if (data.success && data.doctors.length > 0) {

//         setDoctors(data.doctors);

//       } else {

//         // fallback if backend has no doctors
//         setDoctors(doctorsData);
//       }

//     } catch (error) {

//       console.log(error);

//       // fallback local data if backend fails
//       setDoctors(doctorsData);

//       toast.error(error.message);
//     }
//   };

//   // Load User Profile
//   const loadUserProfileData = async () => {

//     try {

//       const { data } = await axios.get(
//         backendUrl + "/api/user/get-profile",
//         {
//           headers: { token },
//         }
//       );

//       if (data.success) {

//         setUserData(data.user);

//       } else {

//         toast.error(data.message);
//       }

//     } catch (error) {

//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   const value = {
//     doctors,
//     setDoctors,
//     getDoctorsData,
//     currencySymbol,
//     token,
//     setToken,
//     backendUrl,
//     userData,
//     setUserData,
//     loadUserProfileData,
//   };

//   useEffect(() => {
//     getDoctorsData();
//   }, []);

//   useEffect(() => {

//     if (token) {
//       loadUserProfileData();
//     } else {
//       setUserData(false);
//     }

//   }, [token]);

//   return (
//     <AppContext.Provider value={value}>
//       {children}
//     </AppContext.Provider>
//   );
// };

// export default AppContextProvider;



// import { createContext, useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// export const AppContext = createContext();

// const AppContextProvider = ({ children }) => {

//   const currencySymbol = " ₹ ";
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;

//   // Doctors from MongoDB only
//   const [doctors, setDoctors] = useState([]);

//   // User token
//   const [token, setToken] = useState(
//     localStorage.getItem("token") || false
//   );

//   // User profile data
//   const [userData, setUserData] = useState(false);

//   // =========================
//   // Get Doctors Data
//   // =========================
//   const getDoctorsData = async () => {

//     try {

//       const { data } = await axios.get(
//         backendUrl + "/api/doctor/list"
//       );

//       console.log("Doctors API Response:", data);

//       if (data.success) {

//         setDoctors(data.doctors);

//       } else {

//         toast.error(data.message);
//       }

//     } catch (error) {

//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   // =========================
//   // Load User Profile
//   // =========================
//   const loadUserProfileData = async () => {

//     try {

//       const { data } = await axios.get(
//         backendUrl + "/api/user/get-profile",
//         {
//           headers: { token },
//         }
//       );

//       if (data.success) {

//         setUserData(data.user);

//       } else {

//         toast.error(data.message);
//       }

//     } catch (error) {

//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   // =========================
//   // Context Value
//   // =========================
//   const value = {

//     doctors,
//     setDoctors,

//     getDoctorsData,

//     currencySymbol,

//     backendUrl,

//     token,
//     setToken,

//     userData,
//     setUserData,

//     loadUserProfileData,
//   };

//   // =========================
//   // Load Doctors on Startup
//   // =========================
//   useEffect(() => {

//     getDoctorsData();

//   }, []);

//   // =========================
//   // Load User Profile if Logged In
//   // =========================
//   useEffect(() => {

//     if (token) {

//       loadUserProfileData();

//     } else {

//       setUserData(false);
//     }

//   }, [token]);

//   return (
//     <AppContext.Provider value={value}>
//       {children}
//     </AppContext.Provider>
//   );
// };

// export default AppContextProvider;



import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const currencySymbol = " ₹ ";
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // Doctors from MongoDB only
  const [doctors, setDoctors] = useState([]);

  // User token
  const [token, setToken] = useState(localStorage.getItem("token") || false);

  // User profile data
  const [userData, setUserData] = useState(false);

  // =========================
  // Get Doctors Data
  // =========================
  const getDoctorsData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/doctor/list");

      console.log("Doctors API Response:", data);

      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // =========================
  // Load User Profile
  // =========================
  const loadUserProfileData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/user/get-profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        setUserData(data.user);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // =========================
  // Context Value
  // =========================
  const value = {
    doctors,
    setDoctors,
    getDoctorsData,
    currencySymbol,
    backendUrl,
    token,
    setToken,
    userData,
    setUserData,
    loadUserProfileData,
  };

  // =========================
  // Load Doctors on Startup
  // =========================
  useEffect(() => {
    getDoctorsData();
  }, []);

  // =========================
  // Load User Profile if Logged In
  // =========================
  useEffect(() => {
    if (token) {
      loadUserProfileData();
    } else {
      setUserData(false);
    }
  }, [token]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
