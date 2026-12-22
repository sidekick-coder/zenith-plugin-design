import { emmitter as e } from "@sidekick-coder/zenith-kit/client";
import { definePlugin as t } from "@sidekick-coder/zenith-kit/shared";
// src/client/index.ts
var n = t(async () => {
	await e.addSource({
		id: "design",
		files: /* #__PURE__ */ Object.assign({
			"./events/admin.ts": () => import("./admin-BNYCwQlo.mjs"),
			"./events/routes.ts": () => import("./routes-ApH3Hnsx.mjs")
		})
	});
});
export { n as default };
