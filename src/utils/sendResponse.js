import express from "express";

const app = express();
app.use(express.json());

// ✅ Helper: Custom Response Formatter

export const sendResponse = (
  res,
  { success, statusCode, message, data = null }
) => {
  return res.status(statusCode).json({
    success,
    statusCode,
    message,
    data,
  });
};
