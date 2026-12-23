import "../../../../chunks/server.js";
import { t as AppShell } from "../../../../chunks/AppShell.js";
import { t as Input } from "../../../../chunks/Input.js";
// src/routes/dlt/verification/+page.svelte
function _page($$renderer) {
	let country = "India";
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		AppShell($$renderer, {
			mode: "Production",
			activeNav: "Templates",
			children: ($$renderer) => {
				$$renderer.push(`<h1 class="svelte-23nrr7">Verification of the Business Organization</h1> <form class="form svelte-23nrr7">`);
				Input($$renderer, {
					label: "Country",
					required: true,
					get value() {
						return country;
					},
					set value($$value) {
						country = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> <label class="upload svelte-23nrr7"><span>Upload Business Registration Certificate (PDF/JPG/PNG Allowed MAX 10 MB)</span> <input type="file" accept=".pdf,.jpg,.jpeg,.png" required=""/> `);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></label> <button type="submit" class="btn-primary svelte-23nrr7">Submit for Verification</button> `);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></form>`);
			},
			$$slots: { default: true }
		});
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