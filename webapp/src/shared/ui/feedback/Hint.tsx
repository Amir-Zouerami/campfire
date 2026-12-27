import { Info } from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';

import { Icon } from '../primitives/Icon';

/**
 * Hint is a quiet one-line explanation inside a row or form: a small icon and muted text,
 * without the box a Notice draws. Use it for repeated or secondary information.
 */
export function Hint(props: { readonly children: ReactNode }): ReactElement {
	return (
		<span className="cf:flex cf:items-start cf:gap-1.5 cf:text-xs cf:text-subtle">
			<span className="cf:flex cf:h-[18px] cf:shrink-0 cf:items-center">
				<Icon icon={Info} size="xs" />
			</span>
			<span dir="auto">{props.children}</span>
		</span>
	);
}
