<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let title = $state(form?.title ?? '');
	let description = $state(form?.description ?? '');
	let dueDate = $state(form?.dueDateStr ?? '');
</script>

<div class="space-y-8">
	<!-- Add Task Form -->
	<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
		<h2 class="text-lg font-semibold text-gray-900 mb-4">Add New Task</h2>
		<form method="POST" action="?/addTask" use:enhance class="space-y-4">
			<div>
				<label for="title" class="block text-sm font-medium text-gray-700 mb-1">Title</label>
				<input
					type="text"
					id="title"
					name="title"
					bind:value={title}
					required
					placeholder="What needs to be done?"
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
				/>
			</div>
			<div>
				<label for="description" class="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
				<textarea
					id="description"
					name="description"
					bind:value={description}
					rows="2"
					placeholder="Add details..."
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
				></textarea>
			</div>
			<div>
				<label for="dueDate" class="block text-sm font-medium text-gray-700 mb-1">Due Date (optional)</label>
				<input
					type="date"
					id="dueDate"
					name="dueDate"
					bind:value={dueDate}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
				/>
			</div>
			{#if form?.error}
				<p class="text-sm text-red-600">{form.error}</p>
			{/if}
			<button
				type="submit"
				class="w-full sm:w-auto px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition"
			>
				Add Task
			</button>
		</form>
	</div>

	<!-- Task List -->
	<div>
		<h2 class="text-lg font-semibold text-gray-900 mb-4">Tasks</h2>
		{#if data.tasks.length === 0}
			<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
				<p class="text-gray-500">No tasks yet. Add one above!</p>
			</div>
		{:else}
			<div class="space-y-3">
				{#each data.tasks as task}
					<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition">
						<div class="flex items-start justify-between gap-4">
							<div class="flex-1 min-w-0">
								<h3 class="font-medium text-gray-900">{task.title}</h3>
								{#if task.description}
									<p class="mt-1 text-sm text-gray-500 line-clamp-2">{task.description}</p>
								{/if}
								{#if task.dueDate}
									<p class="mt-2 text-sm text-gray-400">
										Due: {new Date(task.dueDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
									</p>
								{/if}
							</div>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
