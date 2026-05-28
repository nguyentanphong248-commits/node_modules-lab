const Birthday = require('../models/Birthday');

class BirthdayService {
    static async getListSorted(userId) {
        const records = await Birthday.findByUserId(userId);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const processedList = records.map(item => {
            const bDate = new Date(item.birthDate);
            
            // 1. Tính toán số tuổi hiện tại của người đó
            let age = today.getFullYear() - bDate.getFullYear();
            
            // 2. Tính toán ngày sinh nhật tiếp theo trong năm nay
            let nextBirthday = new Date(today.getFullYear(), bDate.getMonth(), bDate.getDate());
            if (nextBirthday < today) {
                nextBirthday.setFullYear(today.getFullYear() + 1);
            }

            // Tính số ngày chờ đếm ngược còn lại
            const diffTime = nextBirthday - today;
            const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            return {
                ...item,
                age,
                daysRemaining: daysRemaining === 366 ? 0 : daysRemaining
            };
        });

        // 3. Thuật toán sắp xếp: Ai có ngày sinh nhật gần nhất (daysRemaining nhỏ nhất) đứng trước
        return processedList.sort((a, b) => a.daysRemaining - b.daysRemaining);
    }
}

module.exports = BirthdayService;