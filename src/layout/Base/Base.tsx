import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import '@/i18n/i18n.ts';
import Contexts from '@/contexts/Contexts/Contexts.tsx';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
	<React.StrictMode>
		<Contexts>
			<App />
		</Contexts>
	</React.StrictMode>,
);
