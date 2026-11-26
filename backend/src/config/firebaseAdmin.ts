import fs from "node:fs";
import path from "node:path";
import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const serviceAccountPath = path.resolve(
  process.cwd(),
  "serviceAccountKey.json"
);

const initializeFirebaseAdmin = () => {
  if (getApps().length > 0) {
    return;
  }

  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(
      fs.readFileSync(serviceAccountPath, "utf8")
    );

    initializeApp({
      credential: cert(serviceAccount),
    });

    return;
  }

  initializeApp({
    credential: applicationDefault(),
  });
};

initializeFirebaseAdmin();

export const adminAuth = getAuth();