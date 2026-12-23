

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dlt/guide/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/3.BNOjhCP_.js","_app/immutable/chunks/BB7tG1an.js"];
export const stylesheets = ["_app/immutable/assets/3.um245j6K.css"];
export const fonts = [];
