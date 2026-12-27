import type { ReactElement, ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

/**
 * DescriptionItem is one term/detail pair.
 */
export type DescriptionItem = {
	readonly term: string;
	readonly detail: ReactNode;
};

type DescriptionListProps = {
	readonly items: readonly DescriptionItem[];
	/** A tighter, sunken variant for facts nested inside a list row. */
	readonly compact?: boolean;
};

/**
 * DescriptionList shows labelled facts in a ruled two-column list (leave details, audit entries).
 */
export function DescriptionList(props: DescriptionListProps): ReactElement {
	return (
		<dl
			className={cn(
				'cf:m-0 cf:grid cf:grid-cols-[minmax(120px,200px)_1fr]',
				props.compact === true && 'cf:mt-1.5 cf:rounded-lg cf:bg-sunken cf:px-3 cf:py-1',
			)}
		>
			{props.items.map(item => (
				<div key={item.term} className="cf:col-span-2 cf:grid cf:grid-cols-subgrid cf:border-b cf:border-line cf:py-2 cf:last:border-b-0">
					<dt className="cf:m-0 cf:text-[13.5px] cf:font-semibold cf:text-muted">{item.term}</dt>
					<dd className="cf:m-0 cf:min-w-0 cf:text-[13.5px] cf:text-ink">{item.detail}</dd>
				</div>
			))}
		</dl>
	);
}
