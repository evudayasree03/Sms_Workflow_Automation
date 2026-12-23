

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.Bcvs9b6N.js","_app/immutable/chunks/BB7tG1an.js"];
export const stylesheets = ["_app/immutable/assets/0.CzqeyyB8.css"];
export const fonts = [];
