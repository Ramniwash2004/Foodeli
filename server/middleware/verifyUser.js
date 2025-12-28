// import jwt from "jsonwebtoken";
// import { createError } from "../error.js";

// export const verifyToken = async (req, res, next) => {
//   try {
//     if(!req.headers.authorization){
//         return next(createError(401, "You are not authenticated"));
//     }
//     const token =req.headers.authorization.split(" ")[1];
//     if(!token){
//         return next(createError(401, "You are not authenticated"));
//     }
//     const decode =jwt.verify(token,process.env.JWT);
//     req.user=decode;
//     //after verification proceed to next middleware or controller
//     return next();
//   } catch (err) {
//     next(err);
//   }
// };
import jwt from "jsonwebtoken";
import { createError } from "../error.js";

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(createError(401, "Token missing or invalid"));
    }

    const token = authHeader.split(" ")[1];

    if (!token || token === "null" || token === "undefined") {
      return next(createError(401, "Token malformed"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (err) {
    return next(createError(401, err.message));
  }
};
