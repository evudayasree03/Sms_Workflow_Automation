

export const index = 8;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/login/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/8.B2a1_civ.js","_app/immutable/chunks/BB7tG1an.js","_app/immutable/chunks/o7IGELMQ.js"];
export const stylesheets = ["_app/immutable/assets/Input.DyWtfIOK.css","_app/immutable/assets/8.BwPTN8hh.css"];
export const fonts = [];
