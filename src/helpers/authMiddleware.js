const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../services/authService');

module.exports = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.redirect('/auth/login');

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        res.locals.user = decoded; // Truyền dữ liệu User ra view EJS dùng chung
        next();
    } catch (err) {
        res.clearCookie('token');
        return res.redirect('/auth/login');
    }
};