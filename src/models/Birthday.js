const fs = require('fs');
const path = require('path');
const FILE_PATH = path.join(__dirname, '../../birthdays.json');

class Birthday {
    static readData() {
        if (!fs.existsSync(FILE_PATH)) fs.writeFileSync(FILE_PATH, JSON.stringify([]));
        const data = fs.readFileSync(FILE_PATH, 'utf-8');
        return JSON.parse(data || '[]');
    }

    static writeData(data) {
        fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
    }

    static async findByUserId(userId) {
        const all = this.readData();
        return all.filter(b => b.userId === userId);
    }

    static async findById(id) {
        const all = this.readData();
        return all.find(b => b.id === id) || null;
    }

    static async create(data) {
        const all = this.readData();
        const newBirthday = {
            id: Date.now().toString(),
            userId: data.userId,
            friendName: data.friendName,
            birthDate: data.birthDate
        };
        all.push(newBirthday);
        this.writeData(all);
        return newBirthday;
    }

    static async update(id, data) {
        const all = this.readData();
        const index = all.findIndex(b => b.id === id);
        if (index !== -1) {
            all[index].friendName = data.friendName;
            all[index].birthDate = data.birthDate;
            this.writeData(all);
            return all[index];
        }
        return null;
    }

    static async delete(id) {
        let all = this.readData();
        all = all.filter(b => b.id !== id);
        this.writeData(all);
        return true;
    }
}

module.exports = Birthday;