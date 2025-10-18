import { pathImage } from "../utilizes/basePathImage.js";
import { client_S3 } from "../config/S3awsconfg.js";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { error } from "console";
import { readImagefilebuffer } from "../utilizes/readfilebuffer.js";

export async function uploadImageURL(imagename) {
  try {
    const imagepath = pathImage(imagename);
    console.log("path:" + imagename);
    const bufferdata = await readImagefilebuffer(imagepath);
    const command = new PutObjectCommand({
      Bucket: "txstproject",
      Key: imagename,
      Body: bufferdata,
      ContentType: "image/jpeg",
    });

    await client_S3.send(command);
    let urlimage = `https://${process.env.AWS_BUKET_NAMETEST}.s3.${process.env.AWS_REGION}.amazonaws.com/${imagename}`;
    console.log("url mage:" + urlimage);
    return urlimage;
  } catch (err) {
    console.error("Upload Error:", err);
    throw err;
  }
}
