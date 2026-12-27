import { Select as BaseSelect } from '@base-ui/react/select';
import { Check, ChevronDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { cn } from '@/shared/lib/cn';

import { usePortalContainer } from '../overlay/PortalContainer';
import { Icon } from '../primitives/Icon';
import { CONTROL_CLASS, POPUP_CLASS } from './controlStyles';
import { useFieldControl } from './Field';

/**
 * SelectOption is one choice in a Select.
 */
export type SelectOption = {
	readonly value: string;
	readonly label: string;
	readonly disabled?: boolean;
};

type SelectProps = {
	readonly value: string;
	readonly options: readonly SelectOption[];
	readonly onChange: (value: string) => void;
	readonly onBlur?: () => void;
	/** Shown as the empty first option; omit for selects that always have a value. */
	readonly placeholder?: string;
	readonly disabled?: boolean;
	readonly label?: string;
	/** A leading icon that says what the select is for when it has no visible label. */
	readonly icon?: LucideIcon;
	/** `auto` fits the longest option (toolbars); `full` fills its container (forms). */
	readonly width?: 'full' | 'auto';
};

/**
 * Select is a single-choice dropdown with a styled, keyboard-navigable list. Searchable or
 * remote option lists use Combobox instead.
 */
export function Select(props: SelectProps): ReactElement {
	const control = useFieldControl();
	const container = usePortalContainer();
	// An empty option stands in for "nothing chosen" and is what `placeholder` renders.
	const items: readonly SelectOption[] =
		props.placeholder === undefined ? props.options : [{ value: '', label: props.placeholder }, ...props.options];
	const showingPlaceholder = props.placeholder !== undefined && props.value === '';

	return (
		<div className={cn('cf:relative cf:min-w-0', props.width === 'auto' ? 'cf:w-auto cf:min-w-44' : 'cf:w-full')}>
			<BaseSelect.Root
				items={items.map(option => ({ value: option.value, label: option.label }))}
				value={props.value}
				disabled={props.disabled}
				onValueChange={value => props.onChange(String(value ?? ''))}
			>
				<BaseSelect.Trigger
					{...control}
					aria-label={props.label}
					onBlur={props.onBlur}
					className={cn(
						CONTROL_CLASS,
						'cf:flex cf:h-[38px] cf:cursor-pointer cf:items-center cf:justify-between cf:gap-2.5 cf:pe-3 cf:text-start cf:font-medium cf:data-popup-open:border-accent cf:data-popup-open:shadow-ring',
						props.icon !== undefined && 'cf:ps-9',
						showingPlaceholder && 'cf:text-subtle',
					)}
				>
					<BaseSelect.Value className="cf:min-w-0 cf:flex-1 cf:truncate" />
					<BaseSelect.Icon className="cf:grid cf:shrink-0 cf:place-items-center cf:text-muted cf:transition-transform cf:data-popup-open:rotate-180">
						<Icon icon={ChevronDown} size="sm" />
					</BaseSelect.Icon>
				</BaseSelect.Trigger>
				<BaseSelect.Portal container={container}>
					<BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={6} className="cf:z-[100000] cf:outline-none">
						<BaseSelect.Popup className={cn(POPUP_CLASS, 'cf:min-w-(--anchor-width) cf:max-w-(--available-width) cf:outline-none')}>
							<BaseSelect.List className="cf:max-h-[min(288px,var(--available-height))] cf:overflow-y-auto cf:outline-none">
								{items.map(option => (
									<BaseSelect.Item
										key={option.value}
										value={option.value}
										label={option.label}
										disabled={option.disabled}
										className="cf:flex cf:cursor-pointer cf:items-center cf:justify-between cf:gap-3 cf:rounded-lg cf:px-2.5 cf:py-2 cf:text-[13px] cf:font-semibold cf:outline-none cf:select-none cf:data-disabled:cursor-not-allowed cf:data-disabled:opacity-45 cf:data-highlighted:bg-sunken cf:data-selected:text-accent-ink"
									>
										<BaseSelect.ItemText className={cn('cf:min-w-0 cf:truncate', option.value === '' && 'cf:text-subtle')}>
											{option.label}
										</BaseSelect.ItemText>
										<BaseSelect.ItemIndicator className="cf:grid cf:shrink-0 cf:place-items-center cf:text-accent">
											<Icon icon={Check} size="sm" />
										</BaseSelect.ItemIndicator>
									</BaseSelect.Item>
								))}
							</BaseSelect.List>
						</BaseSelect.Popup>
					</BaseSelect.Positioner>
				</BaseSelect.Portal>
			</BaseSelect.Root>
			{props.icon !== undefined && (
				<span className="cf:pointer-events-none cf:absolute cf:inset-y-0 cf:start-3 cf:flex cf:items-center cf:text-muted">
					<Icon icon={props.icon} size="md" />
				</span>
			)}
		</div>
	);
}
