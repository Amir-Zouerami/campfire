import type { DateRange } from '@/shared/lib/date';
import { fromLocalDate } from '@/shared/lib/date';
import type { Task } from '@/shared/types/domain';

/**
 * CleanupPlan is what deleting a date range of tasks would do.
 */
export type CleanupPlan = {
	/** Tasks that will be deleted. */
	readonly remove: readonly Task[];
	/** How many tasks in the range have logged time, whether or not they will be deleted. */
	readonly withTime: number;
};

/**
 * planCleanup picks the tasks last updated inside the range (both days included). Tasks with
 * logged time are left out unless asked for, because their time is deleted with them.
 */
export function planCleanup(
	tasks: readonly Task[],
	loggedTaskIDs: ReadonlySet<string>,
	range: DateRange,
	includeTimeLogged: boolean,
): CleanupPlan {
	if (range.startDate === '' || range.endDate === '' || range.endDate < range.startDate) {
		return { remove: [], withTime: 0 };
	}

	// The day is taken in the browser's timezone, the same one the table's "Updated" column uses.
	const inRange = tasks.filter(task => {
		const updated = new Date(task.updatedAt);
		if (Number.isNaN(updated.getTime())) {
			return false;
		}

		const day = fromLocalDate(updated);

		return day >= range.startDate && day <= range.endDate;
	});

	return {
		remove: includeTimeLogged ? inRange : inRange.filter(task => !loggedTaskIDs.has(task.id)),
		withTime: inRange.filter(task => loggedTaskIDs.has(task.id)).length,
	};
}
