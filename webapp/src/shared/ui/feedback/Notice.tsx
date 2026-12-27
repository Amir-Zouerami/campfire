import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

import { Text } from '../layout/Text';
import { Icon } from '../primitives/Icon';

const TONE = {
	info: { box: 'cf:bg-info-soft cf:text-info-ink', icon: Info, iconTone: 'inherit' },
	success: { box: 'cf:bg-ok-soft cf:text-ok-ink', icon: CheckCircle2, iconTone: 'inherit' },
	warning: { box: 'cf:bg-warn-soft cf:text-warn-ink', icon: AlertTriangle, iconTone: 'inherit' },
	danger: { box: 'cf:bg-danger-soft cf:text-danger-ink', icon: XCircle, iconTone: 'inherit' },
} as const;

type NoticeProps = {
	readonly tone?: keyof typeof TONE;
	readonly title?: string;
	readonly children?: ReactNode;
	/** Trailing action such as a retry button. */
	readonly action?: ReactNode;
};

/**
 * Notice is an inline message about the state of the surrounding content.
 */
export function Notice(props: NoticeProps): ReactElement {
	const tone = TONE[props.tone ?? 'info'];

	return (
		<div
			role={props.tone === 'danger' || props.tone === 'warning' ? 'alert' : 'status'}
			className={cn('cf:flex cf:items-start cf:gap-3 cf:rounded-xl cf:px-3.5 cf:py-3', tone.box)}
		>
			<span className="cf:flex cf:h-5 cf:items-center">
				<Icon icon={tone.icon} size="md" tone={tone.iconTone} />
			</span>
			<div className="cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:gap-0.5">
				{props.title !== undefined && (
					<Text weight="bold" tone="inherit">
						{props.title}
					</Text>
				)}
				{props.children !== undefined && (
					<Text as="div" size="md" tone="inherit">
						{props.children}
					</Text>
				)}
			</div>
			{props.action}
		</div>
	);
}
