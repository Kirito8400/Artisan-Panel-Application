import { Prisma } from '@prisma/client';
const { PrismaClientKnownRequestError, PrismaClientValidationError } = Prisma;

// Custom error class for API errors
export class APIError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.name = this.constructor.name;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

// Async error wrapper to catch async errors
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Handle Prisma errors
const handlePrismaError = (error) => {
  let message = 'Database operation failed';
  let statusCode = 500;
  
  if (error instanceof PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        // Unique constraint violation
        const field = error.meta?.target?.[0] || 'field';
        message = `A record with this ${field} already exists`;
        statusCode = 409;
        break;
      case 'P2025':
        // Record not found
        message = 'Record not found';
        statusCode = 404;
        break;
      case 'P2003':
        // Foreign key constraint violation
        message = 'Related record not found';
        statusCode = 400;
        break;
      case 'P2014':
        // Required relation violation
        message = 'Invalid relation data provided';
        statusCode = 400;
        break;
      default:
        message = 'Database constraint violation';
        statusCode = 400;
    }
  } else if (error instanceof PrismaClientValidationError) {
    message = 'Invalid data provided';
    statusCode = 400;
  }
  
  return new APIError(message, statusCode);
};

// Handle different types of errors
const handleCastError = (error) => {
  const message = `Invalid ${error.path}: ${error.value}`;
  return new APIError(message, 400);
};

const handleValidationError = (error) => {
  const errors = Object.values(error.errors).map(val => val.message);
  const message = `Invalid input data: ${errors.join('. ')}`;
  return new APIError(message, 400);
};

const handleJWTError = () => {
  return new APIError('Invalid token. Please log in again', 401);
};

const handleJWTExpiredError = () => {
  return new APIError('Your token has expired. Please log in again', 401);
};

// Send error response in development
const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: 'error',
    error: err,
    message: err.message,
    stack: err.stack
  });
};

// Send error response in production
const sendErrorProd = (err, res) => {
  // Operational, trusted error: send message to client
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: 'error',
      message: err.message
    });
  } else {
    // Programming or other unknown error: don't leak error details
    console.error('ERROR:', err);
    
    res.status(500).json({
      status: 'error',
      message: 'Something went wrong!'
    });
  }
};

// Global error handling middleware
export const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  
  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else {
    let error = { ...err };
    error.message = err.message;
    
    // Handle specific error types
    if (err instanceof PrismaClientKnownRequestError || err instanceof PrismaClientValidationError) {
      error = handlePrismaError(err);
    } else if (err.name === 'CastError') {
      error = handleCastError(err);
    } else if (err.name === 'ValidationError') {
      error = handleValidationError(err);
    } else if (err.name === 'JsonWebTokenError') {
      error = handleJWTError();
    } else if (err.name === 'TokenExpiredError') {
      error = handleJWTExpiredError();
    }
    
    sendErrorProd(error, res);
  }
};

// 404 handler
export const notFoundHandler = (req, res, next) => {
  const err = new APIError(`Can't find ${req.originalUrl} on this server!`, 404);
  next(err);
};

// Request logging middleware
export const requestLogger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logLevel = res.statusCode >= 400 ? 'error' : 'info';
    
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`);
    
    if (logLevel === 'error') {
      console.error(`Error details: ${req.method} ${req.originalUrl} - Status: ${res.statusCode}`);
    }
  });
  
  next();
};

// Validation error formatter
export const formatValidationErrors = (errors) => {
  return errors.array().map(error => ({
    field: error.path || error.param,
    message: error.msg,
    value: error.value
  }));
};

// Rate limit error handler
export const rateLimitHandler = (req, res) => {
  res.status(429).json({
    status: 'error',
    message: 'Too many requests from this IP, please try again later.',
    retryAfter: Math.round(req.rateLimit.resetTime / 1000) || 1
  });
};

export default {
  APIError,
  asyncHandler,
  globalErrorHandler,
  notFoundHandler,
  requestLogger,
  formatValidationErrors,
  rateLimitHandler
};