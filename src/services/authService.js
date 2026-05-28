const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'DONG_A_UNIVERSITY_SECRET_KEY_2026';

class AuthService {
    static async register(username, email, password) {
        const checkUser = await User.findByEmail(email);
        if (checkUser) throw new Error('Email này đã được đăng ký sử dụng!');

        // Mã hóa mật khẩu an toàn với bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);
        return await User.create({ username, email, password: hashedPassword });
    }

    static async login(email, password) {
        const user = await User.findByEmail(email);
        if (!user) throw new Error('Tài khoản Email hoặc mật khẩu không chính xác!');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error('Tài khoản Email hoặc mật khẩu không chính xác!');

        // Ký JSON Web Token (JWT)
        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1d' });
        return { token, user };
    }
}

module.exports = { AuthService, JWT_SECRET };