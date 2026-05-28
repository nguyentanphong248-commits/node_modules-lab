const Joi = require('joi');

const schemas = {
    register: Joi.object({
        username: Joi.string().min(3).max(30).required().messages({
            'string.min': 'Họ tên tài khoản phải chứa ít nhất 3 ký tự.'
        }),
        email: Joi.string().email().required().messages({
            'string.email': 'Vui lòng nhập đúng định dạng Email.'
        }),
        password: Joi.string().min(6).required().messages({
            'string.min': 'Mật khẩu đăng nhập phải tối thiểu từ 6 ký tự.'
        })
    }),
    login: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    }),
    birthday: Joi.object({
        friendName: Joi.string().min(2).required().messages({
            'string.min': 'Tên bạn bè không được bỏ trống.'
        }),
        birthDate: Joi.date().max('now').required().messages({
            'date.max': 'Ngày tháng năm sinh không thể ở tương lai.'
        })
    })
};

const validateBody = (schemaName) => {
    return (req, res, next) => {
        const { error } = schemas[schemaName].validate(req.body, { abortEarly: false });
        if (!error) return next();

        // Thu thập các thông điệp lỗi của Joi gửi về View dưới dạng query error
        const msg = error.details.map(d => d.message).join(' | ');
        return res.render('main', { 
            view: req.path.includes('register') ? 'register' : req.path.includes('login') ? 'login' : 'add', 
            error: msg,
            record: req.body // Giữ lại data cũ cho form edit/add nếu lỗi
        });
    };
};

module.exports = { validateBody };