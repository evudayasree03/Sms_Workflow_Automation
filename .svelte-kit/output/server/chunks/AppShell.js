import { a as ensure_array_like, l as attr, r as bind_props, t as attr_class, u as escape_html } from "./server.js";
// src/lib/components/AppShell.svelte
function AppShell($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { workspace = "Zudio Retails", workspaces = [
			"Zudio Retails",
			"WestSide",
			"Tata Motors"
		], mode = "Dev", creditsLabel = "100 Demo Credits", activeNav = "Home", children, onmodechange, onworkspacechange } = $$props;
		const navItems = [
			{
				label: "Home",
				href: "/home"
			},
			{
				label: "Campaigns",
				href: "/home#campaigns"
			},
			{
				label: "APIs",
				href: "/home#apis"
			},
			{
				label: "Contacts",
				href: "/home#contacts"
			},
			{
				label: "Channels",
				href: "/test-message"
			},
			{
				label: "Templates",
				href: "/dlt/verify"
			},
			{
				label: "Analytics",
				href: "/home#analytics"
			},
			{
				label: "Billing",
				href: "/home#billing"
			},
			{
				label: "Wallet",
				href: "/home#wallet"
			},
			{
				label: "Logs",
				href: "/home#logs"
			},
			{
				label: "Settings",
				href: "/onboarding/org"
			}
		];
		$$renderer.push(`<div class="ns-shell svelte-whg6dh"><aside class="ns-sidebar svelte-whg6dh" aria-label="Workspace navigation"><div class="ns-brand svelte-whg6dh">NitroStack</div> <label class="ns-sidebar-label svelte-whg6dh">Workspace `);
		$$renderer.select({
			class: "ns-select",
			value: workspace,
			onchange: (e) => onworkspacechange?.(e.currentTarget.value)
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(workspaces);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let ws = each_array[$$index];
				$$renderer.option({ value: ws }, ($$renderer) => {
					$$renderer.push(`${escape_html(ws)}`);
				});
			}
			$$renderer.push(`<!--]-->`);
		}, "svelte-whg6dh");
		$$renderer.push(`</label> <label class="ns-sidebar-label svelte-whg6dh">Mode `);
		$$renderer.select({
			class: "ns-select",
			value: mode,
			onchange: () => onmodechange?.(mode)
		}, ($$renderer) => {
			$$renderer.option({ value: "Dev" }, ($$renderer) => {
				$$renderer.push(`Dev`);
			});
			$$renderer.option({ value: "Production" }, ($$renderer) => {
				$$renderer.push(`Production`);
			});
		}, "svelte-whg6dh");
		$$renderer.push(`</label> <nav class="ns-nav svelte-whg6dh"><!--[-->`);
		const each_array_1 = ensure_array_like(navItems);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let item = each_array_1[$$index_1];
			$$renderer.push(`<a${attr("href", item.href)}${attr_class("ns-nav__link svelte-whg6dh", void 0, { "ns-nav__link--active": activeNav === item.label })}>${escape_html(item.label)}</a>`);
		}
		$$renderer.push(`<!--]--></nav></aside> <div class="ns-main-wrap svelte-whg6dh"><header class="ns-topbar svelte-whg6dh"><span class="ns-topbar__mode">${escape_html(mode)}</span> <span class="ns-topbar__credits svelte-whg6dh">${escape_html(creditsLabel)}</span></header> <main class="ns-content svelte-whg6dh">`);
		children($$renderer);
		$$renderer.push(`<!----></main></div></div>`);
		bind_props($$props, { mode });
	});
}
export { AppShell as t };

//# sourceMappingURL=AppShell.js.map