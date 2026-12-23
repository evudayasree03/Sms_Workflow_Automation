import { u as escape_html } from "../../../chunks/server.js";
import { t as AppShell } from "../../../chunks/AppShell.js";
import { t as Input } from "../../../chunks/Input.js";
// src/routes/test-message/+page.svelte
function _page($$renderer) {
	let recipient = "+91 8974563215";
	let senderId = "NITSTK";
	let message = "Get 1GB Data Loan for 1 day from Airtel at NO EXTRA COST. 1GB will be deducted from your next Data Recharge. Dial *567*3# to avail.";
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		AppShell($$renderer, {
			mode: "Dev",
			activeNav: "Channels",
			creditsLabel: "100 Demo Credits",
			children: ($$renderer) => {
				$$renderer.push(`<h1 class="svelte-13xsni3">Send a test message</h1> <p class="muted svelte-13xsni3">Messaging workflow without DLT registration</p> <div class="layout svelte-13xsni3"><form class="form svelte-13xsni3">`);
				Input($$renderer, {
					label: "Recipient (To self)",
					mono: true,
					required: true,
					get value() {
						return recipient;
					},
					set value($$value) {
						recipient = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> `);
				Input($$renderer, {
					label: "Sender ID (platform provided)",
					mono: true,
					readonly: true,
					get value() {
						return senderId;
					},
					set value($$value) {
						senderId = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----> <label class="field svelte-13xsni3"><span>Message</span> <textarea rows="5" class="svelte-13xsni3">`);
				const $$body = escape_html(message);
				if ($$body) $$renderer.push(`${$$body}`);
				$$renderer.push(`</textarea></label> <button class="btn-primary svelte-13xsni3" type="submit">Send message</button> `);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></form> <aside class="preview svelte-13xsni3"><div class="preview-header svelte-13xsni3">Message Preview</div> <div class="sender svelte-13xsni3">${escape_html(senderId)}</div> <p class="bubble svelte-13xsni3">${escape_html(message)}</p></aside></div>`);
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