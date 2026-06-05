const express = require("express");
const cors = require("cors");
const contactsRouter = require("./app/routes/contact.route");
const ApiError = require("./app/api-error"); // Đường dẫn này hoàn toàn chính xác với cấu trúc thư mục của bạn

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to contact book application." });
});

app.use("/api/contacts", contactsRouter);

// Handle 404 response (Bắt các URL không hợp lệ)
app.use((req, res, next) => {
    // Gọi next và truyền đối tượng ApiError vào
    return next(new ApiError(404, "Resource not found"));
});

// Middleware xử lý lỗi tập trung (BẮT BUỘC phải đủ 4 tham số: err, req, res, next)
app.use((err, req, res, next) => {
    // Đảm bảo dùng chung biến 'err' xuyên suốt để lấy thông tin
    return res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;