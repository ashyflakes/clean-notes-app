import type { Variants } from 'motion/react';

export const containerVariants: Variants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
	},
};

export const itemVariants: Variants = {
	hidden: {
		opacity: 0,
		y: 12,
		scale: 0.98,
	},
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.25, ease: 'easeOut' },
	},
	exit: {
		opacity: 0,
		scale: 0.98,
		transition: { duration: 0.2 },
	},
};
