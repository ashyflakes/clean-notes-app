import './NavLogo.css';

import { Link } from 'react-router';
import NotesIcon from '../../../svg/NotesIcon/NotesIcon.tsx';
import NavBrand from '../NavBrand/NavBrand.tsx';

export default function NavLogo() {
	return (
		<Link to="/" className="nav-logo">
			<NotesIcon />
			<NavBrand />
		</Link>
	);
}
