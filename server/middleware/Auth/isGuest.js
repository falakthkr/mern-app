// check the user is is not authenticated
function isGuest(req, res, next) {
  try {
    let header = req.headers.authorization;
    let token = header && header.split(" ")[1].trim();
    console.log("guest triggered ", header);
    if (!token) return next();
    // else return res.status(403).json({ message: "You are already logged in" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export default isGuest;
