import './Nav.css';

import { motion } from 'motion/react';
import { type ReactNode } from 'react';

type Props = { children?: ReactNode };

export default function Nav({ children }: Props) {
	return (
		<motion.nav
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 1, type: 'spring' }}

			className="nav-topbar"
		>
			{children}
		</motion.nav>
	);
}
