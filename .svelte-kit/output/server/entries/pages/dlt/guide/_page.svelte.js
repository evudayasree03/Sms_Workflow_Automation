import { a as ensure_array_like, u as escape_html } from "../../../../chunks/server.js";
// src/routes/dlt/guide/+page.svelte
function _page($$renderer) {
	const checklist = [
		"Register your business as a Principal Entity",
		"Register your sender ID / Header",
		"Registration of Message Template",
		"Registration of Consent Template",
		"Principal Entity and Telemarketer Binding"
	];
	$$renderer.push(`<main class="page svelte-1y2kry8"><div class="card svelte-1y2kry8"><p class="eyebrow svelte-1y2kry8">Without PE ID</p> <h1 class="svelte-1y2kry8">Let's get your Business a DLT registration</h1> <p class="muted svelte-1y2kry8">Here is what you'll need:</p> <ol class="list svelte-1y2kry8"><!--[-->`);
	const each_array = ensure_array_like(checklist);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let item = each_array[$$index];
		$$renderer.push(`<li>${escape_html(item)}</li>`);
	}
	$$renderer.push(`<!--]--></ol> <div class="actions svelte-1y2kry8"><a class="btn-secondary svelte-1y2kry8" href="/home">Schedule a call</a> <a class="btn-primary svelte-1y2kry8" href="/dlt/verify">Get Started</a></div></div></main>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map