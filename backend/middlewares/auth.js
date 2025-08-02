
import jwt from "jsonwebtoken";

const verifyJWT = async (req, res, next) => {
  try {
    const token =
      req.cookies?.tempToken || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized request",
      });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    

    if (!decodedToken) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized User request",
      });
    }

    req.user = decodedToken;
    next();
  } catch (error) {
    console.log("Invalid Access Token", error);
  }
};

export default verifyJWT;