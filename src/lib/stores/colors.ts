import { writable } from 'svelte/store';

export const colors = writable({
	red: 128,
	green: 128,
	blue: 128
});
