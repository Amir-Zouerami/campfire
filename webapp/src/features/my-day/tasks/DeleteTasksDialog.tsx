import { useState } from 'react';
import type { ReactElement } from 'react';

import { useI18n } from '@/shared/i18n';
import { Button, Checkbox, DateField, Field, Grid, ListRow, ListRows, Modal, Notice, QueryView, Stack, Text, toast } from '@/shared/ui';

import { useMyTimeEntries } from '../time/time';
import { planCleanup } from './cleanup';
import { useMyTasks, useTaskMutations } from './tasks';

type DeleteTasksDialogProps = {
	readonly onClose: () => void;
};

/**
 * DeleteTasksDialog permanently deletes the user's tasks last updated in a date range. It shows
 * exactly which tasks will go before anything happens. Standup submissions are never touched.
 */
export function DeleteTasksDialog(props: DeleteTasksDialogProps): ReactElement {
	const { t, formatTimestamp } = useI18n();
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');
	const [includeTimeLogged, setIncludeTimeLogged] = useState(false);
	const tasks = useMyTasks(true);
	// Every entry the user ever logged, to know which tasks have time.
	const time = useMyTimeEntries('1970-01-01', '9999-12-31');
	const { remove } = useTaskMutations();

	const logged = new Set((time.data ?? []).map(entry => entry.taskId));
	const plan = planCleanup(tasks.data ?? [], logged, { startDate, endDate }, includeTimeLogged);
	const ready = tasks.data !== undefined && time.data !== undefined;
	const chosen = startDate !== '' && endDate !== '';
	const backwards = chosen && endDate < startDate;

	function deleteChosen(): void {
		remove.mutate(
			{ taskIds: plan.remove.map(task => task.id), includeTimeLogged },
			{
				onSuccess: result => {
					toast.success(t('myDay.tasks.cleanup.done', { count: result.deleted }));
					props.onClose();
				},
			},
		);
	}

	return (
		<Modal
			open
			size="md"
			title={t('myDay.tasks.cleanup.title')}
			description={t('myDay.tasks.cleanup.description')}
			onClose={props.onClose}
			footer={
				<>
					<Button variant="secondary" onClick={props.onClose} disabled={remove.isPending}>
						{t('common.cancel')}
					</Button>
					<Button variant="danger" loading={remove.isPending} disabled={!ready || plan.remove.length === 0} onClick={deleteChosen}>
						{t('myDay.tasks.cleanup.submit', { count: plan.remove.length })}
					</Button>
				</>
			}
		>
			<Stack gap={4}>
				<Grid columns={2}>
					<Field label={t('myDay.tasks.cleanup.from')}>
						<DateField value={startDate} onChange={setStartDate} />
					</Field>
					<Field label={t('myDay.tasks.cleanup.to')}>
						<DateField value={endDate} onChange={setEndDate} />
					</Field>
				</Grid>
				<Checkbox checked={includeTimeLogged} onChange={setIncludeTimeLogged} label={t('myDay.tasks.cleanup.includeTime')} />

				<QueryView query={tasks}>
					{() => (
						<QueryView query={time}>
							{() => {
								if (backwards) {
									return <Notice tone="warning">{t('myDay.tasks.cleanup.backwards')}</Notice>;
								}

								if (!chosen) {
									return <Text tone="muted">{t('myDay.tasks.cleanup.chooseDates')}</Text>;
								}

								return (
									<Stack gap={3}>
										{plan.withTime > 0 && (
											<Notice tone={includeTimeLogged ? 'danger' : 'info'}>
												{t(includeTimeLogged ? 'myDay.tasks.cleanup.timeDeleted' : 'myDay.tasks.cleanup.timeKept', {
													count: plan.withTime,
												})}
											</Notice>
										)}
										{plan.remove.length === 0 ? (
											<Text tone="muted">{t('myDay.tasks.cleanup.nothing')}</Text>
										) : (
											<ListRows scroll label={t('myDay.tasks.cleanup.title')}>
												{plan.remove.map(task => (
													<ListRow
														key={task.id}
														title={
															<Text userContent truncate weight="bold">
																{task.title}
															</Text>
														}
														trailing={formatTimestamp(task.updatedAt)}
													/>
												))}
											</ListRows>
										)}
									</Stack>
								);
							}}
						</QueryView>
					)}
				</QueryView>
			</Stack>
		</Modal>
	);
}
