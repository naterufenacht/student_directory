export const validateStudent = (req, res, next) => {
  const { username, course, module } = req.body;

  if (!username || !course || !module) {
    return res.status(400).json({
      status: "error",
      message: "Missing required fields"
    });
  }

  next();
};