import fs from "fs";

export async function readImagefilebuffer(path) {
  const Bufferdata = await fs.promises.readFile(path);
  return Bufferdata;
}
