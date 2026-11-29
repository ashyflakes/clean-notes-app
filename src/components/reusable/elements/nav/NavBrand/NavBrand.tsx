import './NavBrand.css';
import { useTranslation } from 'react-i18next';

export default function NavBrand() {
	const { t } = useTranslation();
	return <h1 className="nav-brand">{t('nav-logo')}</h1>;
}
