import "../../../chunks/server.js";
import { t as Input } from "../../../chunks/Input.js";
// src/routes/login/+page.svelte
function _page($$renderer) {
	let email = "";
	let password = "";
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		$$renderer.push(`<main class="auth-page svelte-1x05zx6"><div class="auth-card svelte-1x05zx6"><p class="brand svelte-1x05zx6">NitroStack</p> <h1 class="svelte-1x05zx6">Welcome back</h1> <form class="form svelte-1x05zx6">`);
		Input($$renderer, {
			label: "Email address",
			type: "email",
			required: true,
			get value() {
				return email;
			},
			set value($$value) {
				email = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Password",
			type: "password",
			required: true,
			get value() {
				return password;
			},
			set value($$value) {
				password = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> <div class="meta-row svelte-1x05zx6"><a href="/signup" class="svelte-1x05zx6">Don't have an account? Sign up</a> <a href="/login" class="svelte-1x05zx6">Forgot Password</a></div> <button class="btn-primary svelte-1x05zx6" type="submit">Login</button></form></div></main>`);
	}
	do {
		$$settled = true;
		$$inner_renderer = $$renderer.copy();
		$$render_inner($$inner_renderer);
	} while (!$$settled);
	$$renderer.subsume($$inner_renderer);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map