import { a as ensure_array_like, l as attr, t as attr_class, u as escape_html } from "./server.js";
// src/lib/components/Stepper.svelte
function Stepper($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { steps, currentIndex = 0, onselect } = $$props;
		$$renderer.push(`<nav class="ns-stepper" aria-label="Progress"><ol class="ns-stepper__list svelte-b1fesp"><!--[-->`);
		const each_array = ensure_array_like(steps);
		for (let index = 0, $$length = each_array.length; index < $$length; index++) {
			let step = each_array[index];
			const status = index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming";
			$$renderer.push(`<li${attr_class(`ns-stepper__item ns-stepper__item--${status}`, "svelte-b1fesp")}><button type="button" class="ns-stepper__btn svelte-b1fesp"${attr("aria-current", status === "current" ? "step" : void 0)}${attr("disabled", !onselect, true)}><span class="ns-stepper__index svelte-b1fesp">${escape_html(status === "complete" ? "✓" : String(index + 1).padStart(2, "0"))}</span> <span class="ns-stepper__text svelte-b1fesp"><span class="ns-stepper__label svelte-b1fesp">${escape_html(step.label)}</span> `);
			if (step.description) $$renderer.push(`<!--[0--><span class="ns-stepper__desc svelte-b1fesp">${escape_html(step.description)}</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></span></button></li>`);
		}
		$$renderer.push(`<!--]--></ol></nav>`);
	});
}
export { Stepper as t };

//# sourceMappingURL=Stepper.js.map