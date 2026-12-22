import { i as e } from "./index.es-DxIEFRzK.mjs";
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/definePlugin.js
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
			"./events/admin.ts": () => import("./admin-8yBztoxP.mjs"),
			"./events/routes.ts": () => import("./routes-D3I9wNHx.mjs")
		})
	});
});
export { n as default };
