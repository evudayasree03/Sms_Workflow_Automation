import "../../../chunks/server.js";
import { n as ChannelTag, t as Tabs } from "../../../chunks/Tabs.js";
// src/routes/example/+page.svelte
function _page($$renderer) {
	let activeChannel = "all";
	const channelTabs = [
		{
			id: "all",
			label: "All",
			count: 13546
		},
		{
			id: "sms",
			label: "SMS",
			count: 10456
		},
		{
			id: "whatsapp",
			label: "WhatsApp",
			count: 2568
		},
		{
			id: "email",
			label: "Email",
			count: 522
		}
	];
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		Tabs($$renderer, {
			tabs: channelTabs,
			ariaLabel: "Message log channels",
			get value() {
				return activeChannel;
			},
			set value($$value) {
				activeChannel = $$value;
				$$settled = false;
			}
		});
		$$renderer.push(`<!----> <div style="display: flex; gap: 8px; margin-top: 12px;">`);
		ChannelTag($$renderer, { channel: "SMS" });
		$$renderer.push(`<!----> `);
		ChannelTag($$renderer, { channel: "WhatsApp" });
		$$renderer.push(`<!----> `);
		ChannelTag($$renderer, { channel: "Email" });
		$$renderer.push(`<!----> `);
		ChannelTag($$renderer, {
			channel: "Voice",
			size: "sm"
		});
		$$renderer.push(`<!----> `);
		ChannelTag($$renderer, {
			channel: "Survey",
			mono: false
		});
		$$renderer.push(`<!----></div>`);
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