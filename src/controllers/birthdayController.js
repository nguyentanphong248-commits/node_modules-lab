const BirthdayService = require('../services/birthdayService');
const Birthday = require('../models/Birthday');

class BirthdayController {
    static async showDashboard(req, res) {
        const list = await BirthdayService.getListSorted(req.user.id);
        res.render('main', { view: 'home', list, error: null });
    }

    static renderAddForm(req, res) {
        res.render('main', { view: 'add', error: null, record: {} });
    }

    static async handleAdd(req, res) {
        try {
            const { friendName, birthDate } = req.body;
            await Birthday.create({ userId: req.user.id, friendName, birthDate });
            res.redirect('/');
        } catch (err) {
            res.render('main', { view: 'add', error: err.message, record: req.body });
        }
    }

    static async renderEditForm(req, res) {
        const record = await Birthday.findById(req.params.id);
        if (!record || record.userId !== req.user.id) return res.redirect('/');
        res.render('main', { view: 'edit', error: null, record });
    }

    static async handleEdit(req, res) {
        try {
            const { friendName, birthDate } = req.body;
            await Birthday.update(req.params.id, { friendName, birthDate });
            res.redirect('/');
        } catch (err) {
            res.render('main', { view: 'edit', error: err.message, record: { id: req.params.id, ...req.body } });
        }
    }

    static async handleDelete(req, res) {
        const record = await Birthday.findById(req.params.id);
        if (record && record.userId === req.user.id) {
            await Birthday.delete(req.params.id);
        }
        res.redirect('/');
    }
}

module.exports = BirthdayController;