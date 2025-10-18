import bcrypt from "bcrypt";

export async function hashpassword(pass) {
  const paahashed = await bcrypt.hashSync(pass, 10);
  return paahashed;
}

export async function compare(passformuser, passhasheddb) {
  const result = await bcrypt.compareSync(passformuser, passhasheddb);
  return result;
}
