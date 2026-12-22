import { f as e } from "./index.es-C8iasWr2.mjs";
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/definePlugin.mjs
function t(e) {
	let t = null;
	if (typeof e == "function" && (t = { load: e }), typeof e == "object" && (t = e), !t) throw Error("Invalid plugin definition. Must be a function or an object with a load method.");
	return t;
}
// src/client/index.ts
var n = t(async () => {
	await e.addSource({
		id: "design",
		files: /* #__PURE__ */ Object.assign({
			"./events/admin.ts": () => import("./admin-Drc1wDhu.mjs"),
			"./events/routes.ts": () => import("./routes-1voZloNn.mjs")
		})
	});
});
export { n as default };
