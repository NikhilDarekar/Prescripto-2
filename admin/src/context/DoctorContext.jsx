// import { createContext, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// export const DoctorContext = createContext();

// const DoctorContextProvider = (props) => {
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;

//   const [dToken, setDToken] = useState(
//     localStorage.getItem("dToken") ? localStorage.getItem("dToken") : ""
//   );
//   const [appointments, setAppointments] = useState([]);
//   // const [dashData, setDashData] = useState(false);
//   // const [dashData, setDashData] = useState({});
//   const [profileData, setProfileData] = useState(false);

//   const getAppointments = async () => {
//     try {
//       const { data } = await axios.get(
//         backendUrl + "/api/doctor/appointments",
//         {},
//         { headers: { dToken: dToken } }
//       );
//       if (data.success) {
//         setAppointments(data.appointments);
//         console.log(data.appointments);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   const completeAppointment = async (appointmentId) => {
//     try {
//       const { data } = await axios.post(
//         backendUrl + "/api/doctor/complete-appointment",
//         { appointmentId },
//         { headers: { dToken } }
//       );

//       if (data.success) {
//         toast.success(data.message);
//         getAppointments();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   const cancelAppointment = async (appointmentId) => {
//     try {
//       const { data } = await axios.post(
//         backendUrl + "/api/doctor/cancel-appointment",
//         { appointmentId },
//         { headers: { dToken } }
//       );

//       if (data.success) {
//         toast.success(data.message);
//         getAppointments();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   const getDashData = async () => {
//     try {
//       const { data } = await axios.get(backendUrl + "/api/doctor/dashboard", {
//         headers: { dToken },
//       });

//       if (data.success) {
//         // setDashData(data.dashData);
//         try{
//           setDashData(data.dashboardData);
//           console.log(data.dashData);
//         }
//         // console.log(data.dashData);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

// //   const [dashData, setDashData] = useState({
// //   earnings: 0,
// //   appointments: 0,
// //   patients: 0,
// //   latestAppointments: []
// // });

// const getDashData = async () => {
//   try {
//     const { data } = await axios.get(backendUrl + "/api/doctor/dashboard", {
//       headers: { dToken },
//     });

//     if (data.success) {
//       // Make sure the key matches backend response
//       setDashData(data.dashboardData); 
//       console.log("Dashboard Data:", data.dashboardData);
//     } else {
//       toast.error(data.message);
//     }
//   } catch (error) {
//     console.log(error);
//     toast.error(error.message);
//   }
// };


//   const getProfileData = async () => {
//     try {
//       const { data } = await axios.get(backendUrl + "/api/doctor/profile", {
//         headers: { dToken },
//       });
//       if (data.success) {
//         setProfileData(data.profileData);
//         console.log(data.profileData);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   const value = {
//     dToken,
//     setDToken,
//     backendUrl,
//     appointments,
//     setAppointments,
//     getAppointments,
//     completeAppointment,
//     cancelAppointment,
//     dashData,
//     setDashData,
//     getDashData,
//     profileData,
//     setProfileData,
//     getProfileData,
//   };

//   return (
//     <DoctorContext.Provider value={value}>
//       {props.children}
//     </DoctorContext.Provider>
//   );
// };

// export default DoctorContextProvider;




import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

const DoctorContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [dToken, setDToken] = useState(
    localStorage.getItem("dToken") ? localStorage.getItem("dToken") : ""
  );

  const [appointments, setAppointments] = useState([]);

  const [dashData, setDashData] = useState({
    earnings: 0,
    appointments: 0,
    patients: 0,
    latestAppointments: []
  });

  const [profileData, setProfileData] = useState({
    name: "",
    degree: "",
    speciality: "",
    experience: "",
    about: "",
    fees: 0,
    available: false,
    image: "",
    address: { line1: "", line2: "" }
  });

  // ==============================
  // Get Appointments
  // ==============================
  const getAppointments = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/appointments",
        {},
        { headers: { dtoken: dToken } }
      );
      if (data.success) {
        setAppointments(data.appointments);
        console.log("Appointments:", data.appointments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ==============================
  // Complete Appointment
  // ==============================
  const completeAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/complete-appointment",
        { appointmentId },
        { headers: { dtoken: dToken } }
      );

      if (data.success) {
        toast.success(data.message);
        getAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ==============================
  // Cancel Appointment
  // ==============================
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/cancel-appointment",
        { appointmentId },
        { headers: { dtoken: dToken } }
      );

      if (data.success) {
        toast.success(data.message);
        getAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ==============================
  // Dashboard Data
  // ==============================
  const getDashData = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/dashboard",
        {},
        { headers: { dtoken: dToken } }
      );

      if (data.success) {
        setDashData(data.dashData);
        console.log("Dashboard Data:", data.dashData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // ==============================
  // Profile Data
  // ==============================
  const getProfileData = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/profile",
        {},
        { headers: { dtoken: dToken } }
      );
      if (data.success) {
        setProfileData(data.profileData);
        console.log("Profile Data:", data.profileData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const value = {
    dToken,
    setDToken,
    backendUrl,
    appointments,
    setAppointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
    dashData,
    setDashData,
    getDashData,
    profileData,
    setProfileData,
    getProfileData,
  };

  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
