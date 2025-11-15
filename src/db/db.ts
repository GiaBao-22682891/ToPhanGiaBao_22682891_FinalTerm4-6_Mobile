import { Habit } from "@/types/Habit";
import { SQLiteDatabase } from "expo-sqlite"

export const initTable = async (db: SQLiteDatabase) => {
    //       // 1️⃣ Drop the old table (dangerous: deletes all data!)
    //   await db.execAsync(`DROP TABLE IF EXISTS Habits`);

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS Habits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        active INTEGER DEFAULT 1,
        done_today INTEGER DEFAULT 0,
        created_at INTEGER
        )
        `)
    await seedHabits(db)
}

const seedHabits = async (db: SQLiteDatabase) => {
    // Kiểm tra xem bảng có trống không
    const habits = await db.getAllAsync<Habit>(`SELECT * FROM Habits`);

    if (habits.length > 0) return; // Đã có dữ liệu → không seed nữa

    console.log("📌 Seeding sample habits...");

    const sample = [
        {
            title: "Uống 2 lít nước",
            description: "Giữ cơ thể đủ nước mỗi ngày",
            active: 1,
            done_today: 0,
            created_at: Date.now()
        },
        {
            title: "Đi bộ 15 phút",
            description: "Đi bộ buổi sáng hoặc buổi chiều",
            active: 1,
            done_today: 0,
            created_at: Date.now()
        },
        {
            title: "Đọc sách 10 phút",
            description: "Phát triển bản thân mỗi ngày",
            active: 1,
            done_today: 0,
            created_at: Date.now()
        }
    ];

    for (const item of sample) {
        await db.runAsync(
            `INSERT INTO Habits (title, description, active, done_today, created_at)
       VALUES (?, ?, ?, ?, ?)`,
            [
                item.title,
                item.description,
                item.active,
                item.done_today,
                item.created_at
            ]
        );
    }
}

// CREATE
export const saveHabit = async (db: SQLiteDatabase, data: Habit) => {
    await db.runAsync(
        `INSERT INTO Habits (title, description, active, done_today, created_at)
     VALUES (?, ?, ?, ?, ?)`,
        [
            data.title,
            data.description,
            data.active,
            data.done_today,
            Date.now(),
        ]
    );
};

//READ
export const getAllHabits = async (db: SQLiteDatabase, active: number) => {
    return await db.getAllAsync<Habit>(`SELECT * FROM Habits WHERE active = ?`,
        [active]
    )
        ;
};

export const getHabitById = async (db: SQLiteDatabase, id: number) => {
    return await db.getFirstAsync<Habit>(
        `SELECT * FROM Habits WHERE id = ?`,
        [id]
    );
};

// UPDATE
export const updateHabit = async (db: SQLiteDatabase, data: Habit) => {
    await db.runAsync(
        `UPDATE Habits 
     SET title = ?, description = ?, active = ?, done_today = ? 
     WHERE id = ?`,
        [
            data.title,
            data.description,
            data.active,
            data.done_today,
            data.id,
        ]
    );
};

export const setHabitDone = async (db: SQLiteDatabase, id: number) => {
    await db.runAsync(
        `UPDATE Habits SET done_today = 1 WHERE id = ?`,
        [id]
    );
}

// DELETE
export const deleteHabit = async (db: SQLiteDatabase, id: number) => {
    await db.runAsync(
        `UPDATE Habits SET active = 0 WHERE id = ?`,
        [id]
    );
};

export const restoreHabit = async (db: SQLiteDatabase, id: number) => {
    await db.runAsync(
        `UPDATE Habits SET active = 1 WHERE id = ?`,
        [id]
    );
};