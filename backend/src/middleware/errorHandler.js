export function notFoundHandler(req, res) {
  return res.status(404).json({ message: "Route not found" });
}

export function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === "ValidationError") {
    return res.status(400).json({ message: "Please provide valid user details" });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "An account with this email already exists" });
  }

  return res.status(500).json({ message: "Something went wrong" });
}
