import { a as ensure_array_like, l as attr, r as bind_props, t as attr_class, u as escape_html } from "./server.js";
// src/lib/components/ChannelTag.svelte
function ChannelTag($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { channel, size = "md", mono = true, icon } = $$props;
		$$renderer.push(`<span${attr_class("channel-tag svelte-qon3pn", void 0, {
			"channel-tag--sm": size === "sm",
			"channel-tag--mono": mono
		})}${attr("data-channel", channel.toLowerCase())}>`);
		if (icon) {
			$$renderer.push(`<!--[0--><span class="channel-tag__icon svelte-qon3pn" aria-hidden="true">`);
			icon($$renderer);
			$$renderer.push(`<!----></span>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <span class="channel-tag__label">${escape_html(channel)}</span></span>`);
	});
}
// src/lib/components/Tabs.svelte
function Tabs($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { tabs, value = tabs[0]?.id ?? "", ariaLabel = "View switcher", fullWidth = false, onchange } = $$props;
		$$renderer.push(`<div${attr_class("tabs svelte-126ak3w", void 0, { "tabs--full": fullWidth })} role="tablist"${attr("aria-label", ariaLabel)}><!--[-->`);
		const each_array = ensure_array_like(tabs);
		for (let index = 0, $$length = each_array.length; index < $$length; index++) {
			let tab = each_array[index];
			const active = value === tab.id;
			$$renderer.push(`<button type="button" role="tab"${attr_class("tabs__tab svelte-126ak3w", void 0, { "tabs__tab--active": active })}${attr("aria-selected", active)}${attr("disabled", tab.disabled, true)}${attr("tabindex", active ? 0 : -1)}><span class="tabs__label">${escape_html(tab.label)}</span> `);
			if (tab.count !== void 0) $$renderer.push(`<!--[0--><span class="tabs__count svelte-126ak3w">${escape_html(tab.count)}</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></button>`);
		}
		$$renderer.push(`<!--]--></div>`);
		bind_props($$props, { value });
	});
}
export { ChannelTag as n, Tabs as t };

//# sourceMappingURL=Tabs.js.map