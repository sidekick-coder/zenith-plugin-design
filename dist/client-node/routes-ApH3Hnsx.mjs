import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createTextVNode as i, createVNode as a, defineComponent as o, h as s, isRef as c, mergeProps as l, onMounted as u, openBlock as d, ref as f, renderList as p, toDisplayString as m, unref as h, useModel as g, useSSRContext as _, watch as v, withCtx as y, withModifiers as b } from "vue";
import { ssrInterpolate as x, ssrRenderAttr as S, ssrRenderAttrs as C, ssrRenderComponent as w, ssrRenderList as T, ssrRenderStyle as E } from "vue/server-renderer";
import { config as D, defineColumns as O, defineFormFields as k, defineListener as A, fetcher as j, guard as ee, toast as te, toastErrorBag as ne, useFetch as re, useForm as ie, useRoute as ae, useRouteQuery as oe, useRouter as se } from "@sidekick-coder/zenith-kit/client";
import { Card as M, CardContent as N, CardDescription as P, CardFooter as F, CardHeader as I, CardTitle as L, DataTable as R, DialogForm as z, DropdownMenu as ce, DropdownMenuContent as le, DropdownMenuItem as ue, DropdownMenuTrigger as de, FormAutoFieldList as fe, FormSelect as B, FormStringListInput as pe, FormTextField as V, Icon as H, PageSubtitle as U, PageTitle as me, Switch as he, Tabs as ge, TabsContent as W, TabsList as _e, TabsTrigger as G, TextField as K, ZAlertButton as q, ZBtn as J, ZDataTable as ve, ZSelect as ye, ZShadowRender as be } from "@sidekick-coder/zenith-kit/components";
import { LoggerService as xe, sleep as Se, validator as Y } from "@sidekick-coder/zenith-kit/shared";
import { orderBy as Ce } from "lodash-es";
// \0rolldown/runtime.js
var we = Object.defineProperty, Te = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) we(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || we(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, Ee = Y.v;
function De() {
	return Ee.object({
		log_level: Ee.optional(Ee.picklist(xe.LEVELS), "info"),
		pallet: Ee.optional(Ee.string())
	});
}
// src/client/pages/config.vue?vue&type=script&setup=true&lang.ts
var Oe = /*@__PURE__*/ o({
	__name: "config",
	__ssrInlineRender: !0,
	setup(e) {
		let n = f(!1), r = f(!1), o = f([]), s = xe.LEVELS.map((e) => ({
			value: e,
			label: $t(e)
		})), c = t(() => o.value.map((e) => ({
			value: e.id,
			label: e.name || e.id
		}))), { handleSubmit: d, resetForm: p, values: g, errorBag: _ } = ie(De());
		async function v() {
			n.value = !0;
			let [e, t] = await j.try("/api/design/config"), [r, i] = await j.try("/api/design/pallets");
			e || p({ values: t }), r || (o.value = i), n.value = !1;
		}
		async function b() {
			r.value = !0;
			let [e] = await j.try("/api/design/config", {
				method: "PUT",
				data: g
			});
			e || te.success($t("Updated successfully")), r.value = !1;
		}
		return d(b, () => ne(_)), u(v), (e, t, o, u) => {
			t(`<form${C(l({ class: "flex flex-col gap-6" }, u))}><div class="mb-6 flex"><div class="flex-1">`), t(w(h(me), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Design config"))}`);
					else return [i(m(e.$t("Design config")), 1)];
				}),
				_: 1
			}, o)), t(w(h(U), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Configure the design plugin"))}`);
					else return [i(m(e.$t("Configure the design plugin")), 1)];
				}),
				_: 1
			}, o)), t("</div><div class=\"flex justify-end gap-2\">"), t(w(h(J), {
				variant: "outline",
				disabled: n.value,
				onClick: v
			}, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Reload"))}`);
					else return [i(m(e.$t("Reload")), 1)];
				}),
				_: 1
			}, o)), t(w(h(J), {
				type: "submit",
				loading: r.value,
				disabled: n.value
			}, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Save"))}`);
					else return [i(m(e.$t("Save")), 1)];
				}),
				_: 1
			}, o)), t("</div></div>"), t(w(h(M), null, {
				default: y((t, o, l, u) => {
					if (o) o(w(h(I), null, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("General"))}`);
									else return [i(m(e.$t("General")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("General design plugin configuration"))}`);
									else return [i(m(e.$t("General design plugin configuration")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(L), null, {
								default: y(() => [i(m(e.$t("General")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("General design plugin configuration")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, l, u)), o(w(h(N), { class: "space-y-4" }, {
						default: y((t, i, o, l) => {
							if (i) i(w(h(B), {
								name: "log_level",
								"label-key": "label",
								"value-key": "value",
								label: e.$t("Log level"),
								options: h(s),
								disabled: n.value || r.value
							}, null, o, l)), i(w(h(B), {
								name: "pallet",
								"label-key": "label",
								"value-key": "value",
								label: e.$t("Pallet"),
								options: c.value,
								disabled: n.value || r.value
							}, null, o, l));
							else return [a(h(B), {
								name: "log_level",
								"label-key": "label",
								"value-key": "value",
								label: e.$t("Log level"),
								options: h(s),
								disabled: n.value || r.value
							}, null, 8, [
								"label",
								"options",
								"disabled"
							]), a(h(B), {
								name: "pallet",
								"label-key": "label",
								"value-key": "value",
								label: e.$t("Pallet"),
								options: c.value,
								disabled: n.value || r.value
							}, null, 8, [
								"label",
								"options",
								"disabled"
							])];
						}),
						_: 1
					}, l, u));
					else return [a(h(I), null, {
						default: y(() => [a(h(L), null, {
							default: y(() => [i(m(e.$t("General")), 1)]),
							_: 1
						}), a(h(P), null, {
							default: y(() => [i(m(e.$t("General design plugin configuration")), 1)]),
							_: 1
						})]),
						_: 1
					}), a(h(N), { class: "space-y-4" }, {
						default: y(() => [a(h(B), {
							name: "log_level",
							"label-key": "label",
							"value-key": "value",
							label: e.$t("Log level"),
							options: h(s),
							disabled: n.value || r.value
						}, null, 8, [
							"label",
							"options",
							"disabled"
						]), a(h(B), {
							name: "pallet",
							"label-key": "label",
							"value-key": "value",
							label: e.$t("Pallet"),
							options: c.value,
							disabled: n.value || r.value
						}, null, 8, [
							"label",
							"options",
							"disabled"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, o)), t("</form>");
		};
	}
}), ke = /* @__PURE__ */ Te({ default: () => je }), Ae = Oe.setup;
Oe.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/config.vue"), Ae ? Ae(e, t) : void 0;
};
var je = Oe, X = Y.v, Me = X.object({
	id: X.string(),
	src: X.string(),
	weight: X.number(),
	style: X.string(),
	format: X.string()
}), Ne = X.pipe(X.union([X.picklist(["anonymous", "use-credentials"]), X.boolean()]), X.transform((e) => typeof e == "boolean" ? e ? "anonymous" : void 0 : e)), Pe = X.looseObject({
	id: X.string(),
	rel: X.picklist(["stylesheet", "preconnect"]),
	href: X.string(),
	crossorigin: X.optional(Ne)
});
function Fe() {
	return X.object({
		id: X.string(),
		source: X.optional(X.string(), "unknown"),
		name: X.string(),
		description: X.optional(X.string(), ""),
		enabled: X.optional(X.boolean(), !1),
		face: X.optional(X.extras.array(Me), []),
		link: X.optional(X.extras.array(Pe), []),
		context: X.optional(X.extras.array(X.string()), [])
	});
}
// src/client/components/FontFaces.vue?vue&type=script&setup=true&lang.ts
var Ie = /*@__PURE__*/ o({
	__name: "FontFaces",
	__ssrInlineRender: !0,
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let o = g(e, "font"), s = f(!1), c = f([]), l = t(() => o.value.source === "user"), u = t(() => o.value.face ?? []), p = k({
			id: {
				component: "text-field",
				label: $t("ID")
			},
			src: {
				component: "text-field",
				label: $t("Source")
			},
			weight: {
				component: "text-field",
				label: $t("Weight"),
				type: "number"
			},
			style: {
				component: "text-field",
				label: $t("Style")
			},
			format: {
				component: "text-field",
				label: $t("Format")
			}
		}), _ = Y.create((e) => e.object({
			id: e.string(),
			src: e.string(),
			weight: e.number(),
			style: e.string(),
			format: e.string()
		})), v = O([
			{
				id: "id",
				label: $t("ID"),
				field: "id"
			},
			{
				id: "src",
				label: $t("Source"),
				field: "src"
			},
			{
				id: "weight",
				label: $t("Weight"),
				field: "weight"
			},
			{
				id: "style",
				label: $t("Style"),
				field: "style"
			},
			{
				id: "format",
				label: $t("Format"),
				field: "format"
			},
			{ id: "actions" }
		]);
		async function b(e, t) {
			let n = [...u.value], r = t ? n.indexOf(t) : -1;
			r === -1 ? n.push(e) : n[r] = e, s.value = !0;
			let [i] = await j.try("/api/design/fonts", {
				method: "PUT",
				data: {
					...o.value,
					face: n,
					source: void 0
				}
			});
			s.value = !1, i || (o.value = {
				...o.value,
				face: n
			});
		}
		async function S(e) {
			c.value.push(e.id), await b({ ...e }, e), c.value = c.value.filter((t) => t !== e.id);
		}
		return (e, t, o, f) => {
			t(w(h(M), f, {
				default: y((t, o, f, g) => {
					if (o) o(w(h(I), { class: "flex items-center" }, {
						default: y((t, o, c, u) => {
							if (o) o(`<div class="flex-1"${u}>`), o(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Faces"))}`);
									else return [i(m(e.$t("Faces")), 1)];
								}),
								_: 1
							}, c, u)), o(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Font face definitions"))}`);
									else return [i(m(e.$t("Font face definitions")), 1)];
								}),
								_: 1
							}, c, u)), o("</div>"), l.value ? o(w(h(z), {
								fields: h(p),
								schema: h(_),
								title: e.$t("Add face"),
								description: e.$t("Add a font face definition"),
								handle: (e) => b(e)
							}, {
								default: y((t, n, r, o) => {
									if (n) n(w(h(J), { loading: s.value }, {
										default: y((t, n, r, a) => {
											if (n) n(`${x(e.$t("Add new"))}`);
											else return [i(m(e.$t("Add new")), 1)];
										}),
										_: 1
									}, r, o));
									else return [a(h(J), { loading: s.value }, {
										default: y(() => [i(m(e.$t("Add new")), 1)]),
										_: 1
									}, 8, ["loading"])];
								}),
								_: 1
							}, c, u)) : o("<!---->");
							else return [a("div", { class: "flex-1" }, [a(h(L), null, {
								default: y(() => [i(m(e.$t("Faces")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Font face definitions")), 1)]),
								_: 1
							})]), l.value ? (d(), n(h(z), {
								key: 0,
								fields: h(p),
								schema: h(_),
								title: e.$t("Add face"),
								description: e.$t("Add a font face definition"),
								handle: (e) => b(e)
							}, {
								default: y(() => [a(h(J), { loading: s.value }, {
									default: y(() => [i(m(e.$t("Add new")), 1)]),
									_: 1
								}, 8, ["loading"])]),
								_: 1
							}, 8, [
								"fields",
								"schema",
								"title",
								"description",
								"handle"
							])) : r("", !0)];
						}),
						_: 1
					}, f, g)), o(w(h(N), null, {
						default: y((t, i, o, s) => {
							if (i) i(w(h(R), {
								rows: u.value,
								columns: h(v),
								"hide-pagination": ""
							}, {
								"row-actions": y(({ row: t }, i, o, s) => {
									if (i) l.value ? (i(`<div class="flex items-center justify-end gap-2"${s}>`), i(w(h(z), {
										fields: h(p),
										schema: h(_),
										values: t,
										title: e.$t("Edit face"),
										description: e.$t("Update the font face definition"),
										handle: (e) => b(e, t)
									}, {
										default: y((e, t, n, r) => {
											if (t) t(w(h(J), {
												variant: "ghost",
												size: "icon"
											}, {
												default: y((e, t, n, r) => {
													if (t) t(w(h(H), { name: "Edit" }, null, n, r));
													else return [a(h(H), { name: "Edit" })];
												}),
												_: 2
											}, n, r));
											else return [a(h(J), {
												variant: "ghost",
												size: "icon"
											}, {
												default: y(() => [a(h(H), { name: "Edit" })]),
												_: 1
											})];
										}),
										_: 2
									}, o, s)), i(w(h(q), {
										variant: "ghost",
										size: "icon",
										loading: c.value.includes(t.id),
										onConfirm: (e) => S(t)
									}, {
										default: y((e, t, n, r) => {
											if (t) t(w(h(H), { name: "Trash2" }, null, n, r));
											else return [a(h(H), { name: "Trash2" })];
										}),
										_: 2
									}, o, s)), i("</div>")) : i("<!---->");
									else return [l.value ? (d(), n("div", {
										key: 0,
										class: "flex items-center justify-end gap-2"
									}, [a(h(z), {
										fields: h(p),
										schema: h(_),
										values: t,
										title: e.$t("Edit face"),
										description: e.$t("Update the font face definition"),
										handle: (e) => b(e, t)
									}, {
										default: y(() => [a(h(J), {
											variant: "ghost",
											size: "icon"
										}, {
											default: y(() => [a(h(H), { name: "Edit" })]),
											_: 1
										})]),
										_: 1
									}, 8, [
										"fields",
										"schema",
										"values",
										"title",
										"description",
										"handle"
									]), a(h(q), {
										variant: "ghost",
										size: "icon",
										loading: c.value.includes(t.id),
										onConfirm: (e) => S(t)
									}, {
										default: y(() => [a(h(H), { name: "Trash2" })]),
										_: 1
									}, 8, ["loading", "onConfirm"])])) : r("", !0)];
								}),
								_: 1
							}, o, s));
							else return [a(h(R), {
								rows: u.value,
								columns: h(v),
								"hide-pagination": ""
							}, {
								"row-actions": y(({ row: t }) => [l.value ? (d(), n("div", {
									key: 0,
									class: "flex items-center justify-end gap-2"
								}, [a(h(z), {
									fields: h(p),
									schema: h(_),
									values: t,
									title: e.$t("Edit face"),
									description: e.$t("Update the font face definition"),
									handle: (e) => b(e, t)
								}, {
									default: y(() => [a(h(J), {
										variant: "ghost",
										size: "icon"
									}, {
										default: y(() => [a(h(H), { name: "Edit" })]),
										_: 1
									})]),
									_: 1
								}, 8, [
									"fields",
									"schema",
									"values",
									"title",
									"description",
									"handle"
								]), a(h(q), {
									variant: "ghost",
									size: "icon",
									loading: c.value.includes(t.id),
									onConfirm: (e) => S(t)
								}, {
									default: y(() => [a(h(H), { name: "Trash2" })]),
									_: 1
								}, 8, ["loading", "onConfirm"])])) : r("", !0)]),
								_: 1
							}, 8, ["rows", "columns"])];
						}),
						_: 1
					}, f, g));
					else return [a(h(I), { class: "flex items-center" }, {
						default: y(() => [a("div", { class: "flex-1" }, [a(h(L), null, {
							default: y(() => [i(m(e.$t("Faces")), 1)]),
							_: 1
						}), a(h(P), null, {
							default: y(() => [i(m(e.$t("Font face definitions")), 1)]),
							_: 1
						})]), l.value ? (d(), n(h(z), {
							key: 0,
							fields: h(p),
							schema: h(_),
							title: e.$t("Add face"),
							description: e.$t("Add a font face definition"),
							handle: (e) => b(e)
						}, {
							default: y(() => [a(h(J), { loading: s.value }, {
								default: y(() => [i(m(e.$t("Add new")), 1)]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						}, 8, [
							"fields",
							"schema",
							"title",
							"description",
							"handle"
						])) : r("", !0)]),
						_: 1
					}), a(h(N), null, {
						default: y(() => [a(h(R), {
							rows: u.value,
							columns: h(v),
							"hide-pagination": ""
						}, {
							"row-actions": y(({ row: t }) => [l.value ? (d(), n("div", {
								key: 0,
								class: "flex items-center justify-end gap-2"
							}, [a(h(z), {
								fields: h(p),
								schema: h(_),
								values: t,
								title: e.$t("Edit face"),
								description: e.$t("Update the font face definition"),
								handle: (e) => b(e, t)
							}, {
								default: y(() => [a(h(J), {
									variant: "ghost",
									size: "icon"
								}, {
									default: y(() => [a(h(H), { name: "Edit" })]),
									_: 1
								})]),
								_: 1
							}, 8, [
								"fields",
								"schema",
								"values",
								"title",
								"description",
								"handle"
							]), a(h(q), {
								variant: "ghost",
								size: "icon",
								loading: c.value.includes(t.id),
								onConfirm: (e) => S(t)
							}, {
								default: y(() => [a(h(H), { name: "Trash2" })]),
								_: 1
							}, 8, ["loading", "onConfirm"])])) : r("", !0)]),
							_: 1
						}, 8, ["rows", "columns"])]),
						_: 1
					})];
				}),
				_: 1
			}, o));
		};
	}
}), Le = Ie.setup;
Ie.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/FontFaces.vue"), Le ? Le(e, t) : void 0;
};
var Re = Ie, ze = /*@__PURE__*/ o({
	__name: "FontContext",
	__ssrInlineRender: !0,
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let o = g(e, "font"), s = t(() => o.value.source === "user"), c = f(!1), l = f(!1), p = Y.create((e) => e.object({ context: e.extras.array(e.string()) })), { handleSubmit: _, setValues: v } = ie(p);
		async function b() {
			c.value = !0;
			let [e, t] = await j.try(`/api/design/fonts/${o.value.id}/context`);
			e || v(t), c.value = !1;
		}
		return _(async (e) => {
			l.value = !0;
			let [t] = await j.try(`/api/design/fonts/${o.value.id}/context`, {
				method: "POST",
				data: e
			});
			t ? l.value = !1 : (te.success($t("Saved successfully")), await Se(500), l.value = !1, v(e));
		}), u(b), (e, t, o, u) => {
			t(`<form${C(u)}>`), t(w(h(M), null, {
				default: y((t, o, u, f) => {
					if (o) o(w(h(I), null, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Context"))}`);
									else return [i(m(e.$t("Context")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Font context values"))}`);
									else return [i(m(e.$t("Font context values")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(L), null, {
								default: y(() => [i(m(e.$t("Context")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Font context values")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, u, f)), o(w(h(N), null, {
						default: y((t, n, r, i) => {
							if (n) n(w(h(pe), {
								name: "context",
								label: e.$t("Context"),
								disabled: !s.value || c.value,
								placeholder: e.$t("Add context")
							}, null, r, i));
							else return [a(h(pe), {
								name: "context",
								label: e.$t("Context"),
								disabled: !s.value || c.value,
								placeholder: e.$t("Add context")
							}, null, 8, [
								"label",
								"disabled",
								"placeholder"
							])];
						}),
						_: 1
					}, u, f)), s.value ? o(w(h(F), { class: "flex justify-end" }, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(J), {
								type: "submit",
								loading: l.value,
								disabled: c.value
							}, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Save"))}`);
									else return [i(m(e.$t("Save")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(J), {
								type: "submit",
								loading: l.value,
								disabled: c.value
							}, {
								default: y(() => [i(m(e.$t("Save")), 1)]),
								_: 1
							}, 8, ["loading", "disabled"])];
						}),
						_: 1
					}, u, f)) : o("<!---->");
					else return [
						a(h(I), null, {
							default: y(() => [a(h(L), null, {
								default: y(() => [i(m(e.$t("Context")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Font context values")), 1)]),
								_: 1
							})]),
							_: 1
						}),
						a(h(N), null, {
							default: y(() => [a(h(pe), {
								name: "context",
								label: e.$t("Context"),
								disabled: !s.value || c.value,
								placeholder: e.$t("Add context")
							}, null, 8, [
								"label",
								"disabled",
								"placeholder"
							])]),
							_: 1
						}),
						s.value ? (d(), n(h(F), {
							key: 0,
							class: "flex justify-end"
						}, {
							default: y(() => [a(h(J), {
								type: "submit",
								loading: l.value,
								disabled: c.value
							}, {
								default: y(() => [i(m(e.$t("Save")), 1)]),
								_: 1
							}, 8, ["loading", "disabled"])]),
							_: 1
						})) : r("", !0)
					];
				}),
				_: 1
			}, o)), t("</form>");
		};
	}
}), Be = ze.setup;
ze.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/FontContext.vue"), Be ? Be(e, t) : void 0;
};
var Ve = ze, He = /*@__PURE__*/ o({
	__name: "FontLinks",
	__ssrInlineRender: !0,
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let o = g(e, "font"), s = f(!1), c = f([]), l = t(() => o.value.source === "user"), u = t(() => o.value.link ?? []), p = k({
			id: {
				component: "text-field",
				label: $t("ID")
			},
			rel: {
				component: "text-field",
				label: $t("Relation")
			},
			href: {
				component: "text-field",
				label: $t("URL")
			},
			crossorigin: {
				component: "switch",
				label: $t("Cross-origin")
			}
		}), _ = Y.create((e) => e.object({
			id: e.optional(e.string(), ""),
			rel: e.string(),
			href: e.string(),
			crossorigin: e.optional(e.boolean())
		})), v = O([
			{
				id: "id",
				label: $t("ID"),
				field: "id"
			},
			{
				id: "rel",
				label: $t("Relation"),
				field: "rel"
			},
			{
				id: "href",
				label: $t("URL"),
				field: "href"
			},
			{ id: "actions" }
		]);
		async function b(e, t) {
			let n = [...u.value], r = t ? n.indexOf(t) : -1;
			r === -1 ? n.push(e) : n[r] = e, s.value = !0;
			let [i] = await j.try("/api/design/fonts", {
				method: "PUT",
				data: {
					...o.value,
					link: n,
					source: void 0
				}
			});
			s.value = !1, i || (o.value = {
				...o.value,
				link: n
			});
		}
		async function S(e) {
			c.value.push(e.href), await b({ ...e }, e), c.value = c.value.filter((t) => t !== e.href);
		}
		return (e, t, o, f) => {
			t(w(h(M), f, {
				default: y((t, o, f, g) => {
					if (o) o(w(h(I), { class: "flex items-center" }, {
						default: y((t, o, c, u) => {
							if (o) o(`<div class="flex-1"${u}>`), o(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Links"))}`);
									else return [i(m(e.$t("Links")), 1)];
								}),
								_: 1
							}, c, u)), o(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Font resource links"))}`);
									else return [i(m(e.$t("Font resource links")), 1)];
								}),
								_: 1
							}, c, u)), o("</div>"), l.value ? o(w(h(z), {
								fields: h(p),
								schema: h(_),
								title: e.$t("Add link"),
								description: e.$t("Add a font resource link"),
								handle: (e) => b(e)
							}, {
								default: y((t, n, r, o) => {
									if (n) n(w(h(J), { loading: s.value }, {
										default: y((t, n, r, a) => {
											if (n) n(`${x(e.$t("Add new"))}`);
											else return [i(m(e.$t("Add new")), 1)];
										}),
										_: 1
									}, r, o));
									else return [a(h(J), { loading: s.value }, {
										default: y(() => [i(m(e.$t("Add new")), 1)]),
										_: 1
									}, 8, ["loading"])];
								}),
								_: 1
							}, c, u)) : o("<!---->");
							else return [a("div", { class: "flex-1" }, [a(h(L), null, {
								default: y(() => [i(m(e.$t("Links")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Font resource links")), 1)]),
								_: 1
							})]), l.value ? (d(), n(h(z), {
								key: 0,
								fields: h(p),
								schema: h(_),
								title: e.$t("Add link"),
								description: e.$t("Add a font resource link"),
								handle: (e) => b(e)
							}, {
								default: y(() => [a(h(J), { loading: s.value }, {
									default: y(() => [i(m(e.$t("Add new")), 1)]),
									_: 1
								}, 8, ["loading"])]),
								_: 1
							}, 8, [
								"fields",
								"schema",
								"title",
								"description",
								"handle"
							])) : r("", !0)];
						}),
						_: 1
					}, f, g)), o(w(h(N), null, {
						default: y((t, i, o, s) => {
							if (i) i(w(h(R), {
								rows: u.value,
								columns: h(v),
								"hide-pagination": ""
							}, {
								"row-actions": y(({ row: t }, i, o, s) => {
									if (i) l.value ? (i(`<div class="flex items-center justify-end gap-2"${s}>`), i(w(h(z), {
										fields: h(p),
										schema: h(_),
										values: t,
										title: e.$t("Edit link"),
										description: e.$t("Update the font resource link"),
										handle: (e) => b(e, t)
									}, {
										default: y((e, t, n, r) => {
											if (t) t(w(h(J), {
												variant: "ghost",
												size: "icon"
											}, {
												default: y((e, t, n, r) => {
													if (t) t(w(h(H), { name: "Edit" }, null, n, r));
													else return [a(h(H), { name: "Edit" })];
												}),
												_: 2
											}, n, r));
											else return [a(h(J), {
												variant: "ghost",
												size: "icon"
											}, {
												default: y(() => [a(h(H), { name: "Edit" })]),
												_: 1
											})];
										}),
										_: 2
									}, o, s)), i(w(h(q), {
										variant: "ghost",
										size: "icon",
										loading: c.value.includes(t.href),
										onConfirm: (e) => S(t)
									}, {
										default: y((e, t, n, r) => {
											if (t) t(w(h(H), { name: "Trash2" }, null, n, r));
											else return [a(h(H), { name: "Trash2" })];
										}),
										_: 2
									}, o, s)), i("</div>")) : i("<!---->");
									else return [l.value ? (d(), n("div", {
										key: 0,
										class: "flex items-center justify-end gap-2"
									}, [a(h(z), {
										fields: h(p),
										schema: h(_),
										values: t,
										title: e.$t("Edit link"),
										description: e.$t("Update the font resource link"),
										handle: (e) => b(e, t)
									}, {
										default: y(() => [a(h(J), {
											variant: "ghost",
											size: "icon"
										}, {
											default: y(() => [a(h(H), { name: "Edit" })]),
											_: 1
										})]),
										_: 1
									}, 8, [
										"fields",
										"schema",
										"values",
										"title",
										"description",
										"handle"
									]), a(h(q), {
										variant: "ghost",
										size: "icon",
										loading: c.value.includes(t.href),
										onConfirm: (e) => S(t)
									}, {
										default: y(() => [a(h(H), { name: "Trash2" })]),
										_: 1
									}, 8, ["loading", "onConfirm"])])) : r("", !0)];
								}),
								_: 1
							}, o, s));
							else return [a(h(R), {
								rows: u.value,
								columns: h(v),
								"hide-pagination": ""
							}, {
								"row-actions": y(({ row: t }) => [l.value ? (d(), n("div", {
									key: 0,
									class: "flex items-center justify-end gap-2"
								}, [a(h(z), {
									fields: h(p),
									schema: h(_),
									values: t,
									title: e.$t("Edit link"),
									description: e.$t("Update the font resource link"),
									handle: (e) => b(e, t)
								}, {
									default: y(() => [a(h(J), {
										variant: "ghost",
										size: "icon"
									}, {
										default: y(() => [a(h(H), { name: "Edit" })]),
										_: 1
									})]),
									_: 1
								}, 8, [
									"fields",
									"schema",
									"values",
									"title",
									"description",
									"handle"
								]), a(h(q), {
									variant: "ghost",
									size: "icon",
									loading: c.value.includes(t.href),
									onConfirm: (e) => S(t)
								}, {
									default: y(() => [a(h(H), { name: "Trash2" })]),
									_: 1
								}, 8, ["loading", "onConfirm"])])) : r("", !0)]),
								_: 1
							}, 8, ["rows", "columns"])];
						}),
						_: 1
					}, f, g));
					else return [a(h(I), { class: "flex items-center" }, {
						default: y(() => [a("div", { class: "flex-1" }, [a(h(L), null, {
							default: y(() => [i(m(e.$t("Links")), 1)]),
							_: 1
						}), a(h(P), null, {
							default: y(() => [i(m(e.$t("Font resource links")), 1)]),
							_: 1
						})]), l.value ? (d(), n(h(z), {
							key: 0,
							fields: h(p),
							schema: h(_),
							title: e.$t("Add link"),
							description: e.$t("Add a font resource link"),
							handle: (e) => b(e)
						}, {
							default: y(() => [a(h(J), { loading: s.value }, {
								default: y(() => [i(m(e.$t("Add new")), 1)]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						}, 8, [
							"fields",
							"schema",
							"title",
							"description",
							"handle"
						])) : r("", !0)]),
						_: 1
					}), a(h(N), null, {
						default: y(() => [a(h(R), {
							rows: u.value,
							columns: h(v),
							"hide-pagination": ""
						}, {
							"row-actions": y(({ row: t }) => [l.value ? (d(), n("div", {
								key: 0,
								class: "flex items-center justify-end gap-2"
							}, [a(h(z), {
								fields: h(p),
								schema: h(_),
								values: t,
								title: e.$t("Edit link"),
								description: e.$t("Update the font resource link"),
								handle: (e) => b(e, t)
							}, {
								default: y(() => [a(h(J), {
									variant: "ghost",
									size: "icon"
								}, {
									default: y(() => [a(h(H), { name: "Edit" })]),
									_: 1
								})]),
								_: 1
							}, 8, [
								"fields",
								"schema",
								"values",
								"title",
								"description",
								"handle"
							]), a(h(q), {
								variant: "ghost",
								size: "icon",
								loading: c.value.includes(t.href),
								onConfirm: (e) => S(t)
							}, {
								default: y(() => [a(h(H), { name: "Trash2" })]),
								_: 1
							}, 8, ["loading", "onConfirm"])])) : r("", !0)]),
							_: 1
						}, 8, ["rows", "columns"])]),
						_: 1
					})];
				}),
				_: 1
			}, o));
		};
	}
}), Ue = He.setup;
He.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/FontLinks.vue"), Ue ? Ue(e, t) : void 0;
};
var We = He, Ge = /*@__PURE__*/ o({
	__name: "[id]",
	__ssrInlineRender: !0,
	setup(e) {
		let o = ae(), s = se(), p = oe("tab", "links"), g = f(), _ = f(!1), v = f(!1), b = t(() => g.value?.source === "user"), { handleSubmit: S, setValues: T } = ie(Y.create((e) => e.object({
			name: e.string(),
			description: e.optional(e.string(), "")
		})));
		async function E() {
			_.value = !0;
			let [e, t] = await j.try("/api/design/fonts");
			if (e) {
				_.value = !1;
				return;
			}
			let n = t.find((e) => e.id === o.params.id);
			n ? (g.value = n, T({
				name: n.name,
				description: n.description
			}), _.value = !1) : await s.replace("/admin/design/fonts");
		}
		return S(async (e) => {
			if (!g.value || !b.value) return;
			v.value = !0;
			let [t] = await j.try("/api/design/fonts", {
				method: "PUT",
				data: {
					...g.value,
					...e,
					source: void 0
				}
			});
			v.value = !1, t || await E();
		}), u(E), (e, t, o, s) => {
			g.value ? (t(`<form${C(l({ class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4" }, s))}><div class="w-full flex items-center justify-between"><div>`), t(w(h(me), null, {
				default: y((e, t, n, r) => {
					if (t) t(`${x(g.value.name || g.value.id)}`);
					else return [i(m(g.value.name || g.value.id), 1)];
				}),
				_: 1
			}, o)), t(w(h(U), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Manage font details, links, faces, and context"))}`);
					else return [i(m(e.$t("Manage font details, links, faces, and context")), 1)];
				}),
				_: 1
			}, o)), t("</div></div><div class=\"w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6\">"), t(w(h(M), null, {
				default: y((t, o, s, c) => {
					if (o) o(w(h(I), null, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Details"))}`);
									else return [i(m(e.$t("Details")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Font information"))}`);
									else return [i(m(e.$t("Font information")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(L), null, {
								default: y(() => [i(m(e.$t("Details")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Font information")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, c)), o(w(h(N), { class: "space-y-4" }, {
						default: y((t, n, r, i) => {
							if (n) n(w(h(K), {
								label: e.$t("ID"),
								"model-value": g.value.id,
								readonly: !0
							}, null, r, i)), n(w(h(K), {
								label: e.$t("Source"),
								"model-value": g.value.source,
								readonly: !0
							}, null, r, i)), n(w(h(V), {
								name: "name",
								label: e.$t("Name"),
								readonly: !b.value
							}, null, r, i)), n(w(h(V), {
								name: "description",
								label: e.$t("Description"),
								readonly: !b.value
							}, null, r, i));
							else return [
								a(h(K), {
									label: e.$t("ID"),
									"model-value": g.value.id,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								a(h(K), {
									label: e.$t("Source"),
									"model-value": g.value.source,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								a(h(V), {
									name: "name",
									label: e.$t("Name"),
									readonly: !b.value
								}, null, 8, ["label", "readonly"]),
								a(h(V), {
									name: "description",
									label: e.$t("Description"),
									readonly: !b.value
								}, null, 8, ["label", "readonly"])
							];
						}),
						_: 1
					}, s, c)), b.value ? o(w(h(F), { class: "flex justify-end" }, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(J), {
								type: "submit",
								loading: v.value
							}, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Save"))}`);
									else return [i(m(e.$t("Save")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(J), {
								type: "submit",
								loading: v.value
							}, {
								default: y(() => [i(m(e.$t("Save")), 1)]),
								_: 1
							}, 8, ["loading"])];
						}),
						_: 1
					}, s, c)) : o("<!---->");
					else return [
						a(h(I), null, {
							default: y(() => [a(h(L), null, {
								default: y(() => [i(m(e.$t("Details")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Font information")), 1)]),
								_: 1
							})]),
							_: 1
						}),
						a(h(N), { class: "space-y-4" }, {
							default: y(() => [
								a(h(K), {
									label: e.$t("ID"),
									"model-value": g.value.id,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								a(h(K), {
									label: e.$t("Source"),
									"model-value": g.value.source,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								a(h(V), {
									name: "name",
									label: e.$t("Name"),
									readonly: !b.value
								}, null, 8, ["label", "readonly"]),
								a(h(V), {
									name: "description",
									label: e.$t("Description"),
									readonly: !b.value
								}, null, 8, ["label", "readonly"])
							]),
							_: 1
						}),
						b.value ? (d(), n(h(F), {
							key: 0,
							class: "flex justify-end"
						}, {
							default: y(() => [a(h(J), {
								type: "submit",
								loading: v.value
							}, {
								default: y(() => [i(m(e.$t("Save")), 1)]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						})) : r("", !0)
					];
				}),
				_: 1
			}, o)), t("</div><div class=\"w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6\">"), t(w(h(ge), {
				modelValue: h(p),
				"onUpdate:modelValue": (e) => c(p) ? p.value = e : null,
				class: "w-full"
			}, {
				default: y((t, n, r, o) => {
					if (n) n(w(h(_e), null, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(G), { value: "links" }, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Links"))}`);
									else return [i(m(e.$t("Links")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(G), { value: "faces" }, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Faces"))}`);
									else return [i(m(e.$t("Faces")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(G), { value: "context" }, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Context"))}`);
									else return [i(m(e.$t("Context")), 1)];
								}),
								_: 1
							}, r, o));
							else return [
								a(h(G), { value: "links" }, {
									default: y(() => [i(m(e.$t("Links")), 1)]),
									_: 1
								}),
								a(h(G), { value: "faces" }, {
									default: y(() => [i(m(e.$t("Faces")), 1)]),
									_: 1
								}),
								a(h(G), { value: "context" }, {
									default: y(() => [i(m(e.$t("Context")), 1)]),
									_: 1
								})
							];
						}),
						_: 1
					}, r, o)), n(w(h(W), { value: "links" }, {
						default: y((e, t, n, r) => {
							if (t) t(w(We, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, n, r));
							else return [a(We, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, 8, ["font", "onUpdate:font"])];
						}),
						_: 1
					}, r, o)), n(w(h(W), { value: "faces" }, {
						default: y((e, t, n, r) => {
							if (t) t(w(Re, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, n, r));
							else return [a(Re, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, 8, ["font", "onUpdate:font"])];
						}),
						_: 1
					}, r, o)), n(w(h(W), { value: "context" }, {
						default: y((e, t, n, r) => {
							if (t) t(w(Ve, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, n, r));
							else return [a(Ve, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, 8, ["font", "onUpdate:font"])];
						}),
						_: 1
					}, r, o));
					else return [
						a(h(_e), null, {
							default: y(() => [
								a(h(G), { value: "links" }, {
									default: y(() => [i(m(e.$t("Links")), 1)]),
									_: 1
								}),
								a(h(G), { value: "faces" }, {
									default: y(() => [i(m(e.$t("Faces")), 1)]),
									_: 1
								}),
								a(h(G), { value: "context" }, {
									default: y(() => [i(m(e.$t("Context")), 1)]),
									_: 1
								})
							]),
							_: 1
						}),
						a(h(W), { value: "links" }, {
							default: y(() => [a(We, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, 8, ["font", "onUpdate:font"])]),
							_: 1
						}),
						a(h(W), { value: "faces" }, {
							default: y(() => [a(Re, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, 8, ["font", "onUpdate:font"])]),
							_: 1
						}),
						a(h(W), { value: "context" }, {
							default: y(() => [a(Ve, {
								font: g.value,
								"onUpdate:font": (e) => g.value = e
							}, null, 8, ["font", "onUpdate:font"])]),
							_: 1
						})
					];
				}),
				_: 1
			}, o)), t("</div></form>")) : _.value ? t(w(h(M), l({ class: "p-6 text-sm text-muted-foreground" }, s), {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Loading..."))}`);
					else return [i(m(e.$t("Loading...")), 1)];
				}),
				_: 1
			}, o)) : t("<!---->");
		};
	}
}), Ke = /* @__PURE__ */ Te({ default: () => Je }), qe = Ge.setup;
Ge.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/fonts/[id].vue"), qe ? qe(e, t) : void 0;
};
var Je = Ge, Ye = /*@__PURE__*/ o({
	__name: "index",
	__ssrInlineRender: !0,
	setup(e) {
		let o = f([]), s = f(!1), c = f([]), l = f([]), p = f(!1), g = k({
			id: { component: "hidden" },
			name: {
				component: "text-field",
				label: $t("Name")
			},
			description: {
				component: "text-field",
				label: $t("Description")
			}
		}), _ = k({ name: {
			component: "text-field",
			label: $t("Font name")
		} }), v = Y.create((e) => e.object({ name: e.string() })), b = O([
			{
				id: "enabled",
				field: "enabled",
				class: "max-w-4"
			},
			{
				id: "name",
				label: $t("Name"),
				field: "name"
			},
			{
				id: "description",
				label: $t("Description"),
				field: "description"
			},
			{
				id: "source",
				label: $t("Source"),
				field: "source"
			},
			{ id: "actions" }
		]), S = t(() => [...o.value].sort((e, t) => e.name.localeCompare(t.name)));
		async function C() {
			s.value = !0;
			let [e, t] = await j.try("/api/design/fonts");
			e || (o.value = t), s.value = !1;
		}
		async function T(e) {
			let [t] = await j.try("/api/design/fonts", {
				method: "PUT",
				data: e
			});
			t || await C();
		}
		async function E(e) {
			let t = e.name.trim(), n = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), r = encodeURIComponent(t).replace(/%20/g, "+");
			await T({
				id: n,
				name: t,
				description: `${t} Google Font`,
				enabled: !1,
				face: [],
				link: [
					{
						id: "google-fonts-api",
						rel: "preconnect",
						href: "https://fonts.googleapis.com"
					},
					{
						id: "google-fonts-static",
						rel: "preconnect",
						crossorigin: !0,
						href: "https://fonts.gstatic.com"
					},
					{
						id: `font-${n}`,
						rel: "stylesheet",
						href: `https://fonts.googleapis.com/css2?family=${r}:ital,wght@0,100..900;1,100..900&display=swap`
					}
				]
			});
		}
		async function D(e) {
			c.value.push(e);
			let [t] = await j.try(`/api/design/fonts/${encodeURIComponent(e)}`, { method: "DELETE" });
			c.value = c.value.filter((t) => t !== e), t || await C();
		}
		async function A(e) {
			l.value.push(e);
			let [t, n] = await j.try(`/api/design/fonts/${encodeURIComponent(e)}/toggle`, { method: "POST" });
			if (l.value = l.value.filter((t) => t !== e), !t) {
				let t = o.value.find((t) => t.id === e);
				t && (t.enabled = n.enabled);
			}
		}
		return u(C), (e, t, o, u) => {
			t("<!--[--><div class=\"mb-6 flex\"><div class=\"flex-1\">"), t(w(h(me), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Fonts"))}`);
					else return [i(m(e.$t("Fonts")), 1)];
				}),
				_: 1
			}, o)), t(w(h(U), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Manage design fonts"))}`);
					else return [i(m(e.$t("Manage design fonts")), 1)];
				}),
				_: 1
			}, o)), t("</div><div class=\"flex items-center gap-2\">"), t(w(h(z), {
				fields: h(g),
				schema: h(Fe)(),
				values: { id: "" },
				title: e.$t("Add new font"),
				description: e.$t("Create a design font"),
				handle: T
			}, {
				default: y((t, n, r, o) => {
					if (n) n(w(h(J), null, {
						default: y((t, n, r, a) => {
							if (n) n(`${x(e.$t("Add new"))}`);
							else return [i(m(e.$t("Add new")), 1)];
						}),
						_: 1
					}, r, o));
					else return [a(h(J), null, {
						default: y(() => [i(m(e.$t("Add new")), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, o)), t(w(h(ce), null, {
				default: y((t, n, r, o) => {
					if (n) n(w(h(de), { "as-child": "" }, {
						default: y((e, t, n, r) => {
							if (t) t(w(h(J), {
								variant: "outline",
								size: "icon"
							}, {
								default: y((e, t, n, r) => {
									if (t) t(w(h(H), { name: "MoreVertical" }, null, n, r));
									else return [a(h(H), { name: "MoreVertical" })];
								}),
								_: 1
							}, n, r));
							else return [a(h(J), {
								variant: "outline",
								size: "icon"
							}, {
								default: y(() => [a(h(H), { name: "MoreVertical" })]),
								_: 1
							})];
						}),
						_: 1
					}, r, o)), n(w(h(le), { align: "end" }, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(ue), { onSelect: (e) => p.value = !0 }, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Add Google Font"))}`);
									else return [i(m(e.$t("Add Google Font")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(ue), { onSelect: (e) => p.value = !0 }, {
								default: y(() => [i(m(e.$t("Add Google Font")), 1)]),
								_: 1
							}, 8, ["onSelect"])];
						}),
						_: 1
					}, r, o));
					else return [a(h(de), { "as-child": "" }, {
						default: y(() => [a(h(J), {
							variant: "outline",
							size: "icon"
						}, {
							default: y(() => [a(h(H), { name: "MoreVertical" })]),
							_: 1
						})]),
						_: 1
					}), a(h(le), { align: "end" }, {
						default: y(() => [a(h(ue), { onSelect: (e) => p.value = !0 }, {
							default: y(() => [i(m(e.$t("Add Google Font")), 1)]),
							_: 1
						}, 8, ["onSelect"])]),
						_: 1
					})];
				}),
				_: 1
			}, o)), t(w(h(z), {
				open: p.value,
				"onUpdate:open": (e) => p.value = e,
				fields: h(_),
				schema: h(v),
				title: e.$t("Add Google Font"),
				description: e.$t("Create a font from Google Fonts"),
				handle: E
			}, null, o)), t("</div></div>"), t(w(h(ve), {
				loading: s.value,
				"onUpdate:loading": (e) => s.value = e,
				rows: S.value,
				columns: h(b),
				"hide-pagination": ""
			}, {
				"row-enabled": y(({ row: t }, n, r, i) => {
					if (n) n(w(h(he), {
						"model-value": t.enabled,
						label: e.$t("Active"),
						disabled: l.value.includes(t.id),
						"onUpdate:modelValue": (e) => A(t.id)
					}, null, r, i));
					else return [a(h(he), {
						"model-value": t.enabled,
						label: e.$t("Active"),
						disabled: l.value.includes(t.id),
						"onUpdate:modelValue": (e) => A(t.id)
					}, null, 8, [
						"model-value",
						"label",
						"disabled",
						"onUpdate:modelValue"
					])];
				}),
				"row-actions": y(({ row: e }, t, i, o) => {
					if (t) t(`<div class="flex items-center justify-end gap-2"${o}>`), t(w(h(J), {
						variant: "ghost",
						size: "icon",
						to: `/admin/design/fonts/${e.id}`
					}, {
						default: y((t, n, r, i) => {
							if (n) n(w(h(H), { name: e.source === "user" ? "Edit" : "Edit2" }, null, r, i));
							else return [a(h(H), { name: e.source === "user" ? "Edit" : "Edit2" }, null, 8, ["name"])];
						}),
						_: 2
					}, i, o)), e.source === "user" ? t(w(h(q), {
						variant: "ghost",
						size: "icon",
						loading: c.value.includes(e.id),
						onConfirm: (t) => D(e.id)
					}, {
						default: y((e, t, n, r) => {
							if (t) t(w(h(H), { name: "Trash2" }, null, n, r));
							else return [a(h(H), { name: "Trash2" })];
						}),
						_: 2
					}, i, o)) : t("<!---->"), t("</div>");
					else return [a("div", { class: "flex items-center justify-end gap-2" }, [a(h(J), {
						variant: "ghost",
						size: "icon",
						to: `/admin/design/fonts/${e.id}`
					}, {
						default: y(() => [a(h(H), { name: e.source === "user" ? "Edit" : "Edit2" }, null, 8, ["name"])]),
						_: 2
					}, 1032, ["to"]), e.source === "user" ? (d(), n(h(q), {
						key: 0,
						variant: "ghost",
						size: "icon",
						loading: c.value.includes(e.id),
						onConfirm: (t) => D(e.id)
					}, {
						default: y(() => [a(h(H), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])) : r("", !0)])];
				}),
				_: 1
			}, o)), t("<!--]-->");
		};
	}
}), Xe = /* @__PURE__ */ Te({ default: () => Qe }), Ze = Ye.setup;
Ye.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/fonts/index.vue"), Ze ? Ze(e, t) : void 0;
};
var Qe = Ye, Z = Y.v, $e = Z.looseObject({
	type: Z.picklist(["string", "select"]),
	label: Z.optional(Z.string()),
	description: Z.optional(Z.string()),
	default: Z.optional(Z.string())
});
function et() {
	return Z.object({
		id: Z.string(),
		source: Z.optional(Z.string()),
		name: Z.optional(Z.string()),
		tokens: Z.optional(Z.record(Z.string(), Z.string()), {}),
		options: Z.optional(Z.record(Z.string(), $e), {}),
		config: Z.optional(Z.record(Z.string(), Z.any()), {})
	});
}
et.create = () => Y.create((e) => e.object({
	id: e.string(),
	name: e.optional(e.string())
})), et.update = () => Y.create((e) => e.object({ name: e.optional(e.string()) }));
// src/client/components/PalletOptions.vue?vue&type=script&setup=true&lang.ts
var tt = /*@__PURE__*/ o({
	__name: "PalletOptions",
	__ssrInlineRender: !0,
	props: {
		pallet: { required: !0 },
		palletModifiers: {}
	},
	emits: ["update:pallet"],
	setup(e) {
		let o = g(e, "pallet"), s = f(!1), c = Y.create((e) => e.record(e.string(), e.any())), { handleSubmit: l, setValues: u } = ie(c), p = t(() => Object.fromEntries(Object.entries(o.value.options).map(([e, t]) => [e, {
			component: t.type === "select" ? "select" : "text-field",
			label: t.label || e,
			hint: t.description,
			options: t.options || []
		}])));
		function _() {
			return Object.fromEntries(Object.entries(o.value.options).map(([e, t]) => [e, o.value.config?.[e] ?? t.default ?? ""]));
		}
		async function S(e) {
			s.value = !0;
			let [t] = await j.try("/api/design/pallets/options", {
				method: "POST",
				data: {
					id: o.value.id,
					options: e
				}
			});
			s.value = !1, t || (o.value = {
				...o.value,
				config: e
			});
		}
		v(() => [o.value.options, o.value.config], () => {
			u(_());
		}, { immediate: !0 });
		let C = l(S);
		return (e, t, o, c) => {
			t(w(h(M), c, {
				default: y((t, o, c, l) => {
					if (o) o(w(h(I), null, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Options"))}`);
									else return [i(m(e.$t("Options")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Configure pallet options"))}`);
									else return [i(m(e.$t("Configure pallet options")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(L), null, {
								default: y(() => [i(m(e.$t("Options")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Configure pallet options")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, c, l)), o(`<form${l}>`), o(w(h(N), { class: "space-y-4" }, {
						default: y((t, i, o, s) => {
							if (i) i(w(h(fe), { fields: p.value }, null, o, s)), Object.keys(p.value).length === 0 ? i(`<p class="text-sm text-muted-foreground"${s}>${x(e.$t("This pallet has no options."))}</p>`) : i("<!---->");
							else return [a(h(fe), { fields: p.value }, null, 8, ["fields"]), Object.keys(p.value).length === 0 ? (d(), n("p", {
								key: 0,
								class: "text-sm text-muted-foreground"
							}, m(e.$t("This pallet has no options.")), 1)) : r("", !0)];
						}),
						_: 1
					}, c, l)), Object.keys(p.value).length > 0 ? o(w(h(F), { class: "flex justify-end" }, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(J), {
								type: "submit",
								loading: s.value
							}, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Save"))}`);
									else return [i(m(e.$t("Save")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(J), {
								type: "submit",
								loading: s.value
							}, {
								default: y(() => [i(m(e.$t("Save")), 1)]),
								_: 1
							}, 8, ["loading"])];
						}),
						_: 1
					}, c, l)) : o("<!---->"), o("</form>");
					else return [a(h(I), null, {
						default: y(() => [a(h(L), null, {
							default: y(() => [i(m(e.$t("Options")), 1)]),
							_: 1
						}), a(h(P), null, {
							default: y(() => [i(m(e.$t("Configure pallet options")), 1)]),
							_: 1
						})]),
						_: 1
					}), a("form", { onSubmit: b(h(C), ["prevent"]) }, [a(h(N), { class: "space-y-4" }, {
						default: y(() => [a(h(fe), { fields: p.value }, null, 8, ["fields"]), Object.keys(p.value).length === 0 ? (d(), n("p", {
							key: 0,
							class: "text-sm text-muted-foreground"
						}, m(e.$t("This pallet has no options.")), 1)) : r("", !0)]),
						_: 1
					}), Object.keys(p.value).length > 0 ? (d(), n(h(F), {
						key: 0,
						class: "flex justify-end"
					}, {
						default: y(() => [a(h(J), {
							type: "submit",
							loading: s.value
						}, {
							default: y(() => [i(m(e.$t("Save")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})) : r("", !0)], 40, ["onSubmit"])];
				}),
				_: 1
			}, o));
		};
	}
}), nt = tt.setup;
tt.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/PalletOptions.vue"), nt ? nt(e, t) : void 0;
};
var rt = tt;
// src/shared/utils/parseToken.ts
function it(e) {
	let [t] = e.split(":");
	return t;
}
function at(e, t) {
	function n(r, i) {
		let a = r.indexOf(":"), o = a === -1 ? "literal" : r.slice(0, a), s = a === -1 ? r : r.slice(a + 1);
		if (a === -1 || r.slice(0, a) !== "ref") return {
			original: t,
			raw: r,
			type: o,
			value: s
		};
		let c = r.slice(a + 1), l = e[c];
		return l === void 0 ? {
			original: t,
			raw: r,
			type: o,
			value: null
		} : i.has(c) ? {
			original: t,
			raw: r,
			type: o,
			value: s
		} : (i.add(c), n(l, i));
	}
	return n(t, /* @__PURE__ */ new Set());
}
// src/client/components/TokenValue.vue?vue&type=script&setup=true&lang.ts
var ot = /*@__PURE__*/ o({
	__name: "TokenValue",
	__ssrInlineRender: !0,
	props: {
		tokens: {},
		value: {}
	},
	setup(e) {
		let n = e, r = t(() => at(n.tokens, n.value));
		return (e, t, i, a) => {
			t(`<div${C(l({ class: "flex items-center gap-2" }, a))}>`), r.value.type === "color" ? t(`<span class="size-4 shrink-0 rounded border" style="${E({ backgroundColor: r.value.value })}"></span>`) : t("<!---->"), t(`<span>${x(n.value)}</span></div>`);
		};
	}
}), st = ot.setup;
ot.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/TokenValue.vue"), st ? st(e, t) : void 0;
};
var ct = ot, lt = /*@__PURE__*/ o({
	__name: "PalletTokens",
	__ssrInlineRender: !0,
	props: {
		pallet: { required: !0 },
		palletModifiers: {}
	},
	emits: ["update:pallet"],
	setup(e) {
		let o = g(e, "pallet"), s = f(!1), c = f([]), l = t(() => o.value.source === "user"), u = t(() => Object.entries(o.value.tokens).map(([e, t]) => ({
			name: e,
			value: t
		}))), p = k({
			name: {
				component: "text-field",
				label: $t("Name")
			},
			value: {
				component: "text-field",
				label: $t("Value")
			}
		}), _ = Y.create((e) => e.object({
			name: e.string(),
			value: e.string()
		})), v = O([
			{
				id: "name",
				label: $t("Name"),
				field: "name"
			},
			{
				id: "value",
				label: $t("Value"),
				field: "value"
			},
			{ id: "actions" }
		]);
		async function b(e) {
			if (!l.value) return;
			s.value = !0;
			let [t] = await j.try("/api/design/pallets", {
				method: "PUT",
				data: {
					...o.value,
					tokens: e,
					source: void 0
				}
			});
			s.value = !1, t || (o.value = {
				...o.value,
				tokens: e
			});
		}
		async function S(e, t) {
			let n = { ...o.value.tokens };
			t && t !== e.name && delete n[t], n[e.name] = e.value, await b(n);
		}
		async function C(e) {
			c.value.push(e);
			let t = { ...o.value.tokens };
			delete t[e], await b(t), c.value = c.value.filter((t) => t !== e);
		}
		return (e, t, f, g) => {
			t(w(h(M), g, {
				default: y((t, f, g, b) => {
					if (f) f(w(h(I), { class: "flex items-center" }, {
						default: y((t, o, c, u) => {
							if (o) o(`<div class="flex-1"${u}>`), o(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Tokens"))}`);
									else return [i(m(e.$t("Tokens")), 1)];
								}),
								_: 1
							}, c, u)), o(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Pallet token values"))}`);
									else return [i(m(e.$t("Pallet token values")), 1)];
								}),
								_: 1
							}, c, u)), o(`</div><div${u}>`), l.value ? o(w(h(z), {
								fields: h(p),
								schema: h(_),
								title: e.$t("Add token"),
								description: e.$t("Add a token to this pallet"),
								handle: (e) => S(e)
							}, {
								default: y((t, n, r, o) => {
									if (n) n(w(h(J), { loading: s.value }, {
										default: y((t, n, r, a) => {
											if (n) n(`${x(e.$t("Add new"))}`);
											else return [i(m(e.$t("Add new")), 1)];
										}),
										_: 1
									}, r, o));
									else return [a(h(J), { loading: s.value }, {
										default: y(() => [i(m(e.$t("Add new")), 1)]),
										_: 1
									}, 8, ["loading"])];
								}),
								_: 1
							}, c, u)) : o("<!---->"), o("</div>");
							else return [a("div", { class: "flex-1" }, [a(h(L), null, {
								default: y(() => [i(m(e.$t("Tokens")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Pallet token values")), 1)]),
								_: 1
							})]), a("div", null, [l.value ? (d(), n(h(z), {
								key: 0,
								fields: h(p),
								schema: h(_),
								title: e.$t("Add token"),
								description: e.$t("Add a token to this pallet"),
								handle: (e) => S(e)
							}, {
								default: y(() => [a(h(J), { loading: s.value }, {
									default: y(() => [i(m(e.$t("Add new")), 1)]),
									_: 1
								}, 8, ["loading"])]),
								_: 1
							}, 8, [
								"fields",
								"schema",
								"title",
								"description",
								"handle"
							])) : r("", !0)])];
						}),
						_: 1
					}, g, b)), f(w(h(N), null, {
						default: y((t, i, s, f) => {
							if (i) i(w(h(R), {
								rows: u.value,
								columns: h(v),
								"hide-pagination": ""
							}, {
								"row-value": y(({ row: e }, t, n, r) => {
									if (t) t(w(ct, {
										tokens: o.value.tokens,
										value: e.value
									}, null, n, r));
									else return [a(ct, {
										tokens: o.value.tokens,
										value: e.value
									}, null, 8, ["tokens", "value"])];
								}),
								"row-actions": y(({ row: t }, i, o, s) => {
									if (i) l.value ? (i(`<div class="flex items-center justify-end gap-2"${s}>`), i(w(h(z), {
										fields: h(p),
										schema: h(_),
										values: t,
										title: e.$t("Edit token"),
										description: e.$t("Update the token value"),
										handle: (e) => S(e, t.name)
									}, {
										default: y((e, t, n, r) => {
											if (t) t(w(h(J), {
												variant: "ghost",
												size: "icon"
											}, {
												default: y((e, t, n, r) => {
													if (t) t(w(h(H), { name: "Edit" }, null, n, r));
													else return [a(h(H), { name: "Edit" })];
												}),
												_: 2
											}, n, r));
											else return [a(h(J), {
												variant: "ghost",
												size: "icon"
											}, {
												default: y(() => [a(h(H), { name: "Edit" })]),
												_: 1
											})];
										}),
										_: 2
									}, o, s)), i(w(h(q), {
										variant: "ghost",
										size: "icon",
										loading: c.value.includes(t.name),
										onConfirm: (e) => C(t.name)
									}, {
										default: y((e, t, n, r) => {
											if (t) t(w(h(H), { name: "Trash2" }, null, n, r));
											else return [a(h(H), { name: "Trash2" })];
										}),
										_: 2
									}, o, s)), i("</div>")) : i("<!---->");
									else return [l.value ? (d(), n("div", {
										key: 0,
										class: "flex items-center justify-end gap-2"
									}, [a(h(z), {
										fields: h(p),
										schema: h(_),
										values: t,
										title: e.$t("Edit token"),
										description: e.$t("Update the token value"),
										handle: (e) => S(e, t.name)
									}, {
										default: y(() => [a(h(J), {
											variant: "ghost",
											size: "icon"
										}, {
											default: y(() => [a(h(H), { name: "Edit" })]),
											_: 1
										})]),
										_: 1
									}, 8, [
										"fields",
										"schema",
										"values",
										"title",
										"description",
										"handle"
									]), a(h(q), {
										variant: "ghost",
										size: "icon",
										loading: c.value.includes(t.name),
										onConfirm: (e) => C(t.name)
									}, {
										default: y(() => [a(h(H), { name: "Trash2" })]),
										_: 1
									}, 8, ["loading", "onConfirm"])])) : r("", !0)];
								}),
								_: 1
							}, s, f));
							else return [a(h(R), {
								rows: u.value,
								columns: h(v),
								"hide-pagination": ""
							}, {
								"row-value": y(({ row: e }) => [a(ct, {
									tokens: o.value.tokens,
									value: e.value
								}, null, 8, ["tokens", "value"])]),
								"row-actions": y(({ row: t }) => [l.value ? (d(), n("div", {
									key: 0,
									class: "flex items-center justify-end gap-2"
								}, [a(h(z), {
									fields: h(p),
									schema: h(_),
									values: t,
									title: e.$t("Edit token"),
									description: e.$t("Update the token value"),
									handle: (e) => S(e, t.name)
								}, {
									default: y(() => [a(h(J), {
										variant: "ghost",
										size: "icon"
									}, {
										default: y(() => [a(h(H), { name: "Edit" })]),
										_: 1
									})]),
									_: 1
								}, 8, [
									"fields",
									"schema",
									"values",
									"title",
									"description",
									"handle"
								]), a(h(q), {
									variant: "ghost",
									size: "icon",
									loading: c.value.includes(t.name),
									onConfirm: (e) => C(t.name)
								}, {
									default: y(() => [a(h(H), { name: "Trash2" })]),
									_: 1
								}, 8, ["loading", "onConfirm"])])) : r("", !0)]),
								_: 1
							}, 8, ["rows", "columns"])];
						}),
						_: 1
					}, g, b));
					else return [a(h(I), { class: "flex items-center" }, {
						default: y(() => [a("div", { class: "flex-1" }, [a(h(L), null, {
							default: y(() => [i(m(e.$t("Tokens")), 1)]),
							_: 1
						}), a(h(P), null, {
							default: y(() => [i(m(e.$t("Pallet token values")), 1)]),
							_: 1
						})]), a("div", null, [l.value ? (d(), n(h(z), {
							key: 0,
							fields: h(p),
							schema: h(_),
							title: e.$t("Add token"),
							description: e.$t("Add a token to this pallet"),
							handle: (e) => S(e)
						}, {
							default: y(() => [a(h(J), { loading: s.value }, {
								default: y(() => [i(m(e.$t("Add new")), 1)]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						}, 8, [
							"fields",
							"schema",
							"title",
							"description",
							"handle"
						])) : r("", !0)])]),
						_: 1
					}), a(h(N), null, {
						default: y(() => [a(h(R), {
							rows: u.value,
							columns: h(v),
							"hide-pagination": ""
						}, {
							"row-value": y(({ row: e }) => [a(ct, {
								tokens: o.value.tokens,
								value: e.value
							}, null, 8, ["tokens", "value"])]),
							"row-actions": y(({ row: t }) => [l.value ? (d(), n("div", {
								key: 0,
								class: "flex items-center justify-end gap-2"
							}, [a(h(z), {
								fields: h(p),
								schema: h(_),
								values: t,
								title: e.$t("Edit token"),
								description: e.$t("Update the token value"),
								handle: (e) => S(e, t.name)
							}, {
								default: y(() => [a(h(J), {
									variant: "ghost",
									size: "icon"
								}, {
									default: y(() => [a(h(H), { name: "Edit" })]),
									_: 1
								})]),
								_: 1
							}, 8, [
								"fields",
								"schema",
								"values",
								"title",
								"description",
								"handle"
							]), a(h(q), {
								variant: "ghost",
								size: "icon",
								loading: c.value.includes(t.name),
								onConfirm: (e) => C(t.name)
							}, {
								default: y(() => [a(h(H), { name: "Trash2" })]),
								_: 1
							}, 8, ["loading", "onConfirm"])])) : r("", !0)]),
							_: 1
						}, 8, ["rows", "columns"])]),
						_: 1
					})];
				}),
				_: 1
			}, f));
		};
	}
}), ut = lt.setup;
lt.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/PalletTokens.vue"), ut ? ut(e, t) : void 0;
};
var dt = lt, ft = /*@__PURE__*/ o({
	__name: "[id]",
	__ssrInlineRender: !0,
	setup(e) {
		let o = ae(), s = se(), p = oe("tab", "tokens"), g = f(), _ = f(!1), v = f(!1), { handleSubmit: S, setValues: T } = ie(et.update()), E = t(() => g.value?.source === "user");
		async function D() {
			_.value = !0;
			let [e, t] = await j.try("/api/design/pallets");
			if (e) {
				_.value = !1;
				return;
			}
			let n = t.find((e) => e.id === o.params.id);
			n ? (g.value = n, T({ name: n.name }), _.value = !1) : await s.replace("/admin/design/pallets");
		}
		async function O(e) {
			if (!g.value || !E.value) return;
			v.value = !0;
			let [t] = await j.try("/api/design/pallets", {
				method: "PUT",
				data: {
					...g.value,
					...e,
					source: void 0
				}
			});
			v.value = !1, t || await D();
		}
		let k = S(async (e) => {
			g.value && await O({
				...g.value,
				...e
			});
		});
		return u(D), (e, t, o, s) => {
			g.value ? (t(`<div${C(l({ class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4" }, s))}><div class="w-full flex items-center justify-between"><div>`), t(w(h(me), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(g.value.name || g.value.id || e.$t("Pallet"))}`);
					else return [i(m(g.value.name || g.value.id || e.$t("Pallet")), 1)];
				}),
				_: 1
			}, o)), t(w(h(U), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Manage pallet details and tokens"))}`);
					else return [i(m(e.$t("Manage pallet details and tokens")), 1)];
				}),
				_: 1
			}, o)), t("</div></div><div class=\"w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6\">"), t(w(h(M), null, {
				default: y((t, o, s, c) => {
					if (o) o(w(h(I), null, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(L), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Details"))}`);
									else return [i(m(e.$t("Details")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(P), null, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Pallet information"))}`);
									else return [i(m(e.$t("Pallet information")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(L), null, {
								default: y(() => [i(m(e.$t("Details")), 1)]),
								_: 1
							}), a(h(P), null, {
								default: y(() => [i(m(e.$t("Pallet information")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, c)), o(`<form class="space-y-4"${c}>`), o(w(h(N), { class: "space-y-4" }, {
						default: y((t, n, r, i) => {
							if (n) n(w(h(K), {
								label: e.$t("ID"),
								"model-value": g.value.id,
								readonly: !0
							}, null, r, i)), n(w(h(K), {
								label: e.$t("Source"),
								"model-value": g.value.source,
								readonly: !0
							}, null, r, i)), n(w(h(V), {
								name: "name",
								label: e.$t("Name"),
								readonly: !E.value
							}, null, r, i));
							else return [
								a(h(K), {
									label: e.$t("ID"),
									"model-value": g.value.id,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								a(h(K), {
									label: e.$t("Source"),
									"model-value": g.value.source,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								a(h(V), {
									name: "name",
									label: e.$t("Name"),
									readonly: !E.value
								}, null, 8, ["label", "readonly"])
							];
						}),
						_: 1
					}, s, c)), E.value ? o(w(h(F), { class: "flex justify-end" }, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(J), {
								type: "submit",
								loading: v.value
							}, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Save"))}`);
									else return [i(m(e.$t("Save")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(J), {
								type: "submit",
								loading: v.value
							}, {
								default: y(() => [i(m(e.$t("Save")), 1)]),
								_: 1
							}, 8, ["loading"])];
						}),
						_: 1
					}, s, c)) : o("<!---->"), o("</form>");
					else return [a(h(I), null, {
						default: y(() => [a(h(L), null, {
							default: y(() => [i(m(e.$t("Details")), 1)]),
							_: 1
						}), a(h(P), null, {
							default: y(() => [i(m(e.$t("Pallet information")), 1)]),
							_: 1
						})]),
						_: 1
					}), a("form", {
						class: "space-y-4",
						onSubmit: b(h(k), ["prevent"])
					}, [a(h(N), { class: "space-y-4" }, {
						default: y(() => [
							a(h(K), {
								label: e.$t("ID"),
								"model-value": g.value.id,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							a(h(K), {
								label: e.$t("Source"),
								"model-value": g.value.source,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							a(h(V), {
								name: "name",
								label: e.$t("Name"),
								readonly: !E.value
							}, null, 8, ["label", "readonly"])
						]),
						_: 1
					}), E.value ? (d(), n(h(F), {
						key: 0,
						class: "flex justify-end"
					}, {
						default: y(() => [a(h(J), {
							type: "submit",
							loading: v.value
						}, {
							default: y(() => [i(m(e.$t("Save")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})) : r("", !0)], 40, ["onSubmit"])];
				}),
				_: 1
			}, o)), t("</div><div class=\"w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6\">"), t(w(h(ge), {
				modelValue: h(p),
				"onUpdate:modelValue": (e) => c(p) ? p.value = e : null,
				class: "w-full"
			}, {
				default: y((t, o, s, c) => {
					if (o) o(w(h(_e), null, {
						default: y((t, n, r, o) => {
							if (n) n(w(h(G), { value: "options" }, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Options"))}`);
									else return [i(m(e.$t("Options")), 1)];
								}),
								_: 1
							}, r, o)), n(w(h(G), { value: "tokens" }, {
								default: y((t, n, r, a) => {
									if (n) n(`${x(e.$t("Tokens"))}`);
									else return [i(m(e.$t("Tokens")), 1)];
								}),
								_: 1
							}, r, o));
							else return [a(h(G), { value: "options" }, {
								default: y(() => [i(m(e.$t("Options")), 1)]),
								_: 1
							}), a(h(G), { value: "tokens" }, {
								default: y(() => [i(m(e.$t("Tokens")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, c)), o(w(h(W), { value: "options" }, {
						default: y((e, t, i, a) => {
							if (t) g.value ? t(w(rt, {
								pallet: g.value,
								"onUpdate:pallet": (e) => g.value = e
							}, null, i, a)) : t("<!---->");
							else return [g.value ? (d(), n(rt, {
								key: 0,
								pallet: g.value,
								"onUpdate:pallet": (e) => g.value = e
							}, null, 8, ["pallet", "onUpdate:pallet"])) : r("", !0)];
						}),
						_: 1
					}, s, c)), o(w(h(W), { value: "tokens" }, {
						default: y((e, t, i, a) => {
							if (t) g.value ? t(w(dt, {
								pallet: g.value,
								"onUpdate:pallet": (e) => g.value = e
							}, null, i, a)) : t("<!---->");
							else return [g.value ? (d(), n(dt, {
								key: 0,
								pallet: g.value,
								"onUpdate:pallet": (e) => g.value = e
							}, null, 8, ["pallet", "onUpdate:pallet"])) : r("", !0)];
						}),
						_: 1
					}, s, c));
					else return [
						a(h(_e), null, {
							default: y(() => [a(h(G), { value: "options" }, {
								default: y(() => [i(m(e.$t("Options")), 1)]),
								_: 1
							}), a(h(G), { value: "tokens" }, {
								default: y(() => [i(m(e.$t("Tokens")), 1)]),
								_: 1
							})]),
							_: 1
						}),
						a(h(W), { value: "options" }, {
							default: y(() => [g.value ? (d(), n(rt, {
								key: 0,
								pallet: g.value,
								"onUpdate:pallet": (e) => g.value = e
							}, null, 8, ["pallet", "onUpdate:pallet"])) : r("", !0)]),
							_: 1
						}),
						a(h(W), { value: "tokens" }, {
							default: y(() => [g.value ? (d(), n(dt, {
								key: 0,
								pallet: g.value,
								"onUpdate:pallet": (e) => g.value = e
							}, null, 8, ["pallet", "onUpdate:pallet"])) : r("", !0)]),
							_: 1
						})
					];
				}),
				_: 1
			}, o)), t("</div></div>")) : _.value ? t(w(h(M), l({ class: "p-6 text-sm text-muted-foreground" }, s), {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Loading..."))}`);
					else return [i(m(e.$t("Loading...")), 1)];
				}),
				_: 1
			}, o)) : t("<!---->");
		};
	}
}), pt = /* @__PURE__ */ Te({ default: () => ht }), mt = ft.setup;
ft.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/pallets/[id].vue"), mt ? mt(e, t) : void 0;
};
var ht = ft, gt = /*@__PURE__*/ o({
	__name: "index",
	__ssrInlineRender: !0,
	setup(o) {
		let { response: s, refresh: c } = re("/api/design/pallets", { default: () => [] }), l = f(""), u = f(!1), g = f([]), _ = f(), v = D.get("design.pallet", null), b = [
			"primary",
			"secondary",
			"accent",
			"success",
			"warning",
			"info",
			"danger"
		], C = k({
			id: {
				component: "text-field",
				label: $t("ID")
			},
			name: {
				component: "text-field",
				label: $t("Name")
			}
		}), O = t(() => {
			let e = l.value.trim().toLowerCase();
			return e ? s.value.filter((t) => t.id.toLowerCase().includes(e) || t.name?.toLowerCase().includes(e)) : s.value;
		});
		async function A(e) {
			let [t] = await j.try("/api/design/pallets", {
				method: "PUT",
				data: e
			});
			if (t) throw t;
			await c();
		}
		async function ee(e) {
			g.value.push(e);
			let [t] = await j.try(`/api/design/pallets/${encodeURIComponent(e)}`, { method: "DELETE" });
			g.value = g.value.filter((t) => t !== e), t || await c();
		}
		async function te(e) {
			_.value = e;
			let [t] = await j.try(`/api/design/pallets/${encodeURIComponent(e)}/activate`, { method: "POST" });
			t ? _.value = void 0 : window.location.reload();
		}
		return (t, o, s, c) => {
			o("<!--[--><div class=\"mb-6 flex\"><div class=\"flex-1\">"), o(w(h(me), null, {
				default: y((e, n, r, a) => {
					if (n) n(`${x(t.$t("Pallets"))}`);
					else return [i(m(t.$t("Pallets")), 1)];
				}),
				_: 1
			}, s)), o(w(h(U), null, {
				default: y((e, n, r, a) => {
					if (n) n(`${x(t.$t("Manage design pallets"))}`);
					else return [i(m(t.$t("Manage design pallets")), 1)];
				}),
				_: 1
			}, s)), o("</div><div class=\"flex items-center gap-2\">"), o(w(h(K), {
				modelValue: l.value,
				"onUpdate:modelValue": (e) => l.value = e,
				class: "max-w-48",
				placeholder: t.$t("Search")
			}, null, s)), o(w(h(z), {
				fields: h(C),
				schema: h(et).create(),
				title: t.$t("Add new pallet"),
				description: t.$t("Create a design pallet"),
				handle: A
			}, {
				default: y((e, n, r, o) => {
					if (n) n(w(h(J), null, {
						default: y((e, n, r, a) => {
							if (n) n(`${x(t.$t("Add new"))}`);
							else return [i(m(t.$t("Add new")), 1)];
						}),
						_: 1
					}, r, o));
					else return [a(h(J), null, {
						default: y(() => [i(m(t.$t("Add new")), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, s)), o("</div></div>"), u.value ? o(w(h(M), { class: "p-6 text-sm text-muted-foreground" }, {
				default: y((e, n, r, a) => {
					if (n) n(`${x(t.$t("Loading..."))}`);
					else return [i(m(t.$t("Loading...")), 1)];
				}),
				_: 1
			}, s)) : (o("<div class=\"flex flex-col gap-3\"><!--[-->"), T(O.value, (c) => {
				o(w(h(M), {
					key: c.id,
					class: "p-0"
				}, {
					default: y((o, s, l, u) => {
						if (s) s(w(h(N), { class: "flex items-center gap-6 py-4 px-4" }, {
							default: y((o, s, l, u) => {
								if (s) s(`<div class="flex flex-col flex-1 gap-2"${u}><div class="min-w-0 flex-1 font-medium text-foreground"${u}>${x(c.name || c.id)}</div><div class="flex gap-1.5"${u}><!--[-->`), T(b, (e) => {
									s(`<div class="size-8 rounded border shadow-sm" style="${E({ backgroundColor: h(at)(c.tokens, c.tokens[e] || "").value })}"${S("title", e)}${u}></div>`);
								}), s(`<!--]--></div></div><div class="flex shrink-0 items-center gap-2"${u}>`), h(v) === c.id ? s("<!---->") : s(w(h(J), {
									loading: _.value === c.id,
									onClick: (e) => te(c.id)
								}, {
									default: y((e, n, r, a) => {
										if (n) n(`${x(t.$t("Activate"))}`);
										else return [i(m(t.$t("Activate")), 1)];
									}),
									_: 2
								}, l, u)), s(w(h(J), {
									variant: "outline",
									to: `/admin/design/pallets/${encodeURIComponent(c.id)}`
								}, {
									default: y((e, n, r, a) => {
										if (n) n(`${x(t.$t("Edit"))}`);
										else return [i(m(t.$t("Edit")), 1)];
									}),
									_: 2
								}, l, u)), c.source === "user" ? s(w(h(q), {
									variant: "ghost",
									size: "icon",
									loading: g.value.includes(c.id),
									onConfirm: (e) => ee(c.id)
								}, {
									default: y((e, t, n, r) => {
										if (t) t(w(h(H), { name: "Trash2" }, null, n, r));
										else return [a(h(H), { name: "Trash2" })];
									}),
									_: 2
								}, l, u)) : s("<!---->"), s("</div>");
								else return [a("div", { class: "flex flex-col flex-1 gap-2" }, [a("div", { class: "min-w-0 flex-1 font-medium text-foreground" }, m(c.name || c.id), 1), a("div", { class: "flex gap-1.5" }, [(d(), n(e, null, p(b, (e) => a("div", {
									key: e,
									class: "size-8 rounded border shadow-sm",
									style: { backgroundColor: h(at)(c.tokens, c.tokens[e] || "").value },
									title: e
								}, null, 12, ["title"])), 64))])]), a("div", { class: "flex shrink-0 items-center gap-2" }, [
									h(v) === c.id ? r("", !0) : (d(), n(h(J), {
										key: 0,
										loading: _.value === c.id,
										onClick: (e) => te(c.id)
									}, {
										default: y(() => [i(m(t.$t("Activate")), 1)]),
										_: 1
									}, 8, ["loading", "onClick"])),
									a(h(J), {
										variant: "outline",
										to: `/admin/design/pallets/${encodeURIComponent(c.id)}`
									}, {
										default: y(() => [i(m(t.$t("Edit")), 1)]),
										_: 1
									}, 8, ["to"]),
									c.source === "user" ? (d(), n(h(q), {
										key: 1,
										variant: "ghost",
										size: "icon",
										loading: g.value.includes(c.id),
										onConfirm: (e) => ee(c.id)
									}, {
										default: y(() => [a(h(H), { name: "Trash2" })]),
										_: 1
									}, 8, ["loading", "onConfirm"])) : r("", !0)
								])];
							}),
							_: 2
						}, l, u));
						else return [a(h(N), { class: "flex items-center gap-6 py-4 px-4" }, {
							default: y(() => [a("div", { class: "flex flex-col flex-1 gap-2" }, [a("div", { class: "min-w-0 flex-1 font-medium text-foreground" }, m(c.name || c.id), 1), a("div", { class: "flex gap-1.5" }, [(d(), n(e, null, p(b, (e) => a("div", {
								key: e,
								class: "size-8 rounded border shadow-sm",
								style: { backgroundColor: h(at)(c.tokens, c.tokens[e] || "").value },
								title: e
							}, null, 12, ["title"])), 64))])]), a("div", { class: "flex shrink-0 items-center gap-2" }, [
								h(v) === c.id ? r("", !0) : (d(), n(h(J), {
									key: 0,
									loading: _.value === c.id,
									onClick: (e) => te(c.id)
								}, {
									default: y(() => [i(m(t.$t("Activate")), 1)]),
									_: 1
								}, 8, ["loading", "onClick"])),
								a(h(J), {
									variant: "outline",
									to: `/admin/design/pallets/${encodeURIComponent(c.id)}`
								}, {
									default: y(() => [i(m(t.$t("Edit")), 1)]),
									_: 1
								}, 8, ["to"]),
								c.source === "user" ? (d(), n(h(q), {
									key: 1,
									variant: "ghost",
									size: "icon",
									loading: g.value.includes(c.id),
									onConfirm: (e) => ee(c.id)
								}, {
									default: y(() => [a(h(H), { name: "Trash2" })]),
									_: 1
								}, 8, ["loading", "onConfirm"])) : r("", !0)
							])]),
							_: 2
						}, 1024)];
					}),
					_: 2
				}, s));
			}), o("<!--]--></div>")), o("<!--]-->");
		};
	}
}), _t = /* @__PURE__ */ Te({ default: () => yt }), vt = gt.setup;
gt.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/pallets/index.vue"), vt ? vt(e, t) : void 0;
};
var yt = gt, Q = Y.v;
function $() {
	return Q.object({
		name: Q.string(),
		value: Q.string(),
		source: Q.optional(Q.string())
	});
}
$.css = () => Q.object({
	root: Q.optional(Q.string(), ":root"),
	source: Q.optional(Q.extras.array(Q.string()), [])
}), $.record = () => Y.create((e) => e.pipe(e.record(e.string(), e.union([$(), e.string()])), e.transform((e) => Object.fromEntries(Object.entries(e).map(([e, t]) => typeof t == "string" ? [e, {
	name: e,
	value: t
}] : [e, t])))));
// src/client/pages/tokens/index.vue?vue&type=script&setup=true&lang.ts
var bt = /*@__PURE__*/ o({
	__name: "index",
	__ssrInlineRender: !0,
	setup(e) {
		let o = f([]), s = f(!1), l = f([]), p = oe("search", ""), g = oe("source", "", { transform: {
			get: (e) => e.split(",").filter(Boolean),
			set: (e) => e.join(",")
		} }), _ = oe("value_type", "", { transform: {
			get: (e) => e.split(",").filter(Boolean),
			set: (e) => e.join(",")
		} }), v = f([]), b = f([]), S = t(() => Object.fromEntries(o.value.map((e) => [e.name, e.value]))), C = t(() => o.value.filter((e) => {
			let t = it(e.value), n = p.value.trim().toLowerCase(), r = !0;
			return n && (r = e.name.toLowerCase().includes(n) || e.value.toLowerCase().includes(n)), g.value.length && (r &&= g.value.includes(e.source || "")), _.value.length && (r &&= _.value.includes(t)), r;
		})), T = k({
			name: {
				component: "text-field",
				label: $t("Name")
			},
			value: {
				component: "text-field",
				label: $t("Value")
			}
		}), E = O([
			{
				id: "name",
				label: $t("Name"),
				field: "name"
			},
			{
				id: "source",
				label: $t("Source"),
				field: "source"
			},
			{
				id: "value",
				label: $t("Value"),
				field: "value"
			},
			{ id: "actions" }
		]);
		async function D() {
			s.value = !0;
			let [e, t] = await j.try("/api/design/tokens");
			e || (v.value = t.map((e) => e.source || "").filter((e) => e !== "").filter((e, t, n) => n.indexOf(e) === t).map((e) => ({
				value: e,
				label: e
			})), b.value = t.map((e) => at(S.value, e.value).type).filter((e, t, n) => n.indexOf(e) === t).map((e) => ({
				value: e,
				label: e
			})), o.value = Ce(t, ["source", "name"], ["asc", "asc"]), s.value = !1);
		}
		async function A(e) {
			let [t] = await j.try("/api/design/tokens", {
				method: "PUT",
				data: e
			});
			if (t) throw t;
			te.success($t("Saved successfully")), await Se(500), window.location.reload();
		}
		async function ee(e) {
			l.value.push(e);
			let [t] = await j.try(`/api/design/tokens/${encodeURIComponent(e)}`, { method: "DELETE" });
			l.value = l.value.filter((t) => t !== e), t || await D();
		}
		async function ne() {
			s.value = !0;
			let [e] = await j.try("/api/design/tokens/refresh", { method: "POST" });
			e || await D(), s.value = !1;
		}
		return u(D), (e, t, o, u) => {
			t("<!--[--><div class=\"mb-6 flex\"><div class=\"flex-1\">"), t(w(h(me), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Tokens"))}`);
					else return [i(m(e.$t("Tokens")), 1)];
				}),
				_: 1
			}, o)), t(w(h(U), null, {
				default: y((t, n, r, a) => {
					if (n) n(`${x(e.$t("Manage design tokens"))}`);
					else return [i(m(e.$t("Manage design tokens")), 1)];
				}),
				_: 1
			}, o)), t("</div><div class=\"flex items-center gap-3\">"), t(w(h(K), {
				modelValue: h(p),
				"onUpdate:modelValue": (e) => c(p) ? p.value = e : null,
				class: "w-44",
				placeholder: e.$t("Search")
			}, null, o)), t(w(h(ye), {
				modelValue: h(g),
				"onUpdate:modelValue": (e) => c(g) ? g.value = e : null,
				class: "w-40",
				options: v.value,
				placeholder: e.$t("All sources"),
				multiple: "",
				clearable: ""
			}, null, o)), t(w(h(ye), {
				modelValue: h(_),
				"onUpdate:modelValue": (e) => c(_) ? _.value = e : null,
				class: "w-40",
				options: b.value,
				placeholder: e.$t("All types"),
				multiple: "",
				clearable: ""
			}, null, o)), t(w(h(J), {
				handler: ne,
				variant: "outline"
			}, {
				default: y((e, t, n, r) => {
					if (t) t(w(h(H), { name: "RefreshCw" }, null, n, r));
					else return [a(h(H), { name: "RefreshCw" })];
				}),
				_: 1
			}, o)), t(w(h(z), {
				fields: h(T),
				schema: h($)(),
				title: e.$t("Add new token"),
				description: e.$t("Create a design token"),
				handle: A
			}, {
				default: y((t, n, r, o) => {
					if (n) n(w(h(J), null, {
						default: y((t, n, r, a) => {
							if (n) n(`${x(e.$t("Add new"))}`);
							else return [i(m(e.$t("Add new")), 1)];
						}),
						_: 1
					}, r, o));
					else return [a(h(J), null, {
						default: y(() => [i(m(e.$t("Add new")), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, o)), t("</div></div>"), t(w(h(R), {
				loading: s.value,
				"onUpdate:loading": (e) => s.value = e,
				rows: C.value,
				columns: h(E),
				"hide-pagination": ""
			}, {
				"row-value": y(({ row: e }, t, n, r) => {
					if (t) t(w(ct, {
						tokens: S.value,
						value: e.value
					}, null, n, r));
					else return [a(ct, {
						tokens: S.value,
						value: e.value
					}, null, 8, ["tokens", "value"])];
				}),
				"row-actions": y(({ row: t }, i, o, s) => {
					if (i) i(`<div class="flex items-center justify-end gap-2"${s}>`), i(w(h(z), {
						title: e.$t("Edit token"),
						description: e.$t("Update the token type and value"),
						handle: A,
						schema: h($)(),
						fields: {
							name: { component: "hidden" },
							value: h(T).value
						},
						values: {
							name: t.name,
							value: t.value
						}
					}, {
						default: y((e, n, r, i) => {
							if (n) n(w(h(J), {
								variant: "ghost",
								size: "icon"
							}, {
								default: y((e, n, r, i) => {
									if (n) n(w(h(H), { name: t.source === "custom" ? "Edit" : "Edit2" }, null, r, i));
									else return [a(h(H), { name: t.source === "custom" ? "Edit" : "Edit2" }, null, 8, ["name"])];
								}),
								_: 2
							}, r, i));
							else return [a(h(J), {
								variant: "ghost",
								size: "icon"
							}, {
								default: y(() => [a(h(H), { name: t.source === "custom" ? "Edit" : "Edit2" }, null, 8, ["name"])]),
								_: 2
							}, 1024)];
						}),
						_: 2
					}, o, s)), t.source === "custom" ? i(w(h(q), {
						variant: "ghost",
						size: "icon",
						loading: l.value.includes(t.name),
						onConfirm: (e) => ee(t.name)
					}, {
						default: y((e, t, n, r) => {
							if (t) t(w(h(H), { name: "Trash2" }, null, n, r));
							else return [a(h(H), { name: "Trash2" })];
						}),
						_: 2
					}, o, s)) : i("<!---->"), i("</div>");
					else return [a("div", { class: "flex items-center justify-end gap-2" }, [a(h(z), {
						title: e.$t("Edit token"),
						description: e.$t("Update the token type and value"),
						handle: A,
						schema: h($)(),
						fields: {
							name: { component: "hidden" },
							value: h(T).value
						},
						values: {
							name: t.name,
							value: t.value
						}
					}, {
						default: y(() => [a(h(J), {
							variant: "ghost",
							size: "icon"
						}, {
							default: y(() => [a(h(H), { name: t.source === "custom" ? "Edit" : "Edit2" }, null, 8, ["name"])]),
							_: 2
						}, 1024)]),
						_: 2
					}, 1032, [
						"title",
						"description",
						"schema",
						"fields",
						"values"
					]), t.source === "custom" ? (d(), n(h(q), {
						key: 0,
						variant: "ghost",
						size: "icon",
						loading: l.value.includes(t.name),
						onConfirm: (e) => ee(t.name)
					}, {
						default: y(() => [a(h(H), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])) : r("", !0)])];
				}),
				_: 1
			}, o)), t("<!--]-->");
		};
	}
}), xt = /* @__PURE__ */ Te({ default: () => Ct }), St = bt.setup;
bt.setup = (e, t) => {
	let n = _();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/tokens/index.vue"), St ? St(e, t) : void 0;
};
var Ct = bt, wt = "/plugins/01MA2WS4ASGPWBT86E0HCJYMQM/vendor/styles.css";
// src/client/events/routes.ts
function Tt(e) {
	let t = {}, n = { link: {
		id: "design",
		rel: "stylesheet",
		href: wt
	} };
	for (let [r, i] of Object.entries(e)) t[r] = s(be, n, { default: () => s(i.default) });
	return t;
}
var Et = A("router:registered", ({ router: e }) => {
	e.addSource({
		files: Tt(/* #__PURE__ */ Object.assign({
			"../pages/config.vue": ke,
			"../pages/fonts/[id].vue": Ke,
			"../pages/fonts/index.vue": Xe,
			"../pages/pallets/[id].vue": pt,
			"../pages/pallets/index.vue": _t,
			"../pages/tokens/index.vue": xt
		})),
		strip: ["pages"],
		prefix: "/admin/design",
		layout: "admin",
		guard: ee("auth:required")
	});
});
export { Et as default };
