import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import type { ReactElement } from 'react';

import { cn } from '@/shared/lib/cn';

import { useFieldControl } from './Field';

/**
 * ChoiceOption is one selectable choice.
 */
export type ChoiceOption = {
	readonly value: string;
	readonly label: string;
	readonly disabled?: boolean;
};

type ChoiceGroupProps = {
	readonly value: string;
	readonly options: readonly ChoiceOption[];
	readonly onChange: (value: string) => void;
	/** `buttons` are separate choices (Yes / No); `segmented` is one joined control (Full day / Half day / Hourly). */
	readonly variant?: 'buttons' | 'segmented';
	readonly label?: string;
	readonly disabled?: boolean;
};

/**
 * ChoiceGroup is a single-choice radio group with a button-like appearance.
 */
export function ChoiceGroup(props: ChoiceGroupProps): ReactElement {
	const control = useFieldControl();
	const segmented = props.variant === 'segmented';

	return (
		<RadioGroup
			value={props.value}
			disabled={props.disabled}
			aria-label={props.label}
			aria-describedby={control['aria-describedby']}
			onValueChange={value => props.onChange(String(value))}
			className={cn(
				'cf:flex cf:w-max cf:max-w-full cf:flex-wrap',
				segmented ? 'cf:gap-0.5 cf:rounded-[9px] cf:bg-sunken cf:p-[3px]' : 'cf:gap-1.5',
			)}
		>
			{props.options.map(option => (
				<Radio.Root
					key={option.value}
					value={option.value}
					disabled={option.disabled}
					className={cn(
						'cf:inline-flex cf:cursor-pointer cf:items-center cf:font-semibold cf:transition-all',
						'cf:focus-visible:outline-2 cf:focus-visible:outline-offset-2 cf:focus-visible:outline-accent cf:data-disabled:cursor-not-allowed cf:data-disabled:opacity-50',
						segmented
							? 'cf:rounded-[7px] cf:px-3.5 cf:py-1.5 cf:text-[12.5px] cf:text-muted cf:hover:text-ink cf:data-checked:bg-surface cf:data-checked:text-ink cf:data-checked:shadow-[0_1px_3px_rgb(0_0_0/0.25)]'
							: 'cf:h-8 cf:min-w-11 cf:justify-center cf:rounded-[9px] cf:border cf:border-line-strong cf:px-3.5 cf:text-[12.5px] cf:text-muted cf:hover:border-muted cf:hover:text-ink cf:data-checked:border-transparent cf:data-checked:bg-accent-soft cf:data-checked:text-accent-ink',
					)}
				>
					{option.label}
				</Radio.Root>
			))}
		</RadioGroup>
	);
}
