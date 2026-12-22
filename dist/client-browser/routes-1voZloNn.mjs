import { n as e } from "./rolldown-runtime-DKYsOz5J.mjs";
import * as t from "vue";
import { Comment as n, Fragment as r, Teleport as i, camelize as a, cloneVNode as o, computed as s, createBlock as c, createCommentVNode as l, createElementBlock as u, createElementVNode as d, createSlots as f, createTextVNode as p, createVNode as m, customRef as h, defineComponent as g, effectScope as _, getCurrentInstance as v, getCurrentScope as y, guardReactiveProps as b, h as x, hasInjectionContext as S, inject as C, isRef as w, isVNode as T, markRaw as E, mergeDefaults as ee, mergeModels as D, mergeProps as O, nextTick as k, normalizeClass as A, normalizeProps as j, normalizeStyle as te, onBeforeUnmount as ne, onMounted as M, onScopeDispose as N, onServerPrefetch as re, onUnmounted as ie, onUpdated as ae, openBlock as P, provide as F, reactive as oe, readonly as se, ref as I, renderList as L, renderSlot as R, resolveComponent as ce, resolveDynamicComponent as le, shallowReadonly as ue, shallowRef as de, toDisplayString as z, toHandlerKey as fe, toHandlers as pe, toRef as me, toRefs as he, toValue as ge, triggerRef as _e, unref as B, useAttrs as ve, useModel as V, vModelText as ye, vShow as be, watch as H, watchEffect as xe, watchPostEffect as Se, watchSyncEffect as Ce, withAsyncContext as we, withCtx as U, withDirectives as Te, withKeys as Ee, withMemo as De, withModifiers as Oe } from "vue";
import { A as ke, C as Ae, D as je, E as Me, F as Ne, I as Pe, L as Fe, M as Ie, N as Le, O as Re, P as ze, R as Be, S as Ve, T as He, _ as Ue, a as We, b as Ge, c as Ke, d as qe, g as Je, h as Ye, i as Xe, j as Ze, k as Qe, l as $e, m as et, n as tt, o as nt, p as rt, r as it, s as at, t as ot, u as st, v as ct, w as lt, x as ut, y as dt, z as ft } from "./index.es-C8iasWr2.mjs";
import { ErrorMessage as pt, Field as mt, FieldContextKey as ht, cleanupNonNestedPath as gt, isNotNestedPath as _t, useField as vt, useFieldError as yt, useForm as bt, useIsFieldDirty as xt, useIsFieldTouched as St, useIsFieldValid as Ct } from "vee-validate";
import { createMemoryHistory as wt, createRouter as Tt, createWebHistory as Et } from "vue-router";
// node_modules/lodash-es/_baseIsArguments.js
var Dt = "[object Arguments]";
function Ot(e) {
	return Qe(e) && Pe(e) == Dt;
}
// node_modules/lodash-es/isArguments.js
var kt = Object.prototype, At = kt.hasOwnProperty, jt = kt.propertyIsEnumerable, Mt = Ot(function() {
	return arguments;
}()) ? Ot : function(e) {
	return Qe(e) && At.call(e, "callee") && !jt.call(e, "callee");
}, Nt = 0x1fffffffffffff;
function Pt(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Nt;
}
// node_modules/lodash-es/_hasPath.js
function Ft(e, t, n) {
	t = Ve(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = Ge(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Pt(i) && ut(o, i) && (ke(e) || Mt(e)));
}
// node_modules/lodash-es/identity.js
function It(e) {
	return e;
}
// node_modules/lodash-es/isArrayLike.js
function Lt(e) {
	return e != null && Pt(e.length) && !ze(e);
}
// node_modules/lodash-es/_baseTimes.js
function Rt(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// node_modules/lodash-es/stubFalse.js
function zt() {
	return !1;
}
// node_modules/lodash-es/isBuffer.js
var Bt = typeof exports == "object" && exports && !exports.nodeType && exports, Vt = Bt && typeof module == "object" && module && !module.nodeType && module, Ht = Vt && Vt.exports === Bt ? Be.Buffer : void 0, Ut = (Ht ? Ht.isBuffer : void 0) || zt, Wt = "[object Arguments]", Gt = "[object Array]", Kt = "[object Boolean]", qt = "[object Date]", Jt = "[object Error]", Yt = "[object Function]", Xt = "[object Map]", Zt = "[object Number]", Qt = "[object Object]", en = "[object RegExp]", tn = "[object Set]", nn = "[object String]", rn = "[object WeakMap]", an = "[object ArrayBuffer]", on = "[object DataView]", sn = "[object Float32Array]", cn = "[object Float64Array]", ln = "[object Int8Array]", un = "[object Int16Array]", dn = "[object Int32Array]", fn = "[object Uint8Array]", pn = "[object Uint8ClampedArray]", mn = "[object Uint16Array]", hn = "[object Uint32Array]", gn = {};
gn[sn] = gn[cn] = gn[ln] = gn[un] = gn[dn] = gn[fn] = gn[pn] = gn[mn] = gn[hn] = !0, gn[Wt] = gn[Gt] = gn[an] = gn[Kt] = gn[on] = gn[qt] = gn[Jt] = gn[Yt] = gn[Xt] = gn[Zt] = gn[Qt] = gn[en] = gn[tn] = gn[nn] = gn[rn] = !1;
function _n(e) {
	return Qe(e) && Pt(e.length) && !!gn[Pe(e)];
}
// node_modules/lodash-es/_baseUnary.js
function vn(e) {
	return function(t) {
		return e(t);
	};
}
// node_modules/lodash-es/_nodeUtil.js
var yn = typeof exports == "object" && exports && !exports.nodeType && exports, bn = yn && typeof module == "object" && module && !module.nodeType && module, xn = bn && bn.exports === yn && ft.process, Sn = function() {
	try {
		return bn && bn.require && bn.require("util").types || xn && xn.binding && xn.binding("util");
	} catch {}
}(), Cn = Sn && Sn.isTypedArray, wn = Cn ? vn(Cn) : _n, Tn = Object.prototype.hasOwnProperty;
function En(e, t) {
	var n = ke(e), r = !n && Mt(e), i = !n && !r && Ut(e), a = !n && !r && !i && wn(e), o = n || r || i || a, s = o ? Rt(e.length, String) : [], c = s.length;
	for (var l in e) (t || Tn.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || ut(l, c))) && s.push(l);
	return s;
}
// node_modules/lodash-es/_isPrototype.js
var Dn = Object.prototype;
function On(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Dn);
}
// node_modules/lodash-es/_overArg.js
function kn(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// node_modules/lodash-es/_nativeKeys.js
var An = kn(Object.keys, Object), jn = Object.prototype.hasOwnProperty;
function Mn(e) {
	if (!On(e)) return An(e);
	var t = [];
	for (var n in Object(e)) jn.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// node_modules/lodash-es/keys.js
function Nn(e) {
	return Lt(e) ? En(e) : Mn(e);
}
// node_modules/lodash-es/_WeakMap.js
var Pn = Ie(Be, "WeakMap");
// node_modules/lodash-es/_arrayPush.js
function Fn(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// node_modules/lodash-es/_stackSet.js
var In = 200;
// node_modules/lodash-es/_Stack.js
function Ln(e) {
	var t = this.__data__ = new Me(e);
	this.size = t.size;
}
Ln.prototype.clear = function() {
	this.__data__ = new Me(), this.size = 0;
}, Ln.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, Ln.prototype.get = function(e) {
	return this.__data__.get(e);
}, Ln.prototype.has = function(e) {
	return this.__data__.has(e);
}, Ln.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof Me) {
		var r = n.__data__;
		if (!He || r.length < In - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new lt(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
// node_modules/lodash-es/_arrayFilter.js
function Rn(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// node_modules/lodash-es/stubArray.js
function zn() {
	return [];
}
// node_modules/lodash-es/_getSymbols.js
var Bn = Object.prototype.propertyIsEnumerable, Vn = Object.getOwnPropertySymbols, Hn = Vn ? function(e) {
	return e == null ? [] : (e = Object(e), Rn(Vn(e), function(t) {
		return Bn.call(e, t);
	}));
} : zn;
// node_modules/lodash-es/_baseGetAllKeys.js
function Un(e, t, n) {
	var r = t(e);
	return ke(e) ? r : Fn(r, n(e));
}
// node_modules/lodash-es/_getAllKeys.js
function Wn(e) {
	return Un(e, Nn, Hn);
}
// node_modules/lodash-es/_DataView.js
var Gn = Ie(Be, "DataView"), Kn = Ie(Be, "Promise"), qn = Ie(Be, "Set"), Jn = "[object Map]", Yn = "[object Object]", Xn = "[object Promise]", Zn = "[object Set]", Qn = "[object WeakMap]", $n = "[object DataView]", er = Le(Gn), tr = Le(He), nr = Le(Kn), rr = Le(qn), ir = Le(Pn), ar = Pe;
(Gn && ar(new Gn(/* @__PURE__ */ new ArrayBuffer(1))) != $n || He && ar(new He()) != Jn || Kn && ar(Kn.resolve()) != Xn || qn && ar(new qn()) != Zn || Pn && ar(new Pn()) != Qn) && (ar = function(e) {
	var t = Pe(e), n = t == Yn ? e.constructor : void 0, r = n ? Le(n) : "";
	if (r) switch (r) {
		case er: return $n;
		case tr: return Jn;
		case nr: return Xn;
		case rr: return Zn;
		case ir: return Qn;
	}
	return t;
});
var or = ar, sr = Be.Uint8Array, cr = "__lodash_hash_undefined__";
// node_modules/lodash-es/_SetCache.js
function lr(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new lt(); ++t < n;) this.add(e[t]);
}
lr.prototype.add = lr.prototype.push = function(e) {
	return this.__data__.set(e, cr), this;
}, lr.prototype.has = function(e) {
	return this.__data__.has(e);
};
// node_modules/lodash-es/_arraySome.js
function ur(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
// node_modules/lodash-es/_cacheHas.js
function dr(e, t) {
	return e.has(t);
}
// node_modules/lodash-es/_equalArrays.js
var fr = 1, pr = 2;
function mr(e, t, n, r, i, a) {
	var o = n & fr, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & pr ? new lr() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!ur(t, function(e, t) {
				if (!dr(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
			})) {
				f = !1;
				break;
			}
		} else if (!(m === h || i(m, h, n, r, a))) {
			f = !1;
			break;
		}
	}
	return a.delete(e), a.delete(t), f;
}
// node_modules/lodash-es/_mapToArray.js
function hr(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
// node_modules/lodash-es/_setToArray.js
function gr(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
// node_modules/lodash-es/_equalByTag.js
var _r = 1, vr = 2, yr = "[object Boolean]", br = "[object Date]", xr = "[object Error]", Sr = "[object Map]", Cr = "[object Number]", wr = "[object RegExp]", Tr = "[object Set]", Er = "[object String]", Dr = "[object Symbol]", Or = "[object ArrayBuffer]", kr = "[object DataView]", Ar = Fe ? Fe.prototype : void 0, jr = Ar ? Ar.valueOf : void 0;
function Mr(e, t, n, r, i, a, o) {
	switch (n) {
		case kr:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case Or: return !(e.byteLength != t.byteLength || !a(new sr(e), new sr(t)));
		case yr:
		case br:
		case Cr: return Ze(+e, +t);
		case xr: return e.name == t.name && e.message == t.message;
		case wr:
		case Er: return e == t + "";
		case Sr: var s = hr;
		case Tr:
			var c = r & _r;
			if (s ||= gr, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= vr, o.set(e, t);
			var u = mr(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case Dr: if (jr) return jr.call(e) == jr.call(t);
	}
	return !1;
}
// node_modules/lodash-es/_equalObjects.js
var Nr = 1, Pr = Object.prototype.hasOwnProperty;
function Fr(e, t, n, r, i, a) {
	var o = n & Nr, s = Wn(e), c = s.length;
	if (c != Wn(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : Pr.call(t, u))) return !1;
	}
	var d = a.get(e), f = a.get(t);
	if (d && f) return d == t && f == e;
	var p = !0;
	a.set(e, t), a.set(t, e);
	for (var m = o; ++l < c;) {
		u = s[l];
		var h = e[u], g = t[u];
		if (r) var _ = o ? r(g, h, u, t, e, a) : r(h, g, u, e, t, a);
		if (!(_ === void 0 ? h === g || i(h, g, n, r, a) : _)) {
			p = !1;
			break;
		}
		m ||= u == "constructor";
	}
	if (p && !m) {
		var v = e.constructor, y = t.constructor;
		v != y && "constructor" in e && "constructor" in t && !(typeof v == "function" && v instanceof v && typeof y == "function" && y instanceof y) && (p = !1);
	}
	return a.delete(e), a.delete(t), p;
}
// node_modules/lodash-es/_baseIsEqualDeep.js
var Ir = 1, Lr = "[object Arguments]", Rr = "[object Array]", zr = "[object Object]", Br = Object.prototype.hasOwnProperty;
function Vr(e, t, n, r, i, a) {
	var o = ke(e), s = ke(t), c = o ? Rr : or(e), l = s ? Rr : or(t);
	c = c == Lr ? zr : c, l = l == Lr ? zr : l;
	var u = c == zr, d = l == zr, f = c == l;
	if (f && Ut(e)) {
		if (!Ut(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new Ln(), o || wn(e) ? mr(e, t, n, r, i, a) : Mr(e, t, c, n, r, i, a);
	if (!(n & Ir)) {
		var p = u && Br.call(e, "__wrapped__"), m = d && Br.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new Ln(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new Ln(), Fr(e, t, n, r, i, a)) : !1;
}
// node_modules/lodash-es/_baseIsEqual.js
function Hr(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !Qe(e) && !Qe(t) ? e !== e && t !== t : Vr(e, t, n, r, Hr, i);
}
// node_modules/lodash-es/_baseIsMatch.js
var Ur = 1, Wr = 2;
function Gr(e, t, n, r) {
	var i = n.length, a = i, o = !r;
	if (e == null) return !a;
	for (e = Object(e); i--;) {
		var s = n[i];
		if (o && s[2] ? s[1] !== e[s[0]] : !(s[0] in e)) return !1;
	}
	for (; ++i < a;) {
		s = n[i];
		var c = s[0], l = e[c], u = s[1];
		if (o && s[2]) {
			if (l === void 0 && !(c in e)) return !1;
		} else {
			var d = new Ln();
			if (r) var f = r(l, u, c, e, t, d);
			if (!(f === void 0 ? Hr(u, l, Ur | Wr, r, d) : f)) return !1;
		}
	}
	return !0;
}
// node_modules/lodash-es/_isStrictComparable.js
function Kr(e) {
	return e === e && !Ne(e);
}
// node_modules/lodash-es/_getMatchData.js
function qr(e) {
	for (var t = Nn(e), n = t.length; n--;) {
		var r = t[n], i = e[r];
		t[n] = [
			r,
			i,
			Kr(i)
		];
	}
	return t;
}
// node_modules/lodash-es/_matchesStrictComparable.js
function Jr(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
// node_modules/lodash-es/_baseMatches.js
function Yr(e) {
	var t = qr(e);
	return t.length == 1 && t[0][2] ? Jr(t[0][0], t[0][1]) : function(n) {
		return n === e || Gr(n, e, t);
	};
}
// node_modules/lodash-es/_baseHasIn.js
function Xr(e, t) {
	return e != null && t in Object(e);
}
// node_modules/lodash-es/hasIn.js
function Zr(e, t) {
	return e != null && Ft(e, t, Xr);
}
// node_modules/lodash-es/_baseMatchesProperty.js
var Qr = 1, $r = 2;
function ei(e, t) {
	return je(e) && Kr(t) ? Jr(Ge(e), t) : function(n) {
		var r = ct(n, e);
		return r === void 0 && r === t ? Zr(n, e) : Hr(t, r, Qr | $r);
	};
}
// node_modules/lodash-es/_baseProperty.js
function ti(e) {
	return function(t) {
		return t?.[e];
	};
}
// node_modules/lodash-es/_basePropertyDeep.js
function ni(e) {
	return function(t) {
		return dt(t, e);
	};
}
// node_modules/lodash-es/property.js
function ri(e) {
	return je(e) ? ti(Ge(e)) : ni(e);
}
// node_modules/lodash-es/_baseIteratee.js
function ii(e) {
	return typeof e == "function" ? e : e == null ? It : typeof e == "object" ? ke(e) ? ei(e[0], e[1]) : Yr(e) : ri(e);
}
// node_modules/lodash-es/_createBaseFor.js
function ai(e) {
	return function(t, n, r) {
		for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
			var c = o[e ? s : ++i];
			if (n(a[c], c, a) === !1) break;
		}
		return t;
	};
}
// node_modules/lodash-es/_baseFor.js
var oi = ai();
// node_modules/lodash-es/_baseForOwn.js
function si(e, t) {
	return e && oi(e, t, Nn);
}
// node_modules/lodash-es/_createBaseEach.js
function ci(e, t) {
	return function(n, r) {
		if (n == null) return n;
		if (!Lt(n)) return e(n, r);
		for (var i = n.length, a = t ? i : -1, o = Object(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
		return n;
	};
}
// node_modules/lodash-es/_baseEach.js
var li = ci(si);
// node_modules/lodash-es/_baseMap.js
function ui(e, t) {
	var n = -1, r = Lt(e) ? Array(e.length) : [];
	return li(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
// node_modules/lodash-es/_baseSortBy.js
function di(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
// node_modules/lodash-es/_compareAscending.js
function fi(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = Re(e), o = t !== void 0, s = t === null, c = t === t, l = Re(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
// node_modules/lodash-es/_compareMultiple.js
function pi(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = fi(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
// node_modules/lodash-es/_baseOrderBy.js
function mi(e, t, n) {
	t = t.length ? Ae(t, function(e) {
		return ke(e) ? function(t) {
			return dt(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [It];
	var r = -1;
	return t = Ae(t, vn(ii)), di(ui(e, function(e, n, i) {
		return {
			criteria: Ae(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return pi(e, t, n);
	});
}
// node_modules/lodash-es/orderBy.js
function hi(e, t, n, r) {
	return e == null ? [] : (ke(t) || (t = t == null ? [] : [t]), n = r ? void 0 : n, ke(n) || (n = n == null ? [] : [n]), mi(e, t, n));
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/sleep.mjs
function gi(e) {
	return new Promise((t) => setTimeout(t, e));
}
// node_modules/@sidekick-coder/zenith-kit/dist/components/index.es.js
var _i = Object.create, vi = Object.defineProperty, yi = Object.getOwnPropertyDescriptor, bi = Object.getOwnPropertyNames, xi = Object.getPrototypeOf, Si = Object.prototype.hasOwnProperty, W = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Ci = (e, t) => {
	let n = {};
	for (var r in e) vi(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || vi(n, Symbol.toStringTag, { value: "Module" }), n;
}, wi = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = bi(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Si.call(e, s) && s !== n && vi(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = yi(t, s)) || r.enumerable
	});
	return e;
}, Ti = (e, t, n) => (n = e == null ? {} : _i(xi(e)), wi(t || !e || !e.__esModule || !Si.call(e, "default") ? vi(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Ei = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, Di = class {
	entries = /* @__PURE__ */ new Map();
	loadFromRecord(e) {
		Object.entries(e).forEach(([e, t]) => {
			this.set(e, t);
		});
	}
	toRecord() {
		let e = {};
		for (let [t, n] of this.entries.entries()) e[String(t)] = n;
		return e;
	}
	getKey(e) {
		let t = e;
		(typeof e == "function" || typeof e == "object") && (t = e.name);
		let n = typeof e != "string" && typeof e != "symbol";
		return n && !e?.__container_entry_key && !e?.__container_key && console.warn(`warning: The constructor ${e?.name || e} does not have a unique identifier. Consider adding a static property __container_key to avoid potential conflicts.`), n && e?.__container_key && (t = e.__container_key), n && e?.__container_entry_key && (t = e.__container_entry_key), t;
	}
	set(e, t) {
		let n = this.getKey(e);
		return this.entries.set(n, t), this;
	}
	has(e) {
		let t = this.getKey(e);
		return this.entries.has(t);
	}
	get(e) {
		let t = this.getKey(e);
		if (!this.entries.has(t)) throw new Ei(`Entry with key "${String(t)}" not found in container.`);
		return this.entries.get(t);
	}
	unset(e) {
		let t = this.getKey(e);
		this.entries.delete(t);
	}
	singleton(e) {
		let t = e.name, n = this.entries.get(t);
		if (n) return n;
		let r = new e();
		return this.entries.set(t, r), r;
	}
	load(e) {
		Object.entries(e).forEach(([e, t]) => {
			this.set(e, t);
		});
	}
	proxy(e) {
		return new Proxy({}, {
			get: (t, n) => {
				let r = this.get(e), i = r[n];
				return typeof i == "function" ? i.bind(r) : r[n];
			},
			set: (t, n, r) => {
				let i = this.get(e);
				return i[n] = r, !0;
			}
		});
	}
	keys() {
		return Array.from(this.entries.keys());
	}
	clear() {
		this.entries.clear();
	}
}, Oi = globalThis.clientContainer || new Di();
globalThis.clientContainer = Oi;
var ki = class extends Je {
	async addSource(e) {
		for (let [t, n] of Object.entries(e.files)) {
			let r = n;
			typeof r == "function" && (r = await r()), r.default && (r = r.default), !r || typeof r != "object" || !r.event || !r.listener ? this.logger.warn("invalid emmitter listener", {
				name: t,
				source: e.id,
				module: n
			}) : this.on(r.event, r.listener, r.options);
		}
	}
}, Ai = Oi.proxy(ki);
function ji(e, t) {
	return y() ? (N(e, t), !0) : !1;
}
function Mi() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return ji(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function Ni(e) {
	let t = !1, n, r = _(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var Pi = /* @__PURE__ */ new WeakMap(), Fi = (...e) => {
	let t = e[0], n = v()?.proxy ?? y();
	if (n == null && !S()) throw Error("injectLocal must be called in setup");
	return n && Pi.has(n) && t in Pi.get(n) ? Pi.get(n)[t] : C(...e);
}, Ii = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var Li = (e) => e !== void 0, Ri = Object.prototype.toString, zi = (e) => Ri.call(e) === "[object Object]", Bi = () => {}, Vi = /* @__PURE__ */ Hi();
function Hi() {
	var e, t;
	return Ii && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Ui(...e) {
	if (e.length !== 1) return me(...e);
	let t = e[0];
	return typeof t == "function" ? se(h(() => ({
		get: t,
		set: Bi
	}))) : I(t);
}
function Wi(e, t) {
	function n(...n) {
		return new Promise((r, i) => {
			Promise.resolve(e(() => t.apply(this, n), {
				fn: t,
				thisArg: this,
				args: n
			})).then(r).catch(i);
		});
	}
	return n;
}
var Gi = (e) => e();
function Ki(e, t = {}) {
	let n, r, i = Bi, a = (e) => {
		clearTimeout(e), i(), i = Bi;
	}, o;
	return (s) => {
		let c = ge(e), l = ge(t.maxWait);
		return n && a(n), c <= 0 || l !== void 0 && l <= 0 ? (r &&= (a(r), void 0), Promise.resolve(s())) : new Promise((e, u) => {
			i = t.rejectOnCancel ? u : e, o = s, l && !r && (r = setTimeout(() => {
				n && a(n), r = void 0, e(o());
			}, l)), n = setTimeout(() => {
				r && a(r), r = void 0, e(s());
			}, c);
		});
	};
}
function qi(e = Gi, t = {}) {
	let { initialState: n = "active" } = t, r = Ui(n === "active");
	function i() {
		r.value = !1;
	}
	function a() {
		r.value = !0;
	}
	return {
		isActive: se(r),
		pause: i,
		resume: a,
		eventFilter: (...t) => {
			r.value && e(...t);
		}
	};
}
function Ji(e, t) {
	if (typeof e == "number") return e + t;
	let n = e.match(/^-?\d+\.?\d*/)?.[0] || "", r = e.slice(n.length), i = Number.parseFloat(n) + t;
	return Number.isNaN(i) ? e : i + r;
}
function Yi(e) {
	return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function Xi(e) {
	return Array.isArray(e) ? e : [e];
}
function Zi(e) {
	return e || v();
}
function Qi(e) {
	if (!Ii) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = _(!0), n = r.run(() => e(...a))), ji(i), n));
}
function $i(e) {
	return w(e) ? oe(new Proxy({}, {
		get(t, n, r) {
			return B(Reflect.get(e.value, n, r));
		},
		set(t, n, r) {
			return w(e.value[n]) && !w(r) ? e.value[n].value = r : e.value[n] = r, !0;
		},
		deleteProperty(t, n) {
			return Reflect.deleteProperty(e.value, n);
		},
		has(t, n) {
			return Reflect.has(e.value, n);
		},
		ownKeys() {
			return Object.keys(e.value);
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: !0,
				configurable: !0
			};
		}
	})) : oe(e);
}
function ea(e) {
	return $i(s(e));
}
function G(e, ...t) {
	let n = t.flat(), r = n[0];
	return ea(() => Object.fromEntries(typeof r == "function" ? Object.entries(he(e)).filter(([e, t]) => !r(ge(t), e)) : Object.entries(he(e)).filter((e) => !n.includes(e[0]))));
}
function ta(e, t = 1e4) {
	return h((n, r) => {
		let i = ge(e), a, o = () => setTimeout(() => {
			i = ge(e), r();
		}, ge(t));
		return ji(() => {
			clearTimeout(a);
		}), {
			get() {
				return n(), i;
			},
			set(e) {
				i = e, r(), clearTimeout(a), a = o();
			}
		};
	});
}
function na(e, t, n = {}) {
	let { eventFilter: r = Gi, ...i } = n;
	return H(e, Wi(r, t), i);
}
function ra(e, t, n = {}) {
	let { eventFilter: r, initialState: i = "active", ...a } = n, { eventFilter: o, pause: s, resume: c, isActive: l } = qi(r, { initialState: i });
	return {
		stop: na(e, t, {
			...a,
			eventFilter: o
		}),
		pause: s,
		resume: c,
		isActive: l
	};
}
function ia(e, t, ...[n]) {
	let { flush: r = "sync", deep: i = !1, immediate: a = !0, direction: o = "both", transform: s = {} } = n || {}, c = [], l = "ltr" in s && s.ltr || ((e) => e), u = "rtl" in s && s.rtl || ((e) => e);
	return (o === "both" || o === "ltr") && c.push(ra(e, (e) => {
		c.forEach((e) => e.pause()), t.value = l(e), c.forEach((e) => e.resume());
	}, {
		flush: r,
		deep: i,
		immediate: a
	})), (o === "both" || o === "rtl") && c.push(ra(t, (t) => {
		c.forEach((e) => e.pause()), e.value = u(t), c.forEach((e) => e.resume());
	}, {
		flush: r,
		deep: i,
		immediate: a
	})), () => {
		c.forEach((e) => e.stop());
	};
}
function aa(e, t) {
	Zi(t) && ne(e, t);
}
function oa(e, t = !0, n) {
	Zi(n) ? M(e, n) : t ? e() : k(e);
}
function sa(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return na(e, t, {
		...a,
		eventFilter: Ki(r, { maxWait: i })
	});
}
function ca(e, t, n) {
	return H(e, t, {
		...n,
		immediate: !0
	});
}
var la = Ii ? window : void 0;
Ii && window.document, Ii && window.navigator, Ii && window.location;
function ua(e) {
	let t = ge(e);
	return t?.$el ?? t;
}
function da(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = s(() => {
		let t = Xi(ge(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return ca(() => [
		n.value?.map((e) => ua(e)) ?? [la].filter((e) => e != null),
		Xi(ge(n.value ? e[1] : e[0])),
		Xi(B(n.value ? e[2] : e[1])),
		ge(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = zi(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function fa() {
	let e = de(!1), t = v();
	return t && M(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function pa(e) {
	let t = fa();
	return s(() => (t.value, !!e()));
}
function ma(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function ha(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = la, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = ma(t);
	return da(i, a, (e) => {
		e.repeat && ge(s) || c(e) && n(e);
	}, o);
}
var ga = Symbol("vueuse-ssr-width");
/* @__NO_SIDE_EFFECTS__ */
function _a() {
	let e = S() ? Fi(ga, null) : null;
	return typeof e == "number" ? e : void 0;
}
function va(e, t = {}) {
	let { window: n = la, ssrWidth: r = /* @__PURE__ */ _a() } = t, i = /* @__PURE__ */ pa(() => n && "matchMedia" in n && typeof n.matchMedia == "function"), a = de(typeof r == "number"), o = de(), c = de(!1);
	return xe(() => {
		a.value ? (a.value = !i.value, c.value = ge(e).split(",").some((e) => {
			let t = e.includes("not all"), n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), i = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), a = !!(n || i);
			return n && a && (a = r >= Yi(n[1])), i && a && (a = r <= Yi(i[1])), t ? !a : a;
		})) : i.value && (o.value = n.matchMedia(ge(e)), c.value = o.value.matches);
	}), da(o, "change", (e) => {
		c.value = e.matches;
	}, { passive: !0 }), s(() => c.value);
}
var ya = {
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
	"2xl": 1536
};
function ba(e, t = {}) {
	function n(t, n) {
		let r = ge(e[ge(t)]);
		return n != null && (r = Ji(r, n)), typeof r == "number" && (r = `${r}px`), r;
	}
	let { window: r = la, strategy: i = "min-width", ssrWidth: a = /* @__PURE__ */ _a() } = t, o = typeof a == "number", c = o ? de(!1) : { value: !0 };
	o && oa(() => c.value = !!r);
	function l(e, t) {
		return !c.value && o ? e === "min" ? a >= Yi(t) : a <= Yi(t) : r ? r.matchMedia(`(${e}-width: ${t})`).matches : !1;
	}
	let u = (e) => va(() => `(min-width: ${n(e)})`, t), d = (e) => va(() => `(max-width: ${n(e)})`, t), f = Object.keys(e).reduce((e, t) => (Object.defineProperty(e, t, {
		get: () => i === "min-width" ? u(t) : d(t),
		enumerable: !0,
		configurable: !0
	}), e), {});
	function p() {
		let t = Object.keys(e).map((e) => [
			e,
			f[e],
			Yi(n(e))
		]).sort((e, t) => e[2] - t[2]);
		return s(() => t.filter(([, e]) => e.value).map(([e]) => e));
	}
	return Object.assign(f, {
		greaterOrEqual: u,
		smallerOrEqual: d,
		greater(e) {
			return va(() => `(min-width: ${n(e, .1)})`, t);
		},
		smaller(e) {
			return va(() => `(max-width: ${n(e, -.1)})`, t);
		},
		between(e, r) {
			return va(() => `(min-width: ${n(e)}) and (max-width: ${n(r, -.1)})`, t);
		},
		isGreater(e) {
			return l("min", n(e, .1));
		},
		isGreaterOrEqual(e) {
			return l("min", n(e));
		},
		isSmaller(e) {
			return l("max", n(e, -.1));
		},
		isSmallerOrEqual(e) {
			return l("max", n(e));
		},
		isInBetween(e, t) {
			return l("min", n(e)) && l("max", n(t, -.1));
		},
		current: p,
		active() {
			let e = p();
			return s(() => e.value.length === 0 ? "" : e.value.at(i === "min-width" ? -1 : 0));
		}
	});
}
function xa(e) {
	return JSON.parse(JSON.stringify(e));
}
function Sa(e, t, n = {}) {
	let { window: r = la, ...i } = n, a, o = /* @__PURE__ */ pa(() => r && "ResizeObserver" in r), c = () => {
		a &&= (a.disconnect(), void 0);
	}, l = H(s(() => {
		let t = ge(e);
		return Array.isArray(t) ? t.map((e) => ua(e)) : [ua(t)];
	}), (e) => {
		if (c(), o.value && r) {
			a = new ResizeObserver(t);
			for (let t of e) t && a.observe(t, i);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), u = () => {
		c(), l();
	};
	return ji(u), {
		isSupported: o,
		stop: u
	};
}
function Ca(e, t, n, r = {}) {
	var i, a;
	let { clone: o = !1, passive: c = !1, eventName: l, deep: u = !1, defaultValue: d, shouldEmit: f } = r, p = v(), m = n || p?.emit || (p == null || (i = p.$emit) == null ? void 0 : i.bind(p)) || (p == null || (a = p.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(p?.proxy)), h = l;
	t ||= "modelValue", h ||= `update:${t.toString()}`;
	let g = (e) => o ? typeof o == "function" ? o(e) : xa(e) : e, _ = () => Li(e[t]) ? g(e[t]) : d, y = (e) => {
		f ? f(e) && m(h, e) : m(h, e);
	};
	if (c) {
		let n = I(_()), r = !1;
		return H(() => e[t], (e) => {
			r || (r = !0, n.value = g(e), k(() => r = !1));
		}), H(n, (n) => {
			!r && (n !== e[t] || u) && y(n);
		}, { deep: u }), n;
	}
	return s({
		get() {
			return _();
		},
		set(e) {
			y(e);
		}
	});
}
function wa() {
	return ba(ya);
}
function Ta(e) {
	let t = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/.exec(e);
	if (!t) throw Error("Invalid RGB color format: " + e);
	return {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3])
	};
}
function Ea(e) {
	let t = /rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/.exec(e);
	return t ? {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3]),
		a: parseFloat(t[4])
	} : {
		...Ta(e),
		a: 1
	};
}
function Da(e) {
	let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
	if (!t) throw Error("Invalid HEX color format: " + e);
	return {
		r: parseInt(t[1], 16),
		g: parseInt(t[2], 16),
		b: parseInt(t[3], 16)
	};
}
function Oa(e) {
	let t = /hsla?\((\d+),\s*(\d+)%,\s*(\d+)%(?:,\s*[\d.]+)?\)/.exec(e);
	if (!t) throw Error("Invalid HSL color format: " + e);
	let n = parseInt(t[1]) / 360, r = parseInt(t[2]) / 100, i = parseInt(t[3]) / 100, a, o, s;
	if (r === 0) a = o = s = i;
	else {
		let e = (e, t, n) => (n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e), t = i < .5 ? i * (1 + r) : i + r - i * r, c = 2 * i - t;
		a = e(c, t, n + 1 / 3), o = e(c, t, n), s = e(c, t, n - 1 / 3);
	}
	return {
		r: Math.round(a * 255),
		g: Math.round(o * 255),
		b: Math.round(s * 255)
	};
}
function ka(e, t, n) {
	e /= 255, t /= 255, n /= 255;
	let r = Math.max(e, t, n), i = Math.min(e, t, n), a = (r + i) / 2;
	if (r === i) return {
		h: 0,
		s: 0,
		l: Math.round(a * 100)
	};
	let o = r - i, s = a > .5 ? o / (2 - r - i) : o / (r + i), c = 0;
	switch (r) {
		case e:
			c = ((t - n) / o + (t < n ? 6 : 0)) * 60;
			break;
		case t:
			c = ((n - e) / o + 2) * 60;
			break;
		case n: c = ((e - t) / o + 4) * 60;
	}
	return {
		h: Math.round(c),
		s: Math.round(s * 100),
		l: Math.round(a * 100)
	};
}
function Aa(e, t, n) {
	let r = (e) => {
		let t = e.toString(16);
		return t.length === 1 ? "0" + t : t;
	};
	return `#${r(e)}${r(t)}${r(n)}`;
}
function ja(e) {
	let t = /oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/.exec(e);
	if (!t) throw Error("Invalid OKLCH color format: " + e);
	return {
		l: parseFloat(t[1]),
		c: parseFloat(t[2]),
		h: parseFloat(t[3])
	};
}
function Ma(e) {
	let { l: t, c: n, h: r } = ja(e), i = r * Math.PI / 180, a = n * Math.cos(i), o = n * Math.sin(i), s = t + .3963377774 * a + .2158037573 * o, c = t - .1055613458 * a - .0638541728 * o, l = t - .0894841775 * a - 1.291485548 * o, u = s * s * s, d = c * c * c, f = l * l * l, p = 4.0767416621 * u - 3.3077115913 * d + .2309699292 * f, m = -1.2684380046 * u + 2.6097574011 * d - .3413193965 * f, h = -.0041960863 * u - .7034186147 * d + 1.707614701 * f, g = (e) => e >= .0031308 ? 1.055 * e ** (1 / 2.4) - .055 : 12.92 * e;
	return p = g(p), m = g(m), h = g(h), {
		r: Math.round(Math.max(0, Math.min(1, p)) * 255),
		g: Math.round(Math.max(0, Math.min(1, m)) * 255),
		b: Math.round(Math.max(0, Math.min(1, h)) * 255)
	};
}
function Na(e, t, n) {
	e /= 255, t /= 255, n /= 255;
	let r = (e) => e >= .04045 ? ((e + .055) / 1.055) ** 2.4 : e / 12.92;
	e = r(e), t = r(t), n = r(n);
	let i = .4122214708 * e + .5363325363 * t + .0514459929 * n, a = .2119034982 * e + .6806995451 * t + .1073969566 * n, o = .0883024619 * e + .2817188376 * t + .6299787005 * n, s = Math.cbrt(i), c = Math.cbrt(a), l = Math.cbrt(o), u = .2104542553 * s + .793617785 * c - .0040720468 * l, d = 1.9779984951 * s - 2.428592205 * c + .4505937099 * l, f = .0259040371 * s + .7827717662 * c - .808675766 * l, p = Math.sqrt(d * d + f * f), m = 180 / Math.PI * Math.atan2(f, d);
	return m < 0 && (m += 360), {
		l: Math.round(u * 1e3) / 1e3,
		c: Math.round(p * 1e3) / 1e3,
		h: Math.round(m * 1e3) / 1e3
	};
}
function Pa(e) {
	let t = w(e) ? e : I(ge(e));
	return s({
		get() {
			return t.value ? t.value.startsWith("#") ? "hex" : /^rgba/.test(t.value) ? "rgba" : /^rgb/.test(t.value) ? "rgb" : /^oklch/.test(t.value) ? "oklch" : /^hsla/.test(t.value) ? "hsla" : /^hsl/.test(t.value) ? "hsl" : "unknown" : null;
		},
		set(e) {
			if (!t.value || !e) return;
			let n = Fa(t).value;
			if (n) {
				if (e === "hex") t.value = Aa(n.r, n.g, n.b);
				else if (e === "rgb") t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				else if (e === "rgba") t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				else if (e === "hsl") {
					let e = ka(n.r, n.g, n.b);
					t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "hsla") {
					let e = ka(n.r, n.g, n.b);
					t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "oklch") {
					let e = Na(n.r, n.g, n.b);
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
				}
			}
		}
	});
}
function Fa(e) {
	let t = w(e) ? e : I(ge(e)), n = Pa(t);
	return s({
		get() {
			if (!t.value) return null;
			if (n.value === "rgba") {
				let e = Ea(t.value);
				return {
					r: e.r,
					g: e.g,
					b: e.b
				};
			}
			return n.value === "rgb" ? Ta(t.value) : n.value === "hex" && t.value.length === 7 ? Da(t.value) : n.value === "hsl" ? Oa(t.value) : n.value === "oklch" ? Ma(t.value) : null;
		},
		set() {
			if (t.value) {
				if (n.value === "rgb") {
					let e = Ta(t.value);
					t.value = `rgb(${e.r}, ${e.g}, ${e.b})`;
				}
				if (n.value === "rgba") {
					let e = Ea(t.value);
					t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`;
				}
			}
		}
	});
}
function Ia(e) {
	let t = w(e) ? e : I(ge(e)), n = Pa(t), r = Fa(t);
	return s({
		get() {
			return r.value ? n.value === "rgba" ? Ea(t.value) : {
				...r.value,
				a: 1
			} : null;
		},
		set(e) {
			e && t.value && (n.value === "rgba" ? t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})` : n.value === "rgb" && (t.value = `rgb(${e.r}, ${e.g}, ${e.b})`));
		}
	});
}
function La(e) {
	let t = w(e) ? e : I(ge(e)), n = Pa(t), r = Fa(t);
	return s({
		get() {
			return r.value ? ka(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			if (e && t.value) {
				if (n.value === "hsl") t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hsla") t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hex") {
					let n = Oa(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = Aa(n.r, n.g, n.b);
				} else if (n.value === "rgba") {
					let n = Oa(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				} else if (n.value === "rgb") {
					let n = Oa(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				} else if (n.value === "oklch") {
					let n = Oa(`hsl(${e.h}, ${e.s}%, ${e.l}%)`), r = Na(n.r, n.g, n.b);
					t.value = `oklch(${r.l} ${r.c} ${r.h})`;
				}
			}
		}
	});
}
function Ra(e) {
	let t = w(e) ? e : I(ge(e)), n = Pa(t), r = Fa(t);
	return s({
		get() {
			return r.value ? Aa(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			e && n.value === "hex" && (t.value = e.startsWith("#") ? e : `#${e}`);
		}
	});
}
function za(e) {
	let t = w(e) ? e : I(ge(e)), n = Pa(t), r = Ra(t), i = Fa(t), a = Ia(t);
	return {
		type: n,
		color: t,
		hex: r,
		rgb: i,
		hsl: La(t),
		oklch: s({
			get() {
				return i.value ? Na(i.value.r, i.value.g, i.value.b) : null;
			},
			set(e) {
				if (!e) return;
				if (n.value === "oklch") {
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
					return;
				}
				let r = Ma(`oklch(${e.l} ${e.c} ${e.h})`);
				n.value === "hex" ? t.value = Aa(r.r, r.g, r.b) : n.value === "rgb" && (t.value = `rgb(${r.r}, ${r.g}, ${r.b})`);
			}
		}),
		rgba: a
	};
}
var Ba = typeof global == "object" && global && global.Object === Object && global, Va = typeof self == "object" && self && self.Object === Object && self, Ha = Ba || Va || Function("return this")(), Ua = Ha.Symbol, Wa = Object.prototype, Ga = Wa.hasOwnProperty, Ka = Wa.toString, qa = Ua ? Ua.toStringTag : void 0;
function Ja(e) {
	var t = Ga.call(e, qa), n = e[qa];
	try {
		e[qa] = void 0;
		var r = !0;
	} catch {}
	var i = Ka.call(e);
	return r && (t ? e[qa] = n : delete e[qa]), i;
}
var Ya = Object.prototype.toString;
function Xa(e) {
	return Ya.call(e);
}
var Za = "[object Null]", Qa = "[object Undefined]", $a = Ua ? Ua.toStringTag : void 0;
function eo(e) {
	return e == null ? e === void 0 ? Qa : Za : $a && $a in Object(e) ? Ja(e) : Xa(e);
}
function to(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
var no = "[object AsyncFunction]", ro = "[object Function]", io = "[object GeneratorFunction]", ao = "[object Proxy]";
function oo(e) {
	if (!to(e)) return !1;
	var t = eo(e);
	return t == ro || t == io || t == no || t == ao;
}
var so = Ha["__core-js_shared__"], co = function() {
	var e = /[^.]+$/.exec(so && so.keys && so.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function lo(e) {
	return !!co && co in e;
}
var uo = Function.prototype.toString;
function fo(e) {
	if (e != null) {
		try {
			return uo.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var po = /[\\^$.*+?()[\]{}|]/g, mo = /^\[object .+?Constructor\]$/, ho = Function.prototype, go = Object.prototype, _o = ho.toString, vo = go.hasOwnProperty, yo = RegExp("^" + _o.call(vo).replace(po, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function bo(e) {
	return !to(e) || lo(e) ? !1 : (oo(e) ? yo : mo).test(fo(e));
}
function xo(e, t) {
	return e?.[t];
}
function So(e, t) {
	var n = xo(e, t);
	return bo(n) ? n : void 0;
}
var Co = function() {
	try {
		var e = So(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
function wo(e, t, n) {
	t == "__proto__" && Co ? Co(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function To(e, t) {
	return e === t || e !== e && t !== t;
}
var Eo = Object.prototype.hasOwnProperty;
function Do(e, t, n) {
	var r = e[t];
	(!(Eo.call(e, t) && To(r, n)) || n === void 0 && !(t in e)) && wo(e, t, n);
}
var Oo = Array.isArray;
function ko(e) {
	return typeof e == "object" && !!e;
}
var Ao = "[object Symbol]";
function jo(e) {
	return typeof e == "symbol" || ko(e) && eo(e) == Ao;
}
var Mo = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, No = /^\w*$/;
function Po(e, t) {
	if (Oo(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || jo(e) ? !0 : No.test(e) || !Mo.test(e) || t != null && e in Object(t);
}
var Fo = So(Object, "create"), Io = "__lodash_hash_undefined__", Lo = Object.prototype.hasOwnProperty, Ro = Object.prototype.hasOwnProperty, zo = "__lodash_hash_undefined__";
function Bo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Bo.prototype.clear = function() {
	this.__data__ = Fo ? Fo(null) : {}, this.size = 0;
}, Bo.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, Bo.prototype.get = function(e) {
	var t = this.__data__;
	if (Fo) {
		var n = t[e];
		return n === Io ? void 0 : n;
	}
	return Lo.call(t, e) ? t[e] : void 0;
}, Bo.prototype.has = function(e) {
	var t = this.__data__;
	return Fo ? t[e] !== void 0 : Ro.call(t, e);
}, Bo.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = Fo && t === void 0 ? zo : t, this;
};
function Vo(e, t) {
	for (var n = e.length; n--;) if (To(e[n][0], t)) return n;
	return -1;
}
var Ho = Array.prototype.splice;
function Uo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Uo.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, Uo.prototype.delete = function(e) {
	var t = this.__data__, n = Vo(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Ho.call(t, n, 1), --this.size, !0);
}, Uo.prototype.get = function(e) {
	var t = this.__data__, n = Vo(t, e);
	return n < 0 ? void 0 : t[n][1];
}, Uo.prototype.has = function(e) {
	return Vo(this.__data__, e) > -1;
}, Uo.prototype.set = function(e, t) {
	var n = this.__data__, r = Vo(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var Wo = So(Ha, "Map");
function Go(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function Ko(e, t) {
	var n = e.__data__;
	return Go(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function qo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
qo.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new Bo(),
		map: new (Wo || Uo)(),
		string: new Bo()
	};
}, qo.prototype.delete = function(e) {
	var t = Ko(this, e).delete(e);
	return this.size -= +!!t, t;
}, qo.prototype.get = function(e) {
	return Ko(this, e).get(e);
}, qo.prototype.has = function(e) {
	return Ko(this, e).has(e);
}, qo.prototype.set = function(e, t) {
	var n = Ko(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var Jo = "Expected a function";
function Yo(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Jo);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Yo.Cache || qo)(), n;
}
Yo.Cache = qo;
var Xo = 500;
function Zo(e) {
	var t = Yo(e, function(e) {
		return n.size === Xo && n.clear(), e;
	}), n = t.cache;
	return t;
}
var Qo = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, $o = /\\(\\)?/g, es = Zo(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Qo, function(e, n, r, i) {
		t.push(r ? i.replace($o, "$1") : n || e);
	}), t;
});
function ts(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var ns = 1 / 0, rs = Ua ? Ua.prototype : void 0, is = rs ? rs.toString : void 0;
function as(e) {
	if (typeof e == "string") return e;
	if (Oo(e)) return ts(e, as) + "";
	if (jo(e)) return is ? is.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -ns ? "-0" : t;
}
function os(e) {
	return e == null ? "" : as(e);
}
function ss(e, t) {
	return Oo(e) ? e : Po(e, t) ? [e] : es(os(e));
}
var cs = 0x1fffffffffffff, ls = /^(?:0|[1-9]\d*)$/;
function us(e, t) {
	var n = typeof e;
	return t ??= cs, !!t && (n == "number" || n != "symbol" && ls.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var ds = 1 / 0;
function fs(e) {
	if (typeof e == "string" || jo(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -ds ? "-0" : t;
}
function ps(e, t, n, r) {
	if (!to(e)) return e;
	t = ss(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = fs(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = to(u) ? u : us(t[i + 1]) ? [] : {});
		}
		Do(s, c, l), s = s[c];
	}
	return e;
}
function ms(e, t, n) {
	return e == null ? e : ps(e, t, n);
}
function hs(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? hs(i, e, n) : n[e] = i;
	}
	return n;
}
function gs(e, t) {
	t = ss(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[fs(t[n++])];
	return n && n == r ? e : void 0;
}
function _s(e, t, n) {
	var r = e == null ? void 0 : gs(e, t);
	return r === void 0 ? n : r;
}
var vs = Object.prototype.hasOwnProperty;
function ys(e, t) {
	return e != null && vs.call(e, t);
}
var bs = "[object Arguments]";
function xs(e) {
	return ko(e) && eo(e) == bs;
}
var Ss = Object.prototype, Cs = Ss.hasOwnProperty, ws = Ss.propertyIsEnumerable, Ts = xs(function() {
	return arguments;
}()) ? xs : function(e) {
	return ko(e) && Cs.call(e, "callee") && !ws.call(e, "callee");
}, Es = 0x1fffffffffffff;
function Ds(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Es;
}
function Os(e, t, n) {
	t = ss(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = fs(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Ds(i) && us(o, i) && (Oo(e) || Ts(e)));
}
function ks(e, t) {
	return e != null && Os(e, t, ys);
}
function As(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
function js(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function Ms(e, t) {
	return t.length < 2 ? e : gs(e, js(t, 0, -1));
}
var Ns = Object.prototype.hasOwnProperty;
function Ps(e, t) {
	t = ss(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = fs(t[n]);
		if (i === "__proto__" && !Ns.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = Ms(e, t);
	return a == null || delete a[fs(As(t))];
}
function Fs(e, t) {
	return e == null || Ps(e, t);
}
function Is(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
function Ls(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? wo(n, s, c) : Do(n, s, c);
	}
	return n;
}
function Rs(e) {
	return e;
}
function zs(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var Bs = Math.max;
function Vs(e, t, n) {
	return t = Bs(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = Bs(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), zs(e, this, s);
	};
}
function Hs(e) {
	return function() {
		return e;
	};
}
var Us = Co ? function(e, t) {
	return Co(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: Hs(t),
		writable: !0
	});
} : Rs, Ws = 800, Gs = 16, Ks = Date.now;
function qs(e) {
	var t = 0, n = 0;
	return function() {
		var r = Ks(), i = Gs - (r - n);
		if (n = r, i > 0) {
			if (++t >= Ws) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
var Js = qs(Us);
function Ys(e, t) {
	return Js(Vs(e, t, Rs), e + "");
}
function Xs(e) {
	return e != null && Ds(e.length) && !oo(e);
}
function Zs(e, t, n) {
	if (!to(n)) return !1;
	var r = typeof t;
	return (r == "number" ? Xs(n) && us(t, n.length) : r == "string" && t in n) ? To(n[t], e) : !1;
}
function Qs(e) {
	return Ys(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && Zs(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
function $s(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
function ec() {
	return !1;
}
var tc = typeof exports == "object" && exports && !exports.nodeType && exports, nc = tc && typeof module == "object" && module && !module.nodeType && module, rc = nc && nc.exports === tc ? Ha.Buffer : void 0, ic = (rc ? rc.isBuffer : void 0) || ec, ac = "[object Arguments]", oc = "[object Array]", sc = "[object Boolean]", cc = "[object Date]", lc = "[object Error]", uc = "[object Function]", dc = "[object Map]", fc = "[object Number]", pc = "[object Object]", mc = "[object RegExp]", hc = "[object Set]", gc = "[object String]", _c = "[object WeakMap]", vc = "[object ArrayBuffer]", yc = "[object DataView]", bc = "[object Float32Array]", xc = "[object Float64Array]", Sc = "[object Int8Array]", Cc = "[object Int16Array]", wc = "[object Int32Array]", Tc = "[object Uint8Array]", Ec = "[object Uint8ClampedArray]", Dc = "[object Uint16Array]", Oc = "[object Uint32Array]", kc = {};
kc[bc] = kc[xc] = kc[Sc] = kc[Cc] = kc[wc] = kc[Tc] = kc[Ec] = kc[Dc] = kc[Oc] = !0, kc[ac] = kc[oc] = kc[vc] = kc[sc] = kc[yc] = kc[cc] = kc[lc] = kc[uc] = kc[dc] = kc[fc] = kc[pc] = kc[mc] = kc[hc] = kc[gc] = kc[_c] = !1;
function Ac(e) {
	return ko(e) && Ds(e.length) && !!kc[eo(e)];
}
function jc(e) {
	return function(t) {
		return e(t);
	};
}
var Mc = typeof exports == "object" && exports && !exports.nodeType && exports, Nc = Mc && typeof module == "object" && module && !module.nodeType && module, Pc = Nc && Nc.exports === Mc && Ba.process, Fc = function() {
	try {
		return Nc && Nc.require && Nc.require("util").types || Pc && Pc.binding && Pc.binding("util");
	} catch {}
}(), Ic = Fc && Fc.isTypedArray, Lc = Ic ? jc(Ic) : Ac, Rc = Object.prototype.hasOwnProperty;
function zc(e, t) {
	var n = Oo(e), r = !n && Ts(e), i = !n && !r && ic(e), a = !n && !r && !i && Lc(e), o = n || r || i || a, s = o ? $s(e.length, String) : [], c = s.length;
	for (var l in e) (t || Rc.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || us(l, c))) && s.push(l);
	return s;
}
var Bc = Object.prototype;
function Vc(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Bc);
}
function Hc(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var Uc = Hc(Object.keys, Object), Wc = Object.prototype.hasOwnProperty;
function Gc(e) {
	if (!Vc(e)) return Uc(e);
	var t = [];
	for (var n in Object(e)) Wc.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function Kc(e) {
	return Xs(e) ? zc(e) : Gc(e);
}
var qc = Qs(function(e, t, n, r) {
	Ls(t, Kc(t), e, r);
}), Jc = Hc(Object.getPrototypeOf, Object), Yc = "[object Object]", Xc = Function.prototype, Zc = Object.prototype, Qc = Xc.toString, $c = Zc.hasOwnProperty, el = Qc.call(Object);
function tl(e) {
	if (!ko(e) || eo(e) != Yc) return !1;
	var t = Jc(e);
	if (t === null) return !0;
	var n = $c.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Qc.call(n) == el;
}
var nl = "[object DOMException]", rl = "[object Error]";
function il(e) {
	if (!ko(e)) return !1;
	var t = eo(e);
	return t == rl || t == nl || typeof e.message == "string" && typeof e.name == "string" && !tl(e);
}
var al = Ys(function(e, t) {
	try {
		return zs(e, void 0, t);
	} catch (e) {
		return il(e) ? e : Error(e);
	}
});
function ol(e, t) {
	return ts(t, function(t) {
		return e[t];
	});
}
var sl = Object.prototype, cl = sl.hasOwnProperty;
function ll(e, t, n, r) {
	return e === void 0 || To(e, sl[n]) && !cl.call(r, n) ? t : e;
}
var ul = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function dl(e) {
	return "\\" + ul[e];
}
var fl = /<%=([\s\S]+?)%>/g;
function pl(e) {
	return function(t) {
		return e?.[t];
	};
}
var ml = pl({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), hl = /[&<>"']/g, gl = RegExp(hl.source);
function _l(e) {
	return e = os(e), e && gl.test(e) ? e.replace(hl, ml) : e;
}
var vl = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: fl,
	variable: "",
	imports: { _: { escape: _l } }
}, yl = "Invalid `variable` option passed into `_.template`", bl = "Invalid `imports` option passed into `_.template`", xl = /\b__p \+= '';/g, Sl = /\b(__p \+=) '' \+/g, Cl = /(__e\(.*?\)|\b__t\)) \+\n'';/g, wl = /[()=,{}\[\]\/\s]/, Tl = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, El = /($^)/, Dl = /['\n\r\u2028\u2029\\]/g, Ol = Object.prototype.hasOwnProperty;
function kl(e, t, n) {
	var r = vl.imports._.templateSettings || vl;
	n && Zs(e, t, n) && (t = void 0), e = os(e), t = qc({}, t, r, ll);
	var i = qc({}, t.imports, r.imports, ll), a = Kc(i), o = ol(i, a);
	Is(a, function(e) {
		if (wl.test(e)) throw Error(bl);
	});
	var s, c, l = 0, u = t.interpolate || El, d = "__p += '", f = RegExp((t.escape || El).source + "|" + u.source + "|" + (u === fl ? Tl : El).source + "|" + (t.evaluate || El).source + "|$", "g"), p = Ol.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(Dl, dl), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = Ol.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (wl.test(m)) throw Error(yl);
	d = (c ? d.replace(xl, "") : d).replace(Sl, "$1").replace(Cl, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = al(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, il(h)) throw h;
	return h;
}
var Al = class {
	static __container_entry_key = "ConfigService";
	entries;
	constructor() {
		this.entries = /* @__PURE__ */ new Map();
	}
	list() {
		return Array.from(this.entries.values());
	}
	parseValue(e) {
		return typeof e == "string" && e.endsWith(":boolean") ? e.replace(":boolean", "").trim() === "true" : e;
	}
	loadFromRecord(e, t = "unknow") {
		for (let [n, r] of Object.entries(e)) this.entries.set(n, {
			key: n,
			value: this.parseValue(r),
			source: t
		});
	}
	loadFromEntries(e, t = "unknow") {
		for (let [n, r] of e) this.entries.set(n, {
			key: n,
			value: this.parseValue(r),
			source: t
		});
	}
	toRecord() {
		let e = {};
		for (let [t, n] of this.entries.entries()) e[t] = n.value;
		return e;
	}
	has(e) {
		if (this.entries.get(e)) return !0;
		if (!e.includes(".")) return !1;
		let t = e.split(".")[0], n = this.entries.get(t);
		if (!n) return !!this.entries.get(e);
		let r = n.value;
		return typeof r != "object" || Array.isArray(r) ? !1 : ks(r, e.substring(t.length + 1));
	}
	get(e, t) {
		let n = this.entries.get(e);
		if (n) return n.value;
		if (!e.includes(".")) return t;
		let r = e.split(".")[0], i = this.entries.get(r);
		if (!i) {
			let n = this.entries.get(e);
			return n ? n.value : t;
		}
		let a = i.value;
		return typeof a != "object" || Array.isArray(a) ? t : _s(a, e.substring(r.length + 1), t);
	}
	getOne(e, t) {
		for (let t of e) if (this.has(t)) return this.get(t);
		return t;
	}
	set(e, t, n = "runtime") {
		if (!e.includes(".")) {
			this.entries.set(e, {
				key: e,
				source: n,
				value: t
			});
			return;
		}
		let r = e.split(".")[0], i = this.get(r, {});
		(typeof i != "object" || Array.isArray(i)) && (i = {}), ms(i, e.substring(r.length + 1), t), this.entries.set(r, {
			key: r,
			source: n,
			value: i
		});
	}
	unset(e) {
		if (!e.includes(".")) {
			this.entries.delete(e);
			return;
		}
		let t = e.split(".")[0], n = this.get(t, {});
		n && (typeof n != "object" || Array.isArray(n) || (Fs(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return hs(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return kl(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new Ei(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(hs(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
};
Oi.proxy(Al);
function jl(e, t) {
	let n = Oi.get("state") || {}, r = n[e];
	!r && t?.default !== void 0 && (r = t.default()), r && t?.transform && (r = t.transform(r));
	let i = I(r), a = (t) => {
		n[e] = t, Oi.set("state", n);
	};
	return H(i, a, { deep: !0 }), s({
		get: () => i.value,
		set: (e) => {
			i.value = e, a(e);
		}
	});
}
var Ml = /* @__PURE__ */ W(((e, t) => {
	t.exports = TypeError;
})), Nl = /* @__PURE__ */ W(((e, t) => {
	t.exports = {};
})), Pl = /* @__PURE__ */ W(((e, t) => {
	var n = typeof Map == "function" && Map.prototype, r = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, i = n && r && typeof r.get == "function" ? r.get : null, a = n && Map.prototype.forEach, o = typeof Set == "function" && Set.prototype, s = Object.getOwnPropertyDescriptor && o ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, c = o && s && typeof s.get == "function" ? s.get : null, l = o && Set.prototype.forEach, u = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap.prototype.has : null, d = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet.prototype.has : null, f = typeof WeakRef == "function" && WeakRef.prototype ? WeakRef.prototype.deref : null, p = Boolean.prototype.valueOf, m = Object.prototype.toString, h = Function.prototype.toString, g = String.prototype.match, _ = String.prototype.slice, v = String.prototype.replace, y = String.prototype.toUpperCase, b = String.prototype.toLowerCase, x = RegExp.prototype.test, S = Array.prototype.concat, C = Array.prototype.join, w = Array.prototype.slice, T = Math.floor, E = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, ee = Object.getOwnPropertySymbols, D = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null, O = typeof Symbol == "function" && typeof Symbol.iterator == "object", k = typeof Symbol == "function" && Symbol.toStringTag ? Symbol.toStringTag : null, A = Object.prototype.propertyIsEnumerable, j = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
		return e.__proto__;
	} : null);
	function te(e, t) {
		if (e === 1e400 || e === -1e400 || e !== e || e && e > -1e3 && e < 1e3 || x.call(/e/, t)) return t;
		var n = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
		if (typeof e == "number") {
			var r = e < 0 ? -T(-e) : T(e);
			if (r !== e) {
				var i = String(r), a = _.call(t, i.length + 1);
				return v.call(i, n, "$&_") + "." + v.call(v.call(a, /([0-9]{3})/g, "$&_"), /_$/, "");
			}
		}
		return v.call(t, n, "$&_");
	}
	var ne = Nl(), M = ne.custom, N = ue(M) ? M : null, re = {
		__proto__: null,
		double: "\"",
		single: "'"
	}, ie = {
		__proto__: null,
		double: /(["\\])/g,
		single: /(['\\])/g
	};
	t.exports = function e(t, n, r, o) {
		var s = n || {};
		if (fe(s, "quoteStyle") && !fe(re, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (fe(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !fe(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (fe(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (fe(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return be(t, s);
		if (typeof t == "number") {
			if (t === 0) return 1e400 / t > 0 ? "0" : "-0";
			var f = String(t);
			return d ? te(t, f) : f;
		}
		if (typeof t == "bigint") {
			var m = String(t) + "n";
			return d ? te(t, m) : m;
		}
		var h = s.depth === void 0 ? 5 : s.depth;
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return oe(t) ? "[Array]" : "[Object]";
		var g = U(s, r);
		if (o === void 0) o = [];
		else if (he(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return fe(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !I(t)) {
			var x = me(t), T = Ee(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (ue(t)) {
			var ee = O ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : D.call(t);
			return typeof t == "object" && !O ? xe(ee) : ee;
		}
		if (ye(t)) {
			for (var M = "<" + b.call(String(t.nodeName)), ie = t.attributes || [], F = 0; F < ie.length; F++) M += " " + ie[F].name + "=" + ae(P(ie[F].value), "double", s);
			return M += ">", t.childNodes && t.childNodes.length && (M += "..."), M += "</" + b.call(String(t.nodeName)) + ">", M;
		}
		if (oe(t)) {
			if (t.length === 0) return "[]";
			var z = Ee(t, y);
			return g && !we(z) ? "[" + Te(z, g) + "]" : "[ " + C.call(z, ", ") + " ]";
		}
		if (L(t)) {
			var H = Ee(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !A.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), H), ", ") + " }" : H.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(H, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (N && typeof t[N] == "function" && ne) return ne(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (ge(t)) {
			var De = [];
			return a && a.call(t, function(e, n) {
				De.push(y(n, t, !0) + " => " + y(e, t));
			}), Ce("Map", i.call(t), De, g);
		}
		if (ve(t)) {
			var Oe = [];
			return l && l.call(t, function(e) {
				Oe.push(y(e, t));
			}), Ce("Set", c.call(t), Oe, g);
		}
		if (_e(t)) return Se("WeakMap");
		if (V(t)) return Se("WeakSet");
		if (B(t)) return Se("WeakRef");
		if (ce(t)) return xe(y(Number(t)));
		if (de(t)) return xe(y(E.call(t)));
		if (le(t)) return xe(p.call(t));
		if (R(t)) return xe(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!se(t) && !I(t)) {
			var ke = Ee(t, y), Ae = j ? j(t) === Object.prototype : t instanceof Object || t.constructor === Object, je = t instanceof Object ? "" : "null prototype", Me = !Ae && k && Object(t) === t && k in t ? _.call(pe(t), 8, -1) : je ? "Object" : "", Ne = (Ae || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (Me || je ? "[" + C.call(S.call([], Me || [], je || []), ": ") + "] " : "");
			return ke.length === 0 ? Ne + "{}" : g ? Ne + "{" + Te(ke, g) + "}" : Ne + "{ " + C.call(ke, ", ") + " }";
		}
		return String(t);
	};
	function ae(e, t, n) {
		var r = re[n.quoteStyle || t];
		return r + e + r;
	}
	function P(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function F(e) {
		return !k || !(typeof e == "object" && (k in e || e[k] !== void 0));
	}
	function oe(e) {
		return pe(e) === "[object Array]" && F(e);
	}
	function se(e) {
		return pe(e) === "[object Date]" && F(e);
	}
	function I(e) {
		return pe(e) === "[object RegExp]" && F(e);
	}
	function L(e) {
		return pe(e) === "[object Error]" && F(e);
	}
	function R(e) {
		return pe(e) === "[object String]" && F(e);
	}
	function ce(e) {
		return pe(e) === "[object Number]" && F(e);
	}
	function le(e) {
		return pe(e) === "[object Boolean]" && F(e);
	}
	function ue(e) {
		if (O) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !D) return !1;
		try {
			return D.call(e), !0;
		} catch {}
		return !1;
	}
	function de(e) {
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	var z = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function fe(e, t) {
		return z.call(e, t);
	}
	function pe(e) {
		return m.call(e);
	}
	function me(e) {
		if (e.name) return e.name;
		var t = g.call(h.call(e), /^function\s*([\w$]+)/);
		return t ? t[1] : null;
	}
	function he(e, t) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
	function ge(e) {
		if (!i || !e || typeof e != "object") return !1;
		try {
			i.call(e);
			try {
				c.call(e);
			} catch {
				return !0;
			}
			return e instanceof Map;
		} catch {}
		return !1;
	}
	function _e(e) {
		if (!u || !e || typeof e != "object") return !1;
		try {
			u.call(e, u);
			try {
				d.call(e, d);
			} catch {
				return !0;
			}
			return e instanceof WeakMap;
		} catch {}
		return !1;
	}
	function B(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function ve(e) {
		if (!c || !e || typeof e != "object") return !1;
		try {
			c.call(e);
			try {
				i.call(e);
			} catch {
				return !0;
			}
			return e instanceof Set;
		} catch {}
		return !1;
	}
	function V(e) {
		if (!d || !e || typeof e != "object") return !1;
		try {
			d.call(e, d);
			try {
				u.call(e, u);
			} catch {
				return !0;
			}
			return e instanceof WeakSet;
		} catch {}
		return !1;
	}
	function ye(e) {
		return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" && e instanceof HTMLElement || typeof e.nodeName == "string" && typeof e.getAttribute == "function";
	}
	function be(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return be(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = ie[t.quoteStyle || "single"];
		return i.lastIndex = 0, ae(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, H), "single", t);
	}
	function H(e) {
		var t = e.charCodeAt(0), n = {
			8: "b",
			9: "t",
			10: "n",
			12: "f",
			13: "r"
		}[t];
		return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + y.call(t.toString(16));
	}
	function xe(e) {
		return "Object(" + e + ")";
	}
	function Se(e) {
		return e + " { ? }";
	}
	function Ce(e, t, n, r) {
		var i = r ? Te(n, r) : C.call(n, ", ");
		return e + " (" + t + ") {" + i + "}";
	}
	function we(e) {
		for (var t = 0; t < e.length; t++) if (he(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function U(e, t) {
		var n;
		if (e.indent === "	") n = "	";
		else if (typeof e.indent == "number" && e.indent > 0) n = C.call(Array(e.indent + 1), " ");
		else return null;
		return {
			base: n,
			prev: C.call(Array(t + 1), n)
		};
	}
	function Te(e, t) {
		if (e.length === 0) return "";
		var n = "\n" + t.prev + t.base;
		return n + C.call(e, "," + n) + "\n" + t.prev;
	}
	function Ee(e, t) {
		var n = oe(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = fe(e, i) ? t(e[i], e) : "";
		}
		var a = typeof ee == "function" ? ee(e) : [], o;
		if (O) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) fe(e, c) && (n && String(Number(c)) === c && c < e.length || O && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof ee == "function") for (var l = 0; l < a.length; l++) A.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), Fl = /* @__PURE__ */ W(((e, t) => {
	var n = Pl(), r = Ml(), i = function(e, t, n) {
		for (var r = e, i; (i = r.next) != null; r = i) if (i.key === t) return r.next = i.next, n || (i.next = e.next, e.next = i), i;
	}, a = function(e, t) {
		if (e) {
			var n = i(e, t);
			return n && n.value;
		}
	}, o = function(e, t, n) {
		var r = i(e, t);
		r ? r.value = n : e.next = {
			key: t,
			next: e.next,
			value: n
		};
	}, s = function(e, t) {
		return e ? !!i(e, t) : !1;
	}, c = function(e, t) {
		if (e) return i(e, t, !0);
	};
	t.exports = function() {
		var e, t = {
			assert: function(e) {
				if (!t.has(e)) throw new r("Side channel does not contain " + n(e));
			},
			delete: function(t) {
				var n = c(e, t);
				return n && e && !e.next && (e = void 0), !!n;
			},
			get: function(t) {
				return a(e, t);
			},
			has: function(t) {
				return s(e, t);
			},
			set: function(t, n) {
				e ||= { next: void 0 }, o(e, t, n);
			}
		};
		return t;
	};
})), Il = /* @__PURE__ */ W(((e, t) => {
	t.exports = Object;
})), Ll = /* @__PURE__ */ W(((e, t) => {
	t.exports = Error;
})), Rl = /* @__PURE__ */ W(((e, t) => {
	t.exports = EvalError;
})), zl = /* @__PURE__ */ W(((e, t) => {
	t.exports = RangeError;
})), Bl = /* @__PURE__ */ W(((e, t) => {
	t.exports = ReferenceError;
})), Vl = /* @__PURE__ */ W(((e, t) => {
	t.exports = SyntaxError;
})), Hl = /* @__PURE__ */ W(((e, t) => {
	t.exports = URIError;
})), Ul = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.abs;
})), Wl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.floor;
})), Gl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.max;
})), Kl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.min;
})), ql = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.pow;
})), Jl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.round;
})), Yl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), Xl = /* @__PURE__ */ W(((e, t) => {
	var n = Yl();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), Zl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), Ql = /* @__PURE__ */ W(((e, t) => {
	var n = Zl();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), $l = /* @__PURE__ */ W(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), eu = /* @__PURE__ */ W(((e, t) => {
	t.exports = function() {
		if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
		if (typeof Symbol.iterator == "symbol") return !0;
		var e = {}, t = Symbol("test"), n = Object(t);
		if (typeof t == "string" || Object.prototype.toString.call(t) !== "[object Symbol]" || Object.prototype.toString.call(n) !== "[object Symbol]") return !1;
		var r = 42;
		for (var i in e[t] = r, e) return !1;
		if (typeof Object.keys == "function" && Object.keys(e).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(e).length !== 0) return !1;
		var a = Object.getOwnPropertySymbols(e);
		if (a.length !== 1 || a[0] !== t || !Object.prototype.propertyIsEnumerable.call(e, t)) return !1;
		if (typeof Object.getOwnPropertyDescriptor == "function") {
			var o = Object.getOwnPropertyDescriptor(e, t);
			if (o.value !== r || o.enumerable !== !0) return !1;
		}
		return !0;
	};
})), tu = /* @__PURE__ */ W(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = eu();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), nu = /* @__PURE__ */ W(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), ru = /* @__PURE__ */ W(((e, t) => {
	t.exports = Il().getPrototypeOf || null;
})), iu = /* @__PURE__ */ W(((e, t) => {
	var n = Object.prototype.toString, r = Math.max, i = "[object Function]", a = function(e, t) {
		for (var n = [], r = 0; r < e.length; r += 1) n[r] = e[r];
		for (var i = 0; i < t.length; i += 1) n[i + e.length] = t[i];
		return n;
	}, o = function(e, t) {
		for (var n = [], r = t || 0, i = 0; r < e.length; r += 1, i += 1) n[i] = e[r];
		return n;
	}, s = function(e, t) {
		for (var n = "", r = 0; r < e.length; r += 1) n += e[r], r + 1 < e.length && (n += t);
		return n;
	};
	t.exports = function(e) {
		var t = this;
		if (typeof t != "function" || n.apply(t) !== i) throw TypeError("Function.prototype.bind called on incompatible " + t);
		for (var c = o(arguments, 1), l, u = function() {
			if (this instanceof l) {
				var n = t.apply(this, a(c, arguments));
				return Object(n) === n ? n : this;
			}
			return t.apply(e, a(c, arguments));
		}, d = r(0, t.length - c.length), f = [], p = 0; p < d; p++) f[p] = "$" + p;
		if (l = Function("binder", "return function (" + s(f, ",") + "){ return binder.apply(this,arguments); }")(u), t.prototype) {
			var m = function() {};
			m.prototype = t.prototype, l.prototype = new m(), m.prototype = null;
		}
		return l;
	};
})), au = /* @__PURE__ */ W(((e, t) => {
	var n = iu();
	t.exports = Function.prototype.bind || n;
})), ou = /* @__PURE__ */ W(((e, t) => {
	t.exports = Function.prototype.call;
})), su = /* @__PURE__ */ W(((e, t) => {
	t.exports = Function.prototype.apply;
})), cu = /* @__PURE__ */ W(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), lu = /* @__PURE__ */ W(((e, t) => {
	var n = au(), r = su(), i = ou();
	t.exports = cu() || n.call(i, r);
})), uu = /* @__PURE__ */ W(((e, t) => {
	var n = au(), r = Ml(), i = ou(), a = lu();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), du = /* @__PURE__ */ W(((e, t) => {
	var n = uu(), r = Ql(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), fu = /* @__PURE__ */ W(((e, t) => {
	var n = nu(), r = ru(), i = du();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), pu = /* @__PURE__ */ W(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = au().call(n, r);
})), mu = /* @__PURE__ */ W(((e, t) => {
	var n, r = Il(), i = Ll(), a = Rl(), o = zl(), s = Bl(), c = Vl(), l = Ml(), u = Hl(), d = Ul(), f = Wl(), p = Gl(), m = Kl(), h = ql(), g = Jl(), _ = Xl(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = Ql(), x = $l(), S = function() {
		throw new l();
	}, C = b ? function() {
		try {
			return arguments.callee, S;
		} catch {
			try {
				return b(arguments, "callee").get;
			} catch {
				return S;
			}
		}
	}() : S, w = tu()(), T = fu(), E = ru(), ee = nu(), D = su(), O = ou(), k = {}, A = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), j = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": k,
		"%AsyncGenerator%": k,
		"%AsyncGeneratorFunction%": k,
		"%AsyncIteratorPrototype%": k,
		"%Atomics%": typeof Atomics > "u" ? n : Atomics,
		"%BigInt%": typeof BigInt > "u" ? n : BigInt,
		"%BigInt64Array%": typeof BigInt64Array > "u" ? n : BigInt64Array,
		"%BigUint64Array%": typeof BigUint64Array > "u" ? n : BigUint64Array,
		"%Boolean%": Boolean,
		"%DataView%": typeof DataView > "u" ? n : DataView,
		"%Date%": Date,
		"%decodeURI%": decodeURI,
		"%decodeURIComponent%": decodeURIComponent,
		"%encodeURI%": encodeURI,
		"%encodeURIComponent%": encodeURIComponent,
		"%Error%": i,
		"%eval%": eval,
		"%EvalError%": a,
		"%Float16Array%": typeof Float16Array > "u" ? n : Float16Array,
		"%Float32Array%": typeof Float32Array > "u" ? n : Float32Array,
		"%Float64Array%": typeof Float64Array > "u" ? n : Float64Array,
		"%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? n : FinalizationRegistry,
		"%Function%": v,
		"%GeneratorFunction%": k,
		"%Int8Array%": typeof Int8Array > "u" ? n : Int8Array,
		"%Int16Array%": typeof Int16Array > "u" ? n : Int16Array,
		"%Int32Array%": typeof Int32Array > "u" ? n : Int32Array,
		"%isFinite%": isFinite,
		"%isNaN%": isNaN,
		"%IteratorPrototype%": w && T ? T(T([][Symbol.iterator]())) : n,
		"%JSON%": typeof JSON == "object" ? JSON : n,
		"%Map%": typeof Map > "u" ? n : Map,
		"%MapIteratorPrototype%": typeof Map > "u" || !w || !T ? n : T((/* @__PURE__ */ new Map())[Symbol.iterator]()),
		"%Math%": Math,
		"%Number%": Number,
		"%Object%": r,
		"%Object.getOwnPropertyDescriptor%": b,
		"%parseFloat%": parseFloat,
		"%parseInt%": parseInt,
		"%Promise%": typeof Promise > "u" ? n : Promise,
		"%Proxy%": typeof Proxy > "u" ? n : Proxy,
		"%RangeError%": o,
		"%ReferenceError%": s,
		"%Reflect%": typeof Reflect > "u" ? n : Reflect,
		"%RegExp%": RegExp,
		"%Set%": typeof Set > "u" ? n : Set,
		"%SetIteratorPrototype%": typeof Set > "u" || !w || !T ? n : T((/* @__PURE__ */ new Set())[Symbol.iterator]()),
		"%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? n : SharedArrayBuffer,
		"%String%": String,
		"%StringIteratorPrototype%": w && T ? T(""[Symbol.iterator]()) : n,
		"%Symbol%": w ? Symbol : n,
		"%SyntaxError%": c,
		"%ThrowTypeError%": C,
		"%TypedArray%": A,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": O,
		"%Function.prototype.apply%": D,
		"%Object.defineProperty%": x,
		"%Object.getPrototypeOf%": E,
		"%Math.abs%": d,
		"%Math.floor%": f,
		"%Math.max%": p,
		"%Math.min%": m,
		"%Math.pow%": h,
		"%Math.round%": g,
		"%Math.sign%": _,
		"%Reflect.getPrototypeOf%": ee
	};
	if (T) try {
		null.error;
	} catch (e) {
		j["%Error.prototype%"] = T(T(e));
	}
	var te = function e(t) {
		var n;
		if (t === "%AsyncFunction%") n = y("async function () {}");
		else if (t === "%GeneratorFunction%") n = y("function* () {}");
		else if (t === "%AsyncGeneratorFunction%") n = y("async function* () {}");
		else if (t === "%AsyncGenerator%") {
			var r = e("%AsyncGeneratorFunction%");
			r && (n = r.prototype);
		} else if (t === "%AsyncIteratorPrototype%") {
			var i = e("%AsyncGenerator%");
			i && T && (n = T(i.prototype));
		}
		return j[t] = n, n;
	}, ne = {
		__proto__: null,
		"%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
		"%ArrayPrototype%": ["Array", "prototype"],
		"%ArrayProto_entries%": [
			"Array",
			"prototype",
			"entries"
		],
		"%ArrayProto_forEach%": [
			"Array",
			"prototype",
			"forEach"
		],
		"%ArrayProto_keys%": [
			"Array",
			"prototype",
			"keys"
		],
		"%ArrayProto_values%": [
			"Array",
			"prototype",
			"values"
		],
		"%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
		"%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
		"%AsyncGeneratorPrototype%": [
			"AsyncGeneratorFunction",
			"prototype",
			"prototype"
		],
		"%BooleanPrototype%": ["Boolean", "prototype"],
		"%DataViewPrototype%": ["DataView", "prototype"],
		"%DatePrototype%": ["Date", "prototype"],
		"%ErrorPrototype%": ["Error", "prototype"],
		"%EvalErrorPrototype%": ["EvalError", "prototype"],
		"%Float32ArrayPrototype%": ["Float32Array", "prototype"],
		"%Float64ArrayPrototype%": ["Float64Array", "prototype"],
		"%FunctionPrototype%": ["Function", "prototype"],
		"%Generator%": ["GeneratorFunction", "prototype"],
		"%GeneratorPrototype%": [
			"GeneratorFunction",
			"prototype",
			"prototype"
		],
		"%Int8ArrayPrototype%": ["Int8Array", "prototype"],
		"%Int16ArrayPrototype%": ["Int16Array", "prototype"],
		"%Int32ArrayPrototype%": ["Int32Array", "prototype"],
		"%JSONParse%": ["JSON", "parse"],
		"%JSONStringify%": ["JSON", "stringify"],
		"%MapPrototype%": ["Map", "prototype"],
		"%NumberPrototype%": ["Number", "prototype"],
		"%ObjectPrototype%": ["Object", "prototype"],
		"%ObjProto_toString%": [
			"Object",
			"prototype",
			"toString"
		],
		"%ObjProto_valueOf%": [
			"Object",
			"prototype",
			"valueOf"
		],
		"%PromisePrototype%": ["Promise", "prototype"],
		"%PromiseProto_then%": [
			"Promise",
			"prototype",
			"then"
		],
		"%Promise_all%": ["Promise", "all"],
		"%Promise_reject%": ["Promise", "reject"],
		"%Promise_resolve%": ["Promise", "resolve"],
		"%RangeErrorPrototype%": ["RangeError", "prototype"],
		"%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
		"%RegExpPrototype%": ["RegExp", "prototype"],
		"%SetPrototype%": ["Set", "prototype"],
		"%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
		"%StringPrototype%": ["String", "prototype"],
		"%SymbolPrototype%": ["Symbol", "prototype"],
		"%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
		"%TypedArrayPrototype%": ["TypedArray", "prototype"],
		"%TypeErrorPrototype%": ["TypeError", "prototype"],
		"%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
		"%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
		"%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
		"%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
		"%URIErrorPrototype%": ["URIError", "prototype"],
		"%WeakMapPrototype%": ["WeakMap", "prototype"],
		"%WeakSetPrototype%": ["WeakSet", "prototype"]
	}, M = au(), N = pu(), re = M.call(O, Array.prototype.concat), ie = M.call(D, Array.prototype.splice), ae = M.call(O, String.prototype.replace), P = M.call(O, String.prototype.slice), F = M.call(O, RegExp.prototype.exec), oe = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, se = /\\(\\)?/g, I = function(e) {
		var t = P(e, 0, 1), n = P(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return ae(e, oe, function(e, t, n, i) {
			r[r.length] = n ? ae(i, se, "$1") : t || e;
		}), r;
	}, L = function(e, t) {
		var n = e, r;
		if (N(ne, n) && (r = ne[n], n = "%" + r[0] + "%"), N(j, n)) {
			var i = j[n];
			if (i === k && (i = te(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
			return {
				alias: r,
				name: n,
				value: i
			};
		}
		throw new c("intrinsic " + e + " does not exist!");
	};
	t.exports = function(e, t) {
		if (typeof e != "string" || e.length === 0) throw new l("intrinsic name must be a non-empty string");
		if (arguments.length > 1 && typeof t != "boolean") throw new l("\"allowMissing\" argument must be a boolean");
		if (F(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = I(e), r = n.length > 0 ? n[0] : "", i = L("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], ie(n, re([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = P(p, 0, 1), h = P(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", N(j, a)) o = j[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = N(o, p), o = o[p];
				f && !s && (j[a] = o);
			}
		}
		return o;
	};
})), hu = /* @__PURE__ */ W(((e, t) => {
	var n = mu(), r = uu(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), gu = /* @__PURE__ */ W(((e, t) => {
	var n = mu(), r = hu(), i = Pl(), a = Ml(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
	t.exports = !!o && function() {
		var e, t = {
			assert: function(e) {
				if (!t.has(e)) throw new a("Side channel does not contain " + i(e));
			},
			delete: function(t) {
				if (e) {
					var n = u(e, t);
					return d(e) === 0 && (e = void 0), n;
				}
				return !1;
			},
			get: function(t) {
				if (e) return s(e, t);
			},
			has: function(t) {
				return e ? l(e, t) : !1;
			},
			set: function(t, n) {
				e ||= new o(), c(e, t, n);
			}
		};
		return t;
	};
})), _u = /* @__PURE__ */ W(((e, t) => {
	var n = mu(), r = hu(), i = Pl(), a = gu(), o = Ml(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
	t.exports = s ? function() {
		var e, t, n = {
			assert: function(e) {
				if (!n.has(e)) throw new o("Side channel does not contain " + i(e));
			},
			delete: function(n) {
				if (s && n && (typeof n == "object" || typeof n == "function")) {
					if (e) return d(e, n);
				} else if (a && t) return t.delete(n);
				return !1;
			},
			get: function(n) {
				return s && n && (typeof n == "object" || typeof n == "function") && e ? c(e, n) : t && t.get(n);
			},
			has: function(n) {
				return s && n && (typeof n == "object" || typeof n == "function") && e ? u(e, n) : !!t && t.has(n);
			},
			set: function(n, r) {
				s && n && (typeof n == "object" || typeof n == "function") ? (e ||= new s(), l(e, n, r)) : a && (t ||= a(), t.set(n, r));
			}
		};
		return n;
	} : a;
})), vu = /* @__PURE__ */ W(((e, t) => {
	var n = Ml(), r = Pl(), i = Fl(), a = gu(), o = _u() || a || i;
	t.exports = function() {
		var e, t = {
			assert: function(e) {
				if (!t.has(e)) throw new n("Side channel does not contain " + (e && Object(e) === e ? "the given object key" : r(e)));
			},
			delete: function(t) {
				return !!e && e.delete(t);
			},
			get: function(t) {
				return e && e.get(t);
			},
			has: function(t) {
				return !!e && e.has(t);
			},
			set: function(t, n) {
				e ||= o(), e.set(t, n);
			}
		};
		return t;
	};
})), yu = /* @__PURE__ */ W(((e, t) => {
	var n = String.prototype.replace, r = /%20/g, i = {
		RFC1738: "RFC1738",
		RFC3986: "RFC3986",
		WHATWG: "WHATWG"
	};
	t.exports = {
		default: i.RFC3986,
		formatters: {
			RFC1738: function(e) {
				return n.call(e, r, "+");
			},
			RFC3986: function(e) {
				return String(e);
			},
			WHATWG: function(e) {
				return n.call(e, r, "+");
			}
		},
		RFC1738: i.RFC1738,
		RFC3986: i.RFC3986,
		WHATWG: i.WHATWG
	};
})), bu = /* @__PURE__ */ W(((e, t) => {
	var n = yu(), r = vu(), i = $l(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
		return s.set(e, t), e;
	}, l = function(e) {
		return s.has(e);
	}, u = function(e) {
		return s.get(e);
	}, d = function(e, t) {
		s.set(e, t);
	}, f = r(), p = function(e, t) {
		return f.set(e, t), e;
	}, m = function(e) {
		return f.has(e);
	}, h = function(e) {
		return f.get(e);
	}, g = function() {
		for (var e = [], t = 0; t < 256; ++t) e[e.length] = "%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase();
		return e;
	}(), _ = function(e) {
		for (; e.length > 1;) {
			var t = e.pop(), n = t.obj[t.prop];
			if (o(n)) {
				for (var r = [], i = 0; i < n.length; ++i) n[i] !== void 0 && (r[r.length] = n[i]);
				t.obj[t.prop] = r;
			}
		}
	}, v = function(e, t) {
		for (var n = t && t.plainObjects ? { __proto__: null } : {}, r = 0; r < e.length; ++r) e[r] !== void 0 && (n[r] = e[r]);
		return n;
	}, y = function(e, t, n) {
		t === "__proto__" && i ? i(e, t, {
			configurable: !0,
			enumerable: !0,
			value: n,
			writable: !0
		}) : e[t] = n;
	}, b = function(e, t) {
		for (var n = t, r = Object.keys(e), i = 0; i < r.length; ++i) {
			var a = parseInt(r[i], 10);
			String(a) === r[i] && a > n && (n = a);
		}
		return n;
	}, x = function(e) {
		for (var t = 0, n = 0; n < e.length; ++n) a.call(e, n) && (t += 1);
		return t;
	}, S = function(e, t, n) {
		var r = [e, t];
		if (n && typeof n.arrayLimit == "number" && r.length > n.arrayLimit) {
			if (n.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + n.arrayLimit + " element" + (n.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
			return c(v(r, n), 1);
		}
		return r;
	}, C = function e(t, n, r) {
		if (!n) return t;
		if (typeof n != "object" && typeof n != "function") {
			if (o(t)) {
				var i = t.length;
				if (r && typeof r.arrayLimit == "number" && x(t) >= r.arrayLimit) {
					if (r.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
					return c(v(t.concat(n), r), i);
				}
				t[i] = n;
			} else if (t && typeof t == "object") {
				if (l(t)) {
					var s = u(t) + 1;
					t[s] = n, d(t, s);
				} else if (r && r.strictMerge && m(t)) {
					var f = h(t) + 1;
					if (r.throwOnLimitExceeded && typeof r.arrayLimit == "number" && f >= r.arrayLimit) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
					t[f] = n, p(t, f);
				} else if (r && r.strictMerge) {
					var g = S(t, n, r);
					return o(g) ? p(g, 1) : g;
				} else (r && (r.plainObjects || r.allowPrototypes) || !a.call(Object.prototype, n)) && (t[n] = !0);
			} else return S(t, n, r);
			return t;
		}
		if (!t || typeof t != "object") {
			if (l(n)) {
				for (var _ = Object.keys(n), C = r && r.plainObjects ? {
					__proto__: null,
					0: t
				} : { 0: t }, w = 0; w < _.length; w++) {
					var T = parseInt(_[w], 10);
					C[T + 1] = n[_[w]];
				}
				return c(C, u(n) + 1);
			}
			var E = [t].concat(n);
			if (r && typeof r.arrayLimit == "number" && E.length > r.arrayLimit) {
				if (r.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				return c(v(E, r), E.length - 1);
			}
			return E;
		}
		var ee = t;
		if (o(t) && !o(n) && (ee = v(t, r), m(t) && p(ee, t.length - 1)), o(t) && o(n)) {
			if (n.forEach(function(n, i) {
				if (a.call(t, i)) {
					var o = t[i];
					o && typeof o == "object" && n && typeof n == "object" ? t[i] = e(o, n, r) : t[t.length] = n;
				} else t[i] = n;
			}), r && typeof r.arrayLimit == "number" && x(t) > r.arrayLimit) {
				if (r.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				return c(v(t, r), t.length - 1);
			}
			return t;
		}
		return Object.keys(n).reduce(function(t, i) {
			var o = n[i];
			if (a.call(t, i) ? y(t, i, e(t[i], o, r)) : y(t, i, o), l(n) && !l(t) && c(t, b(t, u(n))), l(t)) {
				var s = parseInt(i, 10);
				String(s) === i && s >= 0 && s > u(t) && d(t, s);
			}
			if (m(t)) {
				var f = parseInt(i, 10);
				String(f) === i && f > h(t) && p(t, f);
			}
			return t;
		}, ee);
	}, w = function(e, t) {
		return Object.keys(t).reduce(function(e, n) {
			return y(e, n, t[n]), e;
		}, e);
	}, T = function(e, t, n) {
		if (typeof e == "string" && e.indexOf("%") === -1) return e.indexOf("+") === -1 ? e : e.replace(/\+/g, " ");
		var r = e.replace(/\+/g, " ");
		if (n === "iso-8859-1") return r.replace(/%[0-9a-f]{2}/gi, unescape);
		try {
			return decodeURIComponent(r);
		} catch {
			return r;
		}
	}, E = typeof Symbol == "function" && typeof Symbol.toPrimitive == "symbol", ee = Array.prototype.join, D = Array.prototype.toString, O = Object.prototype.toString, k = function e(t, n) {
		if (!t || typeof t != "object" && typeof t != "function" || E && t[Symbol.toPrimitive] != null) return t;
		if (o(t) && t.toString === D && t.join === ee) {
			var i = n || r();
			if (i.has(t)) return "";
			i.set(t, !0);
			for (var a, s = 0; s < t.length; s += 1) {
				var c = t[s], l = e(c, i);
				if (!a && l !== c) {
					a = [];
					for (var u = 0; u < s; u += 1) a[u] = t[u];
				}
				a && (a[s] = l);
			}
			return i.delete(t), a || t;
		}
		if (typeof t.toString == "function") return t;
		var d = t.valueOf;
		if (typeof d == "function") {
			var f = d.call(t);
			if (!f || typeof f != "object" && typeof f != "function") return String(f);
		}
		return O.call(t);
	}, A = 1024;
	t.exports = {
		arrayToObject: v,
		assign: w,
		combine: function(e, t, n, r, i) {
			if (l(e)) {
				if (i) throw RangeError("Array limit exceeded. Only " + n + " element" + (n === 1 ? "" : "s") + " allowed in an array.");
				for (var a = o(t) ? t : [t], s = u(e), f = 0; f < a.length; ++f) s += 1, e[s] = a[f];
				return d(e, s), e;
			}
			var p = [].concat(e, t);
			if (p.length > n) {
				if (i) throw RangeError("Array limit exceeded. Only " + n + " element" + (n === 1 ? "" : "s") + " allowed in an array.");
				return c(v(p, { plainObjects: r }), p.length - 1);
			}
			return p;
		},
		compact: function(e) {
			for (var t = [{
				obj: { o: e },
				prop: "o"
			}], n = r(), i = 0; i < t.length; ++i) for (var a = t[i], o = a.obj[a.prop], s = Object.keys(o), c = 0; c < s.length; ++c) {
				var l = s[c], u = o[l];
				typeof u == "object" && u && !n.has(u) && (t[t.length] = {
					obj: o,
					prop: l
				}, n.set(u, !0));
			}
			return _(t), e;
		},
		decode: T,
		encode: function(e, t, r, i, a) {
			if (e.length === 0) return e;
			var o = e;
			if (typeof e == "symbol" ? o = Symbol.prototype.toString.call(e) : typeof e != "string" && (o = String(k(e))), r === "iso-8859-1") return escape(o).replace(/%u[0-9a-f]{4}/gi, function(e) {
				return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
			}).replace(/\+/g, "%2B");
			for (var s = "", c = 0; c < o.length; c += A) {
				var l = o.length >= A ? o.slice(c, c + A) : o;
				if (c + A < o.length) {
					var u = l.charCodeAt(l.length - 1);
					u >= 55296 && u <= 56319 && (l = l.slice(0, -1), --c);
				}
				for (var d = [], f = 0; f < l.length; ++f) {
					var p = l.charCodeAt(f);
					if (p === 45 || p === 46 || p === 95 || p === 126 && a !== n.WHATWG || p >= 48 && p <= 57 || p >= 65 && p <= 90 || p >= 97 && p <= 122 || a === n.RFC1738 && (p === 40 || p === 41) || a === n.WHATWG && p === 42) d[d.length] = l.charAt(f);
					else if (p < 128) d[d.length] = g[p];
					else if (p < 2048) d[d.length] = g[192 | p >> 6] + g[128 | p & 63];
					else if (p < 55296 || p >= 57344) d[d.length] = g[224 | p >> 12] + g[128 | p >> 6 & 63] + g[128 | p & 63];
					else {
						var m = l.charCodeAt(f + 1);
						p <= 56319 && m >= 56320 && m <= 57343 ? (f += 1, p = 65536 + ((p & 1023) << 10 | m & 1023), d[d.length] = g[240 | p >> 18] + g[128 | p >> 12 & 63] + g[128 | p >> 6 & 63] + g[128 | p & 63]) : d[d.length] = "%EF%BF%BD";
					}
				}
				s += d.join("");
			}
			return s;
		},
		isBuffer: function(e) {
			return !e || typeof e != "object" ? !1 : !!(e.constructor && typeof e.constructor.isBuffer == "function" && e.constructor.isBuffer(e));
		},
		isOverflow: l,
		isRegExp: function(e) {
			return Object.prototype.toString.call(e) === "[object RegExp]";
		},
		markOverflow: c,
		maybeMap: function(e, t) {
			if (o(e)) {
				for (var n = [], r = 0; r < e.length; r += 1) n[n.length] = t(e[r]);
				return n;
			}
			return t(e);
		},
		merge: C,
		setProperty: y,
		toCoercible: k
	};
})), xu = /* @__PURE__ */ W(((e, t) => {
	var n = vu(), r = bu(), i = yu(), a = Object.prototype.hasOwnProperty, o = {
		brackets: function(e) {
			return e + "[]";
		},
		comma: "comma",
		indices: function(e, t) {
			return e + "[" + t + "]";
		},
		repeat: function(e) {
			return e;
		}
	}, s = Array.isArray, c = Array.prototype.push, l = function(e, t) {
		c.apply(e, s(t) ? t : [t]);
	}, u = Date.prototype.toISOString, d = i.default, f = {
		addQueryPrefix: !1,
		allowDots: !1,
		allowEmptyArrays: !1,
		arrayFormat: "indices",
		charset: "utf-8",
		charsetSentinel: !1,
		commaRoundTrip: !1,
		delimiter: "&",
		depth: 1e400,
		encode: !0,
		encodeDotInKeys: !1,
		encoder: r.encode,
		encodeValuesOnly: !1,
		filter: void 0,
		format: d,
		formatter: i.formatters[d],
		indices: !1,
		serializeDate: function(e) {
			return u.call(e);
		},
		skipNulls: !1,
		strictNullHandling: !1
	}, p = function(e) {
		return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "symbol" || typeof e == "bigint";
	}, m = {}, h = function e(t, i, a, o, c, u, d, h, g, _, v, y, b, x, S, C, w, T, E, ee) {
		var D = t;
		if (ee > E) throw RangeError("Input depth exceeded depth option of " + E);
		for (var O = T, k = 0, A = !1; (O = O.get(m)) !== void 0 && !A;) {
			var j = O.get(t);
			if (k += 1, j !== void 0) {
				if (j === k) throw RangeError("Cyclic object value");
				A = !0;
			}
			O.get(m) === void 0 && (k = 0);
		}
		if (D = typeof _ == "function" ? _(i, D) : D, D instanceof Date ? D = b(D) : a === "comma" && s(D) && (D = r.maybeMap(D, function(e) {
			return e instanceof Date ? b(e) : e;
		})), D === null) {
			if (u) return S(g && !C ? g(i, f.encoder, w, "key", x) : i);
			D = "";
		}
		if (p(D) || r.isBuffer(D)) return g ? [S(C ? i : g(i, f.encoder, w, "key", x)) + "=" + S(g(D, f.encoder, w, "value", x))] : [S(i) + "=" + S(String(D))];
		var te = [];
		if (D === void 0) return te;
		var ne;
		if (a === "comma" && s(D)) C && g && (D = r.maybeMap(D, function(e) {
			return e == null ? e : g(e, f.encoder, w, "value", x);
		})), ne = [{ value: D.length > 0 ? r.toCoercible(D).join(",") || null : void 0 }];
		else if (s(_)) ne = _;
		else {
			var M = Object.keys(D);
			ne = v ? M.sort(v) : M;
		}
		var N = String(i), re = o && s(D) && D.length === 1 ? N + "[]" : N;
		if (c && s(D) && D.length === 0 && Object.keys(D).length === 0) return S(g && !C ? g(re, f.encoder, w, "key", x) : re) + "[]";
		for (var ie = 0; ie < ne.length; ++ie) {
			var ae = ne[ie], P = typeof ae == "object" && ae && ae.value !== void 0 ? ae.value : D[ae];
			if (!(d && P === null)) {
				var F = y && h ? String(ae).replace(/\./g, "%2E") : String(ae), oe = s(D) ? typeof a == "function" ? a(re, F) : re : re + (y ? "." + F : "[" + F + "]");
				T.set(t, k);
				var se = n();
				se.set(m, T), l(te, e(P, oe, a, o, c, u, d, h, a === "comma" && C && s(D) ? null : g, _, v, y, b, x, S, C, w, se, E, ee + 1));
			}
		}
		return te;
	}, g = function(e) {
		if (!e) return f;
		if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
		if (e.encodeDotInKeys !== void 0 && typeof e.encodeDotInKeys != "boolean") throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
		if (e.encoder !== null && e.encoder !== void 0 && typeof e.encoder != "function") throw TypeError("Encoder has to be a function.");
		var t = e.charset || f.charset;
		if (e.charset !== void 0 && e.charset !== "utf-8" && e.charset !== "iso-8859-1") throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
		var n = i.default;
		if (e.format !== void 0) {
			if (!a.call(i.formatters, e.format)) throw TypeError("Unknown format option provided.");
			n = e.format;
		}
		var r = i.formatters[n], c = f.filter;
		(typeof e.filter == "function" || s(e.filter)) && (c = e.filter);
		var l = a.call(o, e.arrayFormat) ? e.arrayFormat : "indices" in e ? e.indices ? "indices" : "repeat" : f.arrayFormat;
		if ("commaRoundTrip" in e && typeof e.commaRoundTrip != "boolean") throw TypeError("`commaRoundTrip` must be a boolean, or absent");
		var u = e.allowDots === void 0 ? e.encodeDotInKeys === !0 || f.allowDots : !!e.allowDots;
		return {
			addQueryPrefix: typeof e.addQueryPrefix == "boolean" ? e.addQueryPrefix : f.addQueryPrefix,
			allowDots: u,
			allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : f.allowEmptyArrays,
			arrayFormat: l,
			charset: t,
			charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : f.charsetSentinel,
			commaRoundTrip: !!e.commaRoundTrip,
			delimiter: e.delimiter === void 0 ? f.delimiter : e.delimiter,
			depth: typeof e.depth == "number" ? e.depth : f.depth,
			encode: typeof e.encode == "boolean" ? e.encode : f.encode,
			encodeDotInKeys: typeof e.encodeDotInKeys == "boolean" ? e.encodeDotInKeys : f.encodeDotInKeys,
			encoder: typeof e.encoder == "function" ? e.encoder : f.encoder,
			encodeValuesOnly: typeof e.encodeValuesOnly == "boolean" ? e.encodeValuesOnly : f.encodeValuesOnly,
			filter: c,
			format: n,
			formatter: r,
			serializeDate: typeof e.serializeDate == "function" ? e.serializeDate : f.serializeDate,
			skipNulls: typeof e.skipNulls == "boolean" ? e.skipNulls : f.skipNulls,
			sort: typeof e.sort == "function" ? e.sort : null,
			strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : f.strictNullHandling
		};
	};
	t.exports = function(e, t) {
		var r = e, i = g(t), a, c;
		typeof i.filter == "function" ? (c = i.filter, r = c("", r)) : s(i.filter) && (c = i.filter.slice(), a = c);
		var u = [];
		if (typeof r != "object" || !r) return "";
		var d = o[i.arrayFormat], f = d === "comma" && i.commaRoundTrip;
		a ||= Object.keys(r), i.sort && a.sort(i.sort);
		for (var p = n(), m = 0; m < a.length; ++m) {
			var _ = a[m];
			if (_ != null) {
				var v = r[_];
				i.skipNulls && v === null || l(u, h(v, i.encodeDotInKeys ? String(_).replace(/\./g, "%2E") : String(_), d, f, i.allowEmptyArrays, i.strictNullHandling, i.skipNulls, i.encodeDotInKeys, i.encode ? i.encoder : null, c, i.sort, i.allowDots, i.serializeDate, i.format, i.formatter, i.encodeValuesOnly, i.charset, p, i.depth, 0));
			}
		}
		var y = u.join(i.delimiter), b = i.addQueryPrefix === !0 ? "?" : "";
		return i.charsetSentinel && (i.charset === "iso-8859-1" ? b += "utf8=%26%2310003%3B" + i.delimiter : b += "utf8=%E2%9C%93" + i.delimiter), y.length > 0 ? b + y : "";
	};
})), Su = /* @__PURE__ */ W(((e, t) => {
	var n = vu(), r = bu(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
		if (!e || typeof e != "object") return !1;
		if (a(e)) return !0;
		var t = o(e);
		return t === Object.prototype || t === null;
	}, l = function(e) {
		if (a(e)) {
			var t = [];
			return t.length = e.length, t;
		}
		return o(e) === null ? { __proto__: null } : {};
	}, u = function(e) {
		for (var t = n(), i = {}, a = [{
			source: e,
			target: i
		}], o = 0; o < a.length; ++o) for (var s = a[o].source, u = a[o].target, d = Object.keys(s), f = 0; f < d.length; ++f) {
			var p = s[d[f]];
			if (c(p)) {
				if (!t.has(p)) {
					var m = l(p);
					t.set(p, m), a[a.length] = {
						source: p,
						target: m
					};
				}
				r.setProperty(u, d[f], t.get(p));
			} else r.setProperty(u, d[f], p);
		}
		return i;
	}, d = {
		allowDots: !1,
		allowEmptyArrays: !1,
		allowPrototypes: !1,
		allowSparse: !1,
		arrayLimit: 20,
		charset: "utf-8",
		charsetSentinel: !1,
		comma: !1,
		decodeDotInKeys: !1,
		decoder: r.decode,
		delimiter: "&",
		depth: 5,
		duplicates: "combine",
		ignoreQueryPrefix: !1,
		interpretNumericEntities: !1,
		parameterLimit: 1e3,
		parseArrays: !0,
		plainObjects: !1,
		strictDepth: !1,
		strictMerge: !0,
		strictNullHandling: !1,
		throwOnLimitExceeded: !1
	}, f = function(e) {
		return e.replace(/&#(\d+);/g, function(e, t) {
			var n = parseInt(t, 10);
			return n > 65535 && n <= 1114111 ? (n -= 65536, s(55296 | n >> 10, 56320 | n & 1023)) : s(n);
		});
	}, p = function(e, t, n) {
		if (e && typeof e == "string" && t.comma && e.indexOf(",") > -1) {
			if (t.throwOnLimitExceeded) for (var r = 0, i = e.indexOf(","); i > -1;) {
				if (r += 1, r >= t.arrayLimit) throw RangeError("Array limit exceeded. Only " + t.arrayLimit + " element" + (t.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				i = e.indexOf(",", i + 1);
			}
			return e.split(",");
		}
		if (t.throwOnLimitExceeded && n >= t.arrayLimit && n > 0) throw RangeError("Array limit exceeded. Only " + t.arrayLimit + " element" + (t.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
		return e;
	}, m = "utf8=%26%2310003%3B", h = "utf8=%E2%9C%93", g = function(e, t) {
		var n = { __proto__: null }, o = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e;
		o = o.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
		var s = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, c = o.split(t.delimiter, t.throwOnLimitExceeded && s !== void 0 ? s + 1 : s);
		if (t.throwOnLimitExceeded && s !== void 0 && c.length > s) throw RangeError("Parameter limit exceeded. Only " + s + " parameter" + (s === 1 ? "" : "s") + " allowed.");
		var l = -1, u, g = t.charset;
		if (t.charsetSentinel) for (u = 0; u < c.length; ++u) c[u].indexOf("utf8=") === 0 && (c[u] === h ? g = "utf-8" : c[u] === m && (g = "iso-8859-1"), l = u, u = c.length);
		for (u = 0; u < c.length; ++u) if (u !== l) {
			var _ = c[u], v = _.indexOf("]="), y = v === -1 ? _.indexOf("=") : v + 1, b = y > 1 && _.slice(y - 2, y) === "[]", x, S;
			if (y === -1 ? (x = t.decoder(_, d.decoder, g, "key"), S = t.strictNullHandling ? null : "") : (x = t.decoder(_.slice(0, y), d.decoder, g, "key"), x !== null && (S = r.maybeMap(p(_.slice(y + 1), t, a(n[x]) && (t.duplicates === "combine" || b) ? n[x].length : 0), function(e) {
				return t.decoder(e, d.decoder, g, "value");
			}))), S && t.interpretNumericEntities && g === "iso-8859-1" && (S = r.maybeMap(S, function(e) {
				return e && f(String(e));
			})), b && (S = a(S) ? [S] : S), t.comma && a(S) && S.length > t.arrayLimit && (S = r.combine([], S, t.arrayLimit, t.plainObjects, t.throwOnLimitExceeded)), x !== null) {
				var C = i.call(n, x);
				C && (t.duplicates === "combine" || b) ? n[x] = r.combine(n[x], S, t.arrayLimit, t.plainObjects, t.throwOnLimitExceeded) : C && t.duplicates !== "last" || (n[x] = S);
			}
		}
		return n;
	}, _ = function(e) {
		return e.charAt(0) === "[" && e.charAt(e.length - 1) === "]" ? e.slice(1, -1) : e;
	}, v = function(e, t, n, i) {
		var a = 0;
		if (e.length > 0 && e[e.length - 1] === "[]") {
			var o = e.slice(0, -1).join("");
			a = Array.isArray(t) && t[o] ? t[o].length : 0;
		}
		for (var s = i ? t : p(t, n, a), c = e.length - 1; c >= 0; --c) {
			var l, u = e[c];
			if (u === "[]" && n.parseArrays) l = r.isOverflow(s) ? s : n.allowEmptyArrays && (s === "" || n.strictNullHandling && s === null) ? [] : r.combine([], s, n.arrayLimit, n.plainObjects, n.throwOnLimitExceeded);
			else {
				l = n.plainObjects ? { __proto__: null } : {};
				var d = _(u), f = n.decodeDotInKeys ? d.replace(/%2E/gi, ".") : d, m = parseInt(f, 10), h = !isNaN(m) && u !== f && String(m) === f && m >= 0 && n.parseArrays;
				if (!n.parseArrays && f === "") l[0] = s;
				else if (h && m < n.arrayLimit) l = [], l[m] = s;
				else if (h && n.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + n.arrayLimit + " element" + (n.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				else h ? (l[m] = s, r.markOverflow(l, m)) : f !== "__proto__" && (l[f] = s);
			}
			s = l;
		}
		return s;
	}, y = function(e) {
		for (var t = "", n = 0, r = 0; r < e.length; r += 1) {
			var i = e.charCodeAt(r);
			if (i === 91) n += 1, t += "[";
			else if (i === 93) n > 0 && --n, t += "]";
			else if (i === 46 && n === 0 && r + 1 < e.length && e.charCodeAt(r + 1) !== 46 && e.charCodeAt(r + 1) !== 91) {
				for (var a = r + 1, o = a; o < e.length && e.charCodeAt(o) !== 46 && e.charCodeAt(o) !== 91;) o += 1;
				t += "[" + e.slice(a, o) + "]", r = o - 1;
			} else t += e.charAt(r);
		}
		return t;
	}, b = function(e, t) {
		var n = t.allowDots ? y(e) : e;
		if (t.depth <= 0) return !t.plainObjects && i.call(Object.prototype, _(n)) && !t.allowPrototypes ? void 0 : [n];
		var r = [], a = n.indexOf("["), o = a >= 0 ? n.slice(0, a) : n;
		if (o) {
			if (!t.plainObjects && i.call(Object.prototype, o) && !t.allowPrototypes) return;
			r[r.length] = o;
		}
		for (var s = n.length, c = a, l = 0; c >= 0 && l < t.depth;) {
			for (var u = 1, d = c + 1, f = -1; d < s && f < 0;) {
				var p = n.charCodeAt(d);
				p === 91 ? u += 1 : p === 93 && (--u, u === 0 && (f = d)), d += 1;
			}
			if (f < 0) return r[r.length] = "[" + n.slice(c) + "]", r;
			var m = n.slice(c, f + 1), h = m.slice(1, -1);
			if (!t.plainObjects && i.call(Object.prototype, h) && !t.allowPrototypes) return;
			r[r.length] = m, l += 1, c = n.indexOf("[", f + 1);
		}
		if (c >= 0) {
			if (t.strictDepth === !0) throw RangeError("Input depth exceeded depth option of " + t.depth + " and strictDepth is true");
			r[r.length] = "[" + n.slice(c) + "]";
		}
		return r;
	}, x = function(e, t, n, r) {
		if (e) {
			var i = b(e, n);
			if (i) return v(i, t, n, r);
		}
	}, S = function(e) {
		if (!e) return d;
		if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
		if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
		if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
		if (e.charset !== void 0 && e.charset !== "utf-8" && e.charset !== "iso-8859-1") throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
		if (e.throwOnLimitExceeded !== void 0 && typeof e.throwOnLimitExceeded != "boolean") throw TypeError("`throwOnLimitExceeded` option must be a boolean");
		var t = e.charset === void 0 ? d.charset : e.charset, n = e.duplicates === void 0 ? d.duplicates : e.duplicates;
		if (n !== "combine" && n !== "first" && n !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
		return {
			allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || d.allowDots : !!e.allowDots,
			allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : d.allowEmptyArrays,
			allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : d.allowPrototypes,
			allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : d.allowSparse,
			arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : d.arrayLimit,
			charset: t,
			charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : d.charsetSentinel,
			comma: typeof e.comma == "boolean" ? e.comma : d.comma,
			decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : d.decodeDotInKeys,
			decoder: typeof e.decoder == "function" ? e.decoder : d.decoder,
			delimiter: typeof e.delimiter == "string" || r.isRegExp(e.delimiter) ? e.delimiter : d.delimiter,
			depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : d.depth,
			duplicates: n,
			ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
			interpretNumericEntities: typeof e.interpretNumericEntities == "boolean" ? e.interpretNumericEntities : d.interpretNumericEntities,
			parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : d.parameterLimit,
			parseArrays: e.parseArrays !== !1,
			plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : d.plainObjects,
			strictDepth: typeof e.strictDepth == "boolean" ? !!e.strictDepth : d.strictDepth,
			strictMerge: typeof e.strictMerge == "boolean" ? !!e.strictMerge : d.strictMerge,
			strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : d.strictNullHandling,
			throwOnLimitExceeded: typeof e.throwOnLimitExceeded == "boolean" && e.throwOnLimitExceeded
		};
	};
	t.exports = function(e, t) {
		var n = S(t);
		if (e === "" || e == null) return n.plainObjects ? { __proto__: null } : {};
		for (var i = typeof e == "string" ? g(e, n) : u(e), a = n.plainObjects ? { __proto__: null } : {}, o = Object.keys(i), s = 0; s < o.length; ++s) {
			var c = o[s], l = x(c, i[c], n, typeof e == "string");
			a = r.merge(a, l, n);
		}
		return n.allowSparse === !0 ? a : r.compact(a);
	};
})), Cu = /* @__PURE__ */ Ti((/* @__PURE__ */ W(((e, t) => {
	var n = xu(), r = Su();
	t.exports = {
		formats: yu(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function wu(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
wu.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Tu = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, Eu = Oi.proxy(Tu), Du = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && Eu.error(t.message), t;
		}
		return Eu.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = Cu.default.stringify(t, { arrayFormat: "brackets" });
		return e + "?" + n;
	}
	buildRequestInit(e) {
		let t = { ...e };
		return e.data && (t.body = JSON.stringify(e.data), t.headers = {
			...t.headers,
			"Content-Type": "application/json"
		}), t;
	}
	async parseResponse(e) {
		return e.headers.get("Content-Type")?.includes("json") ? e.json() : e.text();
	}
	async fetch(e, t = {}) {
		throw Error("Method not implemented");
	}
	async try(e, t = {}) {
		return wu(() => this.fetch(e, t));
	}
	async get(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "GET"
		});
	}
	async post(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "POST"
		});
	}
	async put(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "PUT"
		});
	}
	async delete(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "DELETE"
		});
	}
}, Ou = Oi.proxy(Du), ku = class e {
	static __container_entry_key = "LoggerService";
	level = "info";
	meta = {};
	static LEVELS = [
		"error",
		"warn",
		"info",
		"verbose",
		"debug",
		"silly"
	];
	setMeta(e) {
		return this.meta = e, this;
	}
	setLevel(e) {
		return this.level = e, this;
	}
	isEnabled(e) {
		let t = {
			error: 0,
			warn: 1,
			info: 2,
			verbose: 3,
			debug: 4,
			silly: 5
		};
		return t[e] <= t[this.level];
	}
	log(e, t, n) {
		console.log({
			level: e,
			message: t,
			meta: {
				...this.meta,
				...n
			}
		});
	}
	child(t) {
		let n = new e();
		return n.setLevel(t.level || this.level), n.setMeta(JSON.parse(JSON.stringify({
			...this.meta,
			...t.meta,
			label: t.label
		}))), n;
	}
	info(e, t) {
		if (this.isEnabled("info")) return this.log("info", e, t);
	}
	debug(e, t) {
		if (this.isEnabled("debug")) return this.log("debug", e, t);
	}
	verbose(e, t) {
		if (this.isEnabled("verbose")) return this.log("verbose", e, t);
	}
	warn(e, t) {
		if (this.isEnabled("warn")) return this.log("warn", e, t);
	}
	error(e, t) {
		if (this.isEnabled("error")) return this.log("error", e instanceof Error ? e.message : e, t);
	}
	silly(e, t) {
		if (this.isEnabled("silly")) return this.log("silly", e, t);
	}
};
function Au(e, t, n, r) {
	var i = -1, a = e == null ? 0 : e.length;
	for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
	return n;
}
var ju = pl({
	À: "A",
	Á: "A",
	Â: "A",
	Ã: "A",
	Ä: "A",
	Å: "A",
	à: "a",
	á: "a",
	â: "a",
	ã: "a",
	ä: "a",
	å: "a",
	Ç: "C",
	ç: "c",
	Ð: "D",
	ð: "d",
	È: "E",
	É: "E",
	Ê: "E",
	Ë: "E",
	è: "e",
	é: "e",
	ê: "e",
	ë: "e",
	Ì: "I",
	Í: "I",
	Î: "I",
	Ï: "I",
	ì: "i",
	í: "i",
	î: "i",
	ï: "i",
	Ñ: "N",
	ñ: "n",
	Ò: "O",
	Ó: "O",
	Ô: "O",
	Õ: "O",
	Ö: "O",
	Ø: "O",
	ò: "o",
	ó: "o",
	ô: "o",
	õ: "o",
	ö: "o",
	ø: "o",
	Ù: "U",
	Ú: "U",
	Û: "U",
	Ü: "U",
	ù: "u",
	ú: "u",
	û: "u",
	ü: "u",
	Ý: "Y",
	ý: "y",
	ÿ: "y",
	Æ: "Ae",
	æ: "ae",
	Þ: "Th",
	þ: "th",
	ß: "ss",
	Ā: "A",
	Ă: "A",
	Ą: "A",
	ā: "a",
	ă: "a",
	ą: "a",
	Ć: "C",
	Ĉ: "C",
	Ċ: "C",
	Č: "C",
	ć: "c",
	ĉ: "c",
	ċ: "c",
	č: "c",
	Ď: "D",
	Đ: "D",
	ď: "d",
	đ: "d",
	Ē: "E",
	Ĕ: "E",
	Ė: "E",
	Ę: "E",
	Ě: "E",
	ē: "e",
	ĕ: "e",
	ė: "e",
	ę: "e",
	ě: "e",
	Ĝ: "G",
	Ğ: "G",
	Ġ: "G",
	Ģ: "G",
	ĝ: "g",
	ğ: "g",
	ġ: "g",
	ģ: "g",
	Ĥ: "H",
	Ħ: "H",
	ĥ: "h",
	ħ: "h",
	Ĩ: "I",
	Ī: "I",
	Ĭ: "I",
	Į: "I",
	İ: "I",
	ĩ: "i",
	ī: "i",
	ĭ: "i",
	į: "i",
	ı: "i",
	Ĵ: "J",
	ĵ: "j",
	Ķ: "K",
	ķ: "k",
	ĸ: "k",
	Ĺ: "L",
	Ļ: "L",
	Ľ: "L",
	Ŀ: "L",
	Ł: "L",
	ĺ: "l",
	ļ: "l",
	ľ: "l",
	ŀ: "l",
	ł: "l",
	Ń: "N",
	Ņ: "N",
	Ň: "N",
	Ŋ: "N",
	ń: "n",
	ņ: "n",
	ň: "n",
	ŋ: "n",
	Ō: "O",
	Ŏ: "O",
	Ő: "O",
	ō: "o",
	ŏ: "o",
	ő: "o",
	Ŕ: "R",
	Ŗ: "R",
	Ř: "R",
	ŕ: "r",
	ŗ: "r",
	ř: "r",
	Ś: "S",
	Ŝ: "S",
	Ş: "S",
	Š: "S",
	ś: "s",
	ŝ: "s",
	ş: "s",
	š: "s",
	Ţ: "T",
	Ť: "T",
	Ŧ: "T",
	ţ: "t",
	ť: "t",
	ŧ: "t",
	Ũ: "U",
	Ū: "U",
	Ŭ: "U",
	Ů: "U",
	Ű: "U",
	Ų: "U",
	ũ: "u",
	ū: "u",
	ŭ: "u",
	ů: "u",
	ű: "u",
	ų: "u",
	Ŵ: "W",
	ŵ: "w",
	Ŷ: "Y",
	ŷ: "y",
	Ÿ: "Y",
	Ź: "Z",
	Ż: "Z",
	Ž: "Z",
	ź: "z",
	ż: "z",
	ž: "z",
	Ĳ: "IJ",
	ĳ: "ij",
	Œ: "Oe",
	œ: "oe",
	ŉ: "'n",
	ſ: "s"
}), Mu = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g, Nu = RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", "g");
function Pu(e) {
	return e = os(e), e && e.replace(Mu, ju).replace(Nu, "");
}
var Fu = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
function Iu(e) {
	return e.match(Fu) || [];
}
var Lu = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
function Ru(e) {
	return Lu.test(e);
}
var zu = "\\ud800-\\udfff", Bu = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", Vu = "\\u2700-\\u27bf", Hu = "a-z\\xdf-\\xf6\\xf8-\\xff", Uu = "\\xac\\xb1\\xd7\\xf7", Wu = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", Gu = "\\u2000-\\u206f", Ku = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", qu = "A-Z\\xc0-\\xd6\\xd8-\\xde", Ju = "\\ufe0e\\ufe0f", Yu = Uu + Wu + Gu + Ku, Xu = "['’]", Zu = "[" + Yu + "]", Qu = "[" + Bu + "]", $u = "\\d+", ed = "[" + Vu + "]", td = "[" + Hu + "]", nd = "[^" + zu + Yu + $u + Vu + Hu + qu + "]", rd = "(?:" + Qu + "|\\ud83c[\\udffb-\\udfff])", id = "[^" + zu + "]", ad = "(?:\\ud83c[\\udde6-\\uddff]){2}", od = "[\\ud800-\\udbff][\\udc00-\\udfff]", sd = "[" + qu + "]", cd = "\\u200d", ld = "(?:" + td + "|" + nd + ")", ud = "(?:" + sd + "|" + nd + ")", dd = "(?:" + Xu + "(?:d|ll|m|re|s|t|ve))?", fd = "(?:" + Xu + "(?:D|LL|M|RE|S|T|VE))?", pd = rd + "?", md = "[" + Ju + "]?", hd = "(?:" + cd + "(?:" + [
	id,
	ad,
	od
].join("|") + ")" + md + pd + ")*", gd = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", _d = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", vd = md + pd + hd, yd = "(?:" + [
	ed,
	ad,
	od
].join("|") + ")" + vd, bd = RegExp([
	sd + "?" + td + "+" + dd + "(?=" + [
		Zu,
		sd,
		"$"
	].join("|") + ")",
	ud + "+" + fd + "(?=" + [
		Zu,
		sd + ld,
		"$"
	].join("|") + ")",
	sd + "?" + ld + "+" + dd,
	sd + "+" + fd,
	_d,
	gd,
	$u,
	yd
].join("|"), "g");
function xd(e) {
	return e.match(bd) || [];
}
function Sd(e, t, n) {
	return e = os(e), t = n ? void 0 : t, t === void 0 ? Ru(e) ? xd(e) : Iu(e) : e.match(t) || [];
}
var Cd = RegExp("['’]", "g");
function wd(e) {
	return function(t) {
		return Au(Sd(Pu(t).replace(Cd, "")), e, "");
	};
}
var Td = wd(function(e, t, n) {
	return e + (n ? "-" : "") + t.toLowerCase();
}), Ed = Object.prototype.hasOwnProperty, Dd = Array.isArray, Od = /* @__PURE__ */ new WeakMap(), kd = function(e, t) {
	return Od.set(e, t), e;
};
function Ad(e) {
	return Od.has(e);
}
var jd = function(e) {
	return Od.get(e);
}, Md = function(e, t) {
	Od.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Nd = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (Dd(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, Pd = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, Fd = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (Dd(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (Ad(t)) {
				var i = jd(t) + 1;
				t[i] = n, Md(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Ed.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (Ad(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return kd(o, jd(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return Dd(t) && !Dd(n) && (l = Pd(t, r)), Dd(t) && Dd(n) ? (n.forEach(function(n, i) {
		if (Ed.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Ed.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, Ad(n) && !Ad(t) && kd(t, jd(n)), Ad(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > jd(t) && Md(t, e);
		}
		return t;
	}, l);
}, Id = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, Ld = function(e) {
	let t = [{
		obj: { o: e },
		prop: "o"
	}], n = /* @__PURE__ */ new WeakMap();
	for (let e = 0; e < t.length; ++e) {
		let r = t[e], i = r.obj[r.prop], a = Object.keys(i);
		for (let e = 0; e < a.length; ++e) {
			let r = a[e], o = i[r];
			typeof o == "object" && o && !n.has(o) && (t.push({
				obj: i,
				prop: r
			}), n.set(o, !0));
		}
	}
	return Nd(t), e;
}, Rd = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, zd = function(e, t, n, r) {
	if (Ad(e)) {
		var i = jd(e) + 1;
		return e[i] = t, Md(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? kd(Pd(a, { plainObjects: r }), a.length - 1) : a;
}, Bd = function(e, t) {
	if (Dd(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, Vd = Object.prototype.hasOwnProperty, Hd = Array.isArray, Ud = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: Id,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, Wd = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, Gd = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, Ud.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), Ud.decoder, "key"), c = Bd(Wd(e.slice(i + 1), t), function(e) {
			return t.decoder(e, Ud.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = Hd(c) ? [c] : c), t.comma && Hd(c) && c.length > t.arrayLimit && (c = zd([], c, t.arrayLimit, t.plainObjects));
		let l = Vd.call(n, s);
		l && t.duplicates === "combine" ? n[s] = zd(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, Kd = function(e, t, n, r) {
	let i = r ? t : Wd(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = Ad(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : zd([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, kd(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, qd = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && Vd.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && Vd.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), Kd(l, t, n, r);
}, Jd = function(e) {
	if (!e) return Ud;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? Ud.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || Ud.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : Ud.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : Ud.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : Ud.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : Ud.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : Ud.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : Ud.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : Ud.decoder,
		delimiter: typeof e.delimiter == "string" || Rd(e.delimiter) ? e.delimiter : Ud.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : Ud.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : Ud.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : Ud.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : Ud.strictNullHandling
	};
};
function Yd(e, t) {
	let n = Jd(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? Gd(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = qd(o, r[o], n, typeof e == "string");
		i = Fd(i, s, n);
	}
	return n.allowSparse === !0 ? i : Ld(i);
}
var Xd = /* @__PURE__ */ Ci({
	BASE64_REGEX: () => Hf,
	BIC_REGEX: () => Uf,
	CUID2_REGEX: () => Wf,
	DECIMAL_REGEX: () => Gf,
	DIGITS_REGEX: () => Kf,
	DOMAIN_REGEX: () => qf,
	EMAIL_REGEX: () => Jf,
	EMOJI_REGEX: () => Yf,
	HEXADECIMAL_REGEX: () => Xf,
	HEX_COLOR_REGEX: () => Zf,
	IMEI_REGEX: () => Qf,
	IPV4_REGEX: () => $f,
	IPV6_REGEX: () => ep,
	IP_REGEX: () => tp,
	ISO_DATE_REGEX: () => np,
	ISO_DATE_TIME_REGEX: () => rp,
	ISO_DATE_TIME_SECOND_REGEX: () => ip,
	ISO_TIMESTAMP_REGEX: () => sp,
	ISO_TIME_REGEX: () => ap,
	ISO_TIME_SECOND_REGEX: () => op,
	ISO_WEEK_REGEX: () => cp,
	ISRC_REGEX: () => up,
	JWS_COMPACT_REGEX: () => lp,
	KSUID_REGEX: () => dp,
	MAC48_REGEX: () => fp,
	MAC64_REGEX: () => pp,
	MAC_REGEX: () => mp,
	NANO_ID_REGEX: () => hp,
	OCTAL_REGEX: () => gp,
	RFC_EMAIL_REGEX: () => _p,
	SLUG_REGEX: () => vp,
	ULID_REGEX: () => yp,
	UUID_REGEX: () => bp,
	ValiError: () => Lf,
	_addIssue: () => K,
	_cloneDataset: () => gf,
	_formatCase: () => _f,
	_getByteCount: () => yf,
	_getCodePointCount: () => bf,
	_getGraphemeCount: () => Sf,
	_getLastMetadata: () => Cf,
	_getWordCount: () => Tf,
	_isLuhnAlgo: () => Df,
	_isSameValueZero: () => Of,
	_isValidObjectKey: () => kf,
	_isValueMatch: () => Af,
	_joinExpects: () => jf,
	_standardSchema: () => q,
	_stringify: () => hf,
	any: () => Dg,
	args: () => zf,
	argsAsync: () => Bf,
	array: () => Og,
	arrayAsync: () => kg,
	assert: () => og,
	awaitAsync: () => Vf,
	base64: () => xp,
	bic: () => Sp,
	bigint: () => Ag,
	blob: () => jg,
	boolean: () => Mg,
	brand: () => Cp,
	bytes: () => wp,
	cache: () => cg,
	cacheAsync: () => lg,
	check: () => Tp,
	checkAsync: () => Ep,
	checkItems: () => Dp,
	checkItemsAsync: () => Op,
	codePoints: () => kp,
	config: () => ug,
	creditCard: () => Np,
	cuid2: () => Pp,
	custom: () => Ng,
	customAsync: () => Pg,
	date: () => Fg,
	decimal: () => Fp,
	deleteGlobalConfig: () => tf,
	deleteGlobalMessage: () => of,
	deleteSchemaMessage: () => uf,
	deleteSpecificMessage: () => mf,
	description: () => Ip,
	digits: () => Lp,
	domain: () => Rp,
	email: () => zp,
	emoji: () => Bp,
	empty: () => Vp,
	endsWith: () => Hp,
	entries: () => Up,
	entriesFromList: () => Mf,
	entriesFromObjects: () => Nf,
	enum: () => Ig,
	enum_: () => Ig,
	everyItem: () => Wp,
	exactOptional: () => Lg,
	exactOptionalAsync: () => Rg,
	examples: () => Gp,
	excludes: () => Kp,
	fallback: () => fg,
	fallbackAsync: () => pg,
	file: () => zg,
	filterItems: () => qp,
	findItem: () => Jp,
	finite: () => Yp,
	flatten: () => mg,
	flavor: () => Xp,
	forward: () => hg,
	forwardAsync: () => gg,
	function: () => Bg,
	function_: () => Bg,
	getDefault: () => _g,
	getDefaults: () => vg,
	getDefaultsAsync: () => yg,
	getDescription: () => bg,
	getDotPath: () => Pf,
	getExamples: () => xg,
	getFallback: () => dg,
	getFallbacks: () => Sg,
	getFallbacksAsync: () => Cg,
	getGlobalConfig: () => ef,
	getGlobalMessage: () => af,
	getMetadata: () => wg,
	getSchemaMessage: () => lf,
	getSpecificMessage: () => pf,
	getTitle: () => Tg,
	graphemes: () => Zp,
	gtValue: () => Qp,
	guard: () => $p,
	hash: () => tm,
	hexColor: () => rm,
	hexadecimal: () => nm,
	imei: () => im,
	includes: () => am,
	instance: () => Vg,
	integer: () => om,
	intersect: () => Ug,
	intersectAsync: () => Wg,
	ip: () => sm,
	ipv4: () => cm,
	ipv6: () => lm,
	is: () => Eg,
	isOfKind: () => Ff,
	isOfType: () => If,
	isValiError: () => Rf,
	isbn: () => hm,
	isoDate: () => _m,
	isoDateTime: () => vm,
	isoDateTimeSecond: () => ym,
	isoTime: () => bm,
	isoTimeSecond: () => xm,
	isoTimestamp: () => Sm,
	isoWeek: () => Cm,
	isrc: () => gm,
	jwsCompact: () => wm,
	keyof: () => K_,
	ksuid: () => Tm,
	lazy: () => Gg,
	lazyAsync: () => Kg,
	length: () => Em,
	literal: () => qg,
	looseObject: () => Jg,
	looseObjectAsync: () => Yg,
	looseTuple: () => Xg,
	looseTupleAsync: () => Zg,
	ltValue: () => Dm,
	mac: () => Om,
	mac48: () => km,
	mac64: () => Am,
	map: () => Qg,
	mapAsync: () => $g,
	mapItems: () => jm,
	maxBytes: () => Mm,
	maxCodePoints: () => Nm,
	maxEntries: () => Pm,
	maxGraphemes: () => Fm,
	maxLength: () => Im,
	maxSize: () => Lm,
	maxValue: () => Rm,
	maxWords: () => zm,
	message: () => q_,
	metadata: () => Bm,
	mimeType: () => Vm,
	minBytes: () => Hm,
	minCodePoints: () => Um,
	minEntries: () => Wm,
	minGraphemes: () => Gm,
	minLength: () => Km,
	minSize: () => qm,
	minValue: () => Jm,
	minWords: () => Ym,
	multipleOf: () => Xm,
	nan: () => e_,
	nanoid: () => Zm,
	never: () => t_,
	nonEmpty: () => Qm,
	nonNullable: () => n_,
	nonNullableAsync: () => r_,
	nonNullish: () => i_,
	nonNullishAsync: () => a_,
	nonOptional: () => o_,
	nonOptionalAsync: () => s_,
	normalize: () => $m,
	notBytes: () => eh,
	notCodePoints: () => th,
	notEntries: () => nh,
	notGraphemes: () => rh,
	notLength: () => ih,
	notSize: () => ah,
	notValue: () => oh,
	notValues: () => sh,
	notWords: () => ch,
	null: () => c_,
	null_: () => c_,
	nullable: () => l_,
	nullableAsync: () => u_,
	nullish: () => d_,
	nullishAsync: () => f_,
	number: () => p_,
	object: () => m_,
	objectAsync: () => h_,
	objectWithRest: () => g_,
	objectWithRestAsync: () => __,
	octal: () => lh,
	omit: () => J_,
	optional: () => v_,
	optionalAsync: () => y_,
	parse: () => Y_,
	parseAsync: () => X_,
	parseBoolean: () => fh,
	parseJson: () => ph,
	parser: () => Z_,
	parserAsync: () => Q_,
	partial: () => $_,
	partialAsync: () => e1,
	partialCheck: () => hh,
	partialCheckAsync: () => gh,
	pick: () => t1,
	picklist: () => b_,
	pipe: () => n1,
	pipeAsync: () => r1,
	promise: () => x_,
	rawCheck: () => _h,
	rawCheckAsync: () => vh,
	rawTransform: () => yh,
	rawTransformAsync: () => bh,
	readonly: () => xh,
	record: () => S_,
	recordAsync: () => C_,
	reduceItems: () => Sh,
	regex: () => Ch,
	required: () => i1,
	requiredAsync: () => a1,
	returns: () => wh,
	returnsAsync: () => Th,
	rfcEmail: () => Eh,
	safeInteger: () => Dh,
	safeParse: () => o1,
	safeParseAsync: () => s1,
	safeParser: () => c1,
	safeParserAsync: () => l1,
	set: () => w_,
	setAsync: () => T_,
	setGlobalConfig: () => $d,
	setGlobalMessage: () => rf,
	setSchemaMessage: () => cf,
	setSpecificMessage: () => ff,
	size: () => Oh,
	slug: () => kh,
	someItem: () => Ah,
	sortItems: () => jh,
	startsWith: () => Mh,
	strictObject: () => E_,
	strictObjectAsync: () => D_,
	strictTuple: () => O_,
	strictTupleAsync: () => k_,
	string: () => A_,
	stringifyJson: () => Nh,
	summarize: () => u1,
	symbol: () => j_,
	title: () => Ph,
	toBigint: () => Fh,
	toBoolean: () => Ih,
	toCamelCase: () => Lh,
	toDate: () => Rh,
	toKebabCase: () => zh,
	toLowerCase: () => Bh,
	toMaxValue: () => Vh,
	toMinValue: () => Hh,
	toNumber: () => Uh,
	toPascalCase: () => Wh,
	toSnakeCase: () => Gh,
	toString: () => Kh,
	toUpperCase: () => qh,
	transform: () => Jh,
	transformAsync: () => Yh,
	trim: () => Xh,
	trimEnd: () => Zh,
	trimStart: () => Qh,
	tuple: () => M_,
	tupleAsync: () => N_,
	tupleWithRest: () => P_,
	tupleWithRestAsync: () => F_,
	ulid: () => $h,
	undefined: () => I_,
	undefined_: () => I_,
	undefinedable: () => L_,
	undefinedableAsync: () => R_,
	union: () => B_,
	unionAsync: () => V_,
	unknown: () => H_,
	unwrap: () => d1,
	url: () => eg,
	uuid: () => tg,
	value: () => ng,
	values: () => rg,
	variant: () => U_,
	variantAsync: () => W_,
	void: () => G_,
	void_: () => G_,
	words: () => ig
}), Zd, Qd = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function $d(e) {
	Zd = {
		...Zd,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ef(e) {
	return !e && !Zd ? Qd : {
		lang: e?.lang ?? Zd?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? Zd?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? Zd?.abortPipeEarly
	};
}
function tf() {
	Zd = void 0;
}
var nf;
function rf(e, t) {
	nf ||= /* @__PURE__ */ new Map(), nf.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function af(e) {
	return nf?.get(e);
}
function of(e) {
	nf?.delete(e);
}
var sf;
function cf(e, t) {
	sf ||= /* @__PURE__ */ new Map(), sf.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function lf(e) {
	return sf?.get(e);
}
function uf(e) {
	sf?.delete(e);
}
var df;
function ff(e, t, n) {
	df ||= /* @__PURE__ */ new Map(), df.get(e) || df.set(e, /* @__PURE__ */ new Map()), df.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function pf(e, t) {
	return df?.get(e)?.get(t);
}
function mf(e, t) {
	df?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function hf(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function K(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ hf(a), c = {
		kind: e.kind,
		type: e.type,
		input: a,
		expected: o,
		received: s,
		message: `Invalid ${t}: ${o ? `Expected ${o} but r` : "R"}eceived ${s}`,
		requirement: e.requirement,
		path: i?.path,
		issues: i?.issues,
		lang: r.lang,
		abortEarly: r.abortEarly,
		abortPipeEarly: r.abortPipeEarly
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ pf(e.reference, c.lang) ?? (l ? /* @__PURE__ */ lf(c.lang) : null) ?? r.message ?? /* @__PURE__ */ af(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function gf(e) {
	return {
		typed: e.typed,
		value: e.value,
		issues: e.issues?.map((e) => ({
			...e,
			path: e.path && [...e.path]
		}))
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _f(e, t, n, r) {
	let i = "", a = !0, o = 0, s = 0, c = 0, l = (s) => {
		if (s > o) {
			let c = e.slice(o, s).toLowerCase();
			if (a ? n : r) {
				let e = c.charCodeAt(0);
				if (e >= 97 && e <= 122) c = String.fromCharCode(e - 32) + c.slice(1);
				else {
					let t = e >= 55296 && e <= 56319 ? 2 : 1;
					c = c.slice(0, t).toUpperCase() + c.slice(t);
				}
			}
			i += a ? c : t + c, a = !1;
		}
	};
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t), r;
		if (n === 32 || n === 9 || n === 10 || n === 11 || n === 12 || n === 13 || n === 45 || n === 95) l(t), o = t + 1, r = 0;
		else if (n < 128) r = n >= 65 && n <= 90 ? 1 : n >= 97 && n <= 122 ? 2 : 3;
		else {
			let n = e[t], i = n.toLowerCase();
			r = i === n.toUpperCase() ? 3 : n === i ? 2 : 1;
		}
		r === 1 && (s === 2 || s === 3) && t > o ? (l(t), o = t) : r === 2 && s === 1 && c === 1 && t - 1 > o && (l(t - 1), o = t - 1), c = s, s = r;
	}
	return l(e.length), i;
}
var vf;
/* @__NO_SIDE_EFFECTS__ */
function yf(e) {
	return vf ||= new TextEncoder(), vf.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function bf(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var xf;
/* @__NO_SIDE_EFFECTS__ */
function Sf(e) {
	xf ||= new Intl.Segmenter();
	let t = xf.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Cf(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ Cf(e, t);
			if (n !== void 0) return n;
		}
	}
}
var wf;
/* @__NO_SIDE_EFFECTS__ */
function Tf(e, t) {
	wf ||= /* @__PURE__ */ new Map();
	let n = String(e), r = wf.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), wf.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var Ef = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Df(e) {
	let t = e.replace(Ef, ""), n = t.length, r = 1, i = 0;
	for (; n;) {
		let e = +t[--n];
		r ^= 1, i += r ? [
			0,
			2,
			4,
			6,
			8,
			1,
			3,
			5,
			7,
			9
		][e] : e;
	}
	return i % 10 == 0;
}
/* @__NO_SIDE_EFFECTS__ */
function Of(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function kf(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function Af(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function jf(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function q(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ ef())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function Mf(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Nf(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Pf(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function Ff(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function If(e, t) {
	return t.type === e;
}
var Lf = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Rf(e) {
	return e instanceof Lf;
}
/* @__NO_SIDE_EFFECTS__ */
function zf(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: zf,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new Lf(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bf(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Bf,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new Lf(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vf() {
	return {
		kind: "transformation",
		type: "await",
		reference: Vf,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var Hf = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, Uf = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, Wf = /^[a-z][\da-z]*$/u, Gf = /^[+-]?(?:\d*\.)?\d+$/u, Kf = /^\d+$/u, qf = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, Jf = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, Yf = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, Xf = /^(?:0[hx])?[\da-fA-F]+$/u, Zf = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, Qf = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, $f = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, ep = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, tp = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, np = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, rp = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, ip = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, ap = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, op = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, sp = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, cp = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, lp = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, up = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, dp = /^[a-zA-Z0-9]{27}$/u, fp = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, pp = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, mp = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, hp = /^[\w-]+$/u, gp = /^(?:0o)?[0-7]+$/u, _p = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, vp = /^[\da-z]+(?:[-_][\da-z]+)*$/u, yp = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, bp = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function xp(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: xp,
		async: !1,
		expects: null,
		requirement: Hf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sp(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: Sp,
		async: !1,
		expects: null,
		requirement: Uf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cp(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Cp,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wp(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: wp,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ yf(e.value);
				n !== this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tp(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Tp,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ep(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Ep,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && K(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dp(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Dp,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || K(this, "item", e, t, {
					input: r,
					path: [{
						type: "array",
						origin: "value",
						input: e.value,
						key: n,
						value: r
					}]
				});
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Op(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Op,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					K(this, "item", e, t, {
						input: n,
						path: [{
							type: "array",
							origin: "value",
							input: e.value,
							key: r,
							value: n
						}]
					});
				}
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function kp(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: kp,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n !== this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Ap = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, jp = /[- ]/gu, Mp = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function Np(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: Np,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return Ap.test(e) && (t = e.replace(jp, "")) && Mp.some((e) => e.test(t)) && /* @__PURE__ */ Df(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pp(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: Pp,
		async: !1,
		expects: null,
		requirement: Wf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fp(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: Fp,
		async: !1,
		expects: null,
		requirement: Gf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ip(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: Ip,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lp(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: Lp,
		async: !1,
		expects: null,
		requirement: Kf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rp(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: Rp,
		expects: null,
		async: !1,
		requirement: qf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zp(e) {
	return {
		kind: "validation",
		type: "email",
		reference: zp,
		expects: null,
		async: !1,
		requirement: Jf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bp(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: Bp,
		async: !1,
		expects: null,
		requirement: Yf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vp(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: Vp,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hp(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: Hp,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && K(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Up(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: Up,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wp(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: Wp,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && K(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gp(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: Gp,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kp(e, t) {
	let n = /* @__PURE__ */ hf(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: Kp,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && K(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qp(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: qp,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jp(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: Jp,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yp(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: Yp,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xp(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: Xp,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zp(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: Zp,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Sf(e.value);
				n !== this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qp(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: Qp,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ hf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $p(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: $p,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (K(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var em = {
	md4: 32,
	md5: 32,
	sha1: 40,
	sha256: 64,
	sha384: 96,
	sha512: 128,
	ripemd128: 32,
	ripemd160: 40,
	tiger128: 32,
	tiger160: 40,
	tiger192: 48,
	crc32: 8,
	crc32b: 8,
	adler32: 8
};
/* @__NO_SIDE_EFFECTS__ */
function tm(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: tm,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${em[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nm(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: nm,
		async: !1,
		expects: null,
		requirement: Xf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rm(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: rm,
		async: !1,
		expects: null,
		requirement: Zf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function im(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: im,
		async: !1,
		expects: null,
		requirement(e) {
			return Qf.test(e) && /* @__PURE__ */ Df(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function am(e, t) {
	let n = /* @__PURE__ */ hf(e);
	return {
		kind: "validation",
		type: "includes",
		reference: am,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && K(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function om(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: om,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sm(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: sm,
		async: !1,
		expects: null,
		requirement: tp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cm(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: cm,
		async: !1,
		expects: null,
		requirement: $f,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lm(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: lm,
		async: !1,
		expects: null,
		requirement: ep,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv6", e, t), e;
		}
	};
}
function um(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function dm(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var fm = /[- ]/gu, pm = /^\d{9}[\dX]$/u, mm = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function hm(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: hm,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(fm, "");
			return pm.test(t) ? um(t) : mm.test(t) ? dm(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gm(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: gm,
		async: !1,
		expects: null,
		requirement: up,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _m(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: _m,
		async: !1,
		expects: null,
		requirement: np,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vm(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: vm,
		async: !1,
		expects: null,
		requirement: rp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ym(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: ym,
		async: !1,
		expects: null,
		requirement: ip,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bm(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: bm,
		async: !1,
		expects: null,
		requirement: ap,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xm(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: xm,
		async: !1,
		expects: null,
		requirement: op,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sm(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: Sm,
		async: !1,
		expects: null,
		requirement: sp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cm(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Cm,
		async: !1,
		expects: null,
		requirement: cp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wm(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: wm,
		async: !1,
		expects: null,
		requirement: lp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tm(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Tm,
		async: !1,
		expects: null,
		requirement: dp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Em(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: Em,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dm(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Dm,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ hf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Om(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: Om,
		async: !1,
		expects: null,
		requirement: mp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function km(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: km,
		async: !1,
		expects: null,
		requirement: fp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Am(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: Am,
		async: !1,
		expects: null,
		requirement: pp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jm(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: jm,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mm(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: Mm,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ yf(e.value);
				n > this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nm(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: Nm,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n > this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pm(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: Pm,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fm(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: Fm,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Sf(e.value);
				n > this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Im(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: Im,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lm(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: Lm,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rm(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: Rm,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ hf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zm(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: zm,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Tf(this.locales, e.value);
				n > this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bm(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: Bm,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vm(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: Vm,
		async: !1,
		expects: /* @__PURE__ */ jf(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && K(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hm(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: Hm,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ yf(e.value);
				n < this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Um(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: Um,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n < this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wm(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: Wm,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gm(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: Gm,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Sf(e.value);
				n < this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Km(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: Km,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qm(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: qm,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jm(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: Jm,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ hf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ym(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: Ym,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Tf(this.locales, e.value);
				n < this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xm(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: Xm,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && K(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zm(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: Zm,
		async: !1,
		expects: null,
		requirement: hp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qm(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: Qm,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && K(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $m(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: $m,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eh(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: eh,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ yf(e.value);
				n === this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function th(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: th,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n === this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nh(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: nh,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rh(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: rh,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Sf(e.value);
				n === this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ih(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: ih,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ah(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: ah,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oh(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: oh,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ hf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ Af(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sh(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: sh,
		async: !1,
		expects: `!${/* @__PURE__ */ jf(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ hf(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ Af(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ch(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: ch,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Tf(this.locales, e.value);
				n === this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lh(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: lh,
		async: !1,
		expects: null,
		requirement: gp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "octal", e, t), e;
		}
	};
}
var uh = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], dh = [
	!1,
	0,
	"false",
	"0",
	"no",
	"n",
	"off",
	"disabled"
];
/* @__NO_SIDE_EFFECTS__ */
function fh(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? uh, i = e?.falsy ?? dh, a = e?.truthy ? e.truthy.map(n) : uh, o = e?.falsy ? e.falsy.map(n) : dh;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: fh,
		expects: /* @__PURE__ */ jf([...r, ...i].map(hf), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (K(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ph(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: ph,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) K(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mh(e, t) {
	if (e.issues) for (let n of t) for (let t of e.issues) {
		let e = !1, r = Math.min(n.length, t.path?.length ?? 0);
		for (let i = 0; i < r; i++) if (n[i] !== t.path[i].key && (n[i] !== "$" || t.path[i].type !== "array")) {
			e = !0;
			break;
		}
		if (!e) return !1;
	}
	return !0;
}
/* @__NO_SIDE_EFFECTS__ */
function hh(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: hh,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ mh(t, e)) && !this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gh(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: gh,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ mh(t, e)) && !await this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _h(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: _h,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vh(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: vh,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yh(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: yh,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bh(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: bh,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xh() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: xh,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sh(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Sh,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ch(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: Ch,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wh(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: wh,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new Lf(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Th(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Th,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new Lf(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Eh(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Eh,
		expects: null,
		async: !1,
		requirement: _p,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dh(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Dh,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oh(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: Oh,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function kh(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: kh,
		async: !1,
		expects: null,
		requirement: vp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ah(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: Ah,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && K(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jh(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: jh,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mh(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: Mh,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && K(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nh(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: Nh,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (K(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) K(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ph(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: Ph,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fh(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: Fh,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				K(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ih() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: Ih,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lh() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: Lh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ _f(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rh(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: Rh,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (K(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				K(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zh() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: zh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ _f(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bh() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: Bh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vh(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: Vh,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hh(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: Hh,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Uh(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: Uh,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (K(this, "number", e, t), e.typed = !1);
			} catch {
				K(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wh() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: Wh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ _f(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gh() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: Gh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ _f(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kh(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: Kh,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				K(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qh() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: qh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jh(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Jh,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yh(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Yh,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xh() {
	return {
		kind: "transformation",
		type: "trim",
		reference: Xh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zh() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: Zh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qh() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: Qh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $h(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: $h,
		async: !1,
		expects: null,
		requirement: yp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eg(e) {
	return {
		kind: "validation",
		type: "url",
		reference: eg,
		async: !1,
		expects: null,
		requirement(e) {
			try {
				return URL.canParse ? URL.canParse(e) : (new URL(e), !0);
			} catch {
				return !1;
			}
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tg(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: tg,
		async: !1,
		expects: null,
		requirement: bp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ng(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: ng,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ hf(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ Af(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rg(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: rg,
		async: !1,
		expects: `${/* @__PURE__ */ jf(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ hf(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ Af(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ hf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ig(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: ig,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Tf(this.locales, e.value);
				n !== this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var ag = { abortEarly: !0 };
function og(e, t) {
	let n = e["~run"]({ value: t }, ag).issues;
	if (n) throw new Lf(n);
}
var sg = class {
	constructor(e) {
		this.refCount = 0, this.maxSize = e?.maxSize ?? 1e3, this.maxAge = e?.maxAge ?? 1e400, this.hasMaxAge = isFinite(this.maxAge);
	}
	stringify(e) {
		let t = typeof e;
		if (t === "string") return `"${e}"`;
		if (t === "number" || t === "boolean") return `${e}`;
		if (t === "bigint") return `${e}n`;
		if (t === "object" || t === "function") {
			if (e) {
				this.refIds ??= /* @__PURE__ */ new WeakMap();
				let t = this.refIds.get(e);
				return t || (t = ++this.refCount, this.refIds.set(e, t)), `#${t}`;
			}
			return "null";
		}
		return t;
	}
	key(e, t = {}) {
		return `${this.stringify(e)}|${this.stringify(t.lang)}|${this.stringify(t.message)}|${this.stringify(t.abortEarly)}|${this.stringify(t.abortPipeEarly)}`;
	}
	get(e) {
		if (!this.store) return;
		let t = this.store.get(e);
		if (t) {
			if (this.hasMaxAge && Date.now() - t[1] > this.maxAge) this.store.delete(e);
			else return this.store.delete(e), this.store.set(e, t), t[0];
		}
	}
	set(e, t) {
		this.store ??= /* @__PURE__ */ new Map(), this.store.delete(e);
		let n = this.hasMaxAge ? Date.now() : 0;
		this.store.set(e, [t, n]), this.store.size > this.maxSize && this.store.delete(this.store.keys().next().value);
	}
	clear() {
		this.store?.clear();
	}
};
/* @__NO_SIDE_EFFECTS__ */
function cg(e, t) {
	return q({
		...e,
		cacheConfig: t,
		cache: new sg(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ gf(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lg(e, t) {
	let n;
	return q({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new sg(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ gf(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ gf(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ug(e, t) {
	return q({
		...e,
		"~run"(n, r) {
			return e["~run"](n, {
				...r,
				...t
			});
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dg(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function fg(e, t) {
	return q({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ dg(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pg(e, t) {
	return q({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ dg(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mg(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ Pf(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function hg(e, t) {
	return {
		...e,
		"~run"(n, r) {
			let i = n.issues && [...n.issues];
			if (n = e["~run"](n, r), n.issues) {
				for (let e of n.issues) if (!i?.includes(e)) {
					let r = n.value;
					for (let n of t) {
						let t = r[n], i = {
							type: "unknown",
							origin: "value",
							input: r,
							key: n,
							value: t
						};
						if (e.path ? e.path.push(i) : e.path = [i], !t) break;
						r = t;
					}
				}
			}
			return n;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gg(e, t) {
	return {
		...e,
		async: !0,
		async "~run"(n, r) {
			let i = n.issues && [...n.issues];
			if (n = await e["~run"](n, r), n.issues) {
				for (let e of n.issues) if (!i?.includes(e)) {
					let r = n.value;
					for (let n of t) {
						let t = r[n], i = {
							type: "unknown",
							origin: "value",
							input: r,
							key: n,
							value: t
						};
						if (e.path ? e.path.push(i) : e.path = [i], !t) break;
						r = t;
					}
				}
			}
			return n;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _g(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function vg(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ vg(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(vg) : /* @__PURE__ */ _g(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function yg(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ yg(t)]))) : "items" in e ? Promise.all(e.items.map(yg)) : /* @__PURE__ */ _g(e);
}
/* @__NO_SIDE_EFFECTS__ */
function bg(e) {
	return /* @__PURE__ */ Cf(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function xg(e) {
	let t = [];
	function n(e) {
		if ("pipe" in e) {
			for (let r of e.pipe) if (r.kind === "schema" && "pipe" in r) n(r);
			else if (r.kind === "metadata" && r.type === "examples") for (let e of r.examples) t.push(e);
		}
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Sg(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Sg(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Sg) : /* @__PURE__ */ dg(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Cg(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Cg(t)]))) : "items" in e ? Promise.all(e.items.map(Cg)) : /* @__PURE__ */ dg(e);
}
/* @__NO_SIDE_EFFECTS__ */
function wg(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Tg(e) {
	return /* @__PURE__ */ Cf(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Eg(e, t) {
	return !e["~run"]({ value: t }, ag).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function Dg() {
	return q({
		kind: "schema",
		type: "any",
		reference: Dg,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Og(e, t) {
	return q({
		kind: "schema",
		type: "array",
		reference: Og,
		expects: "Array",
		async: !1,
		item: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < n.length; r++) {
					let i = n[r], a = this.item["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function kg(e, t) {
	return q({
		kind: "schema",
		type: "array",
		reference: kg,
		expects: "Array",
		async: !0,
		item: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(n.map((e) => this.item["~run"]({ value: e }, t)));
				for (let i = 0; i < r.length; i++) {
					let a = r[i];
					if (a.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: n[i]
						};
						for (let t of a.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ag(e) {
	return q({
		kind: "schema",
		type: "bigint",
		reference: Ag,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jg(e) {
	return q({
		kind: "schema",
		type: "blob",
		reference: jg,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mg(e) {
	return q({
		kind: "schema",
		type: "boolean",
		reference: Mg,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ng(e, t) {
	return q({
		kind: "schema",
		type: "custom",
		reference: Ng,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Pg(e, t) {
	return q({
		kind: "schema",
		type: "custom",
		reference: Pg,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fg(e) {
	return q({
		kind: "schema",
		type: "date",
		reference: Fg,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? K(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ig(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return q({
		kind: "schema",
		type: "enum",
		reference: Ig,
		expects: /* @__PURE__ */ jf(n.map(hf), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lg(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: Lg,
		expects: e.expects,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rg(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: Rg,
		expects: e.expects,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zg(e) {
	return q({
		kind: "schema",
		type: "file",
		reference: zg,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bg(e) {
	return q({
		kind: "schema",
		type: "function",
		reference: Bg,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vg(e, t) {
	return q({
		kind: "schema",
		type: "instance",
		reference: Vg,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hg(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ Of(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ Of(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ Hg(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ Hg(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function Ug(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: Ug,
		expects: /* @__PURE__ */ jf(e.map((e) => e.expects), "&"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			if (this.options.length) {
				let n = e.value, r;
				e.typed = !0;
				for (let i of this.options) {
					let a = i["~run"]({ value: n }, t);
					if (a.issues) {
						if (e.issues) for (let t of a.issues) e.issues.push(t);
						else e.issues = a.issues;
						if (t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.typed && (r ? r.push(a.value) : r = [a.value]);
				}
				if (e.typed) {
					e.value = r[0];
					for (let n = 1; n < r.length; n++) {
						let i = /* @__PURE__ */ Hg(e.value, r[n]);
						if (i.issue) {
							K(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wg(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: Wg,
		expects: /* @__PURE__ */ jf(e.map((e) => e.expects), "&"),
		async: !0,
		options: e,
		message: t,
		async "~run"(e, t) {
			if (this.options.length) {
				let n = e.value, r;
				e.typed = !0;
				let i = await Promise.all(this.options.map((e) => e["~run"]({ value: n }, t)));
				for (let n of i) {
					if (n.issues) {
						if (e.issues) for (let t of n.issues) e.issues.push(t);
						else e.issues = n.issues;
						if (t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					n.typed || (e.typed = !1), e.typed && (r ? r.push(n.value) : r = [n.value]);
				}
				if (e.typed) {
					e.value = r[0];
					for (let n = 1; n < r.length; n++) {
						let i = /* @__PURE__ */ Hg(e.value, r[n]);
						if (i.issue) {
							K(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gg(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: Gg,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Kg(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: Kg,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qg(e, t) {
	return q({
		kind: "schema",
		type: "literal",
		reference: qg,
		expects: /* @__PURE__ */ hf(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ Of(e.value, this.literal) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jg(e, t) {
	return q({
		kind: "schema",
		type: "loose_object",
		reference: Jg,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ _g(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dg(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ kf(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yg(e, t) {
	return q({
		kind: "schema",
		type: "loose_object",
		reference: Yg,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ _g(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				}));
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dg(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ kf(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xg(e, t) {
	return q({
		kind: "schema",
		type: "loose_tuple",
		reference: Xg,
		expects: "Array",
		async: !1,
		items: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
				if (!e.issues || !t.abortEarly) for (let t = this.items.length; t < n.length; t++) e.value.push(n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zg(e, t) {
	return q({
		kind: "schema",
		type: "loose_tuple",
		reference: Zg,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				}));
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
				if (!e.issues || !t.abortEarly) for (let t = this.items.length; t < n.length; t++) e.value.push(n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qg(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: Qg,
		expects: "Map",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n instanceof Map) {
				e.typed = !0, e.value = /* @__PURE__ */ new Map();
				for (let [r, i] of n) {
					let a = this.key["~run"]({ value: r }, t);
					if (a.issues) {
						let o = {
							type: "map",
							origin: "key",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					let o = this.value["~run"]({ value: i }, t);
					if (o.issues) {
						let a = {
							type: "map",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of o.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed && o.typed || (e.typed = !1), e.value.set(a.value, o.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $g(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: $g,
		expects: "Map",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n instanceof Map) {
				e.typed = !0, e.value = /* @__PURE__ */ new Map();
				let r = await Promise.all([...n].map(([e, n]) => Promise.all([
					e,
					n,
					this.key["~run"]({ value: e }, t),
					this.value["~run"]({ value: n }, t)
				])));
				for (let [i, a, o, s] of r) {
					if (o.issues) {
						let r = {
							type: "map",
							origin: "key",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					if (s.issues) {
						let r = {
							type: "map",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed && s.typed || (e.typed = !1), e.value.set(o.value, s.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function e_(e) {
	return q({
		kind: "schema",
		type: "nan",
		reference: e_,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function t_(e) {
	return q({
		kind: "schema",
		type: "never",
		reference: t_,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function n_(e, t) {
	return q({
		kind: "schema",
		type: "non_nullable",
		reference: n_,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function r_(e, t) {
	return q({
		kind: "schema",
		type: "non_nullable",
		reference: r_,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function i_(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: i_,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function a_(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: a_,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function o_(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: o_,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function s_(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: s_,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function c_(e) {
	return q({
		kind: "schema",
		type: "null",
		reference: c_,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function l_(e, t) {
	return q({
		kind: "schema",
		type: "nullable",
		reference: l_,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ _g(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function u_(e, t) {
	return q({
		kind: "schema",
		type: "nullable",
		reference: u_,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ _g(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function d_(e, t) {
	return q({
		kind: "schema",
		type: "nullish",
		reference: d_,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ _g(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function f_(e, t) {
	return q({
		kind: "schema",
		type: "nullish",
		reference: f_,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ _g(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function p_(e) {
	return q({
		kind: "schema",
		type: "number",
		reference: p_,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function m_(e, t) {
	return q({
		kind: "schema",
		type: "object",
		reference: m_,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ _g(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dg(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function h_(e, t) {
	return q({
		kind: "schema",
		type: "object",
		reference: h_,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ _g(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				}));
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dg(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function g_(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: g_,
		expects: "Object",
		async: !1,
		entries: e,
		rest: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ _g(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dg(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
				if (!e.issues || !t.abortEarly) {
					for (let r in n) if (/* @__PURE__ */ kf(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
						let i = this.rest["~run"]({ value: n[r] }, t);
						if (i.issues) {
							let a = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: n[r]
							};
							for (let t of i.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
							if (e.issues ||= i.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						i.typed || (e.typed = !1), e.value[r] = i.value;
					}
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function __(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: __,
		expects: "Object",
		async: !0,
		entries: e,
		rest: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let [r, i] = await Promise.all([Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ _g(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ kf(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
					e,
					n,
					await this.rest["~run"]({ value: n }, t)
				]))]);
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dg(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
				if (!e.issues || !t.abortEarly) for (let [r, a, o] of i) {
					if (o.issues) {
						let i = {
							type: "object",
							origin: "value",
							input: n,
							key: r,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value[r] = o.value;
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function v_(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: v_,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ _g(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function y_(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: y_,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ _g(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function b_(e, t) {
	return q({
		kind: "schema",
		type: "picklist",
		reference: b_,
		expects: /* @__PURE__ */ jf(e.map(hf), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function x_(e) {
	return q({
		kind: "schema",
		type: "promise",
		reference: x_,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function S_(e, t, n) {
	return q({
		kind: "schema",
		type: "record",
		reference: S_,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ kf(n, r)) {
					let i = n[r], a = this.key["~run"]({ value: r }, t);
					if (a.issues) {
						let o = {
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					let o = this.value["~run"]({ value: i }, t);
					if (o.issues) {
						let a = {
							type: "object",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of o.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed && o.typed || (e.typed = !1), a.typed && (e.value[a.value] = o.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function C_(e, t, n) {
	return q({
		kind: "schema",
		type: "record",
		reference: C_,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ kf(n, e)).map(([e, n]) => Promise.all([
					e,
					n,
					this.key["~run"]({ value: e }, t),
					this.value["~run"]({ value: n }, t)
				])));
				for (let [i, a, o, s] of r) {
					if (o.issues) {
						let r = {
							type: "object",
							origin: "key",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed && s.typed || (e.typed = !1), o.typed && (e.value[o.value] = s.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function w_(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: w_,
		expects: "Set",
		async: !1,
		value: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n instanceof Set) {
				e.typed = !0, e.value = /* @__PURE__ */ new Set();
				for (let r of n) {
					let i = this.value["~run"]({ value: r }, t);
					if (i.issues) {
						let a = {
							type: "set",
							origin: "value",
							input: n,
							key: null,
							value: r
						};
						for (let t of i.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
						if (e.issues ||= i.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					i.typed || (e.typed = !1), e.value.add(i.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function T_(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: T_,
		expects: "Set",
		async: !0,
		value: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n instanceof Set) {
				e.typed = !0, e.value = /* @__PURE__ */ new Set();
				let r = await Promise.all([...n].map(async (e) => [e, await this.value["~run"]({ value: e }, t)]));
				for (let [i, a] of r) {
					if (a.issues) {
						let r = {
							type: "set",
							origin: "value",
							input: n,
							key: null,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.add(a.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function E_(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: E_,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ _g(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dg(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
				if (!e.issues || !t.abortEarly) {
					for (let r in n) if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
						K(this, "key", e, t, {
							input: r,
							expected: "never",
							path: [{
								type: "object",
								origin: "key",
								input: n,
								key: r,
								value: n[r]
							}]
						});
						break;
					}
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function D_(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: D_,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ _g(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				}));
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dg(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
				if (!e.issues || !t.abortEarly) {
					for (let r in n) if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
						K(this, "key", e, t, {
							input: r,
							expected: "never",
							path: [{
								type: "object",
								origin: "key",
								input: n,
								key: r,
								value: n[r]
							}]
						});
						break;
					}
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function O_(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: O_,
		expects: "Array",
		async: !1,
		items: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
				!(e.issues && t.abortEarly) && this.items.length < n.length && K(this, "type", e, t, {
					input: n[this.items.length],
					expected: "never",
					path: [{
						type: "array",
						origin: "value",
						input: n,
						key: this.items.length,
						value: n[this.items.length]
					}]
				});
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function k_(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: k_,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				}));
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
				!(e.issues && t.abortEarly) && this.items.length < n.length && K(this, "type", e, t, {
					input: n[this.items.length],
					expected: "never",
					path: [{
						type: "array",
						origin: "value",
						input: n,
						key: this.items.length,
						value: n[this.items.length]
					}]
				});
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function A_(e) {
	return q({
		kind: "schema",
		type: "string",
		reference: A_,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function j_(e) {
	return q({
		kind: "schema",
		type: "symbol",
		reference: j_,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function M_(e, t) {
	return q({
		kind: "schema",
		type: "tuple",
		reference: M_,
		expects: "Array",
		async: !1,
		items: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function N_(e, t) {
	return q({
		kind: "schema",
		type: "tuple",
		reference: N_,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				}));
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function P_(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: P_,
		expects: "Array",
		async: !1,
		items: e,
		rest: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
				if (!e.issues || !t.abortEarly) for (let r = this.items.length; r < n.length; r++) {
					let i = n[r], a = this.rest["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function F_(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: F_,
		expects: "Array",
		async: !0,
		items: e,
		rest: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let [r, i] = await Promise.all([Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				})), Promise.all(n.slice(this.items.length).map(async (e, n) => [
					n + this.items.length,
					e,
					await this.rest["~run"]({ value: e }, t)
				]))]);
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
				if (!e.issues || !t.abortEarly) for (let [r, a, o] of i) {
					if (o.issues) {
						let i = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function I_(e) {
	return q({
		kind: "schema",
		type: "undefined",
		reference: I_,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function L_(e, t) {
	return q({
		kind: "schema",
		type: "undefinedable",
		reference: L_,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ _g(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function R_(e, t) {
	return q({
		kind: "schema",
		type: "undefinedable",
		reference: R_,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ _g(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function z_(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function B_(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: B_,
		expects: /* @__PURE__ */ jf(e.map((e) => e.expects), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			let n, r, i;
			for (let a of this.options) {
				let o = a["~run"]({ value: e.value }, t);
				if (o.typed) {
					if (o.issues) r ? r.push(o) : r = [o];
					else {
						n = o;
						break;
					}
				} else i ? i.push(o) : i = [o];
			}
			if (n) return n;
			if (r) {
				if (r.length === 1) return r[0];
				K(this, "type", e, t, { issues: /* @__PURE__ */ z_(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ z_(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function V_(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: V_,
		expects: /* @__PURE__ */ jf(e.map((e) => e.expects), "|"),
		async: !0,
		options: e,
		message: t,
		async "~run"(e, t) {
			let n, r, i;
			for (let a of this.options) {
				let o = await a["~run"]({ value: e.value }, t);
				if (o.typed) {
					if (o.issues) r ? r.push(o) : r = [o];
					else {
						n = o;
						break;
					}
				} else i ? i.push(o) : i = [o];
			}
			if (n) return n;
			if (r) {
				if (r.length === 1) return r[0];
				K(this, "type", e, t, { issues: /* @__PURE__ */ z_(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ z_(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function H_() {
	return q({
		kind: "schema",
		type: "unknown",
		reference: H_,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function U_(e, t, n) {
	return q({
		kind: "schema",
		type: "variant",
		reference: U_,
		expects: "Object",
		async: !1,
		key: e,
		options: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				let r, i = 0, a = this.key, o = [], s = (e, c) => {
					for (let l of e.options) {
						if (l.type === "variant") s(l, new Set(c).add(l.key));
						else {
							let e = !0, s = 0;
							for (let t of c) {
								let r = l.entries[t];
								if (t in n ? r["~run"]({
									typed: !1,
									value: n[t]
								}, ag).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
									e = !1, a !== t && (i < s || i === s && t in n && !(a in n)) && (i = s, a = t, o = []), a === t && o.push(l.entries[t].expects);
									break;
								}
								s++;
							}
							if (e) {
								let e = l["~run"]({ value: n }, t);
								(!r || !r.typed && e.typed) && (r = e);
							}
						}
						if (r && !r.issues) break;
					}
				};
				if (s(this, /* @__PURE__ */ new Set([this.key])), r) return r;
				K(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ jf(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function W_(e, t, n) {
	return q({
		kind: "schema",
		type: "variant",
		reference: W_,
		expects: "Object",
		async: !0,
		key: e,
		options: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				let r, i = 0, a = this.key, o = [], s = async (e, c) => {
					for (let l of e.options) {
						if (l.type === "variant") await s(l, new Set(c).add(l.key));
						else {
							let e = !0, s = 0;
							for (let t of c) {
								let r = l.entries[t];
								if (t in n ? (await r["~run"]({
									typed: !1,
									value: n[t]
								}, ag)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
									e = !1, a !== t && (i < s || i === s && t in n && !(a in n)) && (i = s, a = t, o = []), a === t && o.push(l.entries[t].expects);
									break;
								}
								s++;
							}
							if (e) {
								let e = await l["~run"]({ value: n }, t);
								(!r || !r.typed && e.typed) && (r = e);
							}
						}
						if (r && !r.issues) break;
					}
				};
				if (await s(this, /* @__PURE__ */ new Set([this.key])), r) return r;
				K(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ jf(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function G_(e) {
	return q({
		kind: "schema",
		type: "void",
		reference: G_,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function K_(e, t) {
	return /* @__PURE__ */ b_(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function q_(e, t) {
	return q({
		...e,
		"~run"(n, r) {
			return e["~run"](n, {
				...r,
				message: t
			});
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function J_(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return q({
		...e,
		entries: n
	});
}
function Y_(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ ef(n));
	if (r.issues) throw new Lf(r.issues);
	return r.value;
}
async function X_(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ ef(n));
	if (r.issues) throw new Lf(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function Z_(e, t) {
	let n = (n) => Y_(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Q_(e, t) {
	let n = (n) => X_(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function $_(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ v_(e.entries[r]) : e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function e1(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ y_(e.entries[r]) : e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function t1(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function n1(...e) {
	return q({
		...e[0],
		pipe: e,
		"~run"(t, n) {
			for (let r of e) if (r.kind !== "metadata") {
				if (t.issues && (r.kind === "schema" || r.kind === "transformation")) {
					t.typed = !1;
					break;
				}
				t.issues && (n.abortEarly || n.abortPipeEarly) || (t = r["~run"](t, n));
			}
			return t;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function r1(...e) {
	return q({
		...e[0],
		pipe: e,
		async: !0,
		async "~run"(t, n) {
			for (let r of e) if (r.kind !== "metadata") {
				if (t.issues && (r.kind === "schema" || r.kind === "transformation")) {
					t.typed = !1;
					break;
				}
				t.issues && (n.abortEarly || n.abortPipeEarly) || (t = await r["~run"](t, n));
			}
			return t;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function i1(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ o_(e.entries[t], i) : e.entries[t];
	return q({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function a1(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ s_(e.entries[t], i) : e.entries[t];
	return q({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function o1(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ ef(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function s1(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ ef(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function c1(e, t) {
	let n = (n) => /* @__PURE__ */ o1(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function l1(e, t) {
	let n = (n) => /* @__PURE__ */ s1(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function u1(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ Pf(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function d1(e) {
	return e.wrapped;
}
function f1(e = /* @__PURE__ */ Dg()) {
	return /* @__PURE__ */ n1(/* @__PURE__ */ Dg(), /* @__PURE__ */ Jh((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Og(e));
}
f1.number = () => f1(/* @__PURE__ */ p_());
var p1 = (/* @__PURE__ */ Ti((/* @__PURE__ */ W(((e, t) => {
	var n = 1e3, r = n * 60, i = r * 60, a = i * 24, o = a * 7, s = a * 365.25;
	t.exports = function(e, t) {
		t ||= {};
		var n = typeof e;
		if (n === "string" && e.length > 0) return c(e);
		if (n === "number" && isFinite(e)) return t.long ? u(e) : l(e);
		throw Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e));
	};
	function c(e) {
		if (e = String(e), !(e.length > 100)) {
			var t = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);
			if (t) {
				var c = parseFloat(t[1]);
				switch ((t[2] || "ms").toLowerCase()) {
					case "years":
					case "year":
					case "yrs":
					case "yr":
					case "y": return c * s;
					case "weeks":
					case "week":
					case "w": return c * o;
					case "days":
					case "day":
					case "d": return c * a;
					case "hours":
					case "hour":
					case "hrs":
					case "hr":
					case "h": return c * i;
					case "minutes":
					case "minute":
					case "mins":
					case "min":
					case "m": return c * r;
					case "seconds":
					case "second":
					case "secs":
					case "sec":
					case "s": return c * n;
					case "milliseconds":
					case "millisecond":
					case "msecs":
					case "msec":
					case "ms": return c;
					default: return;
				}
			}
		}
	}
	function l(e) {
		var t = Math.abs(e);
		return t >= a ? Math.round(e / a) + "d" : t >= i ? Math.round(e / i) + "h" : t >= r ? Math.round(e / r) + "m" : t >= n ? Math.round(e / n) + "s" : e + "ms";
	}
	function u(e) {
		var t = Math.abs(e);
		return t >= a ? d(e, t, a, "day") : t >= i ? d(e, t, i, "hour") : t >= r ? d(e, t, r, "minute") : t >= n ? d(e, t, n, "second") : e + " ms";
	}
	function d(e, t, n, r) {
		var i = t >= n * 1.5;
		return Math.round(e / n) + " " + r + (i ? "s" : "");
	}
})))(), 1)).default;
function m1() {
	return /* @__PURE__ */ n1(/* @__PURE__ */ A_(), /* @__PURE__ */ Jh((e) => e));
}
m1.milliseconds = () => /* @__PURE__ */ n1(m1(), /* @__PURE__ */ Jh(p1)), m1.futureDate = () => /* @__PURE__ */ n1(m1(), /* @__PURE__ */ Jh(p1), /* @__PURE__ */ Jh((e) => new Date(Date.now() + e)));
var h1 = 6048e5, g1 = 864e5, _1 = Symbol.for("constructDateFrom");
function v1(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && _1 in e ? e[_1](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function y1(e, t) {
	return v1(t || e, e);
}
var b1 = {};
function x1() {
	return b1;
}
function S1(e, t) {
	let n = x1(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = y1(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function C1(e, t) {
	return S1(e, {
		...t,
		weekStartsOn: 1
	});
}
function w1(e, t) {
	let n = y1(e, t?.in), r = n.getFullYear(), i = v1(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = C1(i), o = v1(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = C1(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function T1(e) {
	let t = y1(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function E1(e, ...t) {
	let n = v1.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function D1(e, t) {
	let n = y1(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function O1(e, t, n) {
	let [r, i] = E1(n?.in, e, t), a = D1(r), o = D1(i), s = +a - T1(a), c = +o - T1(o);
	return Math.round((s - c) / g1);
}
function k1(e, t) {
	let n = w1(e, t), r = v1(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), C1(r);
}
function A1(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function j1(e) {
	return !(!A1(e) && typeof e != "number" || isNaN(+y1(e)));
}
function M1(e, t) {
	let n = y1(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var N1 = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, P1 = (e, t, n) => {
	let r, i = N1[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function F1(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var I1 = {
	date: F1({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: F1({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: F1({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, L1 = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, R1 = (e, t, n, r) => L1[e];
function z1(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
var B1 = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: z1({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: z1({
		values: {
			narrow: [
				"1",
				"2",
				"3",
				"4"
			],
			abbreviated: [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			],
			wide: [
				"1st quarter",
				"2nd quarter",
				"3rd quarter",
				"4th quarter"
			]
		},
		defaultWidth: "wide",
		argumentCallback: (e) => e - 1
	}),
	month: z1({
		values: {
			narrow: [
				"J",
				"F",
				"M",
				"A",
				"M",
				"J",
				"J",
				"A",
				"S",
				"O",
				"N",
				"D"
			],
			abbreviated: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			],
			wide: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			]
		},
		defaultWidth: "wide"
	}),
	day: z1({
		values: {
			narrow: [
				"S",
				"M",
				"T",
				"W",
				"T",
				"F",
				"S"
			],
			short: [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			],
			abbreviated: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			wide: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			]
		},
		defaultWidth: "wide"
	}),
	dayPeriod: z1({
		values: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			}
		},
		defaultWidth: "wide",
		formattingValues: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			}
		},
		defaultFormattingWidth: "wide"
	})
};
function V1(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? U1(s, (e) => e.test(o)) : H1(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function H1(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function U1(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function W1(e) {
	return (t, n = {}) => {
		let r = t.match(e.matchPattern);
		if (!r) return null;
		let i = r[0], a = t.match(e.parsePattern);
		if (!a) return null;
		let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
		o = n.valueCallback ? n.valueCallback(o) : o;
		let s = t.slice(i.length);
		return {
			value: o,
			rest: s
		};
	};
}
var G1 = {
	code: "en-US",
	formatDistance: P1,
	formatLong: I1,
	formatRelative: R1,
	localize: B1,
	match: {
		ordinalNumber: W1({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: V1({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: V1({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^q[1234]/i,
				wide: /^[1234](th|st|nd|rd)? quarter/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: V1({
			matchPatterns: {
				narrow: /^[jfmasond]/i,
				abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
				wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^j/i,
					/^f/i,
					/^m/i,
					/^a/i,
					/^m/i,
					/^j/i,
					/^j/i,
					/^a/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				],
				any: [
					/^ja/i,
					/^f/i,
					/^mar/i,
					/^ap/i,
					/^may/i,
					/^jun/i,
					/^jul/i,
					/^au/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: V1({
			matchPatterns: {
				narrow: /^[smtwf]/i,
				short: /^(su|mo|tu|we|th|fr|sa)/i,
				abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
				wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^s/i,
					/^m/i,
					/^t/i,
					/^w/i,
					/^t/i,
					/^f/i,
					/^s/i
				],
				any: [
					/^su/i,
					/^m/i,
					/^tu/i,
					/^w/i,
					/^th/i,
					/^f/i,
					/^sa/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: V1({
			matchPatterns: {
				narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
				any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
			},
			defaultMatchWidth: "any",
			parsePatterns: { any: {
				am: /^a/i,
				pm: /^p/i,
				midnight: /^mi/i,
				noon: /^no/i,
				morning: /morning/i,
				afternoon: /afternoon/i,
				evening: /evening/i,
				night: /night/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
};
function K1(e, t) {
	let n = y1(e, t?.in);
	return O1(n, M1(n)) + 1;
}
function q1(e, t) {
	let n = y1(e, t?.in), r = +C1(n) - k1(n);
	return Math.round(r / h1) + 1;
}
function J1(e, t) {
	let n = y1(e, t?.in), r = n.getFullYear(), i = x1(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = v1(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = S1(o, t), c = v1(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = S1(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function Y1(e, t) {
	let n = x1(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = J1(e, t), a = v1(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), S1(a, t);
}
function X1(e, t) {
	let n = y1(e, t?.in), r = +S1(n, t) - Y1(n, t);
	return Math.round(r / h1) + 1;
}
function Z1(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var Q1 = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return Z1(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : Z1(n + 1, 2);
	},
	d(e, t) {
		return Z1(e.getDate(), t.length);
	},
	a(e, t) {
		let n = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.toUpperCase();
			case "aaa": return n;
			case "aaaaa": return n[0];
			default: return n === "am" ? "a.m." : "p.m.";
		}
	},
	h(e, t) {
		return Z1(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return Z1(e.getHours(), t.length);
	},
	m(e, t) {
		return Z1(e.getMinutes(), t.length);
	},
	s(e, t) {
		return Z1(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return Z1(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, $1 = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, e0 = {
	G: function(e, t, n) {
		let r = +(e.getFullYear() > 0);
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(r, { width: "abbreviated" });
			case "GGGGG": return n.era(r, { width: "narrow" });
			default: return n.era(r, { width: "wide" });
		}
	},
	y: function(e, t, n) {
		if (t === "yo") {
			let t = e.getFullYear(), r = t > 0 ? t : 1 - t;
			return n.ordinalNumber(r, { unit: "year" });
		}
		return Q1.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = J1(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? Z1(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : Z1(a, t.length);
	},
	R: function(e, t) {
		return Z1(w1(e), t.length);
	},
	u: function(e, t) {
		return Z1(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return Z1(r, 2);
			case "Qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "QQQ": return n.quarter(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "q": return String(r);
			case "qq": return Z1(r, 2);
			case "qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "qqq": return n.quarter(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	M: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "M":
			case "MM": return Q1.M(e, t);
			case "Mo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "MMM": return n.month(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "MMMMM": return n.month(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	L: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "L": return String(r + 1);
			case "LL": return Z1(r + 1, 2);
			case "Lo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "LLL": return n.month(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "LLLLL": return n.month(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	w: function(e, t, n, r) {
		let i = X1(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : Z1(i, t.length);
	},
	I: function(e, t, n) {
		let r = q1(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : Z1(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : Q1.d(e, t);
	},
	D: function(e, t, n) {
		let r = K1(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : Z1(r, t.length);
	},
	E: function(e, t, n) {
		let r = e.getDay();
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "EEEEE": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	e: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "e": return String(a);
			case "ee": return Z1(a, 2);
			case "eo": return n.ordinalNumber(a, { unit: "day" });
			case "eee": return n.day(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "eeeee": return n.day(i, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(i, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	c: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "c": return String(a);
			case "cc": return Z1(a, t.length);
			case "co": return n.ordinalNumber(a, { unit: "day" });
			case "ccc": return n.day(i, {
				width: "abbreviated",
				context: "standalone"
			});
			case "ccccc": return n.day(i, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(i, {
				width: "short",
				context: "standalone"
			});
			default: return n.day(i, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	i: function(e, t, n) {
		let r = e.getDay(), i = r === 0 ? 7 : r;
		switch (t) {
			case "i": return String(i);
			case "ii": return Z1(i, t.length);
			case "io": return n.ordinalNumber(i, { unit: "day" });
			case "iii": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "iiiii": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "iiiiii": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	a: function(e, t, n) {
		let r = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "aaa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "aaaaa": return n.dayPeriod(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	b: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r === 12 ? $1.noon : r === 0 ? $1.midnight : r / 12 >= 1 ? "pm" : "am", t) {
			case "b":
			case "bb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "bbb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "bbbbb": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	B: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r >= 17 ? $1.evening : r >= 12 ? $1.afternoon : r >= 4 ? $1.morning : $1.night, t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	h: function(e, t, n) {
		if (t === "ho") {
			let t = e.getHours() % 12;
			return t === 0 && (t = 12), n.ordinalNumber(t, { unit: "hour" });
		}
		return Q1.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : Q1.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : Z1(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : Z1(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : Q1.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : Q1.s(e, t);
	},
	S: function(e, t) {
		return Q1.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return n0(r);
			case "XXXX":
			case "XX": return r0(r);
			default: return r0(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return n0(r);
			case "xxxx":
			case "xx": return r0(r);
			default: return r0(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + t0(r, ":");
			default: return "GMT" + r0(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + t0(r, ":");
			default: return "GMT" + r0(r, ":");
		}
	},
	t: function(e, t, n) {
		return Z1(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return Z1(+e, t.length);
	}
};
function t0(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + Z1(a, 2);
}
function n0(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + Z1(Math.abs(e) / 60, 2) : r0(e, t);
}
function r0(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Z1(Math.trunc(r / 60), 2), a = Z1(r % 60, 2);
	return n + i + t + a;
}
var i0 = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, a0 = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, o0 = {
	p: a0,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return i0(e, t);
		let a;
		switch (r) {
			case "P":
				a = t.dateTime({ width: "short" });
				break;
			case "PP":
				a = t.dateTime({ width: "medium" });
				break;
			case "PPP":
				a = t.dateTime({ width: "long" });
				break;
			default: a = t.dateTime({ width: "full" });
		}
		return a.replace("{{date}}", i0(r, t)).replace("{{time}}", a0(i, t));
	}
}, s0 = /^D+$/, c0 = /^Y+$/, l0 = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function u0(e) {
	return s0.test(e);
}
function d0(e) {
	return c0.test(e);
}
function f0(e, t, n) {
	let r = p0(e, t, n);
	if (console.warn(r), l0.includes(e)) throw RangeError(r);
}
function p0(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var m0 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, h0 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, g0 = /^'([^]*?)'?$/, _0 = /''/g, v0 = /[a-zA-Z]/;
function y0(e, t, n) {
	let r = x1(), i = n?.locale ?? r.locale ?? G1, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = y1(e, n?.in);
	if (!j1(s)) throw RangeError("Invalid time value");
	let c = t.match(h0).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, o0[t])(e, i.formatLong) : e;
	}).join("").match(m0).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: b0(e)
		};
		if (e0[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(v0)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
		return {
			isToken: !1,
			value: e
		};
	});
	i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
	let l = {
		firstWeekContainsDate: a,
		weekStartsOn: o,
		locale: i
	};
	return c.map((r) => {
		if (!r.isToken) return r.value;
		let a = r.value;
		return (!n?.useAdditionalWeekYearTokens && d0(a) || !n?.useAdditionalDayOfYearTokens && u0(a)) && f0(a, t, String(e)), (0, e0[a[0]])(s, a, i.localize, l);
	}).join("");
}
function b0(e) {
	let t = e.match(g0);
	return t ? t[1].replace(_0, "'") : e;
}
var x0 = () => /* @__PURE__ */ n1(/* @__PURE__ */ B_([/* @__PURE__ */ A_(), /* @__PURE__ */ p_()]), /* @__PURE__ */ Jh(Number), /* @__PURE__ */ om()), S0 = () => /* @__PURE__ */ n1(/* @__PURE__ */ B_([/* @__PURE__ */ A_(), /* @__PURE__ */ Mg()]), /* @__PURE__ */ Jh((e) => e === !0 || e === "true")), C0 = () => /* @__PURE__ */ n1(/* @__PURE__ */ B_([/* @__PURE__ */ A_(), /* @__PURE__ */ Fg()]), /* @__PURE__ */ Jh((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ Jh((e) => e && y0(e, "yyyy-MM-dd"))), w0 = () => /* @__PURE__ */ n1(/* @__PURE__ */ B_([/* @__PURE__ */ A_(), /* @__PURE__ */ Fg()]), /* @__PURE__ */ Jh((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), y0(e, "yyyy-MM-dd HH:mm"))))), T0 = (e = /* @__PURE__ */ Dg()) => /* @__PURE__ */ n1(/* @__PURE__ */ B_([/* @__PURE__ */ A_(), /* @__PURE__ */ Og(/* @__PURE__ */ A_())]), /* @__PURE__ */ Jh((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Og(e)), E0 = () => /* @__PURE__ */ n1(/* @__PURE__ */ B_([
	/* @__PURE__ */ A_(),
	/* @__PURE__ */ p_(),
	/* @__PURE__ */ Og(/* @__PURE__ */ A_()),
	/* @__PURE__ */ Og(/* @__PURE__ */ p_())
]), /* @__PURE__ */ Jh((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ Jh((e) => e.map(Number))), D0 = () => /* @__PURE__ */ n1(/* @__PURE__ */ B_([/* @__PURE__ */ A_(), /* @__PURE__ */ S_(/* @__PURE__ */ A_(), /* @__PURE__ */ Dg())]), /* @__PURE__ */ Jh((e) => typeof e == "string" ? Yd(e) : e), /* @__PURE__ */ Jh((e) => {
	let t = {};
	for (let n in e) ms(t, n, _s(e, n));
	return t;
}));
function O0() {
	return D0();
}
O0.number = x0, O0.boolean = S0, O0.date = C0, O0.datetime = w0, O0.array = T0, O0.arrayNumber = E0, O0.object = D0;
var k0 = () => /* @__PURE__ */ n1(/* @__PURE__ */ A_(), /* @__PURE__ */ Jh((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), ms(r, e, n);
	}
	return r;
})), A0 = (e = {}) => /* @__PURE__ */ m_({
	page: /* @__PURE__ */ v_(O0.number(), 1),
	limit: /* @__PURE__ */ v_(O0.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ d_(e.orderFields ? O0.array(/* @__PURE__ */ b_(e.orderFields)) : O0.array(/* @__PURE__ */ A_()), []),
	orderDirection: /* @__PURE__ */ d_(O0.array(/* @__PURE__ */ B_([/* @__PURE__ */ qg("asc"), /* @__PURE__ */ qg("desc")])), [])
});
function j0(e = {}) {
	return A0(e);
}
j0.base = A0;
var M0 = /* @__PURE__ */ Ci({
	array: () => f1,
	arrayNumber: () => E0,
	base: () => A0,
	boolean: () => S0,
	date: () => C0,
	datetime: () => w0,
	keyValue: () => k0,
	ms: () => m1,
	number: () => x0,
	object: () => D0,
	pagination: () => j0,
	url: () => O0
}), N0 = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...Xd,
		extras: M0
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ o1(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ mg(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Ei(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ s1(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ mg(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ o1(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
function P0(...e) {
	return e.reduce((e, t) => t(e), class {});
}
var F0 = Symbol("NOT_RESOLVED");
function I0(e, t) {
	return {
		tagName: e,
		nodeKind: "scalar",
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function L0(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "sequence",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addItem: t.addItem,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
function R0(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "mapping",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addPair: t.addPair,
		has: t.has,
		keys: t.keys,
		get: t.get,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
var z0 = I0("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), B0 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], V0 = I0("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => B0.indexOf(e) === -1 ? F0 : null,
	identify: (e) => e === null,
	represent: () => "null"
}), H0 = I0("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : F0,
	identify: (e) => e === null,
	represent: () => "null"
}), U0 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], W0 = I0("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => U0.indexOf(e) === -1 ? F0 : null,
	identify: (e) => e === null,
	represent: () => "null"
}), G0 = [
	"true",
	"True",
	"TRUE"
], K0 = [
	"false",
	"False",
	"FALSE"
], q0 = I0("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => G0.indexOf(e) !== -1 || K0.indexOf(e) === -1 && F0,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), J0 = ["true"], Y0 = ["false"], X0 = I0("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => J0.indexOf(e) !== -1 || Y0.indexOf(e) === -1 && F0,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), Z0 = [
	"true",
	"True",
	"TRUE",
	"y",
	"Y",
	"yes",
	"Yes",
	"YES",
	"on",
	"On",
	"ON"
], Q0 = [
	"false",
	"False",
	"FALSE",
	"n",
	"N",
	"no",
	"No",
	"NO",
	"off",
	"Off",
	"OFF"
], $0 = I0("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"y",
		"Y",
		"n",
		"N",
		"t",
		"T",
		"f",
		"F",
		"o",
		"O"
	],
	resolve: (e) => Z0.indexOf(e) !== -1 || Q0.indexOf(e) === -1 && F0,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), ev = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), tv = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function nv(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function rv(e, t) {
	if (t) {
		if (!tv.test(e)) return F0;
	} else if (!ev.test(e)) return F0;
	let n = nv(e);
	return Number.isFinite(n) ? n : F0;
}
var iv = I0("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: rv,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), av = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), ov = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function sv(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function cv(e, t) {
	if (t) {
		if (!ov.test(e)) return F0;
	} else if (!av.test(e)) return F0;
	let n = sv(e);
	return Number.isFinite(n) ? n : F0;
}
var lv = I0("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: cv,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), uv = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function dv(e) {
	let t = e.replace(/_/g, ""), n = 1;
	if ((t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b")) return n * parseInt(t.slice(2), 2);
	if (t.startsWith("0x")) return n * parseInt(t.slice(2), 16);
	if (t.includes(":")) {
		let e = 0;
		for (let n of t.split(":")) e = e * 60 + Number(n);
		return n * e;
	}
	return t !== "0" && t[0] === "0" ? n * parseInt(t, 8) : n * parseInt(t, 10);
}
function fv(e) {
	if (!uv.test(e)) return F0;
	let t = dv(e);
	return Number.isFinite(t) ? t : F0;
}
var pv = I0("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: fv,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), mv = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), hv = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function gv(e) {
	if (!mv.test(e)) return F0;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || hv.test(e) ? r : F0;
}
function _v(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var vv = I0("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: gv,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: _v
}), yv = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), bv = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function xv(e, t) {
	if (t) {
		if (!bv.test(e)) return F0;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : F0;
	}
	if (!yv.test(e)) return F0;
	let n = Number(e);
	return Number.isFinite(n) ? n : F0;
}
function Sv(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Cv = I0("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: xv,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Sv
}), wv = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Tv = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Ev(e) {
	if (!wv.test(e)) return F0;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || Tv.test(e) ? r : F0;
}
function Dv(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Ov = I0("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Ev,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Dv
}), kv = I0("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : F0,
	identify: () => !1
}), Av = /^[A-Za-z0-9+/]*={0,2}$/;
function jv(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !Av.test(t)) return F0;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function Mv(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var Nv = I0("tag:yaml.org,2002:binary", {
	resolve: jv,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: Mv
}), Pv = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), Fv = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function Iv(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function Lv(e) {
	let t = Pv.exec(e);
	if (t === null && (t = Fv.exec(e)), t === null) return F0;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = Iv(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? F0 : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return F0;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = Iv(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return F0;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return F0;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var Rv = I0("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: Lv,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), zv = L0("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function Bv(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var Vv = L0("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (Bv(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), Hv = L0("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), Uv = R0("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: Bv,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		if (typeof t == "object" && t) return "object-based map does not support complex keys";
		let r = String(t);
		return r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "";
	},
	has: (e, t) => typeof t == "object" && t ? !1 : Object.prototype.hasOwnProperty.call(e, String(t)),
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
}), Wv = R0("tag:yaml.org,2002:set", {
	create: () => /* @__PURE__ */ new Set(),
	identify: (e) => e instanceof Set,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) t.set(n, null);
		return t;
	},
	addPair: (e, t, n) => n === null ? (e.add(t), "") : "cannot resolve a set item",
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: () => null
});
function Gv() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function Kv() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function qv(e) {
	let t = [];
	for (let n of e) {
		let e = t.length;
		for (let r = 0; r < t.length; r++) {
			let i = t[r];
			if (i.nodeKind === n.nodeKind && i.tagName === n.tagName && i.matchByTagPrefix === n.matchByTagPrefix) {
				e = r;
				break;
			}
		}
		t[e] = n;
	}
	return t;
}
var Jv = class e {
	tags;
	implicitScalarTags;
	implicitScalarByFirstChar;
	implicitScalarAnyFirstChar;
	defaultScalarTag;
	defaultSequenceTag;
	defaultMappingTag;
	exact;
	prefix;
	constructor(e) {
		let t = qv(e), n = [], r = Gv(), i = Kv();
		for (let e of t) {
			if (e.nodeKind === "scalar" && e.implicit) {
				if (e.matchByTagPrefix) throw Error("Implicit scalar tags cannot match by tag prefix");
				n.push(e);
			}
			switch (e.nodeKind) {
				case "scalar":
					e.matchByTagPrefix ? i.scalar.push(e) : r.scalar[e.tagName] = e;
					break;
				case "sequence":
					e.matchByTagPrefix ? i.sequence.push(e) : r.sequence[e.tagName] = e;
					break;
				case "mapping": e.matchByTagPrefix ? i.mapping.push(e) : r.mapping[e.tagName] = e;
			}
		}
		let a = n.filter((e) => e.implicitFirstChars === null), o = /* @__PURE__ */ new Set();
		for (let e of n) if (e.implicitFirstChars !== null) for (let t of e.implicitFirstChars) o.add(t);
		let s = /* @__PURE__ */ new Map();
		for (let e of o) s.set(e, n.filter((t) => t.implicitFirstChars === null || t.implicitFirstChars.indexOf(e) !== -1));
		let c = r.scalar["tag:yaml.org,2002:str"];
		if (!c) throw Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
		this.tags = t, this.implicitScalarTags = n, this.implicitScalarByFirstChar = s, this.implicitScalarAnyFirstChar = a, this.defaultScalarTag = c, this.defaultSequenceTag = r.sequence["tag:yaml.org,2002:seq"], this.defaultMappingTag = r.mapping["tag:yaml.org,2002:map"], this.exact = r, this.prefix = i;
	}
	lookupScalarTag(e) {
		let t = this.exact.scalar[e];
		if (t) return t;
		for (let t of this.prefix.scalar) if (e.startsWith(t.tagName)) return t;
	}
	lookupSequenceTag(e) {
		let t = this.exact.sequence[e];
		if (t) return t;
		for (let t of this.prefix.sequence) if (e.startsWith(t.tagName)) return t;
	}
	lookupMappingTag(e) {
		let t = this.exact.mapping[e];
		if (t) return t;
		for (let t of this.prefix.mapping) if (e.startsWith(t.tagName)) return t;
	}
	resolveImplicitScalarTag(e) {
		let t = this.implicitScalarByFirstChar.get(e.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let n of t) {
			let t = n.resolve(e, !1, n.tagName);
			if (t !== F0) return {
				value: t,
				tag: n
			};
		}
		let n = this.defaultScalarTag;
		return {
			value: n.resolve(e, !1, n.tagName),
			tag: n
		};
	}
	withTags(...t) {
		let n = [];
		for (let e of t) n = n.concat(e);
		return new e([...this.tags, ...n]);
	}
}, Yv = new Jv([
	z0,
	zv,
	Uv
]);
new Jv([
	...Yv.tags,
	H0,
	X0,
	lv,
	Cv
]);
var Xv = new Jv([
	...Yv.tags,
	V0,
	q0,
	iv,
	vv
]);
new Jv([
	...Yv.tags,
	W0,
	$0,
	pv,
	Ov,
	Rv,
	kv,
	Nv,
	Vv,
	Hv,
	Wv
]).withTags({
	...pv,
	resolve: (e, t, n) => {
		let r = pv.resolve(e, t, n);
		return r === F0 ? iv.resolve(e, t, n) : r;
	}
}, {
	...Ov,
	resolve: (e, t, n) => {
		let r = Ov.resolve(e, t, n);
		return r === F0 ? vv.resolve(e, t, n) : r;
	}
}), R0("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || Bv(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function Zv(e) {
	if (Array.isArray(e)) {
		let t = Array.prototype.slice.call(e);
		for (let e = 0; e < t.length; e++) {
			if (Array.isArray(t[e])) return null;
			typeof t[e] == "object" && Object.prototype.toString.call(t[e]) === "[object Object]" && (t[e] = "[object Object]");
		}
		return String(t);
	}
	return typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" ? "[object Object]" : String(e);
}
R0("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: Bv,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = Zv(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = Zv(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var Qv = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, $v = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, ey = {
	BLOCK: 1,
	FLOW: 2
}, ty = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function ny(e) {
	switch (e) {
		case 48: return "\0";
		case 97: return "\x07";
		case 98: return "\b";
		case 116:
		case 9: return "	";
		case 110: return "\n";
		case 118: return "\v";
		case 102: return "\f";
		case 114: return "\r";
		case 101: return "\x1B";
		case 32: return " ";
		case 34: return "\"";
		case 47: return "/";
		case 92: return "\\";
		case 78: return "";
		case 95: return "\xA0";
		case 76: return "\u2028";
		case 80: return "\u2029";
		default: return "";
	}
}
var ry = Array(256), iy = Array(256);
for (let e = 0; e < 256; e++) ry[e] = +!!ny(e), iy[e] = ny(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var ay = {
	filename: "",
	schema: Xv,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, oy = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, sy = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${oy})*$`), RegExp(`^(?:${sy})+$`), RegExp(`^(?:!(?:${oy})*|${sy}(?:${oy})*)$`), { ...ay };
function cy(e, t) {
	return !!(e & 1 << t);
}
var ly = {
	applyQuoteFlowKeysOption: dy,
	doubleQuoteForInvisibles: fy,
	doubleQuoteWhitespaceOnly: py,
	applyForceQuotesOption: my,
	tryLongOrMultilineAsBlock: hy,
	quoteInvalidPlain: gy,
	fallbackToDoubleQuoted: _y
};
function uy(e) {
	return e.presenterOptions.quoteStyle === "single" && cy(e.allowedStylesMask, $v.SINGLE_QUOTED) ? $v.SINGLE_QUOTED : $v.DOUBLE_QUOTED;
}
function dy(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === $v.PLAIN && (e.style = $v.DOUBLE_QUOTED);
}
function fy(e) {
	e.style === $v.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = $v.DOUBLE_QUOTED);
}
function py(e) {
	e.style === $v.PLAIN && /^\s+$/.test(e.node.value) && (e.style = $v.DOUBLE_QUOTED);
}
function my(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== $v.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? $v.DOUBLE_QUOTED : uy(e)));
}
function hy(e) {
	if (e.style !== $v.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!cy(e.allowedStylesMask, $v.LITERAL_BLOCK)) {
		n && (e.style = $v.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = $v.LITERAL_BLOCK);
		return;
	}
	let i = Math.max(Math.min(r, 40), r - e.shiftOfContent), a = 0, o = !1;
	for (; a <= t.length;) {
		let e = t.length, n = t.indexOf("\n", a);
		n !== -1 && (e = n);
		let r = t.slice(a, e);
		if (r.length > i && r[0] !== " " && / [^ \t]/.test(r) && (o = !0), n === -1) break;
		a = n + 1;
	}
	o ? e.style = $v.FOLDED_BLOCK : n && (e.style = $v.LITERAL_BLOCK);
}
function gy(e) {
	e.style === $v.PLAIN && !cy(e.allowedStylesMask, $v.PLAIN) && (e.style = uy(e));
}
function _y(e) {
	cy(e.allowedStylesMask, e.style) || (e.style = $v.DOUBLE_QUOTED);
}
var vy = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", yy = "[\\n\\r]", by = "\\uFEFF", xy = "[ \\t]", Sy = `(?:(?!(?:${yy}|${by}))${vy})`, Cy = `(?:(?!${xy})${Sy})`, wy = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", Ty = "[-?:,\\[\\]{}#&*!|>'\"%@`]", Ey = "[,\\[\\]{}]", Dy = Cy, Oy = `(?:(?!${Ey})${Cy})`, ky = `(?:(?:(?!${Ty})${Cy})|[?:-](?=${Dy}))`, Ay = `(?:(?:(?!${Ty})${Cy})|[?:-](?=${Oy}))`, jy = `(?:(?:(?![:#])${Dy})|:(?=${Dy}))#*`, My = `(?:(?:(?![:#])${Oy})|:(?=${Oy}))#*`, Ny = `(?:${xy}*${jy})*`, Py = `(?:${xy}*${My})*`, Fy = `${ky}#*${Ny}`, Iy = `${Ay}#*${Py}`, Ly = Fy, Ry = Iy, zy = `\\n+${jy}${Ny}`, By = `\\n+${My}${Py}`, Vy = `${Fy}(?:${zy})*`, Hy = `${Iy}(?:${By})*`;
RegExp(`^(?:${Vy})$`, "u"), RegExp(`^(?:${Hy})$`, "u"), RegExp(`^(?:${Ly})$`, "u"), RegExp(`^(?:${Ry})$`, "u"), RegExp(`^(?:${wy})*$`, "u"), RegExp(`^(?:${wy}|\\n)*$`, "u"), RegExp(`^(?:${Sy}|\\n)*$`, "u"), Object.keys(ly).map((e) => Reflect.get(ly, e)), Qv.DOCUMENT, Qv.SEQUENCE, Qv.MAPPING, Qv.SCALAR, Qv.ALIAS, Qv.POP, $v.PLAIN, $v.SINGLE_QUOTED, $v.DOUBLE_QUOTED, $v.LITERAL_BLOCK, $v.FOLDED_BLOCK, ey.BLOCK, ey.FLOW, ty.CLIP, ty.STRIP, ty.KEEP;
var Uy = new N0();
Uy.v;
var Wy = Uy.v, Gy = Wy.object({
	branch: Wy.string(),
	main: Wy.optional(Wy.boolean())
});
Wy.pipe(Wy.union([Wy.string(), Gy]), Wy.transform((e) => typeof e == "string" ? { branch: e } : e));
var Ky = class extends Ei {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
};
function qy(e) {
	return class extends e {
		static from(t) {
			let n = typeof this == "function" ? this : e, r = new n(), i = { ...t };
			return typeof n?.parse == "function" && (i = n.parse(t)), typeof this?.parse == "function" && (i = this.parse(t)), Object.assign(r, i), r;
		}
		merge(e) {
			return Object.assign(this, e), this;
		}
	};
}
P0(qy);
var Jy = Oi.proxy(ku), Yy = /* @__PURE__ */ new Set();
function Xy(e, t = {}) {
	let n = t.key || e, r = jl(n, { default: () => ({
		items: [],
		page: 1,
		total: 0,
		total_pages: 1
	}) }), i = I(!1), a = me(t.page || 1), o = me(t.query || {}), c = me(t.limit || 10), l = me(t.orderBy || null), u = me(t.orderDirection || null), d = s(() => r.value.total), f = s(() => r.value.total_pages), p = s(() => {
		let e = Array.isArray(r.value.items) ? r.value.items : [];
		return t.refine && (e = t.refine(e)), t.serialize ? e.map((e) => t.serialize(e)) : e;
	});
	async function m() {
		if (i.value) return;
		i.value = !0;
		let t = JSON.parse(JSON.stringify({
			...o.value,
			page: a.value,
			limit: c.value,
			orderBy: l.value ? l.value : void 0,
			orderDirection: u.value ? u.value : void 0
		})), [n, s] = await Ou.try(e, {
			method: "GET",
			query: t
		});
		n ? (i.value = !1, console.error(n)) : (r.value = s, await new Promise((e) => setTimeout(e, 800)), i.value = !1);
	}
	async function h() {
		a.value === 1 ? await m() : a.value = 1;
	}
	function g(e, t) {
		JSON.stringify(e) !== JSON.stringify(t) && h();
	}
	H([a, c], m), H([l, u], h, { deep: !0 }), sa(() => JSON.parse(JSON.stringify(o.value)), g, { debounce: t.debounce || 1e3 });
	async function _() {
		!Yy.has(n) && p.value.length ? Yy.add(n) : (Yy.add(n), await m());
	}
	return t.immediate !== !1 && (M(_), re(_)), {
		page: a,
		limit: c,
		orderBy: l,
		orderDirection: u,
		total: d,
		totalPages: f,
		items: p,
		loading: i,
		load: m,
		reset: h,
		query: o,
		hydrate: _
	};
}
var Zy = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function Qy(e) {
	return Number(e) >= 0;
}
function $y(e) {
	return typeof e == "object" && !!e;
}
function e2(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function t2(e) {
	if (!$y(e) || e2(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function n2(e, t) {
	return Object.keys(t).forEach((n) => {
		t2(t[n]) && t2(e[n]) ? (e[n] || (e[n] = {}), n2(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function r2(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) Qy(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function i2(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ s1(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return a2(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ o1(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ _g(/* @__PURE__ */ v_(e));
			return Zy(i) && Zy(n) ? n2(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !s2(e),
					exists: !0
				};
				let n = o2(t, e);
				return n ? {
					required: !s2(n),
					exists: !0
				} : {
					required: !1,
					exists: !1
				};
			} catch {
				return process.env.NODE_ENV !== "production" && console.warn(`Failed to describe path ${t} on the schema, returning a default description.`), {
					required: !1,
					exists: !1
				};
			}
		}
	};
}
function a2(e, t) {
	e.forEach((e) => {
		let n = r2(/* @__PURE__ */ Pf(e) || "");
		e.issues && (a2(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function o2(e, t) {
	if (u2(t) || d2(t)) return t.options.map((t) => o2(e, t)).find(Boolean) ?? null;
	if (!l2(t)) return null;
	if (_t(e)) return t.entries[gt(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		u2(r) && (r = r.options.find((e) => l2(e) && e.entries[t]) ?? r), d2(r) && (r = r.options.find((e) => l2(e) && e.entries[t]) ?? r), l2(r) ? r = r.entries[t] || null : Qy(t) && c2(r) && (r = r.item);
	}
	return null;
}
function s2(e) {
	return e.type === "optional";
}
function c2(e) {
	return Zy(e) && "item" in e;
}
function l2(e) {
	return Zy(e) && "entries" in e;
}
function u2(e) {
	return e.type === "intersect";
}
function d2(e) {
	return e.type === "variant";
}
var f2 = class {
	static __container_entry_key = "LayoutService";
	components = /* @__PURE__ */ new Map();
	options = {};
	currendId = null;
	add(e) {
		this.components.set(e.id, e.component), this.options = e.options || {};
	}
	has(e) {
		return this.components.has(e);
	}
	get(e) {
		let t = this.components.get(e);
		if (!t) throw new Ei(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, Ai.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, Ai.emit("layout:set-options", e);
	}
};
Oi.proxy(f2), I(/* @__PURE__ */ new Map()), Oi.proxy("route");
var p2 = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = Tt({
			history: t ? wt() : Et(),
			routes: [],
			scrollBehavior(e, t, n) {
				return n || { top: 0 };
			}
		});
		this.vueRouter = n;
	}
	addSource(e) {
		let t = e.strip || [], n = e.exclude || [], r = e.files, i = [], a = (e, t) => typeof t == "string" ? e.includes(t) : t.test(e);
		for (let [o, s] of Object.entries(r)) {
			if (n.some((e) => a(o, e))) continue;
			let r = o.replace(/\.vue$/, "").split("/").filter((e) => e && !e.startsWith(".")).map((e) => {
				let t = e;
				return t.startsWith("[") && t.endsWith("]") && (t = ":" + t.slice(1, -1)), t;
			});
			e.strip?.length && (r = r.filter((e) => !t.some((t) => a(e, t))));
			let c = r.join("/").replace(/index$/, "");
			e.prefix && (c = e.prefix + "/" + c), c.startsWith("/") || (c = "/" + c), c.endsWith("/") && (c = c.slice(0, -1));
			let l = {
				path: c,
				component: s,
				beforeEnter: []
			}, u = [], d = e.guard || e.guards;
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && ms(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && ms(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
		}
		e.refine && (i = e.refine(i)), i.forEach((e) => this.vueRouter.addRoute(e));
	}
	push(e) {
		return this.vueRouter.push(e);
	}
	isReady() {
		return this.vueRouter.isReady();
	}
	beforeEach = (e) => this.vueRouter.beforeEach(e);
	addRoute = (e, t) => t ? this.vueRouter.addRoute(t, e) : this.vueRouter.addRoute(e);
};
Oi.proxy(p2), typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function m2(e) {
	return typeof e == "string" ? `'${e}'` : new h2().serialize(e);
}
var h2 = /*@__PURE__*/ function() {
	class e {
		#e = /* @__PURE__ */ new Map();
		compare(e, t) {
			let n = typeof e, r = typeof t;
			return n === "string" && r === "string" ? e.localeCompare(t) : n === "number" && r === "number" ? e - t : String.prototype.localeCompare.call(this.serialize(e, !0), this.serialize(t, !0));
		}
		serialize(e, t) {
			if (e === null) return "null";
			switch (typeof e) {
				case "string": return t ? e : `'${e}'`;
				case "bigint": return `${e}n`;
				case "object": return this.$object(e);
				case "function": return this.$function(e);
			}
			return String(e);
		}
		serializeObject(e) {
			let t = Object.prototype.toString.call(e);
			if (t !== "[object Object]") return this.serializeBuiltInType(t.length < 10 ? `unknown:${t}` : t.slice(8, -1), e);
			let n = e.constructor, r = n === Object || n === void 0 ? "" : n.name;
			if (r !== "" && globalThis[r] === n) return this.serializeBuiltInType(r, e);
			if (typeof e.toJSON == "function") {
				let t = e.toJSON();
				return r + (typeof t == "object" && t ? this.$object(t) : `(${this.serialize(t)})`);
			}
			return this.serializeObjectEntries(r, Object.entries(e));
		}
		serializeBuiltInType(e, t) {
			let n = this["$" + e];
			if (n) return n.call(this, t);
			if (typeof t?.entries == "function") return this.serializeObjectEntries(e, t.entries());
			throw Error(`Cannot serialize ${e}`);
		}
		serializeObjectEntries(e, t) {
			let n = Array.from(t).sort((e, t) => this.compare(e[0], t[0])), r = `${e}{`;
			for (let e = 0; e < n.length; e++) {
				let [t, i] = n[e];
				r += `${this.serialize(t, !0)}:${this.serialize(i)}`, e < n.length - 1 && (r += ",");
			}
			return r + "}";
		}
		$object(e) {
			let t = this.#e.get(e);
			return t === void 0 && (this.#e.set(e, `#${this.#e.size}`), t = this.serializeObject(e), this.#e.set(e, t)), t;
		}
		$function(e) {
			let t = Function.prototype.toString.call(e);
			return t.slice(-15) === "[native code] }" ? `${e.name || ""}()[native]` : `${e.name}(${e.length})${t.replace(/\s*\n\s*/g, "")}`;
		}
		$Array(e) {
			let t = "[";
			for (let n = 0; n < e.length; n++) t += this.serialize(e[n]), n < e.length - 1 && (t += ",");
			return t + "]";
		}
		$Date(e) {
			try {
				return `Date(${e.toISOString()})`;
			} catch {
				return "Date(null)";
			}
		}
		$ArrayBuffer(e) {
			return `ArrayBuffer[${new Uint8Array(e).join(",")}]`;
		}
		$Set(e) {
			return `Set${this.$Array(Array.from(e).sort((e, t) => this.compare(e, t)))}`;
		}
		$Map(e) {
			return this.serializeObjectEntries("Map", e.entries());
		}
	}
	for (let t of [
		"Error",
		"RegExp",
		"URL"
	]) e.prototype["$" + t] = function(e) {
		return `${t}(${e})`;
	};
	for (let t of [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	]) e.prototype["$" + t] = function(e) {
		return `${t}[${e.join(",")}]`;
	};
	for (let t of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + t] = function(e) {
		return `${t}[${e.join("n,")}${e.length > 0 ? "n" : ""}]`;
	};
	return e;
}();
function g2(e, t) {
	return e === t || m2(e) === m2(t);
}
function _2(e, t, n) {
	let r = e.findIndex((e) => g2(e, t)), i = e.findIndex((e) => g2(e, n));
	if (r === -1 || i === -1) return [];
	let [a, o] = [r, i].sort((e, t) => e - t);
	return e.slice(a, o + 1);
}
function v2(e, t = -1e400, n = 1e400) {
	return Math.min(n, Math.max(t, e));
}
function J(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = C(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (F(r, e), e)];
}
function y2() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
function b2(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
function x2(e) {
	return e == null;
}
function S2(e, t) {
	return x2(e) ? !1 : Array.isArray(e) ? e.some((e) => g2(e, t)) : g2(e, t);
}
function C2(e) {
	return e ? e.flatMap((e) => e.type === r ? C2(e.children) : [e]) : [];
}
var w2 = ["INPUT", "TEXTAREA"];
function T2(e, t, n, r = {}) {
	if (!t || r.enableIgnoredElement && w2.includes(t.nodeName)) return null;
	let { arrowKeyOptions: i = "both", attributeName: a = "[data-reka-collection-item]", itemsArray: o = [], loop: s = !0, dir: c = "ltr", preventScroll: l = !0, focus: u = !1 } = r, [d, f, p, m, h, g] = [
		e.key === "ArrowRight",
		e.key === "ArrowLeft",
		e.key === "ArrowUp",
		e.key === "ArrowDown",
		e.key === "Home",
		e.key === "End"
	], _ = p || m, v = d || f;
	if (!h && !g && (!_ && !v || i === "vertical" && v || i === "horizontal" && _)) return null;
	let y = n ? Array.from(n.querySelectorAll(a)) : o;
	if (!y.length) return null;
	l && e.preventDefault();
	let b = null;
	return v || _ ? b = E2(y, t, {
		goForward: _ ? m : c === "ltr" ? d : f,
		loop: s
	}) : h ? b = y.at(0) || null : g && (b = y.at(-1) || null), u && b?.focus(), b;
}
function E2(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
	if (--r === 0) return null;
	let i = e.indexOf(t), a;
	if (a = i === -1 ? n.goForward ? 0 : e.length - 1 : n.goForward ? i + 1 : i - 1, !n.loop && (a < 0 || a >= e.length)) return null;
	let o = e[(a + e.length) % e.length];
	return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? E2(e, o, n, r) : o : null;
}
var [D2, O2] = /*#__PURE__*/ J("ConfigProvider"), k2 = /* @__PURE__ */ new WeakMap();
function A2(e, t) {
	let n = k2.get(e);
	n || (n = {
		owners: /* @__PURE__ */ new Set(),
		original: e.body.style.pointerEvents
	}, k2.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function j2(e, t) {
	let n = k2.get(e);
	n?.owners.delete(t) && n.owners.size === 0 && (k2.delete(e), e.body.style.pointerEvents = n.original);
}
function M2(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function N2(e, t, n = ".", r) {
	if (!M2(t)) return N2(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : M2(a) && M2(i[t]) ? N2(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function P2(e) {
	return (...t) => t.reduce((t, n) => N2(t, n, "", e), {});
}
var F2 = P2(), I2 = Symbol("useBodyScrollLock"), L2 = Qi(() => {
	let e = I(/* @__PURE__ */ new Map()), t = I(), n = s(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = D2({ scrollBody: I(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", j2(document, I2), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", Vi && i?.(), t.value = void 0;
	};
	return H(n, (e, o) => {
		if (!Ii) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? F2({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), Vi && (i = da(document, "touchmove", (e) => B2(e), { passive: !1 })), k(() => {
			n.value && (A2(document, I2), document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function R2(e) {
	let t = Math.random().toString(36).substring(2, 7), n = L2();
	n.value.set(t, e ?? !1);
	let r = s({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return aa(() => {
		n.value.delete(t);
	}), r;
}
function z2(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : z2(t);
	}
}
function B2(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && z2(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function V2(e, t) {
	return e - t * Math.floor(e / t);
}
var H2 = 1721426;
function U2(e, t, n, r) {
	t = G2(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : W2(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function W2(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function G2(e, t) {
	return e === "BC" ? 1 - t : t;
}
function K2(e) {
	let t = "AD";
	return e <= 0 && (t = "BC", e = 1 - e), [t, e];
}
var q2 = {
	standard: [
		31,
		28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	],
	leapyear: [
		31,
		29,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	]
}, J2 = class {
	fromJulianDay(e) {
		let t = e, n = t - H2, r = Math.floor(n / 146097), i = V2(n, 146097), a = Math.floor(i / 36524), o = V2(i, 36524), s = Math.floor(o / 1461), c = V2(o, 1461), l = Math.floor(c / 365), [u, d] = K2(r * 400 + a * 100 + s * 4 + l + +(a !== 4 && l !== 4)), f = t - U2(u, d, 1, 1), p = 2;
		t < U2(u, d, 3, 1) ? p = 0 : W2(d) && (p = 1);
		let m = Math.floor(((f + p) * 12 + 373) / 367);
		return new d3(u, d, m, t - U2(u, d, m, 1) + 1);
	}
	toJulianDay(e) {
		return U2(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return q2[W2(e.year) ? "leapyear" : "standard"][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return W2(e.year) ? 366 : 365;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 31;
	}
	getYearsInEra(e) {
		return 9999;
	}
	getEras() {
		return ["BC", "AD"];
	}
	isInverseEra(e) {
		return e.era === "BC";
	}
	balanceDate(e) {
		e.year <= 0 && (e.era = e.era === "BC" ? "AD" : "BC", e.year = 1 - e.year);
	}
	constructor() {
		this.identifier = "gregory";
	}
}, Y2 = {
	"001": 1,
	AD: 1,
	AE: 6,
	AF: 6,
	AI: 1,
	AL: 1,
	AM: 1,
	AN: 1,
	AR: 1,
	AT: 1,
	AU: 1,
	AX: 1,
	AZ: 1,
	BA: 1,
	BE: 1,
	BG: 1,
	BH: 6,
	BM: 1,
	BN: 1,
	BY: 1,
	CH: 1,
	CL: 1,
	CM: 1,
	CN: 1,
	CR: 1,
	CY: 1,
	CZ: 1,
	DE: 1,
	DJ: 6,
	DK: 1,
	DZ: 6,
	EC: 1,
	EE: 1,
	EG: 6,
	ES: 1,
	FI: 1,
	FJ: 1,
	FO: 1,
	FR: 1,
	GB: 1,
	GE: 1,
	GF: 1,
	GP: 1,
	GR: 1,
	HR: 1,
	HU: 1,
	IE: 1,
	IQ: 6,
	IR: 6,
	IS: 1,
	IT: 1,
	JO: 6,
	KG: 1,
	KW: 6,
	KZ: 1,
	LB: 1,
	LI: 1,
	LK: 1,
	LT: 1,
	LU: 1,
	LV: 1,
	LY: 6,
	MC: 1,
	MD: 1,
	ME: 1,
	MK: 1,
	MN: 1,
	MQ: 1,
	MV: 5,
	MY: 1,
	NL: 1,
	NO: 1,
	NZ: 1,
	OM: 6,
	PL: 1,
	QA: 6,
	RE: 1,
	RO: 1,
	RS: 1,
	RU: 1,
	SD: 6,
	SE: 1,
	SI: 1,
	SK: 1,
	SM: 1,
	SY: 6,
	TJ: 1,
	TM: 1,
	TR: 1,
	UA: 1,
	UY: 1,
	UZ: 1,
	VA: 1,
	VN: 1,
	XK: 1
};
function X2(e, t) {
	return t = N4(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function Z2(e, t) {
	return t = N4(t, e.calendar), e = p4(e), t = p4(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
function Q2(e, t) {
	return e4(e.calendar, t.calendar) && X2(e, t);
}
function $2(e, t) {
	return e4(e.calendar, t.calendar) && Z2(e, t);
}
function e4(e, t) {
	return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
}
function t4(e, t) {
	return X2(e, a4(t));
}
var n4 = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function r4(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? n4[n] : v4(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function i4(e) {
	return k4(Date.now(), e);
}
function a4(e) {
	return j4(i4(e));
}
function o4(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function s4(e, t) {
	return c4(e) - c4(t);
}
function c4(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var l4 = null, u4 = !1;
function d4() {
	return l4 ??= new Intl.DateTimeFormat().resolvedOptions().timeZone, l4;
}
function f4() {
	return u4;
}
function p4(e) {
	return e.subtract({ days: e.day - 1 });
}
function m4(e) {
	return e.add({ days: e.calendar.getDaysInMonth(e) - e.day });
}
var h4 = /* @__PURE__ */ new Map(), g4 = /* @__PURE__ */ new Map();
function _4(e) {
	if (Intl.Locale) {
		let t = h4.get(e);
		return t || (t = new Intl.Locale(e).maximize().region, t && h4.set(e, t)), t;
	}
	let t = e.split("-")[1];
	return t === "u" ? void 0 : t;
}
function v4(e) {
	let t = g4.get(e);
	if (!t) {
		if (Intl.Locale) {
			let n = new Intl.Locale(e);
			if ("getWeekInfo" in n && (t = n.getWeekInfo(), t)) return g4.set(e, t), t.firstDay;
		}
		let n = _4(e);
		if (e.includes("-fw-")) {
			let n = e.split("-fw-")[1].split("-")[0];
			t = n === "mon" ? { firstDay: 1 } : n === "tue" ? { firstDay: 2 } : n === "wed" ? { firstDay: 3 } : n === "thu" ? { firstDay: 4 } : n === "fri" ? { firstDay: 5 } : n === "sat" ? { firstDay: 6 } : { firstDay: 0 };
		} else t = e.includes("-ca-iso8601") ? { firstDay: 1 } : { firstDay: n && Y2[n] || 0 };
		g4.set(e, t);
	}
	return t.firstDay;
}
function y4(e) {
	return e = N4(e, new J2()), b4(G2(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function b4(e, t, n, r, i, a, o) {
	let s = /* @__PURE__ */ new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function x4(e, t) {
	if (t === "UTC") return 0;
	if (e > 0 && t === d4() && !f4()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = C4(e, t);
	return b4(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var S4 = /* @__PURE__ */ new Map();
function C4(e, t) {
	let n = S4.get(t);
	n || (n = new Intl.DateTimeFormat("en-US", {
		timeZone: t,
		hour12: !1,
		era: "short",
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	}), S4.set(t, n));
	let r = n.formatToParts(new Date(e)), i = {};
	for (let e of r) e.type !== "literal" && (i[e.type] = e.value);
	return {
		year: i.era === "BC" || i.era === "B" ? -i.year + 1 : +i.year,
		month: +i.month,
		day: +i.day,
		hour: i.hour === "24" ? 0 : +i.hour,
		minute: +i.minute,
		second: +i.second
	};
}
var w4 = 864e5;
function T4(e, t, n, r) {
	return (n === r ? [n] : [n, r]).filter((n) => E4(e, t, n));
}
function E4(e, t, n) {
	let r = C4(n, t);
	return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
}
function D4(e, t, n = "compatible") {
	let r = M4(e);
	if (t === "UTC") return y4(r);
	if (t === d4() && n === "compatible" && !f4()) {
		r = N4(r, new J2());
		let e = /* @__PURE__ */ new Date(), t = G2(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = y4(r), a = x4(i - w4, t), o = x4(i + w4, t), s = T4(r, t, i - a, i - o);
	if (s.length === 1) return s[0];
	if (s.length > 1) switch (n) {
		case "compatible":
		case "earlier": return s[0];
		case "later": return s[s.length - 1];
		case "reject": throw RangeError("Multiple possible absolute times found");
	}
	switch (n) {
		case "earlier": return Math.min(i - a, i - o);
		case "compatible":
		case "later": return Math.max(i - a, i - o);
		case "reject": throw RangeError("No such absolute time found");
	}
}
function O4(e, t, n = "compatible") {
	return new Date(D4(e, t, n));
}
function k4(e, t) {
	let n = x4(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new p3(i < 1 ? "BC" : "AD", i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function A4(e, t) {
	return k4(e.getTime(), t);
}
function j4(e) {
	return new d3(e.calendar, e.era, e.year, e.month, e.day);
}
function M4(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if ("timeZone" in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if ("hour" in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new f3(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function N4(e, t) {
	if (e4(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, U4(r), r;
}
function P4(e, t, n) {
	return e instanceof p3 ? e.timeZone === t ? e : I4(e, t) : k4(D4(e, t, n), t);
}
function F4(e) {
	let t = y4(e) - e.offset;
	return new Date(t);
}
function I4(e, t) {
	return N4(k4(y4(e) - e.offset, t), e.calendar);
}
var L4 = 36e5;
function R4(e, t) {
	let n = e.copy(), r = "hour" in n ? Z4(n, t) : 0;
	z4(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, B4(n), H4(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, V4(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		let e = n.calendar.isInverseEra?.(n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let a = n.calendar.getMonthsInYear(n);
	return n.month > a && (n.month = a, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function z4(e, t) {
	e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function B4(e) {
	for (; e.month < 1;) z4(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, z4(e, 1);
}
function V4(e) {
	for (; e.day < 1;) e.month--, B4(e), e.day += e.calendar.getDaysInMonth(e);
	for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, B4(e);
}
function H4(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function U4(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), H4(e);
}
function W4(e) {
	let t = {};
	for (let n in e) typeof e[n] == "number" && (t[n] = -e[n]);
	return t;
}
function G4(e, t) {
	return R4(e, W4(t));
}
function K4(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), U4(n), n;
}
function q4(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), Y4(n), n;
}
function J4(e) {
	e.second += Math.floor(e.millisecond / 1e3), e.millisecond = X4(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = X4(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = X4(e.minute, 60);
	let t = Math.floor(e.hour / 24);
	return e.hour = X4(e.hour, 24), t;
}
function Y4(e) {
	e.millisecond = Math.max(0, Math.min(e.millisecond, 1e3)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function X4(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function Z4(e, t) {
	return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, J4(e);
}
function Q4(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "era": {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error("Invalid era: " + e.era);
			a = e3(a, n, 0, t.length - 1, r?.round), i.era = t[a], U4(i);
			break;
		}
		case "year":
			i.calendar.isInverseEra?.(i) && (n = -n), i.year = e3(e.year, n, -1e400, 9999, r?.round), i.year === -1e400 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case "month":
			i.month = e3(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case "day":
			i.day = e3(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), U4(i), i;
}
function $4(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "hour": {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = e3(t, n, a, o, r?.round);
			break;
		}
		case "minute":
			i.minute = e3(e.minute, n, 0, 59, r?.round);
			break;
		case "second":
			i.second = e3(e.second, n, 0, 59, r?.round);
			break;
		case "millisecond":
			i.millisecond = e3(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return i;
}
function e3(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function t3(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? D4(R4(M4(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : y4(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, N4(k4(n, e.timeZone), e.calendar);
}
function n3(e, t) {
	return t3(e, W4(t));
}
function r3(e, t, n, r) {
	switch (t) {
		case "hour": {
			let t = 0, i = 23;
			if (r?.hourCycle === 12) {
				let n = e.hour >= 12;
				t = n ? 12 : 0, i = n ? 23 : 11;
			}
			let a = M4(e), o = N4(q4(a, { hour: t }), new J2()), s = [D4(o, e.timeZone, "earlier"), D4(o, e.timeZone, "later")].filter((t) => k4(t, e.timeZone).day === o.day)[0], c = N4(q4(a, { hour: i }), new J2()), l = [D4(c, e.timeZone, "earlier"), D4(c, e.timeZone, "later")].filter((t) => k4(t, e.timeZone).day === c.day).pop(), u = y4(e) - e.offset, d = Math.floor(u / L4), f = u % L4;
			return u = e3(d, n, Math.floor(s / L4), Math.floor(l / L4), r?.round) * L4 + f, N4(k4(u, e.timeZone), e.calendar);
		}
		case "minute":
		case "second":
		case "millisecond": return $4(e, t, n, r);
		case "era":
		case "year":
		case "month":
		case "day": return N4(k4(D4(Q4(M4(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
		default: throw Error("Unsupported field " + t);
	}
}
function i3(e, t, n) {
	let r = M4(e), i = q4(K4(r, t), t);
	return i.compare(r) === 0 ? e : N4(k4(D4(i, e.timeZone, n), e.timeZone), e.calendar);
}
function a3(e) {
	return `${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.second).padStart(2, "0")}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ""}`;
}
function o3(e) {
	let t = N4(e, new J2()), n;
	return n = t.era === "BC" ? t.year === 1 ? "0000" : "-" + String(Math.abs(1 - t.year)).padStart(6, "00") : String(t.year).padStart(4, "0"), `${n}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}
function s3(e) {
	return `${o3(e)}T${a3(e)}`;
}
function c3(e) {
	let t = Math.sign(e) < 0 ? "-" : "+";
	e = Math.abs(e);
	let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
	return i !== 0 && (a += `:${String(i).padStart(2, "0")}`), a;
}
function l3(e) {
	return `${s3(e)}${c3(e.offset)}[${e.timeZone}]`;
}
function u3(e) {
	let t = typeof e[0] == "object" ? e.shift() : new J2(), n;
	if (typeof e[0] == "string") n = e.shift();
	else {
		let e = t.getEras();
		n = e[e.length - 1];
	}
	let r = e.shift(), i = e.shift(), a = e.shift();
	return [
		t,
		n,
		r,
		i,
		a
	];
}
var d3 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = u3(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, U4(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return R4(this, e);
	}
	subtract(e) {
		return G4(this, e);
	}
	set(e) {
		return K4(this, e);
	}
	cycle(e, t, n) {
		return Q4(this, e, t, n);
	}
	toDate(e) {
		return O4(this, e);
	}
	toString() {
		return o3(this);
	}
	compare(e) {
		return o4(this, e);
	}
}, f3 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = u3(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, U4(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return R4(this, e);
	}
	subtract(e) {
		return G4(this, e);
	}
	set(e) {
		return K4(q4(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case "era":
			case "year":
			case "month":
			case "day": return Q4(this, e, t, n);
			default: return $4(this, e, t, n);
		}
	}
	toDate(e, t) {
		return O4(this, e, t);
	}
	toString() {
		return s3(this);
	}
	compare(e) {
		let t = o4(this, e);
		return t === 0 ? s4(this, M4(e)) : t;
	}
}, p3 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = u3(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, U4(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return t3(this, e);
	}
	subtract(e) {
		return n3(this, e);
	}
	set(e, t) {
		return i3(this, e, t);
	}
	cycle(e, t, n) {
		return r3(this, e, t, n);
	}
	toDate() {
		return F4(this);
	}
	toString() {
		return l3(this);
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - P4(e, this.timeZone).toDate().getTime();
	}
}, m3 = [
	[
		1868,
		9,
		8
	],
	[
		1912,
		7,
		30
	],
	[
		1926,
		12,
		25
	],
	[
		1989,
		1,
		8
	],
	[
		2019,
		5,
		1
	]
], h3 = [
	[
		1912,
		7,
		29
	],
	[
		1926,
		12,
		24
	],
	[
		1989,
		1,
		7
	],
	[
		2019,
		4,
		30
	]
], g3 = [
	1867,
	1911,
	1925,
	1988,
	2018
], _3 = [
	"meiji",
	"taisho",
	"showa",
	"heisei",
	"reiwa"
];
function v3(e) {
	let t = m3.findIndex(([t, n, r]) => e.year < t || e.year === t && e.month < n || e.year === t && e.month === n && e.day < r);
	return t === -1 ? m3.length - 1 : t === 0 ? 0 : t - 1;
}
function y3(e) {
	let t = g3[_3.indexOf(e.era)];
	if (!t) throw Error("Unknown era: " + e.era);
	return new d3(e.year + t, e.month, e.day);
}
var b3 = class extends J2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = v3(t);
		return new d3(this, _3[n], t.year - g3[n], t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(y3(e));
	}
	balanceDate(e) {
		let t = y3(e), n = v3(t);
		_3[n] !== e.era && (e.era = _3[n], e.year = t.year - g3[n]), this.constrainDate(e);
	}
	constrainDate(e) {
		let t = _3.indexOf(e.era), n = h3[t];
		if (n != null) {
			let [r, i, a] = n, o = r - g3[t];
			e.year = Math.max(1, Math.min(o, e.year)), e.year === o && (e.month = Math.min(i, e.month), e.month === i && (e.day = Math.min(a, e.day)));
		}
		if (e.year === 1 && t >= 0) {
			let [, n, r] = m3[t];
			e.month = Math.max(n, e.month), e.month === n && (e.day = Math.max(r, e.day));
		}
	}
	getEras() {
		return _3;
	}
	getYearsInEra(e) {
		let t = _3.indexOf(e.era), n = m3[t], r = m3[t + 1];
		if (r == null) return 9999 - n[0] + 1;
		let i = r[0] - n[0];
		return (e.month < r[1] || e.month === r[1] && e.day < r[2]) && i++, i;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(y3(e));
	}
	getMinimumMonthInYear(e) {
		let t = x3(e);
		return t ? t[1] : 1;
	}
	getMinimumDayInMonth(e) {
		let t = x3(e);
		return t && e.month === t[1] ? t[2] : 1;
	}
	constructor(...e) {
		super(...e), this.identifier = "japanese";
	}
};
function x3(e) {
	if (e.year === 1) return m3[_3.indexOf(e.era)];
}
var S3 = -543, C3 = class extends J2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = G2(t.era, t.year);
		return new d3(this, n - S3, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(w3(e));
	}
	getEras() {
		return ["BE"];
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(w3(e));
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = "buddhist";
	}
};
function w3(e) {
	let [t, n] = K2(e.year + S3);
	return new d3(t, n, e.month, e.day);
}
var T3 = 1911;
function E3(e) {
	return e.era === "minguo" ? e.year + T3 : 1 - e.year + T3;
}
function D3(e) {
	let t = e - T3;
	return t > 0 ? ["minguo", t] : ["before_minguo", 1 - t];
}
var O3 = class extends J2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), [n, r] = D3(G2(t.era, t.year));
		return new d3(this, n, r, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(k3(e));
	}
	getEras() {
		return ["before_minguo", "minguo"];
	}
	balanceDate(e) {
		let [t, n] = D3(E3(e));
		e.era = t, e.year = n;
	}
	isInverseEra(e) {
		return e.era === "before_minguo";
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(k3(e));
	}
	getYearsInEra(e) {
		return e.era === "before_minguo" ? 9999 : 8088;
	}
	constructor(...e) {
		super(...e), this.identifier = "roc";
	}
};
function k3(e) {
	let [t, n] = K2(E3(e));
	return new d3(t, n, e.month, e.day);
}
var A3 = 1948320, j3 = [
	0,
	31,
	62,
	93,
	124,
	155,
	186,
	216,
	246,
	276,
	306,
	336
], M3 = class {
	fromJulianDay(e) {
		let t = e - A3, n = 1 + Math.floor((33 * t + 3) / 12053), r = t - (365 * (n - 1) + Math.floor((8 * n + 21) / 33)), i = Math.floor(r < 216 ? r / 31 : (r - 6) / 30), a = r - j3[i] + 1;
		return new d3(this, n, i + 1, a);
	}
	toJulianDay(e) {
		let t = 1948319 + 365 * (e.year - 1) + Math.floor((8 * e.year + 21) / 33);
		return t += j3[e.month - 1], t += e.day, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInMonth(e) {
		return e.month <= 6 ? 31 : e.month <= 11 || V2(25 * e.year + 11, 33) < 8 ? 30 : 29;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 31;
	}
	getEras() {
		return ["AP"];
	}
	getYearsInEra() {
		return 9377;
	}
	constructor() {
		this.identifier = "persian";
	}
}, N3 = 78, P3 = 80, F3 = class extends J2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = t.year - N3, r = e - U2(t.era, t.year, 1, 1), i;
		r < P3 ? (n--, i = W2(t.year - 1) ? 31 : 30, r += i + 155 + 90 + 10) : (i = W2(t.year) ? 31 : 30, r -= P3);
		let a, o;
		if (r < i) a = 1, o = r + 1;
		else {
			let e = r - i;
			e < 155 ? (a = Math.floor(e / 31) + 2, o = e % 31 + 1) : (e -= 155, a = Math.floor(e / 30) + 7, o = e % 30 + 1);
		}
		return new d3(this, n, a, o);
	}
	toJulianDay(e) {
		let [t, n] = K2(e.year + N3), r, i;
		return W2(n) ? (r = 31, i = U2(t, n, 3, 21)) : (r = 30, i = U2(t, n, 3, 22)), e.month === 1 ? i + e.day - 1 : (i += r + Math.min(e.month - 2, 5) * 31, e.month >= 8 && (i += (e.month - 7) * 30), i += e.day - 1, i);
	}
	getDaysInMonth(e) {
		return e.month === 1 && W2(e.year + N3) || e.month >= 2 && e.month <= 6 ? 31 : 30;
	}
	getYearsInEra() {
		return 9919;
	}
	getEras() {
		return ["saka"];
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = "indian";
	}
}, I3 = 1948440, L3 = 1948439, R3 = 1300, z3 = 1600, B3 = 460322;
function V3(e, t, n, r) {
	return r + Math.ceil(29.5 * (n - 1)) + (t - 1) * 354 + Math.floor((3 + 11 * t) / 30) + e - 1;
}
function H3(e, t, n) {
	let r = Math.floor((30 * (n - t) + 10646) / 10631), i = Math.min(12, Math.ceil((n - (29 + V3(t, r, 1, 1))) / 29.5) + 1);
	return new d3(e, r, i, n - V3(t, r, i, 1) + 1);
}
function U3(e) {
	return (14 + 11 * e) % 30 < 11;
}
var W3 = class {
	fromJulianDay(e) {
		return H3(this, I3, e);
	}
	toJulianDay(e) {
		return V3(I3, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = 29 + e.month % 2;
		return e.month === 12 && U3(e.year) && t++, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInYear(e) {
		return U3(e.year) ? 355 : 354;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra() {
		return 9665;
	}
	getEras() {
		return ["AH"];
	}
	constructor() {
		this.identifier = "islamic-civil";
	}
}, G3 = class extends W3 {
	fromJulianDay(e) {
		return H3(this, L3, e);
	}
	toJulianDay(e) {
		return V3(L3, e.year, e.month, e.day);
	}
	constructor(...e) {
		super(...e), this.identifier = "islamic-tbla";
	}
}, K3 = "qgpUDckO1AbqBmwDrQpVBakGkgepC9QF2gpcBS0NlQZKB1QLagutBa4ETwoXBYsGpQbVCtYCWwmdBE0KJg2VDawFtgm6AlsKKwWVCsoG6Qr0AnYJtgJWCcoKpAvSC9kF3AJtCU0FpQpSC6ULtAW2CVcFlwJLBaMGUgdlC2oFqworBZUMSg2lDcoF1gpXCasESwmlClILagt1BXYCtwhbBFUFqQW0BdoJ3QRuAjYJqgpUDbIN1QXaAlsJqwRVCkkLZAtxC7QFtQpVCiUNkg7JDtQG6QprCasEkwpJDaQNsg25CroEWworBZUKKgtVC1wFvQQ9Ah0JlQpKC1oLbQW2AjsJmwRVBqkGVAdqC2wFrQpVBSkLkgupC9QF2gpaBasKlQVJB2QHqgu1BbYCVgpNDiULUgtqC60FrgIvCZcESwalBqwG1gpdBZ0ETQoWDZUNqgW1BdoCWwmtBJUFygbkBuoK9QS2AlYJqgpUC9IL2QXqAm0JrQSVCkoLpQuyBbUJ1gSXCkcFkwZJB1ULagVrCisFiwpGDaMNygXWCtsEawJLCaUKUgtpC3UFdgG3CFsCKwVlBbQF2gntBG0BtgimClINqQ3UBdoKWwmrBFMGKQdiB6kLsgW1ClUFJQuSDckO0gbpCmsFqwRVCikNVA2qDbUJugQ7CpsETQqqCtUK2gJdCV4ELgqaDFUNsga5BroEXQotBZUKUguoC7QLuQXaAloJSgukDdEO6AZqC20FNQWVBkoNqA3UDdoGWwWdAisGFQtKC5ULqgWuCi4JjwwnBZUGqgbWCl0FnQI=", q3, J3;
function Y3(e) {
	return B3 + J3[e - R3];
}
function X3(e, t) {
	let n = e - R3, r = 1 << 11 - (t - 1);
	return (q3[n] & r) === 0 ? 29 : 30;
}
function Z3(e, t) {
	let n = Y3(e);
	for (let r = 1; r < t; r++) n += X3(e, r);
	return n;
}
function Q3(e) {
	return J3[e + 1 - R3] - J3[e - R3];
}
var $3 = class extends W3 {
	constructor() {
		if (super(), this.identifier = "islamic-umalqura", q3 ||= new Uint16Array(Uint8Array.from(atob(K3), (e) => e.charCodeAt(0)).buffer), !J3) {
			J3 = /* @__PURE__ */ new Uint32Array(301);
			let e = 0;
			for (let t = R3; t <= z3; t++) {
				J3[t - R3] = e;
				for (let n = 1; n <= 12; n++) e += X3(t, n);
			}
		}
	}
	fromJulianDay(e) {
		let t = e - I3, n = Y3(R3), r = Y3(z3);
		if (t < n || t > r) return super.fromJulianDay(e);
		{
			let e = 1299, n = 1, r = 1;
			for (; r > 0;) {
				e++, r = t - Y3(e) + 1;
				let i = Q3(e);
				if (r === i) {
					n = 12;
					break;
				}
				if (r < i) {
					let t = X3(e, n);
					for (n = 1; r > t;) r -= t, n++, t = X3(e, n);
					break;
				}
			}
			return new d3(this, e, n, t - Z3(e, n) + 1);
		}
	}
	toJulianDay(e) {
		return e.year < R3 || e.year > z3 ? super.toJulianDay(e) : I3 + Z3(e.year, e.month) + (e.day - 1);
	}
	getDaysInMonth(e) {
		return e.year < R3 || e.year > z3 ? super.getDaysInMonth(e) : X3(e.year, e.month);
	}
	getDaysInYear(e) {
		return e.year < R3 || e.year > z3 ? super.getDaysInYear(e) : Q3(e.year);
	}
}, e6 = 347997, t6 = 25920, n6 = 765433;
function r6(e) {
	return V2(e * 7 + 1, 19) < 7;
}
function i6(e) {
	let t = Math.floor((235 * e - 234) / 19), n = 12084 + 13753 * t, r = t * 29 + Math.floor(n / 25920);
	return V2(3 * (r + 1), 7) < 3 && (r += 1), r;
}
function a6(e) {
	let t = i6(e - 1), n = i6(e);
	return i6(e + 1) - n === 356 ? 2 : +(n - t === 382);
}
function o6(e) {
	return i6(e) + a6(e);
}
function s6(e) {
	return o6(e + 1) - o6(e);
}
function c6(e) {
	let t = s6(e);
	switch (t > 380 && (t -= 30), t) {
		case 353: return 0;
		case 354: return 1;
		case 355: return 2;
	}
}
function l6(e, t) {
	if (t >= 6 && !r6(e) && t++, t === 4 || t === 7 || t === 9 || t === 11 || t === 13) return 29;
	let n = c6(e);
	return t === 2 ? n === 2 ? 30 : 29 : t === 3 ? n === 0 ? 29 : 30 : t === 6 ? r6(e) ? 30 : 0 : 30;
}
var u6 = class {
	fromJulianDay(e) {
		let t = e - e6, n = t * t6 / n6, r = Math.floor((19 * n + 234) / 235) + 1, i = o6(r), a = Math.floor(t - i);
		for (; a < 1;) r--, i = o6(r), a = Math.floor(t - i);
		let o = 1, s = 0;
		for (; s < a;) s += l6(r, o), o++;
		o--, s -= l6(r, o);
		let c = a - s;
		return new d3(this, r, o, c);
	}
	toJulianDay(e) {
		let t = o6(e.year);
		for (let n = 1; n < e.month; n++) t += l6(e.year, n);
		return t + e.day + e6;
	}
	getDaysInMonth(e) {
		return l6(e.year, e.month);
	}
	getMonthsInYear(e) {
		return r6(e.year) ? 13 : 12;
	}
	getDaysInYear(e) {
		return s6(e.year);
	}
	getMaximumMonthsInYear() {
		return 13;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra() {
		return 9999;
	}
	getEras() {
		return ["AM"];
	}
	balanceYearMonth(e, t) {
		t.year !== e.year && (r6(t.year) && !r6(e.year) && t.month > 6 ? e.month-- : !r6(t.year) && r6(e.year) && t.month > 6 && e.month++);
	}
	constructor() {
		this.identifier = "hebrew";
	}
}, d6 = 1723856, f6 = 1824665, p6 = 5500;
function m6(e, t, n, r) {
	return e + 365 * t + Math.floor(t / 4) + 30 * (n - 1) + r - 1;
}
function h6(e, t) {
	let n = Math.floor(4 * (t - e) / 1461), r = 1 + Math.floor((t - m6(e, n, 1, 1)) / 30);
	return [
		n,
		r,
		t + 1 - m6(e, n, r, 1)
	];
}
function g6(e) {
	return Math.floor(e % 4 / 3);
}
function _6(e, t) {
	return t % 13 == 0 ? g6(e) + 5 : 30;
}
var v6 = class {
	fromJulianDay(e) {
		let [t, n, r] = h6(d6, e), i = "AM";
		return t <= 0 && (i = "AA", t += p6), new d3(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "AA" && (t -= p6), m6(d6, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		return _6(e.year, e.month);
	}
	getMonthsInYear() {
		return 13;
	}
	getDaysInYear(e) {
		return 365 + g6(e.year);
	}
	getMaximumMonthsInYear() {
		return 13;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra(e) {
		return e.era === "AA" ? 9999 : 9991;
	}
	getEras() {
		return ["AA", "AM"];
	}
	constructor() {
		this.identifier = "ethiopic";
	}
}, y6 = class extends v6 {
	fromJulianDay(e) {
		let [t, n, r] = h6(d6, e);
		return t += p6, new d3(this, "AA", t, n, r);
	}
	getEras() {
		return ["AA"];
	}
	getYearsInEra() {
		return 9999;
	}
	constructor(...e) {
		super(...e), this.identifier = "ethioaa";
	}
}, b6 = class extends v6 {
	fromJulianDay(e) {
		let [t, n, r] = h6(f6, e), i = "CE";
		return t <= 0 && (i = "BCE", t = 1 - t), new d3(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), m6(f6, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), _6(t, e.month);
	}
	isInverseEra(e) {
		return e.era === "BCE";
	}
	balanceDate(e) {
		e.year <= 0 && (e.era = e.era === "BCE" ? "CE" : "BCE", e.year = 1 - e.year);
	}
	getEras() {
		return ["BCE", "CE"];
	}
	getYearsInEra(e) {
		return e.era === "BCE" ? 9999 : 9715;
	}
	constructor(...e) {
		super(...e), this.identifier = "coptic";
	}
};
function x6(e) {
	switch (e) {
		case "buddhist": return new C3();
		case "ethiopic": return new v6();
		case "ethioaa": return new y6();
		case "coptic": return new b6();
		case "hebrew": return new u6();
		case "indian": return new F3();
		case "islamic-civil": return new W3();
		case "islamic-tbla": return new G3();
		case "islamic-umalqura": return new $3();
		case "japanese": return new b3();
		case "persian": return new M3();
		case "roc": return new O3();
		default: return new J2();
	}
}
var S6 = /* @__PURE__ */ new Map(), C6 = class {
	constructor(e, t = {}) {
		this.formatter = T6(e, t), this.options = t;
	}
	format(e) {
		return this.formatter.format(e);
	}
	formatToParts(e) {
		return this.formatter.formatToParts(e);
	}
	formatRange(e, t) {
		if (typeof this.formatter.formatRange == "function") return this.formatter.formatRange(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		return `${this.formatter.format(e)} \u{2013} ${this.formatter.format(t)}`;
	}
	formatRangeToParts(e, t) {
		if (typeof this.formatter.formatRangeToParts == "function") return this.formatter.formatRangeToParts(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		let n = this.formatter.formatToParts(e), r = this.formatter.formatToParts(t);
		return [
			...n.map((e) => ({
				...e,
				source: "startRange"
			})),
			{
				type: "literal",
				value: " – ",
				source: "shared"
			},
			...r.map((e) => ({
				...e,
				source: "endRange"
			}))
		];
	}
	resolvedOptions() {
		let e = this.formatter.resolvedOptions();
		return k6() && (this.resolvedHourCycle ||= A6(e.locale, this.options), e.hourCycle = this.resolvedHourCycle, e.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12"), e.calendar === "ethiopic-amete-alem" && (e.calendar = "ethioaa"), e;
	}
}, w6 = {
	true: { ja: "h11" },
	false: {}
};
function T6(e, t = {}) {
	if (typeof t.hour12 == "boolean" && D6()) {
		t = { ...t };
		let n = w6[String(t.hour12)][e.split("-")[0]], r = t.hour12 ? "h12" : "h23";
		t.hourCycle = n ?? r, delete t.hour12;
	}
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (S6.has(n)) return S6.get(n);
	let r = new Intl.DateTimeFormat(e, t);
	return S6.set(n, r), r;
}
var E6 = null;
function D6() {
	return E6 ??= new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		hour12: !1
	}).format(new Date(2020, 2, 3, 0)) === "24", E6;
}
var O6 = null;
function k6() {
	return O6 ??= new Intl.DateTimeFormat("fr", {
		hour: "numeric",
		hour12: !1
	}).resolvedOptions().hourCycle === "h12", O6;
}
function A6(e, t) {
	if (!t.timeStyle && !t.hour) return;
	e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ""), e += (e.includes("-u-") ? "" : "-u") + "-nu-latn";
	let n = T6(e, {
		...t,
		timeZone: void 0
	}), r = parseInt(n.formatToParts(new Date(2020, 2, 3, 0)).find((e) => e.type === "hour").value, 10), i = parseInt(n.formatToParts(new Date(2020, 2, 3, 23)).find((e) => e.type === "hour").value, 10);
	if (r === 0 && i === 23) return "h23";
	if (r === 24 && i === 23) return "h24";
	if (r === 0 && i === 11) return "h11";
	if (r === 12 && i === 11) return "h12";
	throw Error("Unexpected hour cycle result");
}
function j6(e, t = d4()) {
	return N6(e) ? e.toDate() : e.toDate(t);
}
function M6(e) {
	return e instanceof f3;
}
function N6(e) {
	return e instanceof p3;
}
function P6(e) {
	return M6(e) || N6(e);
}
function F6(e) {
	if (e instanceof Date) {
		let t = e.getFullYear(), n = e.getMonth() + 1;
		return new Date(t, n, 0).getDate();
	}
	return e.set({ day: 100 }).day;
}
function I6(e, t) {
	return e.compare(t) < 0;
}
function L6(e, t) {
	return e.compare(t) > 0;
}
function R6(e, t, n) {
	let r = r4(e, n, "sun");
	return t > r ? e.subtract({ days: r + 7 - t }) : t === r ? e : e.subtract({ days: r - t });
}
function z6(e, t, n) {
	let r = r4(e, n, "sun"), i = t === 0 ? 6 : t - 1;
	return r === i ? e : r > i ? e.add({ days: 7 - r + i }) : e.add({ days: i - r });
}
function B6(e, t, n) {
	return e === t ? !0 : Array.isArray(e) || Array.isArray(t) ? !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !1 : e.every((e, r) => {
		let i = t[r];
		return !!i && n(e, i);
	}) : !e || !t ? !1 : n(e, t);
}
function V6(e) {
	return Array.isArray(e) ? e.at(-1) : e;
}
function H6(e) {
	let { defaultValue: t, defaultPlaceholder: n, granularity: r = "day", locale: i = "en" } = e;
	if (Array.isArray(t) && t.length) return t.at(-1).copy();
	if (t && !Array.isArray(t)) return t.copy();
	if (n) return n.copy();
	let a = /* @__PURE__ */ new Date(), o = a.getFullYear(), s = a.getMonth() + 1, c = a.getDate(), l = [
		"hour",
		"minute",
		"second"
	], u = x6(new C6(i).resolvedOptions().calendar);
	return l.includes(r ?? "day") ? N4(new f3(o, s, c, 0, 0, 0), u) : N4(new d3(o, s, c), u);
}
function U6(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
function W6(e) {
	let t = e.querySelector("[data-selected]");
	if (t) return t.focus();
	let n = e.querySelector("[data-today]");
	if (n) return n.focus();
	let r = e.querySelector("[data-value]:not([data-outside-view]):not([data-disabled])");
	if (r) return r.focus();
}
function G6(e, t) {
	let n = [], r = e.add({ days: 1 }), i = t;
	for (; r.compare(i) < 0;) n.push(r), r = r.add({ days: 1 });
	return n;
}
function K6(e) {
	let { dateObj: t, weekStartsOn: n, fixedWeeks: r, locale: i } = e, a = F6(t), o = Array.from({ length: a }, (e, n) => t.set({ day: n + 1 })), s = p4(t), c = m4(t), l = R6(s, n, i), u = z6(c, n, i), d = G6(l.subtract({ days: 1 }), s), f = G6(c, u.add({ days: 1 })), p = d.length + o.length + f.length;
	if (r && p < 42) {
		let e = 42 - p, n = f.at(-1);
		n ||= m4(t);
		let r = Array.from({ length: e }, (e, t) => {
			let r = t + 1;
			return n.add({ days: r });
		});
		f.push(...r);
	}
	let m = d.concat(o, f);
	return {
		value: t,
		cells: m,
		rows: U6(m, 7)
	};
}
function q6(e) {
	let { numberOfMonths: t, dateObj: n, ...r } = e, i = [];
	if (!t || t === 1) return i.push(K6({
		...r,
		dateObj: n
	})), i;
	i.push(K6({
		...r,
		dateObj: n
	}));
	for (let e = 1; e < t; e++) {
		let t = n.add({ months: e });
		i.push(K6({
			...r,
			dateObj: t
		}));
	}
	return i;
}
function J6(e) {
	return (1 - r4(new d3(2025, 1, 6), e) + 7) % 7;
}
function Y6(e) {
	let { baseDate: t, boundary: n, locale: r, weekStartsOn: i } = e, a = n === "start" ? R6(t, i, r) : z6(t, i, r), o = n === "start" ? -1 : 1;
	tb({
		...e,
		target: a,
		directionSign: o,
		allowOutsideView: !0
	});
}
function X6(e) {
	let { baseDate: t, isNext: n, isYear: r, isOutsideVisibleView: i } = e, a = n ? 1 : -1, o = eb(Z6(t, r ? "year" : "month", a), e.minValue, e.maxValue), s = (e) => (r ? e.add({ years: a }) : e.add({ months: a })).set({ day: 1 });
	i(o) && (n && !e.isNextButtonDisabled(s) ? e.nextPage(s) : !n && !e.isPrevButtonDisabled(s) && e.prevPage(s)), tb({
		...e,
		target: o,
		directionSign: a
	});
}
function Z6(e, t, n) {
	let r = e.add(t === "month" ? { months: n } : { years: n }), i = F6(r), a = Math.min(e.day, i);
	return r.set({ day: a });
}
function Q6(e, t) {
	return j4(e).compare(j4(t));
}
function $6(e, t) {
	let n = N4(j4(t), e.calendar);
	return e.set({
		era: n.era,
		year: n.year,
		month: n.month,
		day: n.day
	});
}
function eb(e, t, n) {
	let r = e;
	return t && Q6(r, t) < 0 && (r = $6(r, t)), n && Q6(r, n) > 0 && (r = $6(r, n)), r;
}
function tb(e) {
	let t = eb(e.target, e.minValue, e.maxValue), n = 0, r = e.minValue && Q6(t, e.minValue) === 0, i = e.maxValue && Q6(t, e.maxValue) === 0;
	r || i ? r && e.directionSign < 0 ? n = 1 : i && e.directionSign > 0 && (n = -1) : n = e.allowOutsideView ? -e.directionSign : e.directionSign, e.onPlaceholderChange(t), k(() => nb(e.parentElement, t, n, 0, e));
}
function nb(e, t, n, r, i) {
	if (r >= 24) return;
	let a = `[data-value='${t.toString()}']`, o = e.querySelector(`${a}:not([data-outside-view])`) ?? (i.allowOutsideView ? e.querySelector(a) : null);
	if (!o) k(() => nb(e, t, n, r + 1, i));
	else if (o.hasAttribute("data-disabled") || o.hasAttribute("data-unavailable")) {
		if (!n) return;
		let a = eb(t.add({ days: n }), i.minValue, i.maxValue);
		if (a.compare(t) === 0) return;
		i.onPlaceholderChange(a), k(() => nb(e, a, n, r + 1, i));
	} else i.allowOutsideView && o.hasAttribute("data-outside-view") && !o.hasAttribute("tabindex") && o.setAttribute("tabindex", "-1"), o.focus();
}
var rb = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, ib = /android/i;
function ab() {
	return typeof navigator < "u" && ib.test(navigator.userAgent);
}
function ob(e) {
	let t = I(!1), n = I(!0), r = I(!1), i = s(() => t.value && n.value);
	function a() {
		t.value = !0, n.value = !0, r.value = !1;
	}
	function o(e) {
		e.data && (rb.test(e.data) ? (n.value = !0, r.value = !0) : ab() && !r.value && (n.value = !1));
	}
	function c(n) {
		k(() => {
			t.value = !1, e?.(n);
		});
	}
	return {
		isComposing: t,
		shouldDeferInput: i,
		handleCompositionStart: a,
		handleCompositionUpdate: o,
		handleCompositionEnd: c
	};
}
function sb(e, t = {}) {
	let n = I(e);
	function r() {
		return n.value;
	}
	function i(e) {
		n.value = e;
	}
	function a(e, r) {
		return new C6(n.value, {
			...t,
			...r
		}).format(e);
	}
	function o(e, t = !0) {
		return P6(e) && t ? a(j6(e), {
			dateStyle: "long",
			timeStyle: "long"
		}) : a(j6(e), { dateStyle: "long" });
	}
	function s(e, r = {}) {
		return new C6(n.value, {
			...t,
			month: "long",
			year: "numeric",
			...r
		}).format(e);
	}
	function c(e, r = {}) {
		return new C6(n.value, {
			...t,
			month: "long",
			...r
		}).format(e);
	}
	function l() {
		let e = a4(d4());
		return [
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11,
			12
		].map((t) => ({
			label: c(j6(e.set({ month: t }))),
			value: t
		}));
	}
	function u(e, r = {}) {
		return new C6(n.value, {
			...t,
			year: "numeric",
			...r
		}).format(e);
	}
	function d(e, r) {
		return N6(e) ? new C6(n.value, {
			...t,
			...r,
			timeZone: e.timeZone
		}).formatToParts(j6(e)) : new C6(n.value, {
			...t,
			...r
		}).formatToParts(j6(e));
	}
	function f(e, r = "narrow") {
		return new C6(n.value, {
			...t,
			weekday: r
		}).format(e);
	}
	function p(e, r) {
		let i = new C6(n.value, {
			...t,
			hour: "numeric",
			hourCycle: "h23",
			hour12: void 0,
			numberingSystem: "latn",
			...r ? { timeZone: r } : {}
		}).formatToParts(e), a = Number(i.find((e) => e.type === "hour")?.value);
		return !Number.isNaN(a) && a >= 12 ? "PM" : "AM";
	}
	let m = {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	};
	function h(e, t, n = {}) {
		let r = d(e, {
			...m,
			...n
		}).find((e) => e.type === t);
		return r ? r.value : "";
	}
	return {
		setLocale: i,
		getLocale: r,
		fullMonth: c,
		fullYear: u,
		fullMonthAndYear: s,
		toParts: d,
		custom: a,
		part: h,
		dayPeriod: p,
		selectedDate: o,
		dayOfWeek: f,
		getMonths: l
	};
}
function cb(e) {
	let t = D2({ dir: I("ltr") });
	return s(() => e?.value || t.dir?.value || "ltr");
}
function lb(e) {
	let t = v(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[fe(a(t))] = (...n) => e(t, ...n);
	}), r;
}
function ub(e) {
	let t = s(() => B(e)), n = s(() => new Intl.Collator("en", {
		usage: "search",
		...t.value
	}));
	return {
		startsWith: (e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.value.compare(e.slice(0, t.length), t) === 0),
		endsWith: (e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.value.compare(e.slice(-t.length), t) === 0),
		contains: (e, t) => {
			if (t.length === 0) return !0;
			if (e = e.normalize("NFC"), t = t.normalize("NFC"), t.length > e.length) return !1;
			let r = n.value.compare;
			if (e.includes(t)) return !0;
			let i = t.length;
			for (let n = 0; n + i <= e.length; n++) if (r(t, e.slice(n, n + i)) === 0) return !0;
			return !1;
		}
	};
}
var db = 0;
function fb() {
	xe((e) => {
		if (!Ii) return;
		let t = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", t[0] ?? pb()), document.body.insertAdjacentElement("beforeend", t[1] ?? pb()), db++, e(() => {
			db === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), db--;
		});
	});
}
function pb() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
function mb(e) {
	return s(() => !ge(e) || !!ua(e)?.closest("form"));
}
function Y() {
	let e = v(), t = I(), n = s(() => r());
	ae(() => {
		n.value !== r() && _e(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : ua(t);
	}
	let i = Object.assign({}, e.exposed), a = {};
	for (let t in e.props) Object.defineProperty(a, t, {
		enumerable: !0,
		configurable: !0,
		get: () => e.props[t]
	});
	if (Object.keys(i).length > 0) for (let e in i) Object.defineProperty(a, e, {
		enumerable: !0,
		configurable: !0,
		get: () => i[e]
	});
	Object.defineProperty(a, "$el", {
		enumerable: !0,
		configurable: !0,
		get: () => e.vnode.el
	}), e.exposed = a;
	function o(n) {
		if (t.value = n, n && (Object.defineProperty(a, "$el", {
			enumerable: !0,
			configurable: !0,
			get: () => n instanceof Element ? n : n.$el
		}), !(n instanceof Element) && !Object.hasOwn(n, "$el"))) {
			let t = n.$.exposed, r = Object.assign({}, a);
			for (let e in t) Object.defineProperty(r, e, {
				enumerable: !0,
				configurable: !0,
				get: () => t[e]
			});
			e.exposed = r;
		}
	}
	return {
		forwardRef: o,
		currentRef: t,
		currentElement: n
	};
}
function hb(e) {
	let t = v(), n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
		let r = (t?.type.props[n]).default;
		return r !== void 0 && (e[n] = r), e;
	}, {}), r = me(e);
	return s(() => {
		let e = {}, i = t?.vnode.props ?? {};
		return Object.keys(i).forEach((t) => {
			e[a(t)] = i[t];
		}), Object.keys({
			...n,
			...e
		}).reduce((e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e), {});
	});
}
function gb(e, t) {
	let n = hb(e), r = t ? lb(t) : {};
	return s(() => ({
		...n.value,
		...r
	}));
}
function _b() {
	let e = v()?.vnode?.scopeId;
	return e ? { [e]: "" } : {};
}
var vb = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, yb = /* @__PURE__ */ new WeakMap(), bb = /* @__PURE__ */ new WeakMap(), xb = {}, Sb = 0, Cb = function(e) {
	return e && (e.host || Cb(e.parentNode));
}, wb = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = Cb(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Tb = function(e, t, n, r) {
	var i = wb(t, Array.isArray(e) ? e : [e]);
	xb[n] || (xb[n] = /* @__PURE__ */ new WeakMap());
	var a = xb[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (yb.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				yb.set(e, c), a.set(e, l), o.push(e), c === 1 && i && bb.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), Sb++, function() {
		o.forEach(function(e) {
			var t = yb.get(e) - 1, i = a.get(e) - 1;
			yb.set(e, t), a.set(e, i), t || (bb.has(e) || e.removeAttribute(r), bb.delete(e)), i || e.removeAttribute(n);
		}), Sb--, Sb || (yb = /* @__PURE__ */ new WeakMap(), yb = /* @__PURE__ */ new WeakMap(), bb = /* @__PURE__ */ new WeakMap(), xb = {});
	};
}, Eb = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || vb(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Tb(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
function Db(e) {
	let t;
	H(() => ua(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = Eb(e) : t && t();
	}), ie(() => {
		t && t();
	});
}
var Ob = 0;
function kb(e, n = "reka") {
	if (e) return e;
	let r, i = D2({ useId: void 0 });
	return r = i.useId ? i.useId() : "useId" in t ? t.useId?.() : `${++Ob}`, n ? `${n}-${r}` : r;
}
function Ab() {
	return {
		ALT: "Alt",
		ARROW_DOWN: "ArrowDown",
		ARROW_LEFT: "ArrowLeft",
		ARROW_RIGHT: "ArrowRight",
		ARROW_UP: "ArrowUp",
		BACKSPACE: "Backspace",
		CAPS_LOCK: "CapsLock",
		CONTROL: "Control",
		DELETE: "Delete",
		END: "End",
		ENTER: "Enter",
		ESCAPE: "Escape",
		F1: "F1",
		F10: "F10",
		F11: "F11",
		F12: "F12",
		F2: "F2",
		F3: "F3",
		F4: "F4",
		F5: "F5",
		F6: "F6",
		F7: "F7",
		F8: "F8",
		F9: "F9",
		HOME: "Home",
		META: "Meta",
		PAGE_DOWN: "PageDown",
		PAGE_UP: "PageUp",
		SHIFT: "Shift",
		SPACE: " ",
		TAB: "Tab",
		CTRL: "Control",
		ASTERISK: "*",
		SPACE_CODE: "Space"
	};
}
function jb(e) {
	let t = D2({ locale: I("en") });
	return s(() => e?.value || t.locale?.value || "en");
}
function Mb(e) {
	let t = I(), n = s(() => t.value?.width ?? 0), r = s(() => t.value?.height ?? 0), i;
	return M(() => {
		let n = ua(e);
		n ? (t.value = {
			width: n.offsetWidth,
			height: n.offsetHeight
		}, i = new ResizeObserver((e) => {
			if (!Array.isArray(e) || !e.length) return;
			let r = e[0], i, a;
			if ("borderBoxSize" in r) {
				let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
				i = t.inlineSize, a = t.blockSize;
			} else i = n.offsetWidth, a = n.offsetHeight;
			t.value = {
				width: i,
				height: a
			};
		}), i.observe(n, { box: "border-box" })) : t.value = void 0;
	}), ie(() => {
		i?.disconnect(), i = void 0;
	}), {
		width: n,
		height: r
	};
}
function Nb(e, t) {
	let n = I(e);
	function r(e) {
		return t[n.value][e] ?? n.value;
	}
	return {
		state: n,
		dispatch: (e) => {
			n.value = r(e);
		}
	};
}
function Pb(e) {
	let t = ta("", 1e3);
	return {
		search: t,
		handleTypeaheadSearch: (n, r) => {
			if (t.value += n, e) e(n);
			else {
				let e = y2(), n = r.map((e) => ({
					...e,
					textValue: e.value?.textValue ?? e.ref.textContent?.trim() ?? ""
				})), i = n.find((t) => t.ref === e), a = Ib(n.map((e) => e.textValue), t.value, i?.textValue), o = n.find((e) => e.textValue === a);
				return o && o.ref.focus(), o?.ref;
			}
		},
		resetTypeahead: () => {
			t.value = "";
		}
	};
}
function Fb(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function Ib(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = Fb(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function Lb(e, t) {
	let n = I({}), r = I("none"), i = I(e), a = e.value ? "mounted" : "unmounted", o, c = t.value?.ownerDocument.defaultView ?? la, { state: l, dispatch: u } = Nb(a, {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	}), d = (e) => {
		if (Ii) {
			let n = new CustomEvent(e, {
				bubbles: !1,
				cancelable: !1
			});
			t.value?.dispatchEvent(n);
		}
	};
	H(e, async (e, i) => {
		let a = i !== e;
		if (await k(), a) {
			let a = r.value, o = Rb(t.value);
			e ? (u("MOUNT"), d("enter"), o === "none" && d("after-enter")) : o === "none" || o === "undefined" || n.value?.display === "none" ? (u("UNMOUNT"), d("leave"), d("after-leave")) : i && a !== o ? (u("ANIMATION_OUT"), d("leave")) : (u("UNMOUNT"), d("after-leave"));
		}
	}, { immediate: !0 });
	let f = (e) => {
		if (e.target !== t.value) return;
		let n = Rb(t.value), r = n.includes(CSS.escape(e.animationName)), a = l.value === "mounted" ? "enter" : "leave";
		if (r && (d(`after-${a}`), u("ANIMATION_END"), !i.value)) {
			let e = t.value.style.animationFillMode;
			t.value.style.animationFillMode = "forwards", o = c?.setTimeout(() => {
				t.value?.style.animationFillMode === "forwards" && (t.value.style.animationFillMode = e);
			});
		}
		n === "none" && u("ANIMATION_END");
	}, p = (e) => {
		e.target === t.value && (r.value = Rb(t.value));
	}, m = H(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", p), e.addEventListener("animationcancel", f), e.addEventListener("animationend", f)) : (u("ANIMATION_END"), o !== void 0 && c?.clearTimeout(o), t?.removeEventListener("animationstart", p), t?.removeEventListener("animationcancel", f), t?.removeEventListener("animationend", f));
	}, { immediate: !0 }), h = H(l, () => {
		let e = Rb(t.value);
		r.value = l.value === "mounted" ? e : "none";
	});
	return ie(() => {
		m(), h(), t.value && (t.value.removeEventListener("animationstart", p), t.value.removeEventListener("animationcancel", f), t.value.removeEventListener("animationend", f)), o !== void 0 && c?.clearTimeout(o);
	}), { isPresent: s(() => ["mounted", "unmountSuspended"].includes(l.value)) };
}
function Rb(e) {
	return e && getComputedStyle(e).animationName || "none";
}
var zb = /*#__PURE__*/ g({
	name: "Presence",
	props: {
		present: {
			type: Boolean,
			required: !0
		},
		forceMount: { type: Boolean }
	},
	slots: {},
	setup(e, { slots: t, expose: n }) {
		let { present: r, forceMount: i } = he(e), a = I(), { isPresent: o } = Lb(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = C2(s || []);
		let c = v();
		if (s && s?.length > 1) {
			let e = c?.parent?.type.name ? `<${c.parent.type.name} />` : "component";
			throw Error([
				`Detected an invalid children for \`${e}\` for  \`Presence\` component.`,
				"",
				"Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
				"You can apply a few solutions:",
				["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((e) => `  - ${e}`).join("\n")
			].join("\n"));
		}
		return () => i.value || r.value || o.value ? x(t.default({ present: o.value })[0], { ref: (e) => {
			let t = ua(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), Bb = /*#__PURE__*/ g({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: r }) {
		return () => {
			if (!r.default) return null;
			let e = C2(r.default()), i = e.findIndex((e) => e.type !== n);
			if (i === -1) return e;
			let a = e[i];
			delete a.props?.ref;
			let s = a.props ? O(t, a.props) : t, c = o({
				...a,
				props: {}
			}, s);
			return e.length === 1 ? c : (e[i] = c, e);
		};
	}
}), Vb = [
	"area",
	"img",
	"input"
], X = /*#__PURE__*/ g({
	name: "Primitive",
	inheritAttrs: !1,
	props: {
		asChild: {
			type: Boolean,
			default: !1
		},
		as: {
			type: [String, Object],
			default: "div"
		}
	},
	setup(e, { attrs: t, slots: n }) {
		let r = e.asChild ? "template" : e.as;
		return typeof r == "string" && Vb.includes(r) ? () => x(r, t) : r === "template" ? () => x(Bb, t, { default: n.default }) : () => x(e.as, t, { default: n.default });
	}
});
function Hb() {
	let e = I();
	return {
		primitiveElement: e,
		currentElement: s(() => ["#text", "#comment"].includes(e.value?.$el.nodeName) ? e.value?.$el.nextElementSibling : ua(e))
	};
}
var [Ub, Wb] = /*#__PURE__*/ J("CollapsibleRoot"), [Gb, Kb] = /*#__PURE__*/ J("AccordionRoot"), qb = /* @__PURE__ */ function(e) {
	return e.Open = "open", e.Closed = "closed", e;
}(qb || {}), [Jb, Yb] = /*#__PURE__*/ J("AccordionItem"), [Xb, Zb] = /*#__PURE__*/ J("DialogRoot"), Qb = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "DialogRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = Ca(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = I(), a = I(), { modal: o, unmountOnHide: s } = he(n);
		return Zb({
			open: r,
			modal: o,
			unmountOnHide: s,
			openModal: () => {
				r.value = !0;
			},
			onOpenChange: (e) => {
				r.value = e;
			},
			onOpenToggle: () => {
				r.value = !r.value;
			},
			contentId: "",
			titleId: "",
			descriptionId: "",
			triggerElement: i,
			contentElement: a
		}), (e, t) => R(e.$slots, "default", {
			open: B(r),
			close: () => r.value = !1
		});
	}
}), $b = /* @__PURE__ */ g({
	__name: "DialogClose",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		Y();
		let n = Xb();
		return (r, i) => (P(), c(B(X), O(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: i[0] ||= (e) => B(n).onOpenChange(!1)
		}), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), e8 = "dismissableLayer.pointerDownOutside", t8 = "dismissableLayer.focusOutside";
function n8(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e.ownerDocument?.defaultView;
	return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function r8(e, t) {
	if (!n8(t)) return !1;
	if (e.contains(t)) return !0;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function i8(e, t, n = !0) {
	let r = I(!1), i = I(() => {});
	return xe((a) => {
		if (!Ii || !ge(n)) return;
		let o = t?.value?.ownerDocument ?? globalThis.document, s = async (n) => {
			let a = n.target;
			if (t?.value && a) {
				if (r8(t.value, a)) o.removeEventListener("click", i.value), r.value = !1;
				else {
					if (n.target && !r.value) {
						let t = { originalEvent: n };
						function r() {
							b2(e8, e, t);
						}
						n.pointerType === "touch" ? (o.removeEventListener("click", i.value), i.value = r, o.addEventListener("click", i.value, { once: !0 })) : r();
					} else o.removeEventListener("click", i.value);
					r.value = !1;
				}
			}
		}, c = window.setTimeout(() => {
			o.addEventListener("pointerdown", s);
		}, 0);
		a(() => {
			window.clearTimeout(c), o.removeEventListener("pointerdown", s), o.removeEventListener("click", i.value);
		});
	}), { onPointerDownCapture: () => {
		ge(n) && (r.value = !0);
	} };
}
function a8(e, t, n = !0) {
	let r = I(!1);
	return xe((i) => {
		if (!Ii || !ge(n)) return;
		let a = t?.value?.ownerDocument ?? globalThis.document, o = async (n) => {
			if (!t?.value) return;
			await k(), await k();
			let i = n.target;
			t.value && i && !r8(t.value, i) && n.target && !r.value && b2(t8, e, { originalEvent: n });
		};
		a.addEventListener("focusin", o), i(() => a.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			ge(n) && (r.value = !0);
		},
		onBlurCapture: () => {
			ge(n) && (r.value = !1);
		}
	};
}
var o8 = /*#__PURE__*/ oe({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set()
}), s8 = /* @__PURE__ */ g({
	__name: "DismissableLayer",
	props: {
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { forwardRef: i, currentElement: a } = Y(), o = s(() => a.value?.ownerDocument ?? globalThis.document), l = s(() => o8.layersRoot), u = s(() => a.value ? Array.from(l.value).indexOf(a.value) : -1), d = s(() => o8.layersWithOutsidePointerEventsDisabled.size > 0), f = s(() => {
			let e = Array.from(l.value), [t] = [...o8.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return u.value >= n;
		}), p = i8(async (e) => {
			let t = [...o8.branches].some((t) => t?.contains(e.target));
			n.present && f.value && !t && (r("pointerDownOutside", e), r("interactOutside", e), await k(), e.defaultPrevented || r("dismiss"));
		}, a, () => n.present), m = a8((e) => {
			let t = [...o8.branches].some((t) => t?.contains(e.target));
			n.present && !t && (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return ha("Escape", (e) => {
			n.present && u.value === l.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}, { target: () => o.value?.defaultView ?? globalThis.window }), H([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			if (e && n && t) {
				let t = e.ownerDocument;
				A2(t, e), o8.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
					o8.layersWithOutsidePointerEventsDisabled.delete(e), j2(t, e);
				});
			}
		}, { immediate: !0 }), H([a, () => n.present], ([e, t], n, r) => {
			e && t && (l.value.add(e), r(() => {
				l.value.delete(e);
			}));
		}, { immediate: !0 }), xe((e) => {
			e(() => {
				a.value && (l.value.delete(a.value), o8.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (t, n) => (P(), c(B(X), {
			ref: B(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: te({ pointerEvents: d.value ? f.value ? "auto" : "none" : void 0 }),
			onFocusCapture: B(m).onFocusCapture,
			onBlurCapture: B(m).onBlurCapture,
			onPointerdownCapture: B(p).onPointerDownCapture
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"style",
			"onFocusCapture",
			"onBlurCapture",
			"onPointerdownCapture"
		]));
	}
}), c8 = Ni(() => I([]));
function l8() {
	let e = c8();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = u8(e.value, t), e.value.unshift(t);
		},
		remove(t) {
			e.value = u8(e.value, t), e.value[0]?.resume();
		}
	};
}
function u8(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
var d8 = "focusScope.autoFocusOnMount", f8 = "focusScope.autoFocusOnUnmount", p8 = {
	bubbles: !1,
	cancelable: !0
};
function m8(e, t) {
	let n = t;
	for (; n;) {
		if (e.contains(n)) return !0;
		n = n.getRootNode().host ?? null;
	}
	return !1;
}
function h8(e, { select: t = !1 } = {}) {
	let n = y2();
	for (let r of e) if (x8(r, { select: t }), y2() !== n) return !0;
}
function g8(e) {
	let t = _8(e);
	return [v8(t, e), v8(t.reverse(), e)];
}
function _8(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t.sort((e, t) => e.tabIndex === t.tabIndex ? 0 : e.tabIndex === 0 ? 1 : t.tabIndex === 0 ? -1 : e.tabIndex - t.tabIndex);
}
function v8(e, t) {
	for (let n of e) if (!y8(n, { upTo: t })) return n;
}
function y8(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function b8(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function x8(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = y2();
		e.focus({ preventScroll: !0 }), e !== n && b8(e) && t && e.select();
	}
}
var S8 = /* @__PURE__ */ g({
	__name: "FocusScope",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		trapped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["mountAutoFocus", "unmountAutoFocus"],
	setup(e, { emit: t }) {
		let n = e, r = t, { currentRef: i, currentElement: a } = Y(), o = I(null), s = l8(), l = /*#__PURE__*/ oe({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		xe((e) => {
			if (!Ii) return;
			let t = a.value;
			if (!n.trapped) return;
			let r = t?.ownerDocument ?? document, i = t ? t.getRootNode() : r;
			function s(e) {
				if (l.paused || !t) return;
				let n = e.target;
				t.contains(n) ? o.value = n : x8(o.value, { select: !0 });
			}
			function c(e) {
				if (l.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || x8(o.value, { select: !0 }));
			}
			function u(e) {
				let n = o.value;
				if (n === null || !e.some((e) => e.removedNodes.length > 0)) return;
				let r = y2();
				r && t.contains(r) || t.contains(n) || x8(t);
			}
			function d(e) {
				if (l.paused || !t) return;
				let n = e.composedPath()[0];
				m8(t, n) || x8(o.value, { select: !0 });
			}
			i.addEventListener("focusin", s), i.addEventListener("focusout", c), i !== r && r.addEventListener("focusin", d);
			let f = new MutationObserver(u);
			t && f.observe(t, {
				childList: !0,
				subtree: !0
			}), e(() => {
				i.removeEventListener("focusin", s), i.removeEventListener("focusout", c), i !== r && r.removeEventListener("focusin", d), f.disconnect();
			});
		});
		function u(e, t) {
			let n = new CustomEvent(d8, p8), i = (e) => r("mountAutoFocus", e);
			e.addEventListener(d8, i), e.dispatchEvent(n), e.removeEventListener(d8, i), n.defaultPrevented || (h8(_8(e), { select: !0 }), y2() === t && x8(e));
		}
		xe(async (e) => {
			let t = a.value;
			if (await k(), !t) return;
			n.present !== !1 && s.add(l);
			let i = y2();
			!t.contains(i) && n.present !== !1 && u(t, i), e(() => {
				let e = new CustomEvent(f8, p8), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(f8, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || x8(i ?? document.body, { select: !0 }), t.removeEventListener(f8, n), s.remove(l), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), H(() => n.present, async (e, t) => {
			if (!Ii) return;
			if (e === !1 && t === !0) {
				s.remove(l);
				return;
			}
			if (e !== !0 || t !== !1) return;
			s.add(l), await k();
			let n = a.value;
			if (!n) return;
			let r = y2();
			n.contains(r) || u(n, r);
		});
		function d(e) {
			if (!n.loop && !n.trapped || l.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = y2();
			if (t && r) {
				let t = e.currentTarget, [i, a] = g8(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && x8(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && x8(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (t, n) => (P(), c(B(X), {
			ref_key: "currentRef",
			ref: i,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: d
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), C8 = "menu.itemSelect", w8 = ["Enter", " "], T8 = [
	"ArrowDown",
	"PageUp",
	"Home"
], E8 = [
	"ArrowUp",
	"PageDown",
	"End"
], D8 = [...T8, ...E8];
[...w8], [...w8];
function O8(e) {
	return e ? "open" : "closed";
}
function k8(e) {
	let { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
	return r;
}
function A8(e) {
	let t = y2();
	for (let n of e) if (n === t || (n.focus(), y2() !== t)) return;
}
function j8(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function M8(e, t) {
	return t ? j8({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function N8(e) {
	return e.pointerType === "mouse";
}
var P8 = "DialogTitle", F8 = "DialogContent";
function I8({ titleName: e = P8, contentName: t = F8, componentLink: n = "dialog.html#title", titleId: r, descriptionId: i, contentElement: a }) {
	let o = `Warning: \`${t}\` requires a \`${e}\` for the component to be accessible for screen reader users.

If you want to hide the \`${e}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://www.reka-ui.com/docs/components/${n}`, s = `Warning: Missing \`Description\` or \`aria-describedby="undefined"\` for ${t}.`;
	M(() => {
		document.getElementById(r) || console.warn(o);
		let e = a.value?.getAttribute("aria-describedby");
		i && e && (document.getElementById(i) || console.warn(s));
	});
}
var L8 = /* @__PURE__ */ g({
	__name: "DialogContentImpl",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Xb(), { forwardRef: a, currentElement: o } = Y();
		return i.titleId ||= kb(void 0, "reka-dialog-title"), i.descriptionId ||= kb(void 0, "reka-dialog-description"), M(() => {
			i.contentElement = o, y2() !== document.body && (i.triggerElement.value = y2());
		}), process.env.NODE_ENV !== "production" && I8({
			titleName: "DialogTitle",
			contentName: "DialogContent",
			componentLink: "dialog.html#title",
			titleId: i.titleId,
			descriptionId: i.descriptionId,
			contentElement: o
		}), (t, o) => (P(), c(B(S8), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: o[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: o[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [m(B(s8), O({
				id: B(i).contentId,
				ref: B(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": B(i).descriptionId,
				"aria-labelledby": B(i).titleId,
				"data-state": B(O8)(B(i).open.value)
			}, t.$attrs, {
				onDismiss: o[0] ||= (e) => B(i).onOpenChange(!1),
				onEscapeKeyDown: o[1] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: o[2] ||= (e) => r("focusOutside", e),
				onInteractOutside: o[3] ||= (e) => r("interactOutside", e),
				onPointerDownOutside: o[4] ||= (e) => r("pointerDownOutside", e)
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"as",
				"as-child",
				"present",
				"disable-outside-pointer-events",
				"aria-describedby",
				"aria-labelledby",
				"data-state"
			])]),
			_: 3
		}, 8, ["trapped", "present"]));
	}
}), R8 = /* @__PURE__ */ g({
	__name: "DialogContentModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Xb(), a = lb(r), { forwardRef: o, currentElement: l } = Y();
		Db(s(() => n.present ? l.value : void 0));
		let u = s(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return H(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (t, r) => (P(), c(L8, O({
			...u.value,
			...B(a)
		}, {
			ref: B(o),
			present: e.present,
			"trap-focus": B(i).open.value,
			"disable-outside-pointer-events": n.disableOutsidePointerEvents,
			onCloseAutoFocus: r[0] ||= (e) => {
				e.defaultPrevented || (e.preventDefault(), B(i).triggerElement.value?.focus());
			},
			onPointerDownOutside: r[1] ||= (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				(t.button === 2 || n) && e.preventDefault();
			},
			onFocusOutside: r[2] ||= (e) => {
				e.preventDefault();
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, [
			"present",
			"trap-focus",
			"disable-outside-pointer-events"
		]));
	}
}), z8 = /* @__PURE__ */ g({
	__name: "DialogContentNonModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = lb(t);
		Y();
		let i = Xb(), a = I(!1), o = I(!1), l = s(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return H(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, o.value = !1);
		}), (t, n) => (P(), c(L8, O({
			...l.value,
			...B(r)
		}, {
			present: e.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: n[0] ||= (e) => {
				e.defaultPrevented || (a.value || B(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: n[1] ||= (e) => {
				e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				B(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), B8 = /* @__PURE__ */ g({
	__name: "DialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Xb(), a = lb(r), { forwardRef: o } = Y(), l = s(() => n.forceMount || !i.unmountOnHide.value);
		return (t, r) => (P(), c(B(zb), {
			present: B(i).open.value,
			"force-mount": l.value
		}, {
			default: U(({ present: r }) => [B(i).modal.value ? Te((P(), c(R8, O({
				key: 0,
				ref: B(o),
				present: !l.value || r
			}, {
				...n,
				...B(a),
				...t.$attrs
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[be, e.forceMount || B(i).unmountOnHide.value || r]]) : Te((P(), c(z8, O({
				key: 1,
				ref: B(o),
				present: !l.value || r
			}, {
				...n,
				...B(a),
				...t.$attrs
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[be, e.forceMount || B(i).unmountOnHide.value || r]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), V8 = /* @__PURE__ */ g({
	__name: "DialogDescription",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "p"
		}
	},
	setup(e) {
		let t = e;
		Y();
		let n = Xb();
		return (e, r) => (P(), c(B(X), O(t, { id: B(n).descriptionId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), H8 = /* @__PURE__ */ g({
	__name: "DialogOverlayImpl",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = Xb(), r = R2(t.present);
		return H(() => t.present, (e) => r.value = e), Y(), (t, r) => (P(), c(B(X), {
			as: e.as,
			"as-child": e.asChild,
			"data-state": B(n).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: r[0] ||= Oe(() => {}, [
				"left",
				"self",
				"prevent"
			])
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state"
		]));
	}
}), U8 = /* @__PURE__ */ g({
	__name: "DialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = Xb(), { forwardRef: r } = Y(), i = s(() => t.forceMount || !n.unmountOnHide.value);
		return (t, a) => B(n)?.modal.value ? (P(), c(B(zb), {
			key: 0,
			present: B(n).open.value,
			"force-mount": i.value
		}, {
			default: U(({ present: a }) => [Te(m(H8, O(t.$attrs, {
				ref: B(r),
				as: e.as,
				"as-child": e.asChild,
				present: !i.value || a
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"present"
			]), [[be, e.forceMount || B(n).unmountOnHide.value || a]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : l("v-if", !0);
	}
}), W8 = /* @__PURE__ */ g({
	__name: "Teleport",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = D2({}), r = s(() => t.to ?? n.teleportTo?.value ?? "body"), a = fa();
		return (t, n) => B(a) || e.forceMount ? (P(), c(i, {
			key: 0,
			to: r.value,
			disabled: e.disabled,
			defer: e.defer
		}, [R(t.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : l("v-if", !0);
	}
}), G8 = /* @__PURE__ */ g({
	__name: "DialogPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(W8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), K8 = /* @__PURE__ */ g({
	__name: "DialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "h2"
		}
	},
	setup(e) {
		let t = e, n = Xb();
		return Y(), (e, r) => (P(), c(B(X), O(t, { id: B(n).titleId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), q8 = /* @__PURE__ */ g({
	__name: "DialogTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = Xb(), { forwardRef: r, currentElement: i } = Y();
		return n.contentId ||= kb(void 0, "reka-dialog-content"), M(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (P(), c(B(X), O(t, {
			ref: B(r),
			type: e.as === "button" ? "button" : void 0,
			"aria-haspopup": "dialog",
			"aria-expanded": B(n).open.value || !1,
			"aria-controls": B(n).open.value ? B(n).contentId : void 0,
			"data-state": B(n).open.value ? "open" : "closed",
			onClick: B(n).onOpenToggle
		}), {
			default: U(() => [R(i.$slots, "default")]),
			_: 3
		}, 16, [
			"type",
			"aria-expanded",
			"aria-controls",
			"data-state",
			"onClick"
		]));
	}
}), J8 = /* @__PURE__ */ g({
	__name: "AlertDialogAction",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (P(), c(B($b), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [Y8, X8] = /*#__PURE__*/ J("AlertDialogContent"), Z8 = /* @__PURE__ */ g({
	__name: "AlertDialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = lb(t);
		Y();
		let i = I();
		return X8({ onCancelElementChange: (e) => {
			i.value = e;
		} }), (e, t) => (P(), c(B(B8), O({
			...n,
			...B(r)
		}, {
			role: "alertdialog",
			onPointerDownOutside: t[0] ||= Oe(() => {}, ["prevent"]),
			onInteractOutside: t[1] ||= Oe(() => {}, ["prevent"]),
			onOpenAutoFocus: t[2] ||= () => {
				k(() => {
					i.value?.focus({ preventScroll: !0 });
				});
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Q8 = /* @__PURE__ */ g({
	__name: "AlertDialogCancel",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = Y8(), { forwardRef: r, currentElement: i } = Y();
		return M(() => {
			n.onCancelElementChange(i.value);
		}), (e, n) => (P(), c(B($b), O(t, { ref: B(r) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), $8 = /* @__PURE__ */ g({
	__name: "AlertDialogDescription",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "p"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (P(), c(B(V8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ex = /* @__PURE__ */ g({
	__name: "AlertDialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (P(), c(B(U8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), tx = /* @__PURE__ */ g({
	__name: "AlertDialogPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(W8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), nx = /* @__PURE__ */ g({
	__name: "AlertDialogRoot",
	props: {
		open: {
			type: Boolean,
			required: !1
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		return Y(), (e, t) => (P(), c(B(Qb), O(B(n), { modal: !0 }), {
			default: U((t) => [R(e.$slots, "default", j(b(t)))]),
			_: 3
		}, 16));
	}
}), rx = /* @__PURE__ */ g({
	__name: "AlertDialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "h2"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (P(), c(B(K8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ix = /* @__PURE__ */ g({
	__name: "AlertDialogTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (P(), c(B(q8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ax = "data-reka-collection-item";
function ox(e = {}) {
	let { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`, i;
	if (n) {
		let e = I(/* @__PURE__ */ new Map());
		i = {
			collectionRef: I(),
			itemMap: e
		}, F(r, i);
	} else i = C(r);
	let a = (e, t = !1) => {
		if (!i.collectionRef.value) return;
		let n = i.itemMap.value.get(e);
		return n && (t || n.ref.dataset.disabled !== "") ? n : void 0;
	}, o = (e = !1) => {
		let t = i.collectionRef.value;
		if (!t) return [];
		let n = Array.from(t.querySelectorAll(`[${ax}]`)), r = new Map(n.map((e, t) => [e, t])), a = Array.from(i.itemMap.value.values()).sort((e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1));
		return e ? a : a.filter((e) => e.ref.dataset.disabled !== "");
	}, c = /*#__PURE__*/ g({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = Hb();
			return H(a, () => {
				i.collectionRef.value = a.value;
			}), () => x(Bb, {
				ref: r,
				...n
			}, t);
		}
	}), l = /*#__PURE__*/ g({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = Hb();
			return xe((t) => {
				if (a.value) {
					let n = E(a.value);
					i.itemMap.value.set(n, {
						ref: a.value,
						value: e.value
					}), t(() => i.itemMap.value.delete(n));
				}
			}), () => x(Bb, {
				...n,
				[ax]: "",
				ref: r
			}, t);
		}
	});
	return {
		getItems: o,
		getItem: a,
		reactiveItems: s(() => Array.from(i.itemMap.value.values())),
		itemMapSize: s(() => i.itemMap.value.size),
		CollectionSlot: c,
		CollectionItem: l
	};
}
var sx = /* @__PURE__ */ g({
	__name: "VisuallyHidden",
	props: {
		feature: {
			type: String,
			required: !1,
			default: "focusable"
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(X), {
			as: e.as,
			"as-child": e.asChild,
			"aria-hidden": e.feature === "fully-hidden" ? "true" : void 0,
			"data-hidden": e.feature === "fully-hidden" ? "" : void 0,
			tabindex: e.feature === "fully-hidden" ? "-1" : void 0,
			style: {
				position: "absolute",
				border: 0,
				width: "1px",
				height: "1px",
				padding: 0,
				margin: "-1px",
				overflow: "hidden",
				clip: "rect(0, 0, 0, 0)",
				clipPath: "inset(50%)",
				whiteSpace: "nowrap",
				wordWrap: "normal",
				top: "-1px",
				left: "-1px"
			}
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-hidden",
			"data-hidden",
			"tabindex"
		]));
	}
}), cx = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInputBubble",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(e) {
		let t = e, { primitiveElement: n, currentElement: r } = Hb(), i = s(() => t.checked ?? t.value);
		return H(i, (e, t) => {
			if (!r.value) return;
			let n = r.value, i = window.HTMLInputElement.prototype, a = Object.getOwnPropertyDescriptor(i, "value").set;
			if (a && e !== t) {
				let t = new Event("input", { bubbles: !0 }), r = new Event("change", { bubbles: !0 });
				a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r);
			}
		}), (e, r) => (P(), c(sx, O({
			ref_key: "primitiveElement",
			ref: n
		}, {
			...t,
			...e.$attrs
		}, { as: "input" }), null, 16));
	}
}), lx = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(e) {
		let t = e, n = s(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), i = s(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
			name: t.name,
			value: t.value
		}] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((e, n) => typeof e == "object" ? Object.entries(e).map(([e, r]) => ({
			name: `${t.name}[${n}][${e}]`,
			value: r
		})) : {
			name: `${t.name}[${n}]`,
			value: e
		}) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([e, n]) => ({
			name: `${t.name}[${e}]`,
			value: n
		})) : []);
		return (a, o) => (P(), u(r, null, [l(" We render single input if it's required "), n.value ? (P(), c(cx, O({ key: e.name }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"])) : (P(!0), u(r, { key: 1 }, L(i.value, (e) => (P(), c(cx, O({ key: e.name }, { ref_for: !0 }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"]))), 128))], 2112));
	}
});
function ux(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => dx(e, t, n)) : dx(e, t, n);
}
function dx(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : g2(e, t);
}
var fx = "rovingFocusGroup.onEntryFocus", px = {
	bubbles: !1,
	cancelable: !0
}, mx = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function hx(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function gx(e, t, n) {
	let r = hx(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return mx[r];
}
function _x(e, t = !1) {
	let n = y2();
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), y2() !== n)) return;
}
function vx(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var [yx, bx] = /*#__PURE__*/ J("ListboxRoot"), [xx, Sx] = /*#__PURE__*/ J("ListboxHighlightScroll"), Cx = /* @__PURE__ */ g({
	__name: "ListboxRoot",
	props: {
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: "vertical"
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		selectionBehavior: {
			type: String,
			required: !1,
			default: "toggle"
		},
		highlightOnHover: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"entryFocus",
		"leave"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { multiple: a, highlightOnHover: o, loop: s, orientation: u, disabled: d, selectionBehavior: f, dir: p } = he(r), { getItems: m, getItem: h } = ox({ isProvider: !0 }), { handleTypeaheadSearch: g } = Pb(), { primitiveElement: _, currentElement: v } = Hb(), y = Ab(), b = cb(p), x = xx(null);
		Sx({
			suppressHighlightScroll: I(!1),
			onHighlightScrollRequest: () => {}
		});
		let S = mb(v), C = I(), w = I(!1), T = I(!0), E = Ca(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		});
		function ee(e) {
			if (w.value = !0, r.multiple) {
				let t = Array.isArray(E.value) ? [...E.value] : [], n = t.findIndex((t) => dx(t, e, r.by));
				r.selectionBehavior === "toggle" ? (n === -1 ? t.push(e) : t.splice(n, 1), E.value = t) : (E.value = [e], C.value = e);
			} else r.selectionBehavior === "toggle" && dx(E.value, e, r.by) ? E.value = void 0 : E.value = e;
			setTimeout(() => {
				w.value = !1;
			}, 1);
		}
		let D = I(null), O = I(null), A = I(!1), j = I(!1), te = Mi(), ne = Mi(), M = Mi();
		function N() {
			return m().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
		}
		function re(e, t = !0, n) {
			if (!e) return;
			D.value = e;
			let r = x?.suppressHighlightScroll.value ?? !1;
			(n ?? T.value) && (r ? D.value.focus({ preventScroll: !0 }) : D.value.focus()), r ? x?.onHighlightScrollRequest(t ? () => {
				let e = D.value;
				e?.isConnected && e.scrollIntoView({ block: "nearest" });
			} : void 0) : t && D.value.scrollIntoView({ block: "nearest" });
			let a = h(e);
			i("highlight", a);
		}
		function ie(e) {
			if (A.value) M.trigger(e);
			else {
				let t = m().find((t) => dx(t.value, e, r.by));
				t && (D.value = t.ref, re(t.ref));
			}
		}
		function ae(e) {
			if (D.value && D.value.isConnected) {
				if (e.ctrlKey || e.metaKey || e.altKey) return;
				e.preventDefault(), e.stopPropagation(), j.value || D.value.click();
			}
		}
		function F(e) {
			if (T.value) {
				if (w.value = !0, A.value) ne.trigger(e);
				else {
					let t = e.altKey || e.ctrlKey || e.metaKey;
					if (t && e.key === "a" && a.value) {
						let t = m(), n = t.map((e) => e.value);
						E.value = [...n], e.preventDefault();
						let r = t.at(-1);
						r && re(r.ref);
					} else if (!t) {
						let t = g(e.key, m());
						t && re(t);
					}
				}
				setTimeout(() => {
					w.value = !1;
				}, 1);
			}
		}
		function oe() {
			j.value = !0;
		}
		function se() {
			k(() => {
				j.value = !1;
			});
		}
		function L() {
			k(() => {
				de(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function ce(e) {
			let t = D.value;
			t?.isConnected && (O.value = t), D.value = null, i("leave", e);
		}
		function le(e) {
			let t = new CustomEvent("listbox.entryFocus", {
				bubbles: !1,
				cancelable: !0
			});
			e.currentTarget?.dispatchEvent(t), i("entryFocus", t), t.defaultPrevented || (O.value ? re(O.value) : re(N()?.[0]));
		}
		function ue(e) {
			let t = m(!0).map((e) => e.ref), n = e === "next" ? t.at(-1) : t[0];
			if (!n) return !1;
			let r = Number(n.getAttribute("aria-posinset")), i = Number(n.getAttribute("aria-setsize"));
			return e === "next" ? r === i : r === 1;
		}
		function de(e) {
			let t = gx(e, u.value, b.value);
			if (!t) return;
			let n = N();
			if (D.value) {
				if (t === "last") n.reverse();
				else if (t === "prev" || t === "next") {
					t === "prev" && n.reverse();
					let r = n.indexOf(D.value), i = s.value && r === n.length - 1;
					if (i && A.value) {
						if (ue(t)) {
							let n = t === "next" ? y.HOME : y.END;
							return ne.trigger(new KeyboardEvent("keydown", {
								key: n,
								shiftKey: e.shiftKey
							}));
						}
						n = [];
					} else n = i ? n.slice(0, 1) : n.slice(r + 1);
				}
				z(e, n[0]);
			}
			if (n.length) {
				let e = !D.value && t === "prev" ? n.length - 1 : 0;
				re(n[e]);
			}
			if (A.value) return ne.trigger(e);
		}
		function z(e, t) {
			if (!A.value && r.selectionBehavior === "replace" && a.value && Array.isArray(E.value) && (!e.altKey && !e.ctrlKey && !e.metaKey || e.shiftKey) && e.shiftKey) {
				let n = m().filter((e) => e.ref.dataset.disabled !== ""), r = n.find((e) => e.ref === t)?.value;
				if (e.key === y.END ? r = n.at(-1)?.value : e.key === y.HOME && (r = n[0]?.value), !r || !C.value) return;
				let i = _2(n.map((e) => e.value), C.value, r);
				E.value = i;
			}
		}
		async function fe(e, t = !0) {
			if (Ii) {
				if (await k(), A.value) te.trigger({
					event: e,
					scroll: t
				});
				else {
					let e = N(), n = e.find((e) => e.dataset.state === "checked"), r = t ? void 0 : !1;
					n ? re(n, t, r) : e.length && re(e[0], t, r);
				}
			}
		}
		let pe = !1;
		return H(E, () => {
			if (!w.value) {
				let e = pe;
				pe = !0, k(() => {
					fe(void 0, e);
				});
			}
		}, {
			immediate: !0,
			deep: !0
		}), t({
			highlightedElement: D,
			highlightItem: ie,
			highlightFirstItem: L,
			highlightSelected: fe,
			getItems: m
		}), bx({
			modelValue: E,
			onValueChange: ee,
			multiple: a,
			orientation: u,
			dir: b,
			disabled: d,
			highlightOnHover: o,
			loop: s,
			highlightedElement: D,
			isVirtual: A,
			virtualFocusHook: te,
			virtualKeydownHook: ne,
			virtualHighlightHook: M,
			by: r.by,
			firstValue: C,
			selectionBehavior: f,
			focusable: T,
			onLeave: ce,
			onEnter: le,
			changeHighlight: re,
			onKeydownEnter: ae,
			onKeydownNavigation: de,
			onKeydownTypeAhead: F,
			onCompositionStart: oe,
			onCompositionEnd: se,
			highlightFirstItem: L
		}), (t, n) => (P(), c(B(X), {
			ref_key: "primitiveElement",
			ref: _,
			as: e.as,
			"as-child": e.asChild,
			dir: B(b),
			"data-disabled": B(d) ? "" : void 0,
			onPointerleave: ce,
			onFocusout: n[0] ||= async (e) => {
				let t = e.relatedTarget || e.target;
				await k(), D.value && B(v) && !B(v).contains(t) && ce(e);
			}
		}, {
			default: U(() => [R(t.$slots, "default", { modelValue: B(E) }), B(S) && e.name ? (P(), c(B(lx), {
				key: 0,
				name: e.name,
				value: B(E),
				disabled: B(d),
				required: e.required
			}, null, 8, [
				"name",
				"value",
				"disabled",
				"required"
			])) : l("v-if", !0)]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"dir",
			"data-disabled"
		]));
	}
}), wx = /* @__PURE__ */ g({
	__name: "ListboxContent",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { CollectionSlot: t } = ox(), n = yx(), r = ta(!1, 10);
		return (i, a) => (P(), c(B(t), null, {
			default: U(() => [m(B(X), {
				role: "listbox",
				as: e.as,
				"as-child": e.asChild,
				tabindex: B(n).focusable.value ? B(n).highlightedElement.value ? "-1" : "0" : "-1",
				"aria-orientation": B(n).orientation.value,
				"aria-multiselectable": !!B(n).multiple.value,
				"data-orientation": B(n).orientation.value,
				onMousedown: a[0] ||= Oe((e) => r.value = !0, ["left"]),
				onFocus: a[1] ||= (e) => {
					B(r) || B(n).onEnter(e);
				},
				onKeydown: [
					a[2] ||= Ee((e) => {
						(B(n).orientation.value !== "vertical" || e.key !== "ArrowLeft" && e.key !== "ArrowRight") && (B(n).orientation.value !== "horizontal" || e.key !== "ArrowUp" && e.key !== "ArrowDown") && (e.preventDefault(), B(n).focusable.value && B(n).onKeydownNavigation(e));
					}, [
						"down",
						"up",
						"left",
						"right",
						"home",
						"end"
					]),
					Ee(B(n).onKeydownEnter, ["enter"]),
					B(n).onKeydownTypeAhead
				]
			}, {
				default: U(() => [R(i.$slots, "default")]),
				_: 3
			}, 8, [
				"as",
				"as-child",
				"tabindex",
				"aria-orientation",
				"aria-multiselectable",
				"data-orientation",
				"onKeydown"
			])]),
			_: 3
		}));
	}
}), Tx = /* @__PURE__ */ g({
	__name: "ListboxFilter",
	props: {
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = Ca(n, "modelValue", t, {
			defaultValue: "",
			passive: n.modelValue === void 0
		}), i = yx(), { primitiveElement: a, currentElement: o } = Hb(), l = s(() => n.disabled || i.disabled.value || !1), u = I();
		Ce(() => u.value = i.highlightedElement.value?.id), M(() => {
			i.focusable.value = !1, setTimeout(() => {
				n.autoFocus && o.value?.focus();
			}, 1);
		}), ie(() => {
			i.focusable.value = !0;
		});
		let { isComposing: d, shouldDeferInput: f, handleCompositionStart: p, handleCompositionUpdate: m, handleCompositionEnd: h } = ob((e) => {
			r.value = e.target.value, i.onCompositionEnd(), i.highlightFirstItem();
		});
		function g() {
			i.onCompositionStart(), p();
		}
		function _(e) {
			f.value || (r.value = e.target.value, i.highlightFirstItem());
		}
		function v(e) {
			d.value || (e.preventDefault(), i.onKeydownNavigation(e));
		}
		function y(e) {
			d.value || i.onKeydownEnter(e);
		}
		return (t, n) => (P(), c(B(X), {
			ref_key: "primitiveElement",
			ref: a,
			as: e.as,
			"as-child": e.asChild,
			value: B(r),
			disabled: l.value ? "" : void 0,
			"data-disabled": l.value ? "" : void 0,
			"aria-disabled": l.value ?? void 0,
			"aria-activedescendant": u.value,
			type: "text",
			onKeydown: [Ee(v, [
				"down",
				"up",
				"home",
				"end"
			]), Ee(y, ["enter"])],
			onInput: _,
			onCompositionstart: g,
			onCompositionupdate: B(m),
			onCompositionend: B(h)
		}, {
			default: U(() => [R(t.$slots, "default", { modelValue: B(r) })]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"value",
			"disabled",
			"data-disabled",
			"aria-disabled",
			"aria-activedescendant",
			"onCompositionupdate",
			"onCompositionend"
		]));
	}
}), [Ex, Dx] = /*#__PURE__*/ J("ListboxGroup"), Ox = /* @__PURE__ */ g({
	__name: "ListboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = kb(void 0, "reka-listbox-group");
		return Dx({ id: n }), (e, r) => (P(), c(B(X), O({ role: "group" }, t, { "aria-labelledby": B(n) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), kx = "listbox.select", [Ax, jx] = /*#__PURE__*/ J("ListboxItem"), Mx = /* @__PURE__ */ g({
	__name: "ListboxItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = kb(void 0, "reka-listbox-item"), { CollectionItem: a } = ox(), { forwardRef: o, currentElement: l } = Y(), u = yx(), d = s(() => l.value != null && l.value === u.highlightedElement.value), f = s(() => ux(u.modelValue.value, n.value, u.by)), p = s(() => u.disabled.value || n.disabled);
		async function h(e) {
			r("select", e), e?.defaultPrevented || !p.value && e && (u.onValueChange(n.value), u.changeHighlight(l.value));
		}
		function g(e) {
			b2(kx, h, {
				originalEvent: e,
				value: n.value
			});
		}
		return jx({ isSelected: f }), (t, n) => (P(), c(B(a), { value: e.value }, {
			default: U(() => [De([
				d.value,
				f.value,
				p.value,
				B(u).focusable.value,
				...Object.entries(t.$attrs).flat()
			], () => m(B(X), O({ id: B(i) }, t.$attrs, {
				ref: B(o),
				role: "option",
				tabindex: B(u).focusable.value ? d.value ? "0" : "-1" : -1,
				"aria-selected": f.value,
				as: e.as,
				"as-child": e.asChild,
				disabled: p.value ? "" : void 0,
				"data-disabled": p.value ? "" : void 0,
				"data-highlighted": d.value ? "" : void 0,
				"data-state": f.value ? "checked" : "unchecked",
				onClick: g,
				onKeydown: Ee(Oe(g, ["prevent"]), ["space"]),
				onPointermove: n[0] ||= () => {
					B(u).highlightedElement.value !== B(l) && B(u).highlightOnHover.value && B(u).changeHighlight(B(l), !1, !1);
				}
			}), {
				default: U(() => [R(t.$slots, "default", { selected: f.value })]),
				_: 3
			}, 16, [
				"id",
				"tabindex",
				"aria-selected",
				"as",
				"as-child",
				"disabled",
				"data-disabled",
				"data-highlighted",
				"data-state",
				"onKeydown"
			]), n, 1)]),
			_: 3
		}, 8, ["value"]));
	}
}), Nx = /* @__PURE__ */ g({
	__name: "ListboxItemIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let { forwardRef: t } = Y(), n = Ax();
		return (r, i) => (P(), c(B(zb), { present: e.forceMount || B(n).isSelected.value }, {
			default: U(() => [m(B(X), {
				ref: B(t),
				"aria-hidden": "true",
				"data-state": B(n).isSelected.value ? "checked" : "unchecked",
				as: e.as,
				"as-child": e.asChild
			}, {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 8, [
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), [Px, Fx] = /*#__PURE__*/ J("PopperRoot"), Ix = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(e) {
		let t = I();
		return Fx({
			anchor: t,
			onAnchorChange: (e) => t.value = e
		}), (e, t) => R(e.$slots, "default");
	}
}), Lx = /* @__PURE__ */ g({
	__name: "PopperAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = Px();
		return Se(() => {
			i.onAnchorChange(t.reference ?? r.value);
		}), (t, r) => (P(), c(B(X), {
			ref: B(n),
			as: e.as,
			"as-child": e.asChild
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
});
function Rx(e) {
	return e !== null;
}
function zx(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Bx(n), u = {
				start: e.dir === "rtl" ? "100%" : "0%",
				center: "50%",
				end: e.dir === "rtl" ? "0%" : "100%"
			}[l], d = {
				start: "0%",
				center: "50%",
				end: "100%"
			}[l], f = (i.arrow?.x ?? 0) + o / 2, p = (i.arrow?.y ?? 0) + s / 2, m = "", h = "";
			return c === "bottom" ? (m = a ? u : `${f}px`, h = `${-s}px`) : c === "top" ? (m = a ? u : `${f}px`, h = `${r.floating.height + s}px`) : c === "right" ? (m = `${-s}px`, h = a ? d : `${p}px`) : c === "left" && (m = `${r.floating.width + s}px`, h = a ? d : `${p}px`), { data: {
				x: m,
				y: h
			} };
		}
	};
}
function Bx(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
var Vx = [
	"top",
	"right",
	"bottom",
	"left"
], Hx = Math.min, Ux = Math.max, Wx = Math.round, Gx = Math.floor, Kx = (e) => ({
	x: e,
	y: e
}), qx = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Jx(e, t, n) {
	return Ux(e, Hx(t, n));
}
function Yx(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Xx(e) {
	return e.split("-")[0];
}
function Zx(e) {
	return e.split("-")[1];
}
function Qx(e) {
	return e === "x" ? "y" : "x";
}
function $x(e) {
	return e === "y" ? "height" : "width";
}
function e5(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function t5(e) {
	return Qx(e5(e));
}
function n5(e, t, n) {
	n === void 0 && (n = !1);
	let r = Zx(e), i = t5(e), a = $x(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = d5(o)), [o, d5(o)];
}
function r5(e) {
	let t = d5(e);
	return [
		i5(e),
		t,
		i5(t)
	];
}
function i5(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var a5 = ["left", "right"], o5 = ["right", "left"], s5 = ["top", "bottom"], c5 = ["bottom", "top"];
function l5(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? o5 : a5 : t ? a5 : o5;
		case "left":
		case "right": return t ? s5 : c5;
		default: return [];
	}
}
function u5(e, t, n, r) {
	let i = Zx(e), a = l5(Xx(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(i5)))), a;
}
function d5(e) {
	let t = Xx(e);
	return qx[t] + e.slice(t.length);
}
function f5(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function p5(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : f5(e);
}
function m5(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
function h5(e, t, n) {
	let { reference: r, floating: i } = e, a = e5(t), o = t5(t), s = $x(o), c = Xx(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = Zx(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function g5(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Yx(t, e), p = p5(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = m5(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = m5(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var _5 = 50, v5 = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: g5
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = h5(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < _5 && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = h5(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, y5 = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Yx(e, t) || {};
		if (l == null) return {};
		let d = p5(u), f = {
			x: n,
			y: r
		}, p = t5(i), m = $x(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		C && await (o.isElement == null ? void 0 : o.isElement(S)) || (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = Hx(d[_], T), ee = Hx(d[v], T), D = C - h[m] - ee, O = C / 2 - h[m] / 2 + w, k = Jx(E, O, D), A = !c.arrow && Zx(i) != null && O !== k && a.reference[m] / 2 - (O < E ? E : ee) - h[m] / 2 < 0, j = A ? O < E ? O - E : O - D : 0;
		return {
			[p]: f[p] + j,
			data: {
				[p]: k,
				centerOffset: O - k - j,
				...A && { alignmentOffset: j }
			},
			reset: A
		};
	}
}), b5 = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Yx(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Xx(r), _ = e5(o), v = Xx(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [d5(o)] : r5(o)), x = p !== "none";
			!d && x && b.push(...u5(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = n5(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === e5(t) || T.every((e) => e5(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = e5(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function x5(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function S5(e) {
	return Vx.some((t) => e[t] >= 0);
}
var C5 = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = Yx(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = x5(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: S5(e)
					} };
				}
				case "escaped": {
					let e = x5(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: S5(e)
					} };
				}
				default: return {};
			}
		}
	};
}, w5 = /*#__PURE__*/ new Set(["left", "top"]);
async function T5(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Xx(n), s = Zx(n), c = e5(n) === "y", l = w5.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Yx(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var E5 = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await T5(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, D5 = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = Yx(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = e5(i), p = Qx(f), m = u[p], h = u[f], g = (e, t) => Jx(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, O5 = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Yx(e, t), u = {
				x: n,
				y: r
			}, d = e5(i), f = Qx(d), p = u[f], m = u[d], h = Yx(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = w5.has(Xx(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, k5 = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = Yx(e, t), c = await i.detectOverflow(t, s), l = Xx(n), u = Zx(n), d = e5(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = Hx(p - c[m], g), y = Hx(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * Ux(c.left, c.right) : S = p - 2 * Ux(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
function A5() {
	return typeof window < "u";
}
function j5(e) {
	return P5(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function M5(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function N5(e) {
	return ((P5(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function P5(e) {
	return A5() ? e instanceof Node || e instanceof M5(e).Node : !1;
}
function F5(e) {
	return A5() ? e instanceof Element || e instanceof M5(e).Element : !1;
}
function I5(e) {
	return A5() ? e instanceof HTMLElement || e instanceof M5(e).HTMLElement : !1;
}
function L5(e) {
	return !A5() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof M5(e).ShadowRoot;
}
function R5(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Y5(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function z5(e) {
	return /^(table|td|th)$/.test(j5(e));
}
function B5(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var V5 = /transform|translate|scale|rotate|perspective|filter/, H5 = /paint|layout|strict|content/, U5 = (e) => !!e && e !== "none", W5;
function G5(e) {
	let t = F5(e) ? Y5(e) : e;
	return U5(t.transform) || U5(t.translate) || U5(t.scale) || U5(t.rotate) || U5(t.perspective) || !q5() && (U5(t.backdropFilter) || U5(t.filter)) || V5.test(t.willChange || "") || H5.test(t.contain || "");
}
function K5(e) {
	let t = Z5(e);
	for (; I5(t) && !J5(t);) {
		if (G5(t)) return t;
		if (B5(t)) return null;
		t = Z5(t);
	}
	return null;
}
function q5() {
	return W5 ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), W5;
}
function J5(e) {
	return /^(html|body|#document)$/.test(j5(e));
}
function Y5(e) {
	return M5(e).getComputedStyle(e);
}
function X5(e) {
	return F5(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Z5(e) {
	if (j5(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || L5(e) && e.host || N5(e);
	return L5(t) ? t.host : t;
}
function Q5(e) {
	let t = Z5(e);
	return J5(t) ? (e.ownerDocument || e).body : I5(t) && R5(t) ? t : Q5(t);
}
function $5(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Q5(e), i = r === e.ownerDocument?.body, a = M5(r);
	if (i) {
		let e = e7(a);
		return t.concat(a, a.visualViewport || [], R5(r) ? r : [], e && n ? $5(e) : []);
	}
	return t.concat(r, $5(r, [], n));
}
function e7(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function t7(e) {
	let t = Y5(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = I5(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = Wx(n) !== a || Wx(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function n7(e) {
	return F5(e) ? e : e.contextElement;
}
function r7(e) {
	let t = n7(e);
	if (!I5(t)) return Kx(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = t7(t), o = (a ? Wx(n.width) : n.width) / r, s = (a ? Wx(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var i7 = /*#__PURE__*/ Kx(0);
function a7(e) {
	let t = M5(e);
	return !q5() || !t.visualViewport ? i7 : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function o7(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === M5(e);
}
function s7(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = n7(e), o = Kx(1);
	t && (r ? F5(r) && (o = r7(r)) : o = r7(e));
	let s = o7(a, n, r) ? a7(a) : Kx(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = M5(a), t = F5(r) ? M5(r) : r, n = e, i = e7(n);
		for (; i && t !== n;) {
			let e = r7(i), t = i.getBoundingClientRect(), r = Y5(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = M5(i), i = e7(n);
		}
	}
	return m5({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function c7(e, t) {
	let n = X5(e).scrollLeft;
	return t ? t.left + n : s7(N5(e)).left + n;
}
function l7(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - c7(e, n),
		y: n.top + t.scrollTop
	};
}
function u7(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = N5(r), s = t ? B5(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Kx(1), u = Kx(0), d = I5(r);
	if ((d || !a) && ((j5(r) !== "body" || R5(o)) && (c = X5(r)), d)) {
		let e = s7(r);
		l = r7(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? l7(o, c) : Kx(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function d7(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function f7(e) {
	let t = X5(e), n = e.ownerDocument.body, r = Ux(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = Ux(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + c7(e), o = -t.scrollTop;
	return Y5(n).direction === "rtl" && (a += Ux(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var p7 = 25;
function m7(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = M5(e), a = N5(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !q5() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (c7(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= p7 && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function h7(e, t) {
	let n = s7(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = r7(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function g7(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = m7(e, n, t);
	else if (t === "document") r = f7(N5(e));
	else if (F5(t)) r = h7(t, n);
	else {
		let n = a7(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return m5(r);
}
function _7(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = $5(e, [], !1).filter((e) => F5(e) && j5(e) !== "body"), i = null, a = Y5(e).position === "fixed", o = a ? Z5(e) : e;
	for (; F5(o) && !J5(o);) {
		let e = Y5(o), t = G5(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Z5(o);
	}
	return t.set(e, r), r;
}
function v7(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? B5(t) ? [] : _7(t, this._c) : [].concat(n), r], o = g7(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = g7(t, a[e], i);
		s = Ux(n.top, s), c = Hx(n.right, c), l = Hx(n.bottom, l), u = Ux(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function y7(e) {
	let { width: t, height: n } = t7(e);
	return {
		width: t,
		height: n
	};
}
function b7(e, t, n) {
	let r = I5(t), i = N5(t), a = n === "fixed", o = s7(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Kx(0);
	if ((r || !a) && ((j5(t) !== "body" || R5(i)) && (s = X5(t)), r)) {
		let e = s7(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = c7(i));
	let l = i && !r && !a ? l7(i, s) : Kx(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function x7(e) {
	return Y5(e).position === "static";
}
function S7(e, t) {
	if (!I5(e) || Y5(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return N5(e) === n && (n = n.ownerDocument.body), n;
}
function C7(e, t) {
	let n = M5(e);
	if (B5(e)) return n;
	if (!I5(e)) {
		let t = Z5(e);
		for (; t && !J5(t);) {
			if (F5(t) && !x7(t)) return t;
			t = Z5(t);
		}
		return n;
	}
	let r = S7(e, t);
	for (; r && z5(r) && x7(r);) r = S7(r, t);
	return r && J5(r) && x7(r) && !G5(r) ? n : r || K5(e) || n;
}
var w7 = async function(e) {
	let t = this.getOffsetParent || C7, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: b7(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function T7(e) {
	return Y5(e).direction === "rtl";
}
var E7 = {
	convertOffsetParentRelativeRectToViewportRelativeRect: u7,
	getDocumentElement: N5,
	getClippingRect: v7,
	getOffsetParent: C7,
	getElementRects: w7,
	getClientRects: d7,
	getDimensions: y7,
	getScale: r7,
	isElement: F5,
	isRTL: T7
};
function D7(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function O7(e, t, n) {
	let r = null, i, a = N5(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = Gx(d), h = Gx(a.clientWidth - (u + f)), g = Gx(a.clientHeight - (d + p)), _ = Gx(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Ux(0, Hx(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!D7(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = M5(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function k7(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = n7(e), u = i || a ? [...l ? $5(l) : [], ...t ? $5(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? O7(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? s7(e) : null;
	c && g();
	function g() {
		let t = s7(e);
		h && !D7(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var A7 = E5, j7 = D5, M7 = b5, N7 = k5, P7 = C5, F7 = y5, I7 = O5, L7 = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...E7,
		...i.platform,
		_c: r
	};
	return v5(e, t, {
		...i,
		platform: a
	});
};
function R7(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function z7(e) {
	if (R7(e)) {
		let t = e.$el;
		return P5(t) && j5(t) === "#comment" ? null : t;
	}
	return e;
}
function B7(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = z7(ge(e.element));
			return n == null ? {} : F7({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function V7(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function H7(e, t) {
	let n = V7(e);
	return Math.round(t * n) / n;
}
function U7(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = s(() => ge(n.open) ?? !0), a = s(() => ge(n.middleware)), o = s(() => ge(n.placement) ?? "bottom"), c = s(() => ge(n.strategy) ?? "absolute"), l = s(() => ge(n.transform) ?? !0), u = s(() => z7(e.value)), d = s(() => z7(t.value)), f = I(0), p = I(0), m = I(c.value), h = I(o.value), g = de({}), _ = I(!1), v = s(() => {
		let e = {
			position: m.value,
			left: "0",
			top: "0"
		};
		if (!d.value) return e;
		let t = H7(d.value, f.value), n = H7(d.value, p.value);
		return l.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...V7(d.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: m.value,
			left: t + "px",
			top: n + "px"
		};
	}), b;
	function x() {
		if (u.value == null || d.value == null) return;
		let e = i.value;
		L7(u.value, d.value, {
			middleware: a.value,
			placement: o.value,
			strategy: c.value
		}).then((t) => {
			f.value = t.x, p.value = t.y, m.value = t.strategy, h.value = t.placement, g.value = t.middlewareData, _.value = e !== !1;
		});
	}
	function S() {
		typeof b == "function" && (b(), b = void 0);
	}
	function C() {
		S(), r === void 0 ? x() : u.value != null && d.value != null && (b = r(u.value, d.value, x));
	}
	function w() {
		i.value || (_.value = !1);
	}
	return H([
		a,
		o,
		c,
		i
	], x, { flush: "sync" }), H([u, d], C, { flush: "sync" }), H(i, w, { flush: "sync" }), y() && N(S), {
		x: ue(f),
		y: ue(p),
		strategy: ue(m),
		placement: ue(h),
		middlewareData: ue(g),
		isPositioned: ue(_),
		floatingStyles: v,
		update: x
	};
}
var W7 = ["dir"], G7 = {
	side: "bottom",
	sideOffset: 0,
	sideFlip: !0,
	align: "center",
	alignOffset: 0,
	alignFlip: !0,
	arrowPadding: 0,
	hideShiftedArrow: !0,
	avoidCollisions: !0,
	collisionBoundary: () => [],
	collisionPadding: 0,
	sticky: "partial",
	hideWhenDetached: !1,
	positionStrategy: "fixed",
	updatePositionStrategy: "optimized",
	prioritizePosition: !1
}, [K7, q7] = /*#__PURE__*/ J("PopperContent"), J7 = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: /* @__PURE__ */ ee({
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...G7 }),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Px(), { forwardRef: a, currentElement: o } = Y(), l = cb(s(() => n.dir)), d = I(), f = I(), { width: p, height: m } = Mb(f), h = s(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), g = s(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), _ = s(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), v = s(() => ({
			padding: g.value,
			boundary: _.value.filter(Rx),
			altBoundary: _.value.length > 0
		})), y = s(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip
		})), b = s(() => [
			A7({
				mainAxis: n.sideOffset + m.value,
				alignmentAxis: n.alignOffset
			}),
			n.prioritizePosition && n.avoidCollisions && M7({
				...v.value,
				...y.value
			}),
			n.avoidCollisions && j7({
				mainAxis: !0,
				crossAxis: !!n.prioritizePosition,
				limiter: n.sticky === "partial" ? I7() : void 0,
				...v.value
			}),
			!n.prioritizePosition && n.avoidCollisions && M7({
				...v.value,
				...y.value
			}),
			N7({
				...v.value,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--reka-popper-available-width", `${n}px`), o.setProperty("--reka-popper-available-height", `${r}px`), o.setProperty("--reka-popper-anchor-width", `${i}px`), o.setProperty("--reka-popper-anchor-height", `${a}px`);
				}
			}),
			f.value && B7({
				element: f.value,
				padding: n.arrowPadding
			}),
			zx({
				arrowWidth: p.value,
				arrowHeight: m.value,
				dir: l.value
			}),
			n.hideWhenDetached && P7({
				strategy: "referenceHidden",
				...v.value
			})
		]), { floatingStyles: x, placement: S, isPositioned: C, middlewareData: w, update: T } = U7(s(() => n.reference ?? i.anchor.value), d, {
			strategy: n.positionStrategy,
			placement: h,
			whileElementsMounted: (...e) => k7(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: b
		}), E = s(() => Bx(S.value)[0]), ee = s(() => Bx(S.value)[1]);
		Se(() => {
			C.value && r("placed");
		});
		let D = s(() => {
			let e = w.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		}), k = I("");
		return xe(() => {
			o.value && (k.value = window.getComputedStyle(o.value).zIndex);
		}), q7({
			placedSide: E,
			onArrowChange: (e) => f.value = e,
			arrowX: s(() => w.value.arrow?.x ?? 0),
			arrowY: s(() => w.value.arrow?.y ?? 0),
			shouldHideArrow: D
		}), (e, t) => (P(), u("div", {
			ref_key: "floatingRef",
			ref: d,
			"data-reka-popper-content-wrapper": "",
			dir: B(l),
			style: te({
				...B(x),
				transform: B(C) ? B(x).transform : "translate(0, -200%)",
				minWidth: "max-content",
				zIndex: k.value,
				"--reka-popper-transform-origin": [B(w).transformOrigin?.x, B(w).transformOrigin?.y].join(" "),
				...B(w).hide?.referenceHidden && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [n.memoDependencies ? De([
			n.asChild,
			n.as,
			E.value,
			ee.value,
			B(C),
			...Object.values(e.$attrs),
			...n.memoDependencies
		], () => (P(), c(B(X), O({
			key: 0,
			ref: B(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": ee.value,
			style: { animation: B(C) ? void 0 : "none" }
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"style"
		])), t, 0) : (P(), c(B(X), O({
			key: 1,
			ref: B(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": ee.value,
			dir: B(l),
			style: { animation: B(C) ? void 0 : "none" }
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		]))], 12, W7));
	}
});
function Y7(e) {
	let t = I("inline"), n = I(!1), r = I(), i = s(() => t.value === "popper" && !n.value), a;
	Sx({
		suppressHighlightScroll: i,
		onHighlightScrollRequest(e) {
			a = e;
		}
	});
	function o(e, i) {
		(r.value !== e || t.value !== i) && (n.value = !1, a = void 0), r.value = e, t.value = i;
	}
	function c(i) {
		if (r.value !== i || t.value !== "popper" || n.value) return;
		n.value = !0;
		let o = a;
		a = void 0, e.value && o?.();
	}
	function l(e) {
		r.value === e && (r.value = void 0, t.value = "inline", n.value = !1, a = void 0);
	}
	return {
		onContentPositionChange: o,
		onContentPlaced: c,
		onContentUnmount: l
	};
}
var [X7, Z7] = /*#__PURE__*/ J("ComboboxRoot"), Q7 = /* @__PURE__ */ g({
	__name: "ComboboxRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		resetSearchTermOnBlur: {
			type: Boolean,
			required: !1,
			default: !0
		},
		resetSearchTermOnSelect: {
			type: Boolean,
			required: !1,
			default: !0
		},
		openOnFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			required: !1,
			default: !1
		},
		ignoreFilter: {
			type: Boolean,
			required: !1
		},
		resetModelValueOnClear: {
			type: Boolean,
			required: !1,
			default: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		},
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		highlightOnHover: {
			type: Boolean,
			required: !1,
			default: !0
		},
		loop: {
			type: Boolean,
			required: !1
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"update:open"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { primitiveElement: a, currentElement: o } = Hb(), { multiple: l, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: f, openOnFocus: p, openOnClick: h, dir: g, resetModelValueOnClear: _, highlightOnHover: y, loop: b, unmountOnHide: x } = he(r), S = cb(g), C = Ca(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (l.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), T = Ca(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		});
		async function E(e) {
			T.value = e, F.value = "", e ? (await k(), a.value?.highlightSelected(), D.value = !0, j.value?.focus()) : (D.value = !1, setTimeout(() => {
				!e && r.resetSearchTermOnBlur && ee.trigger();
			}, 1));
		}
		let ee = Mi(), D = I(!1), A = I(!1), j = I(), te = I(), ne = s(() => a.value?.highlightedElement ?? void 0), N = Y7(T), re = I(/* @__PURE__ */ new Map()), ie = I(/* @__PURE__ */ new Map()), { contains: ae } = ub({ sensitivity: "base" }), F = I(""), oe = s((e) => {
			if (!F.value || r.ignoreFilter || A.value) return {
				count: re.value.size,
				items: e?.items ?? /* @__PURE__ */ new Map(),
				groups: e?.groups ?? new Set(ie.value.keys())
			};
			let t = 0, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
			for (let [e, r] of re.value) {
				let i = ae(r, F.value);
				n.set(e, +!!i), i && t++;
			}
			for (let [e, t] of ie.value) for (let r of t) if (n.get(r) > 0) {
				i.add(e);
				break;
			}
			return {
				count: t,
				items: n,
				groups: i
			};
		}), se = v();
		return M(() => {
			se?.exposed && (se.exposed.highlightItem = a.value?.highlightItem, se.exposed.highlightFirstItem = a.value?.highlightFirstItem, se.exposed.highlightSelected = a.value?.highlightSelected);
		}), t({
			filtered: oe,
			highlightedElement: ne,
			highlightItem: a.value?.highlightItem,
			highlightFirstItem: a.value?.highlightFirstItem,
			highlightSelected: a.value?.highlightSelected
		}), Z7({
			modelValue: C,
			multiple: l,
			disabled: u,
			open: T,
			onOpenChange: E,
			...N,
			contentId: "",
			isUserInputted: D,
			isVirtual: A,
			inputElement: j,
			highlightedElement: ne,
			onInputElementChange: (e) => j.value = e,
			triggerElement: te,
			onTriggerElementChange: (e) => te.value = e,
			parentElement: o,
			resetSearchTermOnSelect: f,
			onResetSearchTerm: ee.on,
			allItems: re,
			allGroups: ie,
			filterSearch: F,
			filterState: oe,
			ignoreFilter: d,
			openOnFocus: p,
			openOnClick: h,
			resetModelValueOnClear: _,
			unmountOnHide: x
		}), (t, n) => (P(), c(B(Ix), null, {
			default: U(() => [m(B(Cx), O({
				ref_key: "primitiveElement",
				ref: a
			}, t.$attrs, {
				modelValue: B(C),
				"onUpdate:modelValue": n[0] ||= (e) => w(C) ? C.value = e : null,
				style: { pointerEvents: B(T) ? "auto" : void 0 },
				as: e.as,
				"as-child": e.asChild,
				dir: B(S),
				multiple: B(l),
				name: e.name,
				required: e.required,
				disabled: B(u),
				"highlight-on-hover": B(y),
				loop: B(b),
				by: r.by,
				onHighlight: n[1] ||= (e) => i("highlight", e)
			}), {
				default: U(() => [R(t.$slots, "default", {
					open: B(T),
					modelValue: B(C)
				})]),
				_: 3
			}, 16, [
				"modelValue",
				"style",
				"as",
				"as-child",
				"dir",
				"multiple",
				"name",
				"required",
				"disabled",
				"highlight-on-hover",
				"loop",
				"by"
			])]),
			_: 3
		}));
	}
}), $7 = /* @__PURE__ */ g({
	__name: "ComboboxAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { forwardRef: t } = Y();
		return (n, r) => (P(), c(B(Lx), {
			"as-child": "",
			reference: e.reference
		}, {
			default: U(() => [m(B(X), O({
				ref: B(t),
				"as-child": e.asChild,
				as: e.as
			}, n.$attrs), {
				default: U(() => [R(n.$slots, "default")]),
				_: 3
			}, 16, ["as-child", "as"])]),
			_: 3
		}, 8, ["reference"]));
	}
}), [e9, t9] = /*#__PURE__*/ J("ComboboxContent"), n9 = /* @__PURE__ */ g({
	__name: "ComboboxContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "inline"
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { position: i } = he(n), a = X7(), o = Symbol("ComboboxContent");
		H(i, (e) => a.onContentPositionChange(o, e), { immediate: !0 });
		let l = s(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: u, currentElement: d } = Y(), f = R2(n.present && n.bodyLock);
		H([() => n.present, () => n.bodyLock], ([e, t]) => f.value = e && t), fb(), Db(s(() => n.present ? a.parentElement.value : void 0));
		let p = hb(s(() => {
			if (n.position === "popper") {
				let { present: e, ...t } = n;
				return t;
			}
			return {};
		})), h = {
			boxSizing: "border-box",
			"--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
			"--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
			"--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
		};
		t9({ position: i });
		let g = I(!1);
		M(() => {
			a.inputElement.value && (g.value = d.value.contains(a.inputElement.value), n.present && g.value && a.inputElement.value.focus());
		}), H(() => n.present, async (e, t) => {
			if (e || !t) return;
			let n = y2();
			n && d.value.contains(n) && (await k(), a.triggerElement.value?.focus());
		}), ie(() => {
			a.onContentUnmount(o);
			let e = y2();
			g.value && (!e || e === document.body) && a.triggerElement.value?.focus();
		});
		function _(e) {
			if (a.parentElement.value?.contains(e)) return !0;
			let t = (e instanceof Element ? e.closest("label") : null)?.control;
			return !!t && !!a.parentElement.value?.contains(t);
		}
		let v = { placed: () => a.onContentPlaced(o) };
		return (t, o) => (P(), c(B(wx), { "as-child": "" }, {
			default: U(() => [m(B(S8), {
				"as-child": "",
				present: n.present,
				onMountAutoFocus: o[5] ||= Oe(() => {}, ["prevent"]),
				onUnmountAutoFocus: o[6] ||= Oe(() => {}, ["prevent"])
			}, {
				default: U(() => [m(B(s8), {
					"as-child": "",
					present: n.present,
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onDismiss: o[0] ||= (e) => B(a).onOpenChange(!1),
					onFocusOutside: o[1] ||= (e) => {
						_(e.target) && e.preventDefault(), r("focusOutside", e);
					},
					onInteractOutside: o[2] ||= (e) => r("interactOutside", e),
					onEscapeKeyDown: o[3] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: o[4] ||= (e) => {
						_(e.target) && e.preventDefault(), r("pointerDownOutside", e);
					}
				}, {
					default: U(() => [(P(), c(le(B(i) === "popper" ? B(J7) : B(X)), O({
						...t.$attrs,
						...B(p)
					}, {
						id: B(a).contentId,
						ref: B(u),
						"memo-dependencies": B(i) === "popper" ? [B(a).filterSearch.value, B(a).filterState.value] : void 0,
						"data-state": B(a).open.value ? "open" : "closed",
						"data-empty": l.value ? "" : void 0,
						style: {
							display: n.hideWhenEmpty && l.value ? "none" : "flex",
							flexDirection: "column",
							outline: "none",
							...B(i) === "popper" ? h : {}
						}
					}, pe(B(i) === "popper" ? v : {})), {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"memo-dependencies",
						"data-state",
						"data-empty",
						"style"
					]))]),
					_: 3
				}, 8, ["present", "disable-outside-pointer-events"])]),
				_: 3
			}, 8, ["present"])]),
			_: 3
		}));
	}
}), r9 = /* @__PURE__ */ g({
	__name: "ComboboxContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = gb(e, t), { forwardRef: r } = Y(), i = X7();
		return i.contentId ||= kb(void 0, "reka-combobox-content"), (t, a) => (P(), c(B(zb), {
			present: e.forceMount || B(i).open.value,
			"force-mount": e.forceMount || !B(i).unmountOnHide.value
		}, {
			default: U(({ present: e }) => [Te(m(n9, O({
				...B(n),
				...t.$attrs
			}, {
				ref: B(r),
				present: B(i).unmountOnHide.value || e
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"]), [[be, B(i).unmountOnHide.value || e]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), i9 = /* @__PURE__ */ g({
	__name: "ComboboxEmpty",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = X7(), r = s(() => n.ignoreFilter.value ? n.allItems.value.size === 0 : n.filterState.value.count === 0);
		return (e, n) => r.value ? (P(), c(B(X), j(O({ key: 0 }, t)), {
			default: U(() => [R(e.$slots, "default", {}, () => [n[0] ||= p("No options", -1)])]),
			_: 3
		}, 16)) : l("v-if", !0);
	}
}), [a9, o9] = /*#__PURE__*/ J("ComboboxGroup"), s9 = /* @__PURE__ */ g({
	__name: "ComboboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = kb(void 0, "reka-combobox-group"), r = X7(), i = s(() => r.ignoreFilter.value ? !0 : !r.filterSearch.value || r.filterState.value.groups.has(n)), a = o9({
			id: n,
			labelId: ""
		});
		return M(() => {
			r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
		}), ie(() => {
			r.allGroups.value.delete(n);
		}), (e, r) => (P(), c(B(Ox), O({
			id: B(n),
			"aria-labelledby": B(a).labelId
		}, t, { hidden: !i.value || void 0 }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"id",
			"aria-labelledby",
			"hidden"
		]));
	}
}), c9 = /* @__PURE__ */ g({
	__name: "ComboboxInput",
	props: {
		displayValue: {
			type: Function,
			required: !1
		},
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = X7(), a = yx(), { primitiveElement: o, currentElement: s } = Hb(), l = Ca(n, "modelValue", r, { passive: n.modelValue === void 0 });
		M(() => {
			s.value && i.onInputElementChange(s.value);
		});
		let { isComposing: u, shouldDeferInput: d, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: m } = ob((e) => {
			let t = e.target;
			t && g(t.value);
		});
		function h(e) {
			u.value || (e.preventDefault(), i.open.value || i.onOpenChange(!0));
		}
		function g(e) {
			i.open.value ? i.filterSearch.value = e : (i.onOpenChange(!0), k(() => {
				e && (i.filterSearch.value = e, a.highlightFirstItem());
			}));
		}
		function _(e) {
			d.value || g(e.target.value);
		}
		function v() {
			i.openOnFocus.value && !i.open.value && i.onOpenChange(!0);
		}
		function y(e) {
			if (!i.open.value) return;
			let t = e.relatedTarget;
			if (!t) return;
			let n = i.parentElement.value?.contains(t), r = document.getElementById(i.contentId)?.contains(t);
			!n && !r && requestAnimationFrame(() => {
				if (!i.open.value) return;
				let e = document.activeElement;
				!i.parentElement.value?.contains(e) && !document.getElementById(i.contentId)?.contains(e) && i.onOpenChange(!1);
			});
		}
		function b() {
			i.openOnClick.value && !i.open.value && i.onOpenChange(!0);
		}
		function x() {
			let e = i.modelValue.value;
			n.displayValue ? l.value = n.displayValue(e) : !i.multiple.value && e && !Array.isArray(e) ? typeof e == "object" ? l.value = "" : l.value = e.toString() : l.value = "", k(() => {
				l.value = l.value;
			});
		}
		return i.onResetSearchTerm(() => {
			x();
		}), H(i.modelValue, async () => {
			!i.isUserInputted.value && i.resetSearchTermOnSelect.value && x();
		}, {
			immediate: !0,
			deep: !0
		}), H(i.filterState, (e, t) => {
			!i.isVirtual.value && t.count === 0 && a.highlightFirstItem();
		}), (t, n) => (P(), c(B(Tx), {
			ref_key: "primitiveElement",
			ref: o,
			modelValue: B(l),
			"onUpdate:modelValue": n[0] ||= (e) => w(l) ? l.value = e : null,
			as: e.as,
			"as-child": e.asChild,
			"auto-focus": e.autoFocus,
			disabled: e.disabled,
			"aria-expanded": B(i).open.value,
			"aria-controls": B(i).contentId,
			"aria-autocomplete": "list",
			role: "combobox",
			autocomplete: "off",
			onClick: b,
			onInput: _,
			onKeydown: Ee(h, ["down", "up"]),
			onFocus: v,
			onBlur: y,
			onCompositionstart: B(f),
			onCompositionupdate: B(p),
			onCompositionend: B(m)
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"modelValue",
			"as",
			"as-child",
			"auto-focus",
			"disabled",
			"aria-expanded",
			"aria-controls",
			"onCompositionstart",
			"onCompositionupdate",
			"onCompositionend"
		]));
	}
}), l9 = /* @__PURE__ */ g({
	__name: "ComboboxItem",
	props: {
		textValue: {
			type: String,
			required: !1
		},
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = kb(void 0, "reka-combobox-item"), a = X7(), o = a9(null), { primitiveElement: u, currentElement: d } = Hb();
		if (n.value === "") throw Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
		let f = s(() => {
			if (a.isVirtual.value || a.ignoreFilter.value || !a.filterSearch.value) return !0;
			{
				let e = a.filterState.value.items.get(i);
				return e === void 0 || e > 0;
			}
		});
		return M(() => {
			a.allItems.value.set(i, n.textValue || d.value.textContent || d.value.innerText);
			let e = o?.id;
			e && (a.allGroups.value.has(e) ? a.allGroups.value.get(e)?.add(i) : a.allGroups.value.set(e, /* @__PURE__ */ new Set([i])));
		}), ie(() => {
			a.allItems.value.delete(i);
		}), (t, o) => f.value ? De([
			f.value,
			B(a).filterSearch.value,
			B(a).disabled.value,
			e.disabled,
			n.value,
			n.as,
			n.asChild,
			...Object.values(t.$attrs)
		], () => (P(), c(B(Mx), O({ key: 0 }, n, {
			id: B(i),
			ref_key: "primitiveElement",
			ref: u,
			disabled: B(a).disabled.value || e.disabled,
			onSelect: o[0] ||= (t) => {
				r("select", t), t.defaultPrevented || (!B(a).multiple.value && !e.disabled && !B(a).disabled.value ? (t.preventDefault(), B(a).onOpenChange(!1), B(a).modelValue.value = n.value) : B(a).multiple.value && B(a).inputElement.value?.focus());
			}
		}), {
			default: U((n) => [R(t.$slots, "default", j(b(n)), () => [p(z(e.value), 1)])]),
			_: 3
		}, 16, ["id", "disabled"])), o, 1) : l("v-if", !0);
	}
}), u9 = /* @__PURE__ */ g({
	__name: "ComboboxItemIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(Nx), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), d9 = /* @__PURE__ */ g({
	__name: "ComboboxLabel",
	props: {
		for: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e;
		Y();
		let n = a9({
			id: "",
			labelId: ""
		});
		return n.labelId ||= kb(void 0, "reka-combobox-group-label"), (e, r) => (P(), c(B(X), O(t, { id: B(n).labelId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), f9 = /* @__PURE__ */ g({
	__name: "ComboboxPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(W8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), p9 = /* @__PURE__ */ g({
	__name: "ComboboxTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = X7(), a = s(() => t.disabled || i.disabled.value || !1);
		return M(() => {
			r.value && i.onTriggerElementChange(r.value);
		}), (r, o) => (P(), c(B(X), O(t, {
			ref: B(n),
			type: e.as === "button" ? "button" : void 0,
			tabindex: "-1",
			"aria-label": "Show popup",
			"aria-haspopup": "listbox",
			"aria-expanded": B(i).open.value,
			"aria-controls": B(i).contentId,
			"data-state": B(i).open.value ? "open" : "closed",
			disabled: a.value,
			"data-disabled": a.value ? "" : void 0,
			"aria-disabled": a.value ?? void 0,
			onClick: o[0] ||= (e) => B(i).onOpenChange(!B(i).open.value)
		}), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, [
			"type",
			"aria-expanded",
			"aria-controls",
			"data-state",
			"disabled",
			"data-disabled",
			"aria-disabled"
		]));
	}
});
function m9(e) {
	let t = D2({ nonce: I() });
	return s(() => e?.value || t.nonce?.value);
}
var [h9, g9] = /*#__PURE__*/ J("AvatarRoot"), _9 = /* @__PURE__ */ g({
	__name: "AvatarRoot",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		return Y(), g9({ imageLoadingStatus: I("idle") }), (t, n) => (P(), c(B(X), {
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), v9 = /* @__PURE__ */ g({
	__name: "AvatarFallback",
	props: {
		delayMs: {
			type: Number,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = h9();
		Y();
		let r = I(t.delayMs === void 0);
		return xe((e) => {
			if (t.delayMs && Ii) {
				let n = window.setTimeout(() => {
					r.value = !0;
				}, t.delayMs);
				e(() => {
					window.clearTimeout(n);
				});
			}
		}), (t, i) => r.value && B(n).imageLoadingStatus.value !== "loaded" ? (P(), c(B(X), {
			key: 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"])) : l("v-if", !0);
	}
});
function y9(e, t) {
	return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function b9(e, { referrerPolicy: t, crossOrigin: n } = {}) {
	let r = I(!1), i = I(null), a = s(() => r.value ? (!i.value && Ii && (i.value = new window.Image()), i.value) : null), o = I(y9(a.value, e.value)), c = (e) => () => {
		r.value && (o.value = e);
	};
	return M(() => {
		r.value = !0, xe((r) => {
			let i = a.value;
			if (!i) return;
			o.value = y9(i, e.value);
			let s = c("loaded"), l = c("error");
			i.addEventListener("load", s), i.addEventListener("error", l), t?.value && (i.referrerPolicy = t.value), typeof n?.value == "string" && (i.crossOrigin = n.value), r(() => {
				i.removeEventListener("load", s), i.removeEventListener("error", l);
			});
		});
	}), ie(() => {
		r.value = !1;
	}), o;
}
var x9 = /* @__PURE__ */ g({
	__name: "AvatarImage",
	props: {
		src: {
			type: String,
			required: !0
		},
		referrerPolicy: {
			type: null,
			required: !1
		},
		crossOrigin: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "img"
		}
	},
	emits: ["loadingStatusChange"],
	setup(e, { emit: t }) {
		let n = e, r = t, { src: i, referrerPolicy: a, crossOrigin: o } = he(n);
		Y();
		let s = h9(), l = b9(i, {
			referrerPolicy: a,
			crossOrigin: o
		});
		return H(l, (e) => {
			r("loadingStatusChange", e), e !== "idle" && (s.imageLoadingStatus.value = e);
		}, { immediate: !0 }), (t, n) => Te((P(), c(B(X), {
			role: "img",
			"as-child": e.asChild,
			as: e.as,
			src: B(i),
			referrerpolicy: B(a),
			crossorigin: B(o)
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"src",
			"referrerpolicy",
			"crossorigin"
		])), [[be, B(l) === "loaded"]]);
	}
});
function S9(e) {
	function t(t) {
		return Array.isArray(e.date.value) ? e.date.value.some((e) => X2(e, t)) : e.date.value ? X2(e.date.value, t) : !1;
	}
	return {
		isDateSelected: t,
		isInvalid: s(() => {
			if (Array.isArray(e.date.value)) {
				if (!e.date.value.length) return !1;
				for (let t of e.date.value) if (e.isDateDisabled?.(t) || e.isDateUnavailable?.(t)) return !0;
			} else {
				if (!e.date.value) return !1;
				if (e.isDateDisabled?.(e.date.value) || e.isDateUnavailable?.(e.date.value)) return !0;
			}
			return !1;
		}),
		hasSelectedDate: s(() => Array.isArray(e.date.value) ? e.date.value.length > 0 : !!e.date.value),
		isSelectedDateDisabled: s(() => Array.isArray(e.date.value) ? e.date.value.length ? e.date.value.some((t) => e.isDateDisabled?.(t)) : !1 : e.date.value ? !!e.isDateDisabled?.(e.date.value) : !1)
	};
}
function C9(e, t) {
	let n = t(e), r = n.compare(e), i = {};
	return r >= 7 && (i.day = 1), r >= F6(e) && (i.month = 1), n.set({ ...i });
}
function w9(e, t) {
	let n = t(e), r = e.compare(n), i = {};
	return r >= 7 && (i.day = 35), r >= F6(e) && (i.month = 13), n.set({ ...i });
}
function T9(e, t) {
	return t(e);
}
function E9(e, t) {
	return t(e);
}
function D9(e) {
	let t = sb(e.locale.value), n = s(() => {
		let t = { calendar: e.placeholder.value.calendar.identifier };
		return e.placeholder.value.calendar.identifier === "gregory" && e.placeholder.value.era === "BC" && (t.era = "short"), t;
	}), r = I(q6({
		dateObj: e.placeholder.value,
		weekStartsOn: e.weekStartsOn.value,
		locale: e.locale.value,
		fixedWeeks: e.fixedWeeks.value,
		numberOfMonths: e.numberOfMonths.value
	})), i = s(() => r.value.map((e) => e.value));
	function a(e) {
		return !i.value.some((t) => $2(e, t));
	}
	let o = (t) => {
		if (!e.maxValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value.at(-1).value;
		return !t && !e.nextPage.value ? L6(n.add({ months: 1 }).set({ day: 1 }), e.maxValue.value) : L6(C9(n, t || e.nextPage.value), e.maxValue.value);
	}, c = (t) => {
		if (!e.minValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value[0].value;
		return !t && !e.prevPage.value ? I6(n.subtract({ months: 1 }).set({ day: 35 }), e.minValue.value) : I6(w9(n, t || e.prevPage.value), e.minValue.value);
	};
	function l(t) {
		return !!(e.isDateDisabled?.(t) || e.disabled.value || e.maxValue.value && L6(t, e.maxValue.value) || e.minValue.value && I6(t, e.minValue.value));
	}
	let u = (t) => !!e.isDateUnavailable?.(t), d = s(() => r.value.length ? r.value[0].rows[0].map((n) => t.dayOfWeek(j6(n), e.weekdayFormat.value)) : []), f = (t) => {
		let n = r.value[0].value;
		if (!t && !e.nextPage.value) {
			let t = q6({
				dateObj: n.add({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = q6({
			dateObj: T9(n, t || e.nextPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = i[0].value.compare(n);
			e >= F6(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	}, p = (t) => {
		let n = r.value[0].value;
		if (!t && !e.prevPage.value) {
			let t = q6({
				dateObj: n.subtract({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = q6({
			dateObj: E9(n, t || e.prevPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = n.compare(i[0].value);
			e >= F6(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	};
	H(e.placeholder, (t) => {
		i.value.some((e) => $2(e, t)) || (r.value = q6({
			dateObj: t,
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		}));
	}), H([
		e.locale,
		e.weekStartsOn,
		e.fixedWeeks,
		e.numberOfMonths
	], () => {
		r.value = q6({
			dateObj: e.placeholder.value,
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
	});
	let m = s(() => {
		if (!r.value.length) return "";
		if (e.locale.value !== t.getLocale() && t.setLocale(e.locale.value), r.value.length === 1) {
			let e = r.value[0].value;
			return `${t.fullMonthAndYear(j6(e), n.value)}`;
		}
		let i = j6(r.value[0].value), a = j6(r.value.at(-1).value), o = t.fullMonth(i, n.value), s = t.fullMonth(a, n.value), c = t.fullYear(i, n.value), l = t.fullYear(a, n.value);
		return c === l ? `${o} - ${s} ${l}` : `${o} ${c} - ${s} ${l}`;
	});
	return {
		isDateDisabled: l,
		isDateUnavailable: u,
		isNextButtonDisabled: o,
		isPrevButtonDisabled: c,
		grid: r,
		weekdays: d,
		visibleView: i,
		isOutsideVisibleView: a,
		formatter: t,
		nextPage: f,
		prevPage: p,
		headingValue: m,
		fullCalendarLabel: s(() => `${e.calendarLabel.value ?? "Event Date"}, ${m.value}`),
		isPlaceholderFocusable: s(() => !(l(e.placeholder.value) || u(e.placeholder.value) || a(e.placeholder.value))),
		firstFocusableDate: s(() => {
			for (let t of r.value) {
				if (e.minValue.value && I6(t.value, e.minValue.value)) continue;
				let n = F6(t.value), r = e.minValue.value && Z2(e.minValue.value, t.value) ? e.minValue.value.day : 1;
				for (let e = r; e <= n; e++) {
					let n = t.value.set({ day: e });
					if (!(l(n) || u(n))) return n;
				}
			}
		})
	};
}
var O9 = { style: {
	border: "0px",
	clip: "rect(0px, 0px, 0px, 0px)",
	"clip-path": "inset(50%)",
	height: "1px",
	margin: "-1px",
	overflow: "hidden",
	padding: "0px",
	position: "absolute",
	"white-space": "nowrap",
	width: "1px"
} }, k9 = {
	role: "heading",
	"aria-level": "2"
}, [A9, j9] = /*#__PURE__*/ J("CalendarRoot"), M9 = /* @__PURE__ */ g({
	__name: "CalendarRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1,
			default: void 0
		},
		defaultPlaceholder: {
			type: null,
			required: !1
		},
		placeholder: {
			type: null,
			required: !1,
			default: void 0
		},
		pagedNavigation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		preventDeselect: {
			type: Boolean,
			required: !1,
			default: !1
		},
		weekStartsOn: {
			type: Number,
			required: !1
		},
		weekdayFormat: {
			type: String,
			required: !1,
			default: "narrow"
		},
		calendarLabel: {
			type: String,
			required: !1
		},
		fixedWeeks: {
			type: Boolean,
			required: !1,
			default: !1
		},
		maxValue: {
			type: null,
			required: !1
		},
		minValue: {
			type: null,
			required: !1
		},
		locale: {
			type: String,
			required: !1
		},
		numberOfMonths: {
			type: Number,
			required: !1,
			default: 1
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		readonly: {
			type: Boolean,
			required: !1,
			default: !1
		},
		initialFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDateDisabled: {
			type: Function,
			required: !1,
			default: void 0
		},
		isDateUnavailable: {
			type: Function,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		nextPage: {
			type: Function,
			required: !1
		},
		prevPage: {
			type: Function,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1,
			default: !1
		},
		disableDaysOutsideCurrentView: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	emits: ["update:modelValue", "update:placeholder"],
	setup(e, { emit: t }) {
		let n = e, r = t, { disabled: i, readonly: a, initialFocus: o, pagedNavigation: l, weekdayFormat: u, fixedWeeks: f, multiple: p, minValue: m, maxValue: h, numberOfMonths: g, preventDeselect: _, isDateDisabled: v, isDateUnavailable: y, calendarLabel: b, defaultValue: x, nextPage: S, prevPage: C, dir: w, locale: T, disableDaysOutsideCurrentView: E } = he(n), { primitiveElement: ee, currentElement: D } = Hb(), O = jb(T), k = cb(w), A = s(() => n.weekStartsOn ?? J6(O.value)), j = Ca(n, "modelValue", r, {
			defaultValue: x.value,
			passive: n.modelValue === void 0
		}), te = H6({
			defaultPlaceholder: n.placeholder,
			defaultValue: j.value,
			locale: n.locale
		}), ne = Ca(n, "placeholder", r, {
			defaultValue: n.defaultPlaceholder ?? te.copy(),
			passive: n.placeholder === void 0
		});
		function N(e) {
			ne.value = e.copy();
		}
		let { fullCalendarLabel: re, headingValue: ie, isDateDisabled: ae, isDateUnavailable: F, isNextButtonDisabled: oe, isPrevButtonDisabled: se, weekdays: I, isOutsideVisibleView: L, nextPage: ce, prevPage: le, formatter: ue, grid: de, isPlaceholderFocusable: fe, firstFocusableDate: pe } = D9({
			locale: O,
			placeholder: ne,
			weekStartsOn: A,
			fixedWeeks: f,
			numberOfMonths: g,
			minValue: m,
			maxValue: h,
			disabled: i,
			weekdayFormat: u,
			pagedNavigation: l,
			isDateDisabled: v.value,
			isDateUnavailable: y.value,
			calendarLabel: b,
			nextPage: S,
			prevPage: C
		}), { isInvalid: me, isDateSelected: ge, hasSelectedDate: _e, isSelectedDateDisabled: ve } = S9({
			date: j,
			isDateDisabled: ae,
			isDateUnavailable: F
		});
		H(j, (e, t) => {
			if (B6(t, e, Q2)) return;
			let n = V6(e);
			n && !Q2(ne.value, n) && N(n);
		});
		function V(e) {
			if (!p.value) {
				if (!j.value) {
					j.value = e.copy();
					return;
				}
				!_.value && Q2(j.value, e) ? (ne.value = e.copy(), j.value = void 0) : j.value = e.copy();
			} else if (!j.value) j.value = [e.copy()];
			else if (Array.isArray(j.value)) {
				if (j.value.findIndex((t) => X2(t, e)) === -1) j.value = [...j.value, e];
				else if (!_.value) {
					let t = j.value.filter((t) => !X2(t, e));
					if (!t.length) {
						ne.value = e.copy(), j.value = void 0;
						return;
					}
					j.value = t.map((e) => e.copy());
				}
			}
		}
		return M(() => {
			o.value && W6(D.value);
		}), j9({
			isDateUnavailable: F,
			dir: k,
			isDateDisabled: ae,
			locale: O,
			formatter: ue,
			modelValue: j,
			placeholder: ne,
			disabled: i,
			initialFocus: o,
			pagedNavigation: l,
			grid: de,
			weekDays: I,
			weekStartsOn: A,
			weekdayFormat: u,
			fixedWeeks: f,
			multiple: p,
			numberOfMonths: g,
			readonly: a,
			preventDeselect: _,
			fullCalendarLabel: re,
			headingValue: ie,
			isInvalid: me,
			isDateSelected: ge,
			isNextButtonDisabled: oe,
			isPrevButtonDisabled: se,
			isOutsideVisibleView: L,
			nextPage: ce,
			prevPage: le,
			parentElement: D,
			onPlaceholderChange: N,
			onDateChange: V,
			disableDaysOutsideCurrentView: E,
			minValue: m,
			maxValue: h,
			isPlaceholderFocusable: fe,
			firstFocusableDate: pe,
			hasSelectedDate: _e,
			isSelectedDateDisabled: ve
		}), (t, n) => (P(), c(B(X), {
			ref_key: "primitiveElement",
			ref: ee,
			as: e.as,
			"as-child": e.asChild,
			"aria-label": B(re),
			"data-readonly": B(a) ? "" : void 0,
			"data-disabled": B(i) ? "" : void 0,
			"data-invalid": B(me) ? "" : void 0,
			dir: B(k)
		}, {
			default: U(() => [R(t.$slots, "default", {
				date: B(ne),
				grid: B(de),
				weekDays: B(I),
				weekStartsOn: A.value,
				locale: B(O),
				fixedWeeks: B(f),
				modelValue: B(j)
			}), d("div", O9, [d("div", k9, z(B(re)), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-label",
			"data-readonly",
			"data-disabled",
			"data-invalid",
			"dir"
		]));
	}
}), N9 = /* @__PURE__ */ g({
	__name: "CalendarCell",
	props: {
		date: {
			type: null,
			required: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "td"
		}
	},
	setup(e) {
		let t = A9();
		return (n, r) => (P(), c(B(X), {
			as: e.as,
			"as-child": e.asChild,
			role: "gridcell",
			"aria-selected": B(t).isDateSelected(e.date) ? !0 : void 0,
			"aria-disabled": B(t).isDateDisabled(e.date) || B(t).isDateUnavailable?.(e.date) || B(t).disableDaysOutsideCurrentView.value,
			"data-disabled": B(t).isDateDisabled(e.date) || B(t).disableDaysOutsideCurrentView.value ? "" : void 0
		}, {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-selected",
			"aria-disabled",
			"data-disabled"
		]));
	}
}), P9 = /* @__PURE__ */ g({
	__name: "CalendarCellTrigger",
	props: {
		day: {
			type: null,
			required: !0
		},
		month: {
			type: null,
			required: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e, n = Ab(), r = A9(), { primitiveElement: i, currentElement: a } = Hb(), o = s(() => t.day.day.toLocaleString(r.locale.value)), l = s(() => r.formatter.custom(j6(t.day), {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric"
		})), u = s(() => r.isDateUnavailable?.(t.day) ?? !1), d = s(() => t4(t.day, d4())), f = s(() => !Z2(t.day, t.month)), m = s(() => r.isOutsideVisibleView(t.day)), h = s(() => r.isDateDisabled(t.day) || r.disableDaysOutsideCurrentView.value && f.value), g = s(() => f.value || h.value ? !1 : !r.disabled.value && r.isPlaceholderFocusable.value && X2(t.day, r.placeholder.value) ? !0 : (!r.hasSelectedDate.value || r.isSelectedDateDisabled.value) && !r.isPlaceholderFocusable.value ? r.firstFocusableDate.value && X2(t.day, r.firstFocusableDate.value) : !1), _ = s(() => r.isDateSelected(t.day));
		function v(e) {
			r.readonly.value || r.isDateDisabled(e) || r.isDateUnavailable?.(e) || r.onDateChange(e);
		}
		function y() {
			h.value || v(t.day);
		}
		function b(e) {
			if (h.value || (e.code === n.ENTER || e.code === n.SPACE_CODE) && (e.ctrlKey || e.metaKey || e.altKey)) return;
			e.preventDefault(), e.stopPropagation();
			let i = r.parentElement.value, a = r.dir.value === "rtl" ? -1 : 1;
			switch (e.code) {
				case n.ARROW_RIGHT:
					o(t.day, a);
					break;
				case n.ARROW_LEFT:
					o(t.day, -a);
					break;
				case n.ARROW_UP:
					o(t.day, -7);
					break;
				case n.ARROW_DOWN:
					o(t.day, 7);
					break;
				case n.HOME:
					Y6({
						parentElement: i,
						baseDate: t.day,
						boundary: "start",
						locale: r.locale.value,
						weekStartsOn: r.weekStartsOn.value,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.END:
					Y6({
						parentElement: i,
						baseDate: t.day,
						boundary: "end",
						locale: r.locale.value,
						weekStartsOn: r.weekStartsOn.value,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.PAGE_UP:
					X6({
						parentElement: i,
						baseDate: t.day,
						isNext: !1,
						isYear: e.shiftKey,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						isOutsideVisibleView: r.isOutsideVisibleView,
						isNextButtonDisabled: r.isNextButtonDisabled,
						isPrevButtonDisabled: r.isPrevButtonDisabled,
						nextPage: r.nextPage,
						prevPage: r.prevPage,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.PAGE_DOWN:
					X6({
						parentElement: i,
						baseDate: t.day,
						isNext: !0,
						isYear: e.shiftKey,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						isOutsideVisibleView: r.isOutsideVisibleView,
						isNextButtonDisabled: r.isNextButtonDisabled,
						isPrevButtonDisabled: r.isPrevButtonDisabled,
						nextPage: r.nextPage,
						prevPage: r.prevPage,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.ENTER:
				case n.SPACE_CODE: v(t.day);
			}
			function o(e, t) {
				let n = e.add({ days: t });
				if (r.minValue.value && n.compare(r.minValue.value) < 0 || r.maxValue.value && n.compare(r.maxValue.value) > 0) return;
				let a = i.querySelector(`[data-value='${n.toString()}']:not([data-outside-view])`);
				if (a) {
					if (a && a.hasAttribute("data-disabled")) return o(n, t);
					r.onPlaceholderChange(n), a?.focus();
				} else {
					if (t > 0) {
						if (r.isNextButtonDisabled()) return;
						r.nextPage();
					} else {
						if (r.isPrevButtonDisabled()) return;
						r.prevPage();
					}
					k(() => {
						o(e, t);
					});
				}
			}
		}
		return (n, r) => (P(), c(B(X), {
			ref_key: "primitiveElement",
			ref: i,
			as: t.as,
			"as-child": t.asChild,
			role: "button",
			"aria-label": l.value,
			"data-reka-calendar-cell-trigger": "",
			"aria-disabled": h.value || u.value ? !0 : void 0,
			"data-selected": _.value ? !0 : void 0,
			"data-value": e.day.toString(),
			"data-disabled": h.value ? "" : void 0,
			"data-unavailable": u.value ? "" : void 0,
			"data-today": d.value ? "" : void 0,
			"data-outside-view": f.value ? "" : void 0,
			"data-outside-visible-view": m.value ? "" : void 0,
			"data-focused": g.value ? "" : void 0,
			tabindex: g.value ? 0 : f.value || h.value ? void 0 : -1,
			onClick: y,
			onKeydown: [Ee(b, [
				"up",
				"down",
				"left",
				"right",
				"space",
				"enter",
				"home",
				"end",
				"page-up",
				"page-down"
			]), r[0] ||= Ee(Oe(() => {}, ["prevent"]), ["enter"])]
		}, {
			default: U(() => [R(n.$slots, "default", {
				dayValue: o.value,
				disabled: h.value,
				today: d.value,
				selected: _.value,
				outsideView: f.value,
				outsideVisibleView: m.value,
				unavailable: u.value
			}, () => [p(z(o.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-label",
			"aria-disabled",
			"data-selected",
			"data-value",
			"data-disabled",
			"data-unavailable",
			"data-today",
			"data-outside-view",
			"data-outside-visible-view",
			"data-focused",
			"tabindex"
		]));
	}
}), F9 = /* @__PURE__ */ g({
	__name: "CalendarGrid",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "table"
		}
	},
	setup(e) {
		let t = e, n = A9(), r = s(() => n.disabled.value ? !0 : void 0), i = s(() => n.readonly.value ? !0 : void 0);
		return (e, n) => (P(), c(B(X), O(t, {
			tabindex: "-1",
			role: "application",
			"aria-readonly": i.value,
			"aria-disabled": r.value,
			"data-readonly": i.value && "",
			"data-disabled": r.value && ""
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"aria-readonly",
			"aria-disabled",
			"data-readonly",
			"data-disabled"
		]));
	}
}), I9 = /* @__PURE__ */ g({
	__name: "CalendarGridBody",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "tbody"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(X), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), L9 = /* @__PURE__ */ g({
	__name: "CalendarGridHead",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "thead"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(X), O(t, { "aria-hidden": "true" }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), R9 = /* @__PURE__ */ g({
	__name: "CalendarGridRow",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "tr"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(X), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), z9 = /* @__PURE__ */ g({
	__name: "CalendarHeadCell",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "th"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(X), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), B9 = /* @__PURE__ */ g({
	__name: "CalendarHeader",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(X), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), V9 = /* @__PURE__ */ g({
	__name: "CalendarHeading",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e, n = A9();
		return (e, r) => (P(), c(B(X), O(t, { "data-disabled": B(n).disabled.value ? "" : void 0 }), {
			default: U(() => [R(e.$slots, "default", { headingValue: B(n).headingValue.value }, () => [p(z(B(n).headingValue.value), 1)])]),
			_: 3
		}, 16, ["data-disabled"]));
	}
}), H9 = /* @__PURE__ */ g({
	__name: "CalendarNext",
	props: {
		nextPage: {
			type: Function,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = s(() => r.disabled.value || r.isNextButtonDisabled(t.nextPage)), r = A9();
		function i() {
			n.value || r.nextPage(t.nextPage);
		}
		return (e, r) => (P(), c(B(X), {
			as: t.as,
			"as-child": t.asChild,
			"aria-label": "Next page",
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: U(() => [R(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= p(" Next page ", -1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"type",
			"aria-disabled",
			"data-disabled",
			"disabled"
		]));
	}
}), U9 = /* @__PURE__ */ g({
	__name: "CalendarPrev",
	props: {
		prevPage: {
			type: Function,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = s(() => r.disabled.value || r.isPrevButtonDisabled(t.prevPage)), r = A9();
		function i() {
			n.value || r.prevPage(t.prevPage);
		}
		return (e, r) => (P(), c(B(X), {
			"aria-label": "Previous page",
			as: t.as,
			"as-child": t.asChild,
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: U(() => [R(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= p(" Prev page ", -1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"type",
			"aria-disabled",
			"data-disabled",
			"disabled"
		]));
	}
}), [W9, G9] = /*#__PURE__*/ J("RovingFocusGroup"), K9 = /* @__PURE__ */ g({
	__name: "RovingFocusGroup",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		currentTabStopId: {
			type: [String, null],
			required: !1
		},
		defaultCurrentTabStopId: {
			type: String,
			required: !1
		},
		preventScrollOnEntryFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["entryFocus", "update:currentTabStopId"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { loop: a, orientation: o, dir: s } = he(r), l = cb(s), u = Ca(r, "currentTabStopId", i, {
			defaultValue: r.defaultCurrentTabStopId,
			passive: r.currentTabStopId === void 0
		}), d = I(!1), f = I(!1), p = I(0), { getItems: h, CollectionSlot: g } = ox({ isProvider: !0 });
		function _(e) {
			let t = !f.value;
			if (e.currentTarget && e.target === e.currentTarget && t && !d.value) {
				let t = new CustomEvent(fx, px);
				if (e.currentTarget.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) {
					let e = h().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
					_x([
						e.find((e) => e.getAttribute("data-active") === ""),
						e.find((e) => e.getAttribute("data-highlighted") === ""),
						e.find((e) => e.id === u.value),
						...e
					].filter(Boolean), r.preventScrollOnEntryFocus);
				}
			}
			f.value = !1;
		}
		function v() {
			setTimeout(() => {
				f.value = !1;
			}, 1);
		}
		return t({ getItems: h }), G9({
			loop: a,
			dir: l,
			orientation: o,
			currentTabStopId: u,
			onItemFocus: (e) => {
				u.value = e;
			},
			onItemShiftTab: () => {
				d.value = !0;
			},
			onFocusableItemAdd: () => {
				p.value++;
			},
			onFocusableItemRemove: () => {
				p.value--;
			}
		}), (t, n) => (P(), c(B(g), null, {
			default: U(() => [m(B(X), {
				tabindex: d.value || p.value === 0 ? -1 : 0,
				"data-orientation": B(o),
				as: e.as,
				"as-child": e.asChild,
				dir: B(l),
				style: { outline: "none" },
				onMousedown: n[0] ||= (e) => f.value = !0,
				onMouseup: v,
				onFocus: _,
				onBlur: n[1] ||= (e) => d.value = !1
			}, {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 8, [
				"tabindex",
				"data-orientation",
				"as",
				"as-child",
				"dir"
			])]),
			_: 3
		}));
	}
}), q9 = /* @__PURE__ */ g({
	__name: "RovingFocusItem",
	props: {
		tabStopId: {
			type: String,
			required: !1
		},
		focusable: {
			type: Boolean,
			required: !1,
			default: !0
		},
		active: {
			type: Boolean,
			required: !1
		},
		allowShiftKey: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = W9(), r = kb(), i = s(() => t.tabStopId || r), a = s(() => n.currentTabStopId.value === i.value), { getItems: o, CollectionItem: l } = ox();
		M(() => {
			t.focusable && n.onFocusableItemAdd();
		}), ie(() => {
			t.focusable && n.onFocusableItemRemove();
		}), H(() => t.focusable, (e, t) => {
			e !== t && (e ? n.onFocusableItemAdd() : n.onFocusableItemRemove());
		});
		function u(e) {
			if (e.defaultPrevented) return;
			if (e.key === "Tab" && e.shiftKey) {
				n.onItemShiftTab();
				return;
			}
			if (e.target !== e.currentTarget) return;
			let r = gx(e, n.orientation.value, n.dir.value);
			if (r !== void 0) {
				if (e.metaKey || e.ctrlKey || e.altKey || !t.allowShiftKey && e.shiftKey) return;
				e.preventDefault();
				let i = [...o().map((e) => e.ref).filter((e) => e.dataset.disabled !== "")];
				if (r === "last") i.reverse();
				else if (r === "prev" || r === "next") {
					r === "prev" && i.reverse();
					let t = i.indexOf(e.currentTarget);
					i = n.loop.value ? vx(i, t + 1) : i.slice(t + 1);
				}
				k(() => _x(i));
			}
		}
		let { forwardRef: d, currentElement: f } = Y(), p = de();
		H(f, (e) => {
			p.value = e;
		}, {
			immediate: !0,
			flush: "post"
		}), da(p, "keydown", u);
		function h(e) {
			p.value = e.currentTarget;
		}
		return (t, r) => (P(), c(B(l), null, {
			default: U(() => [m(B(X), {
				ref: B(d),
				tabindex: a.value ? 0 : -1,
				"data-orientation": B(n).orientation.value,
				"data-active": e.active ? "" : void 0,
				"data-disabled": e.focusable ? void 0 : "",
				as: e.as,
				"as-child": e.asChild,
				onMousedown: r[0] ||= (t) => {
					e.focusable ? B(n).onItemFocus(i.value) : t.preventDefault();
				},
				onFocus: r[1] ||= (e) => B(n).onItemFocus(i.value),
				onFocusin: h
			}, {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 8, [
				"tabindex",
				"data-orientation",
				"data-active",
				"data-disabled",
				"as",
				"as-child"
			])]),
			_: 3
		}));
	}
}), [J9, Y9] = /*#__PURE__*/ J("CheckboxGroupRoot"), [X9, Z9] = /*#__PURE__*/ J("FieldRoot"), Q9 = /* @__PURE__ */ g({
	__name: "Label",
	props: {
		for: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "label"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (P(), c(B(X), O(t, { onMousedown: n[0] ||= (e) => {
			!e.defaultPrevented && e.detail > 1 && e.preventDefault();
		} }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function $9(e) {
	return e === "indeterminate";
}
function eS(e) {
	return $9(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
var [tS, nS] = /*#__PURE__*/ J("CheckboxRoot"), rS = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "CheckboxRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		value: {
			type: null,
			required: !1,
			default: "on"
		},
		id: {
			type: String,
			required: !1
		},
		trueValue: {
			type: null,
			required: !1,
			default: () => !0
		},
		falseValue: {
			type: null,
			required: !1,
			default: () => !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, i = t, { forwardRef: a, currentElement: o } = Y(), d = J9(null), f = X9(null), p = Ca(n, "modelValue", i, {
			defaultValue: n.defaultValue ?? n.falseValue,
			passive: n.modelValue === void 0
		}), m = s(() => {
			let e = d?.max.value;
			if (x2(e)) return !1;
			let t = d.modelValue.value ?? [];
			return !S2(t, n.value) && t.length >= e;
		}), h = s(() => !!(d?.disabled.value || n.disabled || f?.disabled.value)), g = s(() => h.value || m.value), _ = s(() => !!f && !d), v = s(() => n.id ?? (_.value ? f?.fieldId.value : void 0)), y = s(() => n.name ?? f?.name.value), b = s(() => f ? n.required || f.required.value : n.required), x = s(() => g2(p.value, n.trueValue)), S = s(() => x2(d?.modelValue.value) ? p.value === "indeterminate" ? "indeterminate" : x.value : S2(d.modelValue.value, n.value));
		function C() {
			if (g.value) return;
			let e = S.value !== !0;
			if (x2(d?.modelValue.value)) p.value === "indeterminate" ? p.value = n.trueValue : p.value = x.value ? n.falseValue : n.trueValue;
			else {
				let e = [...d.modelValue.value || []];
				if (S2(e, n.value)) {
					let t = e.findIndex((e) => g2(e, n.value));
					e.splice(t, 1);
				} else e.push(n.value);
				d.modelValue.value = e;
			}
			_.value && f?.handleControlInput({ value: e });
		}
		H(S, (e) => {
			_.value && f?.reportControlState({ filled: e === !0 });
		});
		let w = mb(o), T = _b(), E = ve(), ee = s(() => {
			if (!E["aria-label"]) return v.value && o.value ? document.querySelector(`[for="${v.value}"]`)?.innerText : void 0;
		});
		function D() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				"aria-labelledby": e(E["aria-labelledby"], _.value ? f?.labelId.value : void 0),
				"aria-describedby": e(E["aria-describedby"], f?.describedBy.value),
				"aria-invalid": E["aria-invalid"] ?? (f?.invalid.value || void 0)
			};
		}
		function k() {
			f?.handleControlFocus();
		}
		function A() {
			_.value ? f?.handleControlBlur() : f?.reportControlState({
				focused: !1,
				touched: !0
			});
		}
		let j;
		return M(() => {
			_.value && (j = f?.registerControl({
				id: () => v.value,
				element: () => o.value,
				getValue: () => S.value,
				required: () => n.required,
				isFilled: (e) => e === !0
			}));
		}), ne(() => j?.()), nS({
			disabled: h,
			state: S
		}), (t, n) => (P(), u(r, null, [(P(), c(le(B(d)?.rovingFocus.value ? B(q9) : B(X)), O({
			...B(f)?.dataAttributes.value,
			...t.$attrs,
			...B(T),
			...D()
		}, {
			id: v.value,
			ref: B(a),
			role: "checkbox",
			"as-child": e.asChild,
			as: e.as,
			type: e.as === "button" ? "button" : void 0,
			"aria-checked": B($9)(S.value) ? "mixed" : S.value,
			"aria-required": b.value,
			"aria-label": t.$attrs["aria-label"] || ee.value,
			"data-state": B(eS)(S.value),
			"aria-disabled": g.value ? "true" : void 0,
			"data-disabled": h.value ? "" : void 0,
			disabled: h.value,
			focusable: B(d)?.rovingFocus.value ? !h.value : void 0,
			onKeydown: Ee(Oe(() => {}, ["prevent"]), ["enter"]),
			onClick: C,
			onFocus: k,
			onBlur: A
		}), {
			default: U(() => [R(t.$slots, "default", {
				modelValue: B(p),
				state: S.value
			})]),
			_: 3
		}, 16, [
			"id",
			"as-child",
			"as",
			"type",
			"aria-checked",
			"aria-required",
			"aria-label",
			"data-state",
			"aria-disabled",
			"data-disabled",
			"disabled",
			"focusable",
			"onKeydown"
		])), B(w) && y.value && !B(d) ? (P(), c(B(lx), O({
			key: 0,
			type: "checkbox",
			checked: !!S.value,
			name: y.value,
			value: e.value,
			disabled: h.value,
			required: b.value
		}, B(T)), null, 16, [
			"checked",
			"name",
			"value",
			"disabled",
			"required"
		])) : l("v-if", !0)], 64));
	}
}), iS = /* @__PURE__ */ g({
	__name: "CheckboxIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let { forwardRef: t } = Y(), n = tS();
		return (r, i) => (P(), c(B(zb), { present: e.forceMount || B($9)(B(n).state.value) || B(n).state.value === !0 }, {
			default: U(() => [m(B(X), O({
				ref: B(t),
				"data-state": B(eS)(B(n).state.value),
				"data-disabled": B(n).disabled.value ? "" : void 0,
				style: { pointerEvents: "none" },
				"as-child": e.asChild,
				as: e.as
			}, r.$attrs), {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 16, [
				"data-state",
				"data-disabled",
				"as-child",
				"as"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), [aS, oS] = /*#__PURE__*/ J(["SliderVertical", "SliderHorizontal"]), [sS, cS] = /*#__PURE__*/ J("SliderRoot"), lS = /* @__PURE__ */ g({
	__name: "MenuAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(Lx), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function uS() {
	let e = I(!1);
	return M(() => {
		da("keydown", () => {
			e.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), da(["pointerdown", "pointermove"], () => {
			e.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), e;
}
var dS = Qi(uS), [fS, pS] = /*#__PURE__*/ J(["MenuRoot", "MenuSub"], "MenuContext"), [mS, hS] = /*#__PURE__*/ J("MenuRoot"), gS = /* @__PURE__ */ g({
	__name: "MenuRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: !1
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { modal: i, dir: a } = he(n), o = cb(a), s = Ca(n, "open", r), l = I(), u = dS();
		return pS({
			open: s,
			onOpenChange: (e) => {
				s.value = e;
			},
			content: l,
			onContentChange: (e) => {
				l.value = e;
			}
		}), hS({
			onClose: () => {
				s.value = !1;
			},
			isUsingKeyboardRef: u,
			dir: o,
			modal: i
		}), (e, t) => (P(), c(B(Ix), null, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}));
	}
}), [_S, vS] = /*#__PURE__*/ J("MenuContent"), yS = /* @__PURE__ */ g({
	__name: "MenuContentImpl",
	props: /* @__PURE__ */ ee({
		loop: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		disableOutsideScroll: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...G7 }),
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = fS(), a = mS(), { trapFocus: o, disableOutsidePointerEvents: s, loop: l } = he(n);
		fb(), R2(s.value);
		let u = I(""), d = I(0), f = I(0), p = I(null), h = I("right"), g = I(0), _ = I(null), v = I(), { forwardRef: y, currentElement: b } = Y(), { handleTypeaheadSearch: x } = Pb(), S = I();
		function C(e) {
			let t = T2(e, S.value || y2(), b.value, {
				loop: l.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !1,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			t && (S.value = t, t.scrollIntoView({ block: "nearest" }));
		}
		function w() {
			S.value && S.value.click();
		}
		let T = I(), E = I();
		H(S, (e) => {
			if (E.value && (e === void 0 || e !== E.value.trigger.value)) {
				if (e === void 0) return;
				E.value.onOpenChange(!1), E.value = void 0;
			}
		}), H(b, (e) => {
			i.onContentChange(e);
		}), ie(() => {
			window.clearTimeout(d.value);
		});
		function ee(e) {
			return h.value === p.value?.side && M8(e, p.value?.area);
		}
		async function D(e) {
			r("openAutoFocus", e), e.defaultPrevented || (e.preventDefault(), b.value?.focus({ preventScroll: !0 }));
		}
		function O(e) {
			if (e.defaultPrevented) return;
			let t = e.target, n = t.closest("[data-reka-menu-content]") === e.currentTarget, r = ["input", "textarea"].includes(t.tagName.toLowerCase()), i = e.ctrlKey || e.altKey || e.metaKey, o = e.key.length === 1, s = T2(e, y2(), b.value, {
				loop: l.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !0,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (s) return s?.focus();
			if (e.code === "Space") return;
			let c = v.value?.getItems() ?? [];
			if (n && (e.key === "Tab" && a.modal.value && e.preventDefault(), !i && o && !r && x(e.key, c)), e.target !== b.value || !D8.includes(e.key)) return;
			e.preventDefault();
			let u = [...c.map((e) => e.ref)];
			E8.includes(e.key) && u.reverse(), A8(u);
		}
		function k(e) {
			e?.currentTarget?.contains?.(e.target) || (window.clearTimeout(d.value), u.value = "");
		}
		function A(e) {
			if (!N8(e)) return;
			let t = e.target, n = g.value !== e.clientX;
			if ((e?.currentTarget)?.contains(t) && n) {
				let t = e.clientX > g.value ? "right" : "left";
				h.value = t, g.value = e.clientX;
			}
		}
		function j(e) {
			N8(e) && T.value && T.value.focus();
		}
		return vS({
			onItemEnter: (e) => !!ee(e),
			onItemLeave: (e) => ee(e) ? !0 : (["INPUT", "TEXTAREA"].includes(y2()?.tagName || "") || b.value?.focus(), _.value = null, !1),
			onTriggerLeave: (e) => !!ee(e),
			searchRef: u,
			highlightedElement: S,
			onKeydownNavigation: C,
			onKeydownEnter: w,
			filterElement: T,
			onFilterElementChange: (e) => {
				T.value = e;
			},
			activeSubmenuContext: E,
			pointerGraceTimerRef: f,
			onPointerGraceIntentChange: (e) => {
				p.value = e;
			}
		}), (t, n) => (P(), c(B(S8), {
			"as-child": "",
			trapped: B(o),
			onMountAutoFocus: D,
			onUnmountAutoFocus: n[7] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [m(B(s8), {
				"as-child": "",
				"disable-outside-pointer-events": B(s),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onPointerDownOutside: n[3] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: n[4] ||= (e) => r("focusOutside", e),
				onInteractOutside: n[5] ||= (e) => r("interactOutside", e),
				onDismiss: n[6] ||= (e) => r("dismiss")
			}, {
				default: U(() => [m(B(K9), {
					ref_key: "rovingFocusGroupRef",
					ref: v,
					"current-tab-stop-id": _.value,
					"onUpdate:currentTabStopId": n[0] ||= (e) => _.value = e,
					"as-child": "",
					orientation: "vertical",
					dir: B(a).dir.value,
					loop: B(l),
					onEntryFocus: n[1] ||= (e) => {
						r("entryFocus", e), B(a).isUsingKeyboardRef.value || e.preventDefault();
					}
				}, {
					default: U(() => [m(B(J7), {
						ref: B(y),
						role: "menu",
						as: e.as,
						"as-child": e.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": B(O8)(B(i).open.value),
						dir: B(a).dir.value,
						side: e.side,
						"side-offset": e.sideOffset,
						align: e.align,
						"align-offset": e.alignOffset,
						"avoid-collisions": e.avoidCollisions,
						"collision-boundary": e.collisionBoundary,
						"collision-padding": e.collisionPadding,
						"arrow-padding": e.arrowPadding,
						"prioritize-position": e.prioritizePosition,
						"position-strategy": e.positionStrategy,
						"update-position-strategy": e.updatePositionStrategy,
						sticky: e.sticky,
						"hide-when-detached": e.hideWhenDetached,
						reference: e.reference,
						onKeydown: O,
						onBlur: k,
						onPointermove: A,
						onPointerenter: j
					}, {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 8, [
						"as",
						"as-child",
						"data-state",
						"dir",
						"side",
						"side-offset",
						"align",
						"align-offset",
						"avoid-collisions",
						"collision-boundary",
						"collision-padding",
						"arrow-padding",
						"prioritize-position",
						"position-strategy",
						"update-position-strategy",
						"sticky",
						"hide-when-detached",
						"reference"
					])]),
					_: 3
				}, 8, [
					"current-tab-stop-id",
					"dir",
					"loop"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), bS = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "MenuItemImpl",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = _S(), { forwardRef: r, currentElement: i } = Y(), { CollectionItem: a } = ox(), o = I(!1), l = s(() => o.value || i.value != null && n.highlightedElement.value === i.value);
		async function u(e) {
			if (!e.defaultPrevented && N8(e)) {
				if (t.disabled) n.onItemLeave(e);
				else if (!n.onItemEnter(e)) {
					let t = e.currentTarget;
					n.highlightedElement.value = t, ["INPUT", "TEXTAREA"].includes(y2()?.tagName || "") || t.focus({ preventScroll: !0 });
				}
			}
		}
		async function d(e) {
			await k(), e.defaultPrevented || N8(e) && n.highlightedElement.value === i.value && !n.onItemLeave(e) && n.highlightedElement.value === i.value && (n.highlightedElement.value = void 0);
		}
		return (t, i) => (P(), c(B(a), { value: { textValue: e.textValue } }, {
			default: U(() => [m(B(X), O({
				ref: B(r),
				role: "menuitem",
				tabindex: "-1"
			}, t.$attrs, {
				as: e.as,
				"as-child": e.asChild,
				"aria-disabled": e.disabled || void 0,
				"data-disabled": e.disabled ? "" : void 0,
				"data-highlighted": l.value ? "" : void 0,
				onPointermove: u,
				onPointerleave: d,
				onFocus: i[0] ||= async (t) => {
					let r = t.currentTarget;
					await k(), t.defaultPrevented || e.disabled || (o.value = !0, B(n).highlightedElement.value = r);
				},
				onBlur: i[1] ||= async (e) => {
					await k(), e.defaultPrevented || (o.value = !1);
				}
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"aria-disabled",
				"data-disabled",
				"data-highlighted"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), xS = /* @__PURE__ */ g({
	__name: "MenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, { forwardRef: i, currentElement: a } = Y(), o = mS(), s = _S(), l = I(!1);
		async function u() {
			let e = a.value;
			if (!n.disabled && e) {
				let e = new CustomEvent(C8, {
					bubbles: !0,
					cancelable: !0
				});
				r("select", e), await k(), e.defaultPrevented ? l.value = !1 : o.onClose();
			}
		}
		return (t, r) => (P(), c(bS, O(n, {
			ref: B(i),
			onClick: u,
			onPointerdown: r[0] ||= () => {
				l.value = !0;
			},
			onPointerup: r[1] ||= async (e) => {
				await k(), e.defaultPrevented || l.value || e.currentTarget?.click();
			},
			onKeydown: r[2] ||= async (t) => {
				let n = B(s).searchRef.value !== "";
				e.disabled || n && t.key === " " || B(w8).includes(t.key) && (t.currentTarget?.click(), t.preventDefault());
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [SS, CS] = /*#__PURE__*/ J(["MenuCheckboxItem", "MenuRadioItem"], "MenuItemIndicatorContext"), wS = /* @__PURE__ */ g({
	__name: "MenuRootContentModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(n, r), a = fS(), { forwardRef: o, currentElement: s } = Y();
		return Db(s), (e, t) => (P(), c(yS, O(B(i), {
			ref: B(o),
			"trap-focus": B(a).open.value,
			"disable-outside-pointer-events": B(a).open.value,
			"disable-outside-scroll": !0,
			onDismiss: t[0] ||= (e) => B(a).onOpenChange(!1),
			onFocusOutside: t[1] ||= Oe((e) => r("focusOutside", e), ["prevent"])
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus", "disable-outside-pointer-events"]));
	}
}), TS = /* @__PURE__ */ g({
	__name: "MenuRootContentNonModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = gb(e, t), r = fS();
		return (e, t) => (P(), c(yS, O(B(n), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: t[0] ||= (e) => B(r).onOpenChange(!1)
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ES = /* @__PURE__ */ g({
	__name: "MenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = gb(e, t), r = fS(), i = mS();
		return (t, a) => (P(), c(B(zb), { present: e.forceMount || B(r).open.value }, {
			default: U(() => [B(i).modal.value ? (P(), c(wS, j(O({ key: 0 }, {
				...t.$attrs,
				...B(n)
			})), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16)) : (P(), c(TS, j(O({ key: 1 }, {
				...t.$attrs,
				...B(n)
			})), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), [DS, OS] = /*#__PURE__*/ J("MenuGroup"), kS = /* @__PURE__ */ g({
	__name: "MenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(W8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [AS, jS] = /*#__PURE__*/ J("MenuRadioGroup"), [MS, NS] = /*#__PURE__*/ J("MenuSub"), [PS, FS] = /*#__PURE__*/ J("ContextMenuRoot"), [IS, LS] = /*#__PURE__*/ J("PopoverRoot"), RS = /* @__PURE__ */ g({
	__name: "PopoverRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { modal: i } = he(n), a = Ca(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		return LS({
			contentId: "",
			triggerId: "",
			modal: i,
			open: a,
			onOpenChange: (e) => {
				a.value = e;
			},
			onOpenToggle: () => {
				a.value = !a.value;
			},
			triggerElement: I(),
			hasCustomAnchor: I(!1)
		}), (e, t) => (P(), c(B(Ix), null, {
			default: U(() => [R(e.$slots, "default", {
				open: B(a),
				close: () => a.value = !1
			})]),
			_: 3
		}));
	}
}), zS = /* @__PURE__ */ g({
	__name: "PopoverContentImpl",
	props: {
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = hb(G(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: a } = Y(), o = IS();
		return fb(), (t, n) => (P(), c(B(S8), {
			"as-child": "",
			loop: "",
			trapped: e.trapFocus,
			onMountAutoFocus: n[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: n[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [m(B(s8), {
				"as-child": "",
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				onPointerDownOutside: n[0] ||= (e) => r("pointerDownOutside", e),
				onInteractOutside: n[1] ||= (e) => r("interactOutside", e),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: n[3] ||= (e) => r("focusOutside", e),
				onDismiss: n[4] ||= (e) => B(o).onOpenChange(!1)
			}, {
				default: U(() => [m(B(J7), O(B(i), {
					id: B(o).contentId,
					ref: B(a),
					"data-state": B(o).open.value ? "open" : "closed",
					"aria-labelledby": B(o).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: U(() => [R(t.$slots, "default")]),
					_: 3
				}, 16, [
					"id",
					"data-state",
					"aria-labelledby"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), BS = /* @__PURE__ */ g({
	__name: "PopoverContentModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = IS(), a = I(!1);
		R2(!0);
		let o = gb(n, r), { forwardRef: s, currentElement: l } = Y();
		return Db(l), (e, t) => (P(), c(zS, O(B(o), {
			ref: B(s),
			"trap-focus": B(i).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: t[0] ||= Oe((e) => {
				r("closeAutoFocus", e), a.value || B(i).triggerElement.value?.focus();
			}, ["prevent"]),
			onPointerDownOutside: t[1] ||= (e) => {
				r("pointerDownOutside", e);
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, i = t.button === 2 || n;
				a.value = i;
			},
			onFocusOutside: t[2] ||= Oe(() => {}, ["prevent"])
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
}), VS = /* @__PURE__ */ g({
	__name: "PopoverContentNonModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = IS(), a = I(!1), o = I(!1), s = gb(n, r);
		return (e, t) => (P(), c(zS, O(B(s), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				r("closeAutoFocus", e), e.defaultPrevented || (a.value || B(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= async (e) => {
				r("interactOutside", e), e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				B(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), HS = /* @__PURE__ */ g({
	__name: "PopoverContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = IS(), a = gb(n, r), { forwardRef: o } = Y();
		return i.contentId ||= kb(void 0, "reka-popover-content"), (t, n) => (P(), c(B(zb), { present: e.forceMount || B(i).open.value }, {
			default: U(() => [B(i).modal.value ? (P(), c(BS, O({ key: 0 }, B(a), { ref: B(o) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16)) : (P(), c(VS, O({ key: 1 }, B(a), { ref: B(o) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), US = /* @__PURE__ */ g({
	__name: "PopoverPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(W8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), WS = /* @__PURE__ */ g({
	__name: "PopoverTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = IS(), { forwardRef: r, currentElement: i } = Y();
		return n.triggerId ||= kb(void 0, "reka-popover-trigger"), n.contentId ||= kb(void 0, "reka-popover-content"), M(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (P(), c(le(B(n).hasCustomAnchor.value ? B(X) : B(Lx)), { "as-child": "" }, {
			default: U(() => [m(B(X), {
				id: B(n).triggerId,
				ref: B(r),
				type: e.as === "button" ? "button" : void 0,
				"aria-haspopup": "dialog",
				"aria-expanded": B(n).open.value,
				"aria-controls": B(n).open.value ? B(n).contentId : void 0,
				"data-state": B(n).open.value ? "open" : "closed",
				as: e.as,
				"as-child": t.asChild,
				onClick: B(n).onOpenToggle
			}, {
				default: U(() => [R(i.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"aria-expanded",
				"aria-controls",
				"data-state",
				"as",
				"as-child",
				"onClick"
			])]),
			_: 3
		}));
	}
}), [GS, KS] = /*#__PURE__*/ J("RangeCalendarRoot"), [qS, JS] = /*#__PURE__*/ J("DropdownMenuRoot"), YS = /* @__PURE__ */ g({
	__name: "DropdownMenuRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		Y();
		let i = Ca(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), a = I(), { modal: o, dir: s } = he(n), l = cb(s);
		return JS({
			open: i,
			onOpenChange: (e) => {
				i.value = e;
			},
			onOpenToggle: () => {
				i.value = !i.value;
			},
			triggerId: "",
			triggerElement: a,
			contentId: "",
			modal: o,
			dir: l
		}), (e, t) => (P(), c(B(gS), {
			open: B(i),
			"onUpdate:open": t[0] ||= (e) => w(i) ? i.value = e : null,
			dir: B(l),
			modal: B(o)
		}, {
			default: U(() => [R(e.$slots, "default", { open: B(i) })]),
			_: 3
		}, 8, [
			"open",
			"dir",
			"modal"
		]));
	}
}), XS = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "DropdownMenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		Y();
		let r = qS(), i = I(!1);
		function a(e) {
			e.defaultPrevented || (i.value || setTimeout(() => {
				r.triggerElement.value?.focus();
			}, 0), i.value = !1, e.preventDefault());
		}
		return r.contentId ||= kb(void 0, "reka-dropdown-menu-content"), (e, t) => (P(), c(B(ES), O({
			id: B(r).contentId,
			"aria-labelledby": B(r)?.triggerId,
			style: {
				"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
				"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
				"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
			}
		}, {
			...B(n),
			...B(k8)(e.$attrs)
		}, {
			onCloseAutoFocus: a,
			onInteractOutside: t[0] ||= (e) => {
				if (e.defaultPrevented) return;
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, a = t.button === 2 || n;
				(!B(r).modal.value || a) && (i.value = !0), B(r).triggerElement.value?.contains(e.target) && e.preventDefault();
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id", "aria-labelledby"]));
	}
}), ZS = /* @__PURE__ */ g({
	__name: "DropdownMenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = lb(t);
		return Y(), (e, t) => (P(), c(B(xS), j(b({
			...n,
			...B(r)
		})), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), QS = /* @__PURE__ */ g({
	__name: "DropdownMenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(kS), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), $S = /* @__PURE__ */ g({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = qS(), { forwardRef: r, currentElement: i } = Y();
		return M(() => {
			n.triggerElement = i;
		}), n.triggerId ||= kb(void 0, "reka-dropdown-menu-trigger"), (i, a) => (P(), c(B(lS), { "as-child": "" }, {
			default: U(() => [m(B(X), {
				id: B(n).triggerId,
				ref: B(r),
				type: e.as === "button" ? "button" : void 0,
				"as-child": t.asChild,
				as: e.as,
				"aria-haspopup": "menu",
				"aria-expanded": B(n).open.value,
				"aria-controls": B(n).open.value ? B(n).contentId : void 0,
				"data-disabled": e.disabled ? "" : void 0,
				disabled: e.disabled,
				"data-state": B(n).open.value ? "open" : "closed",
				onClick: a[0] ||= async (t) => {
					t.defaultPrevented || !e.disabled && t.button === 0 && t.ctrlKey === !1 && (B(n)?.onOpenToggle(), await k(), B(n).open.value && t.preventDefault());
				},
				onKeydown: a[1] ||= Ee((t) => {
					e.disabled || t.defaultPrevented || (["Enter", " "].includes(t.key) && B(n).onOpenToggle(), t.key === "ArrowDown" && B(n).onOpenChange(!0), [
						"Enter",
						" ",
						"ArrowDown"
					].includes(t.key) && t.preventDefault());
				}, [
					"enter",
					"space",
					"arrow-down"
				])
			}, {
				default: U(() => [R(i.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"as-child",
				"as",
				"aria-expanded",
				"aria-controls",
				"data-disabled",
				"disabled",
				"data-state"
			])]),
			_: 3
		}));
	}
}), [eC, tC] = /*#__PURE__*/ J("HoverCardRoot"), [nC, rC] = /*#__PURE__*/ J("MenubarRoot"), [iC, aC] = /*#__PURE__*/ J("MenubarMenu"), [oC, sC] = /*#__PURE__*/ J(["NavigationMenuRoot", "NavigationMenuSub"], "NavigationMenuContext"), [cC, lC] = /*#__PURE__*/ J("NavigationMenuItem"), uC = /* @__PURE__ */ new Map(), dC = !1;
try {
	dC = new Intl.NumberFormat("de-DE", { signDisplay: "exceptZero" }).resolvedOptions().signDisplay === "exceptZero";
} catch {}
var fC = !1;
try {
	fC = new Intl.NumberFormat("de-DE", {
		style: "unit",
		unit: "degree"
	}).resolvedOptions().style === "unit";
} catch {}
var pC = { degree: { narrow: {
	default: "°",
	"ja-JP": " 度",
	"zh-TW": "度",
	"sl-SI": " °"
} } }, mC = class {
	constructor(e, t = {}) {
		this.numberFormatter = hC(e, t), this.options = t;
	}
	format(e) {
		let t = "";
		if (t = !dC && this.options.signDisplay != null ? gC(this.numberFormatter, this.options.signDisplay, e) : this.numberFormatter.format(e), this.options.style === "unit" && !fC) {
			let { unit: e, unitDisplay: n = "short", locale: r } = this.resolvedOptions();
			if (!e) return t;
			let i = pC[e]?.[n];
			t += i[r] || i.default;
		}
		return t;
	}
	formatToParts(e) {
		return this.numberFormatter.formatToParts(e);
	}
	formatRange(e, t) {
		if (typeof this.numberFormatter.formatRange == "function") return this.numberFormatter.formatRange(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		return `${this.format(e)} \u{2013} ${this.format(t)}`;
	}
	formatRangeToParts(e, t) {
		if (typeof this.numberFormatter.formatRangeToParts == "function") return this.numberFormatter.formatRangeToParts(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		let n = this.numberFormatter.formatToParts(e), r = this.numberFormatter.formatToParts(t);
		return [
			...n.map((e) => ({
				...e,
				source: "startRange"
			})),
			{
				type: "literal",
				value: " – ",
				source: "shared"
			},
			...r.map((e) => ({
				...e,
				source: "endRange"
			}))
		];
	}
	resolvedOptions() {
		let e = this.numberFormatter.resolvedOptions();
		return !dC && this.options.signDisplay != null && (e = {
			...e,
			signDisplay: this.options.signDisplay
		}), !fC && this.options.style === "unit" && (e = {
			...e,
			style: "unit",
			unit: this.options.unit,
			unitDisplay: this.options.unitDisplay
		}), e;
	}
};
function hC(e, t = {}) {
	let { numberingSystem: n } = t;
	if (n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`), t.style === "unit" && !fC) {
		let { unit: e, unitDisplay: n = "short" } = t;
		if (!e) throw Error("unit option must be provided with style: \"unit\"");
		if (!pC[e]?.[n]) throw Error(`Unsupported unit ${e} with unitDisplay = ${n}`);
		t = {
			...t,
			style: "decimal"
		};
	}
	let r = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (uC.has(r)) return uC.get(r);
	let i = new Intl.NumberFormat(e, t);
	return uC.set(r, i), i;
}
function gC(e, t, n) {
	if (t === "auto") return e.format(n);
	if (t === "never") return e.format(Math.abs(n));
	{
		let r = !1;
		if (t === "always" ? r = n > 0 || Object.is(n, 0) : t === "exceptZero" && (Object.is(n, -0) || Object.is(n, 0) ? n = Math.abs(n) : r = n > 0), r) {
			let t = e.format(-n), r = e.format(n), i = t.replace(r, "").replace(/\u200e|\u061C/, "");
			return [...i].length !== 1 && console.warn("@react-aria/i18n polyfill for NumberFormat signDisplay: Unsupported case"), t.replace(r, "!!!").replace(i, "+").replace("!!!", r);
		}
		return e.format(n);
	}
}
var _C = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), vC = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], yC = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return xC(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return xC(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return xC(this.locale, this.options, e).options.numberingSystem;
	}
}, bC = /* @__PURE__ */ new Map();
function xC(e, t, n) {
	let r = SC(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of vC) if (i !== r.options.numberingSystem) {
			let r = SC(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function SC(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = bC.get(n);
	return r || (r = new CC(e, t), bC.set(n, r)), r;
}
var CC = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = EC(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
	}
	parse(e) {
		let t = this.formatter.resolvedOptions().useGrouping, n = this.sanitize(e);
		if (!t && this.symbols.group && n.includes(this.symbols.group)) return NaN;
		if (this.symbols.group && (n = n.replaceAll(this.symbols.group, "")), this.symbols.decimal && (n = n.replace(this.symbols.decimal, ".")), this.symbols.minusSign && (n = n.replace(this.symbols.minusSign, "-")), n = n.replace(this.symbols.numeral, this.symbols.index), this.options.style === "percent") {
			let e = n.indexOf("-");
			n = n.replace("-", ""), n = n.replace("+", "");
			let t = n.indexOf(".");
			t === -1 && (t = n.length), n = n.replace(".", ""), n = t - 2 == 0 ? `0.${n}` : t - 2 == -1 ? `0.0${n}` : t - 2 == -2 ? "0.00" : `${n.slice(0, t - 2)}.${n.slice(t - 2)}`, e > -1 && (n = `-${n}`);
		}
		let r = n ? +n : NaN;
		if (isNaN(r)) return NaN;
		if (this.options.style === "percent") {
			let e = {
				...this.options,
				style: "decimal",
				minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
				maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
			};
			return new yC(this.locale, e).parse(new mC(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && _C.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = DC(e, ",", this.symbols.decimal), e = DC(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = DC(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = DC(e, "'", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = DC(e, " ", this.symbols.group), e = DC(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -1e400, n = 1e400) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = DC(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, wC = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), TC = [
	0,
	4,
	2,
	1,
	11,
	20,
	3,
	7,
	100,
	21,
	.1,
	1.1
];
function EC(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = TC.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: TC[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !wC.has(e.type)).map((e) => OC(e.value)), m = s.flatMap((e) => e.filter((e) => !wC.has(e.type)).map((e) => OC(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
	return {
		minusSign: l,
		plusSign: u,
		decimal: d,
		group: f,
		literals: g,
		numeral: y,
		numerals: _,
		index: (e) => String(v.get(e)),
		noNumeralUnits: c
	};
}
function DC(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function OC(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var [kC, AC] = /*#__PURE__*/ J("NumberFieldRoot"), [jC, MC] = /*#__PURE__*/ J("PaginationRoot"), [NC, PC] = /*#__PURE__*/ J("PinInputRoot"), [FC, IC] = /*#__PURE__*/ J("ProgressRoot"), [LC, RC] = /*#__PURE__*/ J("RadioGroupRoot"), [zC, BC] = /*#__PURE__*/ J("RadioGroupItem"), [VC, HC] = /*#__PURE__*/ J("ScrollAreaRoot"), [UC, WC] = /*#__PURE__*/ J("ScrollAreaScrollbar"), [GC, KC] = /*#__PURE__*/ J("ScrollAreaScrollbarVisible"), qC = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], JC = [" ", "Enter"];
function YC(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => XC(e, t, n)) : XC(e, t, n);
}
function XC(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : g2(e, t);
}
function ZC(e) {
	return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
var QC = ["value"], [$C, ew] = /*#__PURE__*/ J("SelectRoot"), tw = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SelectRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		nullableValue: {
			type: String,
			required: !1,
			default: ""
		},
		by: {
			type: [String, Function],
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		autocomplete: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue", "update:open"],
	setup(e, { emit: t }) {
		let n = e, i = t, { multiple: a, dir: o } = he(n), d = X9(null), f = s(() => n.name ?? d?.name.value), p = s(() => d ? n.required || d.required.value : n.required), m = s(() => !!(n.disabled || d?.disabled.value)), h = Ca(n, "modelValue", i, {
			defaultValue: n.defaultValue ?? (a.value ? [] : void 0),
			passive: n.modelValue === void 0,
			deep: !0
		}), g = Ca(n, "open", i, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), _ = I(), v = I(), y = I({
			x: 0,
			y: 0
		}), b = s(() => a.value && Array.isArray(h.value) ? h.value?.length === 0 : x2(h.value));
		H(h, () => {
			d?.reportControlState({ filled: !b.value });
		}), ox({ isProvider: !0 });
		let x = cb(o), S = mb(_), C = I(/* @__PURE__ */ new Set()), w = s(() => Array.from(C.value).map((e) => e.value).join(";"));
		function T(e) {
			let t;
			if (a.value) {
				let r = Array.isArray(h.value) ? [...h.value] : [], i = r.findIndex((t) => XC(t, e, n.by));
				i === -1 ? r.push(e) : r.splice(i, 1), t = [...r];
			} else t = e;
			h.value = t, d?.handleControlInput({ value: t });
		}
		function E(e) {
			return Array.from(C.value).find((t) => YC(e, t.value, n.by));
		}
		return ew({
			triggerElement: _,
			onTriggerChange: (e) => {
				_.value = e;
			},
			valueElement: v,
			onValueElementChange: (e) => {
				v.value = e;
			},
			contentId: "",
			modelValue: h,
			onValueChange: T,
			by: n.by,
			open: g,
			multiple: a,
			required: p,
			onOpenChange: (e) => {
				g.value = e;
			},
			dir: x,
			triggerPointerDownPosRef: y,
			disabled: m,
			isEmptyModelValue: b,
			optionsSet: C,
			onOptionAdd: (e) => {
				let t = E(e.value);
				t && C.value.delete(t), C.value.add(e);
			},
			onOptionRemove: (e) => {
				let t = E(e.value);
				t && C.value.delete(t);
			}
		}), (t, n) => (P(), c(B(Ix), null, {
			default: U(() => [R(t.$slots, "default", {
				modelValue: B(h),
				open: B(g)
			}), B(S) && f.value ? (P(), c(nw, {
				key: w.value,
				"aria-hidden": "true",
				tabindex: "-1",
				multiple: B(a),
				required: p.value,
				name: f.value,
				autocomplete: e.autocomplete,
				disabled: m.value,
				value: B(h)
			}, {
				default: U(() => [B(x2)(B(h)) ? (P(), u("option", {
					key: 0,
					value: e.nullableValue
				}, null, 8, QC)) : l("v-if", !0), (P(!0), u(r, null, L(Array.from(C.value), (e) => (P(), u("option", O({ key: e.value ?? "" }, { ref_for: !0 }, e), null, 16))), 128))]),
				_: 1
			}, 8, [
				"multiple",
				"required",
				"name",
				"autocomplete",
				"disabled",
				"value"
			])) : l("v-if", !0)]),
			_: 3
		}));
	}
}), nw = /* @__PURE__ */ g({
	__name: "BubbleSelect",
	props: {
		autocomplete: {
			type: String,
			required: !1
		},
		autofocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		form: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		},
		size: {
			type: Number,
			required: !1
		},
		value: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = I(), r = $C();
		H(() => t.value, (e, t) => {
			let r = window.HTMLSelectElement.prototype, i = Object.getOwnPropertyDescriptor(r, "value").set;
			if (e !== t && i && n.value) {
				let t = new Event("change", { bubbles: !0 });
				i.call(n.value, e), n.value.dispatchEvent(t);
			}
		});
		function i(e) {
			r.onValueChange(e.target.value);
		}
		return (e, r) => (P(), c(B(sx), { "as-child": "" }, {
			default: U(() => [d("select", O({
				ref_key: "selectElement",
				ref: n
			}, t, { onInput: i }), [R(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), rw = /* @__PURE__ */ g({
	__name: "SelectPopperPosition",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1,
			default: 10
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = hb(e);
		return (e, n) => (P(), c(B(J7), O(B(t), { style: {
			boxSizing: "border-box",
			"--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-select-content-available-width": "var(--reka-popper-available-width)",
			"--reka-select-content-available-height": "var(--reka-popper-available-height)",
			"--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), iw = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [aw, ow] = /*#__PURE__*/ J("SelectContent"), sw = /* @__PURE__ */ g({
	__name: "SelectContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "item-aligned"
		},
		bodyLock: {
			type: Boolean,
			required: !1,
			default: !0
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = $C();
		fb(), R2(n.bodyLock);
		let { CollectionSlot: a, getItems: o } = ox(), l = I();
		Db(l);
		let { search: u, handleTypeaheadSearch: d } = Pb(), f = I(), p = I(), h = I(), g = I(!1), _ = I(!1), v = I(!1);
		function y() {
			p.value && l.value && A8([p.value, l.value]);
		}
		H(g, () => {
			y();
		});
		let { onOpenChange: b, triggerPointerDownPosRef: x } = i;
		xe((e) => {
			if (!l.value) return;
			let t = {
				x: 0,
				y: 0
			}, n = (e) => {
				t = {
					x: Math.abs(Math.round(e.pageX) - (x.value?.x ?? 0)),
					y: Math.abs(Math.round(e.pageY) - (x.value?.y ?? 0))
				};
			}, r = (e) => {
				e.pointerType !== "touch" && (t.x <= 10 && t.y <= 10 ? e.preventDefault() : l.value?.contains(e.target) || b(!1), document.removeEventListener("pointermove", n), x.value = null);
			};
			x.value !== null && (document.addEventListener("pointermove", n), document.addEventListener("pointerup", r, {
				capture: !0,
				once: !0
			})), e(() => {
				document.removeEventListener("pointermove", n), document.removeEventListener("pointerup", r, { capture: !0 });
			});
		});
		function S(e) {
			let t = e.ctrlKey || e.altKey || e.metaKey;
			if (e.key === "Tab" && e.preventDefault(), e.code === "Space") {
				if (u.value === "") return;
				e.preventDefault();
			}
			if (!t && e.key.length === 1 && d(e.key, o()), [
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			].includes(e.key)) {
				let t = [...o().map((e) => e.ref)];
				if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
					let r = e.target, i = t.indexOf(r);
					t = n.loop ? Fb(t, i + 1) : t.slice(i + 1);
				}
				setTimeout(() => A8(t)), e.preventDefault();
			}
		}
		let C = G(n, "loop"), w = hb(s(() => n.position === "popper" ? C : {}).value);
		return ow({
			content: l,
			viewport: f,
			onViewportChange: (e) => {
				f.value = e;
			},
			itemRefCallback: (e, t, n) => {
				let r = !_.value && !n, a = YC(i.modelValue.value, t, i.by);
				if (i.multiple.value) {
					if (v.value) return;
					(a || r) && (p.value = e, a && (v.value = !0));
				} else (a || r) && (p.value = e);
				r && (_.value = !0);
			},
			selectedItem: p,
			selectedItemText: h,
			onItemLeave: () => {
				l.value?.focus();
			},
			itemTextRefCallback: (e, t, n) => {
				let r = !_.value && !n;
				(YC(i.modelValue.value, t, i.by) || r) && (h.value = e);
			},
			focusSelectedItem: y,
			position: n.position,
			isPositioned: g,
			searchRef: u
		}), (t, n) => (P(), c(B(a), null, {
			default: U(() => [m(B(S8), {
				"as-child": "",
				onMountAutoFocus: n[6] ||= Oe(() => {}, ["prevent"]),
				onUnmountAutoFocus: n[7] ||= (e) => {
					r("closeAutoFocus", e), e.defaultPrevented || (B(i).triggerElement.value?.focus({ preventScroll: !0 }), e.preventDefault());
				}
			}, {
				default: U(() => [m(B(s8), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onFocusOutside: n[2] ||= Oe(() => {}, ["prevent"]),
					onDismiss: n[3] ||= (e) => B(i).onOpenChange(!1),
					onEscapeKeyDown: n[4] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: n[5] ||= (e) => r("pointerDownOutside", e)
				}, {
					default: U(() => [(P(), c(le(e.position === "popper" ? rw : uw), O({
						...t.$attrs,
						...B(w)
					}, {
						id: B(i).contentId,
						ref: (e) => {
							if (!e) return;
							let t = B(ua)(e);
							t?.hasAttribute("data-reka-popper-content-wrapper") ? l.value = t.firstElementChild : l.value = t;
						},
						role: "listbox",
						"data-state": B(i).open.value ? "open" : "closed",
						dir: B(i).dir.value,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none"
						},
						onContextmenu: n[0] ||= Oe(() => {}, ["prevent"]),
						onPlaced: n[1] ||= (e) => g.value = !0,
						onKeydown: S
					}), {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"data-state",
						"dir",
						"onKeydown"
					]))]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			})]),
			_: 3
		}));
	}
}), [cw, lw] = /*#__PURE__*/ J("SelectItemAlignedPosition"), uw = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SelectItemAlignedPosition",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, { getItems: i } = ox(), a = $C(), o = aw(), s = I(!1), c = I(!0), l = I(), { forwardRef: d, currentElement: f } = Y(), { viewport: p, selectedItem: h, selectedItemText: g, focusSelectedItem: _ } = o;
		function v() {
			if (a.triggerElement.value && a.valueElement.value && l.value && f.value && p?.value && h?.value && g?.value) {
				let e = a.triggerElement.value.getBoundingClientRect(), t = f.value.getBoundingClientRect(), n = a.valueElement.value.getBoundingClientRect(), o = g.value.getBoundingClientRect();
				if (a.dir.value !== "rtl") {
					let r = o.left - t.left, i = n.left - r, a = e.left - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = v2(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.left = `${d}px`;
				} else {
					let r = t.right - o.right, i = window.innerWidth - n.right - r, a = window.innerWidth - e.right - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = v2(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.right = `${d}px`;
				}
				let c = i().map((e) => e.ref), u = window.innerHeight - 20, d = p.value.scrollHeight, m = window.getComputedStyle(f.value), _ = Number.parseInt(m.borderTopWidth, 10), v = Number.parseInt(m.paddingTop, 10), y = Number.parseInt(m.borderBottomWidth, 10), b = Number.parseInt(m.paddingBottom, 10), x = _ + v + d + b + y, S = Math.min(h.value.offsetHeight * 5, x), C = window.getComputedStyle(p.value), w = Number.parseInt(C.paddingTop, 10), T = Number.parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - 10, ee = u - E, D = h.value.offsetHeight / 2, O = h.value.offsetTop + D, k = _ + v + O, A = x - k;
				if (k <= E) {
					let e = h.value === c.at(-1);
					l.value.style.bottom = "0px";
					let t = f.value.clientHeight - p.value.offsetTop - p.value.offsetHeight, n = k + Math.max(ee, D + (e ? T : 0) + t + y);
					l.value.style.height = `${n}px`;
				} else {
					let e = h.value === c[0];
					l.value.style.top = "0px";
					let t = Math.max(E, _ + p.value.offsetTop + (e ? w : 0) + D) + A;
					l.value.style.height = `${t}px`, p.value.scrollTop = k - E + p.value.offsetTop;
				}
				l.value.style.margin = "10px 0", l.value.style.minHeight = `${S}px`, l.value.style.maxHeight = `${u}px`, r("placed"), requestAnimationFrame(() => s.value = !0);
			}
		}
		let y = I("");
		M(async () => {
			await k(), v(), f.value && (y.value = window.getComputedStyle(f.value).zIndex);
		});
		function b(e) {
			e && c.value === !0 && (v(), _?.(), c.value = !1);
		}
		return Sa(a.triggerElement, () => {
			v();
		}), lw({
			contentWrapper: l,
			shouldExpandOnScrollRef: s,
			onScrollButtonChange: b
		}), (e, t) => (P(), u("div", {
			ref_key: "contentWrapperElement",
			ref: l,
			style: te({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: y.value
			})
		}, [m(B(X), O({
			ref: B(d),
			style: {
				boxSizing: "border-box",
				maxHeight: "100%"
			}
		}, {
			...e.$attrs,
			...n
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16)], 4));
	}
}), dw = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return ew(e.context), ow(iw), (e, t) => R(e.$slots, "default");
	}
}), fw = { key: 1 }, pw = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SelectContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = gb(n, t), a = $C(), o = I();
		M(() => {
			o.value = new DocumentFragment();
		});
		let d = I(), f = s(() => n.forceMount || a.open.value), p = I(f.value), h;
		function g() {
			h &&= (clearTimeout(h), void 0);
		}
		return H(f, (e, t, n) => {
			g(), h = setTimeout(() => {
				p.value = f.value, h = void 0;
			}), n(g);
		}), ie(g), (e, t) => f.value || p.value || d.value?.present ? (P(), c(B(zb), {
			key: 0,
			ref_key: "presenceRef",
			ref: d,
			present: f.value
		}, {
			default: U(() => [m(sw, j(b({
				...B(r),
				...e.$attrs
			})), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : o.value ? (P(), u("div", fw, [(P(), c(i, { to: o.value }, [m(dw, { context: B(a) }, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : l("v-if", !0);
	}
}), [mw, hw] = /*#__PURE__*/ J("SelectGroup"), gw = /* @__PURE__ */ g({
	__name: "SelectGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = kb(void 0, "reka-select-group");
		return hw({ id: n }), (e, r) => (P(), c(B(X), O({ role: "group" }, t, { "aria-labelledby": B(n) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), _w = /* @__PURE__ */ g({
	__name: "SelectIcon",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(X), {
			"aria-hidden": "true",
			as: e.as,
			"as-child": e.asChild
		}, {
			default: U(() => [R(t.$slots, "default", {}, () => [n[0] ||= p("▼", -1)])]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), [vw, yw] = /*#__PURE__*/ J("SelectItem"), bw = /* @__PURE__ */ g({
	__name: "SelectItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, { disabled: i } = he(n), a = $C(), o = aw(), { forwardRef: l, currentElement: u } = Y(), { CollectionItem: d } = ox(), f = s(() => YC(a.modelValue?.value, n.value, a.by)), p = I(!1), h = I(n.textValue ?? ""), g = kb(void 0, "reka-select-item-text");
		async function _(e) {
			e.defaultPrevented || b2("select.select", v, {
				originalEvent: e,
				value: n.value
			});
		}
		async function v(e) {
			await k(), r("select", e), e.defaultPrevented || i.value || (a.onValueChange(n.value), a.multiple.value || a.onOpenChange(!1));
		}
		async function y(e) {
			await k(), e.defaultPrevented || (i.value ? o.onItemLeave?.() : e.currentTarget?.focus({ preventScroll: !0 }));
		}
		async function b(e) {
			await k(), e.defaultPrevented || e.currentTarget === y2() && o.onItemLeave?.();
		}
		async function x(e) {
			await k(), e.defaultPrevented || (o.searchRef?.value === "" || e.key !== " ") && (JC.includes(e.key) && _(e), e.key === " " && e.preventDefault());
		}
		if (n.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return M(() => {
			u.value && o.itemRefCallback(u.value, n.value, n.disabled);
		}), yw({
			value: n.value,
			disabled: i,
			textId: g,
			isSelected: f,
			onItemTextChange: (e) => {
				h.value = ((h.value || e?.textContent) ?? "").trim();
			}
		}), (t, n) => (P(), c(B(d), { value: { textValue: h.value } }, {
			default: U(() => [m(B(X), {
				ref: B(l),
				role: "option",
				"aria-labelledby": B(g),
				"data-highlighted": p.value ? "" : void 0,
				"aria-selected": f.value,
				"data-state": f.value ? "checked" : "unchecked",
				"aria-disabled": B(i) || void 0,
				"data-disabled": B(i) ? "" : void 0,
				tabindex: B(i) ? void 0 : -1,
				as: e.as,
				"as-child": e.asChild,
				onFocus: n[0] ||= (e) => p.value = !0,
				onBlur: n[1] ||= (e) => p.value = !1,
				onPointerup: _,
				onPointerdown: n[2] ||= (e) => {
					e.currentTarget.focus({ preventScroll: !0 });
				},
				onTouchend: n[3] ||= Oe(() => {}, ["prevent", "stop"]),
				onPointermove: y,
				onPointerleave: b,
				onKeydown: x
			}, {
				default: U(() => [R(t.$slots, "default", { selected: f.value })]),
				_: 3
			}, 8, [
				"aria-labelledby",
				"data-highlighted",
				"aria-selected",
				"data-state",
				"aria-disabled",
				"data-disabled",
				"tabindex",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), xw = /* @__PURE__ */ g({
	__name: "SelectItemIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let { forwardRef: t } = Y(), n = vw();
		return (r, i) => (P(), c(B(zb), { present: e.forceMount || B(n).isSelected.value }, {
			default: U(() => [m(B(X), {
				ref: B(t),
				"aria-hidden": "true",
				"data-state": B(n).isSelected.value ? "checked" : "unchecked",
				as: e.as,
				"as-child": e.asChild
			}, {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 8, [
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), Sw = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SelectItemText",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = $C(), r = aw(), i = vw(), { forwardRef: a, currentElement: o } = Y(), l = s(() => ({
			value: i.value,
			disabled: i.disabled.value,
			textContent: o.value?.textContent ?? i.value?.toString() ?? ""
		}));
		return M(() => {
			o.value && (i.onItemTextChange(o.value), r.itemTextRefCallback(o.value, i.value, i.disabled.value), n.onOptionAdd(l.value));
		}), ie(() => {
			n.onOptionRemove(l.value);
		}), (e, n) => (P(), c(B(X), O({
			id: B(i).textId,
			ref: B(a)
		}, {
			...t,
			...e.$attrs
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), Cw = /* @__PURE__ */ g({
	__name: "SelectLabel",
	props: {
		for: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e, n = mw({ id: "" });
		return (e, r) => (P(), c(B(X), O(t, { id: B(n).id }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), ww = /* @__PURE__ */ g({
	__name: "SelectPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(W8), j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Tw = /* @__PURE__ */ g({
	__name: "SelectScrollButtonImpl",
	emits: ["autoScroll"],
	setup(e, { emit: t }) {
		let n = t, { getItems: r } = ox(), i = aw(), a = I(null);
		function o() {
			a.value !== null && (window.clearInterval(a.value), a.value = null);
		}
		xe(() => {
			r().map((e) => e.ref).find((e) => e === y2())?.scrollIntoView({ block: "nearest" });
		});
		function s() {
			a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		function l() {
			i.onItemLeave?.(), a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		return ne(() => o()), (e, t) => (P(), c(B(X), O({
			"aria-hidden": "true",
			style: { flexShrink: 0 }
		}, e.$parent?.$props, {
			onPointerdown: s,
			onPointermove: l,
			onPointerleave: t[0] ||= () => {
				o();
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Ew = /* @__PURE__ */ g({
	__name: "SelectScrollDownButton",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = aw(), n = t.position === "item-aligned" ? cw() : void 0, { forwardRef: r, currentElement: i } = Y(), a = I(!1);
		return xe((e) => {
			if (t.viewport?.value && t.isPositioned?.value) {
				let n = t.viewport.value;
				function r() {
					let e = n.scrollHeight - n.clientHeight;
					a.value = Math.ceil(n.scrollTop) < e;
				}
				r(), n.addEventListener("scroll", r), e(() => n.removeEventListener("scroll", r));
			}
		}), H(i, () => {
			i.value && n?.onScrollButtonChange(i.value);
		}), (e, n) => a.value ? (P(), c(Tw, {
			key: 0,
			ref: B(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = B(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop + n.value.offsetHeight);
			}
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 512)) : l("v-if", !0);
	}
}), Dw = /* @__PURE__ */ g({
	__name: "SelectScrollUpButton",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = aw(), n = t.position === "item-aligned" ? cw() : void 0, { forwardRef: r, currentElement: i } = Y(), a = I(!1);
		return xe((e) => {
			if (t.viewport?.value && t.isPositioned?.value) {
				let n = t.viewport.value;
				function r() {
					a.value = n.scrollTop > 0;
				}
				r(), n.addEventListener("scroll", r), e(() => n.removeEventListener("scroll", r));
			}
		}), H(i, () => {
			i.value && n?.onScrollButtonChange(i.value);
		}), (e, n) => a.value ? (P(), c(Tw, {
			key: 0,
			ref: B(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = B(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop - n.value.offsetHeight);
			}
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 512)) : l("v-if", !0);
	}
}), Ow = /* @__PURE__ */ g({
	__name: "SelectTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = $C(), { forwardRef: r, currentElement: i } = Y(), a = s(() => n.disabled?.value || t.disabled);
		n.contentId ||= kb(void 0, "reka-select-content"), M(() => {
			n.onTriggerChange(i.value);
		});
		let o = X9(null), l = ve();
		function u() {
			return l.id ?? o?.fieldId.value;
		}
		function d() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				...o?.dataAttributes.value,
				id: u(),
				"aria-labelledby": e(l["aria-labelledby"], o?.labelId.value),
				"aria-describedby": e(l["aria-describedby"], o?.describedBy.value),
				"aria-invalid": l["aria-invalid"] ?? (o?.invalid.value || void 0)
			};
		}
		function f() {
			o?.handleControlFocus();
		}
		function p() {
			o?.handleControlBlur();
		}
		let h;
		M(() => {
			h = o?.registerControl({
				id: u,
				element: () => i.value,
				getValue: () => n.modelValue.value,
				required: () => !!n.required?.value
			});
		}), ne(() => h?.());
		let { getItems: g } = ox(), { search: _, handleTypeaheadSearch: v, resetTypeahead: y } = Pb();
		function b() {
			a.value || (n.onOpenChange(!0), y());
		}
		function x(e) {
			b(), n.triggerPointerDownPosRef.value = {
				x: Math.round(e.pageX),
				y: Math.round(e.pageY)
			};
		}
		function S(e) {
			return e.button === 0 && e.ctrlKey === !1;
		}
		let C = !1;
		function w(e) {
			if (e.defaultPrevented) return;
			if (e.pointerType === "touch") return e.preventDefault();
			let t = e.target;
			t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), S(e) && (x(e), C = !0);
		}
		function T(e) {
			e.defaultPrevented || S(e) && e.preventDefault();
		}
		function E(e) {
			e.defaultPrevented || C || e.currentTarget?.focus(), C = !1;
		}
		function ee(e) {
			e.defaultPrevented || (e.preventDefault(), e.pointerType === "touch" && x(e));
		}
		function D(e) {
			if (e.defaultPrevented) return;
			let t = _.value !== "";
			!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && v(e.key, g()), t && e.key === " " || qC.includes(e.key) && (b(), e.preventDefault());
		}
		return (t, i) => (P(), c(B(Lx), {
			"as-child": "",
			reference: e.reference
		}, {
			default: U(() => [m(B(X), O(d(), {
				ref: B(r),
				role: "combobox",
				type: e.as === "button" ? "button" : void 0,
				"aria-controls": B(n).open.value ? B(n).contentId : void 0,
				"aria-expanded": B(n).open.value || !1,
				"aria-required": B(n).required?.value,
				"aria-autocomplete": "none",
				disabled: a.value,
				dir: B(n)?.dir.value,
				"data-state": B(n)?.open.value ? "open" : "closed",
				"data-disabled": a.value ? "" : void 0,
				"data-placeholder": B(ZC)(B(n).modelValue?.value) ? "" : void 0,
				"as-child": e.asChild,
				as: e.as,
				onClick: E,
				onPointerdown: w,
				onMousedown: T,
				onFocus: f,
				onBlur: p,
				onPointerup: ee,
				onKeydown: D
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"type",
				"aria-controls",
				"aria-expanded",
				"aria-required",
				"disabled",
				"dir",
				"data-state",
				"data-disabled",
				"data-placeholder",
				"as-child",
				"as"
			])]),
			_: 3
		}, 8, ["reference"]));
	}
}), kw = /* @__PURE__ */ g({
	__name: "SelectValue",
	props: {
		placeholder: {
			type: String,
			required: !1,
			default: ""
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = $C();
		M(() => {
			i.valueElement = r;
		});
		let a = s(() => {
			let e = [], t = Array.from(i.optionsSet.value), n = (e) => t.find((t) => YC(e, t.value, i.by));
			return e = Array.isArray(i.modelValue.value) ? i.modelValue.value.map((e) => n(e)?.textContent ?? "") : [n(i.modelValue.value)?.textContent ?? ""], e.filter(Boolean);
		}), o = s(() => a.value.length ? a.value.join(", ") : t.placeholder);
		return (r, s) => (P(), c(B(X), {
			ref: B(n),
			as: e.as,
			"as-child": e.asChild,
			style: { pointerEvents: "none" },
			"data-placeholder": a.value.length ? void 0 : t.placeholder
		}, {
			default: U(() => [R(r.$slots, "default", {
				selectedLabel: a.value,
				modelValue: B(i).modelValue.value
			}, () => [p(z(o.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-placeholder"
		]));
	}
}), Aw = /* @__PURE__ */ g({
	__name: "SelectViewport",
	props: {
		nonce: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { nonce: n } = he(t), i = m9(n), a = aw(), o = a.position === "item-aligned" ? cw() : void 0, { forwardRef: s, currentElement: c } = Y();
		M(() => {
			a?.onViewportChange(c.value);
		});
		let l = I(0);
		function d(e) {
			let t = e.currentTarget, { shouldExpandOnScrollRef: n, contentWrapper: r } = o ?? {};
			if (n?.value && r?.value) {
				let e = Math.abs(l.value - t.scrollTop);
				if (e > 0) {
					let n = window.innerHeight - 20, i = Number.parseFloat(r.value.style.minHeight), a = Number.parseFloat(r.value.style.height), o = Math.max(i, a);
					if (o < n) {
						let i = o + e, a = Math.min(n, i), s = i - a;
						r.value.style.height = `${a}px`, r.value.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, r.value.style.justifyContent = "flex-end");
					}
				}
			}
			l.value = t.scrollTop;
		}
		return (e, n) => (P(), u(r, null, [m(B(X), O({
			ref: B(s),
			"data-reka-select-viewport": "",
			role: "presentation"
		}, {
			...e.$attrs,
			...t
		}, {
			style: {
				position: "relative",
				flex: 1,
				overflow: "hidden auto"
			},
			onScroll: d
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16), m(B(X), {
			as: "style",
			nonce: B(i)
		}, {
			default: U(() => [...n[0] ||= [p(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ", -1)]]),
			_: 1
		}, 8, ["nonce"])], 64));
	}
}), jw = /* @__PURE__ */ g({
	__name: "BaseSeparator",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		decorative: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = ["horizontal", "vertical"];
		function r(e) {
			return n.includes(e);
		}
		let i = s(() => r(t.orientation) ? t.orientation : "horizontal"), a = s(() => i.value === "vertical" ? t.orientation : void 0), o = s(() => t.decorative ? { role: "none" } : {
			"aria-orientation": a.value,
			role: "separator"
		});
		return (t, n) => (P(), c(B(X), O({
			as: e.as,
			"as-child": e.asChild,
			"data-orientation": i.value
		}, o.value), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"data-orientation"
		]));
	}
}), Mw = /* @__PURE__ */ g({
	__name: "Separator",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		decorative: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(jw, j(b(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function Nw() {
	if (typeof matchMedia == "function") return matchMedia("(pointer:coarse)").matches ? "coarse" : "fine";
}
Nw();
function Pw(e) {
	try {
		if (typeof localStorage < "u") e.getItem = (e) => localStorage.getItem(e), e.setItem = (e, t) => {
			localStorage.setItem(e, t);
		};
		else throw TypeError("localStorage not supported in this environment");
	} catch (t) {
		console.error(t), e.getItem = () => null, e.setItem = () => {};
	}
}
var Fw = {
	getItem: (e) => (Pw(Fw), Fw.getItem(e)),
	setItem: (e, t) => {
		Pw(Fw), Fw.setItem(e, t);
	}
}, [Iw, Lw] = /*#__PURE__*/ J("PanelGroup"), [Rw, zw] = /*#__PURE__*/ J("StepperRoot"), [Bw, Vw] = /*#__PURE__*/ J("StepperItem"), [Hw, Uw] = /*#__PURE__*/ J("SwitchRoot"), Ww = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SwitchRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !1
		},
		value: {
			type: String,
			required: !1,
			default: "on"
		},
		trueValue: {
			type: null,
			required: !1,
			default: () => !0
		},
		falseValue: {
			type: null,
			required: !1,
			default: () => !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, i = t, { disabled: a } = he(n), o = Ca(n, "modelValue", i, {
			defaultValue: n.defaultValue ?? n.falseValue,
			passive: n.modelValue === void 0
		}), d = s(() => o.value === n.trueValue);
		function f() {
			a.value || (o.value = d.value ? n.falseValue : n.trueValue);
		}
		let { forwardRef: p, currentElement: h } = Y(), g = mb(h), _ = _b(), v = s(() => n.id && h.value ? document.querySelector(`[for="${n.id}"]`)?.innerText : void 0);
		return Uw({
			checked: d,
			toggleCheck: f,
			disabled: a
		}), (t, n) => (P(), u(r, null, [m(B(X), O({
			id: e.id,
			ref: B(p),
			role: "switch",
			type: e.as === "button" ? "button" : void 0,
			value: e.value,
			"aria-label": t.$attrs["aria-label"] || v.value,
			"aria-checked": d.value,
			"aria-required": e.required,
			"data-state": d.value ? "checked" : "unchecked",
			"data-disabled": B(a) ? "" : void 0,
			"as-child": e.asChild,
			as: e.as,
			disabled: B(a)
		}, {
			...B(_),
			...t.$attrs
		}, {
			onClick: f,
			onKeydown: Ee(Oe(f, ["prevent"]), ["enter"])
		}), {
			default: U(() => [R(t.$slots, "default", {
				modelValue: B(o),
				checked: d.value
			})]),
			_: 3
		}, 16, [
			"id",
			"type",
			"value",
			"aria-label",
			"aria-checked",
			"aria-required",
			"data-state",
			"data-disabled",
			"as-child",
			"as",
			"disabled",
			"onKeydown"
		]), B(g) && e.name ? (P(), c(B(lx), O({
			key: 0,
			type: "checkbox",
			name: e.name,
			disabled: B(a),
			required: e.required,
			value: e.value,
			checked: d.value
		}, B(_)), null, 16, [
			"name",
			"disabled",
			"required",
			"value",
			"checked"
		])) : l("v-if", !0)], 64));
	}
}), Gw = /* @__PURE__ */ g({
	__name: "SwitchThumb",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = Hw();
		return Y(), (n, r) => (P(), c(B(X), {
			"data-state": B(t).checked.value ? "checked" : "unchecked",
			"data-disabled": B(t).disabled.value ? "" : void 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 8, [
			"data-state",
			"data-disabled",
			"as-child",
			"as"
		]));
	}
}), [Kw, qw] = /*#__PURE__*/ J("TabsRoot"), Jw = /* @__PURE__ */ g({
	__name: "TabsRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		dir: {
			type: String,
			required: !1
		},
		activationMode: {
			type: String,
			required: !1,
			default: "automatic"
		},
		modelValue: {
			type: null,
			required: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, { orientation: i, unmountOnHide: a, dir: o } = he(n), s = cb(o);
		Y();
		let l = Ca(n, "modelValue", r, {
			defaultValue: n.defaultValue,
			passive: n.modelValue === void 0
		}), u = I(), d = de(/* @__PURE__ */ new Set());
		return qw({
			modelValue: l,
			changeModelValue: (e) => {
				l.value = e;
			},
			orientation: i,
			dir: s,
			unmountOnHide: a,
			activationMode: n.activationMode,
			baseId: kb(void 0, "reka-tabs"),
			tabsList: u,
			contentIds: d,
			registerContent: (e) => {
				d.value = /* @__PURE__ */ new Set([...d.value, e]);
			},
			unregisterContent: (e) => {
				let t = new Set(d.value);
				t.delete(e), d.value = t;
			}
		}), (t, n) => (P(), c(B(X), {
			dir: B(s),
			"data-orientation": B(i),
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default", { modelValue: B(l) })]),
			_: 3
		}, 8, [
			"dir",
			"data-orientation",
			"as-child",
			"as"
		]));
	}
});
function Yw(e, t) {
	return `${e}-trigger-${t}`;
}
function Xw(e, t) {
	return `${e}-content-${t}`;
}
var Zw = /* @__PURE__ */ g({
	__name: "TabsContent",
	props: {
		value: {
			type: [String, Number],
			required: !0
		},
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { forwardRef: n } = Y(), r = Kw(), i = s(() => Yw(r.baseId, t.value)), a = s(() => Xw(r.baseId, t.value)), o = s(() => t.value === r.modelValue.value), u = I(o.value);
		return M(() => {
			r.registerContent(t.value), requestAnimationFrame(() => {
				u.value = !1;
			});
		}), ne(() => {
			r.unregisterContent(t.value);
		}), (t, s) => (P(), c(B(zb), {
			present: e.forceMount || o.value,
			"force-mount": ""
		}, {
			default: U(({ present: s }) => [m(B(X), {
				id: a.value,
				ref: B(n),
				"as-child": e.asChild,
				as: e.as,
				role: "tabpanel",
				"data-state": o.value ? "active" : "inactive",
				"data-orientation": B(r).orientation.value,
				"aria-labelledby": i.value,
				hidden: !s,
				tabindex: "0",
				style: te({ animationDuration: u.value ? "0s" : void 0 })
			}, {
				default: U(() => [!B(r).unmountOnHide.value || s ? R(t.$slots, "default", {}, void 0, void 0, 0) : l("v-if", !0)]),
				_: 2
			}, 1032, [
				"id",
				"as-child",
				"as",
				"data-state",
				"data-orientation",
				"aria-labelledby",
				"hidden",
				"style"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), Qw = /* @__PURE__ */ g({
	__name: "TabsList",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { loop: t } = he(e), { forwardRef: n, currentElement: r } = Y(), i = Kw();
		return i.tabsList = r, (r, a) => (P(), c(B(K9), {
			"as-child": "",
			orientation: B(i).orientation.value,
			dir: B(i).dir.value,
			loop: B(t)
		}, {
			default: U(() => [m(B(X), {
				ref: B(n),
				role: "tablist",
				"as-child": e.asChild,
				as: e.as,
				"aria-orientation": B(i).orientation.value
			}, {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 8, [
				"as-child",
				"as",
				"aria-orientation"
			])]),
			_: 3
		}, 8, [
			"orientation",
			"dir",
			"loop"
		]));
	}
}), $w = /* @__PURE__ */ g({
	__name: "TabsTrigger",
	props: {
		value: {
			type: [String, Number],
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n } = Y(), r = Kw(), i = s(() => Yw(r.baseId, t.value)), a = s(() => r.contentIds.value.has(t.value) ? Xw(r.baseId, t.value) : void 0), o = s(() => t.value === r.modelValue.value);
		return (t, s) => (P(), c(B(q9), {
			"as-child": "",
			focusable: !e.disabled,
			active: o.value
		}, {
			default: U(() => [m(B(X), {
				id: i.value,
				ref: B(n),
				role: "tab",
				type: e.as === "button" ? "button" : void 0,
				as: e.as,
				"as-child": e.asChild,
				"aria-selected": o.value ? "true" : "false",
				"aria-controls": a.value,
				"data-state": o.value ? "active" : "inactive",
				disabled: e.disabled,
				"data-disabled": e.disabled ? "" : void 0,
				"data-orientation": B(r).orientation.value,
				onMousedown: s[0] ||= Oe((t) => {
					t.defaultPrevented || (!e.disabled && t.ctrlKey === !1 ? B(r).changeModelValue(e.value) : t.preventDefault());
				}, ["left"]),
				onKeydown: s[1] ||= Ee((t) => {
					t.defaultPrevented || B(r).changeModelValue(e.value);
				}, ["enter", "space"]),
				onFocus: s[2] ||= () => {
					let t = B(r).activationMode !== "manual";
					!o.value && !e.disabled && t && B(r).changeModelValue(e.value);
				}
			}, {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"as",
				"as-child",
				"aria-selected",
				"aria-controls",
				"data-state",
				"disabled",
				"data-disabled",
				"data-orientation"
			])]),
			_: 3
		}, 8, ["focusable", "active"]));
	}
}), [eT, tT] = /*#__PURE__*/ J("TagsInputRoot"), [nT, rT] = /*#__PURE__*/ J("TagsInputItem"), [iT, aT] = /*#__PURE__*/ J("ToggleGroupRoot"), [oT, sT] = /*#__PURE__*/ J("TooltipProvider"), [cT, lT] = /*#__PURE__*/ J("TooltipRoot");
function uT(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = uT(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function dT() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = uT(e)) && (r && (r += " "), r += t);
	return r;
}
var fT = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, pT = (e, t) => ({
	classGroupId: e,
	validator: t
}), mT = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), hT = "-", gT = [], _T = "arbitrary..", vT = (e) => {
	let t = xT(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return bT(e);
			let n = e.split(hT);
			return yT(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? fT(i, t) : t : i || gT;
			}
			return n[e] || gT;
		}
	};
}, yT = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = yT(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(hT) : e.slice(t).join(hT), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, bT = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? _T + r : void 0;
})(), xT = (e) => {
	let { theme: t, classGroups: n } = e;
	return ST(n, t);
}, ST = (e, t) => {
	let n = mT();
	for (let r in e) CT(e[r], n, r, t);
	return n;
}, CT = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) wT(e[a], t, n, r);
}, wT = (e, t, n, r) => {
	typeof e == "string" ? TT(e, t, n) : typeof e == "function" ? ET(e, t, n, r) : DT(e, t, n, r);
}, TT = (e, t, n) => {
	let r = e === "" ? t : OT(t, e);
	r.classGroupId = n;
}, ET = (e, t, n, r) => {
	kT(e) ? CT(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(pT(n, e)));
}, DT = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		CT(o, OT(t, a), n, r);
	}
}, OT = (e, t) => {
	let n = e, r = t.split(hT), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = mT(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, kT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, AT = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, jT = "!", MT = ":", NT = [], PT = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), FT = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === MT) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(jT) ? (c = s.slice(0, -1), l = !0) : s.startsWith(jT) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return PT(t, l, c, u);
	};
	if (t) {
		let e = t + MT, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : PT(NT, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, IT = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, LT = (e) => ({
	cache: AT(e.cacheSize),
	parseClassName: FT(e),
	sortModifiers: IT(e),
	postfixLookupClassGroupIds: RT(e),
	...vT(e)
}), RT = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, zT = /\s+/, BT = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(zT), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + jT : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, VT = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = HT(n)) && (i && (i += " "), i += r);
	return i;
}, HT = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = HT(e[r])) && (n && (n += " "), n += t);
	return n;
}, UT = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = LT(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = BT(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(VT(...e));
}, WT = [], GT = (e) => {
	let t = (t) => t[e] || WT;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, KT = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, qT = /^\((?:(\w[\w-]*):)?(.+)\)$/i, JT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, YT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, XT = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, ZT = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, QT = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, $T = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, eE = (e) => JT.test(e), tE = (e) => !!e && !Number.isNaN(Number(e)), nE = (e) => !!e && Number.isInteger(Number(e)), rE = (e) => e.endsWith("%") && tE(e.slice(0, -1)), iE = (e) => YT.test(e), aE = () => !0, oE = (e) => XT.test(e) && !ZT.test(e), sE = () => !1, cE = (e) => QT.test(e), lE = (e) => $T.test(e), uE = (e) => !Z(e) && !Q(e), dE = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), fE = (e) => DE(e, jE, sE), Z = (e) => KT.test(e), pE = (e) => DE(e, ME, oE), mE = (e) => DE(e, NE, tE), hE = (e) => DE(e, FE, aE), gE = (e) => DE(e, PE, sE), _E = (e) => DE(e, kE, sE), vE = (e) => DE(e, AE, lE), yE = (e) => DE(e, IE, cE), Q = (e) => qT.test(e), bE = (e) => OE(e, ME), xE = (e) => OE(e, PE), SE = (e) => OE(e, kE), CE = (e) => OE(e, jE), wE = (e) => OE(e, AE), TE = (e) => OE(e, IE, !0), EE = (e) => OE(e, FE, !0), DE = (e, t, n) => {
	let r = KT.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, OE = (e, t, n = !1) => {
	let r = qT.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, kE = (e) => e === "position" || e === "percentage", AE = (e) => e === "image" || e === "url", jE = (e) => e === "length" || e === "size" || e === "bg-size", ME = (e) => e === "length", NE = (e) => e === "number", PE = (e) => e === "family-name", FE = (e) => e === "number" || e === "weight", IE = (e) => e === "shadow", LE = /*#__PURE__*/ UT(() => {
	let e = GT("color"), t = GT("font"), n = GT("text"), r = GT("font-weight"), i = GT("tracking"), a = GT("leading"), o = GT("breakpoint"), s = GT("container"), c = GT("spacing"), l = GT("radius"), u = GT("shadow"), d = GT("inset-shadow"), f = GT("text-shadow"), p = GT("drop-shadow"), m = GT("blur"), h = GT("perspective"), g = GT("aspect"), _ = GT("ease"), v = GT("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		Q,
		Z
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		Q,
		Z,
		c
	], T = () => [
		eE,
		"full",
		"auto",
		...w()
	], E = () => [
		nE,
		"none",
		"subgrid",
		Q,
		Z
	], ee = () => [
		"auto",
		{ span: [
			"full",
			nE,
			Q,
			Z
		] },
		nE,
		Q,
		Z
	], D = () => [
		nE,
		"auto",
		Q,
		Z
	], O = () => [
		"auto",
		"min",
		"max",
		"fr",
		Q,
		Z
	], k = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], A = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], j = () => ["auto", ...w()], te = () => [
		eE,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], ne = () => [
		s,
		eE,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], M = () => [
		eE,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], N = () => [
		e,
		Q,
		Z
	], re = () => [
		...b(),
		SE,
		_E,
		{ position: [Q, Z] }
	], ie = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ae = () => [
		"auto",
		"cover",
		"contain",
		CE,
		fE,
		{ size: [Q, Z] }
	], P = () => [
		rE,
		bE,
		pE
	], F = () => [
		"",
		"none",
		"full",
		l,
		Q,
		Z
	], oe = () => [
		"",
		tE,
		bE,
		pE
	], se = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], I = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], L = () => [
		tE,
		rE,
		SE,
		_E
	], R = () => [
		"",
		"none",
		m,
		Q,
		Z
	], ce = () => [
		"none",
		tE,
		Q,
		Z
	], le = () => [
		"none",
		tE,
		Q,
		Z
	], ue = () => [
		tE,
		Q,
		Z
	], de = () => [
		eE,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [iE],
			breakpoint: [iE],
			color: [aE],
			container: [iE],
			"drop-shadow": [iE],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [uE],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [iE],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [iE],
			shadow: [iE],
			spacing: ["px", tE],
			text: [iE],
			"text-shadow": [iE],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				eE,
				Z,
				Q,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				Q,
				Z
			] }],
			"container-named": [dE],
			columns: [{ columns: [
				tE,
				"auto",
				Z,
				Q,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				nE,
				"auto",
				Q,
				Z
			] }],
			basis: [{ basis: [
				eE,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				tE,
				eE,
				"auto",
				"initial",
				"none",
				Z
			] }],
			grow: [{ grow: [
				"",
				tE,
				Q,
				Z
			] }],
			shrink: [{ shrink: [
				"",
				tE,
				Q,
				Z
			] }],
			order: [{ order: [
				nE,
				"first",
				"last",
				"none",
				Q,
				Z
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: ee() }],
			"col-start": [{ "col-start": D() }],
			"col-end": [{ "col-end": D() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: ee() }],
			"row-start": [{ "row-start": D() }],
			"row-end": [{ "row-end": D() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": O() }],
			"auto-rows": [{ "auto-rows": O() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...k(), "normal"] }],
			"justify-items": [{ "justify-items": [...A(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...A()] }],
			"align-content": [{ content: ["normal", ...k()] }],
			"align-items": [{ items: [...A(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...A(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": k() }],
			"place-items": [{ "place-items": [...A(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...A()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: j() }],
			mx: [{ mx: j() }],
			my: [{ my: j() }],
			ms: [{ ms: j() }],
			me: [{ me: j() }],
			mbs: [{ mbs: j() }],
			mbe: [{ mbe: j() }],
			mt: [{ mt: j() }],
			mr: [{ mr: j() }],
			mb: [{ mb: j() }],
			ml: [{ ml: j() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: te() }],
			"inline-size": [{ inline: ["auto", ...ne()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ne()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ne()] }],
			"block-size": [{ block: ["auto", ...M()] }],
			"min-block-size": [{ "min-block": ["auto", ...M()] }],
			"max-block-size": [{ "max-block": ["none", ...M()] }],
			w: [{ w: [
				s,
				"screen",
				...te()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...te()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...te()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...te()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...te()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...te()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				bE,
				pE
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				EE,
				hE
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				rE,
				Z
			] }],
			"font-family": [{ font: [
				xE,
				gE,
				t
			] }],
			"font-features": [{ "font-features": [Z] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				Q,
				Z
			] }],
			"line-clamp": [{ "line-clamp": [
				tE,
				"none",
				Q,
				mE
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				Q,
				Z
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				Q,
				Z
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: N() }],
			"text-color": [{ text: N() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...se(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				tE,
				"from-font",
				"auto",
				Q,
				pE
			] }],
			"text-decoration-color": [{ decoration: N() }],
			"underline-offset": [{ "underline-offset": [
				tE,
				"auto",
				Q,
				Z
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				nE,
				Q,
				Z
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				Q,
				Z
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				Q,
				Z
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: re() }],
			"bg-repeat": [{ bg: ie() }],
			"bg-size": [{ bg: ae() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						nE,
						Q,
						Z
					],
					radial: [
						"",
						Q,
						Z
					],
					conic: [
						"",
						nE,
						Q,
						Z
					]
				},
				wE,
				vE
			] }],
			"bg-color": [{ bg: N() }],
			"gradient-from-pos": [{ from: P() }],
			"gradient-via-pos": [{ via: P() }],
			"gradient-to-pos": [{ to: P() }],
			"gradient-from": [{ from: N() }],
			"gradient-via": [{ via: N() }],
			"gradient-to": [{ to: N() }],
			rounded: [{ rounded: F() }],
			"rounded-s": [{ "rounded-s": F() }],
			"rounded-e": [{ "rounded-e": F() }],
			"rounded-t": [{ "rounded-t": F() }],
			"rounded-r": [{ "rounded-r": F() }],
			"rounded-b": [{ "rounded-b": F() }],
			"rounded-l": [{ "rounded-l": F() }],
			"rounded-ss": [{ "rounded-ss": F() }],
			"rounded-se": [{ "rounded-se": F() }],
			"rounded-ee": [{ "rounded-ee": F() }],
			"rounded-es": [{ "rounded-es": F() }],
			"rounded-tl": [{ "rounded-tl": F() }],
			"rounded-tr": [{ "rounded-tr": F() }],
			"rounded-br": [{ "rounded-br": F() }],
			"rounded-bl": [{ "rounded-bl": F() }],
			"border-w": [{ border: oe() }],
			"border-w-x": [{ "border-x": oe() }],
			"border-w-y": [{ "border-y": oe() }],
			"border-w-s": [{ "border-s": oe() }],
			"border-w-e": [{ "border-e": oe() }],
			"border-w-bs": [{ "border-bs": oe() }],
			"border-w-be": [{ "border-be": oe() }],
			"border-w-t": [{ "border-t": oe() }],
			"border-w-r": [{ "border-r": oe() }],
			"border-w-b": [{ "border-b": oe() }],
			"border-w-l": [{ "border-l": oe() }],
			"divide-x": [{ "divide-x": oe() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": oe() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...se(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...se(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: N() }],
			"border-color-x": [{ "border-x": N() }],
			"border-color-y": [{ "border-y": N() }],
			"border-color-s": [{ "border-s": N() }],
			"border-color-e": [{ "border-e": N() }],
			"border-color-bs": [{ "border-bs": N() }],
			"border-color-be": [{ "border-be": N() }],
			"border-color-t": [{ "border-t": N() }],
			"border-color-r": [{ "border-r": N() }],
			"border-color-b": [{ "border-b": N() }],
			"border-color-l": [{ "border-l": N() }],
			"divide-color": [{ divide: N() }],
			"outline-style": [{ outline: [
				...se(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				tE,
				Q,
				Z
			] }],
			"outline-w": [{ outline: [
				"",
				tE,
				bE,
				pE
			] }],
			"outline-color": [{ outline: N() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				TE,
				yE
			] }],
			"shadow-color": [{ shadow: N() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				TE,
				yE
			] }],
			"inset-shadow-color": [{ "inset-shadow": N() }],
			"ring-w": [{ ring: oe() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: N() }],
			"ring-offset-w": [{ "ring-offset": [tE, pE] }],
			"ring-offset-color": [{ "ring-offset": N() }],
			"inset-ring-w": [{ "inset-ring": oe() }],
			"inset-ring-color": [{ "inset-ring": N() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				TE,
				yE
			] }],
			"text-shadow-color": [{ "text-shadow": N() }],
			opacity: [{ opacity: [
				tE,
				Q,
				Z
			] }],
			"mix-blend": [{ "mix-blend": [
				...I(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": I() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [tE] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": L() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": L() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
			"mask-image-t-from-pos": [{ "mask-t-from": L() }],
			"mask-image-t-to-pos": [{ "mask-t-to": L() }],
			"mask-image-t-from-color": [{ "mask-t-from": N() }],
			"mask-image-t-to-color": [{ "mask-t-to": N() }],
			"mask-image-r-from-pos": [{ "mask-r-from": L() }],
			"mask-image-r-to-pos": [{ "mask-r-to": L() }],
			"mask-image-r-from-color": [{ "mask-r-from": N() }],
			"mask-image-r-to-color": [{ "mask-r-to": N() }],
			"mask-image-b-from-pos": [{ "mask-b-from": L() }],
			"mask-image-b-to-pos": [{ "mask-b-to": L() }],
			"mask-image-b-from-color": [{ "mask-b-from": N() }],
			"mask-image-b-to-color": [{ "mask-b-to": N() }],
			"mask-image-l-from-pos": [{ "mask-l-from": L() }],
			"mask-image-l-to-pos": [{ "mask-l-to": L() }],
			"mask-image-l-from-color": [{ "mask-l-from": N() }],
			"mask-image-l-to-color": [{ "mask-l-to": N() }],
			"mask-image-x-from-pos": [{ "mask-x-from": L() }],
			"mask-image-x-to-pos": [{ "mask-x-to": L() }],
			"mask-image-x-from-color": [{ "mask-x-from": N() }],
			"mask-image-x-to-color": [{ "mask-x-to": N() }],
			"mask-image-y-from-pos": [{ "mask-y-from": L() }],
			"mask-image-y-to-pos": [{ "mask-y-to": L() }],
			"mask-image-y-from-color": [{ "mask-y-from": N() }],
			"mask-image-y-to-color": [{ "mask-y-to": N() }],
			"mask-image-radial": [{ "mask-radial": [Q, Z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": L() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": L() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [tE] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": L() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": L() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": N() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": N() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: re() }],
			"mask-repeat": [{ mask: ie() }],
			"mask-size": [{ mask: ae() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				Q,
				Z
			] }],
			filter: [{ filter: [
				"",
				"none",
				Q,
				Z
			] }],
			blur: [{ blur: R() }],
			brightness: [{ brightness: [
				tE,
				Q,
				Z
			] }],
			contrast: [{ contrast: [
				tE,
				Q,
				Z
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				TE,
				yE
			] }],
			"drop-shadow-color": [{ "drop-shadow": N() }],
			grayscale: [{ grayscale: [
				"",
				tE,
				Q,
				Z
			] }],
			"hue-rotate": [{ "hue-rotate": [
				tE,
				Q,
				Z
			] }],
			invert: [{ invert: [
				"",
				tE,
				Q,
				Z
			] }],
			saturate: [{ saturate: [
				tE,
				Q,
				Z
			] }],
			sepia: [{ sepia: [
				"",
				tE,
				Q,
				Z
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Q,
				Z
			] }],
			"backdrop-blur": [{ "backdrop-blur": R() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				tE,
				Q,
				Z
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				tE,
				Q,
				Z
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				tE,
				Q,
				Z
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				tE,
				Q,
				Z
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				tE,
				Q,
				Z
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				tE,
				Q,
				Z
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				tE,
				Q,
				Z
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				tE,
				Q,
				Z
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				Q,
				Z
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				tE,
				"initial",
				Q,
				Z
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				Q,
				Z
			] }],
			delay: [{ delay: [
				tE,
				Q,
				Z
			] }],
			animate: [{ animate: [
				"none",
				v,
				Q,
				Z
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				Q,
				Z
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ce() }],
			"rotate-x": [{ "rotate-x": ce() }],
			"rotate-y": [{ "rotate-y": ce() }],
			"rotate-z": [{ "rotate-z": ce() }],
			scale: [{ scale: le() }],
			"scale-x": [{ "scale-x": le() }],
			"scale-y": [{ "scale-y": le() }],
			"scale-z": [{ "scale-z": le() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: ue() }],
			"skew-x": [{ "skew-x": ue() }],
			"skew-y": [{ "skew-y": ue() }],
			transform: [{ transform: [
				Q,
				Z,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: de() }],
			"translate-x": [{ "translate-x": de() }],
			"translate-y": [{ "translate-y": de() }],
			"translate-z": [{ "translate-z": de() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				nE,
				Q,
				Z
			] }],
			accent: [{ accent: N() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: N() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				Q,
				Z
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": N() }],
			"scrollbar-track-color": [{ "scrollbar-track": N() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				Q,
				Z
			] }],
			fill: [{ fill: ["none", ...N()] }],
			"stroke-w": [{ stroke: [
				tE,
				bE,
				pE,
				mE
			] }],
			stroke: [{ stroke: ["none", ...N()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
function $(...e) {
	return LE(dT(e));
}
var RE = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, zE = (e) => e === "", BE = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), VE = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), HE = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), UE = (e) => {
	let t = HE(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, WE = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, GE = ({ name: e, iconNode: t, absoluteStrokeWidth: n, "absolute-stroke-width": r, strokeWidth: i, "stroke-width": a, size: o = WE.width, color: s = WE.stroke, ...c }, { slots: l }) => x("svg", {
	...WE,
	...c,
	width: o,
	height: o,
	stroke: s,
	"stroke-width": zE(n) || zE(r) || n === !0 || r === !0 ? Number(i || a || WE["stroke-width"]) * 24 / Number(o) : i || a || WE["stroke-width"],
	class: BE("lucide", c.class, ...e ? [`lucide-${VE(UE(e))}-icon`, `lucide-${VE(e)}`] : ["lucide-icon"]),
	...!l.default && !RE(c) && { "aria-hidden": "true" }
}, [...t.map((e) => x(...e)), ...l.default ? [l.default()] : []]), KE = (e, t) => (n, { slots: r, attrs: i }) => x(GE, {
	...i,
	...n,
	iconNode: t,
	name: e
}, r), qE = KE("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), JE = KE("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), YE = KE("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), XE = KE("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), ZE = KE("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), QE = KE("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), $E = KE("chevrons-left", [["path", {
	d: "m11 17-5-5 5-5",
	key: "13zhaf"
}], ["path", {
	d: "m18 17-5-5 5-5",
	key: "h8a8et"
}]]), eD = KE("chevrons-up-down", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]), tD = KE("chevrons-right", [["path", {
	d: "m6 17 5-5-5-5",
	key: "xnjwq"
}], ["path", {
	d: "m13 17 5-5-5-5",
	key: "17xmmf"
}]]), nD = KE("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]), rD = KE("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), iD = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, aD = dT, oD = (e, t) => (n) => {
	if (t?.variants == null) return aD(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = iD(t) || iD(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return aD(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, sD = /* @__PURE__ */ g({
	__name: "AlertDialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		return (e, t) => (P(), c(B(nx), O({ "data-slot": "alert-dialog" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), cD = /* @__PURE__ */ g({
	__name: "Button",
	props: {
		variant: {},
		size: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: { default: "button" }
	},
	setup(e) {
		let t = e;
		return (n, r) => (P(), c(B(X), {
			"data-slot": "button",
			as: e.as,
			"as-child": e.asChild,
			class: A(B($)(B(lD)({
				variant: e.variant,
				size: e.size
			}), t.class))
		}, {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"class"
		]));
	}
}), lD = oD("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
			destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
			outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2 has-[>svg]:px-3",
			sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
			lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
			icon: "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), uD = /* @__PURE__ */ g({
	__name: "AlertDialogAction",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(J8), O(B(n), { class: B($)(B(lD)(), t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), dD = /* @__PURE__ */ g({
	__name: "AlertDialogCancel",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(Q8), O(B(n), { class: B($)(B(lD)({ variant: "outline" }), "mt-2 sm:mt-0", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), fD = /* @__PURE__ */ g({
	__name: "AlertDialogContent",
	props: {
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (e, t) => (P(), c(B(tx), null, {
			default: U(() => [m(B(ex), {
				"data-slot": "alert-dialog-overlay",
				class: "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80"
			}), m(B(Z8), O({ "data-slot": "alert-dialog-content" }, B(i), { class: B($)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), pD = /* @__PURE__ */ g({
	__name: "AlertDialogDescription",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B($8), O({ "data-slot": "alert-dialog-description" }, B(n), { class: B($)("text-muted-foreground text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), mD = /* @__PURE__ */ g({
	__name: "AlertDialogFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "alert-dialog-footer",
			class: A(B($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), hD = /* @__PURE__ */ g({
	__name: "AlertDialogHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "alert-dialog-header",
			class: A(B($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), gD = /* @__PURE__ */ g({
	__name: "AlertDialogTitle",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(rx), O({ "data-slot": "alert-dialog-title" }, B(n), { class: B($)("text-lg font-semibold", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), _D = /* @__PURE__ */ g({
	__name: "AlertDialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(ix), O({ "data-slot": "alert-dialog-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), vD = /* @__PURE__ */ g({
	__name: "Avatar",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(_9), {
			"data-slot": "avatar",
			class: A(B($)("relative flex size-8 shrink-0 overflow-hidden rounded-full", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), yD = /* @__PURE__ */ g({
	__name: "AvatarFallback",
	props: {
		delayMs: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(v9), O({ "data-slot": "avatar-fallback" }, B(n), { class: B($)("bg-muted flex size-full items-center justify-center rounded-full", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), bD = /* @__PURE__ */ g({
	__name: "AvatarImage",
	props: {
		src: {},
		referrerPolicy: {},
		crossOrigin: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(x9), O({ "data-slot": "avatar-image" }, t, { class: "aspect-square size-full" }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), xD = { class: "flex items-center gap-2 justify-between" }, SD = { class: "flex flex-col gap-y-4 mt-4 sm:flex-row sm:gap-x-4 sm:gap-y-0" }, CD = /* @__PURE__ */ g({
	__name: "Calendar",
	props: {
		defaultValue: {},
		defaultPlaceholder: {},
		placeholder: {},
		pagedNavigation: { type: Boolean },
		preventDeselect: { type: Boolean },
		weekStartsOn: {},
		weekdayFormat: {},
		calendarLabel: {},
		fixedWeeks: { type: Boolean },
		maxValue: {},
		minValue: {},
		locale: {},
		numberOfMonths: {},
		disabled: { type: Boolean },
		readonly: { type: Boolean },
		initialFocus: { type: Boolean },
		isDateDisabled: { type: Function },
		isDateUnavailable: { type: Function },
		dir: {},
		nextPage: { type: Function },
		prevPage: { type: Function },
		modelValue: {},
		multiple: { type: Boolean },
		disableDaysOutsideCurrentView: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue", "update:placeholder"],
	setup(e, { emit: t }) {
		let n = e, i = t, a = gb(G(n, "class"), i);
		function o(e, t) {
			return t === -1 ? e.subtract({ years: 1 }) : e.add({ years: 1 });
		}
		return (e, t) => (P(), c(B(M9), O({
			"data-slot": "calendar",
			class: B($)("px-2 py-3", n.class)
		}, B(a)), {
			default: U(({ grid: e, weekDays: t }) => [m(B(jD), null, {
				default: U(() => [d("div", xD, [
					m(B(PD), { "prev-page": (e) => o(e, -1) }, {
						default: U(() => [m(B($E))]),
						_: 1
					}, 8, ["prev-page"]),
					m(B(PD)),
					m(B(MD)),
					m(B(ND)),
					m(B(ND), { "next-page": (e) => o(e, 1) }, {
						default: U(() => [m(B(tD))]),
						_: 1
					}, 8, ["next-page"])
				])]),
				_: 1
			}), d("div", SD, [(P(!0), u(r, null, L(e, (e) => (P(), c(B(ED), { key: e.value.toString() }, {
				default: U(() => [m(B(OD), null, {
					default: U(() => [m(B(kD), null, {
						default: U(() => [(P(!0), u(r, null, L(t, (e) => (P(), c(B(AD), { key: e }, {
							default: U(() => [p(z(e), 1)]),
							_: 2
						}, 1024))), 128))]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024), m(B(DD), null, {
					default: U(() => [(P(!0), u(r, null, L(e.rows, (t, n) => (P(), c(B(kD), {
						key: `weekDate-${n}`,
						class: "mt-2 w-full"
					}, {
						default: U(() => [(P(!0), u(r, null, L(t, (t) => (P(), c(B(wD), {
							key: t.toString(),
							date: t
						}, {
							default: U(() => [m(B(TD), {
								day: t,
								month: e.value
							}, null, 8, ["day", "month"])]),
							_: 2
						}, 1032, ["date"]))), 128))]),
						_: 2
					}, 1024))), 128))]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1024))), 128))])]),
			_: 1
		}, 16, ["class"]));
	}
}), wD = /* @__PURE__ */ g({
	__name: "CalendarCell",
	props: {
		date: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(N9), O({
			"data-slot": "calendar-cell",
			class: B($)("relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([data-selected])]:rounded-md [&:has([data-selected])]:bg-accent", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), TD = /* @__PURE__ */ g({
	__name: "CalendarCellTrigger",
	props: {
		day: {},
		month: {},
		asChild: { type: Boolean },
		as: { default: "button" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(P9), O({
			"data-slot": "calendar-cell-trigger",
			class: B($)(B(lD)({ variant: "ghost" }), "size-8 p-0 font-normal aria-selected:opacity-100 cursor-default", "[&[data-today]:not([data-selected])]:bg-accent [&[data-today]:not([data-selected])]:text-accent-foreground", "data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:opacity-100 data-[selected]:hover:bg-primary data-[selected]:hover:text-primary-foreground data-[selected]:focus:bg-primary data-[selected]:focus:text-primary-foreground", "data-[disabled]:text-muted-foreground data-[disabled]:opacity-50", "data-[unavailable]:text-destructive-foreground data-[unavailable]:line-through", "data-[outside-view]:text-muted-foreground", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ED = /* @__PURE__ */ g({
	__name: "CalendarGrid",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(F9), O({
			"data-slot": "calendar-grid",
			class: B($)("w-full border-collapse space-x-1", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), DD = /* @__PURE__ */ g({
	__name: "CalendarGridBody",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(I9), O({ "data-slot": "calendar-grid-body" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), OD = /* @__PURE__ */ g({
	__name: "CalendarGridHead",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(L9), O({ "data-slot": "calendar-grid-head" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), kD = /* @__PURE__ */ g({
	__name: "CalendarGridRow",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(R9), O({
			"data-slot": "calendar-grid-row",
			class: B($)("h-8", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), AD = /* @__PURE__ */ g({
	__name: "CalendarHeadCell",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(z9), O({
			"data-slot": "calendar-head-cell",
			class: B($)("text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), jD = /* @__PURE__ */ g({
	__name: "CalendarHeader",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(B9), O({
			"data-slot": "calendar-header",
			class: B($)("flex justify-center pt-1 relative items-center w-full", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), MD = /* @__PURE__ */ g({
	__name: "CalendarHeading",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(V9), O({
			"data-slot": "calendar-heading",
			class: B($)("text-sm font-medium", t.class)
		}, B(n)), {
			default: U(({ headingValue: t }) => [R(e.$slots, "default", { headingValue: t }, () => [p(z(t), 1)])]),
			_: 3
		}, 16, ["class"]));
	}
}), ND = /* @__PURE__ */ g({
	__name: "CalendarNextButton",
	props: {
		nextPage: { type: Function },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(H9), O({
			"data-slot": "calendar-next-button",
			class: B($)(B(lD)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default", {}, () => [m(B(ZE), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), PD = /* @__PURE__ */ g({
	__name: "CalendarPrevButton",
	props: {
		prevPage: { type: Function },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(U9), O({
			"data-slot": "calendar-prev-button",
			class: B($)(B(lD)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default", {}, () => [m(B(XE), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), FD = /* @__PURE__ */ g({
	__name: "Card",
	props: {
		tag: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(le(t.tag || "div"), {
			"data-slot": "card",
			class: A(B($)("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), ID = /* @__PURE__ */ g({
	__name: "CardContent",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "card-content",
			class: A(B($)("px-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), LD = /* @__PURE__ */ g({
	__name: "CardDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("p", {
			"data-slot": "card-description",
			class: A(B($)("text-muted-foreground text-sm", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), RD = /* @__PURE__ */ g({
	__name: "CardFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "card-footer",
			class: A(B($)("flex items-center px-6 [.border-t]:pt-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), zD = /* @__PURE__ */ g({
	__name: "CardHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "card-header",
			class: A(B($)("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), BD = /* @__PURE__ */ g({
	__name: "CardTitle",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("h3", {
			"data-slot": "card-title",
			class: A(B($)("leading-none font-semibold", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), VD = /* @__PURE__ */ g({
	__name: "Checkbox",
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		value: {},
		id: {},
		trueValue: {},
		falseValue: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (e, t) => (P(), c(B(rS), O({ "data-slot": "checkbox" }, B(i), { class: B($)("peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: U(() => [m(B(iS), {
				"data-slot": "checkbox-indicator",
				class: "flex items-center justify-center text-current transition-none"
			}, {
				default: U(() => [R(e.$slots, "default", {}, () => [m(B(JE), { class: "size-3.5" })])]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), HD = /* @__PURE__ */ g({
	__name: "Combobox",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		resetSearchTermOnBlur: { type: Boolean },
		resetSearchTermOnSelect: { type: Boolean },
		openOnFocus: { type: Boolean },
		openOnClick: { type: Boolean },
		ignoreFilter: { type: Boolean },
		resetModelValueOnClear: { type: Boolean },
		unmountOnHide: { type: Boolean },
		modelValue: {},
		defaultValue: {},
		multiple: { type: Boolean },
		dir: {},
		disabled: { type: Boolean },
		highlightOnHover: { type: Boolean },
		loop: { type: Boolean },
		by: { type: [String, Function] },
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean }
	},
	emits: [
		"update:modelValue",
		"highlight",
		"update:open"
	],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		return (e, t) => (P(), c(B(Q7), O({ "data-slot": "combobox" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), UD = /* @__PURE__ */ g({
	__name: "ComboboxAnchor",
	props: {
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B($7), O({ "data-slot": "combobox-anchor" }, B(n), { class: B($)("w-[200px]", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), WD = /* @__PURE__ */ g({
	__name: "ComboboxEmpty",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(i9), O({ "data-slot": "combobox-empty" }, B(n), { class: B($)("py-6 text-center text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), GD = /* @__PURE__ */ g({
	__name: "ComboboxGroup",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		heading: {}
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (r, i) => (P(), c(B(s9), O({ "data-slot": "combobox-group" }, B(n), { class: B($)("overflow-hidden p-1 text-foreground", t.class) }), {
			default: U(() => [e.heading ? (P(), c(B(d9), {
				key: 0,
				class: "px-2 py-1.5 text-xs font-medium text-muted-foreground"
			}, {
				default: U(() => [p(z(e.heading), 1)]),
				_: 1
			})) : l("", !0), R(r.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), KD = {
	"data-slot": "command-input-wrapper",
	class: "flex h-9 items-center gap-2 border-b px-3"
}, qD = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "ComboboxInput",
	props: {
		displayValue: { type: Function },
		modelValue: {},
		autoFocus: { type: Boolean },
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (e, t) => (P(), u("div", KD, [m(B(nD), { class: "size-4 shrink-0 opacity-50" }), m(B(c9), O({
			"data-slot": "command-input",
			class: B($)("placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50", n.class)
		}, {
			...B(i),
			...e.$attrs
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"])]));
	}
}), JD = /* @__PURE__ */ g({
	__name: "ComboboxItem",
	props: {
		textValue: {},
		value: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (e, t) => (P(), c(B(l9), O({ "data-slot": "combobox-item" }, B(i), { class: B($)("data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", n.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), YD = /* @__PURE__ */ g({
	__name: "ComboboxItemIndicator",
	props: {
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(u9), O({ "data-slot": "combobox-item-indicator" }, B(n), { class: B($)("ml-auto", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), XD = /* @__PURE__ */ g({
	__name: "ComboboxList",
	props: {
		forceMount: { type: Boolean },
		position: { default: "popper" },
		bodyLock: { type: Boolean },
		hideWhenEmpty: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: { default: "center" },
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		dir: {},
		asChild: { type: Boolean },
		as: {},
		disableOutsidePointerEvents: { type: Boolean },
		portable: {
			type: Boolean,
			default: !0
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (t, r) => e.portable ? (P(), c(B(f9), { key: 0 }, {
			default: U(() => [m(B(r9), O({ "data-slot": "combobox-list" }, B(i), { class: B($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		})) : (P(), c(B(r9), O({
			key: 1,
			"data-slot": "combobox-list"
		}, B(i), { class: B($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ZD = /* @__PURE__ */ g({
	__name: "Dialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		return (e, t) => (P(), c(B(Qb), O({ "data-slot": "dialog" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), QD = /* @__PURE__ */ g({
	__name: "DialogOverlay",
	props: {
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(U8), O({ "data-slot": "dialog-overlay" }, B(n), { class: B($)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), $D = /* @__PURE__ */ g({
	__name: "DialogContent",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		hideClose: { type: Boolean },
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = C("portal:to", void 0), r = e, i = t, a = gb(G(r, "class"), i);
		return (e, t) => (P(), c(B(G8), { to: B(n) }, {
			default: U(() => [m(QD), m(B(B8), O({ "data-slot": "dialog-content" }, B(a), { class: B($)("bg-background fixed top-[50%] left-[50%] z-50 grid w-full translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", "max-w-[calc(100%-2rem)]", r.class) }), {
				default: U(() => [R(e.$slots, "default"), r.hideClose ? l("", !0) : (P(), c(B($b), {
					key: 0,
					class: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
				}, {
					default: U(() => [m(B(rD)), t[0] ||= d("span", { class: "sr-only" }, "Close", -1)]),
					_: 1
				}))]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), eO = /* @__PURE__ */ g({
	__name: "DialogDescription",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(V8), O({ "data-slot": "dialog-description" }, B(n), { class: B($)("text-muted-foreground text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), tO = /* @__PURE__ */ g({
	__name: "DialogFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "dialog-footer",
			class: A(B($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), nO = /* @__PURE__ */ g({
	__name: "DialogHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "dialog-header",
			class: A(B($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), rO = /* @__PURE__ */ g({
	__name: "DialogTitle",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(K8), O({ "data-slot": "dialog-title" }, B(n), { class: B($)("text-lg leading-none font-semibold", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), iO = /* @__PURE__ */ g({
	__name: "DialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(q8), O({ "data-slot": "dialog-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [aO, oO] = J("Command"), [sO, cO] = J("CommandGroup"), lO = /* @__PURE__ */ g({
	__name: "DropdownMenu",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		dir: {},
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		return (e, t) => (P(), c(B(YS), O({ "data-slot": "dropdown-menu" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), uO = /* @__PURE__ */ g({
	__name: "DropdownMenuContent",
	props: {
		forceMount: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: {},
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = C("portal:to", void 0), a = gb(G(n, "class"), r);
		return (e, t) => (P(), c(B(QS), { to: B(i) }, {
			default: U(() => [m(B(XS), O({ "data-slot": "dropdown-menu-content" }, B(a), { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--reka-dropdown-menu-content-available-height) min-w-[8rem] origin-(--reka-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), dO = /* @__PURE__ */ g({
	__name: "DropdownMenuItem",
	props: {
		disabled: { type: Boolean },
		textValue: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		inset: { type: Boolean },
		variant: { default: "default" }
	},
	setup(e) {
		let t = e, n = hb(G(t, "inset", "variant", "class"));
		return (r, i) => (P(), c(B(ZS), O({
			"data-slot": "dropdown-menu-item",
			"data-inset": e.inset ? "" : void 0,
			"data-variant": e.variant
		}, B(n), { class: B($)("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive-foreground data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/40 data-[variant=destructive]:focus:text-destructive-foreground data-[variant=destructive]:*:[svg]:!text-destructive-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, [
			"data-inset",
			"data-variant",
			"class"
		]));
	}
}), fO = /* @__PURE__ */ g({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = hb(e);
		return (e, n) => (P(), c(B($S), O({ "data-slot": "dropdown-menu-trigger" }, B(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), pO = Symbol.for("zenith:form-item");
function mO() {
	let e = C(ht), t = C(pO);
	if (!e) throw Error("useFormField should be used within <FormField>");
	let { name: n } = e, r = t, i = {
		valid: Ct(n),
		isDirty: xt(n),
		isTouched: St(n),
		error: yt(n)
	};
	return {
		id: r,
		name: n,
		formItemId: `${r}-form-item`,
		formDescriptionId: `${r}-form-item-description`,
		formMessageId: `${r}-form-item-message`,
		...i
	};
}
var hO = /* @__PURE__ */ g({
	__name: "FormControl",
	setup(e) {
		let { error: t, formItemId: n, formDescriptionId: r, formMessageId: i } = mO();
		return (e, a) => (P(), c(B(Bb), {
			id: B(n),
			"data-slot": "form-control",
			"aria-describedby": B(t) ? `${B(r)} ${B(i)}` : `${B(r)}`,
			"aria-invalid": !!B(t)
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, [
			"id",
			"aria-describedby",
			"aria-invalid"
		]));
	}
}), gO = ["id"], _O = /* @__PURE__ */ g({
	__name: "FormDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { formDescriptionId: n } = mO();
		return (e, r) => (P(), u("p", {
			id: B(n),
			"data-slot": "form-description",
			class: A(B($)("text-muted-foreground text-sm", t.class))
		}, [R(e.$slots, "default")], 10, gO));
	}
}), vO = /* @__PURE__ */ g({
	__name: "FormItem",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, n = kb();
		return F(pO, n), (e, n) => (P(), u("div", {
			"data-slot": "form-item",
			class: A(B($)("grid gap-2", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), yO = /* @__PURE__ */ g({
	__name: "Label",
	props: {
		for: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(Q9), O({ "data-slot": "label" }, B(n), { class: B($)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), bO = /* @__PURE__ */ g({
	__name: "FormLabel",
	props: {
		for: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, { error: n, formItemId: r } = mO();
		return (e, i) => (P(), c(B(yO), {
			"data-slot": "form-label",
			"data-error": !!B(n),
			class: A(B($)("data-[error=true]:text-destructive", t.class)),
			for: B(r)
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, [
			"data-error",
			"class",
			"for"
		]));
	}
}), xO = /* @__PURE__ */ g({
	__name: "FormMessage",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { name: n, formMessageId: r } = mO();
		return (e, i) => (P(), c(B(pt), {
			id: B(r),
			"data-slot": "form-message",
			as: "p",
			name: ge(B(n)),
			class: A(B($)("text-destructive text-sm", t.class))
		}, null, 8, [
			"id",
			"name",
			"class"
		]));
	}
}), SO = mt, CO = /* @__PURE__ */ g({
	__name: "Input",
	props: {
		defaultValue: {},
		modelValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = Ca(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => Te((P(), u("input", {
			"onUpdate:modelValue": t[0] ||= (e) => w(r) ? r.value = e : null,
			"data-slot": "input",
			class: A(B($)("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", n.class))
		}, null, 2)), [[ye, B(r)]]);
	}
}), wO = /* @__PURE__ */ g({
	__name: "Popover",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		return (e, t) => (P(), c(B(RS), O({ "data-slot": "popover" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), TO = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "PopoverContent",
	props: {
		forceMount: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: { default: "center" },
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		dir: {},
		asChild: { type: Boolean },
		as: {},
		disableOutsidePointerEvents: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (e, t) => (P(), c(B(US), null, {
			default: U(() => [m(B(HS), O({ "data-slot": "popover-content" }, {
				...B(i),
				...e.$attrs
			}, { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md origin-(--reka-popover-content-transform-origin) outline-hidden", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), EO = /* @__PURE__ */ g({
	__name: "PopoverTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(WS), O({ "data-slot": "popover-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), DO = /* @__PURE__ */ g({
	__name: "Select",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		defaultValue: {},
		modelValue: {},
		nullableValue: {},
		by: { type: [String, Function] },
		dir: {},
		multiple: { type: Boolean },
		autocomplete: {},
		disabled: { type: Boolean },
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue", "update:open"],
	setup(e, { emit: t }) {
		let n = gb(e, t);
		return (e, t) => (P(), c(B(tw), O({ "data-slot": "select" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), OO = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SelectContent",
	props: {
		forceMount: { type: Boolean },
		position: { default: "popper" },
		bodyLock: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: {},
		sideFlip: { type: Boolean },
		align: {},
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		dir: {},
		asChild: { type: Boolean },
		as: {},
		disableOutsidePointerEvents: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (t, r) => (P(), c(B(ww), null, {
			default: U(() => [m(B(pw), O({ "data-slot": "select-content" }, {
				...B(i),
				...t.$attrs
			}, { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--reka-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border shadow-md", e.position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", n.class) }), {
				default: U(() => [
					R(t.$slots, "top"),
					m(B(PO)),
					m(B(Aw), { class: A(B($)("p-1", e.position === "popper" && "h-[var(--reka-select-trigger-height)] w-full min-w-[var(--reka-select-trigger-width)] scroll-my-1")) }, {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 8, ["class"]),
					m(B(NO)),
					R(t.$slots, "bottom")
				]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), kO = /* @__PURE__ */ g({
	__name: "SelectGroup",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(gw), O({ "data-slot": "select-group" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), AO = { class: "absolute right-2 flex size-3.5 items-center justify-center" }, jO = /* @__PURE__ */ g({
	__name: "SelectItem",
	props: {
		value: {},
		disabled: { type: Boolean },
		textValue: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(bw), O({ "data-slot": "select-item" }, B(n), { class: B($)("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", t.class) }), {
			default: U(() => [d("span", AO, [m(B(xw), null, {
				default: U(() => [m(B(JE), { class: "size-4" })]),
				_: 1
			})]), m(B(Sw), null, {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), MO = /* @__PURE__ */ g({
	__name: "SelectLabel",
	props: {
		for: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(Cw), {
			"data-slot": "select-label",
			class: A(B($)("px-2 py-1.5 text-sm font-medium", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), NO = /* @__PURE__ */ g({
	__name: "SelectScrollDownButton",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(Ew), O({ "data-slot": "select-scroll-down-button" }, B(n), { class: B($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: U(() => [R(e.$slots, "default", {}, () => [m(B(YE), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), PO = /* @__PURE__ */ g({
	__name: "SelectScrollUpButton",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(Dw), O({ "data-slot": "select-scroll-up-button" }, B(n), { class: B($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: U(() => [R(e.$slots, "default", {}, () => [m(B(QE), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), FO = /* @__PURE__ */ g({
	__name: "SelectTrigger",
	props: {
		disabled: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		size: { default: "default" }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class", "size"));
		return (r, i) => (P(), c(B(Ow), O({
			"data-slot": "select-trigger",
			"data-size": e.size
		}, B(n), { class: B($)("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(r.$slots, "default"), m(B(_w), { "as-child": "" }, {
				default: U(() => [m(B(YE), { class: "size-4 opacity-50" })]),
				_: 1
			})]),
			_: 3
		}, 16, ["data-size", "class"]));
	}
}), IO = /* @__PURE__ */ g({
	__name: "SelectValue",
	props: {
		placeholder: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(kw), O({ "data-slot": "select-value" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), LO = /* @__PURE__ */ g({
	__name: "Separator",
	props: {
		orientation: { default: "horizontal" },
		decorative: {
			type: Boolean,
			default: !0
		},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(Mw), O({ "data-slot": "separator-root" }, B(n), { class: B($)("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", t.class) }), null, 16, ["class"]));
	}
}), [RO, zO] = J("Sidebar"), BO = 1, VO = new class {
	subscribers;
	toasts;
	dismissedToasts;
	constructor() {
		this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
	}
	subscribe = (e) => (this.subscribers.push(e), () => {
		let t = this.subscribers.indexOf(e);
		this.subscribers.splice(t, 1);
	});
	publish = (e) => {
		this.subscribers.forEach((t) => t(e));
	};
	addToast = (e) => {
		this.publish(e), this.toasts = [...this.toasts, e];
	};
	create = (e) => {
		let { message: t, ...n } = e, r = typeof e.id == "number" || e.id && e.id?.length > 0 ? e.id : BO++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
		return this.dismissedToasts.has(r) && this.dismissedToasts.delete(r), i ? this.toasts = this.toasts.map((n) => n.id === r ? (this.publish({
			...n,
			...e,
			id: r,
			title: t
		}), {
			...n,
			...e,
			id: r,
			dismissible: a,
			title: t
		}) : n) : this.addToast({
			title: t,
			...n,
			dismissible: a,
			id: r
		}), r;
	};
	dismiss = (e) => (e ? (this.dismissedToasts.add(e), requestAnimationFrame(() => this.subscribers.forEach((t) => t({
		id: e,
		dismiss: !0
	})))) : this.toasts.forEach((e) => {
		this.subscribers.forEach((t) => t({
			id: e.id,
			dismiss: !0
		}));
	}), e);
	message = (e, t) => this.create({
		...t,
		message: e,
		type: "default"
	});
	error = (e, t) => this.create({
		...t,
		type: "error",
		message: e
	});
	success = (e, t) => this.create({
		...t,
		type: "success",
		message: e
	});
	info = (e, t) => this.create({
		...t,
		type: "info",
		message: e
	});
	warning = (e, t) => this.create({
		...t,
		type: "warning",
		message: e
	});
	loading = (e, t) => this.create({
		...t,
		type: "loading",
		message: e
	});
	promise = (e, t) => {
		if (!t) return;
		let n;
		t.loading !== void 0 && (n = this.create({
			...t,
			promise: e,
			type: "loading",
			message: t.loading,
			description: typeof t.description == "function" ? void 0 : t.description
		}));
		let r = Promise.resolve(e instanceof Function ? e() : e), i = n !== void 0, a, o = r.then(async (e) => {
			if (a = ["resolve", e], T(e)) i = !1, this.create({
				id: n,
				type: "default",
				message: e
			});
			else if (UO(e) && !e.ok) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(`HTTP error! status: ${e.status}`) : t.error, a = typeof t.description == "function" ? await t.description(`HTTP error! status: ${e.status}`) : t.description, o = typeof r == "object" && !T(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			} else if (e instanceof Error) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !T(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			} else if (t.success !== void 0) {
				i = !1;
				let r = typeof t.success == "function" ? await t.success(e) : t.success, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !T(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "success",
					description: a,
					...o
				});
			}
		}).catch(async (e) => {
			if (a = ["reject", e], t.error !== void 0) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !T(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			}
		}).finally(() => {
			i && (this.dismiss(n), n = void 0), t.finally?.();
		}), s = () => new Promise((e, t) => o.then(() => a[0] === "reject" ? t(a[1]) : e(a[1])).catch(t));
		return typeof n != "string" && typeof n != "number" ? { unwrap: s } : Object.assign(n, { unwrap: s });
	};
	custom = (e, t) => {
		let n = t?.id || BO++, r = this.toasts.find((e) => e.id === n), i = t?.dismissible === void 0 || t.dismissible;
		return this.dismissedToasts.has(n) && this.dismissedToasts.delete(n), r ? this.toasts = this.toasts.map((r) => r.id === n ? (this.publish({
			...r,
			component: e,
			dismissible: i,
			id: n,
			...t
		}), {
			...r,
			component: e,
			dismissible: i,
			id: n,
			...t
		}) : r) : this.addToast({
			component: e,
			dismissible: i,
			id: n,
			...t
		}), n;
	};
	getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id));
}();
function HO(e, t) {
	let n = t?.id || BO++;
	return VO.create({
		message: e,
		id: n,
		type: "default",
		...t
	}), n;
}
var UO = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number";
Object.assign(HO, {
	success: VO.success,
	info: VO.info,
	warning: VO.warning,
	error: VO.error,
	custom: VO.custom,
	message: VO.message,
	promise: VO.promise,
	dismiss: VO.dismiss,
	loading: VO.loading
}, {
	getHistory: () => VO.toasts,
	getToasts: () => VO.getActiveToasts()
});
var WO = /* @__PURE__ */ g({
	__name: "Switch",
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		id: {},
		value: {},
		trueValue: {},
		falseValue: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (e, t) => (P(), c(B(Ww), O({ "data-slot": "switch" }, B(i), { class: B($)("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: U(() => [m(B(Gw), {
				"data-slot": "switch-thumb",
				class: A(B($)("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"))
			}, {
				default: U(() => [R(e.$slots, "thumb")]),
				_: 3
			}, 8, ["class"])]),
			_: 3
		}, 16, ["class"]));
	}
}), GO = /* @__PURE__ */ g({
	__name: "Table",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		wrapperClass: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("div", {
			"data-slot": "table-container",
			class: A(B($)("relative w-full overflow-auto", t.wrapperClass))
		}, [d("table", {
			"data-slot": "table",
			class: A(B($)("w-full caption-bottom text-sm", t.class))
		}, [R(e.$slots, "default")], 2)], 2));
	}
}), KO = /* @__PURE__ */ g({
	__name: "TableBody",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("tbody", {
			"data-slot": "table-body",
			class: A(B($)("[&_tr:last-child]:border-0", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), qO = /* @__PURE__ */ g({
	__name: "TableCell",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("td", {
			"data-slot": "table-cell",
			class: A(B($)("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), JO = /* @__PURE__ */ g({
	__name: "TableRow",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("tr", {
			"data-slot": "table-row",
			class: A(B($)("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), YO = /* @__PURE__ */ g({
	__name: "TableHead",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("th", {
			"data-slot": "table-head",
			class: A(B($)("text-muted-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap ", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), XO = /* @__PURE__ */ g({
	__name: "TableHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (P(), u("thead", {
			"data-slot": "table-header",
			class: A(B($)("[&_tr]:border-b", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), ZO = /* @__PURE__ */ g({
	__name: "Tabs",
	props: {
		defaultValue: {},
		orientation: {},
		dir: {},
		activationMode: {},
		modelValue: {},
		unmountOnHide: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gb(G(n, "class"), r);
		return (e, t) => (P(), c(B(Jw), O({ "data-slot": "tabs" }, B(i), { class: B($)("flex flex-col gap-2", n.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), QO = /* @__PURE__ */ g({
	__name: "TabsContent",
	props: {
		value: {},
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(Zw), O({
			"data-slot": "tabs-content",
			class: B($)("flex-1 outline-none", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), $O = /* @__PURE__ */ g({
	__name: "TabsList",
	props: {
		loop: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (P(), c(B(Qw), O({ "data-slot": "tabs-list" }, B(n), { class: B($)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ek = /* @__PURE__ */ g({
	__name: "TabsTrigger",
	props: {
		value: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B($w), O({ "data-slot": "tabs-trigger" }, B(n), { class: B($)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), tk = /* @__PURE__ */ g({
	__name: "Textarea",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		defaultValue: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = Ca(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => Te((P(), u("textarea", {
			"onUpdate:modelValue": t[0] ||= (e) => w(r) ? r.value = e : null,
			"data-slot": "textarea",
			class: A(B($)("border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", n.class))
		}, null, 2)), [[ye, B(r)]]);
	}
}), nk = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "ClientOnly",
	setup(e) {
		let t = I(!1);
		return M(() => {
			t.value = !0;
		}), (e, n) => t.value ? R(e.$slots, "default", {}, void 0, void 0, 0) : R(e.$slots, "fallback", {}, void 0, void 0, 1);
	}
}), rk = /^[a-z0-9]+(-[a-z0-9]+)*$/, ik = (e, t, n, r = "") => {
	let i = e.split(":");
	if (e.slice(0, 1) === "@") {
		if (i.length < 2 || i.length > 3) return null;
		r = i.shift().slice(1);
	}
	if (i.length > 3 || !i.length) return null;
	if (i.length > 1) {
		let e = i.pop(), n = i.pop(), a = {
			provider: i.length > 0 ? i[0] : r,
			prefix: n,
			name: e
		};
		return t && !ak(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !ak(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !ak(e, n) ? null : e;
	}
	return null;
}, ak = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function ok(e, t) {
	let n = e.icons, r = e.aliases || Object.create(null), i = Object.create(null);
	function a(e) {
		if (n[e]) return i[e] = [];
		if (!(e in i)) {
			i[e] = null;
			let t = r[e] && r[e].parent, n = t && a(t);
			n && (i[e] = [t].concat(n));
		}
		return i[e];
	}
	return Object.keys(n).concat(Object.keys(r)).forEach(a), i;
}
var sk = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), ck = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), lk = Object.freeze({
	...sk,
	...ck
}), uk = Object.freeze({
	...lk,
	body: "",
	hidden: !1
});
function dk(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function fk(e, t) {
	let n = dk(e, t);
	for (let r in uk) r in ck ? r in e && !(r in n) && (n[r] = ck[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function pk(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = fk(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), fk(e, a);
}
function mk(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = ok(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, pk(e, i, a)), n.push(i));
	}
	return n;
}
var hk = {
	provider: "",
	aliases: {},
	not_found: {},
	...sk
};
function gk(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function _k(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !gk(e, hk)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !gk(t, uk)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !gk(t, uk)) return null;
	}
	return t;
}
var vk = Object.create(null);
function yk(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function bk(e, t) {
	let n = vk[e] || (vk[e] = Object.create(null));
	return n[t] || (n[t] = yk(e, t));
}
function xk(e, t) {
	return _k(t) ? mk(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function Sk(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var Ck = !1;
function wk(e) {
	return typeof e == "boolean" && (Ck = e), Ck;
}
function Tk(e) {
	let t = typeof e == "string" ? ik(e, !0, Ck) : e;
	if (t) {
		let e = bk(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function Ek(e, t) {
	let n = ik(e, !0, Ck);
	if (!n) return !1;
	let r = bk(n.provider, n.prefix);
	return t ? Sk(r, n.name, t) : (r.missing.add(n.name), !0);
}
function Dk(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), Ck && !t && !e.prefix) {
		let t = !1;
		return _k(e) && (e.prefix = "", mk(e, (e, n) => {
			Ek(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return ak({
		prefix: n,
		name: "a"
	}) ? !!xk(bk(t, n), e) : !1;
}
function Ok(e) {
	return !!Tk(e);
}
var kk = Object.freeze({
	width: null,
	height: null
}), Ak = Object.freeze({
	...kk,
	...ck
}), jk = /(-?[0-9.]*[0-9]+[0-9.]*)/g, Mk = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function Nk(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(jk);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = Mk.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function Pk(e, t = "defs") {
	let n = "", r = e.indexOf("<" + t);
	for (; r >= 0;) {
		let i = e.indexOf(">", r), a = e.indexOf("</" + t);
		if (i === -1 || a === -1) break;
		let o = e.indexOf(">", a);
		if (o === -1) break;
		n += e.slice(i + 1, a).trim(), e = e.slice(0, r).trim() + e.slice(o + 1);
	}
	return {
		defs: n,
		content: e
	};
}
function Fk(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function Ik(e, t, n) {
	let r = Pk(e);
	return Fk(r.defs, t + r.content + n);
}
var Lk = (e) => e === "unset" || e === "undefined" || e === "none";
function Rk(e, t) {
	let n = {
		...lk,
		...e
	}, r = {
		...Ak,
		...t
	}, i = {
		left: n.left,
		top: n.top,
		width: n.width,
		height: n.height
	}, a = n.body;
	[n, r].forEach((e) => {
		let t = [], n = e.hFlip, r = e.vFlip, o = e.rotate;
		n ? r ? o += 2 : (t.push("translate(" + (i.width + i.left).toString() + " " + (0 - i.top).toString() + ")"), t.push("scale(-1 1)"), i.top = i.left = 0) : r && (t.push("translate(" + (0 - i.left).toString() + " " + (i.height + i.top).toString() + ")"), t.push("scale(1 -1)"), i.top = i.left = 0);
		let s;
		switch (o < 0 && (o -= Math.floor(o / 4) * 4), o %= 4, o) {
			case 1:
				s = i.height / 2 + i.top, t.unshift("rotate(90 " + s.toString() + " " + s.toString() + ")");
				break;
			case 2:
				t.unshift("rotate(180 " + (i.width / 2 + i.left).toString() + " " + (i.height / 2 + i.top).toString() + ")");
				break;
			case 3: s = i.width / 2 + i.left, t.unshift("rotate(-90 " + s.toString() + " " + s.toString() + ")");
		}
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = Ik(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = Nk(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? Nk(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		Lk(t) || (f[e] = t.toString());
	};
	p("width", u), p("height", d);
	let m = [
		i.left,
		i.top,
		c,
		l
	];
	return f.viewBox = m.join(" "), {
		attributes: f,
		viewBox: m,
		body: a
	};
}
var zk = /\sid="(\S+)"/g, Bk = /* @__PURE__ */ new Map();
function Vk(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = Bk.get(e) || 0;
	return Bk.set(e, t + 1), t ? `${e}${t}` : e;
}
function Hk(e) {
	let t = [], n;
	for (; n = zk.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = Vk(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var Uk = Object.create(null);
function Wk(e, t) {
	Uk[e] = t;
}
function Gk(e) {
	return Uk[e] || Uk[""];
}
function Kk(e) {
	let t;
	if (typeof e.resources == "string") t = [e.resources];
	else if (t = e.resources, !(t instanceof Array) || !t.length) return null;
	return {
		resources: t,
		path: e.path || "/",
		maxURL: e.maxURL || 500,
		rotate: e.rotate || 2e3,
		timeout: e.timeout || 1e4,
		random: e.random === !0,
		index: e.index || 0,
		dataAfterTimeout: e.dataAfterTimeout !== !1
	};
}
var qk = Object.create(null);
qk[""] = Kk({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function Jk(e, t) {
	let n = Kk(t);
	return n !== null && (qk[e] = n, !0);
}
function Yk(e) {
	return qk[e];
}
var Xk = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function Zk(e, t) {
	let n = Yk(e);
	if (!n) return 0;
	let r;
	if (!n.maxURL) r = 0;
	else {
		let e = 0;
		n.resources.forEach((t) => {
			e = Math.max(e, t.length);
		});
		let i = t + ".json?icons=";
		r = n.maxURL - e - n.path.length - i.length;
	}
	return r;
}
function Qk(e) {
	return e === 404;
}
var $k = (e, t, n) => {
	let r = [], i = Zk(e, t), a = "icons", o = {
		type: a,
		provider: e,
		prefix: t,
		icons: []
	}, s = 0;
	return n.forEach((n, c) => {
		s += n.length + 1, s >= i && c > 0 && (r.push(o), o = {
			type: a,
			provider: e,
			prefix: t,
			icons: []
		}, s = n.length), o.icons.push(n);
	}), r.push(o), r;
};
function eA(e) {
	if (typeof e == "string") {
		let t = Yk(e);
		if (t) return t.path;
	}
	return "/";
}
var tA = {
	prepare: $k,
	send: (e, t, n) => {
		if (!Xk) {
			n("abort", 424);
			return;
		}
		let r = eA(t.provider);
		switch (t.type) {
			case "icons": {
				let e = t.prefix, n = t.icons.join(","), i = new URLSearchParams({ icons: n });
				r += e + ".json?" + i.toString();
				break;
			}
			case "custom": {
				let e = t.uri;
				r += e.slice(0, 1) === "/" ? e.slice(1) : e;
				break;
			}
			default:
				n("abort", 400);
				return;
		}
		let i = 503;
		Xk(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n(Qk(t) ? "abort" : "next", t);
			});
			else return i = 501, e.json();
		}).then((e) => {
			setTimeout(typeof e != "object" || !e ? () => {
				e === 404 ? n("abort", e) : n("next", i);
			} : () => {
				n("success", e);
			});
		}).catch(() => {
			n("next", i);
		});
	}
};
function nA(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function rA(e) {
	e.pendingCallbacksFlag || (e.pendingCallbacksFlag = !0, setTimeout(() => {
		e.pendingCallbacksFlag = !1;
		let t = e.loaderCallbacks ? e.loaderCallbacks.slice(0) : [];
		if (!t.length) return;
		let n = !1, r = e.provider, i = e.prefix;
		t.forEach((t) => {
			let a = t.icons, o = a.pending.length;
			a.pending = a.pending.filter((t) => {
				if (t.prefix !== i) return !0;
				let o = t.name;
				if (e.icons[o]) a.loaded.push({
					provider: r,
					prefix: i,
					name: o
				});
				else if (e.missing.has(o)) a.missing.push({
					provider: r,
					prefix: i,
					name: o
				});
				else return n = !0, !0;
				return !1;
			}), a.pending.length !== o && (n || nA([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var iA = 0;
function aA(e, t, n) {
	let r = iA++, i = nA.bind(null, n, r);
	if (!t.pending.length) return i;
	let a = {
		id: r,
		icons: t,
		callback: e,
		abort: i
	};
	return n.forEach((e) => {
		(e.loaderCallbacks ||= []).push(a);
	}), i;
}
function oA(e) {
	let t = {
		loaded: [],
		missing: [],
		pending: []
	}, n = Object.create(null);
	e.sort((e, t) => e.provider === t.provider ? e.prefix === t.prefix ? e.name.localeCompare(t.name) : e.prefix.localeCompare(t.prefix) : e.provider.localeCompare(t.provider));
	let r = {
		provider: "",
		prefix: "",
		name: ""
	};
	return e.forEach((e) => {
		if (r.name === e.name && r.prefix === e.prefix && r.provider === e.provider) return;
		r = e;
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = bk(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function sA(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? ik(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var cA = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function lA(e, t, n, r) {
	let i = e.resources.length, a = e.random ? Math.floor(Math.random() * i) : e.index, o;
	if (e.random) {
		let t = e.resources.slice(0);
		for (o = []; t.length > 1;) {
			let e = Math.floor(Math.random() * t.length);
			o.push(t[e]), t = t.slice(0, e).concat(t.slice(e + 1));
		}
		o = o.concat(t);
	} else o = e.resources.slice(a).concat(e.resources.slice(0, a));
	let s = Date.now(), c = "pending", l = 0, u, d = null, f = [], p = [];
	typeof r == "function" && p.push(r);
	function m() {
		d &&= (clearTimeout(d), null);
	}
	function h() {
		c === "pending" && (c = "aborted"), m(), f.forEach((e) => {
			e.status === "pending" && (e.status = "aborted");
		}), f = [];
	}
	function g(e, t) {
		t && (p = []), typeof e == "function" && p.push(e);
	}
	function _() {
		return {
			startTime: s,
			payload: t,
			status: c,
			queriesSent: l,
			queriesPending: f.length,
			subscribe: g,
			abort: h
		};
	}
	function v() {
		c = "failed", p.forEach((e) => {
			e(void 0, u);
		});
	}
	function y() {
		f.forEach((e) => {
			e.status === "pending" && (e.status = "aborted");
		}), f = [];
	}
	function b(t, n, r) {
		let i = n !== "success";
		switch (f = f.filter((e) => e !== t), c) {
			case "pending": break;
			case "failed":
				if (i || !e.dataAfterTimeout) return;
				break;
			default: return;
		}
		if (n === "abort") u = r, v();
		else if (i) u = r, f.length || (o.length ? x() : v());
		else {
			if (m(), y(), !e.random) {
				let n = e.resources.indexOf(t.resource);
				n !== -1 && n !== e.index && (e.index = n);
			}
			c = "completed", p.forEach((e) => {
				e(r);
			});
		}
	}
	function x() {
		if (c !== "pending") return;
		m();
		let r = o.shift();
		if (r === void 0) {
			if (f.length) {
				d = setTimeout(() => {
					m(), c === "pending" && (y(), v());
				}, e.timeout);
				return;
			}
			v();
			return;
		}
		let i = {
			status: "pending",
			resource: r,
			callback: (e, t) => {
				b(i, e, t);
			}
		};
		f.push(i), l++, d = setTimeout(x, e.rotate), n(r, t, i.callback);
	}
	return setTimeout(x), _;
}
function uA(e) {
	let t = {
		...cA,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = lA(t, e, i, (e, t) => {
			r(), a && a(e, t);
		});
		return n.push(o), o;
	}
	function a(e) {
		return n.find((t) => e(t)) || null;
	}
	return {
		query: i,
		find: a,
		setIndex: (e) => {
			t.index = e;
		},
		getIndex: () => t.index,
		cleanup: r
	};
}
function dA() {}
var fA = Object.create(null);
function pA(e) {
	if (!fA[e]) {
		let t = Yk(e);
		if (!t) return;
		fA[e] = {
			config: t,
			redundancy: uA(t)
		};
	}
	return fA[e];
}
function mA(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = Gk(e);
		if (!t) return n(void 0, 424), dA;
		i = t.send;
		let a = pA(e);
		a && (r = a.redundancy);
	} else {
		let t = Kk(e);
		if (t) {
			r = uA(t);
			let n = Gk(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), dA) : r.query(t, i, n)().abort;
}
function hA() {}
function gA(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, rA(e);
	}));
}
function _A(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(rk) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function vA(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!xk(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), gA(e);
}
function yA(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function bA(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			yA(e.loadIcons(r, n, t), (t) => {
				vA(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				yA(i(r, n, t), (t) => {
					vA(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = _A(r);
		if (o.length && vA(e, o, null), !a.length) return;
		let s = n.match(rk) ? Gk(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			mA(t, n, (t) => {
				vA(e, n.icons, t);
			});
		}) : vA(e, a, null);
	}));
}
var xA = (e, t) => {
	let n = oA(sA(e, !0, wk()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, hA);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(bk(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = bk(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && bA(e, t);
	}), t ? aA(t, n, i) : hA;
};
function SA(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in kk ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var CA = /[\s,]+/;
function wA(e, t) {
	t.split(CA).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function TA(e, t = 0) {
	let n = e.replace(/^-?[0-9.]*/, "");
	function r(e) {
		for (; e < 0;) e += 4;
		return e % 4;
	}
	if (n === "") {
		let t = parseInt(e);
		return isNaN(t) ? 0 : r(t);
	}
	if (n !== e) {
		let t = 0;
		switch (n) {
			case "%":
				t = 25;
				break;
			case "deg": t = 90;
		}
		if (t) {
			let i = parseFloat(e.slice(0, e.length - n.length));
			return isNaN(i) ? 0 : (i /= t, i % 1 == 0 ? r(i) : 0);
		}
	}
	return t;
}
function EA(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function DA(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function OA(e) {
	return "data:image/svg+xml," + DA(e);
}
function kA(e) {
	return "url(\"" + OA(e) + "\")";
}
var AA = {
	...Ak,
	inline: !1
}, jA = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, MA = { display: "inline-block" }, NA = { backgroundColor: "currentColor" }, PA = { backgroundColor: "transparent" }, FA = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, IA = {
	webkitMask: NA,
	mask: NA,
	background: PA
};
for (let e in IA) {
	let t = IA[e];
	for (let n in FA) t[e + n] = FA[n];
}
var LA = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	LA[e + "-flip"] = t, LA[e.slice(0, 1) + "-flip"] = t, LA[e + "Flip"] = t;
});
function RA(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var zA = (e, t) => {
	let n = SA(AA, t), r = { ...jA }, i = t.mode || "svg", a = {}, o = t.style, s = typeof o == "object" && !(o instanceof Array) ? o : {};
	for (let e in t) {
		let i = t[e];
		if (i !== void 0) switch (e) {
			case "icon":
			case "style":
			case "onLoad":
			case "mode":
			case "ssr":
			case "customise": break;
			case "inline":
			case "hFlip":
			case "vFlip":
				n[e] = i === !0 || i === "true" || i === 1;
				break;
			case "flip": break;
			case "color":
				a.color = i;
				break;
			case "rotate":
				typeof i == "string" ? n[e] = TA(i) : typeof i == "number" && (n[e] = i);
				break;
			case "ariaHidden":
			case "aria-hidden":
				i !== !0 && i !== "true" && delete r["aria-hidden"];
				break;
			default: {
				let t = LA[e];
				t ? (i === !0 || i === "true" || i === 1) && (n[t] = !0) : AA[e] === void 0 && (r[e] = i);
			}
		}
	}
	typeof t.flip == "string" && wA(n, t.flip);
	let c = Rk(e, n), l = c.attributes;
	if (n.inline && (a.verticalAlign = "-0.125em"), i === "svg") return r.style = {
		...a,
		...s
	}, Object.assign(r, l), r.innerHTML = Hk(c.body), x("svg", r);
	let { body: u, width: d, height: f } = e, p = i === "mask" || i !== "bg" && u.indexOf("currentColor") !== -1, m = EA(u, {
		...l,
		width: d + "",
		height: f + ""
	});
	return r.style = {
		...a,
		"--svg": kA(m),
		width: RA(l.width),
		height: RA(l.height),
		...MA,
		...p ? NA : PA,
		...s
	}, x("span", r);
};
if (wk(!0), Wk("", tA), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !Dk(e)) && console.error(n);
			} catch {
				console.error(n);
			}
		});
	}
	if (e.IconifyProviders !== void 0) {
		let t = e.IconifyProviders;
		if (typeof t == "object" && t) for (let e in t) {
			let n = "IconifyProviders[" + e + "] is invalid.";
			try {
				let r = t[e];
				if (typeof r != "object" || !r || r.resources === void 0) continue;
				Jk(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var BA = {
	...lk,
	body: ""
}, VA = g((e, { emit: t }) => {
	let n = I(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = I(!!e.ssr), a = I(""), o = de(null);
	function s() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return a.value = "", { data: i };
		let o;
		if (typeof i != "string" || (o = ik(i, !1, !0)) === null) return null;
		let s = Tk(o);
		if (!s) {
			let e = n.value;
			return e && e.name === i || (s === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: xA([o], c)
			}), null;
		}
		r(), a.value !== i && (a.value = i, k(() => {
			t("load", i);
		}));
		let l = e.customise;
		if (l) {
			s = Object.assign({}, s);
			let e = l(s.body, o.name, o.prefix, o.provider);
			typeof e == "string" && (s.body = e);
		}
		let u = ["iconify"];
		return o.prefix !== "" && u.push("iconify--" + o.prefix), o.provider !== "" && u.push("iconify--" + o.provider), {
			data: s,
			classes: u
		};
	}
	function c() {
		let e = s();
		e ? e.data !== o.value?.data && (o.value = e) : o.value = null;
	}
	return i.value ? c() : M(() => {
		i.value = !0, c();
	}), H(() => e.icon, c), ie(r), () => {
		let t = o.value;
		if (!t) return zA(BA, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), zA({
			...lk,
			...t.data
		}, n);
	};
}, {
	props: {
		icon: {
			type: [String, Object],
			required: !0
		},
		mode: { type: String },
		ssr: { type: Boolean },
		width: { type: [String, Number] },
		height: { type: [String, Number] },
		style: { type: [String, Object] },
		color: { type: String },
		inline: { type: Boolean },
		rotate: { type: [Number, String] },
		hFlip: { type: Boolean },
		horizontalFlip: { type: Boolean },
		vFlip: { type: Boolean },
		verticalFlip: { type: Boolean },
		flip: { type: String },
		id: { type: String },
		ariaHidden: {
			type: [Boolean, String],
			default: void 0
		},
		customise: { type: Function },
		title: { type: String }
	},
	emits: ["load"]
}), HA = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "ZIcon",
	props: {
		name: {
			type: [Object, String],
			default: null
		},
		icon: {
			type: [Object, String],
			default: null
		},
		height: {
			type: String,
			default: null
		},
		width: {
			type: String,
			default: null
		},
		size: {
			type: String,
			default: null
		},
		class: {
			type: [
				String,
				Object,
				Array
			],
			default: null
		}
	},
	async setup(e) {
		let t, n, r = e, i = s(() => {
			let e = r.icon || r.name;
			return e ? typeof e == "string" && e.includes(":") ? e : typeof e == "string" && !e.includes(":") ? `lucide:${Td(e)}` : e : "lucide:circle";
		});
		async function a() {
			if (!Ok(i.value)) return new Promise((e) => {
				xA([i.value], () => e());
			});
		}
		return [t, n] = we(() => a()), await t, n(), H(i, a), (t, n) => (P(), c(B(VA), {
			icon: i.value,
			ssr: "",
			height: e.height || e.size,
			width: e.width || e.size,
			class: A(r.class)
		}, null, 8, [
			"icon",
			"height",
			"width",
			"class"
		]));
	}
}), UA = HA, WA = {
	key: 1,
	class: "text-sm"
}, GA = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "ZBtn",
	props: /*@__PURE__*/ D({
		label: {
			type: String,
			default: null
		},
		type: {
			type: String,
			default: "button"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		href: {
			type: String,
			default: null
		},
		to: {
			type: String,
			default: null
		},
		handler: {
			type: Function,
			default: null
		}
	}, {
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["click"], ["update:loading"]),
	setup(e, { emit: t }) {
		let n = ce("RouterLink"), r = e, i = V(e, "loading"), a = t;
		async function o() {
			i.value = !0;
			let [e] = await $try(() => r.handler());
			e && console.error(e), i.value = !1;
		}
		function l(e) {
			if (!r.href) {
				if (r.handler) return o();
				a("click", e);
			}
		}
		let d = s(() => r.to ? n : r.href ? "a" : "button");
		return (t, n) => (P(), c(cD, O(t.$attrs, {
			disabled: e.disabled || i.value,
			as: d.value,
			href: e.to ? e.to : e.href,
			to: e.to,
			type: e.type,
			onClick: l
		}), {
			default: U(() => [i.value ? (P(), c(UA, {
				key: 0,
				name: "Loader2",
				class: "animate-spin"
			})) : e.label ? (P(), u("span", WA, z(e.label), 1)) : R(t.$slots, "default", {}, void 0, void 0, 2)]),
			_: 3
		}, 16, [
			"disabled",
			"as",
			"href",
			"to",
			"type"
		]));
	}
}), KA = ["data-size"], qA = { class: "flex relative" }, JA = {
	key: 1,
	class: "text-sm text-muted-foreground"
}, YA = /* @__PURE__ */ g({
	__name: "TextField",
	props: /*@__PURE__*/ D({
		id: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: "default"
		},
		type: {
			type: String,
			default: "text"
		},
		size: {
			type: String,
			default: "default"
		},
		label: {
			type: String,
			default: null
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		autocomplete: {
			type: String,
			default: "off"
		},
		autofocus: {
			type: Boolean,
			default: !1
		},
		lazy: {
			type: Boolean,
			default: !1
		},
		labelClass: {
			type: String,
			default: "min-w-[132px]"
		},
		inputClass: {
			type: String,
			default: ""
		}
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let [t, n] = V(e, "modelValue");
		return (r, i) => (P(), u("div", {
			"data-size": e.size,
			class: "group/field"
		}, [
			e.label && e.variant !== "horizontal" ? (P(), c(yO, {
				key: 0,
				class: A(["mb-4", e.labelClass])
			}, {
				default: U(() => [p(z(e.label), 1)]),
				_: 1
			}, 8, ["class"])) : l("", !0),
			d("div", qA, [
				e.label && e.variant === "horizontal" ? (P(), c(yO, {
					key: 0,
					class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
				}, {
					default: U(() => [p(z(e.label), 1)]),
					_: 1
				}, 8, ["class"])) : l("", !0),
				R(r.$slots, "prepend"),
				m(B(CO), {
					id: e.id,
					"model-value": B(t),
					type: e.type,
					placeholder: e.placeholder,
					disabled: e.disabled,
					autocomplete: e.autocomplete,
					readonly: e.readonly,
					autofocus: e.autofocus,
					class: A(B($)(e.label && e.variant === "horizontal" ? "rounded-l-none flex-1" : "", e.inputClass, "group-data-[size=default]/field:h-10", "group-data-[size=sm]/field:h-9 group-data-[size=sm]/field:text-sm", "read-only:bg-muted read-only:text-muted-foreground")),
					"onUpdate:modelValue": i[0] ||= (e) => !B(n).lazy && (t.value = e),
					onChange: i[1] ||= (e) => B(n).lazy && (t.value = e.target.value)
				}, null, 8, [
					"id",
					"model-value",
					"type",
					"placeholder",
					"disabled",
					"autocomplete",
					"readonly",
					"autofocus",
					"class"
				]),
				e.clearable && B(t) ? (P(), u("button", {
					key: 1,
					class: "absolute right-2 top-1/2 -translate-y-1/2",
					onClick: i[2] ||= (e) => t.value = ""
				}, [m(HA, { name: "x" })])) : l("", !0),
				R(r.$slots, "append")
			]),
			e.hint ? (P(), u("p", JA, z(e.hint), 1)) : l("", !0)
		], 8, KA));
	}
}), XA = { class: "space-y-4" }, ZA = { class: "relative w-full h-48 rounded-md overflow-hidden cursor-crosshair" }, QA = { class: "space-y-2" }, $A = { class: "relative h-3 rounded-md overflow-hidden cursor-pointer" }, ej = /* @__PURE__ */ g({
	__name: "ColorWheel",
	props: {
		modelValue: {
			type: String,
			default: "#ff0000"
		},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let { hsl: t } = za(V(e, "modelValue"));
		function n(e, t, n) {
			return Math.ceil(Math.min(n, Math.max(t, e)));
		}
		let r = s(() => t.value?.h || 0), i = s(() => t.value?.s || 100), a = s(() => t.value?.l || 50), o = s(() => {
			let e = i.value / 100, t = a.value / 100, n = t + e * Math.min(t, 1 - t);
			return n === 0 ? 0 : 2 * (1 - t / n) * 100;
		}), c = s(() => {
			let e = i.value / 100, t = a.value / 100;
			return (t + e * Math.min(t, 1 - t)) * 100;
		});
		function l(e) {
			let r = e.currentTarget.getBoundingClientRect(), i = (e.clientX - r.left) / r.width, a = (e.clientY - r.top) / r.height, o = i, s = 1 - a, c = s * (1 - o / 2), l = c === 0 || c === 1 ? 0 : (s - c) / Math.min(c, 1 - c);
			t.value = {
				h: t.value?.h || 0,
				s: n(l * 100, 0, 100),
				l: n(c * 100, 0, 100)
			};
		}
		function f(e) {
			let r = e.currentTarget.getBoundingClientRect(), i = (e.clientX - r.left) / r.width * 360;
			t.value = {
				h: n(i, 0, 360),
				s: t.value?.s || 100,
				l: t.value?.l || 50
			};
		}
		return (e, t) => (P(), u("div", XA, [d("div", ZA, [d("div", {
			class: "absolute inset-0",
			style: te({ background: `linear-gradient(to right, #fff, hsl(${r.value}, 100%, 50%))` })
		}, null, 4), d("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to bottom, transparent, #000)" },
			onClick: l
		}, [d("div", {
			class: "absolute w-4 h-4 border-2 border-white rounded-full shadow-lg -translate-x-1/2 -translate-y-1/2 pointer-events-none",
			style: te({
				left: `${o.value}%`,
				top: `${100 - c.value}%`
			})
		}, null, 4)])]), d("div", QA, [t[0] ||= d("label", { class: "text-sm font-medium mb-2 block" }, "Hue", -1), d("div", $A, [d("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)" },
			onClick: f
		}, [d("div", {
			class: "absolute w-1 h-full bg-white shadow-lg -translate-x-1/2 pointer-events-none",
			style: te({ left: `${r.value / 360 * 100}%` })
		}, null, 4)])])])]));
	}
}), tj = { class: "space-y-4" }, nj = { class: "space-y-2" }, rj = { class: "flex items-center justify-between" }, ij = ["onClick"], aj = {
	key: 0,
	class: "flex items-center gap-2 mt-2"
}, oj = { class: "text-xs" }, sj = { class: "space-y-2" }, cj = { class: "grid grid-cols-10 gap-2" }, lj = ["onClick"], uj = [
	"#ef4444",
	"#f97316",
	"#f59e0b",
	"#eab308",
	"#84cc16",
	"#22c55e",
	"#10b981",
	"#14b8a6",
	"#06b6d4",
	"#0ea5e9",
	"#3b82f6",
	"#6366f1",
	"#8b5cf6",
	"#a855f7",
	"#d946ef",
	"#ec4899",
	"#f43f5e",
	"#64748b",
	"#000000",
	"#ffffff"
], dj = /* @__PURE__ */ g({
	__name: "ColorPicker",
	props: /*@__PURE__*/ D({
		class: {
			type: String,
			default: null
		},
		label: {
			type: String,
			default: null
		},
		variant: {
			type: String,
			default: null
		},
		placeholder: {
			type: String,
			default: null
		},
		readonly: {
			type: Boolean,
			default: !0
		},
		presets: {
			type: Array,
			default: () => uj
		}
	}, {
		modelValue: { type: String },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = I(!1), i = V(e, "modelValue"), a = Pa(i), { hex: o, rgb: f, rgba: p, hsl: h, oklch: g } = za(i), _ = s({
			get() {
				return a.value === "hex" ? o.value : a.value === "rgba" && p.value ? `rgba(${p.value.r}, ${p.value.g}, ${p.value.b}, ${p.value.a})` : a.value === "rgb" && f.value ? `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : a.value === "hsl" && h.value ? `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : a.value === "oklch" && g.value ? `oklch(${g.value.l} ${g.value.c} ${g.value.h})` : "";
			},
			set(e) {
				e && (i.value = e);
			}
		});
		H(a, (e) => {
			e === "hex" ? _.value = o.value : e === "rgb" && f.value ? _.value = `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : e === "rgba" && p.value ? _.value = `rgba(${p.value.r}, ${p.value.g}, ${p.value.b}, ${p.value.a})` : e === "hsl" && h.value ? _.value = `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : e === "oklch" && g.value && (_.value = `oklch(${g.value.l} ${g.value.c} ${g.value.h})`);
		});
		function v(e) {
			if (!p.value) return;
			let t = Math.max(0, Math.min(1, Number(e)));
			i.value = `rgba(${p.value.r}, ${p.value.g}, ${p.value.b}, ${t})`;
		}
		return (o, s) => (P(), c(B(wO), {
			open: n.value,
			"onUpdate:open": s[4] ||= (e) => n.value = e
		}, {
			default: U(() => [m(B(EO), { "as-child": "" }, {
				default: U(() => [R(o.$slots, "activator", {
					color: i.value,
					open: n.value
				}, () => [m(YA, {
					modelValue: i.value,
					"onUpdate:modelValue": s[0] ||= (e) => i.value = e,
					label: e.label,
					variant: e.variant,
					placeholder: e.placeholder,
					readonly: e.readonly,
					class: A([t.class, "cursor-pointer"]),
					"input-class": "text-left rounded-l-none"
				}, {
					prepend: U(() => [d("div", {
						class: "size-10 border rounded-l shrink-0",
						style: te({ backgroundColor: i.value })
					}, null, 4)]),
					_: 1
				}, 8, [
					"modelValue",
					"label",
					"variant",
					"placeholder",
					"readonly",
					"class"
				])])]),
				_: 3
			}), m(B(TO), {
				class: "w-72 p-4",
				align: "start"
			}, {
				default: U(() => [d("div", tj, [
					m(ej, {
						modelValue: i.value,
						"onUpdate:modelValue": s[1] ||= (e) => i.value = e
					}, null, 8, ["modelValue"]),
					d("div", nj, [
						d("div", rj, [(P(), u(r, null, L([
							"hex",
							"rgb",
							"rgba",
							"hsl",
							"oklch"
						], (e) => d("button", {
							key: e,
							type: "button",
							class: A(["text-xs px-2 py-1 rounded font-medium uppercase", B(a) === e ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"]),
							onClick: (t) => a.value = e
						}, z(e), 11, ij)), 64))]),
						m(B(CO), {
							"model-value": _.value,
							class: A([{ uppercase: B(a) === "hex" }, "font-mono"]),
							placeholder: B(a) === "hex" ? "#000000" : B(a) === "rgb" ? "rgb(0, 0, 0)" : B(a) === "rgba" ? "rgba(0, 0, 0, 1)" : B(a) === "hsl" ? "hsl(0, 0%, 0%)" : "oklch(0 0 0)",
							onChange: s[2] ||= (e) => {
								_.value = e.target.value;
							}
						}, null, 8, [
							"model-value",
							"class",
							"placeholder"
						]),
						B(a) === "rgba" && B(p) && B(p) ? (P(), u("div", aj, [d("label", oj, z(o.$t("Opacity")), 1), m(B(CO), {
							type: "number",
							min: "0",
							max: "1",
							step: "0.01",
							"model-value": B(p).a,
							class: "w-16 font-mono",
							onChange: s[3] ||= (e) => v(e.target.value)
						}, null, 8, ["model-value"])])) : l("", !0)
					]),
					d("div", sj, [s[5] ||= d("label", { class: "text-sm font-medium mb-2 block" }, "Presets", -1), d("div", cj, [(P(!0), u(r, null, L(e.presets, (e) => (P(), u("button", {
						key: e,
						type: "button",
						class: "w-6 h-6 rounded border border-border hover:scale-110 transition-transform",
						style: te({ backgroundColor: e }),
						onClick: () => {
							i.value = e;
						}
					}, null, 12, lj))), 128))])])
				])]),
				_: 1
			})]),
			_: 3
		}, 8, ["open"]));
	}
}), fj = GA, pj = { class: "flex" }, mj = {
	key: 0,
	class: "flex items-center gap-2"
}, hj = { class: "text-sm" }, gj = {
	key: 1,
	class: "flex flex-col"
}, _j = { class: "border-b p-2" }, vj = {
	key: 1,
	class: "flex flex-col"
}, yj = {
	key: 0,
	class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
}, bj = { class: "flex space-x-2 p-2 border-t justify-end" }, xj = /* @__PURE__ */ g({
	__name: "ZSelect",
	props: /*@__PURE__*/ D({
		id: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: "default"
		},
		label: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		labelKey: {
			type: String,
			default: "label"
		},
		descriptionKey: {
			type: String,
			default: null
		},
		valueKey: {
			type: String,
			default: "value"
		},
		fetch: {
			type: String,
			default: ""
		},
		fetchOptions: {
			type: Object,
			default: () => ({})
		},
		fetchKey: {
			type: String,
			default: "items"
		},
		labelClass: {
			type: String,
			default: ""
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		multiple: {
			type: Boolean,
			default: !1
		},
		badge: {
			type: Boolean,
			default: !1
		},
		colorKey: {
			type: String,
			default: "color"
		},
		showSearchInput: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: {
			required: !0,
			default: null
		},
		modelModifiers: {},
		options: {
			type: Array,
			default: () => []
		},
		optionsModifiers: {}
	}),
	emits: ["update:modelValue", "update:options"],
	setup(e) {
		let t = e, n = V(e, "modelValue"), i = I(""), a = s(() => h.value.map((e) => ({
			label: _(e),
			value: v(e),
			description: y(e),
			color: b(e)
		}))), o = s(() => {
			let e = i.value.trim().toLowerCase();
			return e ? a.value.filter((t) => {
				let n = String(t.label || "").toLowerCase(), r = String(t.description || "").toLowerCase();
				return n.includes(e) || r.includes(e);
			}) : a.value;
		}), h = V(e, "options"), g = s(() => t.multiple ? a.value.filter((e) => n.value?.includes(e.value)) : a.value.find((e) => e.value === n.value) || null);
		function _(e) {
			return _s(e, t.labelKey) || e;
		}
		function v(e) {
			return _s(e, t.valueKey) || e;
		}
		function y(e) {
			return t.descriptionKey ? _s(e, t.descriptionKey) : null;
		}
		function b(e) {
			return t.colorKey ? _s(e, t.colorKey) : null;
		}
		function x(e) {
			return t.fetchKey ? _s(e, t.fetchKey) : e;
		}
		async function S() {
			if (!t.fetch) return;
			let [e, n] = await Ou.try(t.fetch, t.fetchOptions);
			e ? Jy.error("Select fetch error:", e) : h.value = x(n);
		}
		function C() {
			n.value = o.value.map((e) => e.value);
		}
		function w() {
			n.value = [];
		}
		return M(() => {
			!h.value.length && t.fetch && S();
		}), H(() => t.showSearchInput, (e) => {
			e || (i.value = "");
		}), (t, a) => (P(), u("div", null, [e.label && e.variant !== "horizontal" ? (P(), c(yO, {
			key: 0,
			class: A(["text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 block mb-4", e.labelClass])
		}, {
			default: U(() => [p(z(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : l("", !0), d("div", pj, [e.variant === "horizontal" ? (P(), c(yO, {
			key: 0,
			class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
		}, {
			default: U(() => [p(z(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : l("", !0), m(B(DO), {
			id: e.id,
			modelValue: n.value,
			"onUpdate:modelValue": a[5] ||= (e) => n.value = e,
			disabled: e.disabled,
			multiple: e.multiple
		}, {
			default: U(() => [m(B(FO), { class: A(B($)(e.variant === "horizontal" ? "rounded-l-none flex-1" : "w-full", t.$attrs.class)) }, {
				default: U(() => [e.multiple && n.value?.length > 2 ? (P(), u("div", mj, [d("span", hj, z(n.value.length) + " selected", 1)])) : g.value && !Array.isArray(g.value) ? (P(), u("div", gj, [d("span", null, z(g.value.label), 1)])) : (P(), c(B(IO), {
					key: 2,
					placeholder: e.placeholder
				}, null, 8, ["placeholder"]))]),
				_: 1
			}, 8, ["class"]), m(B(OO), { class: "max-h-92" }, f({
				default: U(() => [m(B(kO), null, {
					default: U(() => [
						o.value.length ? l("", !0) : (P(), c(B(MO), { key: 0 }, {
							default: U(() => [p(z(t.$t("No items")), 1)]),
							_: 1
						})),
						e.clearable && !e.multiple ? (P(), c(B(jO), {
							key: 1,
							value: null,
							onClick: a[4] ||= (t) => n.value = e.multiple ? [] : null
						}, {
							default: U(() => [p(z(t.$t("None")), 1)]),
							_: 1
						})) : l("", !0),
						(P(!0), u(r, null, L(o.value, (t) => (P(), c(B(jO), {
							key: t.value,
							value: t.value
						}, {
							default: U(() => [e.badge ? (P(), u("div", {
								key: 0,
								class: "px-2 py-1 rounded-md text-xs font-medium",
								style: te({
									backgroundColor: t.color || "#3b82f6",
									color: "white"
								})
							}, z(t.label), 5)) : l("", !0), e.badge ? l("", !0) : (P(), u("div", vj, [d("span", null, z(t.label), 1), e.descriptionKey ? (P(), u("span", yj, z(t.description), 1)) : l("", !0)]))]),
							_: 2
						}, 1032, ["value"]))), 128))
					]),
					_: 1
				})]),
				_: 2
			}, [e.showSearchInput ? {
				name: "top",
				fn: U(() => [d("div", _j, [m(B(CO), {
					modelValue: i.value,
					"onUpdate:modelValue": a[0] ||= (e) => i.value = e,
					placeholder: t.$t("Search"),
					class: "h-9",
					onKeydown: [a[1] ||= Ee(Oe(() => {}, ["stop"]), ["enter"]), a[2] ||= Oe(() => {}, ["stop"])],
					onClick: a[3] ||= Oe(() => {}, ["stop"])
				}, null, 8, ["modelValue", "placeholder"])])]),
				key: "0"
			} : void 0, e.multiple ? {
				name: "bottom",
				fn: U(() => [d("div", bj, [m(fj, {
					variant: "outline",
					size: "sm",
					disabled: h.value.length === n.value?.length,
					onClick: C
				}, {
					default: U(() => [p(z(t.$t("All")), 1)]),
					_: 1
				}, 8, ["disabled"]), e.clearable ? (P(), c(fj, {
					key: 0,
					variant: "outline",
					size: "sm",
					disabled: n.value?.length === 0,
					onClick: w
				}, {
					default: U(() => [p(z(t.$t("Clear")), 1)]),
					_: 1
				}, 8, ["disabled"])) : l("", !0)])]),
				key: "1"
			} : void 0]), 1024)]),
			_: 1
		}, 8, [
			"id",
			"modelValue",
			"disabled",
			"multiple"
		])])]));
	}
}), Sj = { class: "flex flex-col sm:flex-row items-center justify-between px-2 gap-4" }, Cj = { class: "flex-1 text-sm text-muted-foreground order-2 sm:order-1" }, wj = { class: "flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-2 order-1 sm:order-2" }, Tj = { class: "flex space-x-2" }, Ej = { class: "flex items-center space-x-2" }, Dj = { class: "sr-only" }, Oj = { class: "sr-only" }, kj = { class: "sr-only" }, Aj = { class: "sr-only" }, jj = { class: "sr-only" }, Mj = { class: "sr-only" }, Nj = /* @__PURE__ */ g({
	__name: "ZDataTablePagination",
	props: {
		page: {
			type: Number,
			required: !0
		},
		pageModifiers: {},
		total: {
			type: Number,
			required: !0
		},
		totalModifiers: {},
		totalPages: {
			type: Number,
			required: !0
		},
		totalPagesModifiers: {},
		limit: {
			type: Number,
			required: !0
		},
		limitModifiers: {},
		limitOptions: {
			type: Array,
			required: !1,
			default: () => [
				10,
				20,
				30,
				40,
				50,
				100
			]
		},
		limitOptionsModifiers: {}
	},
	emits: [
		"update:page",
		"update:total",
		"update:totalPages",
		"update:limit",
		"update:limitOptions"
	],
	setup(e) {
		let t = V(e, "page"), n = V(e, "total"), i = V(e, "totalPages"), a = V(e, "limit"), o = V(e, "limitOptions"), f = s(() => {
			let e = t.value, n = i.value, r = [];
			if (n <= 3) {
				for (let e = 1; e <= n; e++) r.push(e);
				return r;
			}
			let a = Math.max(1, e - 1), o = Math.min(n, a + 2);
			o - a < 2 && (a = Math.max(1, o - 2));
			for (let e = a; e <= o; e++) r.push(e);
			return r;
		});
		function h(e, t) {
			let n = [];
			for (let r = e; r <= t; r++) n.push(r);
			return n;
		}
		return (e, s) => (P(), u("div", Sj, [d("div", Cj, z(e.$t("Showing from :0 to :1 of :2 rows", [
			(t.value - 1) * a.value,
			Math.min(t.value * a.value, n.value),
			n.value
		])), 1), d("div", wj, [
			m(xj, {
				modelValue: a.value,
				"onUpdate:modelValue": s[0] ||= (e) => a.value = e,
				options: o.value,
				"label-class": "min-w-auto text-xs",
				class: "!h-8"
			}, null, 8, ["modelValue", "options"]),
			d("div", Tj, [(P(!0), u(r, null, L(f.value, (e) => (P(), c(B(cD), {
				key: e,
				variant: t.value === e ? "default" : "outline",
				class: "w-8 h-8 p-0 sm:hidden",
				onClick: (n) => t.value = e
			}, {
				default: U(() => [p(z(e), 1)]),
				_: 2
			}, 1032, ["variant", "onClick"]))), 128))]),
			d("div", Ej, [
				m(B(cD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === 1,
					onClick: s[1] ||= (e) => t.value = 1
				}, {
					default: U(() => [d("span", Dj, z(e.$t("Go to first page")), 1), m(UA, {
						name: "ChevronsLeft",
						class: "w-4 h-4"
					})]),
					_: 1
				}, 8, ["disabled"]),
				m(B(cD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === 1,
					onClick: s[2] ||= (e) => --t.value
				}, {
					default: U(() => [d("span", Oj, z(e.$t("Go to previous page")), 1), m(UA, {
						name: "ChevronLeft",
						class: "w-3 h-3 sm:w-4 sm:h-4"
					})]),
					_: 1
				}, 8, ["disabled"]),
				!f.value.includes(1) && i.value > 0 ? (P(), c(lO, { key: 0 }, {
					default: U(() => [m(B(fO), { "as-child": "" }, {
						default: U(() => [m(B(cD), {
							variant: "outline",
							class: "w-8 h-8 p-0"
						}, {
							default: U(() => [d("span", kj, z(e.$t("More pages")), 1), m(UA, {
								name: "MoreHorizontal",
								class: "w-3 h-3 sm:w-4 sm:h-4"
							})]),
							_: 1
						})]),
						_: 1
					}), m(B(uO), { class: "max-h-60 overflow-y-auto" }, {
						default: U(() => [(P(!0), u(r, null, L(h(1, Math.min(...f.value) - 1), (e) => (P(), c(B(dO), {
							key: e,
							class: "cursor-pointer",
							onClick: (n) => t.value = e
						}, {
							default: U(() => [p(z(e), 1)]),
							_: 2
						}, 1032, ["onClick"]))), 128))]),
						_: 1
					})]),
					_: 1
				})) : l("", !0),
				(P(!0), u(r, null, L(f.value, (e) => (P(), c(B(cD), {
					key: e,
					variant: t.value === e ? "default" : "outline",
					class: "w-8 h-8 p-0 hidden sm:flex",
					onClick: (n) => t.value = e
				}, {
					default: U(() => [p(z(e), 1)]),
					_: 2
				}, 1032, ["variant", "onClick"]))), 128)),
				!f.value.includes(i.value) && i.value > 0 ? (P(), c(lO, { key: 1 }, {
					default: U(() => [m(B(fO), { "as-child": "" }, {
						default: U(() => [m(B(cD), {
							variant: "outline",
							class: "w-8 h-8 p-0"
						}, {
							default: U(() => [d("span", Aj, z(e.$t("More pages")), 1), m(UA, {
								name: "MoreHorizontal",
								class: "w-3 h-3 sm:w-4 sm:h-4"
							})]),
							_: 1
						})]),
						_: 1
					}), m(B(uO), { class: "max-h-60 overflow-y-auto" }, {
						default: U(() => [(P(!0), u(r, null, L(h(Math.max(...f.value) + 1, i.value), (e) => (P(), c(B(dO), {
							key: e,
							class: "cursor-pointer",
							onClick: (n) => t.value = e
						}, {
							default: U(() => [p(z(e), 1)]),
							_: 2
						}, 1032, ["onClick"]))), 128))]),
						_: 1
					})]),
					_: 1
				})) : l("", !0),
				m(B(cD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === i.value || i.value === 0,
					onClick: s[3] ||= (e) => t.value += 1
				}, {
					default: U(() => [d("span", jj, z(e.$t("Go to next page")), 1), m(UA, {
						name: "ChevronRight",
						class: "w-3 h-3 sm:w-4 sm:h-4"
					})]),
					_: 1
				}, 8, ["disabled"]),
				m(B(cD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === i.value || i.value === 0,
					onClick: s[4] ||= (e) => t.value = i.value
				}, {
					default: U(() => [d("span", Mj, z(e.$t("Go to last page")), 1), m(UA, {
						name: "ChevronsRight",
						class: "w-4 h-4"
					})]),
					_: 1
				}, 8, ["disabled"])
			])
		])]));
	}
}), Pj = {
	key: 0,
	class: "h-1 bg-primary w-full animate-pulse rounded"
}, Fj = { class: "text-sm text-muted-foreground" }, Ij = { class: "flex items-start gap-2" }, Lj = { class: "w-full" }, Rj = { class: "text-xs font-medium text-muted-foreground uppercase tracking-wide min-w-[40%]" }, zj = { class: "text-sm font-medium block" }, Bj = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "DataTable",
	props: /*@__PURE__*/ D({
		selection: {
			type: String,
			default: null
		},
		class: {
			type: String,
			default: ""
		},
		rowClass: {
			type: [String, Function],
			default: ""
		},
		rowStyle: {
			type: [Object, Function],
			default: () => ({})
		},
		rowKey: {
			type: [String, Function],
			default: null
		},
		filter: {
			type: Function,
			default: () => !0
		},
		noMobile: {
			type: Boolean,
			default: !1
		},
		hidePagination: {
			type: Boolean,
			default: !1
		},
		fetch: {
			type: String,
			default: null
		},
		serialize: {
			type: Function,
			default: (e) => e
		},
		refine: {
			type: Function,
			default: null
		}
	}, {
		columns: {
			type: Array,
			default: () => []
		},
		columnsModifiers: {},
		selected: {
			type: Array,
			default: () => []
		},
		selectedModifiers: {},
		fetchQuery: {
			type: Object,
			default: () => ({})
		},
		fetchQueryModifiers: {},
		page: {
			type: Number,
			default: 1
		},
		pageModifiers: {},
		totalPages: {
			type: Number,
			default: 1
		},
		totalPagesModifiers: {},
		total: {
			type: Number,
			default: 0
		},
		totalModifiers: {},
		limit: {
			type: Number,
			default: 10
		},
		limitModifiers: {},
		rows: {
			type: Array,
			default: () => []
		},
		rowsModifiers: {},
		loading: {
			type: Boolean,
			default: !1
		},
		loadingModifiers: {},
		breakpoint: {
			type: String,
			default: "sm"
		},
		breakpointModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["click:row", "dblclick:row"], [
		"update:columns",
		"update:selected",
		"update:fetchQuery",
		"update:page",
		"update:totalPages",
		"update:total",
		"update:limit",
		"update:rows",
		"update:loading",
		"update:breakpoint"
	]),
	setup(e, { expose: t, emit: n }) {
		let i = e, a = n, o = V(e, "columns"), f = V(e, "selected"), h = V(e, "fetchQuery"), g = I([]), _ = I(1), v = I(1), y = I(0), b = I(10), x = async () => {}, S = async () => {}, C = V(e, "page"), T = V(e, "totalPages"), E = V(e, "total"), ee = V(e, "limit"), D = V(e, "rows"), k = V(e, "loading"), j = V(e, "breakpoint"), ne = wa().smaller(j), M = s(() => !i.noMobile && ne.value);
		if (i.fetch) {
			let e = Xy(i.fetch, {
				serialize: i.serialize,
				refine: i.refine,
				limit: ee.value,
				query: h.value
			});
			g = e.items, _ = e.page, v = e.totalPages, y = e.total, b = e.limit, x = e.load, S = e.reset, ia(k, e.loading), ia(h, e.query);
		}
		i.fetch || (g = D, _ = C, v = T, y = E, b = ee);
		function N(e) {
			return typeof i.rowKey == "function" ? i.rowKey(e) : typeof i.rowKey == "string" ? _s(e, i.rowKey, "") : null;
		}
		function re(e, t) {
			return typeof t.field == "function" ? t.field(e) : t.field ? _s(e, t.field, "") : "";
		}
		function ie(e) {
			return typeof i.rowClass == "function" ? i.rowClass(e) : typeof i.rowClass == "string" ? i.rowClass : "";
		}
		function ae(e) {
			return typeof i.rowStyle == "function" ? i.rowStyle(e) : typeof i.rowStyle == "object" ? i.rowStyle : {};
		}
		function F(e) {
			let t = N(e);
			return t ? f.value.some((e) => N(e) === t) : i.selection === "single" ? f.value[0] === e : i.selection === "multiple" && f.value.includes(e);
		}
		function oe(e) {
			i.selection === "single" ? f.value = [e] : i.selection === "multiple" && !F(e) && f.value.push(e);
		}
		function se(e) {
			let t = N(e);
			t ? f.value = f.value.filter((e) => N(e) !== t) : (i.selection === "single" && (f.value = []), i.selection === "multiple" && F(e) && (f.value = f.value.filter((t) => t !== e)));
		}
		function ce(e) {
			if (F(e)) return se(e);
			oe(e);
		}
		function le() {
			if (i.rowKey) {
				let e = g.value.filter((e) => !f.value.some((t) => N(e) === N(t)));
				f.value = [...f.value, ...e];
				return;
			}
			let e = g.value.filter((e) => !f.value.includes(e));
			f.value = [...f.value, ...e];
		}
		function ue() {
			i.rowKey ? f.value = f.value.filter((e) => !g.value.some((t) => N(t) === N(e))) : f.value = f.value.filter((e) => !g.value.includes(e));
		}
		function de() {
			if (g.value.every(F)) return ue();
			le();
		}
		function fe(e) {
			a("click:row", e);
		}
		return t({
			load: x,
			reset: S
		}), (t, n) => (P(), u(r, null, [
			M.value ? l("", !0) : (P(), c(B(GO), O({
				key: 0,
				"wrapper-class": B($)("border rounded-lg", i.class, k.value ? "opacity-50 pointer-events-none" : "")
			}, t.$attrs), {
				default: U(() => [m(B(XO), null, {
					default: U(() => [m(B(JO), null, {
						default: U(() => [i.selection === "multiple" ? (P(), c(B(YO), {
							key: 0,
							class: "w-10 text-center p-0",
							style: { height: "var(--datatable-th-height, 3rem)" }
						}, {
							default: U(() => [m(VD, {
								class: "translate-y-0.5",
								"model-value": f.value.length === B(g).length && B(g).length > 0,
								indeterminate: f.value.length > 0 && f.value.length < B(g).length,
								onClick: Oe(de, ["stop"])
							}, null, 8, ["model-value", "indeterminate"])]),
							_: 1
						})) : l("", !0), (P(!0), u(r, null, L(o.value, (e) => (P(), c(B(YO), {
							key: e.id,
							style: { height: "var(--datatable-th-height, 3rem)" }
						}, {
							default: U(() => [R(t.$slots, `header-${e.id}`, { column: e }, () => [p(z(e.label), 1)])]),
							_: 2
						}, 1024))), 128))]),
						_: 3
					}), k.value ? (P(), c(B(JO), { key: 0 }, {
						default: U(() => [m(B(qO), {
							colspan: o.value.length + +!!i.selection,
							class: "p-0"
						}, {
							default: U(() => [...n[4] ||= [d("div", { class: "h-1 bg-primary w-full animate-pulse" }, null, -1)]]),
							_: 1
						}, 8, ["colspan"])]),
						_: 1
					})) : l("", !0)]),
					_: 3
				}), m(B(KO), null, {
					default: U(() => [B(g).length === 0 ? (P(), c(B(JO), { key: 0 }, {
						default: U(() => [m(B(qO), {
							colspan: o.value.length + +!!i.selection,
							class: "text-center",
							style: { height: "var(--datatable-td-height, 3rem)" }
						}, {
							default: U(() => [p(z(k.value ? t.$t("Loading...") : t.$t("No data available")), 1)]),
							_: 1
						}, 8, ["colspan"])]),
						_: 1
					})) : l("", !0), (P(!0), u(r, null, L(B(g).filter(e.filter), (e) => (P(), c(B(JO), {
						key: e.id,
						"data-state": F(e) ? "selected" : void 0,
						class: A(B($)("hover:bg-muted/20 ", ie(e))),
						style: te(ae(e)),
						onClick: (t) => fe(e),
						onDblclick: (t) => a("dblclick:row", e.original)
					}, {
						default: U(() => [i.selection ? (P(), c(B(qO), {
							key: 0,
							class: "w-10 text-center p-0"
						}, {
							default: U(() => [m(VD, {
								class: "translate-y-0.5",
								"model-value": F(e),
								onClick: Oe((t) => ce(e), ["stop"])
							}, null, 8, ["model-value", "onClick"])]),
							_: 2
						}, 1024)) : l("", !0), (P(!0), u(r, null, L(o.value, (n) => (P(), c(B(qO), {
							key: n.id,
							style: { height: "var(--datatable-td-height, 3rem)" },
							class: "whitespace-normal"
						}, {
							default: U(() => [R(t.$slots, `row-${n.id}`, {
								column: n,
								row: e
							}, () => [p(z(re(e, n)), 1)])]),
							_: 2
						}, 1024))), 128))]),
						_: 2
					}, 1032, [
						"data-state",
						"class",
						"style",
						"onClick",
						"onDblclick"
					]))), 128))]),
					_: 3
				})]),
				_: 3
			}, 16, ["wrapper-class"])),
			M.value ? (P(), u("div", O({
				key: 1,
				class: B($)("space-y-4", i.class, k.value ? "opacity-50 pointer-events-none" : "")
			}, t.$attrs), [
				k.value ? (P(), u("div", Pj)) : l("", !0),
				i.selection === "multiple" && B(g).length > 0 ? (P(), c(B(FD), {
					key: 1,
					class: "py-2"
				}, {
					default: U(() => [m(B(ID), { class: "flex items-center gap-2" }, {
						default: U(() => [m(VD, {
							"model-value": f.value.length === B(g).length && B(g).length > 0,
							indeterminate: f.value.length > 0 && f.value.length < B(g).length,
							onClick: Oe(de, ["stop"])
						}, null, 8, ["model-value", "indeterminate"]), d("span", Fj, z(t.$t("Select all")), 1)]),
						_: 1
					})]),
					_: 1
				})) : l("", !0),
				!k.value && B(g).length === 0 ? (P(), c(B(FD), { key: 2 }, {
					default: U(() => [m(B(ID), { class: "text-center py-8" }, {
						default: U(() => [p(z(t.$t("No data available")), 1)]),
						_: 1
					})]),
					_: 1
				})) : l("", !0),
				(P(!0), u(r, null, L(B(g), (e) => (P(), c(B(FD), {
					key: e.id,
					"data-state": F(e) ? "selected" : void 0,
					class: A(B($)("cursor-pointer transition-colors hover:bg-muted/20", F(e) ? "border-primary bg-primary/5" : "", ie(e))),
					onClick: (t) => fe(e),
					onDblclick: (t) => a("dblclick:row", e.original)
				}, {
					default: U(() => [m(B(ID), { class: "p-0" }, {
						default: U(() => [d("div", Ij, [i.selection ? (P(), c(VD, {
							key: 0,
							class: "mt-1",
							"model-value": F(e),
							onClick: Oe((t) => ce(e), ["stop"])
						}, null, 8, ["model-value", "onClick"])) : l("", !0), d("div", Lj, [(P(!0), u(r, null, L(o.value, (n) => (P(), u("div", {
							key: n.id,
							class: A(B($)("space-x-4 flex justify-between items-center  overflow-x-auto border-b px-4 py-3 last:border-b-0"))
						}, [d("div", Rj, [R(t.$slots, `header-${n.id}`, { column: n }, () => [p(z(n.label), 1)])]), R(t.$slots, `row-${n.id}`, {
							column: n,
							row: e
						}, () => [d("div", zj, z(re(e, n)), 1)])], 2))), 128))])])]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1032, [
					"data-state",
					"class",
					"onClick",
					"onDblclick"
				]))), 128))
			], 16)) : l("", !0),
			e.hidePagination ? l("", !0) : (P(), c(Nj, {
				key: 2,
				page: B(_),
				"onUpdate:page": n[0] ||= (e) => w(_) ? _.value = e : _ = e,
				limit: B(b),
				"onUpdate:limit": n[1] ||= (e) => w(b) ? b.value = e : b = e,
				total: B(y),
				"onUpdate:total": n[2] ||= (e) => w(y) ? y.value = e : y = e,
				"total-pages": B(v),
				"onUpdate:totalPages": n[3] ||= (e) => w(v) ? v.value = e : v = e,
				class: "mt-4"
			}, null, 8, [
				"page",
				"limit",
				"total",
				"total-pages"
			]))
		], 64));
	}
}), Vj = {
	key: 0,
	class: "p-3 border-t"
}, Hj = { class: "flex items-center gap-2" }, Uj = { class: "flex-1" }, Wj = { class: "text-sm font-medium" }, Gj = { class: "flex-1" }, Kj = { class: "text-sm font-medium" }, qj = /* @__PURE__ */ g({
	__name: "DatePicker",
	props: /*@__PURE__*/ D({
		placeholder: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: void 0
		},
		class: {
			type: String,
			default: void 0
		},
		mode: {
			type: String,
			default: "date"
		},
		clearable: {
			type: Boolean,
			required: !1
		}
	}, {
		modelValue: {
			type: [Date, String],
			default: null
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = V(e, "modelValue"), r = I(!1), i = I("00"), a = I("00"), o = s(() => n.value ? t.mode === "datetime" ? y0(n.value, "yyyy-MM-dd HH:mm") : y0(n.value, "yyyy-MM-dd") : t.placeholder || $t("Select date"));
		function f() {
			if (!n.value) return;
			let e = new Date(n.value);
			e.setHours(parseInt(i.value) || 0), e.setMinutes(parseInt(a.value) || 0), e.setSeconds(0), e.setMilliseconds(0), n.value = e;
		}
		function h(e) {
			e.stopPropagation(), n.value = null, i.value = "00", a.value = "00";
		}
		let g = s({
			get() {
				return n.value ? A4(new Date(n.value), d4()) : void 0;
			},
			set(e) {
				if (!e) {
					n.value = null, r.value = !1;
					return;
				}
				let o = new Date(e.year, e.month - 1, e.day);
				t.mode === "datetime" && (o.setHours(parseInt(i.value) || 0), o.setMinutes(parseInt(a.value) || 0), o.setSeconds(0), o.setMilliseconds(0), i.value = o.getHours().toString().padStart(2, "0"), a.value = o.getMinutes().toString().padStart(2, "0")), n.value = o, t.mode === "date" && (r.value = !1);
			}
		});
		return (s, _) => (P(), c(B(wO), {
			open: r.value,
			"onUpdate:open": _[4] ||= (e) => r.value = e
		}, {
			default: U(() => [m(B(EO), { "as-child": "" }, {
				default: U(() => [m(B(cD), {
					variant: "outline",
					class: A(B($)("w-full justify-start text-left font-normal !h-10", !n.value && "text-muted-foreground", t.class)),
					disabled: e.disabled
				}, {
					default: U(() => [
						m(UA, {
							name: "calendar",
							class: "mr-2 h-4 w-4"
						}),
						p(" " + z(o.value) + " ", 1),
						e.clearable && n.value ? (P(), c(UA, {
							key: 0,
							name: "x",
							class: "ml-auto h-4 w-4 opacity-50 hover:opacity-100",
							onClick: h
						})) : l("", !0)
					]),
					_: 1
				}, 8, ["class", "disabled"])]),
				_: 1
			}), m(B(TO), { class: "min-w-[320px] w-auto p-0" }, {
				default: U(() => [m(B(CD), {
					modelValue: g.value,
					"onUpdate:modelValue": _[0] ||= (e) => g.value = e
				}, null, 8, ["modelValue"]), e.mode === "datetime" ? (P(), u("div", Vj, [d("div", Hj, [d("div", Uj, [d("label", Wj, z(s.$t("Hours")), 1), m(B(CO), {
					modelValue: i.value,
					"onUpdate:modelValue": _[1] ||= (e) => i.value = e,
					type: "number",
					min: "0",
					max: "23",
					class: "mt-1",
					onInput: f
				}, null, 8, ["modelValue"])]), d("div", Gj, [d("label", Kj, z(s.$t("Minutes")), 1), m(B(CO), {
					modelValue: a.value,
					"onUpdate:modelValue": _[2] ||= (e) => a.value = e,
					type: "number",
					min: "0",
					max: "59",
					class: "mt-1",
					onInput: f
				}, null, 8, ["modelValue"])])]), m(B(cD), {
					variant: "default",
					size: "sm",
					class: "w-full mt-3",
					onClick: _[3] ||= (e) => r.value = !1
				}, {
					default: U(() => [p(z(s.$t("Done")), 1)]),
					_: 1
				})])) : l("", !0)]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"]));
	}
}), Jj = /* @__PURE__ */ g({
	__name: "FormTextarea",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		rows: {
			type: Number,
			default: 3
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(SO), { name: e.name }, {
			default: U(({ componentField: n }) => [m(B(vO), null, {
				default: U(() => [
					m(B(bO), null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(B(hO), null, {
						default: U(() => [m(tk, O({
							class: "min-h-20",
							rows: e.rows
						}, {
							...t.$attrs,
							...n
						}), null, 16, ["rows"])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), Yj = /* @__PURE__ */ g({
	__name: "FormSelect",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		}
	}, {
		options: {
			type: Array,
			default: () => []
		},
		optionsModifiers: {}
	}),
	emits: ["update:options"],
	setup(e) {
		let t = V(e, "options");
		return (n, r) => (P(), c(B(SO), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: U(({ componentField: i }) => [m(vO, null, {
				default: U(() => [
					m(bO, null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(xj, O({
						options: t.value,
						"onUpdate:options": r[0] ||= (e) => t.value = e,
						"model-value": i.modelValue
					}, n.$attrs, {
						onBlur: i.onBlur,
						"onUpdate:modelValue": i["onUpdate:modelValue"]
					}), null, 16, [
						"options",
						"model-value",
						"onBlur",
						"onUpdate:modelValue"
					]),
					e.hint ? (P(), c(_O, { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(xO)
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, [
			"name",
			"disabled",
			"readonly"
		]));
	}
}), Xj = /* @__PURE__ */ g({
	__name: "ComboboxTrigger",
	props: {
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = hb(G(t, "class"));
		return (e, r) => (P(), c(B(p9), O({ "data-slot": "combobox-trigger" }, B(n), {
			class: B($)("", t.class),
			tabindex: "0"
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Zj = {
	key: 0,
	class: "flex items-center gap-2 text-left"
}, Qj = {
	key: 0,
	class: "flex-shrink-0"
}, $j = { class: "flex flex-col items-start flex-1" }, eM = {
	key: 0,
	class: "text-sm text-muted-foreground white-space-normal break-words truncate max-w-sm"
}, tM = { key: 1 }, nM = { class: "ml-2 flex items-center space-x-2" }, rM = { class: "relative w-full items-center" }, iM = {
	key: 0,
	class: "flex-shrink-0 mr-2"
}, aM = { class: "flex flex-col items-start flex-1" }, oM = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, sM = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "FormAutocomplete",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			default: null
		},
		labelKey: {
			type: [String, Function],
			default: "label"
		},
		descriptionKey: {
			type: [String, Function],
			default: null
		},
		avatarKey: {
			type: [String, Function],
			default: null
		},
		valueKey: {
			type: [String, Function],
			default: "value"
		},
		hint: {
			type: String,
			default: null
		},
		placeholder: {
			type: String,
			default: null
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		class: {
			type: String,
			default: null
		},
		initialOption: {
			type: Object,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		fetch: {
			type: String,
			default: null
		},
		fetchQuery: {
			type: Object,
			default: () => ({})
		},
		fetchOption: {
			type: [String, Function],
			default: null
		},
		serialize: {
			type: Function,
			default: (e) => e
		},
		listAttrs: {
			type: Object,
			default: () => ({ portable: !1 })
		}
	}, {
		options: {
			type: Array,
			default: () => []
		},
		optionsModifiers: {},
		loading: {
			type: Boolean,
			default: !1
		},
		loadingModifiers: {},
		search: {
			type: String,
			default: ""
		},
		searchModifiers: {}
	}),
	emits: [
		"update:options",
		"update:loading",
		"update:search"
	],
	setup(e) {
		let t = e, { setValue: n, value: i } = vt(t.name), a = V(e, "options"), o = V(e, "loading"), f = V(e, "search"), h = s(() => a.value.map((e) => t.serialize(e)).map((e) => ({
			label: v(e),
			description: y(e),
			avatar: b(e),
			value: _(e),
			initials: x(e)
		}))), g = s(() => {
			if (!i.value) return null;
			let e = a.value.map((e) => t.serialize(e)).find((e) => _(e) === i.value);
			if (!e) return null;
			let n = t.serialize(e);
			return {
				label: v(n),
				description: y(n),
				avatar: b(n),
				value: _(n),
				initials: x(n)
			};
		});
		function _(e) {
			return t.valueKey ? typeof t.valueKey == "function" ? t.valueKey(e) : _s(e, t.valueKey, e) : e;
		}
		function v(e) {
			return t.labelKey ? typeof t.labelKey == "function" ? t.labelKey(e) : _s(e, t.labelKey, e) : null;
		}
		function y(e) {
			return t.descriptionKey ? typeof t.descriptionKey == "function" ? t.descriptionKey(e) : _s(e, t.descriptionKey, null) : null;
		}
		function b(e) {
			return t.avatarKey ? typeof t.avatarKey == "function" ? t.avatarKey(e) : _s(e, t.avatarKey, null) : null;
		}
		function x(e) {
			let t = v(e);
			return t ? String(t).charAt(0).toUpperCase() : "A";
		}
		function S(e) {
			if (!e) {
				n(null);
				return;
			}
			let r = a.value.map((e) => t.serialize(e)).find((t) => _(t) === e.value);
			n(r ? _(r) : null);
		}
		async function C() {
			if (!t.fetchOption || !i.value) return;
			o.value = !0;
			let [e, r] = await wu(() => typeof t.fetchOption == "string" ? Ou.get(t.fetchOption.replace(":value", i.value), { method: "GET" }) : t.fetchOption(i.value));
			if (e) {
				console.error("Failed to load selected option:", e), o.value = !1;
				return;
			}
			let a = t.serialize(r);
			n(_(a)), o.value = !1;
		}
		async function w() {
			o.value = !0, await C();
			let e = {
				...t.fetchQuery,
				search: f.value
			}, [n, r] = await Ou.try(t.fetch, {
				method: "GET",
				query: e
			});
			if (n) {
				console.error("Failed to load options:", n), a.value = [], o.value = !1;
				return;
			}
			let i = r?.items || r;
			a.value = i.map((e) => t.serialize(e)), setTimeout(() => {
				o.value = !1;
			}, 500);
		}
		if (t.fetch && sa(f, w, {
			immediate: !0,
			debounce: 1e3
		}), t.initialOption && n(_(t.serialize(t.initialOption))), !t.fetch && !t.initialOption && i.value) {
			let e = h.value.find((e) => e.value === i.value);
			e && S(e);
		}
		return (n, i) => (P(), c(B(SO), { name: t.name }, {
			default: U(() => [m(B(vO), { class: "flex flex-col" }, {
				default: U(() => [
					e.label ? (P(), c(B(bO), { key: 0 }, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					})) : l("", !0),
					m(B(HD), {
						"ignore-filter": !!e.fetch,
						disabled: e.disabled,
						by: e.valueKey
					}, {
						default: U(() => [m(B(UD), { "as-child": "" }, {
							default: U(() => [m(Xj, { "as-child": "" }, {
								default: U(() => [m(B(cD), {
									variant: "outline",
									class: "justify-between w-full h-auto min-h-10 bg-trasnparent",
									disabled: e.disabled
								}, {
									default: U(() => [g.value ? (P(), u("div", Zj, [e.avatarKey ? (P(), u("div", Qj, [R(n.$slots, "avatar", { option: g.value }, () => [m(B(vD), { class: "size-6" }, {
										default: U(() => [g.value.avatar ? (P(), c(bD, {
											key: 0,
											src: g.value.avatar,
											alt: g.value.label
										}, null, 8, ["src", "alt"])) : l("", !0), m(yD, null, {
											default: U(() => [p(z(g.value.initials), 1)]),
											_: 1
										})]),
										_: 1
									})])])) : l("", !0), d("div", $j, [R(n.$slots, "label", { option: g.value }, () => [p(z(g.value.label), 1)]), e.descriptionKey ? (P(), u("div", eM, [R(n.$slots, "description", { option: g.value }, () => [p(z(g.value.description || "-"), 1)])])) : l("", !0)])])) : (P(), u("div", tM, z(e.placeholder), 1)), d("div", nM, [o.value ? (P(), c(UA, {
										key: 0,
										name: "Loader2",
										class: "animate-spin"
									})) : l("", !0), m(B(eD), { class: "size-4 shrink-0 opacity-50" })])]),
									_: 3
								}, 8, ["disabled"])]),
								_: 3
							})]),
							_: 3
						}), m(B(XD), O({
							align: "start",
							class: "w-md"
						}, e.listAttrs), {
							default: U(() => [
								d("div", rM, [m(B(qD), {
									modelValue: f.value,
									"onUpdate:modelValue": i[0] ||= (e) => f.value = e,
									disabled: e.disabled
								}, null, 8, ["modelValue", "disabled"])]),
								m(B(WD), { class: "px-6" }, {
									default: U(() => [p(z(n.$t("No results")), 1)]),
									_: 1
								}),
								m(B(GD), { class: "max-h-60 overflow-y-auto" }, {
									default: U(() => [e.clearable ? (P(), u(r, { key: 0 }, [m(B(JD), {
										value: null,
										onClick: i[1] ||= (e) => S(null)
									}, {
										default: U(() => [p(z(n.$t("Clear")), 1)]),
										_: 1
									}), m(LO)], 64)) : l("", !0), (P(!0), u(r, null, L(h.value, (t) => (P(), c(B(JD), {
										key: t.value,
										value: t.value,
										onClick: (e) => S(t)
									}, {
										default: U(() => [
											e.avatarKey ? (P(), u("div", iM, [R(n.$slots, "avatar", { option: t }, () => [m(B(vD), { class: "size-6" }, {
												default: U(() => [t.avatar ? (P(), c(bD, {
													key: 0,
													src: t.avatar,
													alt: t.label
												}, null, 8, ["src", "alt"])) : l("", !0), m(yD, null, {
													default: U(() => [p(z(t.initials), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024)])])) : l("", !0),
											d("div", aM, [R(n.$slots, "label", { option: t }, () => [p(z(t.label), 1)]), e.descriptionKey ? (P(), u("div", oM, [R(n.$slots, "description", { option: t }, () => [p(z(t.description || "-"), 1)])])) : l("", !0)]),
											m(B(YD), null, {
												default: U(() => [m(B(JE), { class: A(B($)("ml-auto h-4 w-4")) }, null, 8, ["class"])]),
												_: 1
											})
										]),
										_: 2
									}, 1032, ["value", "onClick"]))), 128))]),
									_: 3
								})
							]),
							_: 3
						}, 16)]),
						_: 3
					}, 8, [
						"ignore-filter",
						"disabled",
						"by"
					]),
					e.hint ? (P(), c(B(_O), { key: 1 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 3
			})]),
			_: 3
		}, 8, ["name"]));
	}
}), cM = { class: "space-y-2" }, lM = /* @__PURE__ */ g({
	__name: "FormSwitch",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(SO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ value: t, handleChange: n }) => [m(B(vO), { class: "rounded-lg border p-4 flex items-center justify-between gap-x-4" }, {
				default: U(() => [d("div", cM, [
					m(B(bO), null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]), m(B(hO), null, {
					default: U(() => [m(WO, {
						disabled: e.disabled,
						"model-value": t,
						"onUpdate:modelValue": n
					}, null, 8, [
						"disabled",
						"model-value",
						"onUpdate:modelValue"
					])]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), uM = ["src", "alt"], dM = ["src", "alt"], fM = /* @__PURE__ */ g({
	__name: "Image",
	props: {
		src: {
			type: String,
			required: !0
		},
		alt: {
			type: String,
			default: null
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(ZD), null, {
			default: U(() => [m(B(iO), { "as-child": "" }, {
				default: U(() => [d("img", O({
					src: e.src,
					alt: e.alt
				}, t.$attrs), null, 16, uM)]),
				_: 1
			}), m(B($D), {
				class: "max-w-auto! sm:max-w-auto! w-auto! p-0 h-auto bg-transparent border-0 shadow-none focus:outline-none",
				"hide-close": ""
			}, {
				default: U(() => [
					m(rO, { class: "hidden" }, {
						default: U(() => [p(z(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					m(eO, { class: "hidden" }, {
						default: U(() => [p(z(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					d("img", {
						src: e.src,
						alt: e.alt,
						class: "block h-[100dvw] max-h-[80dvh] rounded-lg object-contain"
					}, null, 8, dM)
				]),
				_: 1
			})]),
			_: 1
		}));
	}
}), pM = /* @__PURE__ */ g({
	__name: "FileUploader",
	props: /*@__PURE__*/ D({
		label: {
			type: String,
			default: ""
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		public: {
			type: Boolean,
			default: !1
		},
		purpose: {
			type: String,
			required: !0
		},
		folder: {
			type: String,
			default: null
		},
		maxSize: {
			type: Number,
			default: 0xa00000
		},
		mimetypes: {
			type: String,
			default: "*/*"
		},
		multiple: {
			type: Boolean,
			default: !1
		}
	}, {
		fileId: { type: Number },
		fileIdModifiers: {},
		fileUrl: { type: String },
		fileUrlModifiers: {},
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: [
		"update:fileId",
		"update:fileUrl",
		"update:loading"
	],
	setup(e, { expose: t }) {
		let n = e, r = V(e, "fileId"), i = V(e, "fileUrl"), a = V(e, "loading");
		async function o(e) {
			return await Ou.post("/api/file-upload-sessions", {
				method: "POST",
				data: {
					public: n.public,
					folder: n.folder,
					client_name: e.name,
					purpose: n.purpose,
					mime_types: n.mimetypes,
					max_size: n.maxSize
				}
			});
		}
		async function s(e, t) {
			return await Ou.put(t, { body: e });
		}
		async function c(e) {
			return await Ou.post(e);
		}
		async function l(e) {
			let t = await o(e);
			await s(e, t.upload_url);
			let n = await c(t.create_file_url);
			return r.value = n.id, i.value = n.url, n;
		}
		async function u() {
			return Eu.error("File upload was moved to storage and files plugins"), !1;
		}
		return t({
			handle: u,
			executeFromFile: l
		}), (t, n) => R(t.$slots, "default", {
			handle: u,
			loading: a.value
		}, () => [m(fj, {
			type: "button",
			variant: "outline",
			loading: a.value,
			disabled: e.disabled,
			onClick: u
		}, {
			default: U(() => [m(UA, {
				name: "Upload",
				class: "size-4 mr-2"
			}), p(" " + z(t.$t("Upload")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])]);
	}
}), mM = { class: "flex flex-col items-baseline space-y-4" }, hM = {
	key: 0,
	class: "relative inline-block border rounded-lg overflow-hidden"
}, gM = { class: "flex flex-wrap flex-col gap-2 sm:flex-row! sm:gap-2 w-full" }, _M = /* @__PURE__ */ g({
	__name: "FormImageUploader",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !1
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		purpose: {
			type: String,
			required: !0
		},
		folder: {
			type: String,
			default: null
		},
		public: {
			type: Boolean,
			default: !1
		},
		maxSize: {
			type: Number,
			default: 0xa00000
		}
	}, {
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {},
		fileUrl: { type: String },
		fileUrlModifiers: {}
	}),
	emits: ["update:loading", "update:fileUrl"],
	setup(e) {
		let t = V(e, "loading"), n = V(e, "fileUrl"), r = I(null);
		function i() {
			n.value = null;
		}
		async function a() {
			if (!r.value) return;
			let e = await navigator.clipboard.read();
			for (let n of e) {
				let e = n.types.find((e) => e.startsWith("image/"));
				if (!e) continue;
				let i = await n.getType(e), a = new File([i], `clipboard-image-${Date.now()}.png`, { type: e });
				t.value = !0;
				let [o] = await wu(() => r.value.executeFromFile(a));
				if (o) {
					t.value = !1;
					return;
				}
				setTimeout(() => {
					t.value = !1;
				}, 500);
				break;
			}
		}
		return (o, s) => (P(), c(B(SO), { name: e.name }, {
			default: U(({ value: f, setValue: h }) => [m(B(vO), null, {
				default: U(() => [
					m(B(bO), { class: "mb-2" }, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(B(hO), null, {
						default: U(() => [d("div", mM, [R(o.$slots, "preview", {
							value: f,
							url: n.value,
							setValue: h
						}, () => [n.value ? (P(), u("div", hM, [m(fM, {
							src: n.value,
							alt: o.$t("Uploaded image"),
							class: "max-w-xs max-h-48 object-cover w-full"
						}, null, 8, ["src", "alt"])])) : l("", !0)]), m(pM, {
							ref_key: "fileUploaderRef",
							ref: r,
							"file-url": n.value,
							"onUpdate:fileUrl": s[0] ||= (e) => n.value = e,
							loading: t.value,
							"onUpdate:loading": s[1] ||= (e) => t.value = e,
							"file-id": f,
							purpose: e.purpose,
							folder: e.folder,
							"max-size": e.maxSize,
							disabled: e.disabled,
							public: e.public,
							mimetypes: "image/*",
							"onUpdate:fileId": h
						}, {
							default: U(({ handle: n, loading: r }) => [R(o.$slots, "default", {
								handle: n,
								loading: r,
								value: f,
								setValue: h
							}, () => [d("div", gM, [
								f ? (P(), c(fj, {
									key: 0,
									type: "button",
									variant: "outline",
									disabled: e.disabled,
									tooltip: o.$t("Remove image"),
									onClick: () => {
										i(), h(null);
									}
								}, {
									default: U(() => [m(UA, {
										name: "trash",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"disabled",
									"tooltip",
									"onClick"
								])) : l("", !0),
								m(fj, {
									type: "button",
									variant: "outline",
									loading: r,
									disabled: e.disabled,
									tooltip: o.$t("Upload image"),
									onClick: n
								}, {
									default: U(() => [m(UA, {
										name: "Upload",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"loading",
									"disabled",
									"tooltip",
									"onClick"
								]),
								m(fj, {
									type: "button",
									variant: "outline",
									loading: t.value,
									disabled: e.disabled,
									tooltip: o.$t("Paste from clipboard"),
									onClick: a
								}, {
									default: U(() => [m(UA, {
										name: "Clipboard",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"loading",
									"disabled",
									"tooltip"
								])
							])])]),
							_: 2
						}, 1032, [
							"file-url",
							"loading",
							"file-id",
							"purpose",
							"folder",
							"max-size",
							"disabled",
							"public",
							"onUpdate:fileId"
						])])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), vM = /* @__PURE__ */ g({
	__name: "FormColorPicker",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		readonly: {
			type: Boolean,
			default: !0
		},
		presets: {
			type: Array,
			default: () => uj
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(SO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ componentField: t }) => [m(dj, {
				"model-value": t.modelValue,
				placeholder: e.placeholder,
				readonly: e.readonly,
				presets: e.presets,
				"onUpdate:modelValue": t["onUpdate:modelValue"]
			}, {
				activator: U(({ color: t }) => [m(B(vO), null, {
					default: U(() => [
						m(B(bO), null, {
							default: U(() => [p(z(e.label), 1)]),
							_: 1
						}),
						m(B(hO), null, {
							default: U(() => [m(YA, {
								"model-value": t,
								placeholder: e.placeholder,
								readonly: e.readonly,
								class: "cursor-pointer",
								"input-class": "text-left rounded-l-none"
							}, {
								prepend: U(() => [d("div", {
									class: "size-10 border rounded-l shrink-0",
									style: te({ backgroundColor: t })
								}, null, 4)]),
								_: 2
							}, 1032, [
								"model-value",
								"placeholder",
								"readonly"
							])]),
							_: 2
						}, 1024),
						e.hint ? (P(), c(B(_O), { key: 0 }, {
							default: U(() => [p(z(e.hint), 1)]),
							_: 1
						})) : l("", !0),
						m(B(xO))
					]),
					_: 2
				}, 1024)]),
				_: 1
			}, 8, [
				"model-value",
				"placeholder",
				"readonly",
				"presets",
				"onUpdate:modelValue"
			])]),
			_: 1
		}, 8, ["name"]));
	}
}), yM = { class: "space-y-2" }, bM = { class: "flex gap-2" }, xM = { class: "space-y-1" }, SM = { class: "text-sm truncate" }, CM = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "StringListInput",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: String,
			default: null
		}
	}, {
		modelValue: {
			type: Array,
			default: () => []
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = V(e, "modelValue"), n = I("");
		function i() {
			let e = n.value.trim();
			e && (t.value = [...t.value, e], n.value = "");
		}
		function a(e) {
			t.value = t.value.filter((t, n) => n !== e);
		}
		return (o, s) => (P(), u("div", yM, [d("div", bM, [m(B(CO), {
			modelValue: n.value,
			"onUpdate:modelValue": s[0] ||= (e) => n.value = e,
			placeholder: e.placeholder,
			class: "flex-1 h-10",
			disabled: e.disabled,
			onKeydown: Ee(Oe(i, ["prevent"]), ["enter"])
		}, null, 8, [
			"modelValue",
			"placeholder",
			"disabled",
			"onKeydown"
		]), m(B(cD), {
			disabled: e.disabled,
			type: "button",
			class: "h-10",
			onClick: i
		}, {
			default: U(() => [m(UA, {
				name: "plus",
				class: "w-4 h-4"
			})]),
			_: 1
		}, 8, ["disabled"])]), d("div", xM, [(P(!0), u(r, null, L(t.value, (t, n) => (P(), u("div", {
			key: n,
			class: "flex items-center justify-between rounded border p-2 bg-muted"
		}, [d("div", SM, z(t), 1), m(B(cD), {
			variant: "ghost",
			size: "icon",
			disabled: e.disabled,
			onClick: (e) => a(n)
		}, {
			default: U(() => [m(B(rD), { class: "w-4 h-4" })]),
			_: 1
		}, 8, ["disabled", "onClick"])]))), 128))])]));
	}
}), wM = /* @__PURE__ */ g({
	__name: "FormStringListInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: String,
			default: null
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(SO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ value: t, setValue: n }) => [m(B(vO), null, {
				default: U(() => [
					m(B(bO), null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(B(hO), null, {
						default: U(() => [m(CM, {
							disabled: e.disabled,
							name: e.name,
							placeholder: e.placeholder,
							"model-value": t,
							"onUpdate:modelValue": n
						}, null, 8, [
							"disabled",
							"name",
							"placeholder",
							"model-value",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), TM = {
	key: 0,
	class: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block"
}, EM = {
	key: 1,
	class: "text-sm text-muted-foreground mt-2"
}, DM = /* @__PURE__ */ g({
	__name: "JsonInput",
	props: /*@__PURE__*/ D({
		mode: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			default: null
		},
		hint: {
			type: String,
			default: null
		},
		rows: {
			type: Number,
			default: null
		},
		textareaClass: {
			type: String,
			default: null
		}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["blur"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = V(e, "modelValue"), r = e, i = t, a = s({
			get() {
				return r.mode === "object" && typeof n.value == "object" ? JSON.stringify(n.value, null, 2) : n.value || "";
			},
			set(e) {
				if (r.mode === "object") try {
					let t = JSON.parse(e);
					n.value = t;
				} catch {
					n.value = e;
				}
				else n.value = e;
			}
		});
		function o() {
			r.mode === "object" && typeof n.value == "object" ? a.value = JSON.stringify(n.value, null, 2) : a.value = JSON.stringify(JSON.parse(a.value), null, 2);
		}
		function c() {
			o(), i("blur");
		}
		return M(o), (t, n) => (P(), u("div", null, [
			e.label ? (P(), u("label", TM, z(e.label), 1)) : l("", !0),
			m(tk, {
				modelValue: a.value,
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				class: A(["min-h-20 font-mono", e.textareaClass]),
				rows: e.rows || (e.mode === "object" ? 6 : 3),
				onBlur: c
			}, null, 8, [
				"modelValue",
				"rows",
				"class"
			]),
			e.hint ? (P(), u("p", EM, z(e.hint), 1)) : l("", !0)
		]));
	}
}), OM = /* @__PURE__ */ g({
	__name: "FormJsonInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: null
		},
		mode: {
			type: String,
			required: !0
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(SO), { name: e.name }, {
			default: U(({ value: n, setValue: r }) => [m(B(vO), null, {
				default: U(() => [
					m(B(bO), null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(B(hO), null, {
						default: U(() => [m(DM, O({
							mode: e.mode,
							"model-value": n
						}, t.$attrs, { "onUpdate:modelValue": r }), null, 16, [
							"mode",
							"model-value",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), kM = /* @__PURE__ */ g({
	__name: "FormDatePicker",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: null
		},
		readonly: {
			type: Boolean,
			default: null
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(SO), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: U(({ componentField: n }) => [m(B(vO), null, {
				default: U(() => [
					m(B(bO), null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(B(hO), null, {
						default: U(() => [m(qj, O(t.$attrs, {
							"model-value": n.modelValue,
							disabled: e.disabled,
							onBlur: n.onBlur,
							"onUpdate:modelValue": n["onUpdate:modelValue"]
						}), null, 16, [
							"model-value",
							"disabled",
							"onBlur",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, [
			"name",
			"disabled",
			"readonly"
		]));
	}
}), AM = { class: "flex gap-2" }, jM = /* @__PURE__ */ g({
	__name: "FormTextField",
	props: {
		name: {
			type: String,
			required: !0
		},
		type: {
			type: String,
			default: "text"
		},
		step: {
			type: [String, Number],
			default: null
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		autocomplete: {
			type: String,
			default: "off"
		},
		autofocus: {
			type: Boolean,
			default: !1
		},
		presets: {
			type: Array,
			default: () => []
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(SO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ componentField: n }) => [m(B(vO), null, {
				default: U(() => [
					m(B(bO), null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(B(hO), null, {
						default: U(() => [d("div", AM, [
							m(B(CO), O({
								type: e.type,
								placeholder: e.placeholder,
								disabled: e.disabled,
								autocomplete: e.autocomplete,
								readonly: e.readonly,
								autofocus: e.autofocus,
								step: e.step,
								class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
							}, n), null, 16, [
								"type",
								"placeholder",
								"disabled",
								"autocomplete",
								"readonly",
								"autofocus",
								"step"
							]),
							e.presets.length > 0 ? (P(), c(B(lO), { key: 0 }, {
								default: U(() => [m(B(fO), { "as-child": "" }, {
									default: U(() => [m(B(cD), {
										variant: "outline",
										size: "sm",
										type: "button",
										class: "h-10"
									}, {
										default: U(() => [m(UA, {
											name: "chevron-down",
											class: "w-4 h-4"
										})]),
										_: 1
									})]),
									_: 1
								}), m(B(uO), { align: "end" }, {
									default: U(() => [(P(!0), u(r, null, L(e.presets, (e) => (P(), c(B(dO), {
										key: e.value,
										onClick: (t) => n.onChange(e.value)
									}, {
										default: U(() => [p(z(e.label), 1)]),
										_: 2
									}, 1032, ["onClick"]))), 128))]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)) : l("", !0),
							R(t.$slots, "append")
						])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), MM = { class: "flex flex-col gap-3" }, NM = { class: "flex items-center gap-2" }, PM = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, FM = /* @__PURE__ */ g({
	__name: "FormFileUploader",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			default: ""
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		purpose: {
			type: String,
			required: !0
		},
		folder: {
			type: String,
			default: null
		},
		public: {
			type: Boolean,
			default: !1
		},
		maxSize: {
			type: Number,
			default: 0xa00000
		},
		mimetypes: {
			type: String,
			default: "*/*"
		}
	}, {
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: ["update:loading"],
	setup(e) {
		let t = V(e, "loading"), n = I(null);
		function r(e) {
			Array.isArray(e) ? n.value = e[0] || null : n.value = e;
		}
		function i(e) {
			n.value = null, e(null);
		}
		return (a, o) => (P(), c(B(SO), { name: e.name }, {
			default: U(({ value: s, setValue: f }) => [m(B(vO), null, {
				default: U(() => [
					m(B(bO), null, {
						default: U(() => [p(z(e.label), 1)]),
						_: 1
					}),
					m(B(hO), null, {
						default: U(() => [d("div", MM, [m(pM, {
							loading: t.value,
							"onUpdate:loading": o[0] ||= (e) => t.value = e,
							"file-id": s,
							purpose: e.purpose,
							folder: e.folder,
							"max-size": e.maxSize,
							disabled: e.disabled,
							public: e.public,
							mimetypes: e.mimetypes,
							"onUpdate:fileId": f,
							onUploaded: r
						}, {
							default: U(({ handle: t, loading: n }) => [d("div", NM, [m(fj, {
								type: "button",
								variant: "outline",
								loading: n,
								disabled: e.disabled,
								onClick: t
							}, {
								default: U(() => [m(UA, {
									name: "Upload",
									class: "size-4 mr-2"
								}), p(" " + z(s ? a.$t("Replace") : a.$t("Upload")), 1)]),
								_: 2
							}, 1032, [
								"loading",
								"disabled",
								"onClick"
							]), s ? (P(), c(fj, {
								key: 0,
								type: "button",
								variant: "destructive",
								disabled: e.disabled,
								onClick: (e) => i(f)
							}, {
								default: U(() => [m(UA, {
									name: "X",
									class: "size-4 mr-2"
								}), p(" " + z(a.$t("Clear")), 1)]),
								_: 1
							}, 8, ["disabled", "onClick"])) : l("", !0)])]),
							_: 2
						}, 1032, [
							"loading",
							"file-id",
							"purpose",
							"folder",
							"max-size",
							"disabled",
							"public",
							"mimetypes",
							"onUpdate:fileId"
						]), s ? (P(), u("p", PM, z(a.$t("Selected file :0", [n.value?.client_name || s])), 1)) : l("", !0)])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(_O), { key: 0 }, {
						default: U(() => [p(z(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(xO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), IM = ["name"], LM = /* @__PURE__ */ g({
	__name: "FormHiddenField",
	props: { name: {
		type: String,
		required: !0
	} },
	setup(e) {
		return (t, n) => (P(), u("input", {
			class: "hidden",
			name: e.name
		}, null, 8, IM));
	}
}), RM = {
	key: 1,
	class: "text-destructive"
}, zM = /* @__PURE__ */ g({
	__name: "FormAutoFieldRender",
	props: {
		name: {
			type: String,
			required: !0
		},
		field: {
			type: Object,
			default: () => ({})
		}
	},
	setup(e) {
		let t = e, n = de(null), r = de({}), i = {
			"text-field": jM,
			textarea: Jj,
			select: Yj,
			autocomplete: sM,
			switch: lM,
			"file-upload": FM,
			"image-upload": _M,
			"color-picker": vM,
			"string-list-input": wM,
			"json-input": OM,
			"date-picker": kM,
			hidden: LM
		};
		async function a() {
			let { component: e, ...a } = t.field, o = null;
			typeof e == "string" && i[e] && (o = i[e]), typeof e == "function" && (o = e()), o ? (r.value = {
				name: t.name,
				...a
			}, n.value = o) : console.error(`Component ${e} not found`);
		}
		return M(a), (e, i) => n.value ? (P(), c(le(n.value), j(O({ key: 0 }, r.value)), null, 16)) : (P(), u("div", RM, z(e.$t("Error rendering field")) + ": " + z(t.field.component), 1));
	}
}), BM = /* @__PURE__ */ g({
	__name: "FormAutoFieldList",
	props: { fields: {
		type: Object,
		default: () => ({})
	} },
	setup(e) {
		return (t, n) => (P(!0), u(r, null, L(e.fields, (e, t) => (P(), c(zM, {
			key: t,
			name: t,
			field: e
		}, null, 8, ["name", "field"]))), 128));
	}
}), VM = {
	key: 0,
	class: "mb-2 text-sm text-red-600"
}, HM = /* @__PURE__ */ g({
	__name: "DialogForm",
	props: /*@__PURE__*/ D({
		title: {
			type: String,
			default: () => $t("Form")
		},
		description: {
			type: String,
			default: () => $t("Fill in the details below to create a new item")
		},
		submitText: {
			type: String,
			default: () => $t("Save")
		},
		schema: {
			type: Object,
			default: () => Uy.create((e) => e.record(e.string(), e.any()))
		},
		values: {
			type: Object,
			default: () => ({})
		},
		fetch: {
			type: [String, Function],
			default: null
		},
		fetchMethod: {
			type: String,
			default: "POST"
		},
		method: {
			type: String,
			default: null
		},
		handle: {
			type: Function,
			default: null
		},
		fields: {
			type: Object,
			default: () => ({})
		},
		toastOnSuccess: {
			type: String,
			default: null
		}
	}, {
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["submit"], ["update:open"]),
	setup(e, { expose: t, emit: n }) {
		let i = e, a = n, o = I(!1), f = V(e, "open"), { handleSubmit: h, errors: g, values: _, resetForm: v, setFieldValue: y } = bt({
			validationSchema: i2(i.schema),
			initialValues: i.values
		}), b = s(() => {
			let e = {};
			for (let [t, n] of Object.entries(i.fields)) e[t] = typeof n == "function" ? n(_) : n;
			return e;
		}), x = s(() => {
			let e = {};
			for (let [t, n] of Object.entries(g.value)) i.fields[t] || (e[t] = n);
			return e;
		});
		function S(e) {
			return typeof i.fetch == "function" ? i.fetch(e) : Ou.fetch(i.fetch, {
				method: i.method || i.fetchMethod,
				data: e
			});
		}
		let C = h(async (e) => {
			if (!i.fetch && !i.handle) {
				f.value = !1;
				return;
			}
			o.value = !0;
			let [t, n] = await wu(() => i.handle ? i.handle(e) : S(e));
			t ? (o.value = !1, console.error(t)) : (i.toastOnSuccess && Eu.success(i.toastOnSuccess), await new Promise((e) => setTimeout(e, 1e3)), f.value = !1, o.value = !1, v(), a("submit", n));
		});
		return H(f, () => {
			f.value && v({ values: i.values });
		}), t({ setFieldValue: y }), (t, n) => (P(), c(nk, null, {
			fallback: U(() => [R(t.$slots, "default")]),
			default: U(() => [m(B(ZD), {
				open: f.value,
				"onUpdate:open": n[1] ||= (e) => f.value = e
			}, {
				default: U(() => [t.$slots.default ? (P(), c(B(iO), { key: 0 }, {
					default: U(() => [R(t.$slots, "default")]),
					_: 3
				})) : l("", !0), m(B($D), null, {
					default: U(() => [m(B(nO), null, {
						default: U(() => [m(B(rO), null, {
							default: U(() => [p(z(e.title), 1)]),
							_: 1
						}), m(B(eO), null, {
							default: U(() => [p(z(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), d("form", {
						class: "space-y-4 py-2",
						onSubmit: n[0] ||= Oe((...e) => B(C) && B(C)(...e), ["prevent"])
					}, [
						m(BM, { fields: b.value }, null, 8, ["fields"]),
						Object.keys(x.value).length ? (P(), u("div", VM, [(P(!0), u(r, null, L(x.value, (e, t) => (P(), u("div", { key: t }, z(e), 1))), 128))])) : l("", !0),
						m(B(tO), null, {
							default: U(() => [m(fj, {
								type: "submit",
								class: "w-full",
								loading: o.value
							}, {
								default: U(() => [p(z(e.submitText), 1)]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						})
					], 32)]),
					_: 1
				})]),
				_: 3
			}, 8, ["open"])]),
			_: 3
		}));
	}
}), UM = /* @__PURE__ */ g({
	__name: "PageSubtitle",
	props: { tag: {
		type: String,
		default: "h2"
	} },
	setup(e) {
		return (t, n) => (P(), c(le(e.tag), { class: "text-muted-foreground text-base" }, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}));
	}
}), WM = /* @__PURE__ */ g({
	__name: "PageTitle",
	props: { tag: {
		type: String,
		default: "h1"
	} },
	setup(e) {
		return (t, n) => (P(), c(le(e.tag), { class: "text-2xl font-bold" }, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}));
	}
}), GM = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "ZAlertButton",
	props: /*@__PURE__*/ D({
		title: {
			type: String,
			default: () => $t("Are you sure?")
		},
		description: {
			type: String,
			default: () => $t("This action cannot be undone.")
		},
		fetch: {
			type: [String, Function],
			required: !1,
			default: void 0
		},
		fetchMethod: {
			type: String,
			default: "DELETE"
		},
		toastOnSuccess: {
			type: String,
			default: () => $t("Deleted successfully.")
		}
	}, {
		loading: {
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["confirm", "fetched"], ["update:loading"]),
	setup(e, { emit: t }) {
		let n = e, r = V(e, "loading"), i = t;
		async function a() {
			if (!n.fetch) return;
			r.value = !0;
			let [e, t] = [null, null];
			if (typeof n.fetch == "string" && ([e, t] = await Ou.try(n.fetch, { method: n.fetchMethod })), typeof n.fetch == "function") {
				let r = n.fetch;
				[e, t] = await wu(() => r());
			}
			e ? r.value = !1 : setTimeout(() => {
				r.value = !1, n.toastOnSuccess && Eu.success(n.toastOnSuccess), i("fetched", t);
			}, 500);
		}
		function o() {
			if (n.fetch) return a();
			i("confirm");
		}
		return (t, n) => (P(), c(nk, null, {
			fallback: U(() => [m(fj, O(t.$attrs, { loading: r.value }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["loading"])]),
			default: U(() => [m(B(sD), null, {
				default: U(() => [m(B(_D), { "as-child": "" }, {
					default: U(() => [m(fj, O(t.$attrs, { loading: r.value }), {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 16, ["loading"])]),
					_: 3
				}), m(B(fD), null, {
					default: U(() => [m(B(hD), null, {
						default: U(() => [m(B(gD), null, {
							default: U(() => [p(z(e.title), 1)]),
							_: 1
						}), m(B(pD), null, {
							default: U(() => [p(z(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), m(B(mD), null, {
						default: U(() => [m(B(dD), { disabled: r.value }, {
							default: U(() => [p(z(t.$t("Cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), m(B(uD), {
							disabled: r.value,
							onClick: o
						}, {
							default: U(() => [p(z(t.$t("Confirm")), 1)]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 3
			})]),
			_: 3
		}));
	}
}), KM = class {
	entries = /* @__PURE__ */ new Map();
	register(e) {
		this.entries.set(e.id, e);
	}
	find(e) {
		return this.entries.get(e);
	}
	findManyByArea(e) {
		return Array.from(this.entries.values()).filter((t) => t.area === e);
	}
	findByArea(e) {
		let t = Array.from(this.entries.values()).filter((t) => t.area === e);
		return t.length > 0 ? t[0] : void 0;
	}
}, qM = class {
	registered = /* @__PURE__ */ new Map();
	register(e, t) {
		this.registered.set(e, t);
	}
	unregister(e) {
		this.registered.delete(e);
	}
	resolve(e) {
		return this.registered.get(e) || null;
	}
	create(e, t = {}) {
		let n = this, r = async (r, ...i) => {
			let a = n.resolve(r);
			if (!a && !t.required) return;
			if (!a) throw new Ky(r);
			let [o, s] = await wu(() => a(e, ...i));
			if (o) {
				if (t.ignoreErrors) return;
				throw o;
			}
			return s;
		};
		return Object.assign((e, ...t) => r(e, ...t), {
			execute: r,
			options(r) {
				return n.create(e, {
					...t,
					...r
				});
			}
		});
	}
}, JM = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new qM(), this.components = new KM();
	}
};
Oi.proxy(JM);
var YM = { class: "flex items-center" }, XM = { class: "flex-1" }, ZM = /* @__PURE__ */ g({
	__name: "ZDataTable",
	props: /*@__PURE__*/ D({
		itemKey: {
			type: String,
			default: null
		},
		class: {
			type: String,
			default: ""
		},
		enableSelection: {
			type: Boolean,
			default: !1
		},
		disableSort: {
			type: Boolean,
			default: !1
		}
	}, {
		selected: {
			type: Array,
			default: () => []
		},
		selectedModifiers: {},
		loading: {
			type: Boolean,
			default: !1
		},
		loadingModifiers: {},
		rows: {
			type: Array,
			default: () => []
		},
		rowsModifiers: {},
		columns: {
			type: Array,
			default: () => []
		},
		columnsModifiers: {},
		orderBy: {
			type: [String, Array],
			default: null
		},
		orderByModifiers: {},
		orderDirection: {
			type: [String, Array],
			default: null
		},
		orderDirectionModifiers: {}
	}),
	emits: [
		"update:selected",
		"update:loading",
		"update:rows",
		"update:columns",
		"update:orderBy",
		"update:orderDirection"
	],
	setup(e) {
		let t = e, n = V(e, "selected"), i = V(e, "loading"), a = V(e, "rows"), o = V(e, "columns"), f = V(e, "orderBy"), h = V(e, "orderDirection"), g = s(() => o.value.map((e, t) => ({
			id: e.id || String(t),
			...e
		}))), _ = s(() => a.value.map((e) => {
			let t = { _raw: e };
			for (let n of g.value) t[n.id] = v(e, n);
			return t;
		}));
		function v(e, t) {
			return typeof t.field == "function" ? t.field(e) : _s(e, t.field);
		}
		function y(e) {
			if (!t.itemKey) return;
			let r = _s(e, t.itemKey);
			if (r) return n.value.includes(r);
		}
		function b(e) {
			if (!t.itemKey) return;
			let r = _s(e, t.itemKey);
			if (!r) return;
			if (!n.value.includes(r)) {
				n.value.push(r);
				return;
			}
			let i = n.value.indexOf(r);
			n.value.splice(i, 1);
		}
		function x() {
			return Array.isArray(f.value) ? f.value : f.value ? [f.value] : [];
		}
		function S() {
			return Array.isArray(h.value) ? h.value : h.value ? [h.value] : [];
		}
		function C(e) {
			if (t.disableSort || e.sortable === !1) return;
			let n = x(), r = S(), i = n.indexOf(e.id);
			i !== -1 && r[i] === "desc" ? (n.splice(i, 1), r.splice(i, 1)) : i === -1 ? (n.push(e.id), r.push("asc")) : r[i] = "desc", f.value = n, h.value = r;
		}
		function w(e) {
			return x().includes(e.id);
		}
		function T(e) {
			let t = x(), n = S(), r = t.indexOf(e.id);
			return r !== -1 && n[r] === "desc";
		}
		return (n, a) => (P(), c(B(GO), { "wrapper-class": B($)("border rounded-lg", t.class, i.value ? "opacity-50 pointer-events-none" : "") }, {
			default: U(() => [m(B(XO), null, {
				default: U(() => [m(B(JO), null, {
					default: U(() => [e.enableSelection ? (P(), c(B(YO), {
						key: 0,
						class: "w-[50px]"
					})) : l("", !0), (P(!0), u(r, null, L(g.value, (t, r) => (P(), c(B(YO), {
						key: r,
						class: A(["group", B($)(!e.disableSort && t.sortable !== !1 ? "cursor-pointer select-none" : "", t.class)]),
						onClick: (e) => C(t)
					}, {
						default: U(() => [d("div", YM, [d("div", XM, [R(n.$slots, `column-${t.id}`, { column: t }, () => [p(z(t.label), 1)])]), !e.disableSort && t.sortable !== !1 ? (P(), c(B(qE), {
							key: 0,
							size: 12,
							class: A([w(t) ? "" : "opacity-0 group-hover:opacity-100", T(t) ? "rotate-180" : ""])
						}, null, 8, ["class"])) : l("", !0)])]),
						_: 2
					}, 1032, ["class", "onClick"]))), 128))]),
					_: 3
				})]),
				_: 3
			}), m(B(KO), null, {
				default: U(() => [_.value.length === 0 ? (P(), c(B(JO), { key: 0 }, {
					default: U(() => [m(B(qO), {
						colspan: g.value.length + +!!e.enableSelection,
						class: "text-center py-4"
					}, {
						default: U(() => [p(z(n.$t("No data")), 1)]),
						_: 1
					}, 8, ["colspan"])]),
					_: 1
				})) : l("", !0), (P(!0), u(r, null, L(_.value, (t, i) => (P(), c(B(JO), { key: i }, {
					default: U(() => [e.enableSelection ? (P(), c(B(qO), {
						key: 0,
						class: "w-[50px]"
					}, {
						default: U(() => [m(VD, {
							"model-value": y(t),
							"onUpdate:modelValue": (e) => b(t)
						}, null, 8, ["model-value", "onUpdate:modelValue"])]),
						_: 2
					}, 1024)) : l("", !0), (P(!0), u(r, null, L(g.value, (e, r) => (P(), c(B(qO), {
						key: r,
						class: A(e.class)
					}, {
						default: U(() => [R(n.$slots, `row-${e.id}`, {
							row: t._raw,
							column: e
						}, () => [p(z(t[e.id]), 1)])]),
						_: 2
					}, 1032, ["class"]))), 128))]),
					_: 2
				}, 1024))), 128))]),
				_: 3
			})]),
			_: 3
		}, 8, ["wrapper-class"]));
	}
}), QM = ["rel", "href"], $M = /* @__PURE__ */ g({
	__name: "ZShadowRenderContent",
	props: { link: {
		type: [Object, Array],
		default: () => []
	} },
	setup(e) {
		let t = e, n = s(() => Array.isArray(t.link) ? t.link : [t.link]);
		return (e, t) => (P(), u(r, null, [(P(!0), u(r, null, L(n.value, (e) => (P(), u("link", {
			key: e.id || e.href,
			rel: e.rel,
			href: e.href
		}, null, 8, QM))), 128)), R(e.$slots, "default")], 64));
	}
}), eN = {
	key: 0,
	shadowrootmode: "open"
}, tN = { "data-shadow-container": "" }, nN = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "ZShadowRender",
	props: { link: {
		type: [Object, Array],
		default: () => []
	} },
	setup(e) {
		let t = e, n = I(), r = I(), a = I(!1);
		return M(() => {
			if (!n.value) return;
			let e = n.value.shadowRoot ?? n.value.attachShadow({ mode: "open" }), t = e.querySelector("[data-shadow-container]");
			t ? t.innerHTML = "" : (t = document.createElement("div"), t.setAttribute("data-shadow-container", ""), e.appendChild(t)), r.value = t, a.value = !0, F("portal:to", r);
		}), (e, o) => (P(), u("div", {
			ref_key: "host",
			ref: n,
			"data-shadow-host": "",
			"data-allow-mismatch": "children"
		}, [a.value ? l("", !0) : (P(), u("html-template", eN, [d("div", tN, [m($M, { link: t.link }, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["link"])])])), a.value ? (P(), c(i, {
			key: 1,
			to: r.value
		}, [m($M, { link: t.link }, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["link"])], 8, ["to"])) : l("", !0)], 512));
	}
}), rN = Ye.v;
function iN() {
	return rN.object({
		log_level: rN.optional(rN.picklist(Ue.LEVELS), "info"),
		pallet: rN.optional(rN.string())
	});
}
// src/client/pages/config.vue?vue&type=script&setup=true&lang.ts
var aN = { class: "mb-6 flex" }, oN = { class: "flex-1" }, sN = { class: "flex justify-end gap-2" }, cN = /*@__PURE__*/ g({
	__name: "config",
	setup(e) {
		let t = I(!1), n = I(!1), r = I([]), i = Ue.LEVELS.map((e) => ({
			value: e,
			label: $t(e)
		})), a = s(() => r.value.map((e) => ({
			value: e.id,
			label: e.name || e.id
		}))), { handleSubmit: o, resetForm: c, values: l, errorBag: f } = nt(iN());
		async function h() {
			t.value = !0;
			let [e, n] = await it.try("/api/design/config"), [i, a] = await it.try("/api/design/pallets");
			e || c({ values: n }), i || (r.value = a), t.value = !1;
		}
		async function g() {
			n.value = !0;
			let [e] = await it.try("/api/design/config", {
				method: "PUT",
				data: l
			});
			e || Ke.success($t("Updated successfully")), n.value = !1;
		}
		let _ = o(g, () => tt(f));
		return M(h), (e, r) => (P(), u("form", {
			class: "flex flex-col gap-6",
			onSubmit: r[0] ||= Oe((...e) => B(_) && B(_)(...e), ["prevent"])
		}, [d("div", aN, [d("div", oN, [m(B(WM), null, {
			default: U(() => [p(z(e.$t("Design config")), 1)]),
			_: 1
		}), m(B(UM), null, {
			default: U(() => [p(z(e.$t("Configure the design plugin")), 1)]),
			_: 1
		})]), d("div", sN, [m(B(GA), {
			variant: "outline",
			disabled: t.value,
			onClick: h
		}, {
			default: U(() => [p(z(e.$t("Reload")), 1)]),
			_: 1
		}, 8, ["disabled"]), m(B(GA), {
			type: "submit",
			loading: n.value,
			disabled: t.value
		}, {
			default: U(() => [p(z(e.$t("Save")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])])]), m(B(FD), null, {
			default: U(() => [m(B(zD), null, {
				default: U(() => [m(B(BD), null, {
					default: U(() => [p(z(e.$t("General")), 1)]),
					_: 1
				}), m(B(LD), null, {
					default: U(() => [p(z(e.$t("General design plugin configuration")), 1)]),
					_: 1
				})]),
				_: 1
			}), m(B(ID), { class: "space-y-4" }, {
				default: U(() => [m(B(Yj), {
					name: "log_level",
					"label-key": "label",
					"value-key": "value",
					label: e.$t("Log level"),
					options: B(i),
					disabled: t.value || n.value
				}, null, 8, [
					"label",
					"options",
					"disabled"
				]), m(B(Yj), {
					name: "pallet",
					"label-key": "label",
					"value-key": "value",
					label: e.$t("Pallet"),
					options: a.value,
					disabled: t.value || n.value
				}, null, 8, [
					"label",
					"options",
					"disabled"
				])]),
				_: 1
			})]),
			_: 1
		})], 32));
	}
}), lN = /* @__PURE__ */ e({ default: () => uN }), uN = cN, dN = Ye.v, fN = dN.object({
	id: dN.string(),
	src: dN.string(),
	weight: dN.number(),
	style: dN.string(),
	format: dN.string()
}), pN = dN.pipe(dN.union([dN.picklist(["anonymous", "use-credentials"]), dN.boolean()]), dN.transform((e) => typeof e == "boolean" ? e ? "anonymous" : void 0 : e)), mN = dN.looseObject({
	id: dN.string(),
	rel: dN.picklist(["stylesheet", "preconnect"]),
	href: dN.string(),
	crossorigin: dN.optional(pN)
});
function hN() {
	return dN.object({
		id: dN.string(),
		source: dN.optional(dN.string(), "unknown"),
		name: dN.string(),
		description: dN.optional(dN.string(), ""),
		enabled: dN.optional(dN.boolean(), !1),
		face: dN.optional(dN.extras.array(fN), []),
		link: dN.optional(dN.extras.array(mN), []),
		context: dN.optional(dN.extras.array(dN.string()), [])
	});
}
// src/client/components/FontFaces.vue?vue&type=script&setup=true&lang.ts
var gN = { class: "flex-1" }, _N = {
	key: 0,
	class: "flex items-center justify-end gap-2"
}, vN = /* @__PURE__ */ g({
	__name: "FontFaces",
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let t = V(e, "font"), n = I(!1), r = I([]), i = s(() => t.value.source === "user"), a = s(() => t.value.face ?? []), o = st({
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
		}), f = Ye.create((e) => e.object({
			id: e.string(),
			src: e.string(),
			weight: e.number(),
			style: e.string(),
			format: e.string()
		})), h = qe([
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
		async function g(e, r) {
			let i = [...a.value], o = r ? i.indexOf(r) : -1;
			o === -1 ? i.push(e) : i[o] = e, n.value = !0;
			let [s] = await it.try("/api/design/fonts", {
				method: "PUT",
				data: {
					...t.value,
					face: i,
					source: void 0
				}
			});
			n.value = !1, s || (t.value = {
				...t.value,
				face: i
			});
		}
		async function _(e) {
			r.value.push(e.id), await g({ ...e }, e), r.value = r.value.filter((t) => t !== e.id);
		}
		return (e, t) => (P(), c(B(FD), null, {
			default: U(() => [m(B(zD), { class: "flex items-center" }, {
				default: U(() => [d("div", gN, [m(B(BD), null, {
					default: U(() => [p(z(e.$t("Faces")), 1)]),
					_: 1
				}), m(B(LD), null, {
					default: U(() => [p(z(e.$t("Font face definitions")), 1)]),
					_: 1
				})]), i.value ? (P(), c(B(HM), {
					key: 0,
					fields: B(o),
					schema: B(f),
					title: e.$t("Add face"),
					description: e.$t("Add a font face definition"),
					handle: (e) => g(e)
				}, {
					default: U(() => [m(B(GA), { loading: n.value }, {
						default: U(() => [p(z(e.$t("Add new")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				}, 8, [
					"fields",
					"schema",
					"title",
					"description",
					"handle"
				])) : l("", !0)]),
				_: 1
			}), m(B(ID), null, {
				default: U(() => [m(B(Bj), {
					rows: a.value,
					columns: B(h),
					"hide-pagination": ""
				}, {
					"row-actions": U(({ row: t }) => [i.value ? (P(), u("div", _N, [m(B(HM), {
						fields: B(o),
						schema: B(f),
						values: t,
						title: e.$t("Edit face"),
						description: e.$t("Update the font face definition"),
						handle: (e) => g(e, t)
					}, {
						default: U(() => [m(B(GA), {
							variant: "ghost",
							size: "icon"
						}, {
							default: U(() => [m(B(UA), { name: "Edit" })]),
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
					]), m(B(GM), {
						variant: "ghost",
						size: "icon",
						loading: r.value.includes(t.id),
						onConfirm: (e) => _(t)
					}, {
						default: U(() => [m(B(UA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])])) : l("", !0)]),
					_: 1
				}, 8, ["rows", "columns"])]),
				_: 1
			})]),
			_: 1
		}));
	}
}), yN = /* @__PURE__ */ g({
	__name: "FontContext",
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let t = V(e, "font"), n = s(() => t.value.source === "user"), r = I(!1), i = I(!1), a = Ye.create((e) => e.object({ context: e.extras.array(e.string()) })), { handleSubmit: o, setValues: d } = nt(a);
		async function f() {
			r.value = !0;
			let [e, n] = await it.try(`/api/design/fonts/${t.value.id}/context`);
			e || d(n), r.value = !1;
		}
		let h = o(async (e) => {
			i.value = !0;
			let [n] = await it.try(`/api/design/fonts/${t.value.id}/context`, {
				method: "POST",
				data: e
			});
			n ? i.value = !1 : (Ke.success($t("Saved successfully")), await gi(500), i.value = !1, d(e));
		});
		return M(f), (e, t) => (P(), u("form", { onSubmit: t[0] ||= Oe((...e) => B(h) && B(h)(...e), ["prevent"]) }, [m(B(FD), null, {
			default: U(() => [
				m(B(zD), null, {
					default: U(() => [m(B(BD), null, {
						default: U(() => [p(z(e.$t("Context")), 1)]),
						_: 1
					}), m(B(LD), null, {
						default: U(() => [p(z(e.$t("Font context values")), 1)]),
						_: 1
					})]),
					_: 1
				}),
				m(B(ID), null, {
					default: U(() => [m(B(wM), {
						name: "context",
						label: e.$t("Context"),
						disabled: !n.value || r.value,
						placeholder: e.$t("Add context")
					}, null, 8, [
						"label",
						"disabled",
						"placeholder"
					])]),
					_: 1
				}),
				n.value ? (P(), c(B(RD), {
					key: 0,
					class: "flex justify-end"
				}, {
					default: U(() => [m(B(GA), {
						type: "submit",
						loading: i.value,
						disabled: r.value
					}, {
						default: U(() => [p(z(e.$t("Save")), 1)]),
						_: 1
					}, 8, ["loading", "disabled"])]),
					_: 1
				})) : l("", !0)
			]),
			_: 1
		})], 32));
	}
}), bN = { class: "flex-1" }, xN = {
	key: 0,
	class: "flex items-center justify-end gap-2"
}, SN = /* @__PURE__ */ g({
	__name: "FontLinks",
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let t = V(e, "font"), n = I(!1), r = I([]), i = s(() => t.value.source === "user"), a = s(() => t.value.link ?? []), o = st({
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
		}), f = Ye.create((e) => e.object({
			id: e.optional(e.string(), ""),
			rel: e.string(),
			href: e.string(),
			crossorigin: e.optional(e.boolean())
		})), h = qe([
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
		async function g(e, r) {
			let i = [...a.value], o = r ? i.indexOf(r) : -1;
			o === -1 ? i.push(e) : i[o] = e, n.value = !0;
			let [s] = await it.try("/api/design/fonts", {
				method: "PUT",
				data: {
					...t.value,
					link: i,
					source: void 0
				}
			});
			n.value = !1, s || (t.value = {
				...t.value,
				link: i
			});
		}
		async function _(e) {
			r.value.push(e.href), await g({ ...e }, e), r.value = r.value.filter((t) => t !== e.href);
		}
		return (e, t) => (P(), c(B(FD), null, {
			default: U(() => [m(B(zD), { class: "flex items-center" }, {
				default: U(() => [d("div", bN, [m(B(BD), null, {
					default: U(() => [p(z(e.$t("Links")), 1)]),
					_: 1
				}), m(B(LD), null, {
					default: U(() => [p(z(e.$t("Font resource links")), 1)]),
					_: 1
				})]), i.value ? (P(), c(B(HM), {
					key: 0,
					fields: B(o),
					schema: B(f),
					title: e.$t("Add link"),
					description: e.$t("Add a font resource link"),
					handle: (e) => g(e)
				}, {
					default: U(() => [m(B(GA), { loading: n.value }, {
						default: U(() => [p(z(e.$t("Add new")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				}, 8, [
					"fields",
					"schema",
					"title",
					"description",
					"handle"
				])) : l("", !0)]),
				_: 1
			}), m(B(ID), null, {
				default: U(() => [m(B(Bj), {
					rows: a.value,
					columns: B(h),
					"hide-pagination": ""
				}, {
					"row-actions": U(({ row: t }) => [i.value ? (P(), u("div", xN, [m(B(HM), {
						fields: B(o),
						schema: B(f),
						values: t,
						title: e.$t("Edit link"),
						description: e.$t("Update the font resource link"),
						handle: (e) => g(e, t)
					}, {
						default: U(() => [m(B(GA), {
							variant: "ghost",
							size: "icon"
						}, {
							default: U(() => [m(B(UA), { name: "Edit" })]),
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
					]), m(B(GM), {
						variant: "ghost",
						size: "icon",
						loading: r.value.includes(t.href),
						onConfirm: (e) => _(t)
					}, {
						default: U(() => [m(B(UA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])])) : l("", !0)]),
					_: 1
				}, 8, ["rows", "columns"])]),
				_: 1
			})]),
			_: 1
		}));
	}
}), CN = { class: "w-full flex items-center justify-between" }, wN = { class: "w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6" }, TN = { class: "w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6" }, EN = /*@__PURE__*/ g({
	__name: "[id]",
	setup(e) {
		let t = Xe(), n = ot(), r = at("tab", "links"), i = I(), a = I(!1), o = I(!1), f = s(() => i.value?.source === "user"), { handleSubmit: h, setValues: g } = nt(Ye.create((e) => e.object({
			name: e.string(),
			description: e.optional(e.string(), "")
		})));
		async function _() {
			a.value = !0;
			let [e, r] = await it.try("/api/design/fonts");
			if (e) {
				a.value = !1;
				return;
			}
			let o = r.find((e) => e.id === t.params.id);
			o ? (i.value = o, g({
				name: o.name,
				description: o.description
			}), a.value = !1) : await n.replace("/admin/design/fonts");
		}
		let v = h(async (e) => {
			if (!i.value || !f.value) return;
			o.value = !0;
			let [t] = await it.try("/api/design/fonts", {
				method: "PUT",
				data: {
					...i.value,
					...e,
					source: void 0
				}
			});
			o.value = !1, t || await _();
		});
		return M(_), (e, t) => i.value ? (P(), u("form", {
			key: 0,
			class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4",
			onSubmit: t[4] ||= Oe((...e) => B(v) && B(v)(...e), ["prevent"])
		}, [
			d("div", CN, [d("div", null, [m(B(WM), null, {
				default: U(() => [p(z(i.value.name || i.value.id), 1)]),
				_: 1
			}), m(B(UM), null, {
				default: U(() => [p(z(e.$t("Manage font details, links, faces, and context")), 1)]),
				_: 1
			})])]),
			d("div", wN, [m(B(FD), null, {
				default: U(() => [
					m(B(zD), null, {
						default: U(() => [m(B(BD), null, {
							default: U(() => [p(z(e.$t("Details")), 1)]),
							_: 1
						}), m(B(LD), null, {
							default: U(() => [p(z(e.$t("Font information")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					m(B(ID), { class: "space-y-4" }, {
						default: U(() => [
							m(B(YA), {
								label: e.$t("ID"),
								"model-value": i.value.id,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							m(B(YA), {
								label: e.$t("Source"),
								"model-value": i.value.source,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							m(B(jM), {
								name: "name",
								label: e.$t("Name"),
								readonly: !f.value
							}, null, 8, ["label", "readonly"]),
							m(B(jM), {
								name: "description",
								label: e.$t("Description"),
								readonly: !f.value
							}, null, 8, ["label", "readonly"])
						]),
						_: 1
					}),
					f.value ? (P(), c(B(RD), {
						key: 0,
						class: "flex justify-end"
					}, {
						default: U(() => [m(B(GA), {
							type: "submit",
							loading: o.value
						}, {
							default: U(() => [p(z(e.$t("Save")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})) : l("", !0)
				]),
				_: 1
			})]),
			d("div", TN, [m(B(ZO), {
				modelValue: B(r),
				"onUpdate:modelValue": t[3] ||= (e) => w(r) ? r.value = e : null,
				class: "w-full"
			}, {
				default: U(() => [
					m(B($O), null, {
						default: U(() => [
							m(B(ek), { value: "links" }, {
								default: U(() => [p(z(e.$t("Links")), 1)]),
								_: 1
							}),
							m(B(ek), { value: "faces" }, {
								default: U(() => [p(z(e.$t("Faces")), 1)]),
								_: 1
							}),
							m(B(ek), { value: "context" }, {
								default: U(() => [p(z(e.$t("Context")), 1)]),
								_: 1
							})
						]),
						_: 1
					}),
					m(B(QO), { value: "links" }, {
						default: U(() => [m(SN, {
							font: i.value,
							"onUpdate:font": t[0] ||= (e) => i.value = e
						}, null, 8, ["font"])]),
						_: 1
					}),
					m(B(QO), { value: "faces" }, {
						default: U(() => [m(vN, {
							font: i.value,
							"onUpdate:font": t[1] ||= (e) => i.value = e
						}, null, 8, ["font"])]),
						_: 1
					}),
					m(B(QO), { value: "context" }, {
						default: U(() => [m(yN, {
							font: i.value,
							"onUpdate:font": t[2] ||= (e) => i.value = e
						}, null, 8, ["font"])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["modelValue"])])
		], 32)) : a.value ? (P(), c(B(FD), {
			key: 1,
			class: "p-6 text-sm text-muted-foreground"
		}, {
			default: U(() => [p(z(e.$t("Loading...")), 1)]),
			_: 1
		})) : l("", !0);
	}
}), DN = /* @__PURE__ */ e({ default: () => ON }), ON = EN, kN = { class: "mb-6 flex" }, AN = { class: "flex-1" }, jN = { class: "flex items-center gap-2" }, MN = { class: "flex items-center justify-end gap-2" }, NN = /*@__PURE__*/ g({
	__name: "index",
	setup(e) {
		let t = I([]), n = I(!1), i = I([]), a = I([]), o = I(!1), f = st({
			id: { component: "hidden" },
			name: {
				component: "text-field",
				label: $t("Name")
			},
			description: {
				component: "text-field",
				label: $t("Description")
			}
		}), h = st({ name: {
			component: "text-field",
			label: $t("Font name")
		} }), g = Ye.create((e) => e.object({ name: e.string() })), _ = qe([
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
		]), v = s(() => [...t.value].sort((e, t) => e.name.localeCompare(t.name)));
		async function y() {
			n.value = !0;
			let [e, r] = await it.try("/api/design/fonts");
			e || (t.value = r), n.value = !1;
		}
		async function b(e) {
			let [t] = await it.try("/api/design/fonts", {
				method: "PUT",
				data: e
			});
			t || await y();
		}
		async function x(e) {
			let t = e.name.trim(), n = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), r = encodeURIComponent(t).replace(/%20/g, "+");
			await b({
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
		async function S(e) {
			i.value.push(e);
			let [t] = await it.try(`/api/design/fonts/${encodeURIComponent(e)}`, { method: "DELETE" });
			i.value = i.value.filter((t) => t !== e), t || await y();
		}
		async function C(e) {
			a.value.push(e);
			let [n, r] = await it.try(`/api/design/fonts/${encodeURIComponent(e)}/toggle`, { method: "POST" });
			if (a.value = a.value.filter((t) => t !== e), !n) {
				let n = t.value.find((t) => t.id === e);
				n && (n.enabled = r.enabled);
			}
		}
		return M(y), (e, t) => (P(), u(r, null, [d("div", kN, [d("div", AN, [m(B(WM), null, {
			default: U(() => [p(z(e.$t("Fonts")), 1)]),
			_: 1
		}), m(B(UM), null, {
			default: U(() => [p(z(e.$t("Manage design fonts")), 1)]),
			_: 1
		})]), d("div", jN, [
			m(B(HM), {
				fields: B(f),
				schema: B(hN)(),
				values: { id: "" },
				title: e.$t("Add new font"),
				description: e.$t("Create a design font"),
				handle: b
			}, {
				default: U(() => [m(B(GA), null, {
					default: U(() => [p(z(e.$t("Add new")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"fields",
				"schema",
				"title",
				"description"
			]),
			m(B(lO), null, {
				default: U(() => [m(B(fO), { "as-child": "" }, {
					default: U(() => [m(B(GA), {
						variant: "outline",
						size: "icon"
					}, {
						default: U(() => [m(B(UA), { name: "MoreVertical" })]),
						_: 1
					})]),
					_: 1
				}), m(B(uO), { align: "end" }, {
					default: U(() => [m(B(dO), { onSelect: t[0] ||= (e) => o.value = !0 }, {
						default: U(() => [p(z(e.$t("Add Google Font")), 1)]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}),
			m(B(HM), {
				open: o.value,
				"onUpdate:open": t[1] ||= (e) => o.value = e,
				fields: B(h),
				schema: B(g),
				title: e.$t("Add Google Font"),
				description: e.$t("Create a font from Google Fonts"),
				handle: x
			}, null, 8, [
				"open",
				"fields",
				"schema",
				"title",
				"description"
			])
		])]), m(B(ZM), {
			loading: n.value,
			"onUpdate:loading": t[2] ||= (e) => n.value = e,
			rows: v.value,
			columns: B(_),
			"hide-pagination": ""
		}, {
			"row-enabled": U(({ row: t }) => [m(B(WO), {
				"model-value": t.enabled,
				label: e.$t("Active"),
				disabled: a.value.includes(t.id),
				"onUpdate:modelValue": (e) => C(t.id)
			}, null, 8, [
				"model-value",
				"label",
				"disabled",
				"onUpdate:modelValue"
			])]),
			"row-actions": U(({ row: e }) => [d("div", MN, [m(B(GA), {
				variant: "ghost",
				size: "icon",
				to: `/admin/design/fonts/${e.id}`
			}, {
				default: U(() => [m(B(UA), { name: e.source === "user" ? "Edit" : "Edit2" }, null, 8, ["name"])]),
				_: 2
			}, 1032, ["to"]), e.source === "user" ? (P(), c(B(GM), {
				key: 0,
				variant: "ghost",
				size: "icon",
				loading: i.value.includes(e.id),
				onConfirm: (t) => S(e.id)
			}, {
				default: U(() => [m(B(UA), { name: "Trash2" })]),
				_: 1
			}, 8, ["loading", "onConfirm"])) : l("", !0)])]),
			_: 1
		}, 8, [
			"loading",
			"rows",
			"columns"
		])], 64));
	}
}), PN = /* @__PURE__ */ e({ default: () => FN }), FN = NN, IN = Ye.v, LN = IN.looseObject({
	type: IN.picklist(["string", "select"]),
	label: IN.optional(IN.string()),
	description: IN.optional(IN.string()),
	default: IN.optional(IN.string())
});
function RN() {
	return IN.object({
		id: IN.string(),
		source: IN.optional(IN.string()),
		name: IN.optional(IN.string()),
		tokens: IN.optional(IN.record(IN.string(), IN.string()), {}),
		options: IN.optional(IN.record(IN.string(), LN), {}),
		config: IN.optional(IN.record(IN.string(), IN.any()), {})
	});
}
RN.create = () => Ye.create((e) => e.object({
	id: e.string(),
	name: e.optional(e.string())
})), RN.update = () => Ye.create((e) => e.object({ name: e.optional(e.string()) }));
// src/client/components/PalletOptions.vue?vue&type=script&setup=true&lang.ts
var zN = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, BN = /* @__PURE__ */ g({
	__name: "PalletOptions",
	props: {
		pallet: { required: !0 },
		palletModifiers: {}
	},
	emits: ["update:pallet"],
	setup(e) {
		let t = V(e, "pallet"), n = I(!1), r = Ye.create((e) => e.record(e.string(), e.any())), { handleSubmit: i, setValues: a } = nt(r), o = s(() => Object.fromEntries(Object.entries(t.value.options).map(([e, t]) => [e, {
			component: t.type === "select" ? "select" : "text-field",
			label: t.label || e,
			hint: t.description,
			options: t.options || []
		}])));
		function f() {
			return Object.fromEntries(Object.entries(t.value.options).map(([e, n]) => [e, t.value.config?.[e] ?? n.default ?? ""]));
		}
		async function h(e) {
			n.value = !0;
			let [r] = await it.try("/api/design/pallets/options", {
				method: "POST",
				data: {
					id: t.value.id,
					options: e
				}
			});
			n.value = !1, r || (t.value = {
				...t.value,
				config: e
			});
		}
		H(() => [t.value.options, t.value.config], () => {
			a(f());
		}, { immediate: !0 });
		let g = i(h);
		return (e, t) => (P(), c(B(FD), null, {
			default: U(() => [m(B(zD), null, {
				default: U(() => [m(B(BD), null, {
					default: U(() => [p(z(e.$t("Options")), 1)]),
					_: 1
				}), m(B(LD), null, {
					default: U(() => [p(z(e.$t("Configure pallet options")), 1)]),
					_: 1
				})]),
				_: 1
			}), d("form", { onSubmit: t[0] ||= Oe((...e) => B(g) && B(g)(...e), ["prevent"]) }, [m(B(ID), { class: "space-y-4" }, {
				default: U(() => [m(B(BM), { fields: o.value }, null, 8, ["fields"]), Object.keys(o.value).length === 0 ? (P(), u("p", zN, z(e.$t("This pallet has no options.")), 1)) : l("", !0)]),
				_: 1
			}), Object.keys(o.value).length > 0 ? (P(), c(B(RD), {
				key: 0,
				class: "flex justify-end"
			}, {
				default: U(() => [m(B(GA), {
					type: "submit",
					loading: n.value
				}, {
					default: U(() => [p(z(e.$t("Save")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			})) : l("", !0)], 32)]),
			_: 1
		}));
	}
});
// src/shared/utils/parseToken.ts
function VN(e) {
	let [t] = e.split(":");
	return t;
}
function HN(e, t) {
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
var UN = { class: "flex items-center gap-2" }, WN = /* @__PURE__ */ g({
	__name: "TokenValue",
	props: {
		tokens: {},
		value: {}
	},
	setup(e) {
		let t = e, n = s(() => HN(t.tokens, t.value));
		return (e, r) => (P(), u("div", UN, [n.value.type === "color" ? (P(), u("span", {
			key: 0,
			class: "size-4 shrink-0 rounded border",
			style: te({ backgroundColor: n.value.value })
		}, null, 4)) : l("", !0), d("span", null, z(t.value), 1)]));
	}
}), GN = { class: "flex-1" }, KN = {
	key: 0,
	class: "flex items-center justify-end gap-2"
}, qN = /* @__PURE__ */ g({
	__name: "PalletTokens",
	props: {
		pallet: { required: !0 },
		palletModifiers: {}
	},
	emits: ["update:pallet"],
	setup(e) {
		let t = V(e, "pallet"), n = I(!1), r = I([]), i = s(() => t.value.source === "user"), a = s(() => Object.entries(t.value.tokens).map(([e, t]) => ({
			name: e,
			value: t
		}))), o = st({
			name: {
				component: "text-field",
				label: $t("Name")
			},
			value: {
				component: "text-field",
				label: $t("Value")
			}
		}), f = Ye.create((e) => e.object({
			name: e.string(),
			value: e.string()
		})), h = qe([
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
		async function g(e) {
			if (!i.value) return;
			n.value = !0;
			let [r] = await it.try("/api/design/pallets", {
				method: "PUT",
				data: {
					...t.value,
					tokens: e,
					source: void 0
				}
			});
			n.value = !1, r || (t.value = {
				...t.value,
				tokens: e
			});
		}
		async function _(e, n) {
			let r = { ...t.value.tokens };
			n && n !== e.name && delete r[n], r[e.name] = e.value, await g(r);
		}
		async function v(e) {
			r.value.push(e);
			let n = { ...t.value.tokens };
			delete n[e], await g(n), r.value = r.value.filter((t) => t !== e);
		}
		return (e, s) => (P(), c(B(FD), null, {
			default: U(() => [m(B(zD), { class: "flex items-center" }, {
				default: U(() => [d("div", GN, [m(B(BD), null, {
					default: U(() => [p(z(e.$t("Tokens")), 1)]),
					_: 1
				}), m(B(LD), null, {
					default: U(() => [p(z(e.$t("Pallet token values")), 1)]),
					_: 1
				})]), d("div", null, [i.value ? (P(), c(B(HM), {
					key: 0,
					fields: B(o),
					schema: B(f),
					title: e.$t("Add token"),
					description: e.$t("Add a token to this pallet"),
					handle: (e) => _(e)
				}, {
					default: U(() => [m(B(GA), { loading: n.value }, {
						default: U(() => [p(z(e.$t("Add new")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				}, 8, [
					"fields",
					"schema",
					"title",
					"description",
					"handle"
				])) : l("", !0)])]),
				_: 1
			}), m(B(ID), null, {
				default: U(() => [m(B(Bj), {
					rows: a.value,
					columns: B(h),
					"hide-pagination": ""
				}, {
					"row-value": U(({ row: e }) => [m(WN, {
						tokens: t.value.tokens,
						value: e.value
					}, null, 8, ["tokens", "value"])]),
					"row-actions": U(({ row: t }) => [i.value ? (P(), u("div", KN, [m(B(HM), {
						fields: B(o),
						schema: B(f),
						values: t,
						title: e.$t("Edit token"),
						description: e.$t("Update the token value"),
						handle: (e) => _(e, t.name)
					}, {
						default: U(() => [m(B(GA), {
							variant: "ghost",
							size: "icon"
						}, {
							default: U(() => [m(B(UA), { name: "Edit" })]),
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
					]), m(B(GM), {
						variant: "ghost",
						size: "icon",
						loading: r.value.includes(t.name),
						onConfirm: (e) => v(t.name)
					}, {
						default: U(() => [m(B(UA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])])) : l("", !0)]),
					_: 1
				}, 8, ["rows", "columns"])]),
				_: 1
			})]),
			_: 1
		}));
	}
}), JN = {
	key: 0,
	class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4"
}, YN = { class: "w-full flex items-center justify-between" }, XN = { class: "w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6" }, ZN = { class: "w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6" }, QN = /*@__PURE__*/ g({
	__name: "[id]",
	setup(e) {
		let t = Xe(), n = ot(), r = at("tab", "tokens"), i = I(), a = I(!1), o = I(!1), { handleSubmit: f, setValues: h } = nt(RN.update()), g = s(() => i.value?.source === "user");
		async function _() {
			a.value = !0;
			let [e, r] = await it.try("/api/design/pallets");
			if (e) {
				a.value = !1;
				return;
			}
			let o = r.find((e) => e.id === t.params.id);
			o ? (i.value = o, h({ name: o.name }), a.value = !1) : await n.replace("/admin/design/pallets");
		}
		async function v(e) {
			if (!i.value || !g.value) return;
			o.value = !0;
			let [t] = await it.try("/api/design/pallets", {
				method: "PUT",
				data: {
					...i.value,
					...e,
					source: void 0
				}
			});
			o.value = !1, t || await _();
		}
		let y = f(async (e) => {
			i.value && await v({
				...i.value,
				...e
			});
		});
		return M(_), (e, t) => i.value ? (P(), u("div", JN, [
			d("div", YN, [d("div", null, [m(B(WM), null, {
				default: U(() => [p(z(i.value.name || i.value.id || e.$t("Pallet")), 1)]),
				_: 1
			}), m(B(UM), null, {
				default: U(() => [p(z(e.$t("Manage pallet details and tokens")), 1)]),
				_: 1
			})])]),
			d("div", XN, [m(B(FD), null, {
				default: U(() => [m(B(zD), null, {
					default: U(() => [m(B(BD), null, {
						default: U(() => [p(z(e.$t("Details")), 1)]),
						_: 1
					}), m(B(LD), null, {
						default: U(() => [p(z(e.$t("Pallet information")), 1)]),
						_: 1
					})]),
					_: 1
				}), d("form", {
					class: "space-y-4",
					onSubmit: t[0] ||= Oe((...e) => B(y) && B(y)(...e), ["prevent"])
				}, [m(B(ID), { class: "space-y-4" }, {
					default: U(() => [
						m(B(YA), {
							label: e.$t("ID"),
							"model-value": i.value.id,
							readonly: !0
						}, null, 8, ["label", "model-value"]),
						m(B(YA), {
							label: e.$t("Source"),
							"model-value": i.value.source,
							readonly: !0
						}, null, 8, ["label", "model-value"]),
						m(B(jM), {
							name: "name",
							label: e.$t("Name"),
							readonly: !g.value
						}, null, 8, ["label", "readonly"])
					]),
					_: 1
				}), g.value ? (P(), c(B(RD), {
					key: 0,
					class: "flex justify-end"
				}, {
					default: U(() => [m(B(GA), {
						type: "submit",
						loading: o.value
					}, {
						default: U(() => [p(z(e.$t("Save")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				})) : l("", !0)], 32)]),
				_: 1
			})]),
			d("div", ZN, [m(B(ZO), {
				modelValue: B(r),
				"onUpdate:modelValue": t[3] ||= (e) => w(r) ? r.value = e : null,
				class: "w-full"
			}, {
				default: U(() => [
					m(B($O), null, {
						default: U(() => [m(B(ek), { value: "options" }, {
							default: U(() => [p(z(e.$t("Options")), 1)]),
							_: 1
						}), m(B(ek), { value: "tokens" }, {
							default: U(() => [p(z(e.$t("Tokens")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					m(B(QO), { value: "options" }, {
						default: U(() => [i.value ? (P(), c(BN, {
							key: 0,
							pallet: i.value,
							"onUpdate:pallet": t[1] ||= (e) => i.value = e
						}, null, 8, ["pallet"])) : l("", !0)]),
						_: 1
					}),
					m(B(QO), { value: "tokens" }, {
						default: U(() => [i.value ? (P(), c(qN, {
							key: 0,
							pallet: i.value,
							"onUpdate:pallet": t[2] ||= (e) => i.value = e
						}, null, 8, ["pallet"])) : l("", !0)]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["modelValue"])])
		])) : a.value ? (P(), c(B(FD), {
			key: 1,
			class: "p-6 text-sm text-muted-foreground"
		}, {
			default: U(() => [p(z(e.$t("Loading...")), 1)]),
			_: 1
		})) : l("", !0);
	}
}), $N = /* @__PURE__ */ e({ default: () => eP }), eP = QN, tP = { class: "mb-6 flex" }, nP = { class: "flex-1" }, rP = { class: "flex items-center gap-2" }, iP = {
	key: 1,
	class: "flex flex-col gap-3"
}, aP = { class: "flex flex-col flex-1 gap-2" }, oP = { class: "min-w-0 flex-1 font-medium text-foreground" }, sP = { class: "flex gap-1.5" }, cP = ["title"], lP = { class: "flex shrink-0 items-center gap-2" }, uP = /*@__PURE__*/ g({
	__name: "index",
	setup(e) {
		let { response: t, refresh: n } = et("/api/design/pallets", { default: () => [] }), i = I(""), a = I(!1), o = I([]), f = I(), h = We.get("design.pallet", null), g = [
			"primary",
			"secondary",
			"accent",
			"success",
			"warning",
			"info",
			"danger"
		], _ = st({
			id: {
				component: "text-field",
				label: $t("ID")
			},
			name: {
				component: "text-field",
				label: $t("Name")
			}
		}), v = s(() => {
			let e = i.value.trim().toLowerCase();
			return e ? t.value.filter((t) => t.id.toLowerCase().includes(e) || t.name?.toLowerCase().includes(e)) : t.value;
		});
		async function y(e) {
			let [t] = await it.try("/api/design/pallets", {
				method: "PUT",
				data: e
			});
			if (t) throw t;
			await n();
		}
		async function b(e) {
			o.value.push(e);
			let [t] = await it.try(`/api/design/pallets/${encodeURIComponent(e)}`, { method: "DELETE" });
			o.value = o.value.filter((t) => t !== e), t || await n();
		}
		async function x(e) {
			f.value = e;
			let [t] = await it.try(`/api/design/pallets/${encodeURIComponent(e)}/activate`, { method: "POST" });
			t ? f.value = void 0 : window.location.reload();
		}
		return (e, t) => (P(), u(r, null, [d("div", tP, [d("div", nP, [m(B(WM), null, {
			default: U(() => [p(z(e.$t("Pallets")), 1)]),
			_: 1
		}), m(B(UM), null, {
			default: U(() => [p(z(e.$t("Manage design pallets")), 1)]),
			_: 1
		})]), d("div", rP, [m(B(YA), {
			modelValue: i.value,
			"onUpdate:modelValue": t[0] ||= (e) => i.value = e,
			class: "max-w-48",
			placeholder: e.$t("Search")
		}, null, 8, ["modelValue", "placeholder"]), m(B(HM), {
			fields: B(_),
			schema: B(RN).create(),
			title: e.$t("Add new pallet"),
			description: e.$t("Create a design pallet"),
			handle: y
		}, {
			default: U(() => [m(B(GA), null, {
				default: U(() => [p(z(e.$t("Add new")), 1)]),
				_: 1
			})]),
			_: 1
		}, 8, [
			"fields",
			"schema",
			"title",
			"description"
		])])]), a.value ? (P(), c(B(FD), {
			key: 0,
			class: "p-6 text-sm text-muted-foreground"
		}, {
			default: U(() => [p(z(e.$t("Loading...")), 1)]),
			_: 1
		})) : (P(), u("div", iP, [(P(!0), u(r, null, L(v.value, (t) => (P(), c(B(FD), {
			key: t.id,
			class: "p-0"
		}, {
			default: U(() => [m(B(ID), { class: "flex items-center gap-6 py-4 px-4" }, {
				default: U(() => [d("div", aP, [d("div", oP, z(t.name || t.id), 1), d("div", sP, [(P(), u(r, null, L(g, (e) => d("div", {
					key: e,
					class: "size-8 rounded border shadow-sm",
					style: te({ backgroundColor: B(HN)(t.tokens, t.tokens[e] || "").value }),
					title: e
				}, null, 12, cP)), 64))])]), d("div", lP, [
					B(h) === t.id ? l("", !0) : (P(), c(B(GA), {
						key: 0,
						loading: f.value === t.id,
						onClick: (e) => x(t.id)
					}, {
						default: U(() => [p(z(e.$t("Activate")), 1)]),
						_: 1
					}, 8, ["loading", "onClick"])),
					m(B(GA), {
						variant: "outline",
						to: `/admin/design/pallets/${encodeURIComponent(t.id)}`
					}, {
						default: U(() => [p(z(e.$t("Edit")), 1)]),
						_: 1
					}, 8, ["to"]),
					t.source === "user" ? (P(), c(B(GM), {
						key: 1,
						variant: "ghost",
						size: "icon",
						loading: o.value.includes(t.id),
						onConfirm: (e) => b(t.id)
					}, {
						default: U(() => [m(B(UA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])) : l("", !0)
				])]),
				_: 2
			}, 1024)]),
			_: 2
		}, 1024))), 128))]))], 64));
	}
}), dP = /* @__PURE__ */ e({ default: () => fP }), fP = uP, pP = Ye.v;
function mP() {
	return pP.object({
		name: pP.string(),
		value: pP.string(),
		source: pP.optional(pP.string())
	});
}
mP.css = () => pP.object({
	root: pP.optional(pP.string(), ":root"),
	source: pP.optional(pP.extras.array(pP.string()), [])
}), mP.record = () => Ye.create((e) => e.pipe(e.record(e.string(), e.union([mP(), e.string()])), e.transform((e) => Object.fromEntries(Object.entries(e).map(([e, t]) => typeof t == "string" ? [e, {
	name: e,
	value: t
}] : [e, t])))));
// src/client/pages/tokens/index.vue?vue&type=script&setup=true&lang.ts
var hP = { class: "mb-6 flex" }, gP = { class: "flex-1" }, _P = { class: "flex items-center gap-3" }, vP = { class: "flex items-center justify-end gap-2" }, yP = /*@__PURE__*/ g({
	__name: "index",
	setup(e) {
		let t = I([]), n = I(!1), i = I([]), a = at("search", ""), o = at("source", "", { transform: {
			get: (e) => e.split(",").filter(Boolean),
			set: (e) => e.join(",")
		} }), f = at("value_type", "", { transform: {
			get: (e) => e.split(",").filter(Boolean),
			set: (e) => e.join(",")
		} }), h = I([]), g = I([]), _ = s(() => Object.fromEntries(t.value.map((e) => [e.name, e.value]))), v = s(() => t.value.filter((e) => {
			let t = VN(e.value), n = a.value.trim().toLowerCase(), r = !0;
			return n && (r = e.name.toLowerCase().includes(n) || e.value.toLowerCase().includes(n)), o.value.length && (r &&= o.value.includes(e.source || "")), f.value.length && (r &&= f.value.includes(t)), r;
		})), y = st({
			name: {
				component: "text-field",
				label: $t("Name")
			},
			value: {
				component: "text-field",
				label: $t("Value")
			}
		}), b = qe([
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
		async function x() {
			n.value = !0;
			let [e, r] = await it.try("/api/design/tokens");
			e || (h.value = r.map((e) => e.source || "").filter((e) => e !== "").filter((e, t, n) => n.indexOf(e) === t).map((e) => ({
				value: e,
				label: e
			})), g.value = r.map((e) => HN(_.value, e.value).type).filter((e, t, n) => n.indexOf(e) === t).map((e) => ({
				value: e,
				label: e
			})), t.value = hi(r, ["source", "name"], ["asc", "asc"]), n.value = !1);
		}
		async function S(e) {
			let [t] = await it.try("/api/design/tokens", {
				method: "PUT",
				data: e
			});
			if (t) throw t;
			Ke.success($t("Saved successfully")), await gi(500), window.location.reload();
		}
		async function C(e) {
			i.value.push(e);
			let [t] = await it.try(`/api/design/tokens/${encodeURIComponent(e)}`, { method: "DELETE" });
			i.value = i.value.filter((t) => t !== e), t || await x();
		}
		async function T() {
			n.value = !0;
			let [e] = await it.try("/api/design/tokens/refresh", { method: "POST" });
			e || await x(), n.value = !1;
		}
		return M(x), (e, t) => (P(), u(r, null, [d("div", hP, [d("div", gP, [m(B(WM), null, {
			default: U(() => [p(z(e.$t("Tokens")), 1)]),
			_: 1
		}), m(B(UM), null, {
			default: U(() => [p(z(e.$t("Manage design tokens")), 1)]),
			_: 1
		})]), d("div", _P, [
			m(B(YA), {
				modelValue: B(a),
				"onUpdate:modelValue": t[0] ||= (e) => w(a) ? a.value = e : null,
				class: "w-44",
				placeholder: e.$t("Search")
			}, null, 8, ["modelValue", "placeholder"]),
			m(B(xj), {
				modelValue: B(o),
				"onUpdate:modelValue": t[1] ||= (e) => w(o) ? o.value = e : null,
				class: "w-40",
				options: h.value,
				placeholder: e.$t("All sources"),
				multiple: "",
				clearable: ""
			}, null, 8, [
				"modelValue",
				"options",
				"placeholder"
			]),
			m(B(xj), {
				modelValue: B(f),
				"onUpdate:modelValue": t[2] ||= (e) => w(f) ? f.value = e : null,
				class: "w-40",
				options: g.value,
				placeholder: e.$t("All types"),
				multiple: "",
				clearable: ""
			}, null, 8, [
				"modelValue",
				"options",
				"placeholder"
			]),
			m(B(GA), {
				handler: T,
				variant: "outline"
			}, {
				default: U(() => [m(B(UA), { name: "RefreshCw" })]),
				_: 1
			}),
			m(B(HM), {
				fields: B(y),
				schema: B(mP)(),
				title: e.$t("Add new token"),
				description: e.$t("Create a design token"),
				handle: S
			}, {
				default: U(() => [m(B(GA), null, {
					default: U(() => [p(z(e.$t("Add new")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"fields",
				"schema",
				"title",
				"description"
			])
		])]), m(B(Bj), {
			loading: n.value,
			"onUpdate:loading": t[3] ||= (e) => n.value = e,
			rows: v.value,
			columns: B(b),
			"hide-pagination": ""
		}, {
			"row-value": U(({ row: e }) => [m(WN, {
				tokens: _.value,
				value: e.value
			}, null, 8, ["tokens", "value"])]),
			"row-actions": U(({ row: t }) => [d("div", vP, [m(B(HM), {
				title: e.$t("Edit token"),
				description: e.$t("Update the token type and value"),
				handle: S,
				schema: B(mP)(),
				fields: {
					name: { component: "hidden" },
					value: B(y).value
				},
				values: {
					name: t.name,
					value: t.value
				}
			}, {
				default: U(() => [m(B(GA), {
					variant: "ghost",
					size: "icon"
				}, {
					default: U(() => [m(B(UA), { name: t.source === "custom" ? "Edit" : "Edit2" }, null, 8, ["name"])]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1032, [
				"title",
				"description",
				"schema",
				"fields",
				"values"
			]), t.source === "custom" ? (P(), c(B(GM), {
				key: 0,
				variant: "ghost",
				size: "icon",
				loading: i.value.includes(t.name),
				onConfirm: (e) => C(t.name)
			}, {
				default: U(() => [m(B(UA), { name: "Trash2" })]),
				_: 1
			}, 8, ["loading", "onConfirm"])) : l("", !0)])]),
			_: 1
		}, 8, [
			"loading",
			"rows",
			"columns"
		])], 64));
	}
}), bP = /* @__PURE__ */ e({ default: () => xP }), xP = yP, SP = "/plugins/01MA2WS4ASGPWBT86E0HCJYMQM/vendor/styles.css";
// src/client/events/routes.ts
function CP(e) {
	let t = {}, n = { link: {
		id: "design",
		rel: "stylesheet",
		href: SP
	} };
	for (let [r, i] of Object.entries(e)) t[r] = x(nN, n, { default: () => x(i.default) });
	return t;
}
var wP = rt("router:registered", ({ router: e }) => {
	e.addSource({
		files: CP(/* #__PURE__ */ Object.assign({
			"../pages/config.vue": lN,
			"../pages/fonts/[id].vue": DN,
			"../pages/fonts/index.vue": PN,
			"../pages/pallets/[id].vue": $N,
			"../pages/pallets/index.vue": dP,
			"../pages/tokens/index.vue": bP
		})),
		strip: ["pages"],
		prefix: "/admin/design",
		layout: "admin",
		guard: $e("auth:required")
	});
});
export { wP as default };
