import { BrowserRouter } from 'react-router';
import type { ReactNode } from 'react';
import { IconContext } from '@phosphor-icons/react';
import { MantineProvider } from '@mantine/core';
import { ThemeProvider } from '@/contexts/Theme/ThemeContext.tsx';

type Props = { children?: ReactNode };

export default function Contexts({ children }: Props) {
	return (
		<BrowserRouter>
			<MantineProvider defaultColorScheme="light">
				<ThemeProvider>
					<IconContext value={{ size: 24 }}>{children}</IconContext>
				</ThemeProvider>
			</MantineProvider>
		</BrowserRouter>
	);
}
