export const STATUSES = ['applied', 'interview', 'offer', 'rejected'];

export const STATUS_LABELS = {
	applied: 'Applied',
	interview: 'Interviewing',
	offer: 'Offer',
	rejected: 'Rejected'
};




export function formatDate(iso) {
	if (!iso) return '';


	const [year, month, day] = iso.split('-').map(Number);
	const date = new Date(year, month - 1, day);
	return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}


export function byNewest(a, b) {
	return b.appliedOn.localeCompare(a.appliedOn);
}


export function countByStatus(applications) {
	const counts = Object.fromEntries(STATUSES.map((s) => [s, 0]));
	for (const application of applications) {
		if (counts[application.status] !== undefined) counts[application.status] += 1;
	}
	return counts;
}