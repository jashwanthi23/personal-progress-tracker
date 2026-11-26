import { Router } from "express";
import prisma from "../services/prisma";
import { authenticateFirebase } from "../middleware/authenticateFirebase";

const router = Router();

router.post("/", authenticateFirebase, async (req, res) => {
  try {
    const firebaseUser = res.locals.firebaseUser;

    const { displayName } = req.body;

    if (!firebaseUser?.uid || !firebaseUser?.email) {
      return res.status(400).json({
        message: "Firebase user information is incomplete",
      });
    }

    const user = await prisma.user.upsert({
      where: {
        firebaseUid: firebaseUser.uid,
      },
      update: {
        email: firebaseUser.email,
        displayName,
      },
      create: {
        firebaseUid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName,
      },
    });

    return res.status(200).json({
      message: "User synchronized successfully",
      user,
    });
  } catch (error) {
    console.error("User synchronization error:", error);

    return res.status(500).json({
      message: "Unable to synchronize user",
    });
  }
});

export default router;