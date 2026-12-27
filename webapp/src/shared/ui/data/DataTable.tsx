import type { ReactElement, ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

/**
 * DataColumn describes one table column.
 */
export type DataColumn<Row> = {
	readonly key: string;
	readonly header: string;
	readonly render: (row: Row) => ReactNode;
	readonly align?: 'start' | 'end';
	/** Fixed width such as "112px"; other columns share the remaining space. */
	readonly width?: string;
};

type DataTableProps<Row> = {
	readonly columns: readonly DataColumn<Row>[];
	readonly rows: readonly Row[];
	readonly getRowKey: (row: Row) => string;
	/** Accessible table name. */
	readonly caption: string;
};

/**
 * DataTable is a semantic, scroll-safe table for records. It is kept visually light:
 * a rule under each row and small uppercase headers.
 */
export function DataTable<Row>(props: DataTableProps<Row>): ReactElement {
	return (
		<div className="cf:max-h-[max(320px,calc(100vh-390px))] cf:overflow-auto cf:rounded-xl cf:border cf:border-line">
			<table className="cf:w-full cf:border-collapse cf:text-[13.5px] cf:[&_tbody_tr:last-child_td]:border-b-0">
				<caption className="cf:sr-only">{props.caption}</caption>
				<thead>
					<tr>
						{props.columns.map(column => (
							<th
								key={column.key}
								scope="col"
								style={column.width === undefined ? undefined : { width: column.width }}
								className={cn(
									'cf:sticky cf:top-0 cf:z-10 cf:border-b cf:border-line cf:bg-surface cf:px-3.5 cf:py-2.5 cf:text-[10.5px] cf:font-bold cf:tracking-[0.07em] cf:whitespace-nowrap cf:text-muted cf:uppercase',
									column.align === 'end' ? 'cf:text-end' : 'cf:text-start',
								)}
							>
								{column.header}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{props.rows.map(row => (
						<tr key={props.getRowKey(row)} className="cf:hover:bg-[color-mix(in_srgb,var(--cf-color-sunken)_55%,transparent)]">
							{props.columns.map(column => (
								<td
									key={column.key}
									className={cn(
										'cf:border-b cf:border-line cf:px-3.5 cf:py-[11px] cf:align-middle',
										column.align === 'end' ? 'cf:text-end cf:tabular-nums' : 'cf:text-start',
									)}
								>
									{column.render(row)}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
