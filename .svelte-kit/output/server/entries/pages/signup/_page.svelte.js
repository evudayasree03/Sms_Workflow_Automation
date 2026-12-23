import { l as attr } from "../../../chunks/server.js";
import { t as Input } from "../../../chunks/Input.js";
import { t as Stepper } from "../../../chunks/Stepper.js";
// src/routes/signup/+page.svelte
function _page($$renderer) {
	let stepIndex = 0;
	let fullName = "";
	let workEmail = "";
	let mobile = "";
	let password = "";
	let agreeTerms = false;
	let promoConsent = false;
	let captchaVerified = false;
	const steps = [
		{
			id: "account",
			label: "Account Details"
		},
		{
			id: "verify",
			label: "Verify Email & Mobile"
		},
		{
			id: "org",
			label: "Organisation Info"
		}
	];
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		$$renderer.push(`<main class="auth-page svelte-kmqcod"><div class="auth-card svelte-kmqcod"><p class="brand svelte-kmqcod">NitroStack</p> <h1 class="svelte-kmqcod">Sign Up - Create your Account</h1> `);
		Stepper($$renderer, {
			steps,
			currentIndex: stepIndex
		});
		$$renderer.push(`<!----> `);
		$$renderer.push(`<!--[0--><form class="form svelte-kmqcod">`);
		Input($$renderer, {
			label: "Full Name",
			required: true,
			get value() {
				return fullName;
			},
			set value($$value) {
				fullName = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Work Email",
			type: "email",
			required: true,
			get value() {
				return workEmail;
			},
			set value($$value) {
				workEmail = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			label: "Mobile No",
			type: "tel",
			mono: true,
			required: true,
			get value() {
				return mobile;
			},
			set value($$value) {
				mobile = $$value;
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
		$$renderer.push(`<!----> <label class="check svelte-kmqcod"><input type="checkbox"${attr("checked", agreeTerms, true)} required=""/> Agree for Terms and Conditions</label> <label class="check svelte-kmqcod"><input type="checkbox"${attr("checked", promoConsent, true)}/> Consent for sending promotional Messages*</label> <label class="check svelte-kmqcod"><input type="checkbox"${attr("checked", captchaVerified, true)} required=""/> I'm not a robot (CAPTCHA)</label> <button class="btn-primary svelte-kmqcod" type="submit">Sign Up</button></form>`);
		$$renderer.push(`<!--]--></div></main>`);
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