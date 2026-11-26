import fs from "node:fs";
import path from "node:path";

import {
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";

const serviceAccountPath = path.resolve(
  process.cwd(),
  "serviceAccountKey.json"
);

if (getApps().length === 0) {
  // Render / production environment
  if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  ) {
    initializeApp({
      credential: cert({
        projectId:
          process.env.FIREBASE_PROJECT_ID,

        clientEmail:
          process.env.FIREBASE_CLIENT_EMAIL,

        privateKey:
          process.env.FIREBASE_PRIVATE_KEY.replace(
            /\\n/g,
            "\n"
          ),
      }),

      projectId:
        process.env.FIREBASE_PROJECT_ID,
    });
  }

  // Local development
  else if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(
      fs.readFileSync(
        serviceAccountPath,
        "utf8"
      )
    );

    initializeApp({
      credential: cert(serviceAccount),
      projectId: serviceAccount.project_id,
    });
  }

  // Nothing configured
  else {
    throw new Error(
      "Firebase Admin credentials are not configured."
    );
  }
}

export const adminAuth = getAuth();