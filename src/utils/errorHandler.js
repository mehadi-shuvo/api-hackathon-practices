import express from "express";

const app = express();
app.use(express.json());

export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  sendResponse(res, {
    success: false,
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error",
  });
};
