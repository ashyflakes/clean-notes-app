import 'modern-normalize/modern-normalize.css';
import '@fontsource-variable/inter';
import '@mantine/core/styles.css';

import './styles/Root.css';
import './styles/Base.css';
import './styles/App.css';
import Routing from '../../routing/Routing.tsx';

export default function App() {
	return <Routing />;
}
