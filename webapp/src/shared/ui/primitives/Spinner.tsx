import { LoaderCircle } from 'lucide-react';
import type { ReactElement } from 'react';

import { cn } from '@/shared/lib/cn';

type SpinnerProps = {
	readonly size?: 'sm' | 'md' | 'lg';
	/** Accessible label announced to assistive technology. */
	readonly label?: string;
	/** Takes the surrounding text colour instead of the accent (inside buttons). */
	readonly inherit?: boolean;
};

const SIZE_CLASS = { sm: 'cf:size-4', md: 'cf:size-5', lg: 'cf:size-8' } as const;

/**
 * Spinner indicates indeterminate progress.
 */
export function Spinner(props: SpinnerProps): ReactElement {
	return (
		<span role="status" className="cf:inline-flex">
			<LoaderCircle
				aria-hidden="true"
				className={cn('cf:animate-spin', props.inherit !== true && 'cf:text-accent', SIZE_CLASS[props.size ?? 'md'])}
			/>
			{props.label !== undefined && <span className="cf:sr-only">{props.label}</span>}
		</span>
	);
}
