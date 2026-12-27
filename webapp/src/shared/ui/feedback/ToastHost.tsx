import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import type { ReactElement } from 'react';

import { useI18n } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';

import { Icon } from '../primitives/Icon';
import { dismissToast, useToasts } from './toast';

const TONE = {
	success: { icon: CheckCircle2, tone: 'success' },
	error: { icon: XCircle, tone: 'danger' },
	info: { icon: Info, tone: 'area' },
} as const;

/**
 * ToastHost renders the visible toasts. Mount it once inside the Campfire overlay.
 */
export function ToastHost(): ReactElement {
	const { t } = useI18n();
	const toasts = useToasts();

	return (
		<div
			aria-live="polite"
			className="cf:pointer-events-none cf:fixed cf:end-5 cf:bottom-11 cf:z-[100001] cf:flex cf:flex-col cf:items-end cf:gap-2.5"
		>
			{toasts.map(item => (
				<div
					key={item.id}
					role={item.tone === 'error' ? 'alert' : 'status'}
					className={cn(
						'cf:pointer-events-auto cf:flex cf:max-w-[400px] cf:min-w-[300px] cf:items-start cf:gap-3 cf:rounded-xl cf:border cf:border-line-strong cf:bg-surface cf:px-3.5 cf:py-3 cf:text-ink cf:shadow-popover',
					)}
				>
					<span className="cf:flex cf:h-5 cf:items-center">
						<Icon icon={TONE[item.tone].icon} tone={TONE[item.tone].tone} size="md" />
					</span>
					<span className="cf:flex-1 cf:text-[13.5px] cf:font-bold" dir="auto">
						{item.message}
					</span>
					<button
						type="button"
						aria-label={t('common.close')}
						onClick={() => dismissToast(item.id)}
						className="cf:m-0 cf:grid cf:size-6 cf:cursor-pointer cf:appearance-none cf:place-items-center cf:rounded-md cf:border-0 cf:bg-transparent cf:p-0 cf:text-muted cf:hover:text-ink"
					>
						<Icon icon={X} size="sm" />
					</button>
				</div>
			))}
		</div>
	);
}
