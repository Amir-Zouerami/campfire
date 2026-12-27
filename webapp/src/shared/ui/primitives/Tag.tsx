import type { ReactElement, ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

const TONE_CLASS = {
	neutral: 'cf:bg-sunken cf:text-muted',
	accent: 'cf:bg-accent-soft cf:text-accent-ink',
	ok: 'cf:bg-ok-soft cf:text-ok-ink',
	warn: 'cf:bg-warn-soft cf:text-warn-ink',
	danger: 'cf:bg-danger-soft cf:text-danger-ink',
	blue: 'cf:bg-blue-soft cf:text-blue-ink',
	violet: 'cf:bg-violet-soft cf:text-violet-ink',
	teal: 'cf:bg-teal-soft cf:text-teal-ink',
	rose: 'cf:bg-rose-soft cf:text-rose-ink',
	flame: 'cf:bg-flame-soft cf:text-flame-ink',
} as const;

type TagProps = {
	readonly children: ReactNode;
	readonly tone?: keyof typeof TONE_CLASS;
};

/**
 * Tag is a compact label for categories (leave type, task status, role).
 */
export function Tag(props: TagProps): ReactElement {
	return (
		<span
			className={cn(
				'cf:inline-flex cf:h-[22px] cf:items-center cf:gap-1.5 cf:rounded-full cf:px-[9px] cf:text-[11.5px] cf:font-bold cf:whitespace-nowrap',
				TONE_CLASS[props.tone ?? 'neutral'],
			)}
		>
			{props.children}
		</span>
	);
}
