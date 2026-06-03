import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment,
} from "../controllers/userController.js";
import authUser from "../middlewares/authUser.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

userRouter.get("/get-profile", authUser, getProfile);
userRouter.post(
  "/update-profile",
  upload.single("image"),
  authUser,
  updateProfile
);
userRouter.post("/book-appointment", authUser, bookAppointment);
userRouter.get("/appointments", authUser, listAppointment);
userRouter.post("/cancel-appointment", authUser, cancelAppointment);

export default userRouter;




// import express from "express";
// import {
//   addDoctor,
//   allDoctors,
//   loginAdmin,
//   appointmentsAdmin,
//   appointmentCancel,
//   adminDashboard,
// } from "../controllers/adminController.js";
// import upload from "../middlewares/multer.js";
// import authAdmin from "../middlewares/authAdmin.js";
// import { changeAvailability } from "../controllers/doctorController.js";

// const adminRouter = express.Router();

// // Admin routes
// adminRouter.post("/add-doctor", authAdmin, upload.single("image"), addDoctor);
// adminRouter.post("/login", loginAdmin);
// adminRouter.post("/all-doctors", authAdmin, allDoctors);
// adminRouter.post("/change-availability", authAdmin, changeAvailability);
// adminRouter.get("/appointments", authAdmin, appointmentsAdmin);
// adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel);
// adminRouter.get("/dashboard", authAdmin, adminDashboard);

// export default adminRouter;
