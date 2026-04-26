// Middleware xử lý lỗi chung [cite: 40]
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: "Đã xảy ra lỗi hệ thống!",
        error: err.message
    });
};

module.exports = errorHandler;