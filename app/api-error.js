class ApiError extends Error {
    constructor(statusCode, message) {
        super(message); // Đảm bảo có message ở đây
        this.statusCode = statusCode;
    }
}

module.exports = ApiError;