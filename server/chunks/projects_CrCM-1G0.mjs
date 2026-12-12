import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, T as renderComponent } from "./sequence_DmdALRSD.mjs";
import { t as createComponent } from "./astro-component_CluC0iPz.mjs";
import "./compiler_Dgq1DWMZ.mjs";
import { t as $$ProjectsPage } from "./ProjectsPage_DqoNNaHq.mjs";
// src/pages/en/projects.astro
var projects_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Projects,
	file: () => $$file,
	url: () => $$url
});
var $$Projects = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "ProjectsPage", $$ProjectsPage, { "lang": "en" })}`;
}, "/src/pages/en/projects.astro", void 0);
var $$file = "/home/runner/work/tds-landingpage-frontend/tds-landingpage-frontend/src/pages/en/projects.astro";
var $$url = "/en/projects";
// \0virtual:astro:page:src/pages/en/projects@_@astro
var page = () => projects_exports;
export { page };
