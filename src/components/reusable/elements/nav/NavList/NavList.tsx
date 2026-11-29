import type { ReactNode } from 'react';

import './NavList.css';

type Props = {
	children: ReactNode;
};

export default function NavList({ children }: Props): ReactNode {
	return <ul className="nav__list">{children}</ul>;
}
