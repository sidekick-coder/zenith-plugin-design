import { defineListener as e } from "@sidekick-coder/zenith-kit/client";
// src/client/events/admin.ts
var t = e("admin:registered", ({ admin: e }) => {
	e.menu.addGroup({
		id: "design",
		label: $t("desgin")
	}), e.menu.add({
		label: "config",
		icon: "settings",
		group: "design",
		to: "/admin/design/config"
	}), e.menu.add({
		label: "tokens",
		icon: "boxes",
		group: "design",
		to: "/admin/design/tokens"
	}), e.menu.add({
		label: "pallets",
		icon: "palette",
		group: "design",
		to: "/admin/design/pallets"
	}), e.menu.add({
		label: "fonts",
		icon: "type",
		group: "design",
		to: "/admin/design/fonts"
	});
});
export { t as default };
