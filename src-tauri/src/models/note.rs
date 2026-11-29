use serde::{Deserialize, Serialize};

/// Форматирование содержимого заметки.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct NoteFormatting {
    pub bold: bool,
    pub italic: bool,
    pub underline: bool,
}

/// Полноценная заметка.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Note {
    pub id: String,
    pub title: String,
    pub content: String,
    pub tags: Vec<String>,
    pub formatting: NoteFormatting,

    #[serde(default)]
    pub is_pinned: bool,

    pub created_at: String,

    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub updated_at: Option<String>,
}

/// Данные, необходимые для создания или обновления заметки.
#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SaveNoteInput {
    pub id: Option<String>,
    pub title: String,
    pub content: String,
    pub tags: Vec<String>,
    pub formatting: NoteFormatting,
}
