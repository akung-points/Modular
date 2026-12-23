const resSukses = (res, statusCode, message, data) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const resGagal = (res, statusCode, message) => {
  res.status(statusCode).json({
    success: true,
    message,
  });
};

export { resSukses, resGagal };
