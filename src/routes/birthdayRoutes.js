const express = require('express');
const router = express.Router();
const BirthdayController = require('../controllers/birthdayController');
const authMiddleware = require('../helpers/authMiddleware');
const { validateBody } = require('../helpers/validationMiddleware');

router.use(authMiddleware); // Tất cả các chức năng sinh nhật đều cần đăng nhập

router.get('/', BirthdayController.showDashboard);
router.get('/add', BirthdayController.renderAddForm);
router.post('/add', validateBody('birthday'), BirthdayController.handleAdd);
router.get('/edit/:id', BirthdayController.renderEditForm);
router.post('/edit/:id', validateBody('birthday'), BirthdayController.handleEdit);
router.get('/delete/:id', BirthdayController.handleDelete);

module.exports = router;