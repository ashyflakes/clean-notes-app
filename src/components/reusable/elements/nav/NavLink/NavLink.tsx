import { Link } from 'react-router';
import type { To } from 'react-router';
import './NavLink.css';
import type { ReactNode } from 'react';

type Props = {
	to: To;
	children?: ReactNode;
};

export default function NavLink({ to, children }: Props) {
	return (
		<Link className="nav__link" to={to} viewTransition>
			{children}
		</Link>
	);
}
