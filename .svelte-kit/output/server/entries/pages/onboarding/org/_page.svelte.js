import "../../../../chunks/server.js";
import { t as Input } from "../../../../chunks/Input.js";
import { t as Stepper } from "../../../../chunks/Stepper.js";
// src/routes/onboarding/org/+page.svelte
function _page($$renderer) {
	let orgName = "";
	let orgEmail = "";
	let orgMobile = "";
	let orgWebsite = "";
	let orgType = "";
	let industry = "";
	let country = "India (IN)";
	const steps = [{
		id: "step1",
		label: "Step 1 of 2 — Account"
	}, {
		id: "step2",
		label: "Step 2 of 2 — Organisation Information"
	}];
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		$$renderer.push(`<main class="page svelte-pggay5"><div class="card svelte-pggay5"><p class="brand svelte-pggay5">NitroStack</p> <h1 class="svelte-pggay5">Organisation Information</h1> `);
		Stepper($$renderer, {
			steps,
			currentIndex: 1
		});
		$$renderer.push(`<!----> <form class="form svelte-pggay5">`);
		Input($$renderer, {
			label: "Organisation name",
			required: true,
			get value() {
				return orgName;
			},
			set value($$value) {
				orgName = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Organisation email",
			type: "email",
			required: true,
			get value() {
				return orgEmail;
			},
			set value($$value) {
				orgEmail = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Organisation mobile number",
			type: "tel",
			mono: true,
			required: true,
			get value() {
				return orgMobile;
			},
			set value($$value) {
				orgMobile = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Organisation website",
			type: "url",
			get value() {
				return orgWebsite;
			},
			set value($$value) {
				orgWebsite = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Organisation type",
			get value() {
				return orgType;
			},
			set value($$value) {
				orgType = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Industry",
			get value() {
				return industry;
			},
			set value($$value) {
				industry = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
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
		$$renderer.push(`<!----> <button class="btn-primary svelte-pggay5" type="submit">Continue</button></form></div></main>`);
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