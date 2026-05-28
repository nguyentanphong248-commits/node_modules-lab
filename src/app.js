const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const birthdayRoutes = require('./routes/birthdayRoutes');

const app = express();
const PORT = 3000;

// Cấu hình cơ bản nhận dữ liệu Body Request và Cookie
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Cấu hình thư mục chứa tài nguyên tĩnh public
app.use(express.static(path.join(__dirname, 'public')));

// Thiết lập View Engine EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Đăng ký phân phối định tuyến các Router
app.use('/auth', authRoutes);
app.use('/', birthdayRoutes);

// Kích hoạt lắng nghe cổng chạy server
app.listen(PORT, () => {
    console.log(`================================================================`);
    console.log(` Server đang chạy thành công tại: http://localhost:${PORT}`);
    console.log(` Hệ thống mã hóa: Bcrypt | Chứng thực: JWT Cookie`);
    console.log(` Bộ lọc kiểm soát dữ liệu đầu vào: Joi Validator Engine`);
    console.log(`================================================================`);
});