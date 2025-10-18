const jwttoheader = (req, res, next) => {
  const token = req.cookies.jwttoken;
  if (!token) {
    return res.sendStatus(401);
  }
  req.headers.authorization = `Bearer ${token}`;

  next();
};

export default jwttoheader;
