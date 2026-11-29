import { useEffect, useState } from 'react';

/**
 * Хук для синхронизации состояния с `localStorage`.
 *
 * @remarks
 * При инициализации хук пытается прочитать значение по указанному ключу `key`
 * из `localStorage` и распарсить его через `JSON.parse`. Если значение
 * отсутствует или его не удалось распарсить, используется `initial`.
 *
 * При каждом изменении `value` (или `key`) новое значение сериализуется
 * через `JSON.stringify` и сохраняется в `localStorage` под тем же ключом.
 *
 * Возвращаемый сеттер работает как стандартный `setState` из React:
 * принимает новое значение или функцию-обновитель.
 *
 * @typeParam T - Тип сохраняемого значения. Должен быть сериализуемым в JSON.
 *
 * @param key - Ключ, под которым значение хранится в `localStorage`.
 * @param initial - Начальное значение, используемое, если в `localStorage`
 *                  ничего нет или данные повреждены.
 *
 * @returns Кортеж `[value, setValue]`:
 * - `value` — текущее значение типа `T`;
 * - `setValue` — функция для обновления значения (аналогична `setState`).
 *
 * @example
 * ```tsx
 * function Settings() {
 *   const [volume, setVolume] = useLocalStorage<number>('volume', 50);
 *
 *   return (
 *     <input
 *       type="range"
 *       value={volume}
 *       onChange={(e) => setVolume(Number(e.target.value))}
 *     />
 *   );
 * }
 * ```
 */
export function useLocalStorage<T>(key: string, initial: T) {
	const [value, setValue] = useState<T>(() => {
		try {
			const raw = localStorage.getItem(key);
			return raw ? (JSON.parse(raw) as T) : initial;
		} catch {
			return initial;
		}
	});

	useEffect(() => {
		localStorage.setItem(key, JSON.stringify(value));
	}, [key, value]);

	return [value, setValue] as const;
}
