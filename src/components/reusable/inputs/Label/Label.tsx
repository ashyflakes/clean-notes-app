import type { LabelHTMLAttributes, ReactNode } from 'react';

interface LabelProps extends Omit<
	LabelHTMLAttributes<HTMLLabelElement>,
	'htmlFor'
> {
	id: string;
	children: ReactNode;
}

export default function Label({ id, children, ...rest }: LabelProps) {
	return (
		<label htmlFor={id} {...rest}>
			{children}
		</label>
	);
}
