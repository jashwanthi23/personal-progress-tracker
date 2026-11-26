import {
  NextFunction,
  Request,
  Response,
} from "express";
import { adminAuth } from "../config/firebaseAdmin";

export const authenticateFirebase = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authorizationHeader = req.headers.authorization;

    if (
      !authorizationHeader ||
      !authorizationHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        message: "Firebase ID token is required",
      });
    }

    const idToken = authorizationHeader.substring(
      "Bearer ".length
    );

    const decodedToken = await adminAuth.verifyIdToken(idToken);

    res.locals.firebaseUser = {
      uid: decodedToken.uid,
      email: decodedToken.email ?? null,
      name: decodedToken.name ?? null,
    };

    next();
  } catch (error: any) {
  console.error("Firebase authentication error:");
  console.error("Code:", error?.code);
  console.error("Message:", error?.message);

  return res.status(401).json({
    message: "Invalid or expired Firebase ID token",
    errorCode: error?.code,
  });
}
};