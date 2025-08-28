import jwt from "jsonwebtoken";

// 1. Gunakan export default atau named export yang konsisten
export const isAuthenticated = async (req, res, next) => {
  try {
    // 2. Cek token dari header Authorization juga, bukan hanya cookies
    const token =
      req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - No token provided",
      });
    }

    // 3. jwt.verify bisa synchronous, tidak perlu await
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Kondisi ini tidak perlu karena jwt.verify akan throw error jika invalid
    // if (!decode) {
    //   return res.status(401).json({
    //     success: false,
    //     message: "Invalid token",
    //   });
    // }

    req.id = decode.userId;
    next();
  } catch (error) {
    // 5. Beri error message yang lebih spesifik
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
