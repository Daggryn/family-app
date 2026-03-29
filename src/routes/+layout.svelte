<script lang="ts">
	import '../app.css';
	let { children } = $props();
</script>

<div class="min-h-screen bg-gray-50">
	<header class="bg-white shadow-sm border-b border-gray-200">
		<div class="max-w-4xl mx-auto px-4 py-4">
			<h1 class="text-2xl font-bold text-gray-900">Family Tasks</h1>
		</div>
	</header>
	<main class="max-w-4xl mx-auto px-4 py-8">
		{@render children()}
	</main>
</div>
