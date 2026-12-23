import { i as derived, l as attr, r as bind_props, t as attr_class, u as escape_html } from "./server.js";
// src/lib/components/Input.svelte
function Input($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { label, name, type = "text", value = "", placeholder = "", helperText, error, required = false, disabled = false, readonly = false, mono = false, maxlength, prefix, suffix, onchange } = $$props;
		const uid = `ns-input-${Math.random().toString(36).slice(2, 9)}`;
		const hasError = derived(() => Boolean(error && error.trim().length > 0));
		const describedBy = derived(() => hasError() ? `${uid}-error` : helperText ? `${uid}-helper` : void 0);
		$$renderer.push(`<div${attr_class("ns-field svelte-8ff5h4", void 0, { "ns-field--disabled": disabled })}>`);
		if (label) {
			$$renderer.push(`<!--[0--><label class="ns-label svelte-8ff5h4"${attr("for", uid)}><span>${escape_html(label)}</span> `);
			if (required) $$renderer.push(`<!--[0--><span class="ns-required svelte-8ff5h4" aria-hidden="true">*</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></label>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div${attr_class("ns-input-wrap svelte-8ff5h4", void 0, { "ns-input-wrap--error": hasError() })}>`);
		if (prefix) {
			$$renderer.push(`<!--[0--><span class="ns-affix ns-affix--prefix svelte-8ff5h4">`);
			prefix($$renderer);
			$$renderer.push(`<!----></span>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <input${attr("id", uid)}${attr("name", name)}${attr("type", type)}${attr("placeholder", placeholder)}${attr("required", required, true)}${attr("disabled", disabled, true)}${attr("readonly", readonly, true)}${attr("maxlength", maxlength)}${attr("value", value)}${attr("aria-invalid", hasError())}${attr("aria-describedby", describedBy())}${attr_class("ns-input svelte-8ff5h4", void 0, { "ns-input--mono": mono })}/> `);
		if (suffix) {
			$$renderer.push(`<!--[0--><span class="ns-affix ns-affix--suffix svelte-8ff5h4">`);
			suffix($$renderer);
			$$renderer.push(`<!----></span>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (hasError()) $$renderer.push(`<!--[0--><p${attr("id", `${uid}-error`)} class="ns-error svelte-8ff5h4" role="alert">${escape_html(error)}</p>`);
		else if (helperText) $$renderer.push(`<!--[1--><p${attr("id", `${uid}-helper`)} class="ns-helper svelte-8ff5h4">${escape_html(helperText)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
		bind_props($$props, { value });
	});
}
export { Input as t };

//# sourceMappingURL=Input.js.map