const { AuthService } = require('../services/authService');

class AuthController {
    static renderRegister(req, res) {
        res.render('main', { view: 'register', error: null });
    }

    static async handleRegister(req, res) {
        try {
            const { username, email, password } = req.body;
            await AuthService.register(username, email, password);
            res.redirect('/auth/login');
        } catch (err) {
            res.render('main', { view: 'register', error: err.message });
        }
    }

    static renderLogin(req, res) {
        res.render('main', { view: 'login', error: null });
    }

    static async handleLogin(req, res) {
        try {
            const { email, password } = req.body;
            const { token } = await AuthService.login(email, password);
            
            // Thiết lập lưu Token an toàn qua cookie HttpOnly
            res.cookie('token', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
            res.redirect('/');
        } catch (err) {
            res.render('main', { view: 'login', error: err.message });
        }
    }

    static handleLogout(req, res) {
        res.clearCookie('token');
        res.redirect('/auth/login');
    }
}

module.exports = AuthController;