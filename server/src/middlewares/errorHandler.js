export const errorHandler = (err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    status: "error",
    message: err.message || "Terjadi kesalahan pada server.",
  });
};
