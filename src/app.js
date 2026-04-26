const express = require('express');
const session = require('express-session');
const logger = require('./middleware/loggerMiddleware');
const errorHandler = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// 1. Middleware cơ bản
app.use(express.json());
app.use(session({
    secret: 'web-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// 2. Middleware Logger (In METHOD và URL ra terminal)
app.use(logger);

// 3. TRANG MENU NHANH (Để bạn bấm link trực tiếp)
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; line-height: 1.6; padding: 20px;">
            <h1>Menu Kiểm Tra API - Bài TH9</h1>
            <p style="color: blue;">Trạng thái Server: <b>Đang hoạt động</b></p>
            <hr>
            <h3>Danh mục các API có thể bấm xem ngay (GET):</h3>
            <ul>
                <li><a href="/students" target="_blank">Xem danh sách sinh viên</a></li>
                <li><a href="/students/stats" target="_blank">Thống kê tổng quan</a></li>
                <li><a href="/students/stats/class" target="_blank">Thống kê theo lớp</a></li>
            </ul>
            
            <h3>Kiểm tra Đồng bộ & Bất đồng bộ:</h3>
            <ul>
                <li><a href="/heavy-sync" target="_blank">Chạy Heavy Sync (Chờ 3s - Chặn server)</a></li>
                <li><a href="/heavy-async" target="_blank">Chạy Heavy Async (Chờ 3s - Không chặn)</a></li>
            </ul>
            <hr>
            <p><i>Lưu ý: Nếu trình duyệt hiện "Unauthorized", bạn phải dùng Postman để Login (POST /login) trước.</i></p>
        </div>
    `);
});

// 4. Routes chính
app.use('/', authRoutes);
app.use('/students', studentRoutes);

// 5. Phần 4: API So sánh Đồng bộ & Bất đồng bộ
app.get('/heavy-sync', (req, res) => {
    console.log("--- Bắt đầu Sync Task ---");
    const start = Date.now();
    while (Date.now() - start < 3000) { 
        // Vòng lặp này làm đứng server trong 3 giây
    }
    console.log("--- Kết thúc Sync Task ---");
    res.json({ type: "Sync", message: "Hoàn thành sau 3 giây (Blocking)" });
});

app.get('/heavy-async', (req, res) => {
    console.log("--- Bắt đầu Async Task ---");
    setTimeout(() => {
        console.log("--- Kết thúc Async Task ---");
        res.json({ type: "Async", message: "Hoàn thành sau 3 giây (Non-blocking)" });
    }, 3000);
});

// 6. Middleware xử lý lỗi chung
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
    console.log(`Bấm Ctrl + Click vào link trên để mở Menu`);
    console.log(`=========================================`);
});
