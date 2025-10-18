import { error } from "console";
import path from "path";

export function pathImage(imagename) {
  try {
    const pathvalue = path.join(process.cwd(), "assets", "Images", imagename);
    return pathvalue;
  } catch (err) {
    throw error(err);
  }
}
