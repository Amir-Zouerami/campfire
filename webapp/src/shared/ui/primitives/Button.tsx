import type { LucideIcon } from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

import { Icon } from './Icon';
import { Spinner } from './Spinner';

const VARIANT_CLASS = {
	primary:
		'cf:border-transparent cf:bg-[linear-gradient(135deg,var(--cf-color-send-a),var(--cf-color-send-b))] cf:text-white cf:shadow-[0_6px_18px_color-mix(in_srgb,var(--cf-color-send-a)_35%,transparent)] cf:hover:-translate-y-px cf:hover:brightness-110 cf:active:translate-y-0',
	secondary: 'cf:bg-transparent cf:text-ink cf:border-line-strong cf:hover:bg-sunken',
	ghost: 'cf:bg-transparent cf:text-muted cf:border-transparent cf:hover:text-ink',
	danger:
		'cf:bg-transparent cf:text-danger cf:border-[color-mix(in_srgb,var(--cf-color-danger)_45%,transparent)] cf:hover:bg-[color-mix(in_srgb,var(--cf-color-danger)_12%,transparent)]',
} as const;

const SIZE_CLASS = {
	sm: 'cf:h-[30px] cf:px-[11px] cf:text-xs',
	md: 'cf:h-9 cf:px-4 cf:text-[13px]',
} as const;

export type ButtonProps = {
	readonly children?: ReactNode;
	readonly variant?: keyof typeof VARIANT_CLASS;
	readonly size?: keyof typeof SIZE_CLASS;
	readonly icon?: LucideIcon;
	readonly loading?: boolean;
	readonly disabled?: boolean;
	readonly type?: 'button' | 'submit' | 'reset';
	readonly onClick?: () => void;
	readonly fullWidth?: boolean;
};

/**
 * Button is Campfire's single action control.
 */
export function Button(props: ButtonProps): ReactElement {
	const isDisabled = props.disabled === true || props.loading === true;

	return (
		<button
			type={props.type ?? 'button'}
			disabled={isDisabled}
			aria-busy={props.loading === true ? true : undefined}
			onClick={props.onClick}
			className={cn(
				'cf:inline-flex cf:shrink-0 cf:cursor-pointer cf:items-center cf:leading-none cf:justify-center cf:gap-2 cf:rounded-control cf:border cf:font-bold cf:whitespace-nowrap cf:transition-all',
				'cf:focus-visible:outline-2 cf:focus-visible:outline-offset-2 cf:focus-visible:outline-accent',
				'cf:disabled:cursor-not-allowed cf:disabled:pointer-events-none cf:disabled:opacity-45',
				VARIANT_CLASS[props.variant ?? 'primary'],
				SIZE_CLASS[props.size ?? 'md'],
				props.fullWidth === true && 'cf:w-full',
			)}
		>
			{props.loading === true ? <Spinner size="sm" inherit /> : props.icon !== undefined && <Icon icon={props.icon} size="sm" />}
			{props.children}
		</button>
	);
}
