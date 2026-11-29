import './Hero.css';
import type { ReactNode } from 'react';

type Props = { children?: ReactNode };

export default function Hero({ children }: Props): ReactNode {
	return (
		<header id="hero" className="hero">
			{children}
		</header>
	);
}
