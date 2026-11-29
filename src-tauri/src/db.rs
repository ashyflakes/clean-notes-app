use rusqlite::Connection;
use std::{path::Path, sync::Mutex};

/// Общее состояние базы данных приложения.
pub struct Database(pub Mutex<Connection>);

impl Database {
    /// Открывает SQLite или создаёт новую БД.
    pub fn open(path: &Path) -> rusqlite::Result<Self> {
        let conn = Connection::open(path)?;

        // Создаём таблицу, если она ещё отсутствует.
        conn.execute_batch(
            "
            CREATE TABLE IF NOT EXISTS notes (
                id TEXT PRIMARY KEY NOT NULL,
                title TEXT NOT NULL,
                content TEXT NOT NULL,
                tags TEXT NOT NULL DEFAULT '[]',
                formatting TEXT NOT NULL DEFAULT '{}',
                is_pinned INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                updated_at TEXT
            );
            ",
        )?;

        Ok(Self(Mutex::new(conn)))
    }
}
