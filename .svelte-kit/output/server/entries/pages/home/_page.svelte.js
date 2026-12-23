import { a as ensure_array_like, i as derived, l as attr, n as attr_style, t as attr_class, u as escape_html } from "../../../chunks/server.js";
import { t as AppShell } from "../../../chunks/AppShell.js";
import { n as ChannelTag, t as Tabs } from "../../../chunks/Tabs.js";
// src/lib/components/StatCard.svelte
function StatCard($$renderer, $$props) {
	let { label, value, footnote, action } = $$props;
	$$renderer.push(`<section class="ns-stat-card svelte-17xvzis"${attr("aria-label", label)}><div class="ns-stat-card__top svelte-17xvzis"><span class="ns-stat-card__label svelte-17xvzis">${escape_html(label)}</span> `);
	if (action) {
		$$renderer.push(`<!--[0--><div class="ns-stat-card__action">`);
		action($$renderer);
		$$renderer.push(`<!----></div>`);
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></div> <div class="ns-stat-card__value svelte-17xvzis">${escape_html(value)}</div> `);
	if (footnote) $$renderer.push(`<!--[0--><p class="ns-stat-card__footnote svelte-17xvzis">${escape_html(footnote)}</p>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></section>`);
}
// src/lib/components/DataTable.svelte
function DataTable($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { columns, rows, rowKey = (_row, i) => i, pageSize = 10, emptyText = "No records found.", rowActions } = $$props;
		let sortKey = null;
		let page = 1;
		const sortedRows = derived(() => {
			return rows;
		});
		const totalPages = derived(() => Math.max(1, Math.ceil(sortedRows().length / pageSize)));
		const pagedRows = derived(() => {
			const start = 0 * pageSize;
			return sortedRows().slice(start, start + pageSize);
		});
		$$renderer.push(`<div class="ns-table-wrap svelte-16k18c8"><table class="ns-table svelte-16k18c8"><thead><tr><!--[-->`);
		const each_array = ensure_array_like(columns);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let col = each_array[$$index];
			$$renderer.push(`<th${attr("aria-sort", sortKey === col.key ? "ascending" : "none")} class="svelte-16k18c8"${attr_style("", {
				width: col.width,
				"text-align": col.align ?? "left"
			})}>`);
			if (col.sortable) $$renderer.push(`<!--[0--><button type="button" class="ns-sort-btn svelte-16k18c8"><span>${escape_html(col.label)}</span> <span class="ns-sort-indicator" aria-hidden="true">${escape_html(sortKey === col.key ? "↑" : "↕")}</span></button>`);
			else $$renderer.push(`<!--[-1-->${escape_html(col.label)}`);
			$$renderer.push(`<!--]--></th>`);
		}
		$$renderer.push(`<!--]-->`);
		if (rowActions) $$renderer.push(`<!--[0--><th class="svelte-16k18c8"${attr_style("", { "text-align": "right" })}>Actions</th>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></tr></thead><tbody class="svelte-16k18c8">`);
		if (pagedRows().length === 0) $$renderer.push(`<!--[0--><tr class="svelte-16k18c8"><td${attr("colspan", columns.length + (rowActions ? 1 : 0))} class="ns-empty svelte-16k18c8">${escape_html(emptyText)}</td></tr>`);
		else {
			$$renderer.push(`<!--[-1--><!--[-->`);
			const each_array_1 = ensure_array_like(pagedRows());
			for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
				let row = each_array_1[i];
				$$renderer.push(`<tr class="svelte-16k18c8"><!--[-->`);
				const each_array_2 = ensure_array_like(columns);
				for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
					let col = each_array_2[$$index_1];
					$$renderer.push(`<td${attr_class("svelte-16k18c8", void 0, { "ns-mono": col.mono })}${attr_style("", { "text-align": col.align ?? "left" })}>`);
					if (col.cell) {
						$$renderer.push("<!--[0-->");
						col.cell($$renderer, row);
						$$renderer.push(`<!---->`);
					} else $$renderer.push(`<!--[-1-->${escape_html(String(row[col.key] ?? "—"))}`);
					$$renderer.push(`<!--]--></td>`);
				}
				$$renderer.push(`<!--]-->`);
				if (rowActions) {
					$$renderer.push(`<!--[0--><td class="ns-actions svelte-16k18c8">`);
					rowActions($$renderer, row);
					$$renderer.push(`<!----></td>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></tr>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></tbody></table> `);
		if (sortedRows().length > pageSize) $$renderer.push(`<!--[0--><div class="ns-pagination svelte-16k18c8"><span class="ns-pagination__meta">Page <strong class="ns-mono svelte-16k18c8">${escape_html(page)}</strong> of <strong class="ns-mono svelte-16k18c8">${escape_html(totalPages())}</strong></span> <div class="ns-pagination__controls svelte-16k18c8"><button type="button" class="ns-page-btn svelte-16k18c8"${attr("disabled", true, true)}>Previous</button> <button type="button" class="ns-page-btn svelte-16k18c8"${attr("disabled", page >= totalPages(), true)}>Next</button></div></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/home/+page.svelte
function channelCell($$renderer, row) {
	ChannelTag($$renderer, {
		channel: row.channel,
		size: "sm"
	});
}
function _page($$renderer) {
	let mode = "Dev";
	let activeTab = "overview";
	const tabs = [{
		id: "overview",
		label: "Overview"
	}, {
		id: "logs",
		label: "Recent Logs",
		count: 3
	}];
	const columns = [
		{
			key: "id",
			label: "Message ID",
			mono: true,
			sortable: true
		},
		{
			key: "channel",
			label: "Channel",
			cell: channelCell
		},
		{
			key: "recipient",
			label: "Recipient",
			mono: true
		},
		{
			key: "status",
			label: "Status",
			sortable: true
		}
	];
	const rows = [
		{
			id: "msg_23A",
			channel: "SMS",
			recipient: "+91 8974563215",
			status: "Delivered"
		},
		{
			id: "msg_23B",
			channel: "WhatsApp",
			recipient: "+91 9876543210",
			status: "Pending"
		},
		{
			id: "msg_23C",
			channel: "Email",
			recipient: "ops@zudio.example",
			status: "Scheduled"
		}
	];
	let $$settled = true;
	let $$inner_renderer;
	function $$render_inner($$renderer) {
		AppShell($$renderer, {
			activeNav: "Home",
			creditsLabel: mode === "Dev" ? "100 Demo Credits" : "Wallet: 10,550",
			get mode() {
				return mode;
			},
			set mode($$value) {
				mode = $$value;
				$$settled = false;
			},
			children: ($$renderer) => {
				$$renderer.push(`<div class="header svelte-1j6ictg"><h1 class="svelte-1j6ictg">Home</h1></div> <section class="banner svelte-1j6ictg"><div><h2 class="svelte-1j6ictg">Send a test message</h2> <p class="svelte-1j6ictg">Messaging workflow without DLT registration</p></div> <a class="btn-primary svelte-1j6ictg" href="/test-message">Send a Test message</a></section> <section class="grid-2 svelte-1j6ictg"><a class="tile svelte-1j6ictg" href="/dlt/verify"><strong>Continue with PE ID</strong> <span class="svelte-1j6ictg">Complete registration and verify your DLT details</span></a> <a class="tile svelte-1j6ictg" href="/dlt/guide"><strong>New to DLT?</strong> <span class="svelte-1j6ictg">Get registered</span></a></section> <div class="tabs-wrap svelte-1j6ictg">`);
				Tabs($$renderer, {
					tabs,
					get value() {
						return activeTab;
					},
					set value($$value) {
						activeTab = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----></div> `);
				if (activeTab === "overview") {
					$$renderer.push(`<!--[0--><section class="stats svelte-1j6ictg">`);
					StatCard($$renderer, {
						label: "Campaigns Completed",
						value: 0
					});
					$$renderer.push(`<!----> `);
					StatCard($$renderer, {
						label: "Campaigns In Progress",
						value: 0
					});
					$$renderer.push(`<!----> `);
					StatCard($$renderer, {
						label: "Campaigns Scheduled",
						value: 0
					});
					$$renderer.push(`<!----> `);
					StatCard($$renderer, {
						label: "Wallet",
						value: "10,550",
						footnote: "Add Funds"
					});
					$$renderer.push(`<!----></section>`);
				} else {
					$$renderer.push("<!--[-1-->");
					DataTable($$renderer, {
						columns,
						rows,
						rowKey: (r) => r.id
					});
				}
				$$renderer.push(`<!--]-->`);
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