import { S3Client } from "@aws-sdk/client-s3";
import dotenv from "dotenv";
dotenv.config();
const client_S3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_USER_AC_KEY,
    secretAccessKey: process.env.AWS_USER_SC_KEY,
  },
});

export { client_S3 };
