import { a as ensure_array_like, l as attr } from "../../../../chunks/server.js";
import { t as AppShell } from "../../../../chunks/AppShell.js";
import { t as Input } from "../../../../chunks/Input.js";
// src/routes/dlt/verify/+page.svelte
function _page($$renderer) {
	let peId = "";
	let operator = "";
	let businessName = "";
	let headers = ["XXXXXX"];
	let templateIds = ["XXXXXXXXXX"];
	let confirmed = false;
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		AppShell($$renderer, {
			mode: "Production",
			activeNav: "Templates",
			children: ($$renderer) => {
				$$renderer.push(`<h1 class="svelte-rna3wx">Continue With PE ID</h1> <form class="form svelte-rna3wx">`);
				Input($$renderer, {
					label: "Principal Entity (PE) ID",
					mono: true,
					required: true,
					get value() {
						return peId;
					},
					set value($$value) {
						peId = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				Input($$renderer, {
					label: "DLT portal/operator",
					required: true,
					get value() {
						return operator;
					},
					set value($$value) {
						operator = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				Input($$renderer, {
					label: "Registered business name",
					required: true,
					get value() {
						return businessName;
					},
					set value($$value) {
						businessName = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> <!--[-->`);
				const each_array = ensure_array_like(headers);
				for (let i = 0, $$length = each_array.length; i < $$length; i++) {
					each_array[i];
					Input($$renderer, {
						label: "Registered headers / Sender IDs (character limit - 6)",
						mono: true,
						maxlength: 6,
						get value() {
							return headers[i];
						},
						set value($$value) {
							headers[i] = $$value;
							$$settled = false;
						}
					});
				}
				$$renderer.push(`<!--]--> <button type="button" class="btn-secondary svelte-rna3wx">+ Add Header</button> <!--[-->`);
				const each_array_1 = ensure_array_like(templateIds);
				for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
					each_array_1[i];
					Input($$renderer, {
						label: "Registered content template IDs",
						mono: true,
						get value() {
							return templateIds[i];
						},
						set value($$value) {
							templateIds[i] = $$value;
							$$settled = false;
						}
					});
				}
				$$renderer.push(`<!--]--> <button type="button" class="btn-secondary svelte-rna3wx">+ Add Template ID</button> <label class="check svelte-rna3wx"><input type="checkbox"${attr("checked", confirmed, true)} required=""/> I confirm that these registration details belong to my business.</label> <button type="submit" class="btn-primary svelte-rna3wx">Verify DLT Details</button></form>`);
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