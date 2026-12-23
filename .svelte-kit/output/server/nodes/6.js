

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/example/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/6.aJH4T-Qp.js","_app/immutable/chunks/BB7tG1an.js","_app/immutable/chunks/Cxt0DlA4.js"];
export const stylesheets = ["_app/immutable/assets/Tabs.CvtCoGUP.css"];
export const fonts = [];
