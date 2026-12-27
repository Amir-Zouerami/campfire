import type { ReactElement, ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

const LEVEL_CLASS = {
	1: 'cf:text-[26px] cf:font-extrabold cf:tracking-[-0.025em] cf:leading-tight',
	2: 'cf:text-lg cf:font-extrabold cf:tracking-[-0.01em] cf:leading-snug',
	3: 'cf:text-[15px] cf:font-extrabold cf:tracking-[-0.01em] cf:leading-snug',
	4: 'cf:text-[13.5px] cf:font-bold cf:leading-snug',
} as const;

type HeadingProps = {
	readonly level: keyof typeof LEVEL_CLASS;
	readonly children?: ReactNode;
};

/**
 * Heading renders a semantic heading with Campfire's type scale.
 */
export function Heading(props: HeadingProps): ReactElement {
	const Element = `h${props.level}` as const;

	return <Element className={cn('cf:m-0 cf:text-ink', LEVEL_CLASS[props.level])}>{props.children}</Element>;
}
