// // import jwt from "jsonwebtoken";

// // // user authentication middleware
// // const authUser = async (req, res, next) => {
// //   try {
// //     const { token } = req.headers;
// //     if (!token) {
// //       return res.json({
// //         success: false,
// //         message: "Not Authorized Login Again",
// //       });
// //     }
// //     const token_decode = jwt.verify(token, process.env.JWT_SECRET);
// //     req.body.userId = token_decode.id;
// //     next();
// //   } catch (error) {
// //     console.log(error);
// //     res.json({ success: false, message: error.message });
// //   }
// // };

// // export default authUser;


// import jwt from "jsonwebtoken";

// // User Authentication Middleware
// const authUser = async (req, res, next) => {
//   try {

//     const { token } = req.headers;

//     if (!token) {
//       return res.json({
//         success: false,
//         message: "Not Authorized. Login Again",
//       });
//     }

//     // verify token
//     const token_decode = jwt.verify(
//       token,
//       process.env.JWT_SECRET
//     );

//     // attach userId to request body
//     req.body.userId = token_decode.userId;

//     next();

//   } catch (error) {

//     console.log(error);

//     res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export default authUser;



// import jwt from "jsonwebtoken";

// const authUser = async (req, res, next) => {
//   try {
//     const { token } = req.headers;

//     if (!token) {
//       return res.json({
//         success: false,
//         message: "Not Authorized Login Again",
//       });
//     }

//     const decoded = jwt.verify(
//       token,
//       process.env.JWT_SECRET
//     );

//     req.body.userId = decoded.userId;

//     next();

//   } catch (error) {
//     console.log(error);
//     res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export default authUser;


// import jwt from "jsonwebtoken";

// const authUser = async (req, res, next) => {
//   try {
//     const token = req.headers.token;

//     if (!token) {
//       return res.json({
//         success: false,
//         message: "Not Authorized. Please login again",
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     if (!decoded || !decoded.id) {
//       return res.json({
//         success: false,
//         message: "Invalid token",
//       });
//     }

//     // ensure req.body exists
//     if (!req.body) req.body = {};

//     req.body.userId = decoded.id;

//     next();
//   } catch (error) {
//     console.log(error);
//     res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export default authUser;


import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    // Expect header: Authorization: Bearer <token>
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Please login again",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded || !decoded.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    // Ensure req.body exists
    if (!req.body) req.body = {};

    req.body.userId = decoded.id;

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({
      success: false,
      message: "Authorization failed",
    });
  }
};

export default authUser;
