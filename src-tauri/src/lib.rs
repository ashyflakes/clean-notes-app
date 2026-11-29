mod commands;
mod db;
mod models;

use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            // Получаем директорию данных приложения.
            let app_data_dir = app.path().app_data_dir()?;

            // Создаём директорию, если её ещё нет.
            std::fs::create_dir_all(&app_data_dir)?;

            // Путь к SQLite-файлу.
            let db_path = app_data_dir.join("clean-notes.sqlite3");

            println!("SQLite database: {}", db_path.display());

            // Открываем базу данных.
            let database = db::Database::open(&db_path)?;

            // Регистрируем БД в состоянии Tauri.
            app.manage(database);

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::notes::list_notes,
            commands::notes::save_note,
            commands::notes::delete_note,
            commands::notes::toggle_pin,
        ])
        .run(tauri::generate_context!())
        .expect("Failed to run Tauri application");
}
