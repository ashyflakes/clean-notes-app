import { useEffect, useState } from 'react';

/**
 * Возвращает текущий timestamp и обновляет его каждые `intervalMs` мс.
 * Полезно для относительного времени, таймеров и т.п.
 */
export function useCurrentTime(intervalMs = 60_000): number {
	const [now, setNow] = useState(() => Date.now());

	useEffect(() => {
		const id = setInterval(() => setNow(Date.now()), intervalMs);
		return () => clearInterval(id);
	}, [intervalMs]);

	return now;
}
