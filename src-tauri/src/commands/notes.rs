use chrono::{SecondsFormat, Utc};
use rusqlite::params;
use tauri::State;
use uuid::Uuid;

use crate::db::Database;
use crate::models::note::{Note, NoteFormatting, SaveNoteInput};

/// Получение всех заметок.
#[tauri::command]
pub fn list_notes(db: State<'_, Database>) -> Result<Vec<Note>, String> {
    let conn = db.0.lock().map_err(|e| e.to_string())?;

    let mut statement = conn
        .prepare(
            "
            SELECT
                id,
                title,
                content,
                tags,
                formatting,
                is_pinned,
                created_at,
                updated_at
            FROM notes
            ORDER BY is_pinned DESC, created_at DESC
            ",
        )
        .map_err(|e| e.to_string())?;

    let rows = statement
        .query_map([], |row| {
            Ok((
                row.get::<_, String>(0)?,
                row.get::<_, String>(1)?,
                row.get::<_, String>(2)?,
                row.get::<_, String>(3)?,
                row.get::<_, String>(4)?,
                row.get::<_, i64>(5)?,
                row.get::<_, String>(6)?,
                row.get::<_, Option<String>>(7)?,
            ))
        })
        .map_err(|e| e.to_string())?;

    let mut notes = Vec::new();

    for row in rows {
        let (id, title, content, tags_json, formatting_json, is_pinned, created_at, updated_at) =
            row.map_err(|e| e.to_string())?;

        // Восстанавливаем массив тегов из JSON.
        let tags: Vec<String> = serde_json::from_str(&tags_json).map_err(|e| e.to_string())?;

        // Восстанавливаем настройки форматирования.
        let formatting: NoteFormatting =
            serde_json::from_str(&formatting_json).map_err(|e| e.to_string())?;

        notes.push(Note {
            id,
            title,
            content,
            tags,
            formatting,
            is_pinned: is_pinned != 0,
            created_at,
            updated_at,
        });
    }

    Ok(notes)
}

/// Создание или обновление заметки.
#[tauri::command]
pub fn save_note(input: SaveNoteInput, db: State<'_, Database>) -> Result<(), String> {
    let conn = db.0.lock().map_err(|e| e.to_string())?;

    // Если ID отсутствует, создаём новый UUID.
    let id = input.id.unwrap_or_else(|| Uuid::new_v4().to_string());

    let now = Utc::now().to_rfc3339_opts(SecondsFormat::Millis, true);

    // Сериализуем массив тегов.
    let tags = serde_json::to_string(&input.tags).map_err(|e| e.to_string())?;

    // Сериализуем форматирование.
    let formatting = serde_json::to_string(&input.formatting).map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO notes (
            id,
            title,
            content,
            tags,
            formatting,
            is_pinned,
            created_at,
            updated_at
        )
        VALUES (?1, ?2, ?3, ?4, ?5, 0, ?6, NULL)

        ON CONFLICT(id) DO UPDATE SET
            title = excluded.title,
            content = excluded.content,
            tags = excluded.tags,
            formatting = excluded.formatting,
            updated_at = excluded.created_at
        ",
        params![id, input.title, input.content, tags, formatting, now],
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}

/// Удаление незакреплённой заметки.
#[tauri::command]
pub fn delete_note(id: String, db: State<'_, Database>) -> Result<(), String> {
    let conn = db.0.lock().map_err(|e| e.to_string())?;

    let deleted = conn
        .execute(
            "
            DELETE FROM notes
            WHERE id = ?1 AND is_pinned = 0
            ",
            [&id],
        )
        .map_err(|e| e.to_string())?;

    if deleted == 0 {
        return Err("Заметка не найдена или закреплена".into());
    }

    Ok(())
}

/// Переключение закрепления заметки.
#[tauri::command]
pub fn toggle_pin(id: String, db: State<'_, Database>) -> Result<(), String> {
    let conn = db.0.lock().map_err(|e| e.to_string())?;

    let updated = conn
        .execute(
            "
            UPDATE notes
            SET is_pinned = CASE
                WHEN is_pinned = 0 THEN 1
                ELSE 0
            END
            WHERE id = ?1
            ",
            [&id],
        )
        .map_err(|e| e.to_string())?;

    if updated == 0 {
        return Err("Заметка не найдена".into());
    }

    Ok(())
}
