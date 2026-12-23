

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/onboarding/org/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/10.DmBaMzFO.js","_app/immutable/chunks/BB7tG1an.js","_app/immutable/chunks/o7IGELMQ.js","_app/immutable/chunks/DVVqtiGl.js"];
export const stylesheets = ["_app/immutable/assets/Input.DyWtfIOK.css","_app/immutable/assets/Stepper.DtvAoqor.css","_app/immutable/assets/10.DYXPm1Ia.css"];
export const fonts = [];
