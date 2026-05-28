const fs = require('fs');
const path = require('path');
const FILE_PATH = path.join(__dirname, '../../users.json');

class User {
    static readData() {
        if (!fs.existsSync(FILE_PATH)) fs.writeFileSync(FILE_PATH, JSON.stringify([]));
        const data = fs.readFileSync(FILE_PATH, 'utf-8');
        return JSON.parse(data || '[]');
    }

    static writeData(data) {
        fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
    }

    static async create(userData) {
        const users = this.readData();
        const newUser = {
            id: Date.now().toString(),
            username: userData.username,
            email: userData.email,
            password: userData.password
        };
        users.push(newUser);
        this.writeData(users);
        return newUser;
    }

    static async findByEmail(email) {
        const users = this.readData();
        return users.find(u => u.email === email) || null;
    }
}

module.exports = User;