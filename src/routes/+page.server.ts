import prisma from '$lib/prisma';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const tasks = await prisma.task.findMany({
		orderBy: [
			{ dueDate: 'asc' },
			{ createdAt: 'desc' }
		]
	});
	return { tasks };
};

export const actions: Actions = {
	addTask: async ({ request }) => {
		const data = await request.formData();
		const title = data.get('title') as string;
		const description = data.get('description') as string | null;
		const dueDateStr = data.get('dueDate') as string;

		if (!title?.trim()) {
			return fail(400, { error: 'Title is required', title, description, dueDateStr });
		}

		const dueDate = dueDateStr ? new Date(dueDateStr) : null;

		await prisma.task.create({
			data: {
				title: title.trim(),
				description: description?.trim() || null,
				dueDate
			}
		});

		return { success: true };
	}
};
