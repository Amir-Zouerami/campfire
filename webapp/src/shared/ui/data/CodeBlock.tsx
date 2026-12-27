import type { ReactElement } from 'react';

type CodeBlockProps = {
	readonly children: string;
};

/**
 * CodeBlock shows a short snippet (JSON, a command) in a scrollable, always left-to-right box.
 */
export function CodeBlock(props: CodeBlockProps): ReactElement {
	return (
		<pre
			dir="ltr"
			className="cf:m-0 cf:overflow-x-auto cf:rounded-[10px] cf:bg-sunken cf:px-4 cf:py-3.5 cf:text-start cf:text-[12.5px] cf:leading-[1.7] cf:text-ink"
		>
			{props.children}
		</pre>
	);
}
