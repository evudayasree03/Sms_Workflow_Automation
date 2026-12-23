

export const index = 9;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/onboarding/created/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/9.BFcUbkH4.js","_app/immutable/chunks/BB7tG1an.js"];
export const stylesheets = ["_app/immutable/assets/9.l9EZQF9n.css"];
export const fonts = [];
