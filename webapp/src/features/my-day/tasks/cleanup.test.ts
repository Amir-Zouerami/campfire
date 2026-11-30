import { describe, expect, it } from 'vitest';

import type { Task } from '@/shared/types/domain';

import { planCleanup } from './cleanup';

function task(id: string, updatedAt: string): Task {
	return {
		id,
		workspaceId: 'w',
		userId: 'u',
		sourceSubmissionId: '',
		sourceAnswerId: '',
		title: id,
		description: '',
		projectId: '',
		categoryId: '',
		status: 'active',
		boardUrl: '',
		createdBy: '',
		createdAt: '',
		updatedAt,
		completedAt: '',
	};
}

// Local-time strings (no zone suffix), so the expected days hold in any test timezone.
const tasks = [
	task('before', '2026-09-30T23:59:00'),
	task('first', '2026-10-01T00:00:00'),
	task('last', '2026-10-31T23:59:00'),
	task('after', '2026-11-01T00:00:00'),
];

const range = { startDate: '2026-10-01', endDate: '2026-10-31' };

describe('task cleanup plan', () => {
	it('takes tasks last updated on a day inside the range, both ends included', () => {
		expect(planCleanup(tasks, new Set(), range, false).remove.map(item => item.id)).toEqual(['first', 'last']);
	});

	it('keeps tasks with logged time unless they are asked for', () => {
		const logged = new Set(['first']);

		expect(planCleanup(tasks, logged, range, false)).toMatchObject({ remove: [{ id: 'last' }], withTime: 1 });
		expect(planCleanup(tasks, logged, range, true).remove.map(item => item.id)).toEqual(['first', 'last']);
	});

	it('selects nothing until the range is complete and in order', () => {
		expect(planCleanup(tasks, new Set(), { startDate: '', endDate: '2026-10-31' }, true).remove).toEqual([]);
		expect(planCleanup(tasks, new Set(), { startDate: '2026-11-02', endDate: '2026-10-01' }, true).remove).toEqual([]);
	});
});
