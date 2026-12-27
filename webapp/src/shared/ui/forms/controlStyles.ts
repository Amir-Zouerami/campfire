/**
 * CONTROL_CLASS is the single visual definition of a text-like form control: a filled field with
 * no resting border that gains an accent border and ring on focus (Lantern's field).
 * Every input, select, textarea, date and combobox shares it so they always match.
 */
export const CONTROL_CLASS = [
	'cf:block cf:w-full cf:min-h-[38px] cf:rounded-field cf:border cf:border-transparent cf:bg-sunken cf:px-3',
	'cf:text-[13.5px] cf:text-ink cf:placeholder:text-subtle cf:transition-[background-color,border-color,box-shadow]',
	'cf:hover:not-focus:not-disabled:bg-[color-mix(in_srgb,var(--cf-color-sunken)_82%,var(--cf-color-ink)_6%)]',
	'cf:focus:border-accent cf:focus:shadow-ring cf:focus:outline-none',
	'cf:disabled:cursor-not-allowed cf:disabled:opacity-55',
	'cf:aria-invalid:border-danger cf:aria-invalid:focus:shadow-ring-danger',
].join(' ');

/**
 * POPUP_CLASS styles floating panels (calendar, combobox list): Lantern's menu and popover.
 */
export const POPUP_CLASS = 'cf:rounded-xl cf:border cf:border-line-strong cf:bg-surface cf:p-1.5 cf:shadow-popover cf:text-ink';
