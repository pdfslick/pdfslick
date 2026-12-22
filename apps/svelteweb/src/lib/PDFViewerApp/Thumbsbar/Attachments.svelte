<script lang="ts">
	import { clsx } from 'clsx';
	import { pdfSlickStore, tab } from '#lib/store.js';
</script>

<div
	class={clsx('overflow-auto absolute inset-0', {
		invisible: $tab !== 'attachments'
	})}
>
	<div class="p-2 text-slate-700 text-sm">
		{#each Array.from($pdfSlickStore?.attachments ?? []) as [id, { filename, content }] (id)}
			<button
				class="w-full box-border rounded text-left hover:text-slate-900 p-1 hover:bg-slate-200"
				onclick={() => $pdfSlickStore?.pdfSlick?.openOrDownloadData(content, filename)}
			>
				{filename}
			</button>
		{/each}
	</div>
</div>
