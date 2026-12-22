import * as e from "vue";
import { Comment as t, Fragment as n, Teleport as r, camelize as i, cloneVNode as a, computed as o, createBlock as s, createCommentVNode as c, createElementBlock as l, createElementVNode as u, createSlots as d, createTextVNode as f, createVNode as p, customRef as m, defineComponent as h, effectScope as g, getCurrentInstance as _, getCurrentScope as v, guardReactiveProps as y, h as b, hasInjectionContext as x, inject as S, isRef as C, isVNode as w, markRaw as T, mergeDefaults as E, mergeModels as D, mergeProps as O, nextTick as k, normalizeClass as A, normalizeProps as j, normalizeStyle as M, onBeforeUnmount as ee, onMounted as N, onScopeDispose as te, onServerPrefetch as P, onUnmounted as ne, onUpdated as re, openBlock as F, provide as ie, reactive as I, readonly as ae, ref as L, renderList as oe, renderSlot as R, resolveComponent as se, resolveDynamicComponent as ce, shallowReadonly as le, shallowRef as ue, toDisplayString as z, toHandlerKey as de, toHandlers as fe, toRef as pe, toRefs as me, toValue as he, triggerRef as ge, unref as B, useAttrs as _e, useModel as V, vModelText as ve, vShow as ye, watch as H, watchEffect as be, watchPostEffect as xe, watchSyncEffect as Se, withAsyncContext as Ce, withCtx as U, withDirectives as we, withKeys as Te, withMemo as Ee, withModifiers as De } from "vue";
import { A as Oe, C as ke, D as Ae, E as je, F as Me, I as Ne, L as Pe, M as Fe, N as Ie, O as Le, P as Re, R as ze, S as Be, T as Ve, _ as He, a as Ue, b as We, c as Ge, d as Ke, f as qe, g as Je, h as Ye, j as Xe, k as Ze, l as Qe, m as $e, n as et, o as tt, p as nt, r as rt, s as it, t as at, u as ot, v as st, w as ct, x as lt, y as ut, z as dt } from "./index.es-BRhdjfiA.mjs";
import { ErrorMessage as ft, Field as pt, FieldContextKey as mt, cleanupNonNestedPath as ht, isNotNestedPath as gt, useField as _t, useFieldError as vt, useForm as yt, useIsFieldDirty as bt, useIsFieldTouched as xt, useIsFieldValid as St } from "vee-validate";
import { createMemoryHistory as Ct, createRouter as wt, createWebHistory as Tt } from "vue-router";
// \0rolldown/runtime.js
var Et = Object.defineProperty, Dt = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) Et(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || Et(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, Ot = "[object Arguments]";
function kt(e) {
	return Ze(e) && Ne(e) == Ot;
}
// node_modules/lodash-es/isArguments.js
var At = Object.prototype, jt = At.hasOwnProperty, Mt = At.propertyIsEnumerable, Nt = kt(function() {
	return arguments;
}()) ? kt : function(e) {
	return Ze(e) && jt.call(e, "callee") && !Mt.call(e, "callee");
}, Pt = 0x1fffffffffffff;
function Ft(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Pt;
}
// node_modules/lodash-es/_hasPath.js
function It(e, t, n) {
	t = Be(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = We(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Ft(i) && lt(o, i) && (Oe(e) || Nt(e)));
}
// node_modules/lodash-es/identity.js
function Lt(e) {
	return e;
}
// node_modules/lodash-es/isArrayLike.js
function Rt(e) {
	return e != null && Ft(e.length) && !Re(e);
}
// node_modules/lodash-es/_baseTimes.js
function zt(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// node_modules/lodash-es/stubFalse.js
function Bt() {
	return !1;
}
// node_modules/lodash-es/isBuffer.js
var Vt = typeof exports == "object" && exports && !exports.nodeType && exports, Ht = Vt && typeof module == "object" && module && !module.nodeType && module, Ut = Ht && Ht.exports === Vt ? ze.Buffer : void 0, Wt = (Ut ? Ut.isBuffer : void 0) || Bt, Gt = "[object Arguments]", Kt = "[object Array]", qt = "[object Boolean]", Jt = "[object Date]", Yt = "[object Error]", Xt = "[object Function]", Zt = "[object Map]", Qt = "[object Number]", en = "[object Object]", tn = "[object RegExp]", nn = "[object Set]", rn = "[object String]", an = "[object WeakMap]", on = "[object ArrayBuffer]", sn = "[object DataView]", cn = "[object Float32Array]", ln = "[object Float64Array]", un = "[object Int8Array]", dn = "[object Int16Array]", fn = "[object Int32Array]", pn = "[object Uint8Array]", mn = "[object Uint8ClampedArray]", hn = "[object Uint16Array]", gn = "[object Uint32Array]", _n = {};
_n[cn] = _n[ln] = _n[un] = _n[dn] = _n[fn] = _n[pn] = _n[mn] = _n[hn] = _n[gn] = !0, _n[Gt] = _n[Kt] = _n[on] = _n[qt] = _n[sn] = _n[Jt] = _n[Yt] = _n[Xt] = _n[Zt] = _n[Qt] = _n[en] = _n[tn] = _n[nn] = _n[rn] = _n[an] = !1;
function vn(e) {
	return Ze(e) && Ft(e.length) && !!_n[Ne(e)];
}
// node_modules/lodash-es/_baseUnary.js
function yn(e) {
	return function(t) {
		return e(t);
	};
}
// node_modules/lodash-es/_nodeUtil.js
var bn = typeof exports == "object" && exports && !exports.nodeType && exports, xn = bn && typeof module == "object" && module && !module.nodeType && module, Sn = xn && xn.exports === bn && dt.process, Cn = function() {
	try {
		return xn && xn.require && xn.require("util").types || Sn && Sn.binding && Sn.binding("util");
	} catch {}
}(), wn = Cn && Cn.isTypedArray, Tn = wn ? yn(wn) : vn, En = Object.prototype.hasOwnProperty;
function Dn(e, t) {
	var n = Oe(e), r = !n && Nt(e), i = !n && !r && Wt(e), a = !n && !r && !i && Tn(e), o = n || r || i || a, s = o ? zt(e.length, String) : [], c = s.length;
	for (var l in e) (t || En.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || lt(l, c))) && s.push(l);
	return s;
}
// node_modules/lodash-es/_isPrototype.js
var On = Object.prototype;
function kn(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || On);
}
// node_modules/lodash-es/_overArg.js
function An(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// node_modules/lodash-es/_nativeKeys.js
var jn = An(Object.keys, Object), Mn = Object.prototype.hasOwnProperty;
function Nn(e) {
	if (!kn(e)) return jn(e);
	var t = [];
	for (var n in Object(e)) Mn.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// node_modules/lodash-es/keys.js
function Pn(e) {
	return Rt(e) ? Dn(e) : Nn(e);
}
// node_modules/lodash-es/_WeakMap.js
var Fn = Fe(ze, "WeakMap");
// node_modules/lodash-es/_arrayPush.js
function In(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// node_modules/lodash-es/_stackSet.js
var Ln = 200;
// node_modules/lodash-es/_Stack.js
function Rn(e) {
	var t = this.__data__ = new je(e);
	this.size = t.size;
}
Rn.prototype.clear = function() {
	this.__data__ = new je(), this.size = 0;
}, Rn.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, Rn.prototype.get = function(e) {
	return this.__data__.get(e);
}, Rn.prototype.has = function(e) {
	return this.__data__.has(e);
}, Rn.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof je) {
		var r = n.__data__;
		if (!Ve || r.length < Ln - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new ct(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
// node_modules/lodash-es/_arrayFilter.js
function zn(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// node_modules/lodash-es/stubArray.js
function Bn() {
	return [];
}
// node_modules/lodash-es/_getSymbols.js
var Vn = Object.prototype.propertyIsEnumerable, Hn = Object.getOwnPropertySymbols, Un = Hn ? function(e) {
	return e == null ? [] : (e = Object(e), zn(Hn(e), function(t) {
		return Vn.call(e, t);
	}));
} : Bn;
// node_modules/lodash-es/_baseGetAllKeys.js
function Wn(e, t, n) {
	var r = t(e);
	return Oe(e) ? r : In(r, n(e));
}
// node_modules/lodash-es/_getAllKeys.js
function Gn(e) {
	return Wn(e, Pn, Un);
}
// node_modules/lodash-es/_DataView.js
var Kn = Fe(ze, "DataView"), qn = Fe(ze, "Promise"), Jn = Fe(ze, "Set"), Yn = "[object Map]", Xn = "[object Object]", Zn = "[object Promise]", Qn = "[object Set]", $n = "[object WeakMap]", er = "[object DataView]", tr = Ie(Kn), nr = Ie(Ve), rr = Ie(qn), ir = Ie(Jn), ar = Ie(Fn), or = Ne;
(Kn && or(new Kn(/* @__PURE__ */ new ArrayBuffer(1))) != er || Ve && or(new Ve()) != Yn || qn && or(qn.resolve()) != Zn || Jn && or(new Jn()) != Qn || Fn && or(new Fn()) != $n) && (or = function(e) {
	var t = Ne(e), n = t == Xn ? e.constructor : void 0, r = n ? Ie(n) : "";
	if (r) switch (r) {
		case tr: return er;
		case nr: return Yn;
		case rr: return Zn;
		case ir: return Qn;
		case ar: return $n;
	}
	return t;
});
var sr = or, cr = ze.Uint8Array, lr = "__lodash_hash_undefined__";
// node_modules/lodash-es/_SetCache.js
function ur(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new ct(); ++t < n;) this.add(e[t]);
}
ur.prototype.add = ur.prototype.push = function(e) {
	return this.__data__.set(e, lr), this;
}, ur.prototype.has = function(e) {
	return this.__data__.has(e);
};
// node_modules/lodash-es/_arraySome.js
function dr(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
// node_modules/lodash-es/_cacheHas.js
function fr(e, t) {
	return e.has(t);
}
// node_modules/lodash-es/_equalArrays.js
var pr = 1, mr = 2;
function hr(e, t, n, r, i, a) {
	var o = n & pr, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & mr ? new ur() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!dr(t, function(e, t) {
				if (!fr(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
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
function gr(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
// node_modules/lodash-es/_setToArray.js
function _r(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
// node_modules/lodash-es/_equalByTag.js
var vr = 1, yr = 2, br = "[object Boolean]", xr = "[object Date]", Sr = "[object Error]", Cr = "[object Map]", wr = "[object Number]", Tr = "[object RegExp]", Er = "[object Set]", Dr = "[object String]", Or = "[object Symbol]", kr = "[object ArrayBuffer]", Ar = "[object DataView]", jr = Pe ? Pe.prototype : void 0, Mr = jr ? jr.valueOf : void 0;
function Nr(e, t, n, r, i, a, o) {
	switch (n) {
		case Ar:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case kr: return !(e.byteLength != t.byteLength || !a(new cr(e), new cr(t)));
		case br:
		case xr:
		case wr: return Xe(+e, +t);
		case Sr: return e.name == t.name && e.message == t.message;
		case Tr:
		case Dr: return e == t + "";
		case Cr: var s = gr;
		case Er:
			var c = r & vr;
			if (s ||= _r, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= yr, o.set(e, t);
			var u = hr(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case Or: if (Mr) return Mr.call(e) == Mr.call(t);
	}
	return !1;
}
// node_modules/lodash-es/_equalObjects.js
var Pr = 1, Fr = Object.prototype.hasOwnProperty;
function Ir(e, t, n, r, i, a) {
	var o = n & Pr, s = Gn(e), c = s.length;
	if (c != Gn(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : Fr.call(t, u))) return !1;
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
var Lr = 1, Rr = "[object Arguments]", zr = "[object Array]", Br = "[object Object]", Vr = Object.prototype.hasOwnProperty;
function Hr(e, t, n, r, i, a) {
	var o = Oe(e), s = Oe(t), c = o ? zr : sr(e), l = s ? zr : sr(t);
	c = c == Rr ? Br : c, l = l == Rr ? Br : l;
	var u = c == Br, d = l == Br, f = c == l;
	if (f && Wt(e)) {
		if (!Wt(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new Rn(), o || Tn(e) ? hr(e, t, n, r, i, a) : Nr(e, t, c, n, r, i, a);
	if (!(n & Lr)) {
		var p = u && Vr.call(e, "__wrapped__"), m = d && Vr.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new Rn(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new Rn(), Ir(e, t, n, r, i, a)) : !1;
}
// node_modules/lodash-es/_baseIsEqual.js
function Ur(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !Ze(e) && !Ze(t) ? e !== e && t !== t : Hr(e, t, n, r, Ur, i);
}
// node_modules/lodash-es/_baseIsMatch.js
var Wr = 1, Gr = 2;
function Kr(e, t, n, r) {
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
			var d = new Rn();
			if (r) var f = r(l, u, c, e, t, d);
			if (!(f === void 0 ? Ur(u, l, Wr | Gr, r, d) : f)) return !1;
		}
	}
	return !0;
}
// node_modules/lodash-es/_isStrictComparable.js
function qr(e) {
	return e === e && !Me(e);
}
// node_modules/lodash-es/_getMatchData.js
function Jr(e) {
	for (var t = Pn(e), n = t.length; n--;) {
		var r = t[n], i = e[r];
		t[n] = [
			r,
			i,
			qr(i)
		];
	}
	return t;
}
// node_modules/lodash-es/_matchesStrictComparable.js
function Yr(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
// node_modules/lodash-es/_baseMatches.js
function Xr(e) {
	var t = Jr(e);
	return t.length == 1 && t[0][2] ? Yr(t[0][0], t[0][1]) : function(n) {
		return n === e || Kr(n, e, t);
	};
}
// node_modules/lodash-es/_baseHasIn.js
function Zr(e, t) {
	return e != null && t in Object(e);
}
// node_modules/lodash-es/hasIn.js
function Qr(e, t) {
	return e != null && It(e, t, Zr);
}
// node_modules/lodash-es/_baseMatchesProperty.js
var $r = 1, ei = 2;
function ti(e, t) {
	return Ae(e) && qr(t) ? Yr(We(e), t) : function(n) {
		var r = st(n, e);
		return r === void 0 && r === t ? Qr(n, e) : Ur(t, r, $r | ei);
	};
}
// node_modules/lodash-es/_baseProperty.js
function ni(e) {
	return function(t) {
		return t?.[e];
	};
}
// node_modules/lodash-es/_basePropertyDeep.js
function ri(e) {
	return function(t) {
		return ut(t, e);
	};
}
// node_modules/lodash-es/property.js
function ii(e) {
	return Ae(e) ? ni(We(e)) : ri(e);
}
// node_modules/lodash-es/_baseIteratee.js
function ai(e) {
	return typeof e == "function" ? e : e == null ? Lt : typeof e == "object" ? Oe(e) ? ti(e[0], e[1]) : Xr(e) : ii(e);
}
// node_modules/lodash-es/_createBaseFor.js
function oi(e) {
	return function(t, n, r) {
		for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
			var c = o[e ? s : ++i];
			if (n(a[c], c, a) === !1) break;
		}
		return t;
	};
}
// node_modules/lodash-es/_baseFor.js
var si = oi();
// node_modules/lodash-es/_baseForOwn.js
function ci(e, t) {
	return e && si(e, t, Pn);
}
// node_modules/lodash-es/_createBaseEach.js
function li(e, t) {
	return function(n, r) {
		if (n == null) return n;
		if (!Rt(n)) return e(n, r);
		for (var i = n.length, a = t ? i : -1, o = Object(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
		return n;
	};
}
// node_modules/lodash-es/_baseEach.js
var ui = li(ci);
// node_modules/lodash-es/_baseMap.js
function di(e, t) {
	var n = -1, r = Rt(e) ? Array(e.length) : [];
	return ui(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
// node_modules/lodash-es/_baseSortBy.js
function fi(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
// node_modules/lodash-es/_compareAscending.js
function pi(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = Le(e), o = t !== void 0, s = t === null, c = t === t, l = Le(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
// node_modules/lodash-es/_compareMultiple.js
function mi(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = pi(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
// node_modules/lodash-es/_baseOrderBy.js
function hi(e, t, n) {
	t = t.length ? ke(t, function(e) {
		return Oe(e) ? function(t) {
			return ut(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [Lt];
	var r = -1;
	return t = ke(t, yn(ai)), fi(di(e, function(e, n, i) {
		return {
			criteria: ke(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return mi(e, t, n);
	});
}
// node_modules/lodash-es/orderBy.js
function gi(e, t, n, r) {
	return e == null ? [] : (Oe(t) || (t = t == null ? [] : [t]), n = r ? void 0 : n, Oe(n) || (n = n == null ? [] : [n]), hi(e, t, n));
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/sleep.js
function _i(e) {
	return new Promise((t) => setTimeout(t, e));
}
// node_modules/@sidekick-coder/zenith-kit/dist/components/index.es.js
var vi = Object.create, yi = Object.defineProperty, bi = Object.getOwnPropertyDescriptor, xi = Object.getOwnPropertyNames, Si = Object.getPrototypeOf, Ci = Object.prototype.hasOwnProperty, W = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), wi = (e, t) => {
	let n = {};
	for (var r in e) yi(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || yi(n, Symbol.toStringTag, { value: "Module" }), n;
}, Ti = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = xi(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Ci.call(e, s) && s !== n && yi(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = bi(t, s)) || r.enumerable
	});
	return e;
}, Ei = (e, t, n) => (n = e == null ? {} : vi(Si(e)), Ti(t || !e || !e.__esModule || !Ci.call(e, "default") ? yi(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Di = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, Oi = class {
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
		if (!this.entries.has(t)) throw new Di(`Entry with key "${String(t)}" not found in container.`);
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
}, ki = globalThis.clientContainer || new Oi();
globalThis.clientContainer = ki;
var Ai = class extends Je {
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
}, ji = ki.proxy(Ai);
function Mi(e, t) {
	return v() ? (te(e, t), !0) : !1;
}
function Ni() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return Mi(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function Pi(e) {
	let t = !1, n, r = g(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var Fi = /* @__PURE__ */ new WeakMap(), Ii = (...e) => {
	let t = e[0], n = _()?.proxy ?? v();
	if (n == null && !x()) throw Error("injectLocal must be called in setup");
	return n && Fi.has(n) && t in Fi.get(n) ? Fi.get(n)[t] : S(...e);
}, Li = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var Ri = (e) => e !== void 0, zi = Object.prototype.toString, Bi = (e) => zi.call(e) === "[object Object]", Vi = () => {}, Hi = /* @__PURE__ */ Ui();
function Ui() {
	var e, t;
	return Li && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Wi(...e) {
	if (e.length !== 1) return pe(...e);
	let t = e[0];
	return typeof t == "function" ? ae(m(() => ({
		get: t,
		set: Vi
	}))) : L(t);
}
function Gi(e, t) {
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
var Ki = (e) => e();
function qi(e, t = {}) {
	let n, r, i = Vi, a = (e) => {
		clearTimeout(e), i(), i = Vi;
	}, o;
	return (s) => {
		let c = he(e), l = he(t.maxWait);
		return n && a(n), c <= 0 || l !== void 0 && l <= 0 ? (r &&= (a(r), void 0), Promise.resolve(s())) : new Promise((e, u) => {
			i = t.rejectOnCancel ? u : e, o = s, l && !r && (r = setTimeout(() => {
				n && a(n), r = void 0, e(o());
			}, l)), n = setTimeout(() => {
				r && a(r), r = void 0, e(s());
			}, c);
		});
	};
}
function Ji(e = Ki, t = {}) {
	let { initialState: n = "active" } = t, r = Wi(n === "active");
	function i() {
		r.value = !1;
	}
	function a() {
		r.value = !0;
	}
	return {
		isActive: ae(r),
		pause: i,
		resume: a,
		eventFilter: (...t) => {
			r.value && e(...t);
		}
	};
}
function Yi(e, t) {
	if (typeof e == "number") return e + t;
	let n = e.match(/^-?\d+\.?\d*/)?.[0] || "", r = e.slice(n.length), i = Number.parseFloat(n) + t;
	return Number.isNaN(i) ? e : i + r;
}
function Xi(e) {
	return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function Zi(e) {
	return Array.isArray(e) ? e : [e];
}
function Qi(e) {
	return e || _();
}
function $i(e) {
	if (!Li) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = g(!0), n = r.run(() => e(...a))), Mi(i), n));
}
function ea(e) {
	return C(e) ? I(new Proxy({}, {
		get(t, n, r) {
			return B(Reflect.get(e.value, n, r));
		},
		set(t, n, r) {
			return C(e.value[n]) && !C(r) ? e.value[n].value = r : e.value[n] = r, !0;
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
	})) : I(e);
}
function ta(e) {
	return ea(o(e));
}
function G(e, ...t) {
	let n = t.flat(), r = n[0];
	return ta(() => Object.fromEntries(typeof r == "function" ? Object.entries(me(e)).filter(([e, t]) => !r(he(t), e)) : Object.entries(me(e)).filter((e) => !n.includes(e[0]))));
}
function na(e, t = 1e4) {
	return m((n, r) => {
		let i = he(e), a, o = () => setTimeout(() => {
			i = he(e), r();
		}, he(t));
		return Mi(() => {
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
function ra(e, t, n = {}) {
	let { eventFilter: r = Ki, ...i } = n;
	return H(e, Gi(r, t), i);
}
function ia(e, t, n = {}) {
	let { eventFilter: r, initialState: i = "active", ...a } = n, { eventFilter: o, pause: s, resume: c, isActive: l } = Ji(r, { initialState: i });
	return {
		stop: ra(e, t, {
			...a,
			eventFilter: o
		}),
		pause: s,
		resume: c,
		isActive: l
	};
}
function aa(e, t, ...[n]) {
	let { flush: r = "sync", deep: i = !1, immediate: a = !0, direction: o = "both", transform: s = {} } = n || {}, c = [], l = "ltr" in s && s.ltr || ((e) => e), u = "rtl" in s && s.rtl || ((e) => e);
	return (o === "both" || o === "ltr") && c.push(ia(e, (e) => {
		c.forEach((e) => e.pause()), t.value = l(e), c.forEach((e) => e.resume());
	}, {
		flush: r,
		deep: i,
		immediate: a
	})), (o === "both" || o === "rtl") && c.push(ia(t, (t) => {
		c.forEach((e) => e.pause()), e.value = u(t), c.forEach((e) => e.resume());
	}, {
		flush: r,
		deep: i,
		immediate: a
	})), () => {
		c.forEach((e) => e.stop());
	};
}
function oa(e, t) {
	Qi(t) && ee(e, t);
}
function sa(e, t = !0, n) {
	Qi(n) ? N(e, n) : t ? e() : k(e);
}
function ca(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return ra(e, t, {
		...a,
		eventFilter: qi(r, { maxWait: i })
	});
}
function la(e, t, n) {
	return H(e, t, {
		...n,
		immediate: !0
	});
}
var ua = Li ? window : void 0;
Li && window.document, Li && window.navigator, Li && window.location;
function da(e) {
	let t = he(e);
	return t?.$el ?? t;
}
function fa(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = o(() => {
		let t = Zi(he(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return la(() => [
		n.value?.map((e) => da(e)) ?? [ua].filter((e) => e != null),
		Zi(he(n.value ? e[1] : e[0])),
		Zi(B(n.value ? e[2] : e[1])),
		he(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = Bi(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function pa() {
	let e = ue(!1), t = _();
	return t && N(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function ma(e) {
	let t = pa();
	return o(() => (t.value, !!e()));
}
function ha(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function ga(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = ua, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = ha(t);
	return fa(i, a, (e) => {
		e.repeat && he(s) || c(e) && n(e);
	}, o);
}
var _a = Symbol("vueuse-ssr-width");
/* @__NO_SIDE_EFFECTS__ */
function va() {
	let e = x() ? Ii(_a, null) : null;
	return typeof e == "number" ? e : void 0;
}
function ya(e, t = {}) {
	let { window: n = ua, ssrWidth: r = /* @__PURE__ */ va() } = t, i = /* @__PURE__ */ ma(() => n && "matchMedia" in n && typeof n.matchMedia == "function"), a = ue(typeof r == "number"), s = ue(), c = ue(!1);
	return be(() => {
		a.value ? (a.value = !i.value, c.value = he(e).split(",").some((e) => {
			let t = e.includes("not all"), n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), i = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), a = !!(n || i);
			return n && a && (a = r >= Xi(n[1])), i && a && (a = r <= Xi(i[1])), t ? !a : a;
		})) : i.value && (s.value = n.matchMedia(he(e)), c.value = s.value.matches);
	}), fa(s, "change", (e) => {
		c.value = e.matches;
	}, { passive: !0 }), o(() => c.value);
}
var ba = {
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
	"2xl": 1536
};
function xa(e, t = {}) {
	function n(t, n) {
		let r = he(e[he(t)]);
		return n != null && (r = Yi(r, n)), typeof r == "number" && (r = `${r}px`), r;
	}
	let { window: r = ua, strategy: i = "min-width", ssrWidth: a = /* @__PURE__ */ va() } = t, s = typeof a == "number", c = s ? ue(!1) : { value: !0 };
	s && sa(() => c.value = !!r);
	function l(e, t) {
		return !c.value && s ? e === "min" ? a >= Xi(t) : a <= Xi(t) : r ? r.matchMedia(`(${e}-width: ${t})`).matches : !1;
	}
	let u = (e) => ya(() => `(min-width: ${n(e)})`, t), d = (e) => ya(() => `(max-width: ${n(e)})`, t), f = Object.keys(e).reduce((e, t) => (Object.defineProperty(e, t, {
		get: () => i === "min-width" ? u(t) : d(t),
		enumerable: !0,
		configurable: !0
	}), e), {});
	function p() {
		let t = Object.keys(e).map((e) => [
			e,
			f[e],
			Xi(n(e))
		]).sort((e, t) => e[2] - t[2]);
		return o(() => t.filter(([, e]) => e.value).map(([e]) => e));
	}
	return Object.assign(f, {
		greaterOrEqual: u,
		smallerOrEqual: d,
		greater(e) {
			return ya(() => `(min-width: ${n(e, .1)})`, t);
		},
		smaller(e) {
			return ya(() => `(max-width: ${n(e, -.1)})`, t);
		},
		between(e, r) {
			return ya(() => `(min-width: ${n(e)}) and (max-width: ${n(r, -.1)})`, t);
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
			return o(() => e.value.length === 0 ? "" : e.value.at(i === "min-width" ? -1 : 0));
		}
	});
}
function Sa(e) {
	return JSON.parse(JSON.stringify(e));
}
function Ca(e, t, n = {}) {
	let { window: r = ua, ...i } = n, a, s = /* @__PURE__ */ ma(() => r && "ResizeObserver" in r), c = () => {
		a &&= (a.disconnect(), void 0);
	}, l = H(o(() => {
		let t = he(e);
		return Array.isArray(t) ? t.map((e) => da(e)) : [da(t)];
	}), (e) => {
		if (c(), s.value && r) {
			a = new ResizeObserver(t);
			for (let t of e) t && a.observe(t, i);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), u = () => {
		c(), l();
	};
	return Mi(u), {
		isSupported: s,
		stop: u
	};
}
function wa(e, t, n, r = {}) {
	var i, a;
	let { clone: s = !1, passive: c = !1, eventName: l, deep: u = !1, defaultValue: d, shouldEmit: f } = r, p = _(), m = n || p?.emit || (p == null || (i = p.$emit) == null ? void 0 : i.bind(p)) || (p == null || (a = p.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(p?.proxy)), h = l;
	t ||= "modelValue", h ||= `update:${t.toString()}`;
	let g = (e) => s ? typeof s == "function" ? s(e) : Sa(e) : e, v = () => Ri(e[t]) ? g(e[t]) : d, y = (e) => {
		f ? f(e) && m(h, e) : m(h, e);
	};
	if (c) {
		let n = L(v()), r = !1;
		return H(() => e[t], (e) => {
			r || (r = !0, n.value = g(e), k(() => r = !1));
		}), H(n, (n) => {
			!r && (n !== e[t] || u) && y(n);
		}, { deep: u }), n;
	}
	return o({
		get() {
			return v();
		},
		set(e) {
			y(e);
		}
	});
}
function Ta() {
	return xa(ba);
}
function Ea(e) {
	let t = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/.exec(e);
	if (!t) throw Error("Invalid RGB color format: " + e);
	return {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3])
	};
}
function Da(e) {
	let t = /rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/.exec(e);
	return t ? {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3]),
		a: parseFloat(t[4])
	} : {
		...Ea(e),
		a: 1
	};
}
function Oa(e) {
	let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
	if (!t) throw Error("Invalid HEX color format: " + e);
	return {
		r: parseInt(t[1], 16),
		g: parseInt(t[2], 16),
		b: parseInt(t[3], 16)
	};
}
function ka(e) {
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
function Aa(e, t, n) {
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
function ja(e, t, n) {
	let r = (e) => {
		let t = e.toString(16);
		return t.length === 1 ? "0" + t : t;
	};
	return `#${r(e)}${r(t)}${r(n)}`;
}
function Ma(e) {
	let t = /oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/.exec(e);
	if (!t) throw Error("Invalid OKLCH color format: " + e);
	return {
		l: parseFloat(t[1]),
		c: parseFloat(t[2]),
		h: parseFloat(t[3])
	};
}
function Na(e) {
	let { l: t, c: n, h: r } = Ma(e), i = r * Math.PI / 180, a = n * Math.cos(i), o = n * Math.sin(i), s = t + .3963377774 * a + .2158037573 * o, c = t - .1055613458 * a - .0638541728 * o, l = t - .0894841775 * a - 1.291485548 * o, u = s * s * s, d = c * c * c, f = l * l * l, p = 4.0767416621 * u - 3.3077115913 * d + .2309699292 * f, m = -1.2684380046 * u + 2.6097574011 * d - .3413193965 * f, h = -.0041960863 * u - .7034186147 * d + 1.707614701 * f, g = (e) => e >= .0031308 ? 1.055 * e ** (1 / 2.4) - .055 : 12.92 * e;
	return p = g(p), m = g(m), h = g(h), {
		r: Math.round(Math.max(0, Math.min(1, p)) * 255),
		g: Math.round(Math.max(0, Math.min(1, m)) * 255),
		b: Math.round(Math.max(0, Math.min(1, h)) * 255)
	};
}
function Pa(e, t, n) {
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
function Fa(e) {
	let t = C(e) ? e : L(he(e));
	return o({
		get() {
			return t.value ? t.value.startsWith("#") ? "hex" : /^rgba/.test(t.value) ? "rgba" : /^rgb/.test(t.value) ? "rgb" : /^oklch/.test(t.value) ? "oklch" : /^hsla/.test(t.value) ? "hsla" : /^hsl/.test(t.value) ? "hsl" : "unknown" : null;
		},
		set(e) {
			if (!t.value || !e) return;
			let n = Ia(t).value;
			if (n) {
				if (e === "hex") t.value = ja(n.r, n.g, n.b);
				else if (e === "rgb") t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				else if (e === "rgba") t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				else if (e === "hsl") {
					let e = Aa(n.r, n.g, n.b);
					t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "hsla") {
					let e = Aa(n.r, n.g, n.b);
					t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "oklch") {
					let e = Pa(n.r, n.g, n.b);
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
				}
			}
		}
	});
}
function Ia(e) {
	let t = C(e) ? e : L(he(e)), n = Fa(t);
	return o({
		get() {
			if (!t.value) return null;
			if (n.value === "rgba") {
				let e = Da(t.value);
				return {
					r: e.r,
					g: e.g,
					b: e.b
				};
			}
			return n.value === "rgb" ? Ea(t.value) : n.value === "hex" && t.value.length === 7 ? Oa(t.value) : n.value === "hsl" ? ka(t.value) : n.value === "oklch" ? Na(t.value) : null;
		},
		set() {
			if (t.value) {
				if (n.value === "rgb") {
					let e = Ea(t.value);
					t.value = `rgb(${e.r}, ${e.g}, ${e.b})`;
				}
				if (n.value === "rgba") {
					let e = Da(t.value);
					t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`;
				}
			}
		}
	});
}
function La(e) {
	let t = C(e) ? e : L(he(e)), n = Fa(t), r = Ia(t);
	return o({
		get() {
			return r.value ? n.value === "rgba" ? Da(t.value) : {
				...r.value,
				a: 1
			} : null;
		},
		set(e) {
			e && t.value && (n.value === "rgba" ? t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})` : n.value === "rgb" && (t.value = `rgb(${e.r}, ${e.g}, ${e.b})`));
		}
	});
}
function Ra(e) {
	let t = C(e) ? e : L(he(e)), n = Fa(t), r = Ia(t);
	return o({
		get() {
			return r.value ? Aa(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			if (e && t.value) {
				if (n.value === "hsl") t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hsla") t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hex") {
					let n = ka(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = ja(n.r, n.g, n.b);
				} else if (n.value === "rgba") {
					let n = ka(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				} else if (n.value === "rgb") {
					let n = ka(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				} else if (n.value === "oklch") {
					let n = ka(`hsl(${e.h}, ${e.s}%, ${e.l}%)`), r = Pa(n.r, n.g, n.b);
					t.value = `oklch(${r.l} ${r.c} ${r.h})`;
				}
			}
		}
	});
}
function za(e) {
	let t = C(e) ? e : L(he(e)), n = Fa(t), r = Ia(t);
	return o({
		get() {
			return r.value ? ja(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			e && n.value === "hex" && (t.value = e.startsWith("#") ? e : `#${e}`);
		}
	});
}
function Ba(e) {
	let t = C(e) ? e : L(he(e)), n = Fa(t), r = za(t), i = Ia(t), a = La(t);
	return {
		type: n,
		color: t,
		hex: r,
		rgb: i,
		hsl: Ra(t),
		oklch: o({
			get() {
				return i.value ? Pa(i.value.r, i.value.g, i.value.b) : null;
			},
			set(e) {
				if (!e) return;
				if (n.value === "oklch") {
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
					return;
				}
				let r = Na(`oklch(${e.l} ${e.c} ${e.h})`);
				n.value === "hex" ? t.value = ja(r.r, r.g, r.b) : n.value === "rgb" && (t.value = `rgb(${r.r}, ${r.g}, ${r.b})`);
			}
		}),
		rgba: a
	};
}
var Va = typeof global == "object" && global && global.Object === Object && global, Ha = typeof self == "object" && self && self.Object === Object && self, Ua = Va || Ha || Function("return this")(), Wa = Ua.Symbol, Ga = Object.prototype, Ka = Ga.hasOwnProperty, qa = Ga.toString, Ja = Wa ? Wa.toStringTag : void 0;
function Ya(e) {
	var t = Ka.call(e, Ja), n = e[Ja];
	try {
		e[Ja] = void 0;
		var r = !0;
	} catch {}
	var i = qa.call(e);
	return r && (t ? e[Ja] = n : delete e[Ja]), i;
}
var Xa = Object.prototype.toString;
function Za(e) {
	return Xa.call(e);
}
var Qa = "[object Null]", $a = "[object Undefined]", eo = Wa ? Wa.toStringTag : void 0;
function to(e) {
	return e == null ? e === void 0 ? $a : Qa : eo && eo in Object(e) ? Ya(e) : Za(e);
}
function no(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
var ro = "[object AsyncFunction]", io = "[object Function]", ao = "[object GeneratorFunction]", oo = "[object Proxy]";
function so(e) {
	if (!no(e)) return !1;
	var t = to(e);
	return t == io || t == ao || t == ro || t == oo;
}
var co = Ua["__core-js_shared__"], lo = function() {
	var e = /[^.]+$/.exec(co && co.keys && co.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function uo(e) {
	return !!lo && lo in e;
}
var fo = Function.prototype.toString;
function po(e) {
	if (e != null) {
		try {
			return fo.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var mo = /[\\^$.*+?()[\]{}|]/g, ho = /^\[object .+?Constructor\]$/, go = Function.prototype, _o = Object.prototype, vo = go.toString, yo = _o.hasOwnProperty, bo = RegExp("^" + vo.call(yo).replace(mo, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function xo(e) {
	return !no(e) || uo(e) ? !1 : (so(e) ? bo : ho).test(po(e));
}
function So(e, t) {
	return e?.[t];
}
function Co(e, t) {
	var n = So(e, t);
	return xo(n) ? n : void 0;
}
var wo = function() {
	try {
		var e = Co(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
function To(e, t, n) {
	t == "__proto__" && wo ? wo(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function Eo(e, t) {
	return e === t || e !== e && t !== t;
}
var Do = Object.prototype.hasOwnProperty;
function Oo(e, t, n) {
	var r = e[t];
	(!(Do.call(e, t) && Eo(r, n)) || n === void 0 && !(t in e)) && To(e, t, n);
}
var ko = Array.isArray;
function Ao(e) {
	return typeof e == "object" && !!e;
}
var jo = "[object Symbol]";
function Mo(e) {
	return typeof e == "symbol" || Ao(e) && to(e) == jo;
}
var No = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Po = /^\w*$/;
function Fo(e, t) {
	if (ko(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Mo(e) ? !0 : Po.test(e) || !No.test(e) || t != null && e in Object(t);
}
var Io = Co(Object, "create"), Lo = "__lodash_hash_undefined__", Ro = Object.prototype.hasOwnProperty, zo = Object.prototype.hasOwnProperty, Bo = "__lodash_hash_undefined__";
function Vo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Vo.prototype.clear = function() {
	this.__data__ = Io ? Io(null) : {}, this.size = 0;
}, Vo.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, Vo.prototype.get = function(e) {
	var t = this.__data__;
	if (Io) {
		var n = t[e];
		return n === Lo ? void 0 : n;
	}
	return Ro.call(t, e) ? t[e] : void 0;
}, Vo.prototype.has = function(e) {
	var t = this.__data__;
	return Io ? t[e] !== void 0 : zo.call(t, e);
}, Vo.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = Io && t === void 0 ? Bo : t, this;
};
function Ho(e, t) {
	for (var n = e.length; n--;) if (Eo(e[n][0], t)) return n;
	return -1;
}
var Uo = Array.prototype.splice;
function Wo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Wo.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, Wo.prototype.delete = function(e) {
	var t = this.__data__, n = Ho(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Uo.call(t, n, 1), --this.size, !0);
}, Wo.prototype.get = function(e) {
	var t = this.__data__, n = Ho(t, e);
	return n < 0 ? void 0 : t[n][1];
}, Wo.prototype.has = function(e) {
	return Ho(this.__data__, e) > -1;
}, Wo.prototype.set = function(e, t) {
	var n = this.__data__, r = Ho(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var Go = Co(Ua, "Map");
function Ko(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function qo(e, t) {
	var n = e.__data__;
	return Ko(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function Jo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Jo.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new Vo(),
		map: new (Go || Wo)(),
		string: new Vo()
	};
}, Jo.prototype.delete = function(e) {
	var t = qo(this, e).delete(e);
	return this.size -= +!!t, t;
}, Jo.prototype.get = function(e) {
	return qo(this, e).get(e);
}, Jo.prototype.has = function(e) {
	return qo(this, e).has(e);
}, Jo.prototype.set = function(e, t) {
	var n = qo(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var Yo = "Expected a function";
function Xo(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Yo);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Xo.Cache || Jo)(), n;
}
Xo.Cache = Jo;
var Zo = 500;
function Qo(e) {
	var t = Xo(e, function(e) {
		return n.size === Zo && n.clear(), e;
	}), n = t.cache;
	return t;
}
var $o = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, es = /\\(\\)?/g, ts = Qo(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace($o, function(e, n, r, i) {
		t.push(r ? i.replace(es, "$1") : n || e);
	}), t;
});
function ns(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var rs = 1 / 0, is = Wa ? Wa.prototype : void 0, as = is ? is.toString : void 0;
function os(e) {
	if (typeof e == "string") return e;
	if (ko(e)) return ns(e, os) + "";
	if (Mo(e)) return as ? as.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -rs ? "-0" : t;
}
function ss(e) {
	return e == null ? "" : os(e);
}
function cs(e, t) {
	return ko(e) ? e : Fo(e, t) ? [e] : ts(ss(e));
}
var ls = 0x1fffffffffffff, us = /^(?:0|[1-9]\d*)$/;
function ds(e, t) {
	var n = typeof e;
	return t ??= ls, !!t && (n == "number" || n != "symbol" && us.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var fs = 1 / 0;
function ps(e) {
	if (typeof e == "string" || Mo(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -fs ? "-0" : t;
}
function ms(e, t, n, r) {
	if (!no(e)) return e;
	t = cs(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = ps(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = no(u) ? u : ds(t[i + 1]) ? [] : {});
		}
		Oo(s, c, l), s = s[c];
	}
	return e;
}
function hs(e, t, n) {
	return e == null ? e : ms(e, t, n);
}
function gs(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? gs(i, e, n) : n[e] = i;
	}
	return n;
}
function _s(e, t) {
	t = cs(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[ps(t[n++])];
	return n && n == r ? e : void 0;
}
function vs(e, t, n) {
	var r = e == null ? void 0 : _s(e, t);
	return r === void 0 ? n : r;
}
var ys = Object.prototype.hasOwnProperty;
function bs(e, t) {
	return e != null && ys.call(e, t);
}
var xs = "[object Arguments]";
function Ss(e) {
	return Ao(e) && to(e) == xs;
}
var Cs = Object.prototype, ws = Cs.hasOwnProperty, Ts = Cs.propertyIsEnumerable, Es = Ss(function() {
	return arguments;
}()) ? Ss : function(e) {
	return Ao(e) && ws.call(e, "callee") && !Ts.call(e, "callee");
}, Ds = 0x1fffffffffffff;
function Os(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Ds;
}
function ks(e, t, n) {
	t = cs(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = ps(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Os(i) && ds(o, i) && (ko(e) || Es(e)));
}
function As(e, t) {
	return e != null && ks(e, t, bs);
}
function js(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
function Ms(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function Ns(e, t) {
	return t.length < 2 ? e : _s(e, Ms(t, 0, -1));
}
var Ps = Object.prototype.hasOwnProperty;
function Fs(e, t) {
	t = cs(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = ps(t[n]);
		if (i === "__proto__" && !Ps.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = Ns(e, t);
	return a == null || delete a[ps(js(t))];
}
function Is(e, t) {
	return e == null || Fs(e, t);
}
function Ls(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
function Rs(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? To(n, s, c) : Oo(n, s, c);
	}
	return n;
}
function zs(e) {
	return e;
}
function Bs(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var Vs = Math.max;
function Hs(e, t, n) {
	return t = Vs(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = Vs(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), Bs(e, this, s);
	};
}
function Us(e) {
	return function() {
		return e;
	};
}
var Ws = wo ? function(e, t) {
	return wo(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: Us(t),
		writable: !0
	});
} : zs, Gs = 800, Ks = 16, qs = Date.now;
function Js(e) {
	var t = 0, n = 0;
	return function() {
		var r = qs(), i = Ks - (r - n);
		if (n = r, i > 0) {
			if (++t >= Gs) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
var Ys = Js(Ws);
function Xs(e, t) {
	return Ys(Hs(e, t, zs), e + "");
}
function Zs(e) {
	return e != null && Os(e.length) && !so(e);
}
function Qs(e, t, n) {
	if (!no(n)) return !1;
	var r = typeof t;
	return (r == "number" ? Zs(n) && ds(t, n.length) : r == "string" && t in n) ? Eo(n[t], e) : !1;
}
function $s(e) {
	return Xs(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && Qs(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
function ec(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
function tc() {
	return !1;
}
var nc = typeof exports == "object" && exports && !exports.nodeType && exports, rc = nc && typeof module == "object" && module && !module.nodeType && module, ic = rc && rc.exports === nc ? Ua.Buffer : void 0, ac = (ic ? ic.isBuffer : void 0) || tc, oc = "[object Arguments]", sc = "[object Array]", cc = "[object Boolean]", lc = "[object Date]", uc = "[object Error]", dc = "[object Function]", fc = "[object Map]", pc = "[object Number]", mc = "[object Object]", hc = "[object RegExp]", gc = "[object Set]", _c = "[object String]", vc = "[object WeakMap]", yc = "[object ArrayBuffer]", bc = "[object DataView]", xc = "[object Float32Array]", Sc = "[object Float64Array]", Cc = "[object Int8Array]", wc = "[object Int16Array]", Tc = "[object Int32Array]", Ec = "[object Uint8Array]", Dc = "[object Uint8ClampedArray]", Oc = "[object Uint16Array]", kc = "[object Uint32Array]", Ac = {};
Ac[xc] = Ac[Sc] = Ac[Cc] = Ac[wc] = Ac[Tc] = Ac[Ec] = Ac[Dc] = Ac[Oc] = Ac[kc] = !0, Ac[oc] = Ac[sc] = Ac[yc] = Ac[cc] = Ac[bc] = Ac[lc] = Ac[uc] = Ac[dc] = Ac[fc] = Ac[pc] = Ac[mc] = Ac[hc] = Ac[gc] = Ac[_c] = Ac[vc] = !1;
function jc(e) {
	return Ao(e) && Os(e.length) && !!Ac[to(e)];
}
function Mc(e) {
	return function(t) {
		return e(t);
	};
}
var Nc = typeof exports == "object" && exports && !exports.nodeType && exports, Pc = Nc && typeof module == "object" && module && !module.nodeType && module, Fc = Pc && Pc.exports === Nc && Va.process, Ic = function() {
	try {
		return Pc && Pc.require && Pc.require("util").types || Fc && Fc.binding && Fc.binding("util");
	} catch {}
}(), Lc = Ic && Ic.isTypedArray, Rc = Lc ? Mc(Lc) : jc, zc = Object.prototype.hasOwnProperty;
function Bc(e, t) {
	var n = ko(e), r = !n && Es(e), i = !n && !r && ac(e), a = !n && !r && !i && Rc(e), o = n || r || i || a, s = o ? ec(e.length, String) : [], c = s.length;
	for (var l in e) (t || zc.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || ds(l, c))) && s.push(l);
	return s;
}
var Vc = Object.prototype;
function Hc(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Vc);
}
function Uc(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var Wc = Uc(Object.keys, Object), Gc = Object.prototype.hasOwnProperty;
function Kc(e) {
	if (!Hc(e)) return Wc(e);
	var t = [];
	for (var n in Object(e)) Gc.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function qc(e) {
	return Zs(e) ? Bc(e) : Kc(e);
}
var Jc = $s(function(e, t, n, r) {
	Rs(t, qc(t), e, r);
}), Yc = Uc(Object.getPrototypeOf, Object), Xc = "[object Object]", Zc = Function.prototype, Qc = Object.prototype, $c = Zc.toString, el = Qc.hasOwnProperty, tl = $c.call(Object);
function nl(e) {
	if (!Ao(e) || to(e) != Xc) return !1;
	var t = Yc(e);
	if (t === null) return !0;
	var n = el.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && $c.call(n) == tl;
}
var rl = "[object DOMException]", il = "[object Error]";
function al(e) {
	if (!Ao(e)) return !1;
	var t = to(e);
	return t == il || t == rl || typeof e.message == "string" && typeof e.name == "string" && !nl(e);
}
var ol = Xs(function(e, t) {
	try {
		return Bs(e, void 0, t);
	} catch (e) {
		return al(e) ? e : Error(e);
	}
});
function sl(e, t) {
	return ns(t, function(t) {
		return e[t];
	});
}
var cl = Object.prototype, ll = cl.hasOwnProperty;
function ul(e, t, n, r) {
	return e === void 0 || Eo(e, cl[n]) && !ll.call(r, n) ? t : e;
}
var dl = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function fl(e) {
	return "\\" + dl[e];
}
var pl = /<%=([\s\S]+?)%>/g;
function ml(e) {
	return function(t) {
		return e?.[t];
	};
}
var hl = ml({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), gl = /[&<>"']/g, _l = RegExp(gl.source);
function vl(e) {
	return e = ss(e), e && _l.test(e) ? e.replace(gl, hl) : e;
}
var yl = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: pl,
	variable: "",
	imports: { _: { escape: vl } }
}, bl = "Invalid `variable` option passed into `_.template`", xl = "Invalid `imports` option passed into `_.template`", Sl = /\b__p \+= '';/g, Cl = /\b(__p \+=) '' \+/g, wl = /(__e\(.*?\)|\b__t\)) \+\n'';/g, Tl = /[()=,{}\[\]\/\s]/, El = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, Dl = /($^)/, Ol = /['\n\r\u2028\u2029\\]/g, kl = Object.prototype.hasOwnProperty;
function Al(e, t, n) {
	var r = yl.imports._.templateSettings || yl;
	n && Qs(e, t, n) && (t = void 0), e = ss(e), t = Jc({}, t, r, ul);
	var i = Jc({}, t.imports, r.imports, ul), a = qc(i), o = sl(i, a);
	Ls(a, function(e) {
		if (Tl.test(e)) throw Error(xl);
	});
	var s, c, l = 0, u = t.interpolate || Dl, d = "__p += '", f = RegExp((t.escape || Dl).source + "|" + u.source + "|" + (u === pl ? El : Dl).source + "|" + (t.evaluate || Dl).source + "|$", "g"), p = kl.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(Ol, fl), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = kl.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (Tl.test(m)) throw Error(bl);
	d = (c ? d.replace(Sl, "") : d).replace(Cl, "$1").replace(wl, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = ol(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, al(h)) throw h;
	return h;
}
var jl = class {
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
		return typeof r != "object" || Array.isArray(r) ? !1 : As(r, e.substring(t.length + 1));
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
		return typeof a != "object" || Array.isArray(a) ? t : vs(a, e.substring(r.length + 1), t);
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
		(typeof i != "object" || Array.isArray(i)) && (i = {}), hs(i, e.substring(r.length + 1), t), this.entries.set(r, {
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
		n && (typeof n != "object" || Array.isArray(n) || (Is(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return gs(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return Al(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new Di(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(gs(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
};
ki.proxy(jl);
function Ml(e, t) {
	let n = ki.get("state") || {}, r = n[e];
	!r && t?.default !== void 0 && (r = t.default()), r && t?.transform && (r = t.transform(r));
	let i = L(r), a = (t) => {
		n[e] = t, ki.set("state", n);
	};
	return H(i, a, { deep: !0 }), o({
		get: () => i.value,
		set: (e) => {
			i.value = e, a(e);
		}
	});
}
var Nl = /* @__PURE__ */ W(((e, t) => {
	t.exports = TypeError;
})), Pl = /* @__PURE__ */ W(((e, t) => {
	t.exports = {};
})), Fl = /* @__PURE__ */ W(((e, t) => {
	var n = typeof Map == "function" && Map.prototype, r = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, i = n && r && typeof r.get == "function" ? r.get : null, a = n && Map.prototype.forEach, o = typeof Set == "function" && Set.prototype, s = Object.getOwnPropertyDescriptor && o ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, c = o && s && typeof s.get == "function" ? s.get : null, l = o && Set.prototype.forEach, u = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap.prototype.has : null, d = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet.prototype.has : null, f = typeof WeakRef == "function" && WeakRef.prototype ? WeakRef.prototype.deref : null, p = Boolean.prototype.valueOf, m = Object.prototype.toString, h = Function.prototype.toString, g = String.prototype.match, _ = String.prototype.slice, v = String.prototype.replace, y = String.prototype.toUpperCase, b = String.prototype.toLowerCase, x = RegExp.prototype.test, S = Array.prototype.concat, C = Array.prototype.join, w = Array.prototype.slice, T = Math.floor, E = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, D = Object.getOwnPropertySymbols, O = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null, k = typeof Symbol == "function" && typeof Symbol.iterator == "object", A = typeof Symbol == "function" && Symbol.toStringTag ? Symbol.toStringTag : null, j = Object.prototype.propertyIsEnumerable, M = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
		return e.__proto__;
	} : null);
	function ee(e, t) {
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
	var N = Pl(), te = N.custom, P = ue(te) ? te : null, ne = {
		__proto__: null,
		double: "\"",
		single: "'"
	}, re = {
		__proto__: null,
		double: /(["\\])/g,
		single: /(['\\])/g
	};
	t.exports = function e(t, n, r, o) {
		var s = n || {};
		if (fe(s, "quoteStyle") && !fe(ne, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (fe(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !fe(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (fe(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (fe(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return H(t, s);
		if (typeof t == "number") {
			if (t === 0) return 1e400 / t > 0 ? "0" : "-0";
			var f = String(t);
			return d ? ee(t, f) : f;
		}
		if (typeof t == "bigint") {
			var m = String(t) + "n";
			return d ? ee(t, m) : m;
		}
		var h = s.depth === void 0 ? 5 : s.depth;
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return ae(t) ? "[Array]" : "[Object]";
		var g = we(s, r);
		if (o === void 0) o = [];
		else if (he(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return fe(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !oe(t)) {
			var x = me(t), T = Ee(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (ue(t)) {
			var D = k ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : O.call(t);
			return typeof t == "object" && !k ? xe(D) : D;
		}
		if (ye(t)) {
			for (var te = "<" + b.call(String(t.nodeName)), re = t.attributes || [], I = 0; I < re.length; I++) te += " " + re[I].name + "=" + F(ie(re[I].value), "double", s);
			return te += ">", t.childNodes && t.childNodes.length && (te += "..."), te += "</" + b.call(String(t.nodeName)) + ">", te;
		}
		if (ae(t)) {
			if (t.length === 0) return "[]";
			var de = Ee(t, y);
			return g && !U(de) ? "[" + Te(de, g) + "]" : "[ " + C.call(de, ", ") + " ]";
		}
		if (R(t)) {
			var be = Ee(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !j.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), be), ", ") + " }" : be.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(be, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (P && typeof t[P] == "function" && N) return N(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (ge(t)) {
			var De = [];
			return a && a.call(t, function(e, n) {
				De.push(y(n, t, !0) + " => " + y(e, t));
			}), Ce("Map", i.call(t), De, g);
		}
		if (V(t)) {
			var Oe = [];
			return l && l.call(t, function(e) {
				Oe.push(y(e, t));
			}), Ce("Set", c.call(t), Oe, g);
		}
		if (B(t)) return Se("WeakMap");
		if (ve(t)) return Se("WeakSet");
		if (_e(t)) return Se("WeakRef");
		if (ce(t)) return xe(y(Number(t)));
		if (z(t)) return xe(y(E.call(t)));
		if (le(t)) return xe(p.call(t));
		if (se(t)) return xe(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!L(t) && !oe(t)) {
			var ke = Ee(t, y), Ae = M ? M(t) === Object.prototype : t instanceof Object || t.constructor === Object, je = t instanceof Object ? "" : "null prototype", Me = !Ae && A && Object(t) === t && A in t ? _.call(pe(t), 8, -1) : je ? "Object" : "", Ne = (Ae || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (Me || je ? "[" + C.call(S.call([], Me || [], je || []), ": ") + "] " : "");
			return ke.length === 0 ? Ne + "{}" : g ? Ne + "{" + Te(ke, g) + "}" : Ne + "{ " + C.call(ke, ", ") + " }";
		}
		return String(t);
	};
	function F(e, t, n) {
		var r = ne[n.quoteStyle || t];
		return r + e + r;
	}
	function ie(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function I(e) {
		return !A || !(typeof e == "object" && (A in e || e[A] !== void 0));
	}
	function ae(e) {
		return pe(e) === "[object Array]" && I(e);
	}
	function L(e) {
		return pe(e) === "[object Date]" && I(e);
	}
	function oe(e) {
		return pe(e) === "[object RegExp]" && I(e);
	}
	function R(e) {
		return pe(e) === "[object Error]" && I(e);
	}
	function se(e) {
		return pe(e) === "[object String]" && I(e);
	}
	function ce(e) {
		return pe(e) === "[object Number]" && I(e);
	}
	function le(e) {
		return pe(e) === "[object Boolean]" && I(e);
	}
	function ue(e) {
		if (k) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !O) return !1;
		try {
			return O.call(e), !0;
		} catch {}
		return !1;
	}
	function z(e) {
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	var de = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function fe(e, t) {
		return de.call(e, t);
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
	function B(e) {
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
	function _e(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function V(e) {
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
	function ve(e) {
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
	function H(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return H(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = re[t.quoteStyle || "single"];
		return i.lastIndex = 0, F(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, be), "single", t);
	}
	function be(e) {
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
	function U(e) {
		for (var t = 0; t < e.length; t++) if (he(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function we(e, t) {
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
		var n = ae(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = fe(e, i) ? t(e[i], e) : "";
		}
		var a = typeof D == "function" ? D(e) : [], o;
		if (k) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) fe(e, c) && (n && String(Number(c)) === c && c < e.length || k && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof D == "function") for (var l = 0; l < a.length; l++) j.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), Il = /* @__PURE__ */ W(((e, t) => {
	var n = Fl(), r = Nl(), i = function(e, t, n) {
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
})), Ll = /* @__PURE__ */ W(((e, t) => {
	t.exports = Object;
})), Rl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Error;
})), zl = /* @__PURE__ */ W(((e, t) => {
	t.exports = EvalError;
})), Bl = /* @__PURE__ */ W(((e, t) => {
	t.exports = RangeError;
})), Vl = /* @__PURE__ */ W(((e, t) => {
	t.exports = ReferenceError;
})), Hl = /* @__PURE__ */ W(((e, t) => {
	t.exports = SyntaxError;
})), Ul = /* @__PURE__ */ W(((e, t) => {
	t.exports = URIError;
})), Wl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.abs;
})), Gl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.floor;
})), Kl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.max;
})), ql = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.min;
})), Jl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.pow;
})), Yl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.round;
})), Xl = /* @__PURE__ */ W(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), Zl = /* @__PURE__ */ W(((e, t) => {
	var n = Xl();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), Ql = /* @__PURE__ */ W(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), $l = /* @__PURE__ */ W(((e, t) => {
	var n = Ql();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), eu = /* @__PURE__ */ W(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), tu = /* @__PURE__ */ W(((e, t) => {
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
})), nu = /* @__PURE__ */ W(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = tu();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), ru = /* @__PURE__ */ W(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), iu = /* @__PURE__ */ W(((e, t) => {
	t.exports = Ll().getPrototypeOf || null;
})), au = /* @__PURE__ */ W(((e, t) => {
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
})), ou = /* @__PURE__ */ W(((e, t) => {
	var n = au();
	t.exports = Function.prototype.bind || n;
})), su = /* @__PURE__ */ W(((e, t) => {
	t.exports = Function.prototype.call;
})), cu = /* @__PURE__ */ W(((e, t) => {
	t.exports = Function.prototype.apply;
})), lu = /* @__PURE__ */ W(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), uu = /* @__PURE__ */ W(((e, t) => {
	var n = ou(), r = cu(), i = su();
	t.exports = lu() || n.call(i, r);
})), du = /* @__PURE__ */ W(((e, t) => {
	var n = ou(), r = Nl(), i = su(), a = uu();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), fu = /* @__PURE__ */ W(((e, t) => {
	var n = du(), r = $l(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), pu = /* @__PURE__ */ W(((e, t) => {
	var n = ru(), r = iu(), i = fu();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), mu = /* @__PURE__ */ W(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = ou().call(n, r);
})), hu = /* @__PURE__ */ W(((e, t) => {
	var n, r = Ll(), i = Rl(), a = zl(), o = Bl(), s = Vl(), c = Hl(), l = Nl(), u = Ul(), d = Wl(), f = Gl(), p = Kl(), m = ql(), h = Jl(), g = Yl(), _ = Zl(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = $l(), x = eu(), S = function() {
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
	}() : S, w = nu()(), T = pu(), E = iu(), D = ru(), O = cu(), k = su(), A = {}, j = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), M = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": A,
		"%AsyncGenerator%": A,
		"%AsyncGeneratorFunction%": A,
		"%AsyncIteratorPrototype%": A,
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
		"%GeneratorFunction%": A,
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
		"%TypedArray%": j,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": k,
		"%Function.prototype.apply%": O,
		"%Object.defineProperty%": x,
		"%Object.getPrototypeOf%": E,
		"%Math.abs%": d,
		"%Math.floor%": f,
		"%Math.max%": p,
		"%Math.min%": m,
		"%Math.pow%": h,
		"%Math.round%": g,
		"%Math.sign%": _,
		"%Reflect.getPrototypeOf%": D
	};
	if (T) try {
		null.error;
	} catch (e) {
		M["%Error.prototype%"] = T(T(e));
	}
	var ee = function e(t) {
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
		return M[t] = n, n;
	}, N = {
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
	}, te = ou(), P = mu(), ne = te.call(k, Array.prototype.concat), re = te.call(O, Array.prototype.splice), F = te.call(k, String.prototype.replace), ie = te.call(k, String.prototype.slice), I = te.call(k, RegExp.prototype.exec), ae = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, L = /\\(\\)?/g, oe = function(e) {
		var t = ie(e, 0, 1), n = ie(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return F(e, ae, function(e, t, n, i) {
			r[r.length] = n ? F(i, L, "$1") : t || e;
		}), r;
	}, R = function(e, t) {
		var n = e, r;
		if (P(N, n) && (r = N[n], n = "%" + r[0] + "%"), P(M, n)) {
			var i = M[n];
			if (i === A && (i = ee(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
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
		if (I(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = oe(e), r = n.length > 0 ? n[0] : "", i = R("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], re(n, ne([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = ie(p, 0, 1), h = ie(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", P(M, a)) o = M[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = P(o, p), o = o[p];
				f && !s && (M[a] = o);
			}
		}
		return o;
	};
})), gu = /* @__PURE__ */ W(((e, t) => {
	var n = hu(), r = du(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), _u = /* @__PURE__ */ W(((e, t) => {
	var n = hu(), r = gu(), i = Fl(), a = Nl(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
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
})), vu = /* @__PURE__ */ W(((e, t) => {
	var n = hu(), r = gu(), i = Fl(), a = _u(), o = Nl(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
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
})), yu = /* @__PURE__ */ W(((e, t) => {
	var n = Nl(), r = Fl(), i = Il(), a = _u(), o = vu() || a || i;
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
})), bu = /* @__PURE__ */ W(((e, t) => {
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
})), xu = /* @__PURE__ */ W(((e, t) => {
	var n = bu(), r = yu(), i = eu(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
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
		var D = t;
		if (o(t) && !o(n) && (D = v(t, r), m(t) && p(D, t.length - 1)), o(t) && o(n)) {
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
		}, D);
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
	}, E = typeof Symbol == "function" && typeof Symbol.toPrimitive == "symbol", D = Array.prototype.join, O = Array.prototype.toString, k = Object.prototype.toString, A = function e(t, n) {
		if (!t || typeof t != "object" && typeof t != "function" || E && t[Symbol.toPrimitive] != null) return t;
		if (o(t) && t.toString === O && t.join === D) {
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
		return k.call(t);
	}, j = 1024;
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
			if (typeof e == "symbol" ? o = Symbol.prototype.toString.call(e) : typeof e != "string" && (o = String(A(e))), r === "iso-8859-1") return escape(o).replace(/%u[0-9a-f]{4}/gi, function(e) {
				return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
			}).replace(/\+/g, "%2B");
			for (var s = "", c = 0; c < o.length; c += j) {
				var l = o.length >= j ? o.slice(c, c + j) : o;
				if (c + j < o.length) {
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
		toCoercible: A
	};
})), Su = /* @__PURE__ */ W(((e, t) => {
	var n = yu(), r = xu(), i = bu(), a = Object.prototype.hasOwnProperty, o = {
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
	}, m = {}, h = function e(t, i, a, o, c, u, d, h, g, _, v, y, b, x, S, C, w, T, E, D) {
		var O = t;
		if (D > E) throw RangeError("Input depth exceeded depth option of " + E);
		for (var k = T, A = 0, j = !1; (k = k.get(m)) !== void 0 && !j;) {
			var M = k.get(t);
			if (A += 1, M !== void 0) {
				if (M === A) throw RangeError("Cyclic object value");
				j = !0;
			}
			k.get(m) === void 0 && (A = 0);
		}
		if (O = typeof _ == "function" ? _(i, O) : O, O instanceof Date ? O = b(O) : a === "comma" && s(O) && (O = r.maybeMap(O, function(e) {
			return e instanceof Date ? b(e) : e;
		})), O === null) {
			if (u) return S(g && !C ? g(i, f.encoder, w, "key", x) : i);
			O = "";
		}
		if (p(O) || r.isBuffer(O)) return g ? [S(C ? i : g(i, f.encoder, w, "key", x)) + "=" + S(g(O, f.encoder, w, "value", x))] : [S(i) + "=" + S(String(O))];
		var ee = [];
		if (O === void 0) return ee;
		var N;
		if (a === "comma" && s(O)) C && g && (O = r.maybeMap(O, function(e) {
			return e == null ? e : g(e, f.encoder, w, "value", x);
		})), N = [{ value: O.length > 0 ? r.toCoercible(O).join(",") || null : void 0 }];
		else if (s(_)) N = _;
		else {
			var te = Object.keys(O);
			N = v ? te.sort(v) : te;
		}
		var P = String(i), ne = o && s(O) && O.length === 1 ? P + "[]" : P;
		if (c && s(O) && O.length === 0 && Object.keys(O).length === 0) return S(g && !C ? g(ne, f.encoder, w, "key", x) : ne) + "[]";
		for (var re = 0; re < N.length; ++re) {
			var F = N[re], ie = typeof F == "object" && F && F.value !== void 0 ? F.value : O[F];
			if (!(d && ie === null)) {
				var I = y && h ? String(F).replace(/\./g, "%2E") : String(F), ae = s(O) ? typeof a == "function" ? a(ne, I) : ne : ne + (y ? "." + I : "[" + I + "]");
				T.set(t, A);
				var L = n();
				L.set(m, T), l(ee, e(ie, ae, a, o, c, u, d, h, a === "comma" && C && s(O) ? null : g, _, v, y, b, x, S, C, w, L, E, D + 1));
			}
		}
		return ee;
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
})), Cu = /* @__PURE__ */ W(((e, t) => {
	var n = yu(), r = xu(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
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
})), wu = /* @__PURE__ */ Ei((/* @__PURE__ */ W(((e, t) => {
	var n = Su(), r = Cu();
	t.exports = {
		formats: bu(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function Tu(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
Tu.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Eu = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, Du = ki.proxy(Eu), Ou = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && Du.error(t.message), t;
		}
		return Du.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = wu.default.stringify(t, { arrayFormat: "brackets" });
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
		return Tu(() => this.fetch(e, t));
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
}, ku = ki.proxy(Ou), Au = class e {
	static __container_entry_key = "LoggerService";
	level = "info";
	disabled = !1;
	meta = {};
	constructor(e) {
		this.level = e?.level || this.level, this.disabled = e?.disabled || this.disabled, this.meta = e?.meta || this.meta;
	}
	static LEVELS = [
		"error",
		"warn",
		"info",
		"verbose",
		"debug",
		"silly"
	];
	static disabled() {
		return new e({ disabled: !0 });
	}
	setMeta(e) {
		return this.meta = e, this;
	}
	setLevel(e) {
		return this.level = e, this;
	}
	isEnabled(e) {
		if (this.disabled) return !1;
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
		return new e({
			label: t.label || this.meta.label,
			level: t.level || this.level,
			disabled: t.disabled || this.disabled,
			meta: {
				...this.meta,
				...t.meta
			}
		});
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
function ju(e, t, n, r) {
	var i = -1, a = e == null ? 0 : e.length;
	for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
	return n;
}
var Mu = ml({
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
}), Nu = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g, Pu = RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", "g");
function Fu(e) {
	return e = ss(e), e && e.replace(Nu, Mu).replace(Pu, "");
}
var Iu = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
function Lu(e) {
	return e.match(Iu) || [];
}
var Ru = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
function zu(e) {
	return Ru.test(e);
}
var Bu = "\\ud800-\\udfff", Vu = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", Hu = "\\u2700-\\u27bf", Uu = "a-z\\xdf-\\xf6\\xf8-\\xff", Wu = "\\xac\\xb1\\xd7\\xf7", Gu = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", Ku = "\\u2000-\\u206f", qu = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", Ju = "A-Z\\xc0-\\xd6\\xd8-\\xde", Yu = "\\ufe0e\\ufe0f", Xu = Wu + Gu + Ku + qu, Zu = "['’]", Qu = "[" + Xu + "]", $u = "[" + Vu + "]", ed = "\\d+", td = "[" + Hu + "]", nd = "[" + Uu + "]", rd = "[^" + Bu + Xu + ed + Hu + Uu + Ju + "]", id = "(?:" + $u + "|\\ud83c[\\udffb-\\udfff])", ad = "[^" + Bu + "]", od = "(?:\\ud83c[\\udde6-\\uddff]){2}", sd = "[\\ud800-\\udbff][\\udc00-\\udfff]", cd = "[" + Ju + "]", ld = "\\u200d", ud = "(?:" + nd + "|" + rd + ")", dd = "(?:" + cd + "|" + rd + ")", fd = "(?:" + Zu + "(?:d|ll|m|re|s|t|ve))?", pd = "(?:" + Zu + "(?:D|LL|M|RE|S|T|VE))?", md = id + "?", hd = "[" + Yu + "]?", gd = "(?:" + ld + "(?:" + [
	ad,
	od,
	sd
].join("|") + ")" + hd + md + ")*", _d = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", vd = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", yd = hd + md + gd, bd = "(?:" + [
	td,
	od,
	sd
].join("|") + ")" + yd, xd = RegExp([
	cd + "?" + nd + "+" + fd + "(?=" + [
		Qu,
		cd,
		"$"
	].join("|") + ")",
	dd + "+" + pd + "(?=" + [
		Qu,
		cd + ud,
		"$"
	].join("|") + ")",
	cd + "?" + ud + "+" + fd,
	cd + "+" + pd,
	vd,
	_d,
	ed,
	bd
].join("|"), "g");
function Sd(e) {
	return e.match(xd) || [];
}
function Cd(e, t, n) {
	return e = ss(e), t = n ? void 0 : t, t === void 0 ? zu(e) ? Sd(e) : Lu(e) : e.match(t) || [];
}
var wd = RegExp("['’]", "g");
function Td(e) {
	return function(t) {
		return ju(Cd(Fu(t).replace(wd, "")), e, "");
	};
}
var Ed = Td(function(e, t, n) {
	return e + (n ? "-" : "") + t.toLowerCase();
}), Dd = Object.prototype.hasOwnProperty, Od = Array.isArray, kd = /* @__PURE__ */ new WeakMap(), Ad = function(e, t) {
	return kd.set(e, t), e;
};
function jd(e) {
	return kd.has(e);
}
var Md = function(e) {
	return kd.get(e);
}, Nd = function(e, t) {
	kd.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Pd = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (Od(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, Fd = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, Id = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (Od(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (jd(t)) {
				var i = Md(t) + 1;
				t[i] = n, Nd(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Dd.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (jd(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return Ad(o, Md(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return Od(t) && !Od(n) && (l = Fd(t, r)), Od(t) && Od(n) ? (n.forEach(function(n, i) {
		if (Dd.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Dd.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, jd(n) && !jd(t) && Ad(t, Md(n)), jd(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > Md(t) && Nd(t, e);
		}
		return t;
	}, l);
}, Ld = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, Rd = function(e) {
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
	return Pd(t), e;
}, zd = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, Bd = function(e, t, n, r) {
	if (jd(e)) {
		var i = Md(e) + 1;
		return e[i] = t, Nd(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? Ad(Fd(a, { plainObjects: r }), a.length - 1) : a;
}, Vd = function(e, t) {
	if (Od(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, Hd = Object.prototype.hasOwnProperty, Ud = Array.isArray, Wd = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: Ld,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, Gd = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, Kd = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, Wd.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), Wd.decoder, "key"), c = Vd(Gd(e.slice(i + 1), t), function(e) {
			return t.decoder(e, Wd.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = Ud(c) ? [c] : c), t.comma && Ud(c) && c.length > t.arrayLimit && (c = Bd([], c, t.arrayLimit, t.plainObjects));
		let l = Hd.call(n, s);
		l && t.duplicates === "combine" ? n[s] = Bd(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, qd = function(e, t, n, r) {
	let i = r ? t : Gd(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = jd(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : Bd([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, Ad(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, Jd = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && Hd.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && Hd.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), qd(l, t, n, r);
}, Yd = function(e) {
	if (!e) return Wd;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? Wd.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || Wd.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : Wd.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : Wd.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : Wd.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : Wd.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : Wd.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : Wd.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : Wd.decoder,
		delimiter: typeof e.delimiter == "string" || zd(e.delimiter) ? e.delimiter : Wd.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : Wd.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : Wd.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : Wd.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : Wd.strictNullHandling
	};
};
function Xd(e, t) {
	let n = Yd(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? Kd(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = Jd(o, r[o], n, typeof e == "string");
		i = Id(i, s, n);
	}
	return n.allowSparse === !0 ? i : Rd(i);
}
var Zd = /* @__PURE__ */ wi({
	BASE64_REGEX: () => Uf,
	BIC_REGEX: () => Wf,
	CUID2_REGEX: () => Gf,
	DECIMAL_REGEX: () => Kf,
	DIGITS_REGEX: () => qf,
	DOMAIN_REGEX: () => Jf,
	EMAIL_REGEX: () => Yf,
	EMOJI_REGEX: () => Xf,
	HEXADECIMAL_REGEX: () => Zf,
	HEX_COLOR_REGEX: () => Qf,
	IMEI_REGEX: () => $f,
	IPV4_REGEX: () => ep,
	IPV6_REGEX: () => tp,
	IP_REGEX: () => np,
	ISO_DATE_REGEX: () => rp,
	ISO_DATE_TIME_REGEX: () => ip,
	ISO_DATE_TIME_SECOND_REGEX: () => ap,
	ISO_TIMESTAMP_REGEX: () => cp,
	ISO_TIME_REGEX: () => op,
	ISO_TIME_SECOND_REGEX: () => sp,
	ISO_WEEK_REGEX: () => lp,
	ISRC_REGEX: () => dp,
	JWS_COMPACT_REGEX: () => up,
	KSUID_REGEX: () => fp,
	MAC48_REGEX: () => pp,
	MAC64_REGEX: () => mp,
	MAC_REGEX: () => hp,
	NANO_ID_REGEX: () => gp,
	OCTAL_REGEX: () => _p,
	RFC_EMAIL_REGEX: () => vp,
	SLUG_REGEX: () => yp,
	ULID_REGEX: () => bp,
	UUID_REGEX: () => xp,
	ValiError: () => Rf,
	_addIssue: () => K,
	_cloneDataset: () => _f,
	_formatCase: () => vf,
	_getByteCount: () => bf,
	_getCodePointCount: () => xf,
	_getGraphemeCount: () => Cf,
	_getLastMetadata: () => wf,
	_getWordCount: () => Ef,
	_isLuhnAlgo: () => Of,
	_isSameValueZero: () => kf,
	_isValidObjectKey: () => Af,
	_isValueMatch: () => jf,
	_joinExpects: () => Mf,
	_standardSchema: () => q,
	_stringify: () => gf,
	any: () => Og,
	args: () => Bf,
	argsAsync: () => Vf,
	array: () => kg,
	arrayAsync: () => Ag,
	assert: () => sg,
	awaitAsync: () => Hf,
	base64: () => Sp,
	bic: () => Cp,
	bigint: () => jg,
	blob: () => Mg,
	boolean: () => Ng,
	brand: () => wp,
	bytes: () => Tp,
	cache: () => lg,
	cacheAsync: () => ug,
	check: () => Ep,
	checkAsync: () => Dp,
	checkItems: () => Op,
	checkItemsAsync: () => kp,
	codePoints: () => Ap,
	config: () => dg,
	creditCard: () => Pp,
	cuid2: () => Fp,
	custom: () => Pg,
	customAsync: () => Fg,
	date: () => Ig,
	decimal: () => Ip,
	deleteGlobalConfig: () => nf,
	deleteGlobalMessage: () => sf,
	deleteSchemaMessage: () => df,
	deleteSpecificMessage: () => hf,
	description: () => Lp,
	digits: () => Rp,
	domain: () => zp,
	email: () => Bp,
	emoji: () => Vp,
	empty: () => Hp,
	endsWith: () => Up,
	entries: () => Wp,
	entriesFromList: () => Nf,
	entriesFromObjects: () => Pf,
	enum: () => Lg,
	enum_: () => Lg,
	everyItem: () => Gp,
	exactOptional: () => Rg,
	exactOptionalAsync: () => zg,
	examples: () => Kp,
	excludes: () => qp,
	fallback: () => pg,
	fallbackAsync: () => mg,
	file: () => Bg,
	filterItems: () => Jp,
	findItem: () => Yp,
	finite: () => Xp,
	flatten: () => hg,
	flavor: () => Zp,
	forward: () => gg,
	forwardAsync: () => _g,
	function: () => Vg,
	function_: () => Vg,
	getDefault: () => vg,
	getDefaults: () => yg,
	getDefaultsAsync: () => bg,
	getDescription: () => xg,
	getDotPath: () => Ff,
	getExamples: () => Sg,
	getFallback: () => fg,
	getFallbacks: () => Cg,
	getFallbacksAsync: () => wg,
	getGlobalConfig: () => tf,
	getGlobalMessage: () => of,
	getMetadata: () => Tg,
	getSchemaMessage: () => uf,
	getSpecificMessage: () => mf,
	getTitle: () => Eg,
	graphemes: () => Qp,
	gtValue: () => $p,
	guard: () => em,
	hash: () => nm,
	hexColor: () => im,
	hexadecimal: () => rm,
	imei: () => am,
	includes: () => om,
	instance: () => Hg,
	integer: () => sm,
	intersect: () => Wg,
	intersectAsync: () => Gg,
	ip: () => cm,
	ipv4: () => lm,
	ipv6: () => um,
	is: () => Dg,
	isOfKind: () => If,
	isOfType: () => Lf,
	isValiError: () => zf,
	isbn: () => gm,
	isoDate: () => vm,
	isoDateTime: () => ym,
	isoDateTimeSecond: () => bm,
	isoTime: () => xm,
	isoTimeSecond: () => Sm,
	isoTimestamp: () => Cm,
	isoWeek: () => wm,
	isrc: () => _m,
	jwsCompact: () => Tm,
	keyof: () => q_,
	ksuid: () => Em,
	lazy: () => Kg,
	lazyAsync: () => qg,
	length: () => Dm,
	literal: () => Jg,
	looseObject: () => Yg,
	looseObjectAsync: () => Xg,
	looseTuple: () => Zg,
	looseTupleAsync: () => Qg,
	ltValue: () => Om,
	mac: () => km,
	mac48: () => Am,
	mac64: () => jm,
	map: () => $g,
	mapAsync: () => e_,
	mapItems: () => Mm,
	maxBytes: () => Nm,
	maxCodePoints: () => Pm,
	maxEntries: () => Fm,
	maxGraphemes: () => Im,
	maxLength: () => Lm,
	maxSize: () => Rm,
	maxValue: () => zm,
	maxWords: () => Bm,
	message: () => J_,
	metadata: () => Vm,
	mimeType: () => Hm,
	minBytes: () => Um,
	minCodePoints: () => Wm,
	minEntries: () => Gm,
	minGraphemes: () => Km,
	minLength: () => qm,
	minSize: () => Jm,
	minValue: () => Ym,
	minWords: () => Xm,
	multipleOf: () => Zm,
	nan: () => t_,
	nanoid: () => Qm,
	never: () => n_,
	nonEmpty: () => $m,
	nonNullable: () => r_,
	nonNullableAsync: () => i_,
	nonNullish: () => a_,
	nonNullishAsync: () => o_,
	nonOptional: () => s_,
	nonOptionalAsync: () => c_,
	normalize: () => eh,
	notBytes: () => th,
	notCodePoints: () => nh,
	notEntries: () => rh,
	notGraphemes: () => ih,
	notLength: () => ah,
	notSize: () => oh,
	notValue: () => sh,
	notValues: () => ch,
	notWords: () => lh,
	null: () => l_,
	null_: () => l_,
	nullable: () => u_,
	nullableAsync: () => d_,
	nullish: () => f_,
	nullishAsync: () => p_,
	number: () => m_,
	object: () => h_,
	objectAsync: () => g_,
	objectWithRest: () => __,
	objectWithRestAsync: () => v_,
	octal: () => uh,
	omit: () => Y_,
	optional: () => y_,
	optionalAsync: () => b_,
	parse: () => X_,
	parseAsync: () => Z_,
	parseBoolean: () => ph,
	parseJson: () => mh,
	parser: () => Q_,
	parserAsync: () => $_,
	partial: () => e1,
	partialAsync: () => t1,
	partialCheck: () => gh,
	partialCheckAsync: () => _h,
	pick: () => n1,
	picklist: () => x_,
	pipe: () => r1,
	pipeAsync: () => i1,
	promise: () => S_,
	rawCheck: () => vh,
	rawCheckAsync: () => yh,
	rawTransform: () => bh,
	rawTransformAsync: () => xh,
	readonly: () => Sh,
	record: () => C_,
	recordAsync: () => w_,
	reduceItems: () => Ch,
	regex: () => wh,
	required: () => a1,
	requiredAsync: () => o1,
	returns: () => Th,
	returnsAsync: () => Eh,
	rfcEmail: () => Dh,
	safeInteger: () => Oh,
	safeParse: () => s1,
	safeParseAsync: () => c1,
	safeParser: () => l1,
	safeParserAsync: () => u1,
	set: () => T_,
	setAsync: () => E_,
	setGlobalConfig: () => ef,
	setGlobalMessage: () => af,
	setSchemaMessage: () => lf,
	setSpecificMessage: () => pf,
	size: () => kh,
	slug: () => Ah,
	someItem: () => jh,
	sortItems: () => Mh,
	startsWith: () => Nh,
	strictObject: () => D_,
	strictObjectAsync: () => O_,
	strictTuple: () => k_,
	strictTupleAsync: () => A_,
	string: () => j_,
	stringifyJson: () => Ph,
	summarize: () => d1,
	symbol: () => M_,
	title: () => Fh,
	toBigint: () => Ih,
	toBoolean: () => Lh,
	toCamelCase: () => Rh,
	toDate: () => zh,
	toKebabCase: () => Bh,
	toLowerCase: () => Vh,
	toMaxValue: () => Hh,
	toMinValue: () => Uh,
	toNumber: () => Wh,
	toPascalCase: () => Gh,
	toSnakeCase: () => Kh,
	toString: () => qh,
	toUpperCase: () => Jh,
	transform: () => Yh,
	transformAsync: () => Xh,
	trim: () => Zh,
	trimEnd: () => Qh,
	trimStart: () => $h,
	tuple: () => N_,
	tupleAsync: () => P_,
	tupleWithRest: () => F_,
	tupleWithRestAsync: () => I_,
	ulid: () => eg,
	undefined: () => L_,
	undefined_: () => L_,
	undefinedable: () => R_,
	undefinedableAsync: () => z_,
	union: () => V_,
	unionAsync: () => H_,
	unknown: () => U_,
	unwrap: () => f1,
	url: () => tg,
	uuid: () => ng,
	value: () => rg,
	values: () => ig,
	variant: () => W_,
	variantAsync: () => G_,
	void: () => K_,
	void_: () => K_,
	words: () => ag
}), Qd, $d = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function ef(e) {
	Qd = {
		...Qd,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tf(e) {
	return !e && !Qd ? $d : {
		lang: e?.lang ?? Qd?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? Qd?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? Qd?.abortPipeEarly
	};
}
function nf() {
	Qd = void 0;
}
var rf;
function af(e, t) {
	rf ||= /* @__PURE__ */ new Map(), rf.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function of(e) {
	return rf?.get(e);
}
function sf(e) {
	rf?.delete(e);
}
var cf;
function lf(e, t) {
	cf ||= /* @__PURE__ */ new Map(), cf.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function uf(e) {
	return cf?.get(e);
}
function df(e) {
	cf?.delete(e);
}
var ff;
function pf(e, t, n) {
	ff ||= /* @__PURE__ */ new Map(), ff.get(e) || ff.set(e, /* @__PURE__ */ new Map()), ff.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function mf(e, t) {
	return ff?.get(e)?.get(t);
}
function hf(e, t) {
	ff?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function gf(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function K(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ gf(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ mf(e.reference, c.lang) ?? (l ? /* @__PURE__ */ uf(c.lang) : null) ?? r.message ?? /* @__PURE__ */ of(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function _f(e) {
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
function vf(e, t, n, r) {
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
var yf;
/* @__NO_SIDE_EFFECTS__ */
function bf(e) {
	return yf ||= new TextEncoder(), yf.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function xf(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var Sf;
/* @__NO_SIDE_EFFECTS__ */
function Cf(e) {
	Sf ||= new Intl.Segmenter();
	let t = Sf.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function wf(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ wf(e, t);
			if (n !== void 0) return n;
		}
	}
}
var Tf;
/* @__NO_SIDE_EFFECTS__ */
function Ef(e, t) {
	Tf ||= /* @__PURE__ */ new Map();
	let n = String(e), r = Tf.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), Tf.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var Df = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Of(e) {
	let t = e.replace(Df, ""), n = t.length, r = 1, i = 0;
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
function kf(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function Af(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function jf(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function Mf(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function q(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ tf())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function Nf(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Pf(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Ff(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function If(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function Lf(e, t) {
	return t.type === e;
}
var Rf = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function zf(e) {
	return e instanceof Rf;
}
/* @__NO_SIDE_EFFECTS__ */
function Bf(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Bf,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new Rf(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vf(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Vf,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new Rf(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hf() {
	return {
		kind: "transformation",
		type: "await",
		reference: Hf,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var Uf = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, Wf = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, Gf = /^[a-z][\da-z]*$/u, Kf = /^[+-]?(?:\d*\.)?\d+$/u, qf = /^\d+$/u, Jf = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, Yf = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, Xf = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, Zf = /^(?:0[hx])?[\da-fA-F]+$/u, Qf = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, $f = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, ep = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, tp = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, np = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, rp = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, ip = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, ap = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, op = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, sp = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, cp = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, lp = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, up = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, dp = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, fp = /^[a-zA-Z0-9]{27}$/u, pp = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, mp = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, hp = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, gp = /^[\w-]+$/u, _p = /^(?:0o)?[0-7]+$/u, vp = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, yp = /^[\da-z]+(?:[-_][\da-z]+)*$/u, bp = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, xp = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function Sp(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: Sp,
		async: !1,
		expects: null,
		requirement: Uf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cp(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: Cp,
		async: !1,
		expects: null,
		requirement: Wf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wp(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: wp,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tp(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: Tp,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n !== this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ep(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Ep,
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
function Dp(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Dp,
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
function Op(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Op,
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
function kp(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: kp,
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
function Ap(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: Ap,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xf(e.value);
				n !== this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var jp = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, Mp = /[- ]/gu, Np = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function Pp(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: Pp,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return jp.test(e) && (t = e.replace(Mp, "")) && Np.some((e) => e.test(t)) && /* @__PURE__ */ Of(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fp(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: Fp,
		async: !1,
		expects: null,
		requirement: Gf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ip(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: Ip,
		async: !1,
		expects: null,
		requirement: Kf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lp(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: Lp,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rp(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: Rp,
		async: !1,
		expects: null,
		requirement: qf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zp(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: zp,
		expects: null,
		async: !1,
		requirement: Jf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bp(e) {
	return {
		kind: "validation",
		type: "email",
		reference: Bp,
		expects: null,
		async: !1,
		requirement: Yf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vp(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: Vp,
		async: !1,
		expects: null,
		requirement: Xf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hp(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: Hp,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Up(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: Up,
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
function Wp(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: Wp,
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
function Gp(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: Gp,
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
function Kp(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: Kp,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qp(e, t) {
	let n = /* @__PURE__ */ gf(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: qp,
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
function Jp(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: Jp,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yp(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: Yp,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xp(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: Xp,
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
function Zp(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: Zp,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qp(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: Qp,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cf(e.value);
				n !== this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $p(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: $p,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ gf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function em(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: em,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (K(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var tm = {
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
function nm(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: nm,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${tm[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rm(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: rm,
		async: !1,
		expects: null,
		requirement: Zf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function im(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: im,
		async: !1,
		expects: null,
		requirement: Qf,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function am(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: am,
		async: !1,
		expects: null,
		requirement(e) {
			return $f.test(e) && /* @__PURE__ */ Of(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function om(e, t) {
	let n = /* @__PURE__ */ gf(e);
	return {
		kind: "validation",
		type: "includes",
		reference: om,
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
function sm(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: sm,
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
function cm(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: cm,
		async: !1,
		expects: null,
		requirement: np,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lm(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: lm,
		async: !1,
		expects: null,
		requirement: ep,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function um(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: um,
		async: !1,
		expects: null,
		requirement: tp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv6", e, t), e;
		}
	};
}
function dm(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function fm(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var pm = /[- ]/gu, mm = /^\d{9}[\dX]$/u, hm = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function gm(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: gm,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(pm, "");
			return mm.test(t) ? dm(t) : hm.test(t) ? fm(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _m(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: _m,
		async: !1,
		expects: null,
		requirement: dp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vm(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: vm,
		async: !1,
		expects: null,
		requirement: rp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ym(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: ym,
		async: !1,
		expects: null,
		requirement: ip,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bm(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: bm,
		async: !1,
		expects: null,
		requirement: ap,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xm(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: xm,
		async: !1,
		expects: null,
		requirement: op,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sm(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: Sm,
		async: !1,
		expects: null,
		requirement: sp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cm(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: Cm,
		async: !1,
		expects: null,
		requirement: cp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wm(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: wm,
		async: !1,
		expects: null,
		requirement: lp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tm(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: Tm,
		async: !1,
		expects: null,
		requirement: up,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Em(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Em,
		async: !1,
		expects: null,
		requirement: fp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dm(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: Dm,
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
function Om(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Om,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ gf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function km(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: km,
		async: !1,
		expects: null,
		requirement: hp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Am(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: Am,
		async: !1,
		expects: null,
		requirement: pp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jm(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: jm,
		async: !1,
		expects: null,
		requirement: mp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mm(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: Mm,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nm(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: Nm,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n > this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pm(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: Pm,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xf(e.value);
				n > this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fm(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: Fm,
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
function Im(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: Im,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cf(e.value);
				n > this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lm(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: Lm,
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
function Rm(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: Rm,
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
function zm(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: zm,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ gf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bm(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: Bm,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ef(this.locales, e.value);
				n > this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vm(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: Vm,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hm(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: Hm,
		async: !1,
		expects: /* @__PURE__ */ Mf(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && K(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Um(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: Um,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n < this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wm(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: Wm,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xf(e.value);
				n < this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gm(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: Gm,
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
function Km(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: Km,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cf(e.value);
				n < this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qm(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: qm,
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
function Jm(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: Jm,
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
function Ym(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: Ym,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ gf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xm(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: Xm,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ef(this.locales, e.value);
				n < this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zm(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: Zm,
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
function Qm(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: Qm,
		async: !1,
		expects: null,
		requirement: gp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $m(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: $m,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && K(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eh(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: eh,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function th(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: th,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bf(e.value);
				n === this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nh(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: nh,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xf(e.value);
				n === this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rh(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: rh,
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
function ih(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: ih,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cf(e.value);
				n === this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ah(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: ah,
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
function oh(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: oh,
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
function sh(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: sh,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ gf(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ jf(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ch(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: ch,
		async: !1,
		expects: `!${/* @__PURE__ */ Mf(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ gf(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ jf(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lh(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: lh,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ef(this.locales, e.value);
				n === this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uh(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: uh,
		async: !1,
		expects: null,
		requirement: _p,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "octal", e, t), e;
		}
	};
}
var dh = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], fh = [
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
function ph(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? dh, i = e?.falsy ?? fh, a = e?.truthy ? e.truthy.map(n) : dh, o = e?.falsy ? e.falsy.map(n) : fh;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: ph,
		expects: /* @__PURE__ */ Mf([...r, ...i].map(gf), "|"),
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
function mh(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: mh,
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
function hh(e, t) {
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
function gh(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: gh,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ hh(t, e)) && !this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _h(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: _h,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ hh(t, e)) && !await this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vh(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: vh,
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
function yh(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: yh,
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
function bh(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: bh,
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
function xh(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: xh,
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
function Sh() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: Sh,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ch(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Ch,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wh(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: wh,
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
function Th(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Th,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new Rf(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Eh(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Eh,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new Rf(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dh(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Dh,
		expects: null,
		async: !1,
		requirement: vp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oh(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Oh,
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
function kh(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: kh,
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
function Ah(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: Ah,
		async: !1,
		expects: null,
		requirement: yp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jh(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: jh,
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
function Mh(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: Mh,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nh(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: Nh,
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
function Ph(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: Ph,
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
function Fh(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: Fh,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ih(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: Ih,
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
function Lh() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: Lh,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rh() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: Rh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vf(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zh(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: zh,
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
function Bh() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: Bh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vf(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vh() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: Vh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hh(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: Hh,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Uh(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: Uh,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wh(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: Wh,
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
function Gh() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: Gh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vf(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kh() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: Kh,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vf(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qh(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: qh,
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
function Jh() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: Jh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yh(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Yh,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xh(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Xh,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zh() {
	return {
		kind: "transformation",
		type: "trim",
		reference: Zh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qh() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: Qh,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $h() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: $h,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eg(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: eg,
		async: !1,
		expects: null,
		requirement: bp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tg(e) {
	return {
		kind: "validation",
		type: "url",
		reference: tg,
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
function ng(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: ng,
		async: !1,
		expects: null,
		requirement: xp,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rg(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: rg,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ gf(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ jf(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ig(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: ig,
		async: !1,
		expects: `${/* @__PURE__ */ Mf(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ gf(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ jf(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ gf(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ag(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: ag,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ef(this.locales, e.value);
				n !== this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var og = { abortEarly: !0 };
function sg(e, t) {
	let n = e["~run"]({ value: t }, og).issues;
	if (n) throw new Rf(n);
}
var cg = class {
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
function lg(e, t) {
	return q({
		...e,
		cacheConfig: t,
		cache: new cg(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ _f(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ug(e, t) {
	let n;
	return q({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new cg(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ _f(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ _f(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dg(e, t) {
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
function fg(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function pg(e, t) {
	return q({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ fg(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mg(e, t) {
	return q({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ fg(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hg(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ Ff(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function gg(e, t) {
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
function _g(e, t) {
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
function vg(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function yg(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ yg(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(yg) : /* @__PURE__ */ vg(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function bg(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ bg(t)]))) : "items" in e ? Promise.all(e.items.map(bg)) : /* @__PURE__ */ vg(e);
}
/* @__NO_SIDE_EFFECTS__ */
function xg(e) {
	return /* @__PURE__ */ wf(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function Sg(e) {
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
function Cg(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Cg(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Cg) : /* @__PURE__ */ fg(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function wg(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ wg(t)]))) : "items" in e ? Promise.all(e.items.map(wg)) : /* @__PURE__ */ fg(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Tg(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Eg(e) {
	return /* @__PURE__ */ wf(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Dg(e, t) {
	return !e["~run"]({ value: t }, og).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function Og() {
	return q({
		kind: "schema",
		type: "any",
		reference: Og,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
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
function Ag(e, t) {
	return q({
		kind: "schema",
		type: "array",
		reference: Ag,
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
function jg(e) {
	return q({
		kind: "schema",
		type: "bigint",
		reference: jg,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mg(e) {
	return q({
		kind: "schema",
		type: "blob",
		reference: Mg,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ng(e) {
	return q({
		kind: "schema",
		type: "boolean",
		reference: Ng,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : K(this, "type", e, t), e;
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
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fg(e, t) {
	return q({
		kind: "schema",
		type: "custom",
		reference: Fg,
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
function Ig(e) {
	return q({
		kind: "schema",
		type: "date",
		reference: Ig,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? K(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lg(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return q({
		kind: "schema",
		type: "enum",
		reference: Lg,
		expects: /* @__PURE__ */ Mf(n.map(gf), "|"),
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
function Rg(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: Rg,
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
function zg(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: zg,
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
function Bg(e) {
	return q({
		kind: "schema",
		type: "file",
		reference: Bg,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vg(e) {
	return q({
		kind: "schema",
		type: "function",
		reference: Vg,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hg(e, t) {
	return q({
		kind: "schema",
		type: "instance",
		reference: Hg,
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
function Ug(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ kf(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ kf(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ Ug(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ Ug(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function Wg(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: Wg,
		expects: /* @__PURE__ */ Mf(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Ug(e.value, r[n]);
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
function Gg(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: Gg,
		expects: /* @__PURE__ */ Mf(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Ug(e.value, r[n]);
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
function Kg(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: Kg,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qg(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: qg,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jg(e, t) {
	return q({
		kind: "schema",
		type: "literal",
		reference: Jg,
		expects: /* @__PURE__ */ gf(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ kf(e.value, this.literal) ? e.typed = !0 : K(this, "type", e, t), e;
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
						let a = r in n ? n[r] : /* @__PURE__ */ vg(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ fg(i);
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Af(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xg(e, t) {
	return q({
		kind: "schema",
		type: "loose_object",
		reference: Xg,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ vg(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ fg(o);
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Af(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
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
function Qg(e, t) {
	return q({
		kind: "schema",
		type: "loose_tuple",
		reference: Qg,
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
function $g(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: $g,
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
function e_(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: e_,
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
function t_(e) {
	return q({
		kind: "schema",
		type: "nan",
		reference: t_,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function n_(e) {
	return q({
		kind: "schema",
		type: "never",
		reference: n_,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return K(this, "type", e, t), e;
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
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function i_(e, t) {
	return q({
		kind: "schema",
		type: "non_nullable",
		reference: i_,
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
function a_(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: a_,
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
function o_(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: o_,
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
function s_(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: s_,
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
function c_(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: c_,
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
function l_(e) {
	return q({
		kind: "schema",
		type: "null",
		reference: l_,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : K(this, "type", e, t), e;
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
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ vg(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function d_(e, t) {
	return q({
		kind: "schema",
		type: "nullable",
		reference: d_,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ vg(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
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
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ vg(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function p_(e, t) {
	return q({
		kind: "schema",
		type: "nullish",
		reference: p_,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ vg(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function m_(e) {
	return q({
		kind: "schema",
		type: "number",
		reference: m_,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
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
						let a = r in n ? n[r] : /* @__PURE__ */ vg(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ fg(i);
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
function g_(e, t) {
	return q({
		kind: "schema",
		type: "object",
		reference: g_,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ vg(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ fg(o);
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
function __(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: __,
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
						let a = r in n ? n[r] : /* @__PURE__ */ vg(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ fg(i);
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
					for (let r in n) if (/* @__PURE__ */ Af(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
function v_(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: v_,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ vg(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Af(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ fg(o);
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
function y_(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: y_,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ vg(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function b_(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: b_,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ vg(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function x_(e, t) {
	return q({
		kind: "schema",
		type: "picklist",
		reference: x_,
		expects: /* @__PURE__ */ Mf(e.map(gf), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function S_(e) {
	return q({
		kind: "schema",
		type: "promise",
		reference: S_,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : K(this, "type", e, t), e;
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
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ Af(n, r)) {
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
function w_(e, t, n) {
	return q({
		kind: "schema",
		type: "record",
		reference: w_,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Af(n, e)).map(([e, n]) => Promise.all([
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
function T_(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: T_,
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
function E_(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: E_,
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
function D_(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: D_,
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
						let a = r in n ? n[r] : /* @__PURE__ */ vg(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ fg(i);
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
function O_(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: O_,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ vg(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ fg(o);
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
function k_(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: k_,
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
function A_(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: A_,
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
function j_(e) {
	return q({
		kind: "schema",
		type: "string",
		reference: j_,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function M_(e) {
	return q({
		kind: "schema",
		type: "symbol",
		reference: M_,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : K(this, "type", e, t), e;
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
function P_(e, t) {
	return q({
		kind: "schema",
		type: "tuple",
		reference: P_,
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
function F_(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: F_,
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
function I_(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: I_,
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
function L_(e) {
	return q({
		kind: "schema",
		type: "undefined",
		reference: L_,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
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
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ vg(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function z_(e, t) {
	return q({
		kind: "schema",
		type: "undefinedable",
		reference: z_,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ vg(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function B_(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function V_(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: V_,
		expects: /* @__PURE__ */ Mf(e.map((e) => e.expects), "|"),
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
				K(this, "type", e, t, { issues: /* @__PURE__ */ B_(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ B_(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function H_(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: H_,
		expects: /* @__PURE__ */ Mf(e.map((e) => e.expects), "|"),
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
				K(this, "type", e, t, { issues: /* @__PURE__ */ B_(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ B_(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function U_() {
	return q({
		kind: "schema",
		type: "unknown",
		reference: U_,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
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
								}, og).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
					expected: /* @__PURE__ */ Mf(o, "|"),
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
function G_(e, t, n) {
	return q({
		kind: "schema",
		type: "variant",
		reference: G_,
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
								}, og)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
					expected: /* @__PURE__ */ Mf(o, "|"),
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
function K_(e) {
	return q({
		kind: "schema",
		type: "void",
		reference: K_,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function q_(e, t) {
	return /* @__PURE__ */ x_(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function J_(e, t) {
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
function Y_(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return q({
		...e,
		entries: n
	});
}
function X_(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ tf(n));
	if (r.issues) throw new Rf(r.issues);
	return r.value;
}
async function Z_(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ tf(n));
	if (r.issues) throw new Rf(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function Q_(e, t) {
	let n = (n) => X_(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function $_(e, t) {
	let n = (n) => Z_(e, n, t);
	return n.schema = e, n.config = t, n;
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
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ b_(e.entries[r]) : e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function n1(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function r1(...e) {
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
function i1(...e) {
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
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ c_(e.entries[t], i) : e.entries[t];
	return q({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function s1(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ tf(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function c1(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ tf(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function l1(e, t) {
	let n = (n) => /* @__PURE__ */ s1(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function u1(e, t) {
	let n = (n) => /* @__PURE__ */ c1(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function d1(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ Ff(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function f1(e) {
	return e.wrapped;
}
function p1(e = /* @__PURE__ */ Og()) {
	return /* @__PURE__ */ r1(/* @__PURE__ */ Og(), /* @__PURE__ */ Yh((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ kg(e));
}
p1.number = () => p1(/* @__PURE__ */ m_());
var m1 = (/* @__PURE__ */ Ei((/* @__PURE__ */ W(((e, t) => {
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
function h1() {
	return /* @__PURE__ */ r1(/* @__PURE__ */ j_(), /* @__PURE__ */ Yh((e) => e));
}
h1.milliseconds = () => /* @__PURE__ */ r1(h1(), /* @__PURE__ */ Yh(m1)), h1.futureDate = () => /* @__PURE__ */ r1(h1(), /* @__PURE__ */ Yh(m1), /* @__PURE__ */ Yh((e) => new Date(Date.now() + e)));
var g1 = 6048e5, _1 = 864e5, v1 = Symbol.for("constructDateFrom");
function y1(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && v1 in e ? e[v1](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function b1(e, t) {
	return y1(t || e, e);
}
var x1 = {};
function S1() {
	return x1;
}
function C1(e, t) {
	let n = S1(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = b1(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function w1(e, t) {
	return C1(e, {
		...t,
		weekStartsOn: 1
	});
}
function T1(e, t) {
	let n = b1(e, t?.in), r = n.getFullYear(), i = y1(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = w1(i), o = y1(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = w1(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function E1(e) {
	let t = b1(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function D1(e, ...t) {
	let n = y1.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function O1(e, t) {
	let n = b1(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function k1(e, t, n) {
	let [r, i] = D1(n?.in, e, t), a = O1(r), o = O1(i), s = +a - E1(a), c = +o - E1(o);
	return Math.round((s - c) / _1);
}
function A1(e, t) {
	let n = T1(e, t), r = y1(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), w1(r);
}
function j1(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function M1(e) {
	return !(!j1(e) && typeof e != "number" || isNaN(+b1(e)));
}
function N1(e, t) {
	let n = b1(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var P1 = {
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
}, F1 = (e, t, n) => {
	let r, i = P1[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function I1(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var L1 = {
	date: I1({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: I1({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: I1({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, R1 = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, z1 = (e, t, n, r) => R1[e];
function B1(e) {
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
var V1 = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: B1({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: B1({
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
	month: B1({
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
	day: B1({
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
	dayPeriod: B1({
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
function H1(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? W1(s, (e) => e.test(o)) : U1(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function U1(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function W1(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function G1(e) {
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
var K1 = {
	code: "en-US",
	formatDistance: F1,
	formatLong: L1,
	formatRelative: z1,
	localize: V1,
	match: {
		ordinalNumber: G1({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: H1({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: H1({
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
		month: H1({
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
		day: H1({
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
		dayPeriod: H1({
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
function q1(e, t) {
	let n = b1(e, t?.in);
	return k1(n, N1(n)) + 1;
}
function J1(e, t) {
	let n = b1(e, t?.in), r = +w1(n) - A1(n);
	return Math.round(r / g1) + 1;
}
function Y1(e, t) {
	let n = b1(e, t?.in), r = n.getFullYear(), i = S1(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = y1(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = C1(o, t), c = y1(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = C1(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function X1(e, t) {
	let n = S1(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = Y1(e, t), a = y1(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), C1(a, t);
}
function Z1(e, t) {
	let n = b1(e, t?.in), r = +C1(n, t) - X1(n, t);
	return Math.round(r / g1) + 1;
}
function Q1(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var $1 = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return Q1(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : Q1(n + 1, 2);
	},
	d(e, t) {
		return Q1(e.getDate(), t.length);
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
		return Q1(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return Q1(e.getHours(), t.length);
	},
	m(e, t) {
		return Q1(e.getMinutes(), t.length);
	},
	s(e, t) {
		return Q1(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return Q1(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, e0 = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, t0 = {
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
		return $1.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = Y1(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? Q1(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : Q1(a, t.length);
	},
	R: function(e, t) {
		return Q1(T1(e), t.length);
	},
	u: function(e, t) {
		return Q1(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return Q1(r, 2);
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
			case "qq": return Q1(r, 2);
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
			case "MM": return $1.M(e, t);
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
			case "LL": return Q1(r + 1, 2);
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
		let i = Z1(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : Q1(i, t.length);
	},
	I: function(e, t, n) {
		let r = J1(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : Q1(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : $1.d(e, t);
	},
	D: function(e, t, n) {
		let r = q1(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : Q1(r, t.length);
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
			case "ee": return Q1(a, 2);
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
			case "cc": return Q1(a, t.length);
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
			case "ii": return Q1(i, t.length);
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
		switch (i = r === 12 ? e0.noon : r === 0 ? e0.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? e0.evening : r >= 12 ? e0.afternoon : r >= 4 ? e0.morning : e0.night, t) {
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
		return $1.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : $1.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : Q1(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : Q1(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : $1.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : $1.s(e, t);
	},
	S: function(e, t) {
		return $1.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return r0(r);
			case "XXXX":
			case "XX": return i0(r);
			default: return i0(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return r0(r);
			case "xxxx":
			case "xx": return i0(r);
			default: return i0(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + n0(r, ":");
			default: return "GMT" + i0(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + n0(r, ":");
			default: return "GMT" + i0(r, ":");
		}
	},
	t: function(e, t, n) {
		return Q1(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return Q1(+e, t.length);
	}
};
function n0(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + Q1(a, 2);
}
function r0(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + Q1(Math.abs(e) / 60, 2) : i0(e, t);
}
function i0(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Q1(Math.trunc(r / 60), 2), a = Q1(r % 60, 2);
	return n + i + t + a;
}
var a0 = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, o0 = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, s0 = {
	p: o0,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return a0(e, t);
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
		return a.replace("{{date}}", a0(r, t)).replace("{{time}}", o0(i, t));
	}
}, c0 = /^D+$/, l0 = /^Y+$/, u0 = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function d0(e) {
	return c0.test(e);
}
function f0(e) {
	return l0.test(e);
}
function p0(e, t, n) {
	let r = m0(e, t, n);
	if (console.warn(r), u0.includes(e)) throw RangeError(r);
}
function m0(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var h0 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, g0 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, _0 = /^'([^]*?)'?$/, v0 = /''/g, y0 = /[a-zA-Z]/;
function b0(e, t, n) {
	let r = S1(), i = n?.locale ?? r.locale ?? K1, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = b1(e, n?.in);
	if (!M1(s)) throw RangeError("Invalid time value");
	let c = t.match(g0).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, s0[t])(e, i.formatLong) : e;
	}).join("").match(h0).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: x0(e)
		};
		if (t0[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(y0)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && f0(a) || !n?.useAdditionalDayOfYearTokens && d0(a)) && p0(a, t, String(e)), (0, t0[a[0]])(s, a, i.localize, l);
	}).join("");
}
function x0(e) {
	let t = e.match(_0);
	return t ? t[1].replace(v0, "'") : e;
}
var S0 = () => /* @__PURE__ */ r1(/* @__PURE__ */ V_([/* @__PURE__ */ j_(), /* @__PURE__ */ m_()]), /* @__PURE__ */ Yh(Number), /* @__PURE__ */ sm()), C0 = () => /* @__PURE__ */ r1(/* @__PURE__ */ V_([/* @__PURE__ */ j_(), /* @__PURE__ */ Ng()]), /* @__PURE__ */ Yh((e) => e === !0 || e === "true")), w0 = () => /* @__PURE__ */ r1(/* @__PURE__ */ V_([/* @__PURE__ */ j_(), /* @__PURE__ */ Ig()]), /* @__PURE__ */ Yh((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ Yh((e) => e && b0(e, "yyyy-MM-dd"))), T0 = () => /* @__PURE__ */ r1(/* @__PURE__ */ V_([/* @__PURE__ */ j_(), /* @__PURE__ */ Ig()]), /* @__PURE__ */ Yh((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), b0(e, "yyyy-MM-dd HH:mm"))))), E0 = (e = /* @__PURE__ */ Og()) => /* @__PURE__ */ r1(/* @__PURE__ */ V_([/* @__PURE__ */ j_(), /* @__PURE__ */ kg(/* @__PURE__ */ j_())]), /* @__PURE__ */ Yh((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ kg(e)), D0 = () => /* @__PURE__ */ r1(/* @__PURE__ */ V_([
	/* @__PURE__ */ j_(),
	/* @__PURE__ */ m_(),
	/* @__PURE__ */ kg(/* @__PURE__ */ j_()),
	/* @__PURE__ */ kg(/* @__PURE__ */ m_())
]), /* @__PURE__ */ Yh((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ Yh((e) => e.map(Number))), O0 = () => /* @__PURE__ */ r1(/* @__PURE__ */ V_([/* @__PURE__ */ j_(), /* @__PURE__ */ C_(/* @__PURE__ */ j_(), /* @__PURE__ */ Og())]), /* @__PURE__ */ Yh((e) => typeof e == "string" ? Xd(e) : e), /* @__PURE__ */ Yh((e) => {
	let t = {};
	for (let n in e) hs(t, n, vs(e, n));
	return t;
}));
function k0() {
	return O0();
}
k0.number = S0, k0.boolean = C0, k0.date = w0, k0.datetime = T0, k0.array = E0, k0.arrayNumber = D0, k0.object = O0;
var A0 = () => /* @__PURE__ */ r1(/* @__PURE__ */ j_(), /* @__PURE__ */ Yh((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), hs(r, e, n);
	}
	return r;
})), j0 = (e = {}) => /* @__PURE__ */ h_({
	page: /* @__PURE__ */ y_(k0.number(), 1),
	limit: /* @__PURE__ */ y_(k0.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ f_(e.orderFields ? k0.array(/* @__PURE__ */ x_(e.orderFields)) : k0.array(/* @__PURE__ */ j_()), []),
	orderDirection: /* @__PURE__ */ f_(k0.array(/* @__PURE__ */ V_([/* @__PURE__ */ Jg("asc"), /* @__PURE__ */ Jg("desc")])), [])
});
function M0(e = {}) {
	return j0(e);
}
M0.base = j0;
var N0 = /* @__PURE__ */ wi({
	array: () => p1,
	arrayNumber: () => D0,
	base: () => j0,
	boolean: () => C0,
	date: () => w0,
	datetime: () => T0,
	keyValue: () => A0,
	ms: () => h1,
	number: () => S0,
	object: () => O0,
	pagination: () => M0,
	url: () => k0
}), P0 = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...Zd,
		extras: N0
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ s1(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ hg(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Di(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ c1(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ hg(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ s1(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
function F0(...e) {
	return e.reduce((e, t) => t(e), class {});
}
var I0 = Symbol("NOT_RESOLVED");
function L0(e, t) {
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
function R0(e, t) {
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
function z0(e, t) {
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
var B0 = L0("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), V0 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], H0 = L0("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => V0.indexOf(e) === -1 ? I0 : null,
	identify: (e) => e === null,
	represent: () => "null"
}), U0 = L0("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : I0,
	identify: (e) => e === null,
	represent: () => "null"
}), W0 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], G0 = L0("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => W0.indexOf(e) === -1 ? I0 : null,
	identify: (e) => e === null,
	represent: () => "null"
}), K0 = [
	"true",
	"True",
	"TRUE"
], q0 = [
	"false",
	"False",
	"FALSE"
], J0 = L0("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => K0.indexOf(e) !== -1 || q0.indexOf(e) === -1 && I0,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), Y0 = ["true"], X0 = ["false"], Z0 = L0("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => Y0.indexOf(e) !== -1 || X0.indexOf(e) === -1 && I0,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), Q0 = [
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
], $0 = [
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
], ev = L0("tag:yaml.org,2002:bool", {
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
	resolve: (e) => Q0.indexOf(e) !== -1 || $0.indexOf(e) === -1 && I0,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), tv = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), nv = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function rv(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function iv(e, t) {
	if (t) {
		if (!nv.test(e)) return I0;
	} else if (!tv.test(e)) return I0;
	let n = rv(e);
	return Number.isFinite(n) ? n : I0;
}
var av = L0("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: iv,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), ov = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), sv = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function cv(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function lv(e, t) {
	if (t) {
		if (!sv.test(e)) return I0;
	} else if (!ov.test(e)) return I0;
	let n = cv(e);
	return Number.isFinite(n) ? n : I0;
}
var uv = L0("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: lv,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), dv = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function fv(e) {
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
function pv(e) {
	if (!dv.test(e)) return I0;
	let t = fv(e);
	return Number.isFinite(t) ? t : I0;
}
var mv = L0("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: pv,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), hv = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), gv = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function _v(e) {
	if (!hv.test(e)) return I0;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || gv.test(e) ? r : I0;
}
function vv(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var yv = L0("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: _v,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: vv
}), bv = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), xv = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Sv(e, t) {
	if (t) {
		if (!xv.test(e)) return I0;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : I0;
	}
	if (!bv.test(e)) return I0;
	let n = Number(e);
	return Number.isFinite(n) ? n : I0;
}
function Cv(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var wv = L0("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Sv,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Cv
}), Tv = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Ev = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Dv(e) {
	if (!Tv.test(e)) return I0;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || Ev.test(e) ? r : I0;
}
function Ov(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var kv = L0("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Dv,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Ov
}), Av = L0("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : I0,
	identify: () => !1
}), jv = /^[A-Za-z0-9+/]*={0,2}$/;
function Mv(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !jv.test(t)) return I0;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function Nv(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var Pv = L0("tag:yaml.org,2002:binary", {
	resolve: Mv,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: Nv
}), Fv = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), Iv = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function Lv(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function Rv(e) {
	let t = Fv.exec(e);
	if (t === null && (t = Iv.exec(e)), t === null) return I0;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = Lv(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? I0 : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return I0;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = Lv(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return I0;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return I0;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var zv = L0("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: Rv,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), Bv = R0("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function Vv(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var Hv = R0("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (Vv(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), Uv = R0("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), Wv = z0("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: Vv,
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
}), Gv = z0("tag:yaml.org,2002:set", {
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
function Kv() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function qv() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function Jv(e) {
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
var Yv = class e {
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
		let t = Jv(e), n = [], r = Kv(), i = qv();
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
			if (t !== I0) return {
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
}, Xv = new Yv([
	B0,
	Bv,
	Wv
]);
new Yv([
	...Xv.tags,
	U0,
	Z0,
	uv,
	wv
]);
var Zv = new Yv([
	...Xv.tags,
	H0,
	J0,
	av,
	yv
]);
new Yv([
	...Xv.tags,
	G0,
	ev,
	mv,
	kv,
	zv,
	Av,
	Pv,
	Hv,
	Uv,
	Gv
]).withTags({
	...mv,
	resolve: (e, t, n) => {
		let r = mv.resolve(e, t, n);
		return r === I0 ? av.resolve(e, t, n) : r;
	}
}, {
	...kv,
	resolve: (e, t, n) => {
		let r = kv.resolve(e, t, n);
		return r === I0 ? yv.resolve(e, t, n) : r;
	}
}), z0("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || Vv(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function Qv(e) {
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
z0("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: Vv,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = Qv(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = Qv(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var $v = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, ey = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, ty = {
	BLOCK: 1,
	FLOW: 2
}, ny = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function ry(e) {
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
var iy = Array(256), ay = Array(256);
for (let e = 0; e < 256; e++) iy[e] = +!!ry(e), ay[e] = ry(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var oy = {
	filename: "",
	schema: Zv,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, sy = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, cy = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${sy})*$`), RegExp(`^(?:${cy})+$`), RegExp(`^(?:!(?:${sy})*|${cy}(?:${sy})*)$`), { ...oy };
function ly(e, t) {
	return !!(e & 1 << t);
}
var uy = {
	applyQuoteFlowKeysOption: fy,
	doubleQuoteForInvisibles: py,
	doubleQuoteWhitespaceOnly: my,
	applyForceQuotesOption: hy,
	tryLongOrMultilineAsBlock: gy,
	quoteInvalidPlain: _y,
	fallbackToDoubleQuoted: vy
};
function dy(e) {
	return e.presenterOptions.quoteStyle === "single" && ly(e.allowedStylesMask, ey.SINGLE_QUOTED) ? ey.SINGLE_QUOTED : ey.DOUBLE_QUOTED;
}
function fy(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === ey.PLAIN && (e.style = ey.DOUBLE_QUOTED);
}
function py(e) {
	e.style === ey.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = ey.DOUBLE_QUOTED);
}
function my(e) {
	e.style === ey.PLAIN && /^\s+$/.test(e.node.value) && (e.style = ey.DOUBLE_QUOTED);
}
function hy(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== ey.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? ey.DOUBLE_QUOTED : dy(e)));
}
function gy(e) {
	if (e.style !== ey.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!ly(e.allowedStylesMask, ey.LITERAL_BLOCK)) {
		n && (e.style = ey.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = ey.LITERAL_BLOCK);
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
	o ? e.style = ey.FOLDED_BLOCK : n && (e.style = ey.LITERAL_BLOCK);
}
function _y(e) {
	e.style === ey.PLAIN && !ly(e.allowedStylesMask, ey.PLAIN) && (e.style = dy(e));
}
function vy(e) {
	ly(e.allowedStylesMask, e.style) || (e.style = ey.DOUBLE_QUOTED);
}
var yy = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", by = "[\\n\\r]", xy = "\\uFEFF", Sy = "[ \\t]", Cy = `(?:(?!(?:${by}|${xy}))${yy})`, wy = `(?:(?!${Sy})${Cy})`, Ty = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", Ey = "[-?:,\\[\\]{}#&*!|>'\"%@`]", Dy = "[,\\[\\]{}]", Oy = wy, ky = `(?:(?!${Dy})${wy})`, Ay = `(?:(?:(?!${Ey})${wy})|[?:-](?=${Oy}))`, jy = `(?:(?:(?!${Ey})${wy})|[?:-](?=${ky}))`, My = `(?:(?:(?![:#])${Oy})|:(?=${Oy}))#*`, Ny = `(?:(?:(?![:#])${ky})|:(?=${ky}))#*`, Py = `(?:${Sy}*${My})*`, Fy = `(?:${Sy}*${Ny})*`, Iy = `${Ay}#*${Py}`, Ly = `${jy}#*${Fy}`, Ry = Iy, zy = Ly, By = `\\n+${My}${Py}`, Vy = `\\n+${Ny}${Fy}`, Hy = `${Iy}(?:${By})*`, Uy = `${Ly}(?:${Vy})*`;
RegExp(`^(?:${Hy})$`, "u"), RegExp(`^(?:${Uy})$`, "u"), RegExp(`^(?:${Ry})$`, "u"), RegExp(`^(?:${zy})$`, "u"), RegExp(`^(?:${Ty})*$`, "u"), RegExp(`^(?:${Ty}|\\n)*$`, "u"), RegExp(`^(?:${Cy}|\\n)*$`, "u"), Object.keys(uy).map((e) => Reflect.get(uy, e)), $v.DOCUMENT, $v.SEQUENCE, $v.MAPPING, $v.SCALAR, $v.ALIAS, $v.POP, ey.PLAIN, ey.SINGLE_QUOTED, ey.DOUBLE_QUOTED, ey.LITERAL_BLOCK, ey.FOLDED_BLOCK, ty.BLOCK, ty.FLOW, ny.CLIP, ny.STRIP, ny.KEEP;
var Wy = new P0();
Wy.v;
var Gy = Wy.v, Ky = Gy.object({
	branch: Gy.string(),
	main: Gy.optional(Gy.boolean())
});
Gy.pipe(Gy.union([Gy.string(), Ky]), Gy.transform((e) => typeof e == "string" ? { branch: e } : e));
var qy = class extends Di {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
};
function Jy(e) {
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
F0(Jy);
var Yy = ki.proxy(Au), Xy = /* @__PURE__ */ new Set();
function Zy(e, t = {}) {
	let n = t.key || e, r = Ml(n, { default: () => ({
		items: [],
		page: 1,
		total: 0,
		total_pages: 1
	}) }), i = L(!1), a = pe(t.page || 1), s = pe(t.query || {}), c = pe(t.limit || 10), l = pe(t.orderBy || null), u = pe(t.orderDirection || null), d = o(() => r.value.total), f = o(() => r.value.total_pages), p = o(() => {
		let e = Array.isArray(r.value.items) ? r.value.items : [];
		return t.refine && (e = t.refine(e)), t.serialize ? e.map((e) => t.serialize(e)) : e;
	});
	async function m() {
		if (i.value) return;
		i.value = !0;
		let t = JSON.parse(JSON.stringify({
			...s.value,
			page: a.value,
			limit: c.value,
			orderBy: l.value ? l.value : void 0,
			orderDirection: u.value ? u.value : void 0
		})), [n, o] = await ku.try(e, {
			method: "GET",
			query: t
		});
		n ? (i.value = !1, console.error(n)) : (r.value = o, await new Promise((e) => setTimeout(e, 800)), i.value = !1);
	}
	async function h() {
		a.value === 1 ? await m() : a.value = 1;
	}
	function g(e, t) {
		JSON.stringify(e) !== JSON.stringify(t) && h();
	}
	H([a, c], m), H([l, u], h, { deep: !0 }), ca(() => JSON.parse(JSON.stringify(s.value)), g, { debounce: t.debounce || 1e3 });
	async function _() {
		!Xy.has(n) && p.value.length ? Xy.add(n) : (Xy.add(n), await m());
	}
	return t.immediate !== !1 && (N(_), P(_)), {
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
		query: s,
		hydrate: _
	};
}
var Qy = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function $y(e) {
	return Number(e) >= 0;
}
function e2(e) {
	return typeof e == "object" && !!e;
}
function t2(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function n2(e) {
	if (!e2(e) || t2(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function r2(e, t) {
	return Object.keys(t).forEach((n) => {
		n2(t[n]) && n2(e[n]) ? (e[n] || (e[n] = {}), r2(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function i2(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) $y(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function a2(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ c1(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return o2(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ s1(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ vg(/* @__PURE__ */ y_(e));
			return Qy(i) && Qy(n) ? r2(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !c2(e),
					exists: !0
				};
				let n = s2(t, e);
				return n ? {
					required: !c2(n),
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
function o2(e, t) {
	e.forEach((e) => {
		let n = i2(/* @__PURE__ */ Ff(e) || "");
		e.issues && (o2(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function s2(e, t) {
	if (d2(t) || f2(t)) return t.options.map((t) => s2(e, t)).find(Boolean) ?? null;
	if (!u2(t)) return null;
	if (gt(e)) return t.entries[ht(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		d2(r) && (r = r.options.find((e) => u2(e) && e.entries[t]) ?? r), f2(r) && (r = r.options.find((e) => u2(e) && e.entries[t]) ?? r), u2(r) ? r = r.entries[t] || null : $y(t) && l2(r) && (r = r.item);
	}
	return null;
}
function c2(e) {
	return e.type === "optional";
}
function l2(e) {
	return Qy(e) && "item" in e;
}
function u2(e) {
	return Qy(e) && "entries" in e;
}
function d2(e) {
	return e.type === "intersect";
}
function f2(e) {
	return e.type === "variant";
}
var p2 = class {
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
		if (!t) throw new Di(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, ji.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, ji.emit("layout:set-options", e);
	}
};
ki.proxy(p2), L(/* @__PURE__ */ new Map()), ki.proxy("route");
var m2 = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = wt({
			history: t ? Ct() : Tt(),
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
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && hs(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && hs(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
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
ki.proxy(m2), typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function h2(e) {
	return typeof e == "string" ? `'${e}'` : new g2().serialize(e);
}
var g2 = /*@__PURE__*/ function() {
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
function _2(e, t) {
	return e === t || h2(e) === h2(t);
}
function v2(e, t, n) {
	let r = e.findIndex((e) => _2(e, t)), i = e.findIndex((e) => _2(e, n));
	if (r === -1 || i === -1) return [];
	let [a, o] = [r, i].sort((e, t) => e - t);
	return e.slice(a, o + 1);
}
function y2(e, t = -1e400, n = 1e400) {
	return Math.min(n, Math.max(t, e));
}
function J(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = S(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (ie(r, e), e)];
}
function b2() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
function x2(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
function S2(e) {
	return e == null;
}
function C2(e, t) {
	return S2(e) ? !1 : Array.isArray(e) ? e.some((e) => _2(e, t)) : _2(e, t);
}
function w2(e) {
	return e ? e.flatMap((e) => e.type === n ? w2(e.children) : [e]) : [];
}
var T2 = ["INPUT", "TEXTAREA"];
function E2(e, t, n, r = {}) {
	if (!t || r.enableIgnoredElement && T2.includes(t.nodeName)) return null;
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
	return v || _ ? b = D2(y, t, {
		goForward: _ ? m : c === "ltr" ? d : f,
		loop: s
	}) : h ? b = y.at(0) || null : g && (b = y.at(-1) || null), u && b?.focus(), b;
}
function D2(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
	if (--r === 0) return null;
	let i = e.indexOf(t), a;
	if (a = i === -1 ? n.goForward ? 0 : e.length - 1 : n.goForward ? i + 1 : i - 1, !n.loop && (a < 0 || a >= e.length)) return null;
	let o = e[(a + e.length) % e.length];
	return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? D2(e, o, n, r) : o : null;
}
var [O2, k2] = /*#__PURE__*/ J("ConfigProvider"), A2 = /* @__PURE__ */ new WeakMap();
function j2(e, t) {
	let n = A2.get(e);
	n || (n = {
		owners: /* @__PURE__ */ new Set(),
		original: e.body.style.pointerEvents
	}, A2.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function M2(e, t) {
	let n = A2.get(e);
	n?.owners.delete(t) && n.owners.size === 0 && (A2.delete(e), e.body.style.pointerEvents = n.original);
}
function N2(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function P2(e, t, n = ".", r) {
	if (!N2(t)) return P2(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : N2(a) && N2(i[t]) ? P2(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function F2(e) {
	return (...t) => t.reduce((t, n) => P2(t, n, "", e), {});
}
var I2 = F2(), L2 = Symbol("useBodyScrollLock"), R2 = $i(() => {
	let e = L(/* @__PURE__ */ new Map()), t = L(), n = o(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = O2({ scrollBody: L(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", M2(document, L2), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", Hi && i?.(), t.value = void 0;
	};
	return H(n, (e, o) => {
		if (!Li) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? I2({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), Hi && (i = fa(document, "touchmove", (e) => V2(e), { passive: !1 })), k(() => {
			n.value && (j2(document, L2), document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function z2(e) {
	let t = Math.random().toString(36).substring(2, 7), n = R2();
	n.value.set(t, e ?? !1);
	let r = o({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return oa(() => {
		n.value.delete(t);
	}), r;
}
function B2(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : B2(t);
	}
}
function V2(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && B2(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function H2(e, t) {
	return e - t * Math.floor(e / t);
}
var U2 = 1721426;
function W2(e, t, n, r) {
	t = K2(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : G2(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function G2(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function K2(e, t) {
	return e === "BC" ? 1 - t : t;
}
function q2(e) {
	let t = "AD";
	return e <= 0 && (t = "BC", e = 1 - e), [t, e];
}
var J2 = {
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
}, Y2 = class {
	fromJulianDay(e) {
		let t = e, n = t - U2, r = Math.floor(n / 146097), i = H2(n, 146097), a = Math.floor(i / 36524), o = H2(i, 36524), s = Math.floor(o / 1461), c = H2(o, 1461), l = Math.floor(c / 365), [u, d] = q2(r * 400 + a * 100 + s * 4 + l + +(a !== 4 && l !== 4)), f = t - W2(u, d, 1, 1), p = 2;
		t < W2(u, d, 3, 1) ? p = 0 : G2(d) && (p = 1);
		let m = Math.floor(((f + p) * 12 + 373) / 367);
		return new f3(u, d, m, t - W2(u, d, m, 1) + 1);
	}
	toJulianDay(e) {
		return W2(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return J2[G2(e.year) ? "leapyear" : "standard"][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return G2(e.year) ? 366 : 365;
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
}, X2 = {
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
function Z2(e, t) {
	return t = P4(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function Q2(e, t) {
	return t = P4(t, e.calendar), e = m4(e), t = m4(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
function $2(e, t) {
	return t4(e.calendar, t.calendar) && Z2(e, t);
}
function e4(e, t) {
	return t4(e.calendar, t.calendar) && Q2(e, t);
}
function t4(e, t) {
	return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
}
function n4(e, t) {
	return Z2(e, o4(t));
}
var r4 = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function i4(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? r4[n] : y4(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function a4(e) {
	return A4(Date.now(), e);
}
function o4(e) {
	return M4(a4(e));
}
function s4(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function c4(e, t) {
	return l4(e) - l4(t);
}
function l4(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var u4 = null, d4 = !1;
function f4() {
	return u4 ??= new Intl.DateTimeFormat().resolvedOptions().timeZone, u4;
}
function p4() {
	return d4;
}
function m4(e) {
	return e.subtract({ days: e.day - 1 });
}
function h4(e) {
	return e.add({ days: e.calendar.getDaysInMonth(e) - e.day });
}
var g4 = /* @__PURE__ */ new Map(), _4 = /* @__PURE__ */ new Map();
function v4(e) {
	if (Intl.Locale) {
		let t = g4.get(e);
		return t || (t = new Intl.Locale(e).maximize().region, t && g4.set(e, t)), t;
	}
	let t = e.split("-")[1];
	return t === "u" ? void 0 : t;
}
function y4(e) {
	let t = _4.get(e);
	if (!t) {
		if (Intl.Locale) {
			let n = new Intl.Locale(e);
			if ("getWeekInfo" in n && (t = n.getWeekInfo(), t)) return _4.set(e, t), t.firstDay;
		}
		let n = v4(e);
		if (e.includes("-fw-")) {
			let n = e.split("-fw-")[1].split("-")[0];
			t = n === "mon" ? { firstDay: 1 } : n === "tue" ? { firstDay: 2 } : n === "wed" ? { firstDay: 3 } : n === "thu" ? { firstDay: 4 } : n === "fri" ? { firstDay: 5 } : n === "sat" ? { firstDay: 6 } : { firstDay: 0 };
		} else t = e.includes("-ca-iso8601") ? { firstDay: 1 } : { firstDay: n && X2[n] || 0 };
		_4.set(e, t);
	}
	return t.firstDay;
}
function b4(e) {
	return e = P4(e, new Y2()), x4(K2(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function x4(e, t, n, r, i, a, o) {
	let s = /* @__PURE__ */ new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function S4(e, t) {
	if (t === "UTC") return 0;
	if (e > 0 && t === f4() && !p4()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = w4(e, t);
	return x4(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var C4 = /* @__PURE__ */ new Map();
function w4(e, t) {
	let n = C4.get(t);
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
	}), C4.set(t, n));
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
var T4 = 864e5;
function E4(e, t, n, r) {
	return (n === r ? [n] : [n, r]).filter((n) => D4(e, t, n));
}
function D4(e, t, n) {
	let r = w4(n, t);
	return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
}
function O4(e, t, n = "compatible") {
	let r = N4(e);
	if (t === "UTC") return b4(r);
	if (t === f4() && n === "compatible" && !p4()) {
		r = P4(r, new Y2());
		let e = /* @__PURE__ */ new Date(), t = K2(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = b4(r), a = S4(i - T4, t), o = S4(i + T4, t), s = E4(r, t, i - a, i - o);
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
function k4(e, t, n = "compatible") {
	return new Date(O4(e, t, n));
}
function A4(e, t) {
	let n = S4(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new m3(i < 1 ? "BC" : "AD", i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function j4(e, t) {
	return A4(e.getTime(), t);
}
function M4(e) {
	return new f3(e.calendar, e.era, e.year, e.month, e.day);
}
function N4(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if ("timeZone" in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if ("hour" in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new p3(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function P4(e, t) {
	if (t4(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, W4(r), r;
}
function F4(e, t, n) {
	return e instanceof m3 ? e.timeZone === t ? e : L4(e, t) : A4(O4(e, t, n), t);
}
function I4(e) {
	let t = b4(e) - e.offset;
	return new Date(t);
}
function L4(e, t) {
	return P4(A4(b4(e) - e.offset, t), e.calendar);
}
var R4 = 36e5;
function z4(e, t) {
	let n = e.copy(), r = "hour" in n ? Q4(n, t) : 0;
	B4(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, V4(n), U4(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, H4(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		let e = n.calendar.isInverseEra?.(n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let a = n.calendar.getMonthsInYear(n);
	return n.month > a && (n.month = a, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function B4(e, t) {
	e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function V4(e) {
	for (; e.month < 1;) B4(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, B4(e, 1);
}
function H4(e) {
	for (; e.day < 1;) e.month--, V4(e), e.day += e.calendar.getDaysInMonth(e);
	for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, V4(e);
}
function U4(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function W4(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), U4(e);
}
function G4(e) {
	let t = {};
	for (let n in e) typeof e[n] == "number" && (t[n] = -e[n]);
	return t;
}
function K4(e, t) {
	return z4(e, G4(t));
}
function q4(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), W4(n), n;
}
function J4(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), X4(n), n;
}
function Y4(e) {
	e.second += Math.floor(e.millisecond / 1e3), e.millisecond = Z4(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = Z4(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = Z4(e.minute, 60);
	let t = Math.floor(e.hour / 24);
	return e.hour = Z4(e.hour, 24), t;
}
function X4(e) {
	e.millisecond = Math.max(0, Math.min(e.millisecond, 1e3)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function Z4(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function Q4(e, t) {
	return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, Y4(e);
}
function $4(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "era": {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error("Invalid era: " + e.era);
			a = t3(a, n, 0, t.length - 1, r?.round), i.era = t[a], W4(i);
			break;
		}
		case "year":
			i.calendar.isInverseEra?.(i) && (n = -n), i.year = t3(e.year, n, -1e400, 9999, r?.round), i.year === -1e400 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case "month":
			i.month = t3(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case "day":
			i.day = t3(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), W4(i), i;
}
function e3(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "hour": {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = t3(t, n, a, o, r?.round);
			break;
		}
		case "minute":
			i.minute = t3(e.minute, n, 0, 59, r?.round);
			break;
		case "second":
			i.second = t3(e.second, n, 0, 59, r?.round);
			break;
		case "millisecond":
			i.millisecond = t3(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return i;
}
function t3(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function n3(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? O4(z4(N4(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : b4(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, P4(A4(n, e.timeZone), e.calendar);
}
function r3(e, t) {
	return n3(e, G4(t));
}
function i3(e, t, n, r) {
	switch (t) {
		case "hour": {
			let t = 0, i = 23;
			if (r?.hourCycle === 12) {
				let n = e.hour >= 12;
				t = n ? 12 : 0, i = n ? 23 : 11;
			}
			let a = N4(e), o = P4(J4(a, { hour: t }), new Y2()), s = [O4(o, e.timeZone, "earlier"), O4(o, e.timeZone, "later")].filter((t) => A4(t, e.timeZone).day === o.day)[0], c = P4(J4(a, { hour: i }), new Y2()), l = [O4(c, e.timeZone, "earlier"), O4(c, e.timeZone, "later")].filter((t) => A4(t, e.timeZone).day === c.day).pop(), u = b4(e) - e.offset, d = Math.floor(u / R4), f = u % R4;
			return u = t3(d, n, Math.floor(s / R4), Math.floor(l / R4), r?.round) * R4 + f, P4(A4(u, e.timeZone), e.calendar);
		}
		case "minute":
		case "second":
		case "millisecond": return e3(e, t, n, r);
		case "era":
		case "year":
		case "month":
		case "day": return P4(A4(O4($4(N4(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
		default: throw Error("Unsupported field " + t);
	}
}
function a3(e, t, n) {
	let r = N4(e), i = J4(q4(r, t), t);
	return i.compare(r) === 0 ? e : P4(A4(O4(i, e.timeZone, n), e.timeZone), e.calendar);
}
function o3(e) {
	return `${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.second).padStart(2, "0")}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ""}`;
}
function s3(e) {
	let t = P4(e, new Y2()), n;
	return n = t.era === "BC" ? t.year === 1 ? "0000" : "-" + String(Math.abs(1 - t.year)).padStart(6, "00") : String(t.year).padStart(4, "0"), `${n}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}
function c3(e) {
	return `${s3(e)}T${o3(e)}`;
}
function l3(e) {
	let t = Math.sign(e) < 0 ? "-" : "+";
	e = Math.abs(e);
	let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
	return i !== 0 && (a += `:${String(i).padStart(2, "0")}`), a;
}
function u3(e) {
	return `${c3(e)}${l3(e.offset)}[${e.timeZone}]`;
}
function d3(e) {
	let t = typeof e[0] == "object" ? e.shift() : new Y2(), n;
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
var f3 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = d3(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, W4(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return z4(this, e);
	}
	subtract(e) {
		return K4(this, e);
	}
	set(e) {
		return q4(this, e);
	}
	cycle(e, t, n) {
		return $4(this, e, t, n);
	}
	toDate(e) {
		return k4(this, e);
	}
	toString() {
		return s3(this);
	}
	compare(e) {
		return s4(this, e);
	}
}, p3 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = d3(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, W4(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return z4(this, e);
	}
	subtract(e) {
		return K4(this, e);
	}
	set(e) {
		return q4(J4(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case "era":
			case "year":
			case "month":
			case "day": return $4(this, e, t, n);
			default: return e3(this, e, t, n);
		}
	}
	toDate(e, t) {
		return k4(this, e, t);
	}
	toString() {
		return c3(this);
	}
	compare(e) {
		let t = s4(this, e);
		return t === 0 ? c4(this, N4(e)) : t;
	}
}, m3 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = d3(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, W4(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return n3(this, e);
	}
	subtract(e) {
		return r3(this, e);
	}
	set(e, t) {
		return a3(this, e, t);
	}
	cycle(e, t, n) {
		return i3(this, e, t, n);
	}
	toDate() {
		return I4(this);
	}
	toString() {
		return u3(this);
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - F4(e, this.timeZone).toDate().getTime();
	}
}, h3 = [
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
], g3 = [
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
], _3 = [
	1867,
	1911,
	1925,
	1988,
	2018
], v3 = [
	"meiji",
	"taisho",
	"showa",
	"heisei",
	"reiwa"
];
function y3(e) {
	let t = h3.findIndex(([t, n, r]) => e.year < t || e.year === t && e.month < n || e.year === t && e.month === n && e.day < r);
	return t === -1 ? h3.length - 1 : t === 0 ? 0 : t - 1;
}
function b3(e) {
	let t = _3[v3.indexOf(e.era)];
	if (!t) throw Error("Unknown era: " + e.era);
	return new f3(e.year + t, e.month, e.day);
}
var x3 = class extends Y2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = y3(t);
		return new f3(this, v3[n], t.year - _3[n], t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(b3(e));
	}
	balanceDate(e) {
		let t = b3(e), n = y3(t);
		v3[n] !== e.era && (e.era = v3[n], e.year = t.year - _3[n]), this.constrainDate(e);
	}
	constrainDate(e) {
		let t = v3.indexOf(e.era), n = g3[t];
		if (n != null) {
			let [r, i, a] = n, o = r - _3[t];
			e.year = Math.max(1, Math.min(o, e.year)), e.year === o && (e.month = Math.min(i, e.month), e.month === i && (e.day = Math.min(a, e.day)));
		}
		if (e.year === 1 && t >= 0) {
			let [, n, r] = h3[t];
			e.month = Math.max(n, e.month), e.month === n && (e.day = Math.max(r, e.day));
		}
	}
	getEras() {
		return v3;
	}
	getYearsInEra(e) {
		let t = v3.indexOf(e.era), n = h3[t], r = h3[t + 1];
		if (r == null) return 9999 - n[0] + 1;
		let i = r[0] - n[0];
		return (e.month < r[1] || e.month === r[1] && e.day < r[2]) && i++, i;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(b3(e));
	}
	getMinimumMonthInYear(e) {
		let t = S3(e);
		return t ? t[1] : 1;
	}
	getMinimumDayInMonth(e) {
		let t = S3(e);
		return t && e.month === t[1] ? t[2] : 1;
	}
	constructor(...e) {
		super(...e), this.identifier = "japanese";
	}
};
function S3(e) {
	if (e.year === 1) return h3[v3.indexOf(e.era)];
}
var C3 = -543, w3 = class extends Y2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = K2(t.era, t.year);
		return new f3(this, n - C3, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(T3(e));
	}
	getEras() {
		return ["BE"];
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(T3(e));
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = "buddhist";
	}
};
function T3(e) {
	let [t, n] = q2(e.year + C3);
	return new f3(t, n, e.month, e.day);
}
var E3 = 1911;
function D3(e) {
	return e.era === "minguo" ? e.year + E3 : 1 - e.year + E3;
}
function O3(e) {
	let t = e - E3;
	return t > 0 ? ["minguo", t] : ["before_minguo", 1 - t];
}
var k3 = class extends Y2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), [n, r] = O3(K2(t.era, t.year));
		return new f3(this, n, r, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(A3(e));
	}
	getEras() {
		return ["before_minguo", "minguo"];
	}
	balanceDate(e) {
		let [t, n] = O3(D3(e));
		e.era = t, e.year = n;
	}
	isInverseEra(e) {
		return e.era === "before_minguo";
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(A3(e));
	}
	getYearsInEra(e) {
		return e.era === "before_minguo" ? 9999 : 8088;
	}
	constructor(...e) {
		super(...e), this.identifier = "roc";
	}
};
function A3(e) {
	let [t, n] = q2(D3(e));
	return new f3(t, n, e.month, e.day);
}
var j3 = 1948320, M3 = [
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
], N3 = class {
	fromJulianDay(e) {
		let t = e - j3, n = 1 + Math.floor((33 * t + 3) / 12053), r = t - (365 * (n - 1) + Math.floor((8 * n + 21) / 33)), i = Math.floor(r < 216 ? r / 31 : (r - 6) / 30), a = r - M3[i] + 1;
		return new f3(this, n, i + 1, a);
	}
	toJulianDay(e) {
		let t = 1948319 + 365 * (e.year - 1) + Math.floor((8 * e.year + 21) / 33);
		return t += M3[e.month - 1], t += e.day, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInMonth(e) {
		return e.month <= 6 ? 31 : e.month <= 11 || H2(25 * e.year + 11, 33) < 8 ? 30 : 29;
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
}, P3 = 78, F3 = 80, I3 = class extends Y2 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = t.year - P3, r = e - W2(t.era, t.year, 1, 1), i;
		r < F3 ? (n--, i = G2(t.year - 1) ? 31 : 30, r += i + 155 + 90 + 10) : (i = G2(t.year) ? 31 : 30, r -= F3);
		let a, o;
		if (r < i) a = 1, o = r + 1;
		else {
			let e = r - i;
			e < 155 ? (a = Math.floor(e / 31) + 2, o = e % 31 + 1) : (e -= 155, a = Math.floor(e / 30) + 7, o = e % 30 + 1);
		}
		return new f3(this, n, a, o);
	}
	toJulianDay(e) {
		let [t, n] = q2(e.year + P3), r, i;
		return G2(n) ? (r = 31, i = W2(t, n, 3, 21)) : (r = 30, i = W2(t, n, 3, 22)), e.month === 1 ? i + e.day - 1 : (i += r + Math.min(e.month - 2, 5) * 31, e.month >= 8 && (i += (e.month - 7) * 30), i += e.day - 1, i);
	}
	getDaysInMonth(e) {
		return e.month === 1 && G2(e.year + P3) || e.month >= 2 && e.month <= 6 ? 31 : 30;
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
}, L3 = 1948440, R3 = 1948439, z3 = 1300, B3 = 1600, V3 = 460322;
function H3(e, t, n, r) {
	return r + Math.ceil(29.5 * (n - 1)) + (t - 1) * 354 + Math.floor((3 + 11 * t) / 30) + e - 1;
}
function U3(e, t, n) {
	let r = Math.floor((30 * (n - t) + 10646) / 10631), i = Math.min(12, Math.ceil((n - (29 + H3(t, r, 1, 1))) / 29.5) + 1);
	return new f3(e, r, i, n - H3(t, r, i, 1) + 1);
}
function W3(e) {
	return (14 + 11 * e) % 30 < 11;
}
var G3 = class {
	fromJulianDay(e) {
		return U3(this, L3, e);
	}
	toJulianDay(e) {
		return H3(L3, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = 29 + e.month % 2;
		return e.month === 12 && W3(e.year) && t++, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInYear(e) {
		return W3(e.year) ? 355 : 354;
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
}, K3 = class extends G3 {
	fromJulianDay(e) {
		return U3(this, R3, e);
	}
	toJulianDay(e) {
		return H3(R3, e.year, e.month, e.day);
	}
	constructor(...e) {
		super(...e), this.identifier = "islamic-tbla";
	}
}, q3 = "qgpUDckO1AbqBmwDrQpVBakGkgepC9QF2gpcBS0NlQZKB1QLagutBa4ETwoXBYsGpQbVCtYCWwmdBE0KJg2VDawFtgm6AlsKKwWVCsoG6Qr0AnYJtgJWCcoKpAvSC9kF3AJtCU0FpQpSC6ULtAW2CVcFlwJLBaMGUgdlC2oFqworBZUMSg2lDcoF1gpXCasESwmlClILagt1BXYCtwhbBFUFqQW0BdoJ3QRuAjYJqgpUDbIN1QXaAlsJqwRVCkkLZAtxC7QFtQpVCiUNkg7JDtQG6QprCasEkwpJDaQNsg25CroEWworBZUKKgtVC1wFvQQ9Ah0JlQpKC1oLbQW2AjsJmwRVBqkGVAdqC2wFrQpVBSkLkgupC9QF2gpaBasKlQVJB2QHqgu1BbYCVgpNDiULUgtqC60FrgIvCZcESwalBqwG1gpdBZ0ETQoWDZUNqgW1BdoCWwmtBJUFygbkBuoK9QS2AlYJqgpUC9IL2QXqAm0JrQSVCkoLpQuyBbUJ1gSXCkcFkwZJB1ULagVrCisFiwpGDaMNygXWCtsEawJLCaUKUgtpC3UFdgG3CFsCKwVlBbQF2gntBG0BtgimClINqQ3UBdoKWwmrBFMGKQdiB6kLsgW1ClUFJQuSDckO0gbpCmsFqwRVCikNVA2qDbUJugQ7CpsETQqqCtUK2gJdCV4ELgqaDFUNsga5BroEXQotBZUKUguoC7QLuQXaAloJSgukDdEO6AZqC20FNQWVBkoNqA3UDdoGWwWdAisGFQtKC5ULqgWuCi4JjwwnBZUGqgbWCl0FnQI=", J3, Y3;
function X3(e) {
	return V3 + Y3[e - z3];
}
function Z3(e, t) {
	let n = e - z3, r = 1 << 11 - (t - 1);
	return (J3[n] & r) === 0 ? 29 : 30;
}
function Q3(e, t) {
	let n = X3(e);
	for (let r = 1; r < t; r++) n += Z3(e, r);
	return n;
}
function $3(e) {
	return Y3[e + 1 - z3] - Y3[e - z3];
}
var e6 = class extends G3 {
	constructor() {
		if (super(), this.identifier = "islamic-umalqura", J3 ||= new Uint16Array(Uint8Array.from(atob(q3), (e) => e.charCodeAt(0)).buffer), !Y3) {
			Y3 = /* @__PURE__ */ new Uint32Array(301);
			let e = 0;
			for (let t = z3; t <= B3; t++) {
				Y3[t - z3] = e;
				for (let n = 1; n <= 12; n++) e += Z3(t, n);
			}
		}
	}
	fromJulianDay(e) {
		let t = e - L3, n = X3(z3), r = X3(B3);
		if (t < n || t > r) return super.fromJulianDay(e);
		{
			let e = 1299, n = 1, r = 1;
			for (; r > 0;) {
				e++, r = t - X3(e) + 1;
				let i = $3(e);
				if (r === i) {
					n = 12;
					break;
				}
				if (r < i) {
					let t = Z3(e, n);
					for (n = 1; r > t;) r -= t, n++, t = Z3(e, n);
					break;
				}
			}
			return new f3(this, e, n, t - Q3(e, n) + 1);
		}
	}
	toJulianDay(e) {
		return e.year < z3 || e.year > B3 ? super.toJulianDay(e) : L3 + Q3(e.year, e.month) + (e.day - 1);
	}
	getDaysInMonth(e) {
		return e.year < z3 || e.year > B3 ? super.getDaysInMonth(e) : Z3(e.year, e.month);
	}
	getDaysInYear(e) {
		return e.year < z3 || e.year > B3 ? super.getDaysInYear(e) : $3(e.year);
	}
}, t6 = 347997, n6 = 25920, r6 = 765433;
function i6(e) {
	return H2(e * 7 + 1, 19) < 7;
}
function a6(e) {
	let t = Math.floor((235 * e - 234) / 19), n = 12084 + 13753 * t, r = t * 29 + Math.floor(n / 25920);
	return H2(3 * (r + 1), 7) < 3 && (r += 1), r;
}
function o6(e) {
	let t = a6(e - 1), n = a6(e);
	return a6(e + 1) - n === 356 ? 2 : +(n - t === 382);
}
function s6(e) {
	return a6(e) + o6(e);
}
function c6(e) {
	return s6(e + 1) - s6(e);
}
function l6(e) {
	let t = c6(e);
	switch (t > 380 && (t -= 30), t) {
		case 353: return 0;
		case 354: return 1;
		case 355: return 2;
	}
}
function u6(e, t) {
	if (t >= 6 && !i6(e) && t++, t === 4 || t === 7 || t === 9 || t === 11 || t === 13) return 29;
	let n = l6(e);
	return t === 2 ? n === 2 ? 30 : 29 : t === 3 ? n === 0 ? 29 : 30 : t === 6 ? i6(e) ? 30 : 0 : 30;
}
var d6 = class {
	fromJulianDay(e) {
		let t = e - t6, n = t * n6 / r6, r = Math.floor((19 * n + 234) / 235) + 1, i = s6(r), a = Math.floor(t - i);
		for (; a < 1;) r--, i = s6(r), a = Math.floor(t - i);
		let o = 1, s = 0;
		for (; s < a;) s += u6(r, o), o++;
		o--, s -= u6(r, o);
		let c = a - s;
		return new f3(this, r, o, c);
	}
	toJulianDay(e) {
		let t = s6(e.year);
		for (let n = 1; n < e.month; n++) t += u6(e.year, n);
		return t + e.day + t6;
	}
	getDaysInMonth(e) {
		return u6(e.year, e.month);
	}
	getMonthsInYear(e) {
		return i6(e.year) ? 13 : 12;
	}
	getDaysInYear(e) {
		return c6(e.year);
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
		t.year !== e.year && (i6(t.year) && !i6(e.year) && t.month > 6 ? e.month-- : !i6(t.year) && i6(e.year) && t.month > 6 && e.month++);
	}
	constructor() {
		this.identifier = "hebrew";
	}
}, f6 = 1723856, p6 = 1824665, m6 = 5500;
function h6(e, t, n, r) {
	return e + 365 * t + Math.floor(t / 4) + 30 * (n - 1) + r - 1;
}
function g6(e, t) {
	let n = Math.floor(4 * (t - e) / 1461), r = 1 + Math.floor((t - h6(e, n, 1, 1)) / 30);
	return [
		n,
		r,
		t + 1 - h6(e, n, r, 1)
	];
}
function _6(e) {
	return Math.floor(e % 4 / 3);
}
function v6(e, t) {
	return t % 13 == 0 ? _6(e) + 5 : 30;
}
var y6 = class {
	fromJulianDay(e) {
		let [t, n, r] = g6(f6, e), i = "AM";
		return t <= 0 && (i = "AA", t += m6), new f3(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "AA" && (t -= m6), h6(f6, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		return v6(e.year, e.month);
	}
	getMonthsInYear() {
		return 13;
	}
	getDaysInYear(e) {
		return 365 + _6(e.year);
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
}, b6 = class extends y6 {
	fromJulianDay(e) {
		let [t, n, r] = g6(f6, e);
		return t += m6, new f3(this, "AA", t, n, r);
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
}, x6 = class extends y6 {
	fromJulianDay(e) {
		let [t, n, r] = g6(p6, e), i = "CE";
		return t <= 0 && (i = "BCE", t = 1 - t), new f3(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), h6(p6, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), v6(t, e.month);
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
function S6(e) {
	switch (e) {
		case "buddhist": return new w3();
		case "ethiopic": return new y6();
		case "ethioaa": return new b6();
		case "coptic": return new x6();
		case "hebrew": return new d6();
		case "indian": return new I3();
		case "islamic-civil": return new G3();
		case "islamic-tbla": return new K3();
		case "islamic-umalqura": return new e6();
		case "japanese": return new x3();
		case "persian": return new N3();
		case "roc": return new k3();
		default: return new Y2();
	}
}
var C6 = /* @__PURE__ */ new Map(), w6 = class {
	constructor(e, t = {}) {
		this.formatter = E6(e, t), this.options = t;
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
		return A6() && (this.resolvedHourCycle ||= j6(e.locale, this.options), e.hourCycle = this.resolvedHourCycle, e.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12"), e.calendar === "ethiopic-amete-alem" && (e.calendar = "ethioaa"), e;
	}
}, T6 = {
	true: { ja: "h11" },
	false: {}
};
function E6(e, t = {}) {
	if (typeof t.hour12 == "boolean" && O6()) {
		t = { ...t };
		let n = T6[String(t.hour12)][e.split("-")[0]], r = t.hour12 ? "h12" : "h23";
		t.hourCycle = n ?? r, delete t.hour12;
	}
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (C6.has(n)) return C6.get(n);
	let r = new Intl.DateTimeFormat(e, t);
	return C6.set(n, r), r;
}
var D6 = null;
function O6() {
	return D6 ??= new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		hour12: !1
	}).format(new Date(2020, 2, 3, 0)) === "24", D6;
}
var k6 = null;
function A6() {
	return k6 ??= new Intl.DateTimeFormat("fr", {
		hour: "numeric",
		hour12: !1
	}).resolvedOptions().hourCycle === "h12", k6;
}
function j6(e, t) {
	if (!t.timeStyle && !t.hour) return;
	e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ""), e += (e.includes("-u-") ? "" : "-u") + "-nu-latn";
	let n = E6(e, {
		...t,
		timeZone: void 0
	}), r = parseInt(n.formatToParts(new Date(2020, 2, 3, 0)).find((e) => e.type === "hour").value, 10), i = parseInt(n.formatToParts(new Date(2020, 2, 3, 23)).find((e) => e.type === "hour").value, 10);
	if (r === 0 && i === 23) return "h23";
	if (r === 24 && i === 23) return "h24";
	if (r === 0 && i === 11) return "h11";
	if (r === 12 && i === 11) return "h12";
	throw Error("Unexpected hour cycle result");
}
function M6(e, t = f4()) {
	return P6(e) ? e.toDate() : e.toDate(t);
}
function N6(e) {
	return e instanceof p3;
}
function P6(e) {
	return e instanceof m3;
}
function F6(e) {
	return N6(e) || P6(e);
}
function I6(e) {
	if (e instanceof Date) {
		let t = e.getFullYear(), n = e.getMonth() + 1;
		return new Date(t, n, 0).getDate();
	}
	return e.set({ day: 100 }).day;
}
function L6(e, t) {
	return e.compare(t) < 0;
}
function R6(e, t) {
	return e.compare(t) > 0;
}
function z6(e, t, n) {
	let r = i4(e, n, "sun");
	return t > r ? e.subtract({ days: r + 7 - t }) : t === r ? e : e.subtract({ days: r - t });
}
function B6(e, t, n) {
	let r = i4(e, n, "sun"), i = t === 0 ? 6 : t - 1;
	return r === i ? e : r > i ? e.add({ days: 7 - r + i }) : e.add({ days: i - r });
}
function V6(e, t, n) {
	return e === t ? !0 : Array.isArray(e) || Array.isArray(t) ? !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !1 : e.every((e, r) => {
		let i = t[r];
		return !!i && n(e, i);
	}) : !e || !t ? !1 : n(e, t);
}
function H6(e) {
	return Array.isArray(e) ? e.at(-1) : e;
}
function U6(e) {
	let { defaultValue: t, defaultPlaceholder: n, granularity: r = "day", locale: i = "en" } = e;
	if (Array.isArray(t) && t.length) return t.at(-1).copy();
	if (t && !Array.isArray(t)) return t.copy();
	if (n) return n.copy();
	let a = /* @__PURE__ */ new Date(), o = a.getFullYear(), s = a.getMonth() + 1, c = a.getDate(), l = [
		"hour",
		"minute",
		"second"
	], u = S6(new w6(i).resolvedOptions().calendar);
	return l.includes(r ?? "day") ? P4(new p3(o, s, c, 0, 0, 0), u) : P4(new f3(o, s, c), u);
}
function W6(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
function G6(e) {
	let t = e.querySelector("[data-selected]");
	if (t) return t.focus();
	let n = e.querySelector("[data-today]");
	if (n) return n.focus();
	let r = e.querySelector("[data-value]:not([data-outside-view]):not([data-disabled])");
	if (r) return r.focus();
}
function K6(e, t) {
	let n = [], r = e.add({ days: 1 }), i = t;
	for (; r.compare(i) < 0;) n.push(r), r = r.add({ days: 1 });
	return n;
}
function q6(e) {
	let { dateObj: t, weekStartsOn: n, fixedWeeks: r, locale: i } = e, a = I6(t), o = Array.from({ length: a }, (e, n) => t.set({ day: n + 1 })), s = m4(t), c = h4(t), l = z6(s, n, i), u = B6(c, n, i), d = K6(l.subtract({ days: 1 }), s), f = K6(c, u.add({ days: 1 })), p = d.length + o.length + f.length;
	if (r && p < 42) {
		let e = 42 - p, n = f.at(-1);
		n ||= h4(t);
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
		rows: W6(m, 7)
	};
}
function J6(e) {
	let { numberOfMonths: t, dateObj: n, ...r } = e, i = [];
	if (!t || t === 1) return i.push(q6({
		...r,
		dateObj: n
	})), i;
	i.push(q6({
		...r,
		dateObj: n
	}));
	for (let e = 1; e < t; e++) {
		let t = n.add({ months: e });
		i.push(q6({
			...r,
			dateObj: t
		}));
	}
	return i;
}
function Y6(e) {
	return (1 - i4(new f3(2025, 1, 6), e) + 7) % 7;
}
function X6(e) {
	let { baseDate: t, boundary: n, locale: r, weekStartsOn: i } = e, a = n === "start" ? z6(t, i, r) : B6(t, i, r), o = n === "start" ? -1 : 1;
	nb({
		...e,
		target: a,
		directionSign: o,
		allowOutsideView: !0
	});
}
function Z6(e) {
	let { baseDate: t, isNext: n, isYear: r, isOutsideVisibleView: i } = e, a = n ? 1 : -1, o = tb(Q6(t, r ? "year" : "month", a), e.minValue, e.maxValue), s = (e) => (r ? e.add({ years: a }) : e.add({ months: a })).set({ day: 1 });
	i(o) && (n && !e.isNextButtonDisabled(s) ? e.nextPage(s) : !n && !e.isPrevButtonDisabled(s) && e.prevPage(s)), nb({
		...e,
		target: o,
		directionSign: a
	});
}
function Q6(e, t, n) {
	let r = e.add(t === "month" ? { months: n } : { years: n }), i = I6(r), a = Math.min(e.day, i);
	return r.set({ day: a });
}
function $6(e, t) {
	return M4(e).compare(M4(t));
}
function eb(e, t) {
	let n = P4(M4(t), e.calendar);
	return e.set({
		era: n.era,
		year: n.year,
		month: n.month,
		day: n.day
	});
}
function tb(e, t, n) {
	let r = e;
	return t && $6(r, t) < 0 && (r = eb(r, t)), n && $6(r, n) > 0 && (r = eb(r, n)), r;
}
function nb(e) {
	let t = tb(e.target, e.minValue, e.maxValue), n = 0, r = e.minValue && $6(t, e.minValue) === 0, i = e.maxValue && $6(t, e.maxValue) === 0;
	r || i ? r && e.directionSign < 0 ? n = 1 : i && e.directionSign > 0 && (n = -1) : n = e.allowOutsideView ? -e.directionSign : e.directionSign, e.onPlaceholderChange(t), k(() => rb(e.parentElement, t, n, 0, e));
}
function rb(e, t, n, r, i) {
	if (r >= 24) return;
	let a = `[data-value='${t.toString()}']`, o = e.querySelector(`${a}:not([data-outside-view])`) ?? (i.allowOutsideView ? e.querySelector(a) : null);
	if (!o) k(() => rb(e, t, n, r + 1, i));
	else if (o.hasAttribute("data-disabled") || o.hasAttribute("data-unavailable")) {
		if (!n) return;
		let a = tb(t.add({ days: n }), i.minValue, i.maxValue);
		if (a.compare(t) === 0) return;
		i.onPlaceholderChange(a), k(() => rb(e, a, n, r + 1, i));
	} else i.allowOutsideView && o.hasAttribute("data-outside-view") && !o.hasAttribute("tabindex") && o.setAttribute("tabindex", "-1"), o.focus();
}
var ib = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, ab = /android/i;
function ob() {
	return typeof navigator < "u" && ab.test(navigator.userAgent);
}
function sb(e) {
	let t = L(!1), n = L(!0), r = L(!1), i = o(() => t.value && n.value);
	function a() {
		t.value = !0, n.value = !0, r.value = !1;
	}
	function s(e) {
		e.data && (ib.test(e.data) ? (n.value = !0, r.value = !0) : ob() && !r.value && (n.value = !1));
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
		handleCompositionUpdate: s,
		handleCompositionEnd: c
	};
}
function cb(e, t = {}) {
	let n = L(e);
	function r() {
		return n.value;
	}
	function i(e) {
		n.value = e;
	}
	function a(e, r) {
		return new w6(n.value, {
			...t,
			...r
		}).format(e);
	}
	function o(e, t = !0) {
		return F6(e) && t ? a(M6(e), {
			dateStyle: "long",
			timeStyle: "long"
		}) : a(M6(e), { dateStyle: "long" });
	}
	function s(e, r = {}) {
		return new w6(n.value, {
			...t,
			month: "long",
			year: "numeric",
			...r
		}).format(e);
	}
	function c(e, r = {}) {
		return new w6(n.value, {
			...t,
			month: "long",
			...r
		}).format(e);
	}
	function l() {
		let e = o4(f4());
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
			label: c(M6(e.set({ month: t }))),
			value: t
		}));
	}
	function u(e, r = {}) {
		return new w6(n.value, {
			...t,
			year: "numeric",
			...r
		}).format(e);
	}
	function d(e, r) {
		return P6(e) ? new w6(n.value, {
			...t,
			...r,
			timeZone: e.timeZone
		}).formatToParts(M6(e)) : new w6(n.value, {
			...t,
			...r
		}).formatToParts(M6(e));
	}
	function f(e, r = "narrow") {
		return new w6(n.value, {
			...t,
			weekday: r
		}).format(e);
	}
	function p(e, r) {
		let i = new w6(n.value, {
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
function lb(e) {
	let t = O2({ dir: L("ltr") });
	return o(() => e?.value || t.dir?.value || "ltr");
}
function ub(e) {
	let t = _(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[de(i(t))] = (...n) => e(t, ...n);
	}), r;
}
function db(e) {
	let t = o(() => B(e)), n = o(() => new Intl.Collator("en", {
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
var fb = 0;
function pb() {
	be((e) => {
		if (!Li) return;
		let t = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", t[0] ?? mb()), document.body.insertAdjacentElement("beforeend", t[1] ?? mb()), fb++, e(() => {
			fb === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), fb--;
		});
	});
}
function mb() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
function hb(e) {
	return o(() => !he(e) || !!da(e)?.closest("form"));
}
function Y() {
	let e = _(), t = L(), n = o(() => r());
	re(() => {
		n.value !== r() && ge(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : da(t);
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
	function s(n) {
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
		forwardRef: s,
		currentRef: t,
		currentElement: n
	};
}
function gb(e) {
	let t = _(), n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
		let r = (t?.type.props[n]).default;
		return r !== void 0 && (e[n] = r), e;
	}, {}), r = pe(e);
	return o(() => {
		let e = {}, a = t?.vnode.props ?? {};
		return Object.keys(a).forEach((t) => {
			e[i(t)] = a[t];
		}), Object.keys({
			...n,
			...e
		}).reduce((e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e), {});
	});
}
function _b(e, t) {
	let n = gb(e), r = t ? ub(t) : {};
	return o(() => ({
		...n.value,
		...r
	}));
}
function vb() {
	let e = _()?.vnode?.scopeId;
	return e ? { [e]: "" } : {};
}
var yb = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, bb = /* @__PURE__ */ new WeakMap(), xb = /* @__PURE__ */ new WeakMap(), Sb = {}, Cb = 0, wb = function(e) {
	return e && (e.host || wb(e.parentNode));
}, Tb = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = wb(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Eb = function(e, t, n, r) {
	var i = Tb(t, Array.isArray(e) ? e : [e]);
	Sb[n] || (Sb[n] = /* @__PURE__ */ new WeakMap());
	var a = Sb[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (bb.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				bb.set(e, c), a.set(e, l), o.push(e), c === 1 && i && xb.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), Cb++, function() {
		o.forEach(function(e) {
			var t = bb.get(e) - 1, i = a.get(e) - 1;
			bb.set(e, t), a.set(e, i), t || (xb.has(e) || e.removeAttribute(r), xb.delete(e)), i || e.removeAttribute(n);
		}), Cb--, Cb || (bb = /* @__PURE__ */ new WeakMap(), bb = /* @__PURE__ */ new WeakMap(), xb = /* @__PURE__ */ new WeakMap(), Sb = {});
	};
}, Db = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || yb(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Eb(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
function Ob(e) {
	let t;
	H(() => da(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = Db(e) : t && t();
	}), ne(() => {
		t && t();
	});
}
var kb = 0;
function Ab(t, n = "reka") {
	if (t) return t;
	let r, i = O2({ useId: void 0 });
	return r = i.useId ? i.useId() : "useId" in e ? e.useId?.() : `${++kb}`, n ? `${n}-${r}` : r;
}
function jb() {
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
function Mb(e) {
	let t = O2({ locale: L("en") });
	return o(() => e?.value || t.locale?.value || "en");
}
function Nb(e) {
	let t = L(), n = o(() => t.value?.width ?? 0), r = o(() => t.value?.height ?? 0), i;
	return N(() => {
		let n = da(e);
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
	}), ne(() => {
		i?.disconnect(), i = void 0;
	}), {
		width: n,
		height: r
	};
}
function Pb(e, t) {
	let n = L(e);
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
function Fb(e) {
	let t = na("", 1e3);
	return {
		search: t,
		handleTypeaheadSearch: (n, r) => {
			if (t.value += n, e) e(n);
			else {
				let e = b2(), n = r.map((e) => ({
					...e,
					textValue: e.value?.textValue ?? e.ref.textContent?.trim() ?? ""
				})), i = n.find((t) => t.ref === e), a = Lb(n.map((e) => e.textValue), t.value, i?.textValue), o = n.find((e) => e.textValue === a);
				return o && o.ref.focus(), o?.ref;
			}
		},
		resetTypeahead: () => {
			t.value = "";
		}
	};
}
function Ib(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function Lb(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = Ib(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function Rb(e, t) {
	let n = L({}), r = L("none"), i = L(e), a = e.value ? "mounted" : "unmounted", s, c = t.value?.ownerDocument.defaultView ?? ua, { state: l, dispatch: u } = Pb(a, {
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
		if (Li) {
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
			let a = r.value, o = zb(t.value);
			e ? (u("MOUNT"), d("enter"), o === "none" && d("after-enter")) : o === "none" || o === "undefined" || n.value?.display === "none" ? (u("UNMOUNT"), d("leave"), d("after-leave")) : i && a !== o ? (u("ANIMATION_OUT"), d("leave")) : (u("UNMOUNT"), d("after-leave"));
		}
	}, { immediate: !0 });
	let f = (e) => {
		if (e.target !== t.value) return;
		let n = zb(t.value), r = n.includes(CSS.escape(e.animationName)), a = l.value === "mounted" ? "enter" : "leave";
		if (r && (d(`after-${a}`), u("ANIMATION_END"), !i.value)) {
			let e = t.value.style.animationFillMode;
			t.value.style.animationFillMode = "forwards", s = c?.setTimeout(() => {
				t.value?.style.animationFillMode === "forwards" && (t.value.style.animationFillMode = e);
			});
		}
		n === "none" && u("ANIMATION_END");
	}, p = (e) => {
		e.target === t.value && (r.value = zb(t.value));
	}, m = H(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", p), e.addEventListener("animationcancel", f), e.addEventListener("animationend", f)) : (u("ANIMATION_END"), s !== void 0 && c?.clearTimeout(s), t?.removeEventListener("animationstart", p), t?.removeEventListener("animationcancel", f), t?.removeEventListener("animationend", f));
	}, { immediate: !0 }), h = H(l, () => {
		let e = zb(t.value);
		r.value = l.value === "mounted" ? e : "none";
	});
	return ne(() => {
		m(), h(), t.value && (t.value.removeEventListener("animationstart", p), t.value.removeEventListener("animationcancel", f), t.value.removeEventListener("animationend", f)), s !== void 0 && c?.clearTimeout(s);
	}), { isPresent: o(() => ["mounted", "unmountSuspended"].includes(l.value)) };
}
function zb(e) {
	return e && getComputedStyle(e).animationName || "none";
}
var Bb = /*#__PURE__*/ h({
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
		let { present: r, forceMount: i } = me(e), a = L(), { isPresent: o } = Rb(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = w2(s || []);
		let c = _();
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
		return () => i.value || r.value || o.value ? b(t.default({ present: o.value })[0], { ref: (e) => {
			let t = da(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), Vb = /*#__PURE__*/ h({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: n, slots: r }) {
		return () => {
			if (!r.default) return null;
			let e = w2(r.default()), i = e.findIndex((e) => e.type !== t);
			if (i === -1) return e;
			let o = e[i];
			delete o.props?.ref;
			let s = o.props ? O(n, o.props) : n, c = a({
				...o,
				props: {}
			}, s);
			return e.length === 1 ? c : (e[i] = c, e);
		};
	}
}), Hb = [
	"area",
	"img",
	"input"
], X = /*#__PURE__*/ h({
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
		return typeof r == "string" && Hb.includes(r) ? () => b(r, t) : r === "template" ? () => b(Vb, t, { default: n.default }) : () => b(e.as, t, { default: n.default });
	}
});
function Ub() {
	let e = L();
	return {
		primitiveElement: e,
		currentElement: o(() => ["#text", "#comment"].includes(e.value?.$el.nodeName) ? e.value?.$el.nextElementSibling : da(e))
	};
}
var [Wb, Gb] = /*#__PURE__*/ J("CollapsibleRoot"), [Kb, qb] = /*#__PURE__*/ J("AccordionRoot"), Jb = /* @__PURE__ */ function(e) {
	return e.Open = "open", e.Closed = "closed", e;
}(Jb || {}), [Yb, Xb] = /*#__PURE__*/ J("AccordionItem"), [Zb, Qb] = /*#__PURE__*/ J("DialogRoot"), $b = /* @__PURE__ */ h({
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
		let n = e, r = wa(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = L(), a = L(), { modal: o, unmountOnHide: s } = me(n);
		return Qb({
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
}), e8 = /* @__PURE__ */ h({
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
		let n = Zb();
		return (r, i) => (F(), s(B(X), O(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: i[0] ||= (e) => B(n).onOpenChange(!1)
		}), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), t8 = "dismissableLayer.pointerDownOutside", n8 = "dismissableLayer.focusOutside";
function r8(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e.ownerDocument?.defaultView;
	return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function i8(e, t) {
	if (!r8(t)) return !1;
	if (e.contains(t)) return !0;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function a8(e, t, n = !0) {
	let r = L(!1), i = L(() => {});
	return be((a) => {
		if (!Li || !he(n)) return;
		let o = t?.value?.ownerDocument ?? globalThis.document, s = async (n) => {
			let a = n.target;
			if (t?.value && a) {
				if (i8(t.value, a)) o.removeEventListener("click", i.value), r.value = !1;
				else {
					if (n.target && !r.value) {
						let t = { originalEvent: n };
						function r() {
							x2(t8, e, t);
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
		he(n) && (r.value = !0);
	} };
}
function o8(e, t, n = !0) {
	let r = L(!1);
	return be((i) => {
		if (!Li || !he(n)) return;
		let a = t?.value?.ownerDocument ?? globalThis.document, o = async (n) => {
			if (!t?.value) return;
			await k(), await k();
			let i = n.target;
			t.value && i && !i8(t.value, i) && n.target && !r.value && x2(n8, e, { originalEvent: n });
		};
		a.addEventListener("focusin", o), i(() => a.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			he(n) && (r.value = !0);
		},
		onBlurCapture: () => {
			he(n) && (r.value = !1);
		}
	};
}
var s8 = /*#__PURE__*/ I({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set()
}), c8 = /* @__PURE__ */ h({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = Y(), c = o(() => a.value?.ownerDocument ?? globalThis.document), l = o(() => s8.layersRoot), u = o(() => a.value ? Array.from(l.value).indexOf(a.value) : -1), d = o(() => s8.layersWithOutsidePointerEventsDisabled.size > 0), f = o(() => {
			let e = Array.from(l.value), [t] = [...s8.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return u.value >= n;
		}), p = a8(async (e) => {
			let t = [...s8.branches].some((t) => t?.contains(e.target));
			n.present && f.value && !t && (r("pointerDownOutside", e), r("interactOutside", e), await k(), e.defaultPrevented || r("dismiss"));
		}, a, () => n.present), m = o8((e) => {
			let t = [...s8.branches].some((t) => t?.contains(e.target));
			n.present && !t && (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return ga("Escape", (e) => {
			n.present && u.value === l.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}, { target: () => c.value?.defaultView ?? globalThis.window }), H([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			if (e && n && t) {
				let t = e.ownerDocument;
				j2(t, e), s8.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
					s8.layersWithOutsidePointerEventsDisabled.delete(e), M2(t, e);
				});
			}
		}, { immediate: !0 }), H([a, () => n.present], ([e, t], n, r) => {
			e && t && (l.value.add(e), r(() => {
				l.value.delete(e);
			}));
		}, { immediate: !0 }), be((e) => {
			e(() => {
				a.value && (l.value.delete(a.value), s8.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (t, n) => (F(), s(B(X), {
			ref: B(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: M({ pointerEvents: d.value ? f.value ? "auto" : "none" : void 0 }),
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
}), l8 = Pi(() => L([]));
function u8() {
	let e = l8();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = d8(e.value, t), e.value.unshift(t);
		},
		remove(t) {
			e.value = d8(e.value, t), e.value[0]?.resume();
		}
	};
}
function d8(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
var f8 = "focusScope.autoFocusOnMount", p8 = "focusScope.autoFocusOnUnmount", m8 = {
	bubbles: !1,
	cancelable: !0
};
function h8(e, t) {
	let n = t;
	for (; n;) {
		if (e.contains(n)) return !0;
		n = n.getRootNode().host ?? null;
	}
	return !1;
}
function g8(e, { select: t = !1 } = {}) {
	let n = b2();
	for (let r of e) if (S8(r, { select: t }), b2() !== n) return !0;
}
function _8(e) {
	let t = v8(e);
	return [y8(t, e), y8(t.reverse(), e)];
}
function v8(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t.sort((e, t) => e.tabIndex === t.tabIndex ? 0 : e.tabIndex === 0 ? 1 : t.tabIndex === 0 ? -1 : e.tabIndex - t.tabIndex);
}
function y8(e, t) {
	for (let n of e) if (!b8(n, { upTo: t })) return n;
}
function b8(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function x8(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function S8(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = b2();
		e.focus({ preventScroll: !0 }), e !== n && x8(e) && t && e.select();
	}
}
var C8 = /* @__PURE__ */ h({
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
		let n = e, r = t, { currentRef: i, currentElement: a } = Y(), o = L(null), c = u8(), l = /*#__PURE__*/ I({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		be((e) => {
			if (!Li) return;
			let t = a.value;
			if (!n.trapped) return;
			let r = t?.ownerDocument ?? document, i = t ? t.getRootNode() : r;
			function s(e) {
				if (l.paused || !t) return;
				let n = e.target;
				t.contains(n) ? o.value = n : S8(o.value, { select: !0 });
			}
			function c(e) {
				if (l.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || S8(o.value, { select: !0 }));
			}
			function u(e) {
				let n = o.value;
				if (n === null || !e.some((e) => e.removedNodes.length > 0)) return;
				let r = b2();
				r && t.contains(r) || t.contains(n) || S8(t);
			}
			function d(e) {
				if (l.paused || !t) return;
				let n = e.composedPath()[0];
				h8(t, n) || S8(o.value, { select: !0 });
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
			let n = new CustomEvent(f8, m8), i = (e) => r("mountAutoFocus", e);
			e.addEventListener(f8, i), e.dispatchEvent(n), e.removeEventListener(f8, i), n.defaultPrevented || (g8(v8(e), { select: !0 }), b2() === t && S8(e));
		}
		be(async (e) => {
			let t = a.value;
			if (await k(), !t) return;
			n.present !== !1 && c.add(l);
			let i = b2();
			!t.contains(i) && n.present !== !1 && u(t, i), e(() => {
				let e = new CustomEvent(p8, m8), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(p8, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || S8(i ?? document.body, { select: !0 }), t.removeEventListener(p8, n), c.remove(l), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), H(() => n.present, async (e, t) => {
			if (!Li) return;
			if (e === !1 && t === !0) {
				c.remove(l);
				return;
			}
			if (e !== !0 || t !== !1) return;
			c.add(l), await k();
			let n = a.value;
			if (!n) return;
			let r = b2();
			n.contains(r) || u(n, r);
		});
		function d(e) {
			if (!n.loop && !n.trapped || l.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = b2();
			if (t && r) {
				let t = e.currentTarget, [i, a] = _8(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && S8(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && S8(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (t, n) => (F(), s(B(X), {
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
}), w8 = "menu.itemSelect", T8 = ["Enter", " "], E8 = [
	"ArrowDown",
	"PageUp",
	"Home"
], D8 = [
	"ArrowUp",
	"PageDown",
	"End"
], O8 = [...E8, ...D8];
[...T8], [...T8];
function k8(e) {
	return e ? "open" : "closed";
}
function A8(e) {
	let { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
	return r;
}
function j8(e) {
	let t = b2();
	for (let n of e) if (n === t || (n.focus(), b2() !== t)) return;
}
function M8(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function N8(e, t) {
	return t ? M8({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function P8(e) {
	return e.pointerType === "mouse";
}
var F8 = "DialogTitle", I8 = "DialogContent";
function L8({ titleName: e = F8, contentName: t = I8, componentLink: n = "dialog.html#title", titleId: r, descriptionId: i, contentElement: a }) {
	let o = `Warning: \`${t}\` requires a \`${e}\` for the component to be accessible for screen reader users.

If you want to hide the \`${e}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://www.reka-ui.com/docs/components/${n}`, s = `Warning: Missing \`Description\` or \`aria-describedby="undefined"\` for ${t}.`;
	N(() => {
		document.getElementById(r) || console.warn(o);
		let e = a.value?.getAttribute("aria-describedby");
		i && e && (document.getElementById(i) || console.warn(s));
	});
}
var R8 = /* @__PURE__ */ h({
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
		let n = e, r = t, i = Zb(), { forwardRef: a, currentElement: o } = Y();
		return i.titleId ||= Ab(void 0, "reka-dialog-title"), i.descriptionId ||= Ab(void 0, "reka-dialog-description"), N(() => {
			i.contentElement = o, b2() !== document.body && (i.triggerElement.value = b2());
		}), process.env.NODE_ENV !== "production" && L8({
			titleName: "DialogTitle",
			contentName: "DialogContent",
			componentLink: "dialog.html#title",
			titleId: i.titleId,
			descriptionId: i.descriptionId,
			contentElement: o
		}), (t, o) => (F(), s(B(C8), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: o[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: o[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [p(B(c8), O({
				id: B(i).contentId,
				ref: B(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": B(i).descriptionId,
				"aria-labelledby": B(i).titleId,
				"data-state": B(k8)(B(i).open.value)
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
}), z8 = /* @__PURE__ */ h({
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
		let n = e, r = t, i = Zb(), a = ub(r), { forwardRef: c, currentElement: l } = Y();
		Ob(o(() => n.present ? l.value : void 0));
		let u = o(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return H(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (t, r) => (F(), s(R8, O({
			...u.value,
			...B(a)
		}, {
			ref: B(c),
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
}), B8 = /* @__PURE__ */ h({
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
		let n = e, r = ub(t);
		Y();
		let i = Zb(), a = L(!1), c = L(!1), l = o(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return H(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, c.value = !1);
		}), (t, n) => (F(), s(R8, O({
			...l.value,
			...B(r)
		}, {
			present: e.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: n[0] ||= (e) => {
				e.defaultPrevented || (a.value || B(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, c.value = !1;
			},
			onInteractOutside: n[1] ||= (e) => {
				e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (c.value = !0));
				let t = e.target;
				B(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && c.value && e.preventDefault();
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), V8 = /* @__PURE__ */ h({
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
		let n = e, r = t, i = Zb(), a = ub(r), { forwardRef: c } = Y(), l = o(() => n.forceMount || !i.unmountOnHide.value);
		return (t, r) => (F(), s(B(Bb), {
			present: B(i).open.value,
			"force-mount": l.value
		}, {
			default: U(({ present: r }) => [B(i).modal.value ? we((F(), s(z8, O({
				key: 0,
				ref: B(c),
				present: !l.value || r
			}, {
				...n,
				...B(a),
				...t.$attrs
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[ye, e.forceMount || B(i).unmountOnHide.value || r]]) : we((F(), s(B8, O({
				key: 1,
				ref: B(c),
				present: !l.value || r
			}, {
				...n,
				...B(a),
				...t.$attrs
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[ye, e.forceMount || B(i).unmountOnHide.value || r]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), H8 = /* @__PURE__ */ h({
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
		let n = Zb();
		return (e, r) => (F(), s(B(X), O(t, { id: B(n).descriptionId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), U8 = /* @__PURE__ */ h({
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
		let t = e, n = Zb(), r = z2(t.present);
		return H(() => t.present, (e) => r.value = e), Y(), (t, r) => (F(), s(B(X), {
			as: e.as,
			"as-child": e.asChild,
			"data-state": B(n).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: r[0] ||= De(() => {}, [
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
}), W8 = /* @__PURE__ */ h({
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
		let t = e, n = Zb(), { forwardRef: r } = Y(), i = o(() => t.forceMount || !n.unmountOnHide.value);
		return (t, a) => B(n)?.modal.value ? (F(), s(B(Bb), {
			key: 0,
			present: B(n).open.value,
			"force-mount": i.value
		}, {
			default: U(({ present: a }) => [we(p(U8, O(t.$attrs, {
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
			]), [[ye, e.forceMount || B(n).unmountOnHide.value || a]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : c("v-if", !0);
	}
}), G8 = /* @__PURE__ */ h({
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
		let t = e, n = O2({}), i = o(() => t.to ?? n.teleportTo?.value ?? "body"), a = pa();
		return (t, n) => B(a) || e.forceMount ? (F(), s(r, {
			key: 0,
			to: i.value,
			disabled: e.disabled,
			defer: e.defer
		}, [R(t.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : c("v-if", !0);
	}
}), K8 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(G8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), q8 = /* @__PURE__ */ h({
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
		let t = e, n = Zb();
		return Y(), (e, r) => (F(), s(B(X), O(t, { id: B(n).titleId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), J8 = /* @__PURE__ */ h({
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
		let t = e, n = Zb(), { forwardRef: r, currentElement: i } = Y();
		return n.contentId ||= Ab(void 0, "reka-dialog-content"), N(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (F(), s(B(X), O(t, {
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
}), Y8 = /* @__PURE__ */ h({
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
		return Y(), (e, n) => (F(), s(B(e8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [X8, Z8] = /*#__PURE__*/ J("AlertDialogContent"), Q8 = /* @__PURE__ */ h({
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
		let n = e, r = ub(t);
		Y();
		let i = L();
		return Z8({ onCancelElementChange: (e) => {
			i.value = e;
		} }), (e, t) => (F(), s(B(V8), O({
			...n,
			...B(r)
		}, {
			role: "alertdialog",
			onPointerDownOutside: t[0] ||= De(() => {}, ["prevent"]),
			onInteractOutside: t[1] ||= De(() => {}, ["prevent"]),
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
}), $8 = /* @__PURE__ */ h({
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
		let t = e, n = X8(), { forwardRef: r, currentElement: i } = Y();
		return N(() => {
			n.onCancelElementChange(i.value);
		}), (e, n) => (F(), s(B(e8), O(t, { ref: B(r) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ex = /* @__PURE__ */ h({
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
		return Y(), (e, n) => (F(), s(B(H8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), tx = /* @__PURE__ */ h({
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
		return Y(), (e, n) => (F(), s(B(W8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), nx = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(G8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), rx = /* @__PURE__ */ h({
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
		let n = _b(e, t);
		return Y(), (e, t) => (F(), s(B($b), O(B(n), { modal: !0 }), {
			default: U((t) => [R(e.$slots, "default", j(y(t)))]),
			_: 3
		}, 16));
	}
}), ix = /* @__PURE__ */ h({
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
		return Y(), (e, n) => (F(), s(B(q8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ax = /* @__PURE__ */ h({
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
		return Y(), (e, n) => (F(), s(B(J8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ox = "data-reka-collection-item";
function sx(e = {}) {
	let { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`, i;
	if (n) {
		let e = L(/* @__PURE__ */ new Map());
		i = {
			collectionRef: L(),
			itemMap: e
		}, ie(r, i);
	} else i = S(r);
	let a = (e, t = !1) => {
		if (!i.collectionRef.value) return;
		let n = i.itemMap.value.get(e);
		return n && (t || n.ref.dataset.disabled !== "") ? n : void 0;
	}, s = (e = !1) => {
		let t = i.collectionRef.value;
		if (!t) return [];
		let n = Array.from(t.querySelectorAll(`[${ox}]`)), r = new Map(n.map((e, t) => [e, t])), a = Array.from(i.itemMap.value.values()).sort((e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1));
		return e ? a : a.filter((e) => e.ref.dataset.disabled !== "");
	}, c = /*#__PURE__*/ h({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = Ub();
			return H(a, () => {
				i.collectionRef.value = a.value;
			}), () => b(Vb, {
				ref: r,
				...n
			}, t);
		}
	}), l = /*#__PURE__*/ h({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = Ub();
			return be((t) => {
				if (a.value) {
					let n = T(a.value);
					i.itemMap.value.set(n, {
						ref: a.value,
						value: e.value
					}), t(() => i.itemMap.value.delete(n));
				}
			}), () => b(Vb, {
				...n,
				[ox]: "",
				ref: r
			}, t);
		}
	});
	return {
		getItems: s,
		getItem: a,
		reactiveItems: o(() => Array.from(i.itemMap.value.values())),
		itemMapSize: o(() => i.itemMap.value.size),
		CollectionSlot: c,
		CollectionItem: l
	};
}
var cx = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(X), {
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
}), lx = /* @__PURE__ */ h({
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
		let t = e, { primitiveElement: n, currentElement: r } = Ub(), i = o(() => t.checked ?? t.value);
		return H(i, (e, t) => {
			if (!r.value) return;
			let n = r.value, i = window.HTMLInputElement.prototype, a = Object.getOwnPropertyDescriptor(i, "value").set;
			if (a && e !== t) {
				let t = new Event("input", { bubbles: !0 }), r = new Event("change", { bubbles: !0 });
				a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r);
			}
		}), (e, r) => (F(), s(cx, O({
			ref_key: "primitiveElement",
			ref: n
		}, {
			...t,
			...e.$attrs
		}, { as: "input" }), null, 16));
	}
}), ux = /* @__PURE__ */ h({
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
		let t = e, r = o(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), i = o(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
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
		return (a, o) => (F(), l(n, null, [c(" We render single input if it's required "), r.value ? (F(), s(lx, O({ key: e.name }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"])) : (F(!0), l(n, { key: 1 }, oe(i.value, (e) => (F(), s(lx, O({ key: e.name }, { ref_for: !0 }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"]))), 128))], 2112));
	}
});
function dx(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => fx(e, t, n)) : fx(e, t, n);
}
function fx(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : _2(e, t);
}
var px = "rovingFocusGroup.onEntryFocus", mx = {
	bubbles: !1,
	cancelable: !0
}, hx = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function gx(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function _x(e, t, n) {
	let r = gx(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return hx[r];
}
function vx(e, t = !1) {
	let n = b2();
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), b2() !== n)) return;
}
function yx(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var [bx, xx] = /*#__PURE__*/ J("ListboxRoot"), [Sx, Cx] = /*#__PURE__*/ J("ListboxHighlightScroll"), wx = /* @__PURE__ */ h({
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
		let r = e, i = n, { multiple: a, highlightOnHover: o, loop: l, orientation: u, disabled: d, selectionBehavior: f, dir: p } = me(r), { getItems: m, getItem: h } = sx({ isProvider: !0 }), { handleTypeaheadSearch: g } = Fb(), { primitiveElement: _, currentElement: v } = Ub(), y = jb(), b = lb(p), x = Sx(null);
		Cx({
			suppressHighlightScroll: L(!1),
			onHighlightScrollRequest: () => {}
		});
		let S = hb(v), C = L(), w = L(!1), T = L(!0), E = wa(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		});
		function D(e) {
			if (w.value = !0, r.multiple) {
				let t = Array.isArray(E.value) ? [...E.value] : [], n = t.findIndex((t) => fx(t, e, r.by));
				r.selectionBehavior === "toggle" ? (n === -1 ? t.push(e) : t.splice(n, 1), E.value = t) : (E.value = [e], C.value = e);
			} else r.selectionBehavior === "toggle" && fx(E.value, e, r.by) ? E.value = void 0 : E.value = e;
			setTimeout(() => {
				w.value = !1;
			}, 1);
		}
		let O = L(null), A = L(null), j = L(!1), M = L(!1), ee = Ni(), N = Ni(), te = Ni();
		function P() {
			return m().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
		}
		function ne(e, t = !0, n) {
			if (!e) return;
			O.value = e;
			let r = x?.suppressHighlightScroll.value ?? !1;
			(n ?? T.value) && (r ? O.value.focus({ preventScroll: !0 }) : O.value.focus()), r ? x?.onHighlightScrollRequest(t ? () => {
				let e = O.value;
				e?.isConnected && e.scrollIntoView({ block: "nearest" });
			} : void 0) : t && O.value.scrollIntoView({ block: "nearest" });
			let a = h(e);
			i("highlight", a);
		}
		function re(e) {
			if (j.value) te.trigger(e);
			else {
				let t = m().find((t) => fx(t.value, e, r.by));
				t && (O.value = t.ref, ne(t.ref));
			}
		}
		function ie(e) {
			if (O.value && O.value.isConnected) {
				if (e.ctrlKey || e.metaKey || e.altKey) return;
				e.preventDefault(), e.stopPropagation(), M.value || O.value.click();
			}
		}
		function I(e) {
			if (T.value) {
				if (w.value = !0, j.value) N.trigger(e);
				else {
					let t = e.altKey || e.ctrlKey || e.metaKey;
					if (t && e.key === "a" && a.value) {
						let t = m(), n = t.map((e) => e.value);
						E.value = [...n], e.preventDefault();
						let r = t.at(-1);
						r && ne(r.ref);
					} else if (!t) {
						let t = g(e.key, m());
						t && ne(t);
					}
				}
				setTimeout(() => {
					w.value = !1;
				}, 1);
			}
		}
		function ae() {
			M.value = !0;
		}
		function oe() {
			k(() => {
				M.value = !1;
			});
		}
		function se() {
			k(() => {
				z(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function ce(e) {
			let t = O.value;
			t?.isConnected && (A.value = t), O.value = null, i("leave", e);
		}
		function le(e) {
			let t = new CustomEvent("listbox.entryFocus", {
				bubbles: !1,
				cancelable: !0
			});
			e.currentTarget?.dispatchEvent(t), i("entryFocus", t), t.defaultPrevented || (A.value ? ne(A.value) : ne(P()?.[0]));
		}
		function ue(e) {
			let t = m(!0).map((e) => e.ref), n = e === "next" ? t.at(-1) : t[0];
			if (!n) return !1;
			let r = Number(n.getAttribute("aria-posinset")), i = Number(n.getAttribute("aria-setsize"));
			return e === "next" ? r === i : r === 1;
		}
		function z(e) {
			let t = _x(e, u.value, b.value);
			if (!t) return;
			let n = P();
			if (O.value) {
				if (t === "last") n.reverse();
				else if (t === "prev" || t === "next") {
					t === "prev" && n.reverse();
					let r = n.indexOf(O.value), i = l.value && r === n.length - 1;
					if (i && j.value) {
						if (ue(t)) {
							let n = t === "next" ? y.HOME : y.END;
							return N.trigger(new KeyboardEvent("keydown", {
								key: n,
								shiftKey: e.shiftKey
							}));
						}
						n = [];
					} else n = i ? n.slice(0, 1) : n.slice(r + 1);
				}
				de(e, n[0]);
			}
			if (n.length) {
				let e = !O.value && t === "prev" ? n.length - 1 : 0;
				ne(n[e]);
			}
			if (j.value) return N.trigger(e);
		}
		function de(e, t) {
			if (!j.value && r.selectionBehavior === "replace" && a.value && Array.isArray(E.value) && (!e.altKey && !e.ctrlKey && !e.metaKey || e.shiftKey) && e.shiftKey) {
				let n = m().filter((e) => e.ref.dataset.disabled !== ""), r = n.find((e) => e.ref === t)?.value;
				if (e.key === y.END ? r = n.at(-1)?.value : e.key === y.HOME && (r = n[0]?.value), !r || !C.value) return;
				let i = v2(n.map((e) => e.value), C.value, r);
				E.value = i;
			}
		}
		async function fe(e, t = !0) {
			if (Li) {
				if (await k(), j.value) ee.trigger({
					event: e,
					scroll: t
				});
				else {
					let e = P(), n = e.find((e) => e.dataset.state === "checked"), r = t ? void 0 : !1;
					n ? ne(n, t, r) : e.length && ne(e[0], t, r);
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
			highlightedElement: O,
			highlightItem: re,
			highlightFirstItem: se,
			highlightSelected: fe,
			getItems: m
		}), xx({
			modelValue: E,
			onValueChange: D,
			multiple: a,
			orientation: u,
			dir: b,
			disabled: d,
			highlightOnHover: o,
			loop: l,
			highlightedElement: O,
			isVirtual: j,
			virtualFocusHook: ee,
			virtualKeydownHook: N,
			virtualHighlightHook: te,
			by: r.by,
			firstValue: C,
			selectionBehavior: f,
			focusable: T,
			onLeave: ce,
			onEnter: le,
			changeHighlight: ne,
			onKeydownEnter: ie,
			onKeydownNavigation: z,
			onKeydownTypeAhead: I,
			onCompositionStart: ae,
			onCompositionEnd: oe,
			highlightFirstItem: se
		}), (t, n) => (F(), s(B(X), {
			ref_key: "primitiveElement",
			ref: _,
			as: e.as,
			"as-child": e.asChild,
			dir: B(b),
			"data-disabled": B(d) ? "" : void 0,
			onPointerleave: ce,
			onFocusout: n[0] ||= async (e) => {
				let t = e.relatedTarget || e.target;
				await k(), O.value && B(v) && !B(v).contains(t) && ce(e);
			}
		}, {
			default: U(() => [R(t.$slots, "default", { modelValue: B(E) }), B(S) && e.name ? (F(), s(B(ux), {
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
			])) : c("v-if", !0)]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"dir",
			"data-disabled"
		]));
	}
}), Tx = /* @__PURE__ */ h({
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
		let { CollectionSlot: t } = sx(), n = bx(), r = na(!1, 10);
		return (i, a) => (F(), s(B(t), null, {
			default: U(() => [p(B(X), {
				role: "listbox",
				as: e.as,
				"as-child": e.asChild,
				tabindex: B(n).focusable.value ? B(n).highlightedElement.value ? "-1" : "0" : "-1",
				"aria-orientation": B(n).orientation.value,
				"aria-multiselectable": !!B(n).multiple.value,
				"data-orientation": B(n).orientation.value,
				onMousedown: a[0] ||= De((e) => r.value = !0, ["left"]),
				onFocus: a[1] ||= (e) => {
					B(r) || B(n).onEnter(e);
				},
				onKeydown: [
					a[2] ||= Te((e) => {
						(B(n).orientation.value !== "vertical" || e.key !== "ArrowLeft" && e.key !== "ArrowRight") && (B(n).orientation.value !== "horizontal" || e.key !== "ArrowUp" && e.key !== "ArrowDown") && (e.preventDefault(), B(n).focusable.value && B(n).onKeydownNavigation(e));
					}, [
						"down",
						"up",
						"left",
						"right",
						"home",
						"end"
					]),
					Te(B(n).onKeydownEnter, ["enter"]),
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
}), Ex = /* @__PURE__ */ h({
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
		let n = e, r = wa(n, "modelValue", t, {
			defaultValue: "",
			passive: n.modelValue === void 0
		}), i = bx(), { primitiveElement: a, currentElement: c } = Ub(), l = o(() => n.disabled || i.disabled.value || !1), u = L();
		Se(() => u.value = i.highlightedElement.value?.id), N(() => {
			i.focusable.value = !1, setTimeout(() => {
				n.autoFocus && c.value?.focus();
			}, 1);
		}), ne(() => {
			i.focusable.value = !0;
		});
		let { isComposing: d, shouldDeferInput: f, handleCompositionStart: p, handleCompositionUpdate: m, handleCompositionEnd: h } = sb((e) => {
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
		return (t, n) => (F(), s(B(X), {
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
			onKeydown: [Te(v, [
				"down",
				"up",
				"home",
				"end"
			]), Te(y, ["enter"])],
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
}), [Dx, Ox] = /*#__PURE__*/ J("ListboxGroup"), kx = /* @__PURE__ */ h({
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
		let t = e, n = Ab(void 0, "reka-listbox-group");
		return Ox({ id: n }), (e, r) => (F(), s(B(X), O({ role: "group" }, t, { "aria-labelledby": B(n) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), Ax = "listbox.select", [jx, Mx] = /*#__PURE__*/ J("ListboxItem"), Nx = /* @__PURE__ */ h({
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
		let n = e, r = t, i = Ab(void 0, "reka-listbox-item"), { CollectionItem: a } = sx(), { forwardRef: c, currentElement: l } = Y(), u = bx(), d = o(() => l.value != null && l.value === u.highlightedElement.value), f = o(() => dx(u.modelValue.value, n.value, u.by)), m = o(() => u.disabled.value || n.disabled);
		async function h(e) {
			r("select", e), e?.defaultPrevented || !m.value && e && (u.onValueChange(n.value), u.changeHighlight(l.value));
		}
		function g(e) {
			x2(Ax, h, {
				originalEvent: e,
				value: n.value
			});
		}
		return Mx({ isSelected: f }), (t, n) => (F(), s(B(a), { value: e.value }, {
			default: U(() => [Ee([
				d.value,
				f.value,
				m.value,
				B(u).focusable.value,
				...Object.entries(t.$attrs).flat()
			], () => p(B(X), O({ id: B(i) }, t.$attrs, {
				ref: B(c),
				role: "option",
				tabindex: B(u).focusable.value ? d.value ? "0" : "-1" : -1,
				"aria-selected": f.value,
				as: e.as,
				"as-child": e.asChild,
				disabled: m.value ? "" : void 0,
				"data-disabled": m.value ? "" : void 0,
				"data-highlighted": d.value ? "" : void 0,
				"data-state": f.value ? "checked" : "unchecked",
				onClick: g,
				onKeydown: Te(De(g, ["prevent"]), ["space"]),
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
}), Px = /* @__PURE__ */ h({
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
		let { forwardRef: t } = Y(), n = jx();
		return (r, i) => (F(), s(B(Bb), { present: e.forceMount || B(n).isSelected.value }, {
			default: U(() => [p(B(X), {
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
}), [Fx, Ix] = /*#__PURE__*/ J("PopperRoot"), Lx = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(e) {
		let t = L();
		return Ix({
			anchor: t,
			onAnchorChange: (e) => t.value = e
		}), (e, t) => R(e.$slots, "default");
	}
}), Rx = /* @__PURE__ */ h({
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
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = Fx();
		return xe(() => {
			i.onAnchorChange(t.reference ?? r.value);
		}), (t, r) => (F(), s(B(X), {
			ref: B(n),
			as: e.as,
			"as-child": e.asChild
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
});
function zx(e) {
	return e !== null;
}
function Bx(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Vx(n), u = {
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
function Vx(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
var Hx = [
	"top",
	"right",
	"bottom",
	"left"
], Ux = Math.min, Wx = Math.max, Gx = Math.round, Kx = Math.floor, qx = (e) => ({
	x: e,
	y: e
}), Jx = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Yx(e, t, n) {
	return Wx(e, Ux(t, n));
}
function Xx(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Zx(e) {
	return e.split("-")[0];
}
function Qx(e) {
	return e.split("-")[1];
}
function $x(e) {
	return e === "x" ? "y" : "x";
}
function e5(e) {
	return e === "y" ? "height" : "width";
}
function t5(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function n5(e) {
	return $x(t5(e));
}
function r5(e, t, n) {
	n === void 0 && (n = !1);
	let r = Qx(e), i = n5(e), a = e5(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = f5(o)), [o, f5(o)];
}
function i5(e) {
	let t = f5(e);
	return [
		a5(e),
		t,
		a5(t)
	];
}
function a5(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var o5 = ["left", "right"], s5 = ["right", "left"], c5 = ["top", "bottom"], l5 = ["bottom", "top"];
function u5(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? s5 : o5 : t ? o5 : s5;
		case "left":
		case "right": return t ? c5 : l5;
		default: return [];
	}
}
function d5(e, t, n, r) {
	let i = Qx(e), a = u5(Zx(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(a5)))), a;
}
function f5(e) {
	let t = Zx(e);
	return Jx[t] + e.slice(t.length);
}
function p5(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function m5(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : p5(e);
}
function h5(e) {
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
function g5(e, t, n) {
	let { reference: r, floating: i } = e, a = t5(t), o = n5(t), s = e5(o), c = Zx(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	let m = Qx(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function _5(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Xx(t, e), p = m5(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = h5(await i.getClippingRect({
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
	}, y = h5(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var v5 = 50, y5 = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: _5
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = g5(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < v5 && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = g5(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, b5 = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Xx(e, t) || {};
		if (l == null) return {};
		let d = m5(u), f = {
			x: n,
			y: r
		}, p = n5(i), m = e5(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		C && await (o.isElement == null ? void 0 : o.isElement(S)) || (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = Ux(d[_], T), D = Ux(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = Yx(E, k, O), j = !c.arrow && Qx(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, M = j ? k < E ? k - E : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), x5 = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Xx(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Zx(r), _ = t5(o), v = Zx(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [f5(o)] : i5(o)), x = p !== "none";
			!d && x && b.push(...d5(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = r5(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === t5(t) || T.every((e) => t5(e.placement) !== _ || e.overflows[0] > 0))) return {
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
								let t = t5(e.placement);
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
function S5(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function C5(e) {
	return Hx.some((t) => e[t] >= 0);
}
var w5 = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = Xx(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = S5(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: C5(e)
					} };
				}
				case "escaped": {
					let e = S5(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: C5(e)
					} };
				}
				default: return {};
			}
		}
	};
}, T5 = /*#__PURE__*/ new Set(["left", "top"]);
async function E5(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Zx(n), s = Qx(n), c = t5(n) === "y", l = T5.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Xx(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var D5 = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await E5(t, e);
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
}, O5 = function(e) {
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
			} }, ...l } = Xx(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = t5(i), p = $x(f), m = u[p], h = u[f], g = (e, t) => Yx(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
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
}, k5 = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Xx(e, t), u = {
				x: n,
				y: r
			}, d = t5(i), f = $x(d), p = u[f], m = u[d], h = Xx(s, t), g = typeof h == "number" ? {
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
				let e = f === "y" ? "width" : "height", t = T5.has(Zx(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, A5 = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = Xx(e, t), c = await i.detectOverflow(t, s), l = Zx(n), u = Qx(n), d = t5(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = Ux(p - c[m], g), y = Ux(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * Wx(c.left, c.right) : S = p - 2 * Wx(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
function j5() {
	return typeof window < "u";
}
function M5(e) {
	return F5(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function N5(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function P5(e) {
	return ((F5(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function F5(e) {
	return j5() ? e instanceof Node || e instanceof N5(e).Node : !1;
}
function I5(e) {
	return j5() ? e instanceof Element || e instanceof N5(e).Element : !1;
}
function L5(e) {
	return j5() ? e instanceof HTMLElement || e instanceof N5(e).HTMLElement : !1;
}
function R5(e) {
	return !j5() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof N5(e).ShadowRoot;
}
function z5(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = X5(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function B5(e) {
	return /^(table|td|th)$/.test(M5(e));
}
function V5(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var H5 = /transform|translate|scale|rotate|perspective|filter/, U5 = /paint|layout|strict|content/, W5 = (e) => !!e && e !== "none", G5;
function K5(e) {
	let t = I5(e) ? X5(e) : e;
	return W5(t.transform) || W5(t.translate) || W5(t.scale) || W5(t.rotate) || W5(t.perspective) || !J5() && (W5(t.backdropFilter) || W5(t.filter)) || H5.test(t.willChange || "") || U5.test(t.contain || "");
}
function q5(e) {
	let t = Q5(e);
	for (; L5(t) && !Y5(t);) {
		if (K5(t)) return t;
		if (V5(t)) return null;
		t = Q5(t);
	}
	return null;
}
function J5() {
	return G5 ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), G5;
}
function Y5(e) {
	return /^(html|body|#document)$/.test(M5(e));
}
function X5(e) {
	return N5(e).getComputedStyle(e);
}
function Z5(e) {
	return I5(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Q5(e) {
	if (M5(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || R5(e) && e.host || P5(e);
	return R5(t) ? t.host : t;
}
function $5(e) {
	let t = Q5(e);
	return Y5(t) ? (e.ownerDocument || e).body : L5(t) && z5(t) ? t : $5(t);
}
function e7(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = $5(e), i = r === e.ownerDocument?.body, a = N5(r);
	if (i) {
		let e = t7(a);
		return t.concat(a, a.visualViewport || [], z5(r) ? r : [], e && n ? e7(e) : []);
	}
	return t.concat(r, e7(r, [], n));
}
function t7(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function n7(e) {
	let t = X5(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = L5(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = Gx(n) !== a || Gx(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function r7(e) {
	return I5(e) ? e : e.contextElement;
}
function i7(e) {
	let t = r7(e);
	if (!L5(t)) return qx(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = n7(t), o = (a ? Gx(n.width) : n.width) / r, s = (a ? Gx(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var a7 = /*#__PURE__*/ qx(0);
function o7(e) {
	let t = N5(e);
	return !J5() || !t.visualViewport ? a7 : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function s7(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === N5(e);
}
function c7(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = r7(e), o = qx(1);
	t && (r ? I5(r) && (o = i7(r)) : o = i7(e));
	let s = s7(a, n, r) ? o7(a) : qx(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = N5(a), t = I5(r) ? N5(r) : r, n = e, i = t7(n);
		for (; i && t !== n;) {
			let e = i7(i), t = i.getBoundingClientRect(), r = X5(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = N5(i), i = t7(n);
		}
	}
	return h5({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function l7(e, t) {
	let n = Z5(e).scrollLeft;
	return t ? t.left + n : c7(P5(e)).left + n;
}
function u7(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - l7(e, n),
		y: n.top + t.scrollTop
	};
}
function d7(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = P5(r), s = t ? V5(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = qx(1), u = qx(0), d = L5(r);
	if ((d || !a) && ((M5(r) !== "body" || z5(o)) && (c = Z5(r)), d)) {
		let e = c7(r);
		l = i7(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? u7(o, c) : qx(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function f7(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function p7(e) {
	let t = Z5(e), n = e.ownerDocument.body, r = Wx(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = Wx(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + l7(e), o = -t.scrollTop;
	return X5(n).direction === "rtl" && (a += Wx(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var m7 = 25;
function h7(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = N5(e), a = P5(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !J5() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (l7(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= m7 && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function g7(e, t) {
	let n = c7(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = i7(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function _7(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = h7(e, n, t);
	else if (t === "document") r = p7(P5(e));
	else if (I5(t)) r = g7(t, n);
	else {
		let n = o7(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return h5(r);
}
function v7(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = e7(e, [], !1).filter((e) => I5(e) && M5(e) !== "body"), i = null, a = X5(e).position === "fixed", o = a ? Q5(e) : e;
	for (; I5(o) && !Y5(o);) {
		let e = X5(o), t = K5(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Q5(o);
	}
	return t.set(e, r), r;
}
function y7(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? V5(t) ? [] : v7(t, this._c) : [].concat(n), r], o = _7(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = _7(t, a[e], i);
		s = Wx(n.top, s), c = Ux(n.right, c), l = Ux(n.bottom, l), u = Wx(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function b7(e) {
	let { width: t, height: n } = n7(e);
	return {
		width: t,
		height: n
	};
}
function x7(e, t, n) {
	let r = L5(t), i = P5(t), a = n === "fixed", o = c7(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = qx(0);
	if ((r || !a) && ((M5(t) !== "body" || z5(i)) && (s = Z5(t)), r)) {
		let e = c7(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = l7(i));
	let l = i && !r && !a ? u7(i, s) : qx(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function S7(e) {
	return X5(e).position === "static";
}
function C7(e, t) {
	if (!L5(e) || X5(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return P5(e) === n && (n = n.ownerDocument.body), n;
}
function w7(e, t) {
	let n = N5(e);
	if (V5(e)) return n;
	if (!L5(e)) {
		let t = Q5(e);
		for (; t && !Y5(t);) {
			if (I5(t) && !S7(t)) return t;
			t = Q5(t);
		}
		return n;
	}
	let r = C7(e, t);
	for (; r && B5(r) && S7(r);) r = C7(r, t);
	return r && Y5(r) && S7(r) && !K5(r) ? n : r || q5(e) || n;
}
var T7 = async function(e) {
	let t = this.getOffsetParent || w7, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: x7(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function E7(e) {
	return X5(e).direction === "rtl";
}
var D7 = {
	convertOffsetParentRelativeRectToViewportRelativeRect: d7,
	getDocumentElement: P5,
	getClippingRect: y7,
	getOffsetParent: w7,
	getElementRects: T7,
	getClientRects: f7,
	getDimensions: b7,
	getScale: i7,
	isElement: I5,
	isRTL: E7
};
function O7(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function k7(e, t, n) {
	let r = null, i, a = P5(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = Kx(d), h = Kx(a.clientWidth - (u + f)), g = Kx(a.clientHeight - (d + p)), _ = Kx(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Wx(0, Ux(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!O7(l, e.getBoundingClientRect())) return s();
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
	let c = N5(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function A7(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = r7(e), u = i || a ? [...l ? e7(l) : [], ...t ? e7(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? k7(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? c7(e) : null;
	c && g();
	function g() {
		let t = c7(e);
		h && !O7(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var j7 = D5, M7 = O5, N7 = x5, P7 = A5, F7 = w5, I7 = b5, L7 = k5, R7 = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...D7,
		...i.platform,
		_c: r
	};
	return y5(e, t, {
		...i,
		platform: a
	});
};
function z7(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function B7(e) {
	if (z7(e)) {
		let t = e.$el;
		return F5(t) && M5(t) === "#comment" ? null : t;
	}
	return e;
}
function V7(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = B7(he(e.element));
			return n == null ? {} : I7({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function H7(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function U7(e, t) {
	let n = H7(e);
	return Math.round(t * n) / n;
}
function W7(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = o(() => he(n.open) ?? !0), a = o(() => he(n.middleware)), s = o(() => he(n.placement) ?? "bottom"), c = o(() => he(n.strategy) ?? "absolute"), l = o(() => he(n.transform) ?? !0), u = o(() => B7(e.value)), d = o(() => B7(t.value)), f = L(0), p = L(0), m = L(c.value), h = L(s.value), g = ue({}), _ = L(!1), y = o(() => {
		let e = {
			position: m.value,
			left: "0",
			top: "0"
		};
		if (!d.value) return e;
		let t = U7(d.value, f.value), n = U7(d.value, p.value);
		return l.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...H7(d.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: m.value,
			left: t + "px",
			top: n + "px"
		};
	}), b;
	function x() {
		if (u.value == null || d.value == null) return;
		let e = i.value;
		R7(u.value, d.value, {
			middleware: a.value,
			placement: s.value,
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
		s,
		c,
		i
	], x, { flush: "sync" }), H([u, d], C, { flush: "sync" }), H(i, w, { flush: "sync" }), v() && te(S), {
		x: le(f),
		y: le(p),
		strategy: le(m),
		placement: le(h),
		middlewareData: le(g),
		isPositioned: le(_),
		floatingStyles: y,
		update: x
	};
}
var G7 = ["dir"], K7 = {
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
}, [q7, J7] = /*#__PURE__*/ J("PopperContent"), Y7 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: /* @__PURE__ */ E({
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
	}, { ...K7 }),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Fx(), { forwardRef: a, currentElement: c } = Y(), u = lb(o(() => n.dir)), d = L(), f = L(), { width: p, height: m } = Nb(f), h = o(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), g = o(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), _ = o(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), v = o(() => ({
			padding: g.value,
			boundary: _.value.filter(zx),
			altBoundary: _.value.length > 0
		})), y = o(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip
		})), b = o(() => [
			j7({
				mainAxis: n.sideOffset + m.value,
				alignmentAxis: n.alignOffset
			}),
			n.prioritizePosition && n.avoidCollisions && N7({
				...v.value,
				...y.value
			}),
			n.avoidCollisions && M7({
				mainAxis: !0,
				crossAxis: !!n.prioritizePosition,
				limiter: n.sticky === "partial" ? L7() : void 0,
				...v.value
			}),
			!n.prioritizePosition && n.avoidCollisions && N7({
				...v.value,
				...y.value
			}),
			P7({
				...v.value,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--reka-popper-available-width", `${n}px`), o.setProperty("--reka-popper-available-height", `${r}px`), o.setProperty("--reka-popper-anchor-width", `${i}px`), o.setProperty("--reka-popper-anchor-height", `${a}px`);
				}
			}),
			f.value && V7({
				element: f.value,
				padding: n.arrowPadding
			}),
			Bx({
				arrowWidth: p.value,
				arrowHeight: m.value,
				dir: u.value
			}),
			n.hideWhenDetached && F7({
				strategy: "referenceHidden",
				...v.value
			})
		]), { floatingStyles: x, placement: S, isPositioned: C, middlewareData: w, update: T } = W7(o(() => n.reference ?? i.anchor.value), d, {
			strategy: n.positionStrategy,
			placement: h,
			whileElementsMounted: (...e) => A7(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: b
		}), E = o(() => Vx(S.value)[0]), D = o(() => Vx(S.value)[1]);
		xe(() => {
			C.value && r("placed");
		});
		let k = o(() => {
			let e = w.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		}), A = L("");
		return be(() => {
			c.value && (A.value = window.getComputedStyle(c.value).zIndex);
		}), J7({
			placedSide: E,
			onArrowChange: (e) => f.value = e,
			arrowX: o(() => w.value.arrow?.x ?? 0),
			arrowY: o(() => w.value.arrow?.y ?? 0),
			shouldHideArrow: k
		}), (e, t) => (F(), l("div", {
			ref_key: "floatingRef",
			ref: d,
			"data-reka-popper-content-wrapper": "",
			dir: B(u),
			style: M({
				...B(x),
				transform: B(C) ? B(x).transform : "translate(0, -200%)",
				minWidth: "max-content",
				zIndex: A.value,
				"--reka-popper-transform-origin": [B(w).transformOrigin?.x, B(w).transformOrigin?.y].join(" "),
				...B(w).hide?.referenceHidden && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [n.memoDependencies ? Ee([
			n.asChild,
			n.as,
			E.value,
			D.value,
			B(C),
			...Object.values(e.$attrs),
			...n.memoDependencies
		], () => (F(), s(B(X), O({
			key: 0,
			ref: B(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": D.value,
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
		])), t, 0) : (F(), s(B(X), O({
			key: 1,
			ref: B(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": D.value,
			dir: B(u),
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
		]))], 12, G7));
	}
});
function X7(e) {
	let t = L("inline"), n = L(!1), r = L(), i = o(() => t.value === "popper" && !n.value), a;
	Cx({
		suppressHighlightScroll: i,
		onHighlightScrollRequest(e) {
			a = e;
		}
	});
	function s(e, i) {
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
		onContentPositionChange: s,
		onContentPlaced: c,
		onContentUnmount: l
	};
}
var [Z7, Q7] = /*#__PURE__*/ J("ComboboxRoot"), $7 = /* @__PURE__ */ h({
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
		let r = e, i = n, { primitiveElement: a, currentElement: c } = Ub(), { multiple: l, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: f, openOnFocus: m, openOnClick: h, dir: g, resetModelValueOnClear: v, highlightOnHover: y, loop: b, unmountOnHide: x } = me(r), S = lb(g), w = wa(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (l.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), T = wa(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		});
		async function E(e) {
			T.value = e, I.value = "", e ? (await k(), a.value?.highlightSelected(), A.value = !0, M.value?.focus()) : (A.value = !1, setTimeout(() => {
				!e && r.resetSearchTermOnBlur && D.trigger();
			}, 1));
		}
		let D = Ni(), A = L(!1), j = L(!1), M = L(), ee = L(), te = o(() => a.value?.highlightedElement ?? void 0), P = X7(T), ne = L(/* @__PURE__ */ new Map()), re = L(/* @__PURE__ */ new Map()), { contains: ie } = db({ sensitivity: "base" }), I = L(""), ae = o((e) => {
			if (!I.value || r.ignoreFilter || j.value) return {
				count: ne.value.size,
				items: e?.items ?? /* @__PURE__ */ new Map(),
				groups: e?.groups ?? new Set(re.value.keys())
			};
			let t = 0, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
			for (let [e, r] of ne.value) {
				let i = ie(r, I.value);
				n.set(e, +!!i), i && t++;
			}
			for (let [e, t] of re.value) for (let r of t) if (n.get(r) > 0) {
				i.add(e);
				break;
			}
			return {
				count: t,
				items: n,
				groups: i
			};
		}), oe = _();
		return N(() => {
			oe?.exposed && (oe.exposed.highlightItem = a.value?.highlightItem, oe.exposed.highlightFirstItem = a.value?.highlightFirstItem, oe.exposed.highlightSelected = a.value?.highlightSelected);
		}), t({
			filtered: ae,
			highlightedElement: te,
			highlightItem: a.value?.highlightItem,
			highlightFirstItem: a.value?.highlightFirstItem,
			highlightSelected: a.value?.highlightSelected
		}), Q7({
			modelValue: w,
			multiple: l,
			disabled: u,
			open: T,
			onOpenChange: E,
			...P,
			contentId: "",
			isUserInputted: A,
			isVirtual: j,
			inputElement: M,
			highlightedElement: te,
			onInputElementChange: (e) => M.value = e,
			triggerElement: ee,
			onTriggerElementChange: (e) => ee.value = e,
			parentElement: c,
			resetSearchTermOnSelect: f,
			onResetSearchTerm: D.on,
			allItems: ne,
			allGroups: re,
			filterSearch: I,
			filterState: ae,
			ignoreFilter: d,
			openOnFocus: m,
			openOnClick: h,
			resetModelValueOnClear: v,
			unmountOnHide: x
		}), (t, n) => (F(), s(B(Lx), null, {
			default: U(() => [p(B(wx), O({
				ref_key: "primitiveElement",
				ref: a
			}, t.$attrs, {
				modelValue: B(w),
				"onUpdate:modelValue": n[0] ||= (e) => C(w) ? w.value = e : null,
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
					modelValue: B(w)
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
}), e9 = /* @__PURE__ */ h({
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
		return (n, r) => (F(), s(B(Rx), {
			"as-child": "",
			reference: e.reference
		}, {
			default: U(() => [p(B(X), O({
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
}), [t9, n9] = /*#__PURE__*/ J("ComboboxContent"), r9 = /* @__PURE__ */ h({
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
		let n = e, r = t, { position: i } = me(n), a = Z7(), c = Symbol("ComboboxContent");
		H(i, (e) => a.onContentPositionChange(c, e), { immediate: !0 });
		let l = o(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: u, currentElement: d } = Y(), f = z2(n.present && n.bodyLock);
		H([() => n.present, () => n.bodyLock], ([e, t]) => f.value = e && t), pb(), Ob(o(() => n.present ? a.parentElement.value : void 0));
		let m = gb(o(() => {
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
		n9({ position: i });
		let g = L(!1);
		N(() => {
			a.inputElement.value && (g.value = d.value.contains(a.inputElement.value), n.present && g.value && a.inputElement.value.focus());
		}), H(() => n.present, async (e, t) => {
			if (e || !t) return;
			let n = b2();
			n && d.value.contains(n) && (await k(), a.triggerElement.value?.focus());
		}), ne(() => {
			a.onContentUnmount(c);
			let e = b2();
			g.value && (!e || e === document.body) && a.triggerElement.value?.focus();
		});
		function _(e) {
			if (a.parentElement.value?.contains(e)) return !0;
			let t = (e instanceof Element ? e.closest("label") : null)?.control;
			return !!t && !!a.parentElement.value?.contains(t);
		}
		let v = { placed: () => a.onContentPlaced(c) };
		return (t, o) => (F(), s(B(Tx), { "as-child": "" }, {
			default: U(() => [p(B(C8), {
				"as-child": "",
				present: n.present,
				onMountAutoFocus: o[5] ||= De(() => {}, ["prevent"]),
				onUnmountAutoFocus: o[6] ||= De(() => {}, ["prevent"])
			}, {
				default: U(() => [p(B(c8), {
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
					default: U(() => [(F(), s(ce(B(i) === "popper" ? B(Y7) : B(X)), O({
						...t.$attrs,
						...B(m)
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
					}, fe(B(i) === "popper" ? v : {})), {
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
}), i9 = /* @__PURE__ */ h({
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
		let n = _b(e, t), { forwardRef: r } = Y(), i = Z7();
		return i.contentId ||= Ab(void 0, "reka-combobox-content"), (t, a) => (F(), s(B(Bb), {
			present: e.forceMount || B(i).open.value,
			"force-mount": e.forceMount || !B(i).unmountOnHide.value
		}, {
			default: U(({ present: e }) => [we(p(r9, O({
				...B(n),
				...t.$attrs
			}, {
				ref: B(r),
				present: B(i).unmountOnHide.value || e
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"]), [[ye, B(i).unmountOnHide.value || e]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), a9 = /* @__PURE__ */ h({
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
		let t = e, n = Z7(), r = o(() => n.ignoreFilter.value ? n.allItems.value.size === 0 : n.filterState.value.count === 0);
		return (e, n) => r.value ? (F(), s(B(X), j(O({ key: 0 }, t)), {
			default: U(() => [R(e.$slots, "default", {}, () => [n[0] ||= f("No options", -1)])]),
			_: 3
		}, 16)) : c("v-if", !0);
	}
}), [o9, s9] = /*#__PURE__*/ J("ComboboxGroup"), c9 = /* @__PURE__ */ h({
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
		let t = e, n = Ab(void 0, "reka-combobox-group"), r = Z7(), i = o(() => r.ignoreFilter.value ? !0 : !r.filterSearch.value || r.filterState.value.groups.has(n)), a = s9({
			id: n,
			labelId: ""
		});
		return N(() => {
			r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
		}), ne(() => {
			r.allGroups.value.delete(n);
		}), (e, r) => (F(), s(B(kx), O({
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
}), l9 = /* @__PURE__ */ h({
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
		let n = e, r = t, i = Z7(), a = bx(), { primitiveElement: o, currentElement: c } = Ub(), l = wa(n, "modelValue", r, { passive: n.modelValue === void 0 });
		N(() => {
			c.value && i.onInputElementChange(c.value);
		});
		let { isComposing: u, shouldDeferInput: d, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: m } = sb((e) => {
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
		}), (t, n) => (F(), s(B(Ex), {
			ref_key: "primitiveElement",
			ref: o,
			modelValue: B(l),
			"onUpdate:modelValue": n[0] ||= (e) => C(l) ? l.value = e : null,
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
			onKeydown: Te(h, ["down", "up"]),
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
}), u9 = /* @__PURE__ */ h({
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
		let n = e, r = t, i = Ab(void 0, "reka-combobox-item"), a = Z7(), l = o9(null), { primitiveElement: u, currentElement: d } = Ub();
		if (n.value === "") throw Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
		let p = o(() => {
			if (a.isVirtual.value || a.ignoreFilter.value || !a.filterSearch.value) return !0;
			{
				let e = a.filterState.value.items.get(i);
				return e === void 0 || e > 0;
			}
		});
		return N(() => {
			a.allItems.value.set(i, n.textValue || d.value.textContent || d.value.innerText);
			let e = l?.id;
			e && (a.allGroups.value.has(e) ? a.allGroups.value.get(e)?.add(i) : a.allGroups.value.set(e, /* @__PURE__ */ new Set([i])));
		}), ne(() => {
			a.allItems.value.delete(i);
		}), (t, o) => p.value ? Ee([
			p.value,
			B(a).filterSearch.value,
			B(a).disabled.value,
			e.disabled,
			n.value,
			n.as,
			n.asChild,
			...Object.values(t.$attrs)
		], () => (F(), s(B(Nx), O({ key: 0 }, n, {
			id: B(i),
			ref_key: "primitiveElement",
			ref: u,
			disabled: B(a).disabled.value || e.disabled,
			onSelect: o[0] ||= (t) => {
				r("select", t), t.defaultPrevented || (!B(a).multiple.value && !e.disabled && !B(a).disabled.value ? (t.preventDefault(), B(a).onOpenChange(!1), B(a).modelValue.value = n.value) : B(a).multiple.value && B(a).inputElement.value?.focus());
			}
		}), {
			default: U((n) => [R(t.$slots, "default", j(y(n)), () => [f(z(e.value), 1)])]),
			_: 3
		}, 16, ["id", "disabled"])), o, 1) : c("v-if", !0);
	}
}), d9 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(Px), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), f9 = /* @__PURE__ */ h({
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
		let n = o9({
			id: "",
			labelId: ""
		});
		return n.labelId ||= Ab(void 0, "reka-combobox-group-label"), (e, r) => (F(), s(B(X), O(t, { id: B(n).labelId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), p9 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(G8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), m9 = /* @__PURE__ */ h({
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
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = Z7(), a = o(() => t.disabled || i.disabled.value || !1);
		return N(() => {
			r.value && i.onTriggerElementChange(r.value);
		}), (r, o) => (F(), s(B(X), O(t, {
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
function h9(e) {
	let t = O2({ nonce: L() });
	return o(() => e?.value || t.nonce?.value);
}
var [g9, _9] = /*#__PURE__*/ J("AvatarRoot"), v9 = /* @__PURE__ */ h({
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
		return Y(), _9({ imageLoadingStatus: L("idle") }), (t, n) => (F(), s(B(X), {
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), y9 = /* @__PURE__ */ h({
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
		let t = e, n = g9();
		Y();
		let r = L(t.delayMs === void 0);
		return be((e) => {
			if (t.delayMs && Li) {
				let n = window.setTimeout(() => {
					r.value = !0;
				}, t.delayMs);
				e(() => {
					window.clearTimeout(n);
				});
			}
		}), (t, i) => r.value && B(n).imageLoadingStatus.value !== "loaded" ? (F(), s(B(X), {
			key: 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"])) : c("v-if", !0);
	}
});
function b9(e, t) {
	return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function x9(e, { referrerPolicy: t, crossOrigin: n } = {}) {
	let r = L(!1), i = L(null), a = o(() => r.value ? (!i.value && Li && (i.value = new window.Image()), i.value) : null), s = L(b9(a.value, e.value)), c = (e) => () => {
		r.value && (s.value = e);
	};
	return N(() => {
		r.value = !0, be((r) => {
			let i = a.value;
			if (!i) return;
			s.value = b9(i, e.value);
			let o = c("loaded"), l = c("error");
			i.addEventListener("load", o), i.addEventListener("error", l), t?.value && (i.referrerPolicy = t.value), typeof n?.value == "string" && (i.crossOrigin = n.value), r(() => {
				i.removeEventListener("load", o), i.removeEventListener("error", l);
			});
		});
	}), ne(() => {
		r.value = !1;
	}), s;
}
var S9 = /* @__PURE__ */ h({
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
		let n = e, r = t, { src: i, referrerPolicy: a, crossOrigin: o } = me(n);
		Y();
		let c = g9(), l = x9(i, {
			referrerPolicy: a,
			crossOrigin: o
		});
		return H(l, (e) => {
			r("loadingStatusChange", e), e !== "idle" && (c.imageLoadingStatus.value = e);
		}, { immediate: !0 }), (t, n) => we((F(), s(B(X), {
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
		])), [[ye, B(l) === "loaded"]]);
	}
});
function C9(e) {
	function t(t) {
		return Array.isArray(e.date.value) ? e.date.value.some((e) => Z2(e, t)) : e.date.value ? Z2(e.date.value, t) : !1;
	}
	return {
		isDateSelected: t,
		isInvalid: o(() => {
			if (Array.isArray(e.date.value)) {
				if (!e.date.value.length) return !1;
				for (let t of e.date.value) if (e.isDateDisabled?.(t) || e.isDateUnavailable?.(t)) return !0;
			} else {
				if (!e.date.value) return !1;
				if (e.isDateDisabled?.(e.date.value) || e.isDateUnavailable?.(e.date.value)) return !0;
			}
			return !1;
		}),
		hasSelectedDate: o(() => Array.isArray(e.date.value) ? e.date.value.length > 0 : !!e.date.value),
		isSelectedDateDisabled: o(() => Array.isArray(e.date.value) ? e.date.value.length ? e.date.value.some((t) => e.isDateDisabled?.(t)) : !1 : e.date.value ? !!e.isDateDisabled?.(e.date.value) : !1)
	};
}
function w9(e, t) {
	let n = t(e), r = n.compare(e), i = {};
	return r >= 7 && (i.day = 1), r >= I6(e) && (i.month = 1), n.set({ ...i });
}
function T9(e, t) {
	let n = t(e), r = e.compare(n), i = {};
	return r >= 7 && (i.day = 35), r >= I6(e) && (i.month = 13), n.set({ ...i });
}
function E9(e, t) {
	return t(e);
}
function D9(e, t) {
	return t(e);
}
function O9(e) {
	let t = cb(e.locale.value), n = o(() => {
		let t = { calendar: e.placeholder.value.calendar.identifier };
		return e.placeholder.value.calendar.identifier === "gregory" && e.placeholder.value.era === "BC" && (t.era = "short"), t;
	}), r = L(J6({
		dateObj: e.placeholder.value,
		weekStartsOn: e.weekStartsOn.value,
		locale: e.locale.value,
		fixedWeeks: e.fixedWeeks.value,
		numberOfMonths: e.numberOfMonths.value
	})), i = o(() => r.value.map((e) => e.value));
	function a(e) {
		return !i.value.some((t) => e4(e, t));
	}
	let s = (t) => {
		if (!e.maxValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value.at(-1).value;
		return !t && !e.nextPage.value ? R6(n.add({ months: 1 }).set({ day: 1 }), e.maxValue.value) : R6(w9(n, t || e.nextPage.value), e.maxValue.value);
	}, c = (t) => {
		if (!e.minValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value[0].value;
		return !t && !e.prevPage.value ? L6(n.subtract({ months: 1 }).set({ day: 35 }), e.minValue.value) : L6(T9(n, t || e.prevPage.value), e.minValue.value);
	};
	function l(t) {
		return !!(e.isDateDisabled?.(t) || e.disabled.value || e.maxValue.value && R6(t, e.maxValue.value) || e.minValue.value && L6(t, e.minValue.value));
	}
	let u = (t) => !!e.isDateUnavailable?.(t), d = o(() => r.value.length ? r.value[0].rows[0].map((n) => t.dayOfWeek(M6(n), e.weekdayFormat.value)) : []), f = (t) => {
		let n = r.value[0].value;
		if (!t && !e.nextPage.value) {
			let t = J6({
				dateObj: n.add({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = J6({
			dateObj: E9(n, t || e.nextPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = i[0].value.compare(n);
			e >= I6(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	}, p = (t) => {
		let n = r.value[0].value;
		if (!t && !e.prevPage.value) {
			let t = J6({
				dateObj: n.subtract({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = J6({
			dateObj: D9(n, t || e.prevPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = n.compare(i[0].value);
			e >= I6(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	};
	H(e.placeholder, (t) => {
		i.value.some((e) => e4(e, t)) || (r.value = J6({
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
		r.value = J6({
			dateObj: e.placeholder.value,
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
	});
	let m = o(() => {
		if (!r.value.length) return "";
		if (e.locale.value !== t.getLocale() && t.setLocale(e.locale.value), r.value.length === 1) {
			let e = r.value[0].value;
			return `${t.fullMonthAndYear(M6(e), n.value)}`;
		}
		let i = M6(r.value[0].value), a = M6(r.value.at(-1).value), o = t.fullMonth(i, n.value), s = t.fullMonth(a, n.value), c = t.fullYear(i, n.value), l = t.fullYear(a, n.value);
		return c === l ? `${o} - ${s} ${l}` : `${o} ${c} - ${s} ${l}`;
	});
	return {
		isDateDisabled: l,
		isDateUnavailable: u,
		isNextButtonDisabled: s,
		isPrevButtonDisabled: c,
		grid: r,
		weekdays: d,
		visibleView: i,
		isOutsideVisibleView: a,
		formatter: t,
		nextPage: f,
		prevPage: p,
		headingValue: m,
		fullCalendarLabel: o(() => `${e.calendarLabel.value ?? "Event Date"}, ${m.value}`),
		isPlaceholderFocusable: o(() => !(l(e.placeholder.value) || u(e.placeholder.value) || a(e.placeholder.value))),
		firstFocusableDate: o(() => {
			for (let t of r.value) {
				if (e.minValue.value && L6(t.value, e.minValue.value)) continue;
				let n = I6(t.value), r = e.minValue.value && Q2(e.minValue.value, t.value) ? e.minValue.value.day : 1;
				for (let e = r; e <= n; e++) {
					let n = t.value.set({ day: e });
					if (!(l(n) || u(n))) return n;
				}
			}
		})
	};
}
var k9 = { style: {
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
} }, A9 = {
	role: "heading",
	"aria-level": "2"
}, [j9, M9] = /*#__PURE__*/ J("CalendarRoot"), N9 = /* @__PURE__ */ h({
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
		let n = e, r = t, { disabled: i, readonly: a, initialFocus: c, pagedNavigation: l, weekdayFormat: d, fixedWeeks: f, multiple: p, minValue: m, maxValue: h, numberOfMonths: g, preventDeselect: _, isDateDisabled: v, isDateUnavailable: y, calendarLabel: b, defaultValue: x, nextPage: S, prevPage: C, dir: w, locale: T, disableDaysOutsideCurrentView: E } = me(n), { primitiveElement: D, currentElement: O } = Ub(), k = Mb(T), A = lb(w), j = o(() => n.weekStartsOn ?? Y6(k.value)), M = wa(n, "modelValue", r, {
			defaultValue: x.value,
			passive: n.modelValue === void 0
		}), ee = U6({
			defaultPlaceholder: n.placeholder,
			defaultValue: M.value,
			locale: n.locale
		}), te = wa(n, "placeholder", r, {
			defaultValue: n.defaultPlaceholder ?? ee.copy(),
			passive: n.placeholder === void 0
		});
		function P(e) {
			te.value = e.copy();
		}
		let { fullCalendarLabel: ne, headingValue: re, isDateDisabled: ie, isDateUnavailable: I, isNextButtonDisabled: ae, isPrevButtonDisabled: L, weekdays: oe, isOutsideVisibleView: se, nextPage: ce, prevPage: le, formatter: ue, grid: de, isPlaceholderFocusable: fe, firstFocusableDate: pe } = O9({
			locale: k,
			placeholder: te,
			weekStartsOn: j,
			fixedWeeks: f,
			numberOfMonths: g,
			minValue: m,
			maxValue: h,
			disabled: i,
			weekdayFormat: d,
			pagedNavigation: l,
			isDateDisabled: v.value,
			isDateUnavailable: y.value,
			calendarLabel: b,
			nextPage: S,
			prevPage: C
		}), { isInvalid: he, isDateSelected: ge, hasSelectedDate: _e, isSelectedDateDisabled: V } = C9({
			date: M,
			isDateDisabled: ie,
			isDateUnavailable: I
		});
		H(M, (e, t) => {
			if (V6(t, e, $2)) return;
			let n = H6(e);
			n && !$2(te.value, n) && P(n);
		});
		function ve(e) {
			if (!p.value) {
				if (!M.value) {
					M.value = e.copy();
					return;
				}
				!_.value && $2(M.value, e) ? (te.value = e.copy(), M.value = void 0) : M.value = e.copy();
			} else if (!M.value) M.value = [e.copy()];
			else if (Array.isArray(M.value)) {
				if (M.value.findIndex((t) => Z2(t, e)) === -1) M.value = [...M.value, e];
				else if (!_.value) {
					let t = M.value.filter((t) => !Z2(t, e));
					if (!t.length) {
						te.value = e.copy(), M.value = void 0;
						return;
					}
					M.value = t.map((e) => e.copy());
				}
			}
		}
		return N(() => {
			c.value && G6(O.value);
		}), M9({
			isDateUnavailable: I,
			dir: A,
			isDateDisabled: ie,
			locale: k,
			formatter: ue,
			modelValue: M,
			placeholder: te,
			disabled: i,
			initialFocus: c,
			pagedNavigation: l,
			grid: de,
			weekDays: oe,
			weekStartsOn: j,
			weekdayFormat: d,
			fixedWeeks: f,
			multiple: p,
			numberOfMonths: g,
			readonly: a,
			preventDeselect: _,
			fullCalendarLabel: ne,
			headingValue: re,
			isInvalid: he,
			isDateSelected: ge,
			isNextButtonDisabled: ae,
			isPrevButtonDisabled: L,
			isOutsideVisibleView: se,
			nextPage: ce,
			prevPage: le,
			parentElement: O,
			onPlaceholderChange: P,
			onDateChange: ve,
			disableDaysOutsideCurrentView: E,
			minValue: m,
			maxValue: h,
			isPlaceholderFocusable: fe,
			firstFocusableDate: pe,
			hasSelectedDate: _e,
			isSelectedDateDisabled: V
		}), (t, n) => (F(), s(B(X), {
			ref_key: "primitiveElement",
			ref: D,
			as: e.as,
			"as-child": e.asChild,
			"aria-label": B(ne),
			"data-readonly": B(a) ? "" : void 0,
			"data-disabled": B(i) ? "" : void 0,
			"data-invalid": B(he) ? "" : void 0,
			dir: B(A)
		}, {
			default: U(() => [R(t.$slots, "default", {
				date: B(te),
				grid: B(de),
				weekDays: B(oe),
				weekStartsOn: j.value,
				locale: B(k),
				fixedWeeks: B(f),
				modelValue: B(M)
			}), u("div", k9, [u("div", A9, z(B(ne)), 1)])]),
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
}), P9 = /* @__PURE__ */ h({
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
		let t = j9();
		return (n, r) => (F(), s(B(X), {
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
}), F9 = /* @__PURE__ */ h({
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
		let t = e, n = jb(), r = j9(), { primitiveElement: i, currentElement: a } = Ub(), c = o(() => t.day.day.toLocaleString(r.locale.value)), l = o(() => r.formatter.custom(M6(t.day), {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric"
		})), u = o(() => r.isDateUnavailable?.(t.day) ?? !1), d = o(() => n4(t.day, f4())), p = o(() => !Q2(t.day, t.month)), m = o(() => r.isOutsideVisibleView(t.day)), h = o(() => r.isDateDisabled(t.day) || r.disableDaysOutsideCurrentView.value && p.value), g = o(() => p.value || h.value ? !1 : !r.disabled.value && r.isPlaceholderFocusable.value && Z2(t.day, r.placeholder.value) ? !0 : (!r.hasSelectedDate.value || r.isSelectedDateDisabled.value) && !r.isPlaceholderFocusable.value ? r.firstFocusableDate.value && Z2(t.day, r.firstFocusableDate.value) : !1), _ = o(() => r.isDateSelected(t.day));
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
					X6({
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
					X6({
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
					Z6({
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
					Z6({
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
		return (n, r) => (F(), s(B(X), {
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
			"data-outside-view": p.value ? "" : void 0,
			"data-outside-visible-view": m.value ? "" : void 0,
			"data-focused": g.value ? "" : void 0,
			tabindex: g.value ? 0 : p.value || h.value ? void 0 : -1,
			onClick: y,
			onKeydown: [Te(b, [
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
			]), r[0] ||= Te(De(() => {}, ["prevent"]), ["enter"])]
		}, {
			default: U(() => [R(n.$slots, "default", {
				dayValue: c.value,
				disabled: h.value,
				today: d.value,
				selected: _.value,
				outsideView: p.value,
				outsideVisibleView: m.value,
				unavailable: u.value
			}, () => [f(z(c.value), 1)])]),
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
}), I9 = /* @__PURE__ */ h({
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
		let t = e, n = j9(), r = o(() => n.disabled.value ? !0 : void 0), i = o(() => n.readonly.value ? !0 : void 0);
		return (e, n) => (F(), s(B(X), O(t, {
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
}), L9 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), R9 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(X), O(t, { "aria-hidden": "true" }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), z9 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), B9 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), V9 = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), H9 = /* @__PURE__ */ h({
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
		let t = e, n = j9();
		return (e, r) => (F(), s(B(X), O(t, { "data-disabled": B(n).disabled.value ? "" : void 0 }), {
			default: U(() => [R(e.$slots, "default", { headingValue: B(n).headingValue.value }, () => [f(z(B(n).headingValue.value), 1)])]),
			_: 3
		}, 16, ["data-disabled"]));
	}
}), U9 = /* @__PURE__ */ h({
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
		let t = e, n = o(() => r.disabled.value || r.isNextButtonDisabled(t.nextPage)), r = j9();
		function i() {
			n.value || r.nextPage(t.nextPage);
		}
		return (e, r) => (F(), s(B(X), {
			as: t.as,
			"as-child": t.asChild,
			"aria-label": "Next page",
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: U(() => [R(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= f(" Next page ", -1)])]),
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
}), W9 = /* @__PURE__ */ h({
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
		let t = e, n = o(() => r.disabled.value || r.isPrevButtonDisabled(t.prevPage)), r = j9();
		function i() {
			n.value || r.prevPage(t.prevPage);
		}
		return (e, r) => (F(), s(B(X), {
			"aria-label": "Previous page",
			as: t.as,
			"as-child": t.asChild,
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: U(() => [R(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= f(" Prev page ", -1)])]),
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
}), [G9, K9] = /*#__PURE__*/ J("RovingFocusGroup"), q9 = /* @__PURE__ */ h({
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
		let r = e, i = n, { loop: a, orientation: o, dir: c } = me(r), l = lb(c), u = wa(r, "currentTabStopId", i, {
			defaultValue: r.defaultCurrentTabStopId,
			passive: r.currentTabStopId === void 0
		}), d = L(!1), f = L(!1), m = L(0), { getItems: h, CollectionSlot: g } = sx({ isProvider: !0 });
		function _(e) {
			let t = !f.value;
			if (e.currentTarget && e.target === e.currentTarget && t && !d.value) {
				let t = new CustomEvent(px, mx);
				if (e.currentTarget.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) {
					let e = h().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
					vx([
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
		return t({ getItems: h }), K9({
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
				m.value++;
			},
			onFocusableItemRemove: () => {
				m.value--;
			}
		}), (t, n) => (F(), s(B(g), null, {
			default: U(() => [p(B(X), {
				tabindex: d.value || m.value === 0 ? -1 : 0,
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
}), J9 = /* @__PURE__ */ h({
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
		let t = e, n = G9(), r = Ab(), i = o(() => t.tabStopId || r), a = o(() => n.currentTabStopId.value === i.value), { getItems: c, CollectionItem: l } = sx();
		N(() => {
			t.focusable && n.onFocusableItemAdd();
		}), ne(() => {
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
			let r = _x(e, n.orientation.value, n.dir.value);
			if (r !== void 0) {
				if (e.metaKey || e.ctrlKey || e.altKey || !t.allowShiftKey && e.shiftKey) return;
				e.preventDefault();
				let i = [...c().map((e) => e.ref).filter((e) => e.dataset.disabled !== "")];
				if (r === "last") i.reverse();
				else if (r === "prev" || r === "next") {
					r === "prev" && i.reverse();
					let t = i.indexOf(e.currentTarget);
					i = n.loop.value ? yx(i, t + 1) : i.slice(t + 1);
				}
				k(() => vx(i));
			}
		}
		let { forwardRef: d, currentElement: f } = Y(), m = ue();
		H(f, (e) => {
			m.value = e;
		}, {
			immediate: !0,
			flush: "post"
		}), fa(m, "keydown", u);
		function h(e) {
			m.value = e.currentTarget;
		}
		return (t, r) => (F(), s(B(l), null, {
			default: U(() => [p(B(X), {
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
}), [Y9, X9] = /*#__PURE__*/ J("CheckboxGroupRoot"), [Z9, Q9] = /*#__PURE__*/ J("FieldRoot"), $9 = /* @__PURE__ */ h({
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
		return Y(), (e, n) => (F(), s(B(X), O(t, { onMousedown: n[0] ||= (e) => {
			!e.defaultPrevented && e.detail > 1 && e.preventDefault();
		} }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function eS(e) {
	return e === "indeterminate";
}
function tS(e) {
	return eS(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
var [nS, rS] = /*#__PURE__*/ J("CheckboxRoot"), iS = /* @__PURE__ */ h({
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
		let r = e, i = t, { forwardRef: a, currentElement: u } = Y(), d = Y9(null), f = Z9(null), p = wa(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? r.falseValue,
			passive: r.modelValue === void 0
		}), m = o(() => {
			let e = d?.max.value;
			if (S2(e)) return !1;
			let t = d.modelValue.value ?? [];
			return !C2(t, r.value) && t.length >= e;
		}), h = o(() => !!(d?.disabled.value || r.disabled || f?.disabled.value)), g = o(() => h.value || m.value), _ = o(() => !!f && !d), v = o(() => r.id ?? (_.value ? f?.fieldId.value : void 0)), y = o(() => r.name ?? f?.name.value), b = o(() => f ? r.required || f.required.value : r.required), x = o(() => _2(p.value, r.trueValue)), S = o(() => S2(d?.modelValue.value) ? p.value === "indeterminate" ? "indeterminate" : x.value : C2(d.modelValue.value, r.value));
		function C() {
			if (g.value) return;
			let e = S.value !== !0;
			if (S2(d?.modelValue.value)) p.value === "indeterminate" ? p.value = r.trueValue : p.value = x.value ? r.falseValue : r.trueValue;
			else {
				let e = [...d.modelValue.value || []];
				if (C2(e, r.value)) {
					let t = e.findIndex((e) => _2(e, r.value));
					e.splice(t, 1);
				} else e.push(r.value);
				d.modelValue.value = e;
			}
			_.value && f?.handleControlInput({ value: e });
		}
		H(S, (e) => {
			_.value && f?.reportControlState({ filled: e === !0 });
		});
		let w = hb(u), T = vb(), E = _e(), D = o(() => {
			if (!E["aria-label"]) return v.value && u.value ? document.querySelector(`[for="${v.value}"]`)?.innerText : void 0;
		});
		function k() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				"aria-labelledby": e(E["aria-labelledby"], _.value ? f?.labelId.value : void 0),
				"aria-describedby": e(E["aria-describedby"], f?.describedBy.value),
				"aria-invalid": E["aria-invalid"] ?? (f?.invalid.value || void 0)
			};
		}
		function A() {
			f?.handleControlFocus();
		}
		function j() {
			_.value ? f?.handleControlBlur() : f?.reportControlState({
				focused: !1,
				touched: !0
			});
		}
		let M;
		return N(() => {
			_.value && (M = f?.registerControl({
				id: () => v.value,
				element: () => u.value,
				getValue: () => S.value,
				required: () => r.required,
				isFilled: (e) => e === !0
			}));
		}), ee(() => M?.()), rS({
			disabled: h,
			state: S
		}), (t, r) => (F(), l(n, null, [(F(), s(ce(B(d)?.rovingFocus.value ? B(J9) : B(X)), O({
			...B(f)?.dataAttributes.value,
			...t.$attrs,
			...B(T),
			...k()
		}, {
			id: v.value,
			ref: B(a),
			role: "checkbox",
			"as-child": e.asChild,
			as: e.as,
			type: e.as === "button" ? "button" : void 0,
			"aria-checked": B(eS)(S.value) ? "mixed" : S.value,
			"aria-required": b.value,
			"aria-label": t.$attrs["aria-label"] || D.value,
			"data-state": B(tS)(S.value),
			"aria-disabled": g.value ? "true" : void 0,
			"data-disabled": h.value ? "" : void 0,
			disabled: h.value,
			focusable: B(d)?.rovingFocus.value ? !h.value : void 0,
			onKeydown: Te(De(() => {}, ["prevent"]), ["enter"]),
			onClick: C,
			onFocus: A,
			onBlur: j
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
		])), B(w) && y.value && !B(d) ? (F(), s(B(ux), O({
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
		])) : c("v-if", !0)], 64));
	}
}), aS = /* @__PURE__ */ h({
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
		let { forwardRef: t } = Y(), n = nS();
		return (r, i) => (F(), s(B(Bb), { present: e.forceMount || B(eS)(B(n).state.value) || B(n).state.value === !0 }, {
			default: U(() => [p(B(X), O({
				ref: B(t),
				"data-state": B(tS)(B(n).state.value),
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
}), [oS, sS] = /*#__PURE__*/ J(["SliderVertical", "SliderHorizontal"]), [cS, lS] = /*#__PURE__*/ J("SliderRoot"), uS = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(Rx), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function dS() {
	let e = L(!1);
	return N(() => {
		fa("keydown", () => {
			e.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), fa(["pointerdown", "pointermove"], () => {
			e.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), e;
}
var fS = $i(dS), [pS, mS] = /*#__PURE__*/ J(["MenuRoot", "MenuSub"], "MenuContext"), [hS, gS] = /*#__PURE__*/ J("MenuRoot"), _S = /* @__PURE__ */ h({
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
		let n = e, r = t, { modal: i, dir: a } = me(n), o = lb(a), c = wa(n, "open", r), l = L(), u = fS();
		return mS({
			open: c,
			onOpenChange: (e) => {
				c.value = e;
			},
			content: l,
			onContentChange: (e) => {
				l.value = e;
			}
		}), gS({
			onClose: () => {
				c.value = !1;
			},
			isUsingKeyboardRef: u,
			dir: o,
			modal: i
		}), (e, t) => (F(), s(B(Lx), null, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}));
	}
}), [vS, yS] = /*#__PURE__*/ J("MenuContent"), bS = /* @__PURE__ */ h({
	__name: "MenuContentImpl",
	props: /* @__PURE__ */ E({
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
	}, { ...K7 }),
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
		let n = e, r = t, i = pS(), a = hS(), { trapFocus: o, disableOutsidePointerEvents: c, loop: l } = me(n);
		pb(), z2(c.value);
		let u = L(""), d = L(0), f = L(0), m = L(null), h = L("right"), g = L(0), _ = L(null), v = L(), { forwardRef: y, currentElement: b } = Y(), { handleTypeaheadSearch: x } = Fb(), S = L();
		function C(e) {
			let t = E2(e, S.value || b2(), b.value, {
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
		let T = L(), E = L();
		H(S, (e) => {
			if (E.value && (e === void 0 || e !== E.value.trigger.value)) {
				if (e === void 0) return;
				E.value.onOpenChange(!1), E.value = void 0;
			}
		}), H(b, (e) => {
			i.onContentChange(e);
		}), ne(() => {
			window.clearTimeout(d.value);
		});
		function D(e) {
			return h.value === m.value?.side && N8(e, m.value?.area);
		}
		async function O(e) {
			r("openAutoFocus", e), e.defaultPrevented || (e.preventDefault(), b.value?.focus({ preventScroll: !0 }));
		}
		function k(e) {
			if (e.defaultPrevented) return;
			let t = e.target, n = t.closest("[data-reka-menu-content]") === e.currentTarget, r = ["input", "textarea"].includes(t.tagName.toLowerCase()), i = e.ctrlKey || e.altKey || e.metaKey, o = e.key.length === 1, s = E2(e, b2(), b.value, {
				loop: l.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !0,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (s) return s?.focus();
			if (e.code === "Space") return;
			let c = v.value?.getItems() ?? [];
			if (n && (e.key === "Tab" && a.modal.value && e.preventDefault(), !i && o && !r && x(e.key, c)), e.target !== b.value || !O8.includes(e.key)) return;
			e.preventDefault();
			let u = [...c.map((e) => e.ref)];
			D8.includes(e.key) && u.reverse(), j8(u);
		}
		function A(e) {
			e?.currentTarget?.contains?.(e.target) || (window.clearTimeout(d.value), u.value = "");
		}
		function j(e) {
			if (!P8(e)) return;
			let t = e.target, n = g.value !== e.clientX;
			if ((e?.currentTarget)?.contains(t) && n) {
				let t = e.clientX > g.value ? "right" : "left";
				h.value = t, g.value = e.clientX;
			}
		}
		function M(e) {
			P8(e) && T.value && T.value.focus();
		}
		return yS({
			onItemEnter: (e) => !!D(e),
			onItemLeave: (e) => D(e) ? !0 : (["INPUT", "TEXTAREA"].includes(b2()?.tagName || "") || b.value?.focus(), _.value = null, !1),
			onTriggerLeave: (e) => !!D(e),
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
				m.value = e;
			}
		}), (t, n) => (F(), s(B(C8), {
			"as-child": "",
			trapped: B(o),
			onMountAutoFocus: O,
			onUnmountAutoFocus: n[7] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [p(B(c8), {
				"as-child": "",
				"disable-outside-pointer-events": B(c),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onPointerDownOutside: n[3] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: n[4] ||= (e) => r("focusOutside", e),
				onInteractOutside: n[5] ||= (e) => r("interactOutside", e),
				onDismiss: n[6] ||= (e) => r("dismiss")
			}, {
				default: U(() => [p(B(q9), {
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
					default: U(() => [p(B(Y7), {
						ref: B(y),
						role: "menu",
						as: e.as,
						"as-child": e.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": B(k8)(B(i).open.value),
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
						onKeydown: k,
						onBlur: A,
						onPointermove: j,
						onPointerenter: M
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
}), xS = /* @__PURE__ */ h({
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
		let t = e, n = vS(), { forwardRef: r, currentElement: i } = Y(), { CollectionItem: a } = sx(), c = L(!1), l = o(() => c.value || i.value != null && n.highlightedElement.value === i.value);
		async function u(e) {
			if (!e.defaultPrevented && P8(e)) {
				if (t.disabled) n.onItemLeave(e);
				else if (!n.onItemEnter(e)) {
					let t = e.currentTarget;
					n.highlightedElement.value = t, ["INPUT", "TEXTAREA"].includes(b2()?.tagName || "") || t.focus({ preventScroll: !0 });
				}
			}
		}
		async function d(e) {
			await k(), e.defaultPrevented || P8(e) && n.highlightedElement.value === i.value && !n.onItemLeave(e) && n.highlightedElement.value === i.value && (n.highlightedElement.value = void 0);
		}
		return (t, i) => (F(), s(B(a), { value: { textValue: e.textValue } }, {
			default: U(() => [p(B(X), O({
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
					await k(), t.defaultPrevented || e.disabled || (c.value = !0, B(n).highlightedElement.value = r);
				},
				onBlur: i[1] ||= async (e) => {
					await k(), e.defaultPrevented || (c.value = !1);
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
}), SS = /* @__PURE__ */ h({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = Y(), o = hS(), c = vS(), l = L(!1);
		async function u() {
			let e = a.value;
			if (!n.disabled && e) {
				let e = new CustomEvent(w8, {
					bubbles: !0,
					cancelable: !0
				});
				r("select", e), await k(), e.defaultPrevented ? l.value = !1 : o.onClose();
			}
		}
		return (t, r) => (F(), s(xS, O(n, {
			ref: B(i),
			onClick: u,
			onPointerdown: r[0] ||= () => {
				l.value = !0;
			},
			onPointerup: r[1] ||= async (e) => {
				await k(), e.defaultPrevented || l.value || e.currentTarget?.click();
			},
			onKeydown: r[2] ||= async (t) => {
				let n = B(c).searchRef.value !== "";
				e.disabled || n && t.key === " " || B(T8).includes(t.key) && (t.currentTarget?.click(), t.preventDefault());
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [CS, wS] = /*#__PURE__*/ J(["MenuCheckboxItem", "MenuRadioItem"], "MenuItemIndicatorContext"), TS = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(n, r), a = pS(), { forwardRef: o, currentElement: c } = Y();
		return Ob(c), (e, t) => (F(), s(bS, O(B(i), {
			ref: B(o),
			"trap-focus": B(a).open.value,
			"disable-outside-pointer-events": B(a).open.value,
			"disable-outside-scroll": !0,
			onDismiss: t[0] ||= (e) => B(a).onOpenChange(!1),
			onFocusOutside: t[1] ||= De((e) => r("focusOutside", e), ["prevent"])
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus", "disable-outside-pointer-events"]));
	}
}), ES = /* @__PURE__ */ h({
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
		let n = _b(e, t), r = pS();
		return (e, t) => (F(), s(bS, O(B(n), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: t[0] ||= (e) => B(r).onOpenChange(!1)
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), DS = /* @__PURE__ */ h({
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
		let n = _b(e, t), r = pS(), i = hS();
		return (t, a) => (F(), s(B(Bb), { present: e.forceMount || B(r).open.value }, {
			default: U(() => [B(i).modal.value ? (F(), s(TS, j(O({ key: 0 }, {
				...t.$attrs,
				...B(n)
			})), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16)) : (F(), s(ES, j(O({ key: 1 }, {
				...t.$attrs,
				...B(n)
			})), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), [OS, kS] = /*#__PURE__*/ J("MenuGroup"), AS = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(G8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [jS, MS] = /*#__PURE__*/ J("MenuRadioGroup"), [NS, PS] = /*#__PURE__*/ J("MenuSub"), [FS, IS] = /*#__PURE__*/ J("ContextMenuRoot"), [LS, RS] = /*#__PURE__*/ J("PopoverRoot"), zS = /* @__PURE__ */ h({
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
		let n = e, r = t, { modal: i } = me(n), a = wa(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		return RS({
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
			triggerElement: L(),
			hasCustomAnchor: L(!1)
		}), (e, t) => (F(), s(B(Lx), null, {
			default: U(() => [R(e.$slots, "default", {
				open: B(a),
				close: () => a.value = !1
			})]),
			_: 3
		}));
	}
}), BS = /* @__PURE__ */ h({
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
		let n = e, r = t, i = gb(G(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: a } = Y(), o = LS();
		return pb(), (t, n) => (F(), s(B(C8), {
			"as-child": "",
			loop: "",
			trapped: e.trapFocus,
			onMountAutoFocus: n[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: n[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [p(B(c8), {
				"as-child": "",
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				onPointerDownOutside: n[0] ||= (e) => r("pointerDownOutside", e),
				onInteractOutside: n[1] ||= (e) => r("interactOutside", e),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: n[3] ||= (e) => r("focusOutside", e),
				onDismiss: n[4] ||= (e) => B(o).onOpenChange(!1)
			}, {
				default: U(() => [p(B(Y7), O(B(i), {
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
}), VS = /* @__PURE__ */ h({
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
		let n = e, r = t, i = LS(), a = L(!1);
		z2(!0);
		let o = _b(n, r), { forwardRef: c, currentElement: l } = Y();
		return Ob(l), (e, t) => (F(), s(BS, O(B(o), {
			ref: B(c),
			"trap-focus": B(i).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: t[0] ||= De((e) => {
				r("closeAutoFocus", e), a.value || B(i).triggerElement.value?.focus();
			}, ["prevent"]),
			onPointerDownOutside: t[1] ||= (e) => {
				r("pointerDownOutside", e);
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, i = t.button === 2 || n;
				a.value = i;
			},
			onFocusOutside: t[2] ||= De(() => {}, ["prevent"])
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
}), HS = /* @__PURE__ */ h({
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
		let n = e, r = t, i = LS(), a = L(!1), o = L(!1), c = _b(n, r);
		return (e, t) => (F(), s(BS, O(B(c), {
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
}), US = /* @__PURE__ */ h({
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
		let n = e, r = t, i = LS(), a = _b(n, r), { forwardRef: o } = Y();
		return i.contentId ||= Ab(void 0, "reka-popover-content"), (t, n) => (F(), s(B(Bb), { present: e.forceMount || B(i).open.value }, {
			default: U(() => [B(i).modal.value ? (F(), s(VS, O({ key: 0 }, B(a), { ref: B(o) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16)) : (F(), s(HS, O({ key: 1 }, B(a), { ref: B(o) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), WS = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(G8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), GS = /* @__PURE__ */ h({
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
		let t = e, n = LS(), { forwardRef: r, currentElement: i } = Y();
		return n.triggerId ||= Ab(void 0, "reka-popover-trigger"), n.contentId ||= Ab(void 0, "reka-popover-content"), N(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (F(), s(ce(B(n).hasCustomAnchor.value ? B(X) : B(Rx)), { "as-child": "" }, {
			default: U(() => [p(B(X), {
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
}), [KS, qS] = /*#__PURE__*/ J("RangeCalendarRoot"), [JS, YS] = /*#__PURE__*/ J("DropdownMenuRoot"), XS = /* @__PURE__ */ h({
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
		let i = wa(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), a = L(), { modal: o, dir: c } = me(n), l = lb(c);
		return YS({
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
		}), (e, t) => (F(), s(B(_S), {
			open: B(i),
			"onUpdate:open": t[0] ||= (e) => C(i) ? i.value = e : null,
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
}), ZS = /* @__PURE__ */ h({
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
		let n = _b(e, t);
		Y();
		let r = JS(), i = L(!1);
		function a(e) {
			e.defaultPrevented || (i.value || setTimeout(() => {
				r.triggerElement.value?.focus();
			}, 0), i.value = !1, e.preventDefault());
		}
		return r.contentId ||= Ab(void 0, "reka-dropdown-menu-content"), (e, t) => (F(), s(B(DS), O({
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
			...B(A8)(e.$attrs)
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
}), QS = /* @__PURE__ */ h({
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
		let n = e, r = ub(t);
		return Y(), (e, t) => (F(), s(B(SS), j(y({
			...n,
			...B(r)
		})), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), $S = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(AS), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), eC = /* @__PURE__ */ h({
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
		let t = e, n = JS(), { forwardRef: r, currentElement: i } = Y();
		return N(() => {
			n.triggerElement = i;
		}), n.triggerId ||= Ab(void 0, "reka-dropdown-menu-trigger"), (i, a) => (F(), s(B(uS), { "as-child": "" }, {
			default: U(() => [p(B(X), {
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
				onKeydown: a[1] ||= Te((t) => {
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
}), [tC, nC] = /*#__PURE__*/ J("HoverCardRoot"), [rC, iC] = /*#__PURE__*/ J("MenubarRoot"), [aC, oC] = /*#__PURE__*/ J("MenubarMenu"), [sC, cC] = /*#__PURE__*/ J(["NavigationMenuRoot", "NavigationMenuSub"], "NavigationMenuContext"), [lC, uC] = /*#__PURE__*/ J("NavigationMenuItem"), dC = /* @__PURE__ */ new Map(), fC = !1;
try {
	fC = new Intl.NumberFormat("de-DE", { signDisplay: "exceptZero" }).resolvedOptions().signDisplay === "exceptZero";
} catch {}
var pC = !1;
try {
	pC = new Intl.NumberFormat("de-DE", {
		style: "unit",
		unit: "degree"
	}).resolvedOptions().style === "unit";
} catch {}
var mC = { degree: { narrow: {
	default: "°",
	"ja-JP": " 度",
	"zh-TW": "度",
	"sl-SI": " °"
} } }, hC = class {
	constructor(e, t = {}) {
		this.numberFormatter = gC(e, t), this.options = t;
	}
	format(e) {
		let t = "";
		if (t = !fC && this.options.signDisplay != null ? _C(this.numberFormatter, this.options.signDisplay, e) : this.numberFormatter.format(e), this.options.style === "unit" && !pC) {
			let { unit: e, unitDisplay: n = "short", locale: r } = this.resolvedOptions();
			if (!e) return t;
			let i = mC[e]?.[n];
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
		return !fC && this.options.signDisplay != null && (e = {
			...e,
			signDisplay: this.options.signDisplay
		}), !pC && this.options.style === "unit" && (e = {
			...e,
			style: "unit",
			unit: this.options.unit,
			unitDisplay: this.options.unitDisplay
		}), e;
	}
};
function gC(e, t = {}) {
	let { numberingSystem: n } = t;
	if (n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`), t.style === "unit" && !pC) {
		let { unit: e, unitDisplay: n = "short" } = t;
		if (!e) throw Error("unit option must be provided with style: \"unit\"");
		if (!mC[e]?.[n]) throw Error(`Unsupported unit ${e} with unitDisplay = ${n}`);
		t = {
			...t,
			style: "decimal"
		};
	}
	let r = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (dC.has(r)) return dC.get(r);
	let i = new Intl.NumberFormat(e, t);
	return dC.set(r, i), i;
}
function _C(e, t, n) {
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
var vC = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), yC = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], bC = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return SC(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return SC(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return SC(this.locale, this.options, e).options.numberingSystem;
	}
}, xC = /* @__PURE__ */ new Map();
function SC(e, t, n) {
	let r = CC(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of yC) if (i !== r.options.numberingSystem) {
			let r = CC(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function CC(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = xC.get(n);
	return r || (r = new wC(e, t), xC.set(n, r)), r;
}
var wC = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = DC(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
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
			return new bC(this.locale, e).parse(new hC(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && vC.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = OC(e, ",", this.symbols.decimal), e = OC(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = OC(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = OC(e, "'", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = OC(e, " ", this.symbols.group), e = OC(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -1e400, n = 1e400) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = OC(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, TC = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), EC = [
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
function DC(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = EC.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: EC[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !TC.has(e.type)).map((e) => kC(e.value)), m = s.flatMap((e) => e.filter((e) => !TC.has(e.type)).map((e) => kC(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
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
function OC(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function kC(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var [AC, jC] = /*#__PURE__*/ J("NumberFieldRoot"), [MC, NC] = /*#__PURE__*/ J("PaginationRoot"), [PC, FC] = /*#__PURE__*/ J("PinInputRoot"), [IC, LC] = /*#__PURE__*/ J("ProgressRoot"), [RC, zC] = /*#__PURE__*/ J("RadioGroupRoot"), [BC, VC] = /*#__PURE__*/ J("RadioGroupItem"), [HC, UC] = /*#__PURE__*/ J("ScrollAreaRoot"), [WC, GC] = /*#__PURE__*/ J("ScrollAreaScrollbar"), [KC, qC] = /*#__PURE__*/ J("ScrollAreaScrollbarVisible"), JC = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], YC = [" ", "Enter"];
function XC(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => ZC(e, t, n)) : ZC(e, t, n);
}
function ZC(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : _2(e, t);
}
function QC(e) {
	return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
var $C = ["value"], [ew, tw] = /*#__PURE__*/ J("SelectRoot"), nw = /* @__PURE__ */ h({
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
		let r = e, i = t, { multiple: a, dir: u } = me(r), d = Z9(null), f = o(() => r.name ?? d?.name.value), p = o(() => d ? r.required || d.required.value : r.required), m = o(() => !!(r.disabled || d?.disabled.value)), h = wa(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), g = wa(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		}), _ = L(), v = L(), y = L({
			x: 0,
			y: 0
		}), b = o(() => a.value && Array.isArray(h.value) ? h.value?.length === 0 : S2(h.value));
		H(h, () => {
			d?.reportControlState({ filled: !b.value });
		}), sx({ isProvider: !0 });
		let x = lb(u), S = hb(_), C = L(/* @__PURE__ */ new Set()), w = o(() => Array.from(C.value).map((e) => e.value).join(";"));
		function T(e) {
			let t;
			if (a.value) {
				let n = Array.isArray(h.value) ? [...h.value] : [], i = n.findIndex((t) => ZC(t, e, r.by));
				i === -1 ? n.push(e) : n.splice(i, 1), t = [...n];
			} else t = e;
			h.value = t, d?.handleControlInput({ value: t });
		}
		function E(e) {
			return Array.from(C.value).find((t) => XC(e, t.value, r.by));
		}
		return tw({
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
			by: r.by,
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
		}), (t, r) => (F(), s(B(Lx), null, {
			default: U(() => [R(t.$slots, "default", {
				modelValue: B(h),
				open: B(g)
			}), B(S) && f.value ? (F(), s(rw, {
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
				default: U(() => [B(S2)(B(h)) ? (F(), l("option", {
					key: 0,
					value: e.nullableValue
				}, null, 8, $C)) : c("v-if", !0), (F(!0), l(n, null, oe(Array.from(C.value), (e) => (F(), l("option", O({ key: e.value ?? "" }, { ref_for: !0 }, e), null, 16))), 128))]),
				_: 1
			}, 8, [
				"multiple",
				"required",
				"name",
				"autocomplete",
				"disabled",
				"value"
			])) : c("v-if", !0)]),
			_: 3
		}));
	}
}), rw = /* @__PURE__ */ h({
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
		let t = e, n = L(), r = ew();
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
		return (e, r) => (F(), s(B(cx), { "as-child": "" }, {
			default: U(() => [u("select", O({
				ref_key: "selectElement",
				ref: n
			}, t, { onInput: i }), [R(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), iw = /* @__PURE__ */ h({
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
		let t = gb(e);
		return (e, n) => (F(), s(B(Y7), O(B(t), { style: {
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
}), aw = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [ow, sw] = /*#__PURE__*/ J("SelectContent"), cw = /* @__PURE__ */ h({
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
		let n = e, r = t, i = ew();
		pb(), z2(n.bodyLock);
		let { CollectionSlot: a, getItems: c } = sx(), l = L();
		Ob(l);
		let { search: u, handleTypeaheadSearch: d } = Fb(), f = L(), m = L(), h = L(), g = L(!1), _ = L(!1), v = L(!1);
		function y() {
			m.value && l.value && j8([m.value, l.value]);
		}
		H(g, () => {
			y();
		});
		let { onOpenChange: b, triggerPointerDownPosRef: x } = i;
		be((e) => {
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
			if (!t && e.key.length === 1 && d(e.key, c()), [
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			].includes(e.key)) {
				let t = [...c().map((e) => e.ref)];
				if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
					let r = e.target, i = t.indexOf(r);
					t = n.loop ? Ib(t, i + 1) : t.slice(i + 1);
				}
				setTimeout(() => j8(t)), e.preventDefault();
			}
		}
		let C = G(n, "loop"), w = gb(o(() => n.position === "popper" ? C : {}).value);
		return sw({
			content: l,
			viewport: f,
			onViewportChange: (e) => {
				f.value = e;
			},
			itemRefCallback: (e, t, n) => {
				let r = !_.value && !n, a = XC(i.modelValue.value, t, i.by);
				if (i.multiple.value) {
					if (v.value) return;
					(a || r) && (m.value = e, a && (v.value = !0));
				} else (a || r) && (m.value = e);
				r && (_.value = !0);
			},
			selectedItem: m,
			selectedItemText: h,
			onItemLeave: () => {
				l.value?.focus();
			},
			itemTextRefCallback: (e, t, n) => {
				let r = !_.value && !n;
				(XC(i.modelValue.value, t, i.by) || r) && (h.value = e);
			},
			focusSelectedItem: y,
			position: n.position,
			isPositioned: g,
			searchRef: u
		}), (t, n) => (F(), s(B(a), null, {
			default: U(() => [p(B(C8), {
				"as-child": "",
				onMountAutoFocus: n[6] ||= De(() => {}, ["prevent"]),
				onUnmountAutoFocus: n[7] ||= (e) => {
					r("closeAutoFocus", e), e.defaultPrevented || (B(i).triggerElement.value?.focus({ preventScroll: !0 }), e.preventDefault());
				}
			}, {
				default: U(() => [p(B(c8), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onFocusOutside: n[2] ||= De(() => {}, ["prevent"]),
					onDismiss: n[3] ||= (e) => B(i).onOpenChange(!1),
					onEscapeKeyDown: n[4] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: n[5] ||= (e) => r("pointerDownOutside", e)
				}, {
					default: U(() => [(F(), s(ce(e.position === "popper" ? iw : dw), O({
						...t.$attrs,
						...B(w)
					}, {
						id: B(i).contentId,
						ref: (e) => {
							if (!e) return;
							let t = B(da)(e);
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
						onContextmenu: n[0] ||= De(() => {}, ["prevent"]),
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
}), [lw, uw] = /*#__PURE__*/ J("SelectItemAlignedPosition"), dw = /* @__PURE__ */ h({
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
		let n = e, r = t, { getItems: i } = sx(), a = ew(), o = ow(), s = L(!1), c = L(!0), u = L(), { forwardRef: d, currentElement: f } = Y(), { viewport: m, selectedItem: h, selectedItemText: g, focusSelectedItem: _ } = o;
		function v() {
			if (a.triggerElement.value && a.valueElement.value && u.value && f.value && m?.value && h?.value && g?.value) {
				let e = a.triggerElement.value.getBoundingClientRect(), t = f.value.getBoundingClientRect(), n = a.valueElement.value.getBoundingClientRect(), o = g.value.getBoundingClientRect();
				if (a.dir.value !== "rtl") {
					let r = o.left - t.left, i = n.left - r, a = e.left - i, s = e.width + a, c = Math.max(s, t.width), l = window.innerWidth - 10, d = y2(i, 10, Math.max(10, l - c));
					u.value.style.minWidth = `${s}px`, u.value.style.left = `${d}px`;
				} else {
					let r = t.right - o.right, i = window.innerWidth - n.right - r, a = window.innerWidth - e.right - i, s = e.width + a, c = Math.max(s, t.width), l = window.innerWidth - 10, d = y2(i, 10, Math.max(10, l - c));
					u.value.style.minWidth = `${s}px`, u.value.style.right = `${d}px`;
				}
				let c = i().map((e) => e.ref), l = window.innerHeight - 20, d = m.value.scrollHeight, p = window.getComputedStyle(f.value), _ = Number.parseInt(p.borderTopWidth, 10), v = Number.parseInt(p.paddingTop, 10), y = Number.parseInt(p.borderBottomWidth, 10), b = Number.parseInt(p.paddingBottom, 10), x = _ + v + d + b + y, S = Math.min(h.value.offsetHeight * 5, x), C = window.getComputedStyle(m.value), w = Number.parseInt(C.paddingTop, 10), T = Number.parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - 10, D = l - E, O = h.value.offsetHeight / 2, k = h.value.offsetTop + O, A = _ + v + k, j = x - A;
				if (A <= E) {
					let e = h.value === c.at(-1);
					u.value.style.bottom = "0px";
					let t = f.value.clientHeight - m.value.offsetTop - m.value.offsetHeight, n = A + Math.max(D, O + (e ? T : 0) + t + y);
					u.value.style.height = `${n}px`;
				} else {
					let e = h.value === c[0];
					u.value.style.top = "0px";
					let t = Math.max(E, _ + m.value.offsetTop + (e ? w : 0) + O) + j;
					u.value.style.height = `${t}px`, m.value.scrollTop = A - E + m.value.offsetTop;
				}
				u.value.style.margin = "10px 0", u.value.style.minHeight = `${S}px`, u.value.style.maxHeight = `${l}px`, r("placed"), requestAnimationFrame(() => s.value = !0);
			}
		}
		let y = L("");
		N(async () => {
			await k(), v(), f.value && (y.value = window.getComputedStyle(f.value).zIndex);
		});
		function b(e) {
			e && c.value === !0 && (v(), _?.(), c.value = !1);
		}
		return Ca(a.triggerElement, () => {
			v();
		}), uw({
			contentWrapper: u,
			shouldExpandOnScrollRef: s,
			onScrollButtonChange: b
		}), (e, t) => (F(), l("div", {
			ref_key: "contentWrapperElement",
			ref: u,
			style: M({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: y.value
			})
		}, [p(B(X), O({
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
}), fw = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return tw(e.context), sw(aw), (e, t) => R(e.$slots, "default");
	}
}), pw = { key: 1 }, mw = /* @__PURE__ */ h({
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
		let n = e, i = _b(n, t), a = ew(), u = L();
		N(() => {
			u.value = new DocumentFragment();
		});
		let d = L(), f = o(() => n.forceMount || a.open.value), m = L(f.value), h;
		function g() {
			h &&= (clearTimeout(h), void 0);
		}
		return H(f, (e, t, n) => {
			g(), h = setTimeout(() => {
				m.value = f.value, h = void 0;
			}), n(g);
		}), ne(g), (e, t) => f.value || m.value || d.value?.present ? (F(), s(B(Bb), {
			key: 0,
			ref_key: "presenceRef",
			ref: d,
			present: f.value
		}, {
			default: U(() => [p(cw, j(y({
				...B(i),
				...e.$attrs
			})), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : u.value ? (F(), l("div", pw, [(F(), s(r, { to: u.value }, [p(fw, { context: B(a) }, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : c("v-if", !0);
	}
}), [hw, gw] = /*#__PURE__*/ J("SelectGroup"), _w = /* @__PURE__ */ h({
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
		let t = e, n = Ab(void 0, "reka-select-group");
		return gw({ id: n }), (e, r) => (F(), s(B(X), O({ role: "group" }, t, { "aria-labelledby": B(n) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), vw = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(X), {
			"aria-hidden": "true",
			as: e.as,
			"as-child": e.asChild
		}, {
			default: U(() => [R(t.$slots, "default", {}, () => [n[0] ||= f("▼", -1)])]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), [yw, bw] = /*#__PURE__*/ J("SelectItem"), xw = /* @__PURE__ */ h({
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
		let n = e, r = t, { disabled: i } = me(n), a = ew(), c = ow(), { forwardRef: l, currentElement: u } = Y(), { CollectionItem: d } = sx(), f = o(() => XC(a.modelValue?.value, n.value, a.by)), m = L(!1), h = L(n.textValue ?? ""), g = Ab(void 0, "reka-select-item-text");
		async function _(e) {
			e.defaultPrevented || x2("select.select", v, {
				originalEvent: e,
				value: n.value
			});
		}
		async function v(e) {
			await k(), r("select", e), e.defaultPrevented || i.value || (a.onValueChange(n.value), a.multiple.value || a.onOpenChange(!1));
		}
		async function y(e) {
			await k(), e.defaultPrevented || (i.value ? c.onItemLeave?.() : e.currentTarget?.focus({ preventScroll: !0 }));
		}
		async function b(e) {
			await k(), e.defaultPrevented || e.currentTarget === b2() && c.onItemLeave?.();
		}
		async function x(e) {
			await k(), e.defaultPrevented || (c.searchRef?.value === "" || e.key !== " ") && (YC.includes(e.key) && _(e), e.key === " " && e.preventDefault());
		}
		if (n.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return N(() => {
			u.value && c.itemRefCallback(u.value, n.value, n.disabled);
		}), bw({
			value: n.value,
			disabled: i,
			textId: g,
			isSelected: f,
			onItemTextChange: (e) => {
				h.value = ((h.value || e?.textContent) ?? "").trim();
			}
		}), (t, n) => (F(), s(B(d), { value: { textValue: h.value } }, {
			default: U(() => [p(B(X), {
				ref: B(l),
				role: "option",
				"aria-labelledby": B(g),
				"data-highlighted": m.value ? "" : void 0,
				"aria-selected": f.value,
				"data-state": f.value ? "checked" : "unchecked",
				"aria-disabled": B(i) || void 0,
				"data-disabled": B(i) ? "" : void 0,
				tabindex: B(i) ? void 0 : -1,
				as: e.as,
				"as-child": e.asChild,
				onFocus: n[0] ||= (e) => m.value = !0,
				onBlur: n[1] ||= (e) => m.value = !1,
				onPointerup: _,
				onPointerdown: n[2] ||= (e) => {
					e.currentTarget.focus({ preventScroll: !0 });
				},
				onTouchend: n[3] ||= De(() => {}, ["prevent", "stop"]),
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
}), Sw = /* @__PURE__ */ h({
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
		let { forwardRef: t } = Y(), n = yw();
		return (r, i) => (F(), s(B(Bb), { present: e.forceMount || B(n).isSelected.value }, {
			default: U(() => [p(B(X), {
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
}), Cw = /* @__PURE__ */ h({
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
		let t = e, n = ew(), r = ow(), i = yw(), { forwardRef: a, currentElement: c } = Y(), l = o(() => ({
			value: i.value,
			disabled: i.disabled.value,
			textContent: c.value?.textContent ?? i.value?.toString() ?? ""
		}));
		return N(() => {
			c.value && (i.onItemTextChange(c.value), r.itemTextRefCallback(c.value, i.value, i.disabled.value), n.onOptionAdd(l.value));
		}), ne(() => {
			n.onOptionRemove(l.value);
		}), (e, n) => (F(), s(B(X), O({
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
}), ww = /* @__PURE__ */ h({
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
		let t = e, n = hw({ id: "" });
		return (e, r) => (F(), s(B(X), O(t, { id: B(n).id }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), Tw = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(G8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Ew = /* @__PURE__ */ h({
	__name: "SelectScrollButtonImpl",
	emits: ["autoScroll"],
	setup(e, { emit: t }) {
		let n = t, { getItems: r } = sx(), i = ow(), a = L(null);
		function o() {
			a.value !== null && (window.clearInterval(a.value), a.value = null);
		}
		be(() => {
			r().map((e) => e.ref).find((e) => e === b2())?.scrollIntoView({ block: "nearest" });
		});
		function c() {
			a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		function l() {
			i.onItemLeave?.(), a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		return ee(() => o()), (e, t) => (F(), s(B(X), O({
			"aria-hidden": "true",
			style: { flexShrink: 0 }
		}, e.$parent?.$props, {
			onPointerdown: c,
			onPointermove: l,
			onPointerleave: t[0] ||= () => {
				o();
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Dw = /* @__PURE__ */ h({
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
		let t = ow(), n = t.position === "item-aligned" ? lw() : void 0, { forwardRef: r, currentElement: i } = Y(), a = L(!1);
		return be((e) => {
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
		}), (e, n) => a.value ? (F(), s(Ew, {
			key: 0,
			ref: B(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = B(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop + n.value.offsetHeight);
			}
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 512)) : c("v-if", !0);
	}
}), Ow = /* @__PURE__ */ h({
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
		let t = ow(), n = t.position === "item-aligned" ? lw() : void 0, { forwardRef: r, currentElement: i } = Y(), a = L(!1);
		return be((e) => {
			if (t.viewport?.value && t.isPositioned?.value) {
				let n = t.viewport.value;
				function r() {
					a.value = n.scrollTop > 0;
				}
				r(), n.addEventListener("scroll", r), e(() => n.removeEventListener("scroll", r));
			}
		}), H(i, () => {
			i.value && n?.onScrollButtonChange(i.value);
		}), (e, n) => a.value ? (F(), s(Ew, {
			key: 0,
			ref: B(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = B(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop - n.value.offsetHeight);
			}
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 512)) : c("v-if", !0);
	}
}), kw = /* @__PURE__ */ h({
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
		let t = e, n = ew(), { forwardRef: r, currentElement: i } = Y(), a = o(() => n.disabled?.value || t.disabled);
		n.contentId ||= Ab(void 0, "reka-select-content"), N(() => {
			n.onTriggerChange(i.value);
		});
		let c = Z9(null), l = _e();
		function u() {
			return l.id ?? c?.fieldId.value;
		}
		function d() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				...c?.dataAttributes.value,
				id: u(),
				"aria-labelledby": e(l["aria-labelledby"], c?.labelId.value),
				"aria-describedby": e(l["aria-describedby"], c?.describedBy.value),
				"aria-invalid": l["aria-invalid"] ?? (c?.invalid.value || void 0)
			};
		}
		function f() {
			c?.handleControlFocus();
		}
		function m() {
			c?.handleControlBlur();
		}
		let h;
		N(() => {
			h = c?.registerControl({
				id: u,
				element: () => i.value,
				getValue: () => n.modelValue.value,
				required: () => !!n.required?.value
			});
		}), ee(() => h?.());
		let { getItems: g } = sx(), { search: _, handleTypeaheadSearch: v, resetTypeahead: y } = Fb();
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
		function D(e) {
			e.defaultPrevented || (e.preventDefault(), e.pointerType === "touch" && x(e));
		}
		function k(e) {
			if (e.defaultPrevented) return;
			let t = _.value !== "";
			!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && v(e.key, g()), t && e.key === " " || JC.includes(e.key) && (b(), e.preventDefault());
		}
		return (t, i) => (F(), s(B(Rx), {
			"as-child": "",
			reference: e.reference
		}, {
			default: U(() => [p(B(X), O(d(), {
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
				"data-placeholder": B(QC)(B(n).modelValue?.value) ? "" : void 0,
				"as-child": e.asChild,
				as: e.as,
				onClick: E,
				onPointerdown: w,
				onMousedown: T,
				onFocus: f,
				onBlur: m,
				onPointerup: D,
				onKeydown: k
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
}), Aw = /* @__PURE__ */ h({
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
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = ew();
		N(() => {
			i.valueElement = r;
		});
		let a = o(() => {
			let e = [], t = Array.from(i.optionsSet.value), n = (e) => t.find((t) => XC(e, t.value, i.by));
			return e = Array.isArray(i.modelValue.value) ? i.modelValue.value.map((e) => n(e)?.textContent ?? "") : [n(i.modelValue.value)?.textContent ?? ""], e.filter(Boolean);
		}), c = o(() => a.value.length ? a.value.join(", ") : t.placeholder);
		return (r, o) => (F(), s(B(X), {
			ref: B(n),
			as: e.as,
			"as-child": e.asChild,
			style: { pointerEvents: "none" },
			"data-placeholder": a.value.length ? void 0 : t.placeholder
		}, {
			default: U(() => [R(r.$slots, "default", {
				selectedLabel: a.value,
				modelValue: B(i).modelValue.value
			}, () => [f(z(c.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-placeholder"
		]));
	}
}), jw = /* @__PURE__ */ h({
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
		let t = e, { nonce: r } = me(t), i = h9(r), a = ow(), o = a.position === "item-aligned" ? lw() : void 0, { forwardRef: s, currentElement: c } = Y();
		N(() => {
			a?.onViewportChange(c.value);
		});
		let u = L(0);
		function d(e) {
			let t = e.currentTarget, { shouldExpandOnScrollRef: n, contentWrapper: r } = o ?? {};
			if (n?.value && r?.value) {
				let e = Math.abs(u.value - t.scrollTop);
				if (e > 0) {
					let n = window.innerHeight - 20, i = Number.parseFloat(r.value.style.minHeight), a = Number.parseFloat(r.value.style.height), o = Math.max(i, a);
					if (o < n) {
						let i = o + e, a = Math.min(n, i), s = i - a;
						r.value.style.height = `${a}px`, r.value.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, r.value.style.justifyContent = "flex-end");
					}
				}
			}
			u.value = t.scrollTop;
		}
		return (e, r) => (F(), l(n, null, [p(B(X), O({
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
		}, 16), p(B(X), {
			as: "style",
			nonce: B(i)
		}, {
			default: U(() => [...r[0] ||= [f(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ", -1)]]),
			_: 1
		}, 8, ["nonce"])], 64));
	}
}), Mw = /* @__PURE__ */ h({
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
		let i = o(() => r(t.orientation) ? t.orientation : "horizontal"), a = o(() => i.value === "vertical" ? t.orientation : void 0), c = o(() => t.decorative ? { role: "none" } : {
			"aria-orientation": a.value,
			role: "separator"
		});
		return (t, n) => (F(), s(B(X), O({
			as: e.as,
			"as-child": e.asChild,
			"data-orientation": i.value
		}, c.value), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"data-orientation"
		]));
	}
}), Nw = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(Mw, j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function Pw() {
	if (typeof matchMedia == "function") return matchMedia("(pointer:coarse)").matches ? "coarse" : "fine";
}
Pw();
function Fw(e) {
	try {
		if (typeof localStorage < "u") e.getItem = (e) => localStorage.getItem(e), e.setItem = (e, t) => {
			localStorage.setItem(e, t);
		};
		else throw TypeError("localStorage not supported in this environment");
	} catch (t) {
		console.error(t), e.getItem = () => null, e.setItem = () => {};
	}
}
var Iw = {
	getItem: (e) => (Fw(Iw), Iw.getItem(e)),
	setItem: (e, t) => {
		Fw(Iw), Iw.setItem(e, t);
	}
}, [Lw, Rw] = /*#__PURE__*/ J("PanelGroup"), [zw, Bw] = /*#__PURE__*/ J("StepperRoot"), [Vw, Hw] = /*#__PURE__*/ J("StepperItem"), [Uw, Ww] = /*#__PURE__*/ J("SwitchRoot"), Gw = /* @__PURE__ */ h({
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
		let r = e, i = t, { disabled: a } = me(r), u = wa(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? r.falseValue,
			passive: r.modelValue === void 0
		}), d = o(() => u.value === r.trueValue);
		function f() {
			a.value || (u.value = d.value ? r.falseValue : r.trueValue);
		}
		let { forwardRef: m, currentElement: h } = Y(), g = hb(h), _ = vb(), v = o(() => r.id && h.value ? document.querySelector(`[for="${r.id}"]`)?.innerText : void 0);
		return Ww({
			checked: d,
			toggleCheck: f,
			disabled: a
		}), (t, r) => (F(), l(n, null, [p(B(X), O({
			id: e.id,
			ref: B(m),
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
			onKeydown: Te(De(f, ["prevent"]), ["enter"])
		}), {
			default: U(() => [R(t.$slots, "default", {
				modelValue: B(u),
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
		]), B(g) && e.name ? (F(), s(B(ux), O({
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
		])) : c("v-if", !0)], 64));
	}
}), Kw = /* @__PURE__ */ h({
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
		let t = Uw();
		return Y(), (n, r) => (F(), s(B(X), {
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
}), [qw, Jw] = /*#__PURE__*/ J("TabsRoot"), Yw = /* @__PURE__ */ h({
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
		let n = e, r = t, { orientation: i, unmountOnHide: a, dir: o } = me(n), c = lb(o);
		Y();
		let l = wa(n, "modelValue", r, {
			defaultValue: n.defaultValue,
			passive: n.modelValue === void 0
		}), u = L(), d = ue(/* @__PURE__ */ new Set());
		return Jw({
			modelValue: l,
			changeModelValue: (e) => {
				l.value = e;
			},
			orientation: i,
			dir: c,
			unmountOnHide: a,
			activationMode: n.activationMode,
			baseId: Ab(void 0, "reka-tabs"),
			tabsList: u,
			contentIds: d,
			registerContent: (e) => {
				d.value = /* @__PURE__ */ new Set([...d.value, e]);
			},
			unregisterContent: (e) => {
				let t = new Set(d.value);
				t.delete(e), d.value = t;
			}
		}), (t, n) => (F(), s(B(X), {
			dir: B(c),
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
function Xw(e, t) {
	return `${e}-trigger-${t}`;
}
function Zw(e, t) {
	return `${e}-content-${t}`;
}
var Qw = /* @__PURE__ */ h({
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
		let t = e, { forwardRef: n } = Y(), r = qw(), i = o(() => Xw(r.baseId, t.value)), a = o(() => Zw(r.baseId, t.value)), l = o(() => t.value === r.modelValue.value), u = L(l.value);
		return N(() => {
			r.registerContent(t.value), requestAnimationFrame(() => {
				u.value = !1;
			});
		}), ee(() => {
			r.unregisterContent(t.value);
		}), (t, o) => (F(), s(B(Bb), {
			present: e.forceMount || l.value,
			"force-mount": ""
		}, {
			default: U(({ present: o }) => [p(B(X), {
				id: a.value,
				ref: B(n),
				"as-child": e.asChild,
				as: e.as,
				role: "tabpanel",
				"data-state": l.value ? "active" : "inactive",
				"data-orientation": B(r).orientation.value,
				"aria-labelledby": i.value,
				hidden: !o,
				tabindex: "0",
				style: M({ animationDuration: u.value ? "0s" : void 0 })
			}, {
				default: U(() => [!B(r).unmountOnHide.value || o ? R(t.$slots, "default", {}, void 0, void 0, 0) : c("v-if", !0)]),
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
}), $w = /* @__PURE__ */ h({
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
		let { loop: t } = me(e), { forwardRef: n, currentElement: r } = Y(), i = qw();
		return i.tabsList = r, (r, a) => (F(), s(B(q9), {
			"as-child": "",
			orientation: B(i).orientation.value,
			dir: B(i).dir.value,
			loop: B(t)
		}, {
			default: U(() => [p(B(X), {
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
}), eT = /* @__PURE__ */ h({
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
		let t = e, { forwardRef: n } = Y(), r = qw(), i = o(() => Xw(r.baseId, t.value)), a = o(() => r.contentIds.value.has(t.value) ? Zw(r.baseId, t.value) : void 0), c = o(() => t.value === r.modelValue.value);
		return (t, o) => (F(), s(B(J9), {
			"as-child": "",
			focusable: !e.disabled,
			active: c.value
		}, {
			default: U(() => [p(B(X), {
				id: i.value,
				ref: B(n),
				role: "tab",
				type: e.as === "button" ? "button" : void 0,
				as: e.as,
				"as-child": e.asChild,
				"aria-selected": c.value ? "true" : "false",
				"aria-controls": a.value,
				"data-state": c.value ? "active" : "inactive",
				disabled: e.disabled,
				"data-disabled": e.disabled ? "" : void 0,
				"data-orientation": B(r).orientation.value,
				onMousedown: o[0] ||= De((t) => {
					t.defaultPrevented || (!e.disabled && t.ctrlKey === !1 ? B(r).changeModelValue(e.value) : t.preventDefault());
				}, ["left"]),
				onKeydown: o[1] ||= Te((t) => {
					t.defaultPrevented || B(r).changeModelValue(e.value);
				}, ["enter", "space"]),
				onFocus: o[2] ||= () => {
					let t = B(r).activationMode !== "manual";
					!c.value && !e.disabled && t && B(r).changeModelValue(e.value);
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
}), [tT, nT] = /*#__PURE__*/ J("TagsInputRoot"), [rT, iT] = /*#__PURE__*/ J("TagsInputItem"), [aT, oT] = /*#__PURE__*/ J("ToggleGroupRoot"), [sT, cT] = /*#__PURE__*/ J("TooltipProvider"), [lT, uT] = /*#__PURE__*/ J("TooltipRoot");
function dT(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = dT(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function fT() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = dT(e)) && (r && (r += " "), r += t);
	return r;
}
var pT = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, mT = (e, t) => ({
	classGroupId: e,
	validator: t
}), hT = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), gT = "-", _T = [], vT = "arbitrary..", yT = (e) => {
	let t = ST(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return xT(e);
			let n = e.split(gT);
			return bT(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? pT(i, t) : t : i || _T;
			}
			return n[e] || _T;
		}
	};
}, bT = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = bT(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(gT) : e.slice(t).join(gT), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, xT = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? vT + r : void 0;
})(), ST = (e) => {
	let { theme: t, classGroups: n } = e;
	return CT(n, t);
}, CT = (e, t) => {
	let n = hT();
	for (let r in e) wT(e[r], n, r, t);
	return n;
}, wT = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) TT(e[a], t, n, r);
}, TT = (e, t, n, r) => {
	typeof e == "string" ? ET(e, t, n) : typeof e == "function" ? DT(e, t, n, r) : OT(e, t, n, r);
}, ET = (e, t, n) => {
	let r = e === "" ? t : kT(t, e);
	r.classGroupId = n;
}, DT = (e, t, n, r) => {
	AT(e) ? wT(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(mT(n, e)));
}, OT = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		wT(o, kT(t, a), n, r);
	}
}, kT = (e, t) => {
	let n = e, r = t.split(gT), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = hT(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, AT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, jT = (e) => {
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
}, MT = "!", NT = ":", PT = [], FT = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), IT = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === NT) {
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
		s.endsWith(MT) ? (c = s.slice(0, -1), l = !0) : s.startsWith(MT) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return FT(t, l, c, u);
	};
	if (t) {
		let e = t + NT, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : FT(PT, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, LT = (e) => {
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
}, RT = (e) => ({
	cache: jT(e.cacheSize),
	parseClassName: IT(e),
	sortModifiers: LT(e),
	postfixLookupClassGroupIds: zT(e),
	...yT(e)
}), zT = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, BT = /\s+/, VT = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(BT), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + MT : _, y = v + g;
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
}, HT = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = UT(n)) && (i && (i += " "), i += r);
	return i;
}, UT = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = UT(e[r])) && (n && (n += " "), n += t);
	return n;
}, WT = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = RT(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = VT(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(HT(...e));
}, GT = [], KT = (e) => {
	let t = (t) => t[e] || GT;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, qT = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, JT = /^\((?:(\w[\w-]*):)?(.+)\)$/i, YT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, XT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ZT = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, QT = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, $T = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, eE = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, tE = (e) => YT.test(e), nE = (e) => !!e && !Number.isNaN(Number(e)), rE = (e) => !!e && Number.isInteger(Number(e)), iE = (e) => e.endsWith("%") && nE(e.slice(0, -1)), aE = (e) => XT.test(e), oE = () => !0, sE = (e) => ZT.test(e) && !QT.test(e), cE = () => !1, lE = (e) => $T.test(e), uE = (e) => eE.test(e), dE = (e) => !Z(e) && !Q(e), fE = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), pE = (e) => OE(e, ME, cE), Z = (e) => qT.test(e), mE = (e) => OE(e, NE, sE), hE = (e) => OE(e, PE, nE), gE = (e) => OE(e, IE, oE), _E = (e) => OE(e, FE, cE), vE = (e) => OE(e, AE, cE), yE = (e) => OE(e, jE, uE), bE = (e) => OE(e, LE, lE), Q = (e) => JT.test(e), xE = (e) => kE(e, NE), SE = (e) => kE(e, FE), CE = (e) => kE(e, AE), wE = (e) => kE(e, ME), TE = (e) => kE(e, jE), EE = (e) => kE(e, LE, !0), DE = (e) => kE(e, IE, !0), OE = (e, t, n) => {
	let r = qT.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, kE = (e, t, n = !1) => {
	let r = JT.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, AE = (e) => e === "position" || e === "percentage", jE = (e) => e === "image" || e === "url", ME = (e) => e === "length" || e === "size" || e === "bg-size", NE = (e) => e === "length", PE = (e) => e === "number", FE = (e) => e === "family-name", IE = (e) => e === "number" || e === "weight", LE = (e) => e === "shadow", RE = /*#__PURE__*/ WT(() => {
	let e = KT("color"), t = KT("font"), n = KT("text"), r = KT("font-weight"), i = KT("tracking"), a = KT("leading"), o = KT("breakpoint"), s = KT("container"), c = KT("spacing"), l = KT("radius"), u = KT("shadow"), d = KT("inset-shadow"), f = KT("text-shadow"), p = KT("drop-shadow"), m = KT("blur"), h = KT("perspective"), g = KT("aspect"), _ = KT("ease"), v = KT("animate"), y = () => [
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
		tE,
		"full",
		"auto",
		...w()
	], E = () => [
		rE,
		"none",
		"subgrid",
		Q,
		Z
	], D = () => [
		"auto",
		{ span: [
			"full",
			rE,
			Q,
			Z
		] },
		rE,
		Q,
		Z
	], O = () => [
		rE,
		"auto",
		Q,
		Z
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		Q,
		Z
	], A = () => [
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
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], ee = () => [
		tE,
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
	], N = () => [
		s,
		tE,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], te = () => [
		tE,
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
	], P = () => [
		e,
		Q,
		Z
	], ne = () => [
		...b(),
		CE,
		vE,
		{ position: [Q, Z] }
	], re = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], F = () => [
		"auto",
		"cover",
		"contain",
		wE,
		pE,
		{ size: [Q, Z] }
	], ie = () => [
		iE,
		xE,
		mE
	], I = () => [
		"",
		"none",
		"full",
		l,
		Q,
		Z
	], ae = () => [
		"",
		nE,
		xE,
		mE
	], L = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], oe = () => [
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
	], R = () => [
		nE,
		iE,
		CE,
		vE
	], se = () => [
		"",
		"none",
		m,
		Q,
		Z
	], ce = () => [
		"none",
		nE,
		Q,
		Z
	], le = () => [
		"none",
		nE,
		Q,
		Z
	], ue = () => [
		nE,
		Q,
		Z
	], z = () => [
		tE,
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
			blur: [aE],
			breakpoint: [aE],
			color: [oE],
			container: [aE],
			"drop-shadow": [aE],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [dE],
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
			"inset-shadow": [aE],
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
			radius: [aE],
			shadow: [aE],
			spacing: ["px", nE],
			text: [aE],
			"text-shadow": [aE],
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
				tE,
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
			"container-named": [fE],
			columns: [{ columns: [
				nE,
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
				rE,
				"auto",
				Q,
				Z
			] }],
			basis: [{ basis: [
				tE,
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
				nE,
				tE,
				"auto",
				"initial",
				"none",
				Z
			] }],
			grow: [{ grow: [
				"",
				nE,
				Q,
				Z
			] }],
			shrink: [{ shrink: [
				"",
				nE,
				Q,
				Z
			] }],
			order: [{ order: [
				rE,
				"first",
				"last",
				"none",
				Q,
				Z
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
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
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: ee() }],
			"inline-size": [{ inline: ["auto", ...N()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...N()] }],
			"max-inline-size": [{ "max-inline": ["none", ...N()] }],
			"block-size": [{ block: ["auto", ...te()] }],
			"min-block-size": [{ "min-block": ["auto", ...te()] }],
			"max-block-size": [{ "max-block": ["none", ...te()] }],
			w: [{ w: [
				s,
				"screen",
				...ee()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ee()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ee()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ee()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ee()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...ee()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				xE,
				mE
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				DE,
				gE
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
				iE,
				Z
			] }],
			"font-family": [{ font: [
				SE,
				_E,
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
				nE,
				"none",
				Q,
				hE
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
			"placeholder-color": [{ placeholder: P() }],
			"text-color": [{ text: P() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...L(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				nE,
				"from-font",
				"auto",
				Q,
				mE
			] }],
			"text-decoration-color": [{ decoration: P() }],
			"underline-offset": [{ "underline-offset": [
				nE,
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
				rE,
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
			"bg-position": [{ bg: ne() }],
			"bg-repeat": [{ bg: re() }],
			"bg-size": [{ bg: F() }],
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
						rE,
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
						rE,
						Q,
						Z
					]
				},
				TE,
				yE
			] }],
			"bg-color": [{ bg: P() }],
			"gradient-from-pos": [{ from: ie() }],
			"gradient-via-pos": [{ via: ie() }],
			"gradient-to-pos": [{ to: ie() }],
			"gradient-from": [{ from: P() }],
			"gradient-via": [{ via: P() }],
			"gradient-to": [{ to: P() }],
			rounded: [{ rounded: I() }],
			"rounded-s": [{ "rounded-s": I() }],
			"rounded-e": [{ "rounded-e": I() }],
			"rounded-t": [{ "rounded-t": I() }],
			"rounded-r": [{ "rounded-r": I() }],
			"rounded-b": [{ "rounded-b": I() }],
			"rounded-l": [{ "rounded-l": I() }],
			"rounded-ss": [{ "rounded-ss": I() }],
			"rounded-se": [{ "rounded-se": I() }],
			"rounded-ee": [{ "rounded-ee": I() }],
			"rounded-es": [{ "rounded-es": I() }],
			"rounded-tl": [{ "rounded-tl": I() }],
			"rounded-tr": [{ "rounded-tr": I() }],
			"rounded-br": [{ "rounded-br": I() }],
			"rounded-bl": [{ "rounded-bl": I() }],
			"border-w": [{ border: ae() }],
			"border-w-x": [{ "border-x": ae() }],
			"border-w-y": [{ "border-y": ae() }],
			"border-w-s": [{ "border-s": ae() }],
			"border-w-e": [{ "border-e": ae() }],
			"border-w-bs": [{ "border-bs": ae() }],
			"border-w-be": [{ "border-be": ae() }],
			"border-w-t": [{ "border-t": ae() }],
			"border-w-r": [{ "border-r": ae() }],
			"border-w-b": [{ "border-b": ae() }],
			"border-w-l": [{ "border-l": ae() }],
			"divide-x": [{ "divide-x": ae() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": ae() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...L(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...L(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: P() }],
			"border-color-x": [{ "border-x": P() }],
			"border-color-y": [{ "border-y": P() }],
			"border-color-s": [{ "border-s": P() }],
			"border-color-e": [{ "border-e": P() }],
			"border-color-bs": [{ "border-bs": P() }],
			"border-color-be": [{ "border-be": P() }],
			"border-color-t": [{ "border-t": P() }],
			"border-color-r": [{ "border-r": P() }],
			"border-color-b": [{ "border-b": P() }],
			"border-color-l": [{ "border-l": P() }],
			"divide-color": [{ divide: P() }],
			"outline-style": [{ outline: [
				...L(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				nE,
				Q,
				Z
			] }],
			"outline-w": [{ outline: [
				"",
				nE,
				xE,
				mE
			] }],
			"outline-color": [{ outline: P() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				EE,
				bE
			] }],
			"shadow-color": [{ shadow: P() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				EE,
				bE
			] }],
			"inset-shadow-color": [{ "inset-shadow": P() }],
			"ring-w": [{ ring: ae() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: P() }],
			"ring-offset-w": [{ "ring-offset": [nE, mE] }],
			"ring-offset-color": [{ "ring-offset": P() }],
			"inset-ring-w": [{ "inset-ring": ae() }],
			"inset-ring-color": [{ "inset-ring": P() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				EE,
				bE
			] }],
			"text-shadow-color": [{ "text-shadow": P() }],
			opacity: [{ opacity: [
				nE,
				Q,
				Z
			] }],
			"mix-blend": [{ "mix-blend": [
				...oe(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": oe() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [nE] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": R() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": R() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": P() }],
			"mask-image-t-from-pos": [{ "mask-t-from": R() }],
			"mask-image-t-to-pos": [{ "mask-t-to": R() }],
			"mask-image-t-from-color": [{ "mask-t-from": P() }],
			"mask-image-t-to-color": [{ "mask-t-to": P() }],
			"mask-image-r-from-pos": [{ "mask-r-from": R() }],
			"mask-image-r-to-pos": [{ "mask-r-to": R() }],
			"mask-image-r-from-color": [{ "mask-r-from": P() }],
			"mask-image-r-to-color": [{ "mask-r-to": P() }],
			"mask-image-b-from-pos": [{ "mask-b-from": R() }],
			"mask-image-b-to-pos": [{ "mask-b-to": R() }],
			"mask-image-b-from-color": [{ "mask-b-from": P() }],
			"mask-image-b-to-color": [{ "mask-b-to": P() }],
			"mask-image-l-from-pos": [{ "mask-l-from": R() }],
			"mask-image-l-to-pos": [{ "mask-l-to": R() }],
			"mask-image-l-from-color": [{ "mask-l-from": P() }],
			"mask-image-l-to-color": [{ "mask-l-to": P() }],
			"mask-image-x-from-pos": [{ "mask-x-from": R() }],
			"mask-image-x-to-pos": [{ "mask-x-to": R() }],
			"mask-image-x-from-color": [{ "mask-x-from": P() }],
			"mask-image-x-to-color": [{ "mask-x-to": P() }],
			"mask-image-y-from-pos": [{ "mask-y-from": R() }],
			"mask-image-y-to-pos": [{ "mask-y-to": R() }],
			"mask-image-y-from-color": [{ "mask-y-from": P() }],
			"mask-image-y-to-color": [{ "mask-y-to": P() }],
			"mask-image-radial": [{ "mask-radial": [Q, Z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": R() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": R() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": P() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [nE] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": R() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": R() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": P() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": P() }],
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
			"mask-position": [{ mask: ne() }],
			"mask-repeat": [{ mask: re() }],
			"mask-size": [{ mask: F() }],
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
			blur: [{ blur: se() }],
			brightness: [{ brightness: [
				nE,
				Q,
				Z
			] }],
			contrast: [{ contrast: [
				nE,
				Q,
				Z
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				EE,
				bE
			] }],
			"drop-shadow-color": [{ "drop-shadow": P() }],
			grayscale: [{ grayscale: [
				"",
				nE,
				Q,
				Z
			] }],
			"hue-rotate": [{ "hue-rotate": [
				nE,
				Q,
				Z
			] }],
			invert: [{ invert: [
				"",
				nE,
				Q,
				Z
			] }],
			saturate: [{ saturate: [
				nE,
				Q,
				Z
			] }],
			sepia: [{ sepia: [
				"",
				nE,
				Q,
				Z
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Q,
				Z
			] }],
			"backdrop-blur": [{ "backdrop-blur": se() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				nE,
				Q,
				Z
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				nE,
				Q,
				Z
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				nE,
				Q,
				Z
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				nE,
				Q,
				Z
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				nE,
				Q,
				Z
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				nE,
				Q,
				Z
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				nE,
				Q,
				Z
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				nE,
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
				nE,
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
				nE,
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
			translate: [{ translate: z() }],
			"translate-x": [{ "translate-x": z() }],
			"translate-y": [{ "translate-y": z() }],
			"translate-z": [{ "translate-z": z() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				rE,
				Q,
				Z
			] }],
			accent: [{ accent: P() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: P() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": P() }],
			"scrollbar-track-color": [{ "scrollbar-track": P() }],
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
			fill: [{ fill: ["none", ...P()] }],
			"stroke-w": [{ stroke: [
				nE,
				xE,
				mE,
				hE
			] }],
			stroke: [{ stroke: ["none", ...P()] }],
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
	return RE(fT(e));
}
var zE = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, BE = (e) => e === "", VE = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), HE = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), UE = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), WE = (e) => {
	let t = UE(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, GE = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, KE = ({ name: e, iconNode: t, absoluteStrokeWidth: n, "absolute-stroke-width": r, strokeWidth: i, "stroke-width": a, size: o = GE.width, color: s = GE.stroke, ...c }, { slots: l }) => b("svg", {
	...GE,
	...c,
	width: o,
	height: o,
	stroke: s,
	"stroke-width": BE(n) || BE(r) || n === !0 || r === !0 ? Number(i || a || GE["stroke-width"]) * 24 / Number(o) : i || a || GE["stroke-width"],
	class: VE("lucide", c.class, ...e ? [`lucide-${HE(WE(e))}-icon`, `lucide-${HE(e)}`] : ["lucide-icon"]),
	...!l.default && !zE(c) && { "aria-hidden": "true" }
}, [...t.map((e) => b(...e)), ...l.default ? [l.default()] : []]), qE = (e, t) => (n, { slots: r, attrs: i }) => b(KE, {
	...i,
	...n,
	iconNode: t,
	name: e
}, r), JE = qE("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), YE = qE("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), XE = qE("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), ZE = qE("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), QE = qE("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), $E = qE("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), eD = qE("chevrons-left", [["path", {
	d: "m11 17-5-5 5-5",
	key: "13zhaf"
}], ["path", {
	d: "m18 17-5-5 5-5",
	key: "h8a8et"
}]]), tD = qE("chevrons-up-down", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]), nD = qE("chevrons-right", [["path", {
	d: "m6 17 5-5-5-5",
	key: "xnjwq"
}], ["path", {
	d: "m13 17 5-5-5-5",
	key: "17xmmf"
}]]), rD = qE("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]), iD = qE("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), aD = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, oD = fT, sD = (e, t) => (n) => {
	if (t?.variants == null) return oD(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = aD(t) || aD(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return oD(e, a, t?.compoundVariants?.reduce((e, t) => {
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
}, cD = /* @__PURE__ */ h({
	__name: "AlertDialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = _b(e, t);
		return (e, t) => (F(), s(B(rx), O({ "data-slot": "alert-dialog" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), lD = /* @__PURE__ */ h({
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
		return (n, r) => (F(), s(B(X), {
			"data-slot": "button",
			as: e.as,
			"as-child": e.asChild,
			class: A(B($)(B(uD)({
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
}), uD = sD("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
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
}), dD = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(Y8), O(B(n), { class: B($)(B(uD)(), t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), fD = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B($8), O(B(n), { class: B($)(B(uD)({ variant: "outline" }), "mt-2 sm:mt-0", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), pD = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (e, t) => (F(), s(B(nx), null, {
			default: U(() => [p(B(tx), {
				"data-slot": "alert-dialog-overlay",
				class: "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80"
			}), p(B(Q8), O({ "data-slot": "alert-dialog-content" }, B(i), { class: B($)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), mD = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(ex), O({ "data-slot": "alert-dialog-description" }, B(n), { class: B($)("text-muted-foreground text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), hD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "alert-dialog-footer",
			class: A(B($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), gD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "alert-dialog-header",
			class: A(B($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), _D = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(ix), O({ "data-slot": "alert-dialog-title" }, B(n), { class: B($)("text-lg font-semibold", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), vD = /* @__PURE__ */ h({
	__name: "AlertDialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(B(ax), O({ "data-slot": "alert-dialog-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), yD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(v9), {
			"data-slot": "avatar",
			class: A(B($)("relative flex size-8 shrink-0 overflow-hidden rounded-full", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), bD = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(y9), O({ "data-slot": "avatar-fallback" }, B(n), { class: B($)("bg-muted flex size-full items-center justify-center rounded-full", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), xD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(S9), O({ "data-slot": "avatar-image" }, t, { class: "aspect-square size-full" }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), SD = { class: "flex items-center gap-2 justify-between" }, CD = { class: "flex flex-col gap-y-4 mt-4 sm:flex-row sm:gap-x-4 sm:gap-y-0" }, wD = /* @__PURE__ */ h({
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
		let r = e, i = t, a = _b(G(r, "class"), i);
		function o(e, t) {
			return t === -1 ? e.subtract({ years: 1 }) : e.add({ years: 1 });
		}
		return (e, t) => (F(), s(B(N9), O({
			"data-slot": "calendar",
			class: B($)("px-2 py-3", r.class)
		}, B(a)), {
			default: U(({ grid: e, weekDays: t }) => [p(B(MD), null, {
				default: U(() => [u("div", SD, [
					p(B(FD), { "prev-page": (e) => o(e, -1) }, {
						default: U(() => [p(B(eD))]),
						_: 1
					}, 8, ["prev-page"]),
					p(B(FD)),
					p(B(ND)),
					p(B(PD)),
					p(B(PD), { "next-page": (e) => o(e, 1) }, {
						default: U(() => [p(B(nD))]),
						_: 1
					}, 8, ["next-page"])
				])]),
				_: 1
			}), u("div", CD, [(F(!0), l(n, null, oe(e, (e) => (F(), s(B(DD), { key: e.value.toString() }, {
				default: U(() => [p(B(kD), null, {
					default: U(() => [p(B(AD), null, {
						default: U(() => [(F(!0), l(n, null, oe(t, (e) => (F(), s(B(jD), { key: e }, {
							default: U(() => [f(z(e), 1)]),
							_: 2
						}, 1024))), 128))]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024), p(B(OD), null, {
					default: U(() => [(F(!0), l(n, null, oe(e.rows, (t, r) => (F(), s(B(AD), {
						key: `weekDate-${r}`,
						class: "mt-2 w-full"
					}, {
						default: U(() => [(F(!0), l(n, null, oe(t, (t) => (F(), s(B(TD), {
							key: t.toString(),
							date: t
						}, {
							default: U(() => [p(B(ED), {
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
}), TD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(P9), O({
			"data-slot": "calendar-cell",
			class: B($)("relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([data-selected])]:rounded-md [&:has([data-selected])]:bg-accent", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ED = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(F9), O({
			"data-slot": "calendar-cell-trigger",
			class: B($)(B(uD)({ variant: "ghost" }), "size-8 p-0 font-normal aria-selected:opacity-100 cursor-default", "[&[data-today]:not([data-selected])]:bg-accent [&[data-today]:not([data-selected])]:text-accent-foreground", "data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:opacity-100 data-[selected]:hover:bg-primary data-[selected]:hover:text-primary-foreground data-[selected]:focus:bg-primary data-[selected]:focus:text-primary-foreground", "data-[disabled]:text-muted-foreground data-[disabled]:opacity-50", "data-[unavailable]:text-destructive-foreground data-[unavailable]:line-through", "data-[outside-view]:text-muted-foreground", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), DD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(I9), O({
			"data-slot": "calendar-grid",
			class: B($)("w-full border-collapse space-x-1", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), OD = /* @__PURE__ */ h({
	__name: "CalendarGridBody",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(B(L9), O({ "data-slot": "calendar-grid-body" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), kD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(R9), O({ "data-slot": "calendar-grid-head" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), AD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(z9), O({
			"data-slot": "calendar-grid-row",
			class: B($)("h-8", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), jD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(B9), O({
			"data-slot": "calendar-head-cell",
			class: B($)("text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), MD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(V9), O({
			"data-slot": "calendar-header",
			class: B($)("flex justify-center pt-1 relative items-center w-full", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ND = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(H9), O({
			"data-slot": "calendar-heading",
			class: B($)("text-sm font-medium", t.class)
		}, B(n)), {
			default: U(({ headingValue: t }) => [R(e.$slots, "default", { headingValue: t }, () => [f(z(t), 1)])]),
			_: 3
		}, 16, ["class"]));
	}
}), PD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(U9), O({
			"data-slot": "calendar-next-button",
			class: B($)(B(uD)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(B(QE), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), FD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(W9), O({
			"data-slot": "calendar-prev-button",
			class: B($)(B(uD)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(B(ZE), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), ID = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(ce(t.tag || "div"), {
			"data-slot": "card",
			class: A(B($)("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), LD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "card-content",
			class: A(B($)("px-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), RD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("p", {
			"data-slot": "card-description",
			class: A(B($)("text-muted-foreground text-sm", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), zD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "card-footer",
			class: A(B($)("flex items-center px-6 [.border-t]:pt-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), BD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "card-header",
			class: A(B($)("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), VD = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("h3", {
			"data-slot": "card-title",
			class: A(B($)("leading-none font-semibold", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), HD = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (e, t) => (F(), s(B(iS), O({ "data-slot": "checkbox" }, B(i), { class: B($)("peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: U(() => [p(B(aS), {
				"data-slot": "checkbox-indicator",
				class: "flex items-center justify-center text-current transition-none"
			}, {
				default: U(() => [R(e.$slots, "default", {}, () => [p(B(YE), { class: "size-3.5" })])]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), UD = /* @__PURE__ */ h({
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
		let n = _b(e, t);
		return (e, t) => (F(), s(B($7), O({ "data-slot": "combobox" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), WD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(e9), O({ "data-slot": "combobox-anchor" }, B(n), { class: B($)("w-[200px]", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), GD = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(a9), O({ "data-slot": "combobox-empty" }, B(n), { class: B($)("py-6 text-center text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), KD = /* @__PURE__ */ h({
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
		return (r, i) => (F(), s(B(c9), O({ "data-slot": "combobox-group" }, B(n), { class: B($)("overflow-hidden p-1 text-foreground", t.class) }), {
			default: U(() => [e.heading ? (F(), s(B(f9), {
				key: 0,
				class: "px-2 py-1.5 text-xs font-medium text-muted-foreground"
			}, {
				default: U(() => [f(z(e.heading), 1)]),
				_: 1
			})) : c("", !0), R(r.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), qD = {
	"data-slot": "command-input-wrapper",
	class: "flex h-9 items-center gap-2 border-b px-3"
}, JD = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (e, t) => (F(), l("div", qD, [p(B(rD), { class: "size-4 shrink-0 opacity-50" }), p(B(l9), O({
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
}), YD = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (e, t) => (F(), s(B(u9), O({ "data-slot": "combobox-item" }, B(i), { class: B($)("data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", n.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), XD = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(d9), O({ "data-slot": "combobox-item-indicator" }, B(n), { class: B($)("ml-auto", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ZD = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (t, r) => e.portable ? (F(), s(B(p9), { key: 0 }, {
			default: U(() => [p(B(i9), O({ "data-slot": "combobox-list" }, B(i), { class: B($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		})) : (F(), s(B(i9), O({
			key: 1,
			"data-slot": "combobox-list"
		}, B(i), { class: B($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), QD = /* @__PURE__ */ h({
	__name: "Dialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = _b(e, t);
		return (e, t) => (F(), s(B($b), O({ "data-slot": "dialog" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), $D = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(W8), O({ "data-slot": "dialog-overlay" }, B(n), { class: B($)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), eO = /* @__PURE__ */ h({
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
		let n = S("portal:to", void 0), r = e, i = t, a = _b(G(r, "class"), i);
		return (e, t) => (F(), s(B(K8), { to: B(n) }, {
			default: U(() => [p($D), p(B(V8), O({ "data-slot": "dialog-content" }, B(a), { class: B($)("bg-background fixed top-[50%] left-[50%] z-50 grid w-full translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", "max-w-[calc(100%-2rem)]", r.class) }), {
				default: U(() => [R(e.$slots, "default"), r.hideClose ? c("", !0) : (F(), s(B(e8), {
					key: 0,
					class: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
				}, {
					default: U(() => [p(B(iD)), t[0] ||= u("span", { class: "sr-only" }, "Close", -1)]),
					_: 1
				}))]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), tO = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(H8), O({ "data-slot": "dialog-description" }, B(n), { class: B($)("text-muted-foreground text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), nO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "dialog-footer",
			class: A(B($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), rO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "dialog-header",
			class: A(B($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), iO = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(q8), O({ "data-slot": "dialog-title" }, B(n), { class: B($)("text-lg leading-none font-semibold", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), aO = /* @__PURE__ */ h({
	__name: "DialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(B(J8), O({ "data-slot": "dialog-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [oO, sO] = J("Command"), [cO, lO] = J("CommandGroup"), uO = /* @__PURE__ */ h({
	__name: "DropdownMenu",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		dir: {},
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = _b(e, t);
		return (e, t) => (F(), s(B(XS), O({ "data-slot": "dropdown-menu" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), dO = /* @__PURE__ */ h({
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
		let n = e, r = t, i = S("portal:to", void 0), a = _b(G(n, "class"), r);
		return (e, t) => (F(), s(B($S), { to: B(i) }, {
			default: U(() => [p(B(ZS), O({ "data-slot": "dropdown-menu-content" }, B(a), { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--reka-dropdown-menu-content-available-height) min-w-[8rem] origin-(--reka-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), fO = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "inset", "variant", "class"));
		return (r, i) => (F(), s(B(QS), O({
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
}), pO = /* @__PURE__ */ h({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = gb(e);
		return (e, n) => (F(), s(B(eC), O({ "data-slot": "dropdown-menu-trigger" }, B(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), mO = Symbol.for("zenith:form-item");
function hO() {
	let e = S(mt), t = S(mO);
	if (!e) throw Error("useFormField should be used within <FormField>");
	let { name: n } = e, r = t, i = {
		valid: St(n),
		isDirty: bt(n),
		isTouched: xt(n),
		error: vt(n)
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
var gO = /* @__PURE__ */ h({
	__name: "FormControl",
	setup(e) {
		let { error: t, formItemId: n, formDescriptionId: r, formMessageId: i } = hO();
		return (e, a) => (F(), s(B(Vb), {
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
}), _O = ["id"], vO = /* @__PURE__ */ h({
	__name: "FormDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { formDescriptionId: n } = hO();
		return (e, r) => (F(), l("p", {
			id: B(n),
			"data-slot": "form-description",
			class: A(B($)("text-muted-foreground text-sm", t.class))
		}, [R(e.$slots, "default")], 10, _O));
	}
}), yO = /* @__PURE__ */ h({
	__name: "FormItem",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, n = Ab();
		return ie(mO, n), (e, n) => (F(), l("div", {
			"data-slot": "form-item",
			class: A(B($)("grid gap-2", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), bO = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B($9), O({ "data-slot": "label" }, B(n), { class: B($)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), xO = /* @__PURE__ */ h({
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
		let t = e, { error: n, formItemId: r } = hO();
		return (e, i) => (F(), s(B(bO), {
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
}), SO = /* @__PURE__ */ h({
	__name: "FormMessage",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { name: n, formMessageId: r } = hO();
		return (e, i) => (F(), s(B(ft), {
			id: B(r),
			"data-slot": "form-message",
			as: "p",
			name: he(B(n)),
			class: A(B($)("text-destructive text-sm", t.class))
		}, null, 8, [
			"id",
			"name",
			"class"
		]));
	}
}), CO = pt, wO = /* @__PURE__ */ h({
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
		let n = e, r = wa(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => we((F(), l("input", {
			"onUpdate:modelValue": t[0] ||= (e) => C(r) ? r.value = e : null,
			"data-slot": "input",
			class: A(B($)("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", n.class))
		}, null, 2)), [[ve, B(r)]]);
	}
}), TO = /* @__PURE__ */ h({
	__name: "Popover",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = _b(e, t);
		return (e, t) => (F(), s(B(zS), O({ "data-slot": "popover" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), EO = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (e, t) => (F(), s(B(WS), null, {
			default: U(() => [p(B(US), O({ "data-slot": "popover-content" }, {
				...B(i),
				...e.$attrs
			}, { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md origin-(--reka-popover-content-transform-origin) outline-hidden", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), DO = /* @__PURE__ */ h({
	__name: "PopoverTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(B(GS), O({ "data-slot": "popover-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), OO = /* @__PURE__ */ h({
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
		let n = _b(e, t);
		return (e, t) => (F(), s(B(nw), O({ "data-slot": "select" }, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), kO = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (t, r) => (F(), s(B(Tw), null, {
			default: U(() => [p(B(mw), O({ "data-slot": "select-content" }, {
				...B(i),
				...t.$attrs
			}, { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--reka-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border shadow-md", e.position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", n.class) }), {
				default: U(() => [
					R(t.$slots, "top"),
					p(B(FO)),
					p(B(jw), { class: A(B($)("p-1", e.position === "popper" && "h-[var(--reka-select-trigger-height)] w-full min-w-[var(--reka-select-trigger-width)] scroll-my-1")) }, {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 8, ["class"]),
					p(B(PO)),
					R(t.$slots, "bottom")
				]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), AO = /* @__PURE__ */ h({
	__name: "SelectGroup",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(B(_w), O({ "data-slot": "select-group" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), jO = { class: "absolute right-2 flex size-3.5 items-center justify-center" }, MO = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(xw), O({ "data-slot": "select-item" }, B(n), { class: B($)("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", t.class) }), {
			default: U(() => [u("span", jO, [p(B(Sw), null, {
				default: U(() => [p(B(YE), { class: "size-4" })]),
				_: 1
			})]), p(B(Cw), null, {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), NO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), s(B(ww), {
			"data-slot": "select-label",
			class: A(B($)("px-2 py-1.5 text-sm font-medium", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), PO = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(Dw), O({ "data-slot": "select-scroll-down-button" }, B(n), { class: B($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(B(XE), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), FO = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(Ow), O({ "data-slot": "select-scroll-up-button" }, B(n), { class: B($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(B($E), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), IO = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class", "size"));
		return (r, i) => (F(), s(B(kw), O({
			"data-slot": "select-trigger",
			"data-size": e.size
		}, B(n), { class: B($)("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(r.$slots, "default"), p(B(vw), { "as-child": "" }, {
				default: U(() => [p(B(XE), { class: "size-4 opacity-50" })]),
				_: 1
			})]),
			_: 3
		}, 16, ["data-size", "class"]));
	}
}), LO = /* @__PURE__ */ h({
	__name: "SelectValue",
	props: {
		placeholder: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(B(Aw), O({ "data-slot": "select-value" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), RO = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(Nw), O({ "data-slot": "separator-root" }, B(n), { class: B($)("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", t.class) }), null, 16, ["class"]));
	}
}), [zO, BO] = J("Sidebar"), VO = 1, HO = new class {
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
		let { message: t, ...n } = e, r = typeof e.id == "number" || e.id && e.id?.length > 0 ? e.id : VO++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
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
			if (a = ["resolve", e], w(e)) i = !1, this.create({
				id: n,
				type: "default",
				message: e
			});
			else if (WO(e) && !e.ok) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(`HTTP error! status: ${e.status}`) : t.error, a = typeof t.description == "function" ? await t.description(`HTTP error! status: ${e.status}`) : t.description, o = typeof r == "object" && !w(r) ? r : {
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
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !w(r) ? r : {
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
				let r = typeof t.success == "function" ? await t.success(e) : t.success, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !w(r) ? r : {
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
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !w(r) ? r : {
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
		let n = t?.id || VO++, r = this.toasts.find((e) => e.id === n), i = t?.dismissible === void 0 || t.dismissible;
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
function UO(e, t) {
	let n = t?.id || VO++;
	return HO.create({
		message: e,
		id: n,
		type: "default",
		...t
	}), n;
}
var WO = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number";
Object.assign(UO, {
	success: HO.success,
	info: HO.info,
	warning: HO.warning,
	error: HO.error,
	custom: HO.custom,
	message: HO.message,
	promise: HO.promise,
	dismiss: HO.dismiss,
	loading: HO.loading
}, {
	getHistory: () => HO.toasts,
	getToasts: () => HO.getActiveToasts()
});
var GO = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (e, t) => (F(), s(B(Gw), O({ "data-slot": "switch" }, B(i), { class: B($)("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: U(() => [p(B(Kw), {
				"data-slot": "switch-thumb",
				class: A(B($)("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"))
			}, {
				default: U(() => [R(e.$slots, "thumb")]),
				_: 3
			}, 8, ["class"])]),
			_: 3
		}, 16, ["class"]));
	}
}), KO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("div", {
			"data-slot": "table-container",
			class: A(B($)("relative w-full overflow-auto", t.wrapperClass))
		}, [u("table", {
			"data-slot": "table",
			class: A(B($)("w-full caption-bottom text-sm", t.class))
		}, [R(e.$slots, "default")], 2)], 2));
	}
}), qO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("tbody", {
			"data-slot": "table-body",
			class: A(B($)("[&_tr:last-child]:border-0", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), JO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("td", {
			"data-slot": "table-cell",
			class: A(B($)("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), YO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("tr", {
			"data-slot": "table-row",
			class: A(B($)("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), XO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("th", {
			"data-slot": "table-head",
			class: A(B($)("text-muted-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap ", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), ZO = /* @__PURE__ */ h({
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
		return (e, n) => (F(), l("thead", {
			"data-slot": "table-header",
			class: A(B($)("[&_tr]:border-b", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), QO = /* @__PURE__ */ h({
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
		let n = e, r = t, i = _b(G(n, "class"), r);
		return (e, t) => (F(), s(B(Yw), O({ "data-slot": "tabs" }, B(i), { class: B($)("flex flex-col gap-2", n.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), $O = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B(Qw), O({
			"data-slot": "tabs-content",
			class: B($)("flex-1 outline-none", t.class)
		}, B(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ek = /* @__PURE__ */ h({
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
		return (e, r) => (F(), s(B($w), O({ "data-slot": "tabs-list" }, B(n), { class: B($)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), tk = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(eT), O({ "data-slot": "tabs-trigger" }, B(n), { class: B($)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), nk = /* @__PURE__ */ h({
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
		let n = e, r = wa(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => we((F(), l("textarea", {
			"onUpdate:modelValue": t[0] ||= (e) => C(r) ? r.value = e : null,
			"data-slot": "textarea",
			class: A(B($)("border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", n.class))
		}, null, 2)), [[ve, B(r)]]);
	}
}), rk = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "ClientOnly",
	setup(e) {
		let t = L(!1);
		return N(() => {
			t.value = !0;
		}), (e, n) => t.value ? R(e.$slots, "default", {}, void 0, void 0, 0) : R(e.$slots, "fallback", {}, void 0, void 0, 1);
	}
}), ik = /^[a-z0-9]+(-[a-z0-9]+)*$/, ak = (e, t, n, r = "") => {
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
		return t && !ok(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !ok(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !ok(e, n) ? null : e;
	}
	return null;
}, ok = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function sk(e, t) {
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
var ck = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), lk = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), uk = Object.freeze({
	...ck,
	...lk
}), dk = Object.freeze({
	...uk,
	body: "",
	hidden: !1
});
function fk(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function pk(e, t) {
	let n = fk(e, t);
	for (let r in dk) r in lk ? r in e && !(r in n) && (n[r] = lk[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function mk(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = pk(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), pk(e, a);
}
function hk(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = sk(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, mk(e, i, a)), n.push(i));
	}
	return n;
}
var gk = {
	provider: "",
	aliases: {},
	not_found: {},
	...ck
};
function _k(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function vk(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !_k(e, gk)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !_k(t, dk)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !_k(t, dk)) return null;
	}
	return t;
}
var yk = Object.create(null);
function bk(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function xk(e, t) {
	let n = yk[e] || (yk[e] = Object.create(null));
	return n[t] || (n[t] = bk(e, t));
}
function Sk(e, t) {
	return vk(t) ? hk(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function Ck(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var wk = !1;
function Tk(e) {
	return typeof e == "boolean" && (wk = e), wk;
}
function Ek(e) {
	let t = typeof e == "string" ? ak(e, !0, wk) : e;
	if (t) {
		let e = xk(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function Dk(e, t) {
	let n = ak(e, !0, wk);
	if (!n) return !1;
	let r = xk(n.provider, n.prefix);
	return t ? Ck(r, n.name, t) : (r.missing.add(n.name), !0);
}
function Ok(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), wk && !t && !e.prefix) {
		let t = !1;
		return vk(e) && (e.prefix = "", hk(e, (e, n) => {
			Dk(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return ok({
		prefix: n,
		name: "a"
	}) ? !!Sk(xk(t, n), e) : !1;
}
function kk(e) {
	return !!Ek(e);
}
var Ak = Object.freeze({
	width: null,
	height: null
}), jk = Object.freeze({
	...Ak,
	...lk
}), Mk = /(-?[0-9.]*[0-9]+[0-9.]*)/g, Nk = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function Pk(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(Mk);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = Nk.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function Fk(e, t = "defs") {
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
function Ik(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function Lk(e, t, n) {
	let r = Fk(e);
	return Ik(r.defs, t + r.content + n);
}
var Rk = (e) => e === "unset" || e === "undefined" || e === "none";
function zk(e, t) {
	let n = {
		...uk,
		...e
	}, r = {
		...jk,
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
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = Lk(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = Pk(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? Pk(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		Rk(t) || (f[e] = t.toString());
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
var Bk = /\sid="(\S+)"/g, Vk = /* @__PURE__ */ new Map();
function Hk(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = Vk.get(e) || 0;
	return Vk.set(e, t + 1), t ? `${e}${t}` : e;
}
function Uk(e) {
	let t = [], n;
	for (; n = Bk.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = Hk(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var Wk = Object.create(null);
function Gk(e, t) {
	Wk[e] = t;
}
function Kk(e) {
	return Wk[e] || Wk[""];
}
function qk(e) {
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
var Jk = Object.create(null);
Jk[""] = qk({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function Yk(e, t) {
	let n = qk(t);
	return n !== null && (Jk[e] = n, !0);
}
function Xk(e) {
	return Jk[e];
}
var Zk = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function Qk(e, t) {
	let n = Xk(e);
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
function $k(e) {
	return e === 404;
}
var eA = (e, t, n) => {
	let r = [], i = Qk(e, t), a = "icons", o = {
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
function tA(e) {
	if (typeof e == "string") {
		let t = Xk(e);
		if (t) return t.path;
	}
	return "/";
}
var nA = {
	prepare: eA,
	send: (e, t, n) => {
		if (!Zk) {
			n("abort", 424);
			return;
		}
		let r = tA(t.provider);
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
		Zk(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n($k(t) ? "abort" : "next", t);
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
function rA(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function iA(e) {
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
			}), a.pending.length !== o && (n || rA([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var aA = 0;
function oA(e, t, n) {
	let r = aA++, i = rA.bind(null, n, r);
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
function sA(e) {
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
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = xk(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function cA(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? ak(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var lA = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function uA(e, t, n, r) {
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
function dA(e) {
	let t = {
		...lA,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = uA(t, e, i, (e, t) => {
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
function fA() {}
var pA = Object.create(null);
function mA(e) {
	if (!pA[e]) {
		let t = Xk(e);
		if (!t) return;
		pA[e] = {
			config: t,
			redundancy: dA(t)
		};
	}
	return pA[e];
}
function hA(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = Kk(e);
		if (!t) return n(void 0, 424), fA;
		i = t.send;
		let a = mA(e);
		a && (r = a.redundancy);
	} else {
		let t = qk(e);
		if (t) {
			r = dA(t);
			let n = Kk(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), fA) : r.query(t, i, n)().abort;
}
function gA() {}
function _A(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, iA(e);
	}));
}
function vA(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(ik) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function yA(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!Sk(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), _A(e);
}
function bA(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function xA(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			bA(e.loadIcons(r, n, t), (t) => {
				yA(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				bA(i(r, n, t), (t) => {
					yA(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = vA(r);
		if (o.length && yA(e, o, null), !a.length) return;
		let s = n.match(ik) ? Kk(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			hA(t, n, (t) => {
				yA(e, n.icons, t);
			});
		}) : yA(e, a, null);
	}));
}
var SA = (e, t) => {
	let n = sA(cA(e, !0, Tk()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, gA);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(xk(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = xk(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && xA(e, t);
	}), t ? oA(t, n, i) : gA;
};
function CA(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in Ak ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var wA = /[\s,]+/;
function TA(e, t) {
	t.split(wA).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function EA(e, t = 0) {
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
function DA(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function OA(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function kA(e) {
	return "data:image/svg+xml," + OA(e);
}
function AA(e) {
	return "url(\"" + kA(e) + "\")";
}
var jA = {
	...jk,
	inline: !1
}, MA = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, NA = { display: "inline-block" }, PA = { backgroundColor: "currentColor" }, FA = { backgroundColor: "transparent" }, IA = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, LA = {
	webkitMask: PA,
	mask: PA,
	background: FA
};
for (let e in LA) {
	let t = LA[e];
	for (let n in IA) t[e + n] = IA[n];
}
var RA = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	RA[e + "-flip"] = t, RA[e.slice(0, 1) + "-flip"] = t, RA[e + "Flip"] = t;
});
function zA(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var BA = (e, t) => {
	let n = CA(jA, t), r = { ...MA }, i = t.mode || "svg", a = {}, o = t.style, s = typeof o == "object" && !(o instanceof Array) ? o : {};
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
				typeof i == "string" ? n[e] = EA(i) : typeof i == "number" && (n[e] = i);
				break;
			case "ariaHidden":
			case "aria-hidden":
				i !== !0 && i !== "true" && delete r["aria-hidden"];
				break;
			default: {
				let t = RA[e];
				t ? (i === !0 || i === "true" || i === 1) && (n[t] = !0) : jA[e] === void 0 && (r[e] = i);
			}
		}
	}
	typeof t.flip == "string" && TA(n, t.flip);
	let c = zk(e, n), l = c.attributes;
	if (n.inline && (a.verticalAlign = "-0.125em"), i === "svg") return r.style = {
		...a,
		...s
	}, Object.assign(r, l), r.innerHTML = Uk(c.body), b("svg", r);
	let { body: u, width: d, height: f } = e, p = i === "mask" || i !== "bg" && u.indexOf("currentColor") !== -1, m = DA(u, {
		...l,
		width: d + "",
		height: f + ""
	});
	return r.style = {
		...a,
		"--svg": AA(m),
		width: zA(l.width),
		height: zA(l.height),
		...NA,
		...p ? PA : FA,
		...s
	}, b("span", r);
};
if (Tk(!0), Gk("", nA), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !Ok(e)) && console.error(n);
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
				Yk(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var VA = {
	...uk,
	body: ""
}, HA = h((e, { emit: t }) => {
	let n = L(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = L(!!e.ssr), a = L(""), o = ue(null);
	function s() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return a.value = "", { data: i };
		let o;
		if (typeof i != "string" || (o = ak(i, !1, !0)) === null) return null;
		let s = Ek(o);
		if (!s) {
			let e = n.value;
			return e && e.name === i || (s === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: SA([o], c)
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
	return i.value ? c() : N(() => {
		i.value = !0, c();
	}), H(() => e.icon, c), ne(r), () => {
		let t = o.value;
		if (!t) return BA(VA, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), BA({
			...uk,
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
}), UA = /* @__PURE__ */ h({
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
		let t, n, r = e, i = o(() => {
			let e = r.icon || r.name;
			return e ? typeof e == "string" && e.includes(":") ? e : typeof e == "string" && !e.includes(":") ? `lucide:${Ed(e)}` : e : "lucide:circle";
		});
		async function a() {
			if (!kk(i.value)) return new Promise((e) => {
				SA([i.value], () => e());
			});
		}
		return [t, n] = Ce(() => a()), await t, n(), H(i, a), (t, n) => (F(), s(B(HA), {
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
}), WA = UA, GA = {
	key: 1,
	class: "text-sm"
}, KA = /* @__PURE__ */ h({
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
		let n = se("RouterLink"), r = e, i = V(e, "loading"), a = t;
		async function c() {
			i.value = !0;
			let [e] = await $try(() => r.handler());
			e && console.error(e), i.value = !1;
		}
		function u(e) {
			if (!r.href) {
				if (r.handler) return c();
				a("click", e);
			}
		}
		let d = o(() => r.to ? n : r.href ? "a" : "button");
		return (t, n) => (F(), s(lD, O(t.$attrs, {
			disabled: e.disabled || i.value,
			as: d.value,
			href: e.to ? e.to : e.href,
			to: e.to,
			type: e.type,
			onClick: u
		}), {
			default: U(() => [i.value ? (F(), s(WA, {
				key: 0,
				name: "Loader2",
				class: "animate-spin"
			})) : e.label ? (F(), l("span", GA, z(e.label), 1)) : R(t.$slots, "default", {}, void 0, void 0, 2)]),
			_: 3
		}, 16, [
			"disabled",
			"as",
			"href",
			"to",
			"type"
		]));
	}
}), qA = ["data-size"], JA = { class: "flex relative" }, YA = {
	key: 1,
	class: "text-sm text-muted-foreground"
}, XA = /* @__PURE__ */ h({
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
		return (r, i) => (F(), l("div", {
			"data-size": e.size,
			class: "group/field"
		}, [
			e.label && e.variant !== "horizontal" ? (F(), s(bO, {
				key: 0,
				class: A(["mb-4", e.labelClass])
			}, {
				default: U(() => [f(z(e.label), 1)]),
				_: 1
			}, 8, ["class"])) : c("", !0),
			u("div", JA, [
				e.label && e.variant === "horizontal" ? (F(), s(bO, {
					key: 0,
					class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
				}, {
					default: U(() => [f(z(e.label), 1)]),
					_: 1
				}, 8, ["class"])) : c("", !0),
				R(r.$slots, "prepend"),
				p(B(wO), {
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
				e.clearable && B(t) ? (F(), l("button", {
					key: 1,
					class: "absolute right-2 top-1/2 -translate-y-1/2",
					onClick: i[2] ||= (e) => t.value = ""
				}, [p(UA, { name: "x" })])) : c("", !0),
				R(r.$slots, "append")
			]),
			e.hint ? (F(), l("p", YA, z(e.hint), 1)) : c("", !0)
		], 8, qA));
	}
}), ZA = { class: "space-y-4" }, QA = { class: "relative w-full h-48 rounded-md overflow-hidden cursor-crosshair" }, $A = { class: "space-y-2" }, ej = { class: "relative h-3 rounded-md overflow-hidden cursor-pointer" }, tj = /* @__PURE__ */ h({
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
		let { hsl: t } = Ba(V(e, "modelValue"));
		function n(e, t, n) {
			return Math.ceil(Math.min(n, Math.max(t, e)));
		}
		let r = o(() => t.value?.h || 0), i = o(() => t.value?.s || 100), a = o(() => t.value?.l || 50), s = o(() => {
			let e = i.value / 100, t = a.value / 100, n = t + e * Math.min(t, 1 - t);
			return n === 0 ? 0 : 2 * (1 - t / n) * 100;
		}), c = o(() => {
			let e = i.value / 100, t = a.value / 100;
			return (t + e * Math.min(t, 1 - t)) * 100;
		});
		function d(e) {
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
		return (e, t) => (F(), l("div", ZA, [u("div", QA, [u("div", {
			class: "absolute inset-0",
			style: M({ background: `linear-gradient(to right, #fff, hsl(${r.value}, 100%, 50%))` })
		}, null, 4), u("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to bottom, transparent, #000)" },
			onClick: d
		}, [u("div", {
			class: "absolute w-4 h-4 border-2 border-white rounded-full shadow-lg -translate-x-1/2 -translate-y-1/2 pointer-events-none",
			style: M({
				left: `${s.value}%`,
				top: `${100 - c.value}%`
			})
		}, null, 4)])]), u("div", $A, [t[0] ||= u("label", { class: "text-sm font-medium mb-2 block" }, "Hue", -1), u("div", ej, [u("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)" },
			onClick: f
		}, [u("div", {
			class: "absolute w-1 h-full bg-white shadow-lg -translate-x-1/2 pointer-events-none",
			style: M({ left: `${r.value / 360 * 100}%` })
		}, null, 4)])])])]));
	}
}), nj = { class: "space-y-4" }, rj = { class: "space-y-2" }, ij = { class: "flex items-center justify-between" }, aj = ["onClick"], oj = {
	key: 0,
	class: "flex items-center gap-2 mt-2"
}, sj = { class: "text-xs" }, cj = { class: "space-y-2" }, lj = { class: "grid grid-cols-10 gap-2" }, uj = ["onClick"], dj = [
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
], fj = /* @__PURE__ */ h({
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
			default: () => dj
		}
	}, {
		modelValue: { type: String },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, r = L(!1), i = V(e, "modelValue"), a = Fa(i), { hex: d, rgb: f, rgba: m, hsl: h, oklch: g } = Ba(i), _ = o({
			get() {
				return a.value === "hex" ? d.value : a.value === "rgba" && m.value ? `rgba(${m.value.r}, ${m.value.g}, ${m.value.b}, ${m.value.a})` : a.value === "rgb" && f.value ? `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : a.value === "hsl" && h.value ? `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : a.value === "oklch" && g.value ? `oklch(${g.value.l} ${g.value.c} ${g.value.h})` : "";
			},
			set(e) {
				e && (i.value = e);
			}
		});
		H(a, (e) => {
			e === "hex" ? _.value = d.value : e === "rgb" && f.value ? _.value = `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : e === "rgba" && m.value ? _.value = `rgba(${m.value.r}, ${m.value.g}, ${m.value.b}, ${m.value.a})` : e === "hsl" && h.value ? _.value = `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : e === "oklch" && g.value && (_.value = `oklch(${g.value.l} ${g.value.c} ${g.value.h})`);
		});
		function v(e) {
			if (!m.value) return;
			let t = Math.max(0, Math.min(1, Number(e)));
			i.value = `rgba(${m.value.r}, ${m.value.g}, ${m.value.b}, ${t})`;
		}
		return (o, d) => (F(), s(B(TO), {
			open: r.value,
			"onUpdate:open": d[4] ||= (e) => r.value = e
		}, {
			default: U(() => [p(B(DO), { "as-child": "" }, {
				default: U(() => [R(o.$slots, "activator", {
					color: i.value,
					open: r.value
				}, () => [p(XA, {
					modelValue: i.value,
					"onUpdate:modelValue": d[0] ||= (e) => i.value = e,
					label: e.label,
					variant: e.variant,
					placeholder: e.placeholder,
					readonly: e.readonly,
					class: A([t.class, "cursor-pointer"]),
					"input-class": "text-left rounded-l-none"
				}, {
					prepend: U(() => [u("div", {
						class: "size-10 border rounded-l shrink-0",
						style: M({ backgroundColor: i.value })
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
			}), p(B(EO), {
				class: "w-72 p-4",
				align: "start"
			}, {
				default: U(() => [u("div", nj, [
					p(tj, {
						modelValue: i.value,
						"onUpdate:modelValue": d[1] ||= (e) => i.value = e
					}, null, 8, ["modelValue"]),
					u("div", rj, [
						u("div", ij, [(F(), l(n, null, oe([
							"hex",
							"rgb",
							"rgba",
							"hsl",
							"oklch"
						], (e) => u("button", {
							key: e,
							type: "button",
							class: A(["text-xs px-2 py-1 rounded font-medium uppercase", B(a) === e ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"]),
							onClick: (t) => a.value = e
						}, z(e), 11, aj)), 64))]),
						p(B(wO), {
							"model-value": _.value,
							class: A([{ uppercase: B(a) === "hex" }, "font-mono"]),
							placeholder: B(a) === "hex" ? "#000000" : B(a) === "rgb" ? "rgb(0, 0, 0)" : B(a) === "rgba" ? "rgba(0, 0, 0, 1)" : B(a) === "hsl" ? "hsl(0, 0%, 0%)" : "oklch(0 0 0)",
							onChange: d[2] ||= (e) => {
								_.value = e.target.value;
							}
						}, null, 8, [
							"model-value",
							"class",
							"placeholder"
						]),
						B(a) === "rgba" && B(m) && B(m) ? (F(), l("div", oj, [u("label", sj, z(o.$t("Opacity")), 1), p(B(wO), {
							type: "number",
							min: "0",
							max: "1",
							step: "0.01",
							"model-value": B(m).a,
							class: "w-16 font-mono",
							onChange: d[3] ||= (e) => v(e.target.value)
						}, null, 8, ["model-value"])])) : c("", !0)
					]),
					u("div", cj, [d[5] ||= u("label", { class: "text-sm font-medium mb-2 block" }, "Presets", -1), u("div", lj, [(F(!0), l(n, null, oe(e.presets, (e) => (F(), l("button", {
						key: e,
						type: "button",
						class: "w-6 h-6 rounded border border-border hover:scale-110 transition-transform",
						style: M({ backgroundColor: e }),
						onClick: () => {
							i.value = e;
						}
					}, null, 12, uj))), 128))])])
				])]),
				_: 1
			})]),
			_: 3
		}, 8, ["open"]));
	}
}), pj = KA, mj = { class: "flex" }, hj = {
	key: 0,
	class: "flex items-center gap-2"
}, gj = { class: "text-sm" }, _j = {
	key: 1,
	class: "flex flex-col"
}, vj = { class: "border-b p-2" }, yj = {
	key: 1,
	class: "flex flex-col"
}, bj = {
	key: 0,
	class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
}, xj = { class: "flex space-x-2 p-2 border-t justify-end" }, Sj = /* @__PURE__ */ h({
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
		let t = e, r = V(e, "modelValue"), i = L(""), a = o(() => h.value.map((e) => ({
			label: _(e),
			value: v(e),
			description: y(e),
			color: b(e)
		}))), m = o(() => {
			let e = i.value.trim().toLowerCase();
			return e ? a.value.filter((t) => {
				let n = String(t.label || "").toLowerCase(), r = String(t.description || "").toLowerCase();
				return n.includes(e) || r.includes(e);
			}) : a.value;
		}), h = V(e, "options"), g = o(() => t.multiple ? a.value.filter((e) => r.value?.includes(e.value)) : a.value.find((e) => e.value === r.value) || null);
		function _(e) {
			return vs(e, t.labelKey) || e;
		}
		function v(e) {
			return vs(e, t.valueKey) || e;
		}
		function y(e) {
			return t.descriptionKey ? vs(e, t.descriptionKey) : null;
		}
		function b(e) {
			return t.colorKey ? vs(e, t.colorKey) : null;
		}
		function x(e) {
			return t.fetchKey ? vs(e, t.fetchKey) : e;
		}
		async function S() {
			if (!t.fetch) return;
			let [e, n] = await ku.try(t.fetch, t.fetchOptions);
			e ? Yy.error("Select fetch error:", e) : h.value = x(n);
		}
		function C() {
			r.value = m.value.map((e) => e.value);
		}
		function w() {
			r.value = [];
		}
		return N(() => {
			!h.value.length && t.fetch && S();
		}), H(() => t.showSearchInput, (e) => {
			e || (i.value = "");
		}), (t, a) => (F(), l("div", null, [e.label && e.variant !== "horizontal" ? (F(), s(bO, {
			key: 0,
			class: A(["text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 block mb-4", e.labelClass])
		}, {
			default: U(() => [f(z(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : c("", !0), u("div", mj, [e.variant === "horizontal" ? (F(), s(bO, {
			key: 0,
			class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
		}, {
			default: U(() => [f(z(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : c("", !0), p(B(OO), {
			id: e.id,
			modelValue: r.value,
			"onUpdate:modelValue": a[5] ||= (e) => r.value = e,
			disabled: e.disabled,
			multiple: e.multiple
		}, {
			default: U(() => [p(B(IO), { class: A(B($)(e.variant === "horizontal" ? "rounded-l-none flex-1" : "w-full", t.$attrs.class)) }, {
				default: U(() => [e.multiple && r.value?.length > 2 ? (F(), l("div", hj, [u("span", gj, z(r.value.length) + " selected", 1)])) : g.value && !Array.isArray(g.value) ? (F(), l("div", _j, [u("span", null, z(g.value.label), 1)])) : (F(), s(B(LO), {
					key: 2,
					placeholder: e.placeholder
				}, null, 8, ["placeholder"]))]),
				_: 1
			}, 8, ["class"]), p(B(kO), { class: "max-h-92" }, d({
				default: U(() => [p(B(AO), null, {
					default: U(() => [
						m.value.length ? c("", !0) : (F(), s(B(NO), { key: 0 }, {
							default: U(() => [f(z(t.$t("No items")), 1)]),
							_: 1
						})),
						e.clearable && !e.multiple ? (F(), s(B(MO), {
							key: 1,
							value: null,
							onClick: a[4] ||= (t) => r.value = e.multiple ? [] : null
						}, {
							default: U(() => [f(z(t.$t("None")), 1)]),
							_: 1
						})) : c("", !0),
						(F(!0), l(n, null, oe(m.value, (t) => (F(), s(B(MO), {
							key: t.value,
							value: t.value
						}, {
							default: U(() => [e.badge ? (F(), l("div", {
								key: 0,
								class: "px-2 py-1 rounded-md text-xs font-medium",
								style: M({
									backgroundColor: t.color || "#3b82f6",
									color: "white"
								})
							}, z(t.label), 5)) : c("", !0), e.badge ? c("", !0) : (F(), l("div", yj, [u("span", null, z(t.label), 1), e.descriptionKey ? (F(), l("span", bj, z(t.description), 1)) : c("", !0)]))]),
							_: 2
						}, 1032, ["value"]))), 128))
					]),
					_: 1
				})]),
				_: 2
			}, [e.showSearchInput ? {
				name: "top",
				fn: U(() => [u("div", vj, [p(B(wO), {
					modelValue: i.value,
					"onUpdate:modelValue": a[0] ||= (e) => i.value = e,
					placeholder: t.$t("Search"),
					class: "h-9",
					onKeydown: [a[1] ||= Te(De(() => {}, ["stop"]), ["enter"]), a[2] ||= De(() => {}, ["stop"])],
					onClick: a[3] ||= De(() => {}, ["stop"])
				}, null, 8, ["modelValue", "placeholder"])])]),
				key: "0"
			} : void 0, e.multiple ? {
				name: "bottom",
				fn: U(() => [u("div", xj, [p(pj, {
					variant: "outline",
					size: "sm",
					disabled: h.value.length === r.value?.length,
					onClick: C
				}, {
					default: U(() => [f(z(t.$t("All")), 1)]),
					_: 1
				}, 8, ["disabled"]), e.clearable ? (F(), s(pj, {
					key: 0,
					variant: "outline",
					size: "sm",
					disabled: r.value?.length === 0,
					onClick: w
				}, {
					default: U(() => [f(z(t.$t("Clear")), 1)]),
					_: 1
				}, 8, ["disabled"])) : c("", !0)])]),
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
}), Cj = { class: "flex flex-col sm:flex-row items-center justify-between px-2 gap-4" }, wj = { class: "flex-1 text-sm text-muted-foreground order-2 sm:order-1" }, Tj = { class: "flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-2 order-1 sm:order-2" }, Ej = { class: "flex space-x-2" }, Dj = { class: "flex items-center space-x-2" }, Oj = { class: "sr-only" }, kj = { class: "sr-only" }, Aj = { class: "sr-only" }, jj = { class: "sr-only" }, Mj = { class: "sr-only" }, Nj = { class: "sr-only" }, Pj = /* @__PURE__ */ h({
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
		let t = V(e, "page"), r = V(e, "total"), i = V(e, "totalPages"), a = V(e, "limit"), d = V(e, "limitOptions"), m = o(() => {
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
		return (e, o) => (F(), l("div", Cj, [u("div", wj, z(e.$t("Showing from :0 to :1 of :2 rows", [
			(t.value - 1) * a.value,
			Math.min(t.value * a.value, r.value),
			r.value
		])), 1), u("div", Tj, [
			p(Sj, {
				modelValue: a.value,
				"onUpdate:modelValue": o[0] ||= (e) => a.value = e,
				options: d.value,
				"label-class": "min-w-auto text-xs",
				class: "!h-8"
			}, null, 8, ["modelValue", "options"]),
			u("div", Ej, [(F(!0), l(n, null, oe(m.value, (e) => (F(), s(B(lD), {
				key: e,
				variant: t.value === e ? "default" : "outline",
				class: "w-8 h-8 p-0 sm:hidden",
				onClick: (n) => t.value = e
			}, {
				default: U(() => [f(z(e), 1)]),
				_: 2
			}, 1032, ["variant", "onClick"]))), 128))]),
			u("div", Dj, [
				p(B(lD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === 1,
					onClick: o[1] ||= (e) => t.value = 1
				}, {
					default: U(() => [u("span", Oj, z(e.$t("Go to first page")), 1), p(WA, {
						name: "ChevronsLeft",
						class: "w-4 h-4"
					})]),
					_: 1
				}, 8, ["disabled"]),
				p(B(lD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === 1,
					onClick: o[2] ||= (e) => --t.value
				}, {
					default: U(() => [u("span", kj, z(e.$t("Go to previous page")), 1), p(WA, {
						name: "ChevronLeft",
						class: "w-3 h-3 sm:w-4 sm:h-4"
					})]),
					_: 1
				}, 8, ["disabled"]),
				!m.value.includes(1) && i.value > 0 ? (F(), s(uO, { key: 0 }, {
					default: U(() => [p(B(pO), { "as-child": "" }, {
						default: U(() => [p(B(lD), {
							variant: "outline",
							class: "w-8 h-8 p-0"
						}, {
							default: U(() => [u("span", Aj, z(e.$t("More pages")), 1), p(WA, {
								name: "MoreHorizontal",
								class: "w-3 h-3 sm:w-4 sm:h-4"
							})]),
							_: 1
						})]),
						_: 1
					}), p(B(dO), { class: "max-h-60 overflow-y-auto" }, {
						default: U(() => [(F(!0), l(n, null, oe(h(1, Math.min(...m.value) - 1), (e) => (F(), s(B(fO), {
							key: e,
							class: "cursor-pointer",
							onClick: (n) => t.value = e
						}, {
							default: U(() => [f(z(e), 1)]),
							_: 2
						}, 1032, ["onClick"]))), 128))]),
						_: 1
					})]),
					_: 1
				})) : c("", !0),
				(F(!0), l(n, null, oe(m.value, (e) => (F(), s(B(lD), {
					key: e,
					variant: t.value === e ? "default" : "outline",
					class: "w-8 h-8 p-0 hidden sm:flex",
					onClick: (n) => t.value = e
				}, {
					default: U(() => [f(z(e), 1)]),
					_: 2
				}, 1032, ["variant", "onClick"]))), 128)),
				!m.value.includes(i.value) && i.value > 0 ? (F(), s(uO, { key: 1 }, {
					default: U(() => [p(B(pO), { "as-child": "" }, {
						default: U(() => [p(B(lD), {
							variant: "outline",
							class: "w-8 h-8 p-0"
						}, {
							default: U(() => [u("span", jj, z(e.$t("More pages")), 1), p(WA, {
								name: "MoreHorizontal",
								class: "w-3 h-3 sm:w-4 sm:h-4"
							})]),
							_: 1
						})]),
						_: 1
					}), p(B(dO), { class: "max-h-60 overflow-y-auto" }, {
						default: U(() => [(F(!0), l(n, null, oe(h(Math.max(...m.value) + 1, i.value), (e) => (F(), s(B(fO), {
							key: e,
							class: "cursor-pointer",
							onClick: (n) => t.value = e
						}, {
							default: U(() => [f(z(e), 1)]),
							_: 2
						}, 1032, ["onClick"]))), 128))]),
						_: 1
					})]),
					_: 1
				})) : c("", !0),
				p(B(lD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === i.value || i.value === 0,
					onClick: o[3] ||= (e) => t.value += 1
				}, {
					default: U(() => [u("span", Mj, z(e.$t("Go to next page")), 1), p(WA, {
						name: "ChevronRight",
						class: "w-3 h-3 sm:w-4 sm:h-4"
					})]),
					_: 1
				}, 8, ["disabled"]),
				p(B(lD), {
					variant: "outline",
					class: "w-8 h-8 p-0",
					disabled: t.value === i.value || i.value === 0,
					onClick: o[4] ||= (e) => t.value = i.value
				}, {
					default: U(() => [u("span", Nj, z(e.$t("Go to last page")), 1), p(WA, {
						name: "ChevronsRight",
						class: "w-4 h-4"
					})]),
					_: 1
				}, 8, ["disabled"])
			])
		])]));
	}
}), Fj = {
	key: 0,
	class: "h-1 bg-primary w-full animate-pulse rounded"
}, Ij = { class: "text-sm text-muted-foreground" }, Lj = { class: "flex items-start gap-2" }, Rj = { class: "w-full" }, zj = { class: "text-xs font-medium text-muted-foreground uppercase tracking-wide min-w-[40%]" }, Bj = { class: "text-sm font-medium block" }, Vj = /* @__PURE__ */ h({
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
	setup(e, { expose: t, emit: r }) {
		let i = e, a = r, d = V(e, "columns"), m = V(e, "selected"), h = V(e, "fetchQuery"), g = L([]), _ = L(1), v = L(1), y = L(0), b = L(10), x = async () => {}, S = async () => {}, w = V(e, "page"), T = V(e, "totalPages"), E = V(e, "total"), D = V(e, "limit"), k = V(e, "rows"), j = V(e, "loading"), ee = V(e, "breakpoint"), N = Ta().smaller(ee), te = o(() => !i.noMobile && N.value);
		if (i.fetch) {
			let e = Zy(i.fetch, {
				serialize: i.serialize,
				refine: i.refine,
				limit: D.value,
				query: h.value
			});
			g = e.items, _ = e.page, v = e.totalPages, y = e.total, b = e.limit, x = e.load, S = e.reset, aa(j, e.loading), aa(h, e.query);
		}
		i.fetch || (g = k, _ = w, v = T, y = E, b = D);
		function P(e) {
			return typeof i.rowKey == "function" ? i.rowKey(e) : typeof i.rowKey == "string" ? vs(e, i.rowKey, "") : null;
		}
		function ne(e, t) {
			return typeof t.field == "function" ? t.field(e) : t.field ? vs(e, t.field, "") : "";
		}
		function re(e) {
			return typeof i.rowClass == "function" ? i.rowClass(e) : typeof i.rowClass == "string" ? i.rowClass : "";
		}
		function ie(e) {
			return typeof i.rowStyle == "function" ? i.rowStyle(e) : typeof i.rowStyle == "object" ? i.rowStyle : {};
		}
		function I(e) {
			let t = P(e);
			return t ? m.value.some((e) => P(e) === t) : i.selection === "single" ? m.value[0] === e : i.selection === "multiple" && m.value.includes(e);
		}
		function ae(e) {
			i.selection === "single" ? m.value = [e] : i.selection === "multiple" && !I(e) && m.value.push(e);
		}
		function se(e) {
			let t = P(e);
			t ? m.value = m.value.filter((e) => P(e) !== t) : (i.selection === "single" && (m.value = []), i.selection === "multiple" && I(e) && (m.value = m.value.filter((t) => t !== e)));
		}
		function ce(e) {
			if (I(e)) return se(e);
			ae(e);
		}
		function le() {
			if (i.rowKey) {
				let e = g.value.filter((e) => !m.value.some((t) => P(e) === P(t)));
				m.value = [...m.value, ...e];
				return;
			}
			let e = g.value.filter((e) => !m.value.includes(e));
			m.value = [...m.value, ...e];
		}
		function ue() {
			i.rowKey ? m.value = m.value.filter((e) => !g.value.some((t) => P(t) === P(e))) : m.value = m.value.filter((e) => !g.value.includes(e));
		}
		function de() {
			if (g.value.every(I)) return ue();
			le();
		}
		function fe(e) {
			a("click:row", e);
		}
		return t({
			load: x,
			reset: S
		}), (t, r) => (F(), l(n, null, [
			te.value ? c("", !0) : (F(), s(B(KO), O({
				key: 0,
				"wrapper-class": B($)("border rounded-lg", i.class, j.value ? "opacity-50 pointer-events-none" : "")
			}, t.$attrs), {
				default: U(() => [p(B(ZO), null, {
					default: U(() => [p(B(YO), null, {
						default: U(() => [i.selection === "multiple" ? (F(), s(B(XO), {
							key: 0,
							class: "w-10 text-center p-0",
							style: { height: "var(--datatable-th-height, 3rem)" }
						}, {
							default: U(() => [p(HD, {
								class: "translate-y-0.5",
								"model-value": m.value.length === B(g).length && B(g).length > 0,
								indeterminate: m.value.length > 0 && m.value.length < B(g).length,
								onClick: De(de, ["stop"])
							}, null, 8, ["model-value", "indeterminate"])]),
							_: 1
						})) : c("", !0), (F(!0), l(n, null, oe(d.value, (e) => (F(), s(B(XO), {
							key: e.id,
							style: { height: "var(--datatable-th-height, 3rem)" }
						}, {
							default: U(() => [R(t.$slots, `header-${e.id}`, { column: e }, () => [f(z(e.label), 1)])]),
							_: 2
						}, 1024))), 128))]),
						_: 3
					}), j.value ? (F(), s(B(YO), { key: 0 }, {
						default: U(() => [p(B(JO), {
							colspan: d.value.length + +!!i.selection,
							class: "p-0"
						}, {
							default: U(() => [...r[4] ||= [u("div", { class: "h-1 bg-primary w-full animate-pulse" }, null, -1)]]),
							_: 1
						}, 8, ["colspan"])]),
						_: 1
					})) : c("", !0)]),
					_: 3
				}), p(B(qO), null, {
					default: U(() => [B(g).length === 0 ? (F(), s(B(YO), { key: 0 }, {
						default: U(() => [p(B(JO), {
							colspan: d.value.length + +!!i.selection,
							class: "text-center",
							style: { height: "var(--datatable-td-height, 3rem)" }
						}, {
							default: U(() => [f(z(j.value ? t.$t("Loading...") : t.$t("No data available")), 1)]),
							_: 1
						}, 8, ["colspan"])]),
						_: 1
					})) : c("", !0), (F(!0), l(n, null, oe(B(g).filter(e.filter), (e) => (F(), s(B(YO), {
						key: e.id,
						"data-state": I(e) ? "selected" : void 0,
						class: A(B($)("hover:bg-muted/20 ", re(e))),
						style: M(ie(e)),
						onClick: (t) => fe(e),
						onDblclick: (t) => a("dblclick:row", e.original)
					}, {
						default: U(() => [i.selection ? (F(), s(B(JO), {
							key: 0,
							class: "w-10 text-center p-0"
						}, {
							default: U(() => [p(HD, {
								class: "translate-y-0.5",
								"model-value": I(e),
								onClick: De((t) => ce(e), ["stop"])
							}, null, 8, ["model-value", "onClick"])]),
							_: 2
						}, 1024)) : c("", !0), (F(!0), l(n, null, oe(d.value, (n) => (F(), s(B(JO), {
							key: n.id,
							style: { height: "var(--datatable-td-height, 3rem)" },
							class: "whitespace-normal"
						}, {
							default: U(() => [R(t.$slots, `row-${n.id}`, {
								column: n,
								row: e
							}, () => [f(z(ne(e, n)), 1)])]),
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
			te.value ? (F(), l("div", O({
				key: 1,
				class: B($)("space-y-4", i.class, j.value ? "opacity-50 pointer-events-none" : "")
			}, t.$attrs), [
				j.value ? (F(), l("div", Fj)) : c("", !0),
				i.selection === "multiple" && B(g).length > 0 ? (F(), s(B(ID), {
					key: 1,
					class: "py-2"
				}, {
					default: U(() => [p(B(LD), { class: "flex items-center gap-2" }, {
						default: U(() => [p(HD, {
							"model-value": m.value.length === B(g).length && B(g).length > 0,
							indeterminate: m.value.length > 0 && m.value.length < B(g).length,
							onClick: De(de, ["stop"])
						}, null, 8, ["model-value", "indeterminate"]), u("span", Ij, z(t.$t("Select all")), 1)]),
						_: 1
					})]),
					_: 1
				})) : c("", !0),
				!j.value && B(g).length === 0 ? (F(), s(B(ID), { key: 2 }, {
					default: U(() => [p(B(LD), { class: "text-center py-8" }, {
						default: U(() => [f(z(t.$t("No data available")), 1)]),
						_: 1
					})]),
					_: 1
				})) : c("", !0),
				(F(!0), l(n, null, oe(B(g), (e) => (F(), s(B(ID), {
					key: e.id,
					"data-state": I(e) ? "selected" : void 0,
					class: A(B($)("cursor-pointer transition-colors hover:bg-muted/20", I(e) ? "border-primary bg-primary/5" : "", re(e))),
					onClick: (t) => fe(e),
					onDblclick: (t) => a("dblclick:row", e.original)
				}, {
					default: U(() => [p(B(LD), { class: "p-0" }, {
						default: U(() => [u("div", Lj, [i.selection ? (F(), s(HD, {
							key: 0,
							class: "mt-1",
							"model-value": I(e),
							onClick: De((t) => ce(e), ["stop"])
						}, null, 8, ["model-value", "onClick"])) : c("", !0), u("div", Rj, [(F(!0), l(n, null, oe(d.value, (n) => (F(), l("div", {
							key: n.id,
							class: A(B($)("space-x-4 flex justify-between items-center  overflow-x-auto border-b px-4 py-3 last:border-b-0"))
						}, [u("div", zj, [R(t.$slots, `header-${n.id}`, { column: n }, () => [f(z(n.label), 1)])]), R(t.$slots, `row-${n.id}`, {
							column: n,
							row: e
						}, () => [u("div", Bj, z(ne(e, n)), 1)])], 2))), 128))])])]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1032, [
					"data-state",
					"class",
					"onClick",
					"onDblclick"
				]))), 128))
			], 16)) : c("", !0),
			e.hidePagination ? c("", !0) : (F(), s(Pj, {
				key: 2,
				page: B(_),
				"onUpdate:page": r[0] ||= (e) => C(_) ? _.value = e : _ = e,
				limit: B(b),
				"onUpdate:limit": r[1] ||= (e) => C(b) ? b.value = e : b = e,
				total: B(y),
				"onUpdate:total": r[2] ||= (e) => C(y) ? y.value = e : y = e,
				"total-pages": B(v),
				"onUpdate:totalPages": r[3] ||= (e) => C(v) ? v.value = e : v = e,
				class: "mt-4"
			}, null, 8, [
				"page",
				"limit",
				"total",
				"total-pages"
			]))
		], 64));
	}
}), Hj = {
	key: 0,
	class: "p-3 border-t"
}, Uj = { class: "flex items-center gap-2" }, Wj = { class: "flex-1" }, Gj = { class: "text-sm font-medium" }, Kj = { class: "flex-1" }, qj = { class: "text-sm font-medium" }, Jj = /* @__PURE__ */ h({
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
		let t = e, n = V(e, "modelValue"), r = L(!1), i = L("00"), a = L("00"), d = o(() => n.value ? t.mode === "datetime" ? b0(n.value, "yyyy-MM-dd HH:mm") : b0(n.value, "yyyy-MM-dd") : t.placeholder || $t("Select date"));
		function m() {
			if (!n.value) return;
			let e = new Date(n.value);
			e.setHours(parseInt(i.value) || 0), e.setMinutes(parseInt(a.value) || 0), e.setSeconds(0), e.setMilliseconds(0), n.value = e;
		}
		function h(e) {
			e.stopPropagation(), n.value = null, i.value = "00", a.value = "00";
		}
		let g = o({
			get() {
				return n.value ? j4(new Date(n.value), f4()) : void 0;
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
		return (o, _) => (F(), s(B(TO), {
			open: r.value,
			"onUpdate:open": _[4] ||= (e) => r.value = e
		}, {
			default: U(() => [p(B(DO), { "as-child": "" }, {
				default: U(() => [p(B(lD), {
					variant: "outline",
					class: A(B($)("w-full justify-start text-left font-normal !h-10", !n.value && "text-muted-foreground", t.class)),
					disabled: e.disabled
				}, {
					default: U(() => [
						p(WA, {
							name: "calendar",
							class: "mr-2 h-4 w-4"
						}),
						f(" " + z(d.value) + " ", 1),
						e.clearable && n.value ? (F(), s(WA, {
							key: 0,
							name: "x",
							class: "ml-auto h-4 w-4 opacity-50 hover:opacity-100",
							onClick: h
						})) : c("", !0)
					]),
					_: 1
				}, 8, ["class", "disabled"])]),
				_: 1
			}), p(B(EO), { class: "min-w-[320px] w-auto p-0" }, {
				default: U(() => [p(B(wD), {
					modelValue: g.value,
					"onUpdate:modelValue": _[0] ||= (e) => g.value = e
				}, null, 8, ["modelValue"]), e.mode === "datetime" ? (F(), l("div", Hj, [u("div", Uj, [u("div", Wj, [u("label", Gj, z(o.$t("Hours")), 1), p(B(wO), {
					modelValue: i.value,
					"onUpdate:modelValue": _[1] ||= (e) => i.value = e,
					type: "number",
					min: "0",
					max: "23",
					class: "mt-1",
					onInput: m
				}, null, 8, ["modelValue"])]), u("div", Kj, [u("label", qj, z(o.$t("Minutes")), 1), p(B(wO), {
					modelValue: a.value,
					"onUpdate:modelValue": _[2] ||= (e) => a.value = e,
					type: "number",
					min: "0",
					max: "59",
					class: "mt-1",
					onInput: m
				}, null, 8, ["modelValue"])])]), p(B(lD), {
					variant: "default",
					size: "sm",
					class: "w-full mt-3",
					onClick: _[3] ||= (e) => r.value = !1
				}, {
					default: U(() => [f(z(o.$t("Done")), 1)]),
					_: 1
				})])) : c("", !0)]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"]));
	}
}), Yj = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(CO), { name: e.name }, {
			default: U(({ componentField: n }) => [p(B(yO), null, {
				default: U(() => [
					p(B(xO), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(B(gO), null, {
						default: U(() => [p(nk, O({
							class: "min-h-20",
							rows: e.rows
						}, {
							...t.$attrs,
							...n
						}), null, 16, ["rows"])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), Xj = /* @__PURE__ */ h({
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
		return (n, r) => (F(), s(B(CO), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: U(({ componentField: i }) => [p(yO, null, {
				default: U(() => [
					p(xO, null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(Sj, O({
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
					e.hint ? (F(), s(vO, { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(SO)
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
}), Zj = /* @__PURE__ */ h({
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
		let t = e, n = gb(G(t, "class"));
		return (e, r) => (F(), s(B(m9), O({ "data-slot": "combobox-trigger" }, B(n), {
			class: B($)("", t.class),
			tabindex: "0"
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Qj = {
	key: 0,
	class: "flex items-center gap-2 text-left"
}, $j = {
	key: 0,
	class: "flex-shrink-0"
}, eM = { class: "flex flex-col items-start flex-1" }, tM = {
	key: 0,
	class: "text-sm text-muted-foreground white-space-normal break-words truncate max-w-sm"
}, nM = { key: 1 }, rM = { class: "ml-2 flex items-center space-x-2" }, iM = { class: "relative w-full items-center" }, aM = {
	key: 0,
	class: "flex-shrink-0 mr-2"
}, oM = { class: "flex flex-col items-start flex-1" }, sM = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, cM = /* @__PURE__ */ h({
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
		let t = e, { setValue: r, value: i } = _t(t.name), a = V(e, "options"), d = V(e, "loading"), m = V(e, "search"), h = o(() => a.value.map((e) => t.serialize(e)).map((e) => ({
			label: v(e),
			description: y(e),
			avatar: b(e),
			value: _(e),
			initials: x(e)
		}))), g = o(() => {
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
			return t.valueKey ? typeof t.valueKey == "function" ? t.valueKey(e) : vs(e, t.valueKey, e) : e;
		}
		function v(e) {
			return t.labelKey ? typeof t.labelKey == "function" ? t.labelKey(e) : vs(e, t.labelKey, e) : null;
		}
		function y(e) {
			return t.descriptionKey ? typeof t.descriptionKey == "function" ? t.descriptionKey(e) : vs(e, t.descriptionKey, null) : null;
		}
		function b(e) {
			return t.avatarKey ? typeof t.avatarKey == "function" ? t.avatarKey(e) : vs(e, t.avatarKey, null) : null;
		}
		function x(e) {
			let t = v(e);
			return t ? String(t).charAt(0).toUpperCase() : "A";
		}
		function S(e) {
			if (!e) {
				r(null);
				return;
			}
			let n = a.value.map((e) => t.serialize(e)).find((t) => _(t) === e.value);
			r(n ? _(n) : null);
		}
		async function C() {
			if (!t.fetchOption || !i.value) return;
			d.value = !0;
			let [e, n] = await Tu(() => typeof t.fetchOption == "string" ? ku.get(t.fetchOption.replace(":value", i.value), { method: "GET" }) : t.fetchOption(i.value));
			if (e) {
				console.error("Failed to load selected option:", e), d.value = !1;
				return;
			}
			let a = t.serialize(n);
			r(_(a)), d.value = !1;
		}
		async function w() {
			d.value = !0, await C();
			let e = {
				...t.fetchQuery,
				search: m.value
			}, [n, r] = await ku.try(t.fetch, {
				method: "GET",
				query: e
			});
			if (n) {
				console.error("Failed to load options:", n), a.value = [], d.value = !1;
				return;
			}
			let i = r?.items || r;
			a.value = i.map((e) => t.serialize(e)), setTimeout(() => {
				d.value = !1;
			}, 500);
		}
		if (t.fetch && ca(m, w, {
			immediate: !0,
			debounce: 1e3
		}), t.initialOption && r(_(t.serialize(t.initialOption))), !t.fetch && !t.initialOption && i.value) {
			let e = h.value.find((e) => e.value === i.value);
			e && S(e);
		}
		return (r, i) => (F(), s(B(CO), { name: t.name }, {
			default: U(() => [p(B(yO), { class: "flex flex-col" }, {
				default: U(() => [
					e.label ? (F(), s(B(xO), { key: 0 }, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					})) : c("", !0),
					p(B(UD), {
						"ignore-filter": !!e.fetch,
						disabled: e.disabled,
						by: e.valueKey
					}, {
						default: U(() => [p(B(WD), { "as-child": "" }, {
							default: U(() => [p(Zj, { "as-child": "" }, {
								default: U(() => [p(B(lD), {
									variant: "outline",
									class: "justify-between w-full h-auto min-h-10 bg-trasnparent",
									disabled: e.disabled
								}, {
									default: U(() => [g.value ? (F(), l("div", Qj, [e.avatarKey ? (F(), l("div", $j, [R(r.$slots, "avatar", { option: g.value }, () => [p(B(yD), { class: "size-6" }, {
										default: U(() => [g.value.avatar ? (F(), s(xD, {
											key: 0,
											src: g.value.avatar,
											alt: g.value.label
										}, null, 8, ["src", "alt"])) : c("", !0), p(bD, null, {
											default: U(() => [f(z(g.value.initials), 1)]),
											_: 1
										})]),
										_: 1
									})])])) : c("", !0), u("div", eM, [R(r.$slots, "label", { option: g.value }, () => [f(z(g.value.label), 1)]), e.descriptionKey ? (F(), l("div", tM, [R(r.$slots, "description", { option: g.value }, () => [f(z(g.value.description || "-"), 1)])])) : c("", !0)])])) : (F(), l("div", nM, z(e.placeholder), 1)), u("div", rM, [d.value ? (F(), s(WA, {
										key: 0,
										name: "Loader2",
										class: "animate-spin"
									})) : c("", !0), p(B(tD), { class: "size-4 shrink-0 opacity-50" })])]),
									_: 3
								}, 8, ["disabled"])]),
								_: 3
							})]),
							_: 3
						}), p(B(ZD), O({
							align: "start",
							class: "w-md"
						}, e.listAttrs), {
							default: U(() => [
								u("div", iM, [p(B(JD), {
									modelValue: m.value,
									"onUpdate:modelValue": i[0] ||= (e) => m.value = e,
									disabled: e.disabled
								}, null, 8, ["modelValue", "disabled"])]),
								p(B(GD), { class: "px-6" }, {
									default: U(() => [f(z(r.$t("No results")), 1)]),
									_: 1
								}),
								p(B(KD), { class: "max-h-60 overflow-y-auto" }, {
									default: U(() => [e.clearable ? (F(), l(n, { key: 0 }, [p(B(YD), {
										value: null,
										onClick: i[1] ||= (e) => S(null)
									}, {
										default: U(() => [f(z(r.$t("Clear")), 1)]),
										_: 1
									}), p(RO)], 64)) : c("", !0), (F(!0), l(n, null, oe(h.value, (t) => (F(), s(B(YD), {
										key: t.value,
										value: t.value,
										onClick: (e) => S(t)
									}, {
										default: U(() => [
											e.avatarKey ? (F(), l("div", aM, [R(r.$slots, "avatar", { option: t }, () => [p(B(yD), { class: "size-6" }, {
												default: U(() => [t.avatar ? (F(), s(xD, {
													key: 0,
													src: t.avatar,
													alt: t.label
												}, null, 8, ["src", "alt"])) : c("", !0), p(bD, null, {
													default: U(() => [f(z(t.initials), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024)])])) : c("", !0),
											u("div", oM, [R(r.$slots, "label", { option: t }, () => [f(z(t.label), 1)]), e.descriptionKey ? (F(), l("div", sM, [R(r.$slots, "description", { option: t }, () => [f(z(t.description || "-"), 1)])])) : c("", !0)]),
											p(B(XD), null, {
												default: U(() => [p(B(YE), { class: A(B($)("ml-auto h-4 w-4")) }, null, 8, ["class"])]),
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
					e.hint ? (F(), s(B(vO), { key: 1 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]),
				_: 3
			})]),
			_: 3
		}, 8, ["name"]));
	}
}), lM = { class: "space-y-2" }, uM = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(CO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ value: t, handleChange: n }) => [p(B(yO), { class: "rounded-lg border p-4 flex items-center justify-between gap-x-4" }, {
				default: U(() => [u("div", lM, [
					p(B(xO), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]), p(B(gO), null, {
					default: U(() => [p(GO, {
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
}), dM = ["src", "alt"], fM = ["src", "alt"], pM = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(QD), null, {
			default: U(() => [p(B(aO), { "as-child": "" }, {
				default: U(() => [u("img", O({
					src: e.src,
					alt: e.alt
				}, t.$attrs), null, 16, dM)]),
				_: 1
			}), p(B(eO), {
				class: "max-w-auto! sm:max-w-auto! w-auto! p-0 h-auto bg-transparent border-0 shadow-none focus:outline-none",
				"hide-close": ""
			}, {
				default: U(() => [
					p(iO, { class: "hidden" }, {
						default: U(() => [f(z(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					p(tO, { class: "hidden" }, {
						default: U(() => [f(z(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					u("img", {
						src: e.src,
						alt: e.alt,
						class: "block h-[100dvw] max-h-[80dvh] rounded-lg object-contain"
					}, null, 8, fM)
				]),
				_: 1
			})]),
			_: 1
		}));
	}
}), mM = /* @__PURE__ */ h({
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
			return await ku.post("/api/file-upload-sessions", {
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
			return await ku.put(t, { body: e });
		}
		async function c(e) {
			return await ku.post(e);
		}
		async function l(e) {
			let t = await o(e);
			await s(e, t.upload_url);
			let n = await c(t.create_file_url);
			return r.value = n.id, i.value = n.url, n;
		}
		async function u() {
			return Du.error("File upload was moved to storage and files plugins"), !1;
		}
		return t({
			handle: u,
			executeFromFile: l
		}), (t, n) => R(t.$slots, "default", {
			handle: u,
			loading: a.value
		}, () => [p(pj, {
			type: "button",
			variant: "outline",
			loading: a.value,
			disabled: e.disabled,
			onClick: u
		}, {
			default: U(() => [p(WA, {
				name: "Upload",
				class: "size-4 mr-2"
			}), f(" " + z(t.$t("Upload")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])]);
	}
}), hM = { class: "flex flex-col items-baseline space-y-4" }, gM = {
	key: 0,
	class: "relative inline-block border rounded-lg overflow-hidden"
}, _M = { class: "flex flex-wrap flex-col gap-2 sm:flex-row! sm:gap-2 w-full" }, vM = /* @__PURE__ */ h({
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
		let t = V(e, "loading"), n = V(e, "fileUrl"), r = L(null);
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
				let [o] = await Tu(() => r.value.executeFromFile(a));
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
		return (o, d) => (F(), s(B(CO), { name: e.name }, {
			default: U(({ value: m, setValue: h }) => [p(B(yO), null, {
				default: U(() => [
					p(B(xO), { class: "mb-2" }, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(B(gO), null, {
						default: U(() => [u("div", hM, [R(o.$slots, "preview", {
							value: m,
							url: n.value,
							setValue: h
						}, () => [n.value ? (F(), l("div", gM, [p(pM, {
							src: n.value,
							alt: o.$t("Uploaded image"),
							class: "max-w-xs max-h-48 object-cover w-full"
						}, null, 8, ["src", "alt"])])) : c("", !0)]), p(mM, {
							ref_key: "fileUploaderRef",
							ref: r,
							"file-url": n.value,
							"onUpdate:fileUrl": d[0] ||= (e) => n.value = e,
							loading: t.value,
							"onUpdate:loading": d[1] ||= (e) => t.value = e,
							"file-id": m,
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
								value: m,
								setValue: h
							}, () => [u("div", _M, [
								m ? (F(), s(pj, {
									key: 0,
									type: "button",
									variant: "outline",
									disabled: e.disabled,
									tooltip: o.$t("Remove image"),
									onClick: () => {
										i(), h(null);
									}
								}, {
									default: U(() => [p(WA, {
										name: "trash",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"disabled",
									"tooltip",
									"onClick"
								])) : c("", !0),
								p(pj, {
									type: "button",
									variant: "outline",
									loading: r,
									disabled: e.disabled,
									tooltip: o.$t("Upload image"),
									onClick: n
								}, {
									default: U(() => [p(WA, {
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
								p(pj, {
									type: "button",
									variant: "outline",
									loading: t.value,
									disabled: e.disabled,
									tooltip: o.$t("Paste from clipboard"),
									onClick: a
								}, {
									default: U(() => [p(WA, {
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
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), yM = /* @__PURE__ */ h({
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
			default: () => dj
		}
	},
	setup(e) {
		return (t, n) => (F(), s(B(CO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ componentField: t }) => [p(fj, {
				"model-value": t.modelValue,
				placeholder: e.placeholder,
				readonly: e.readonly,
				presets: e.presets,
				"onUpdate:modelValue": t["onUpdate:modelValue"]
			}, {
				activator: U(({ color: t }) => [p(B(yO), null, {
					default: U(() => [
						p(B(xO), null, {
							default: U(() => [f(z(e.label), 1)]),
							_: 1
						}),
						p(B(gO), null, {
							default: U(() => [p(XA, {
								"model-value": t,
								placeholder: e.placeholder,
								readonly: e.readonly,
								class: "cursor-pointer",
								"input-class": "text-left rounded-l-none"
							}, {
								prepend: U(() => [u("div", {
									class: "size-10 border rounded-l shrink-0",
									style: M({ backgroundColor: t })
								}, null, 4)]),
								_: 2
							}, 1032, [
								"model-value",
								"placeholder",
								"readonly"
							])]),
							_: 2
						}, 1024),
						e.hint ? (F(), s(B(vO), { key: 0 }, {
							default: U(() => [f(z(e.hint), 1)]),
							_: 1
						})) : c("", !0),
						p(B(SO))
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
}), bM = { class: "space-y-2" }, xM = { class: "flex gap-2" }, SM = { class: "space-y-1" }, CM = { class: "text-sm truncate" }, wM = /* @__PURE__ */ h({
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
		let t = V(e, "modelValue"), r = L("");
		function i() {
			let e = r.value.trim();
			e && (t.value = [...t.value, e], r.value = "");
		}
		function a(e) {
			t.value = t.value.filter((t, n) => n !== e);
		}
		return (o, s) => (F(), l("div", bM, [u("div", xM, [p(B(wO), {
			modelValue: r.value,
			"onUpdate:modelValue": s[0] ||= (e) => r.value = e,
			placeholder: e.placeholder,
			class: "flex-1 h-10",
			disabled: e.disabled,
			onKeydown: Te(De(i, ["prevent"]), ["enter"])
		}, null, 8, [
			"modelValue",
			"placeholder",
			"disabled",
			"onKeydown"
		]), p(B(lD), {
			disabled: e.disabled,
			type: "button",
			class: "h-10",
			onClick: i
		}, {
			default: U(() => [p(WA, {
				name: "plus",
				class: "w-4 h-4"
			})]),
			_: 1
		}, 8, ["disabled"])]), u("div", SM, [(F(!0), l(n, null, oe(t.value, (t, n) => (F(), l("div", {
			key: n,
			class: "flex items-center justify-between rounded border p-2 bg-muted"
		}, [u("div", CM, z(t), 1), p(B(lD), {
			variant: "ghost",
			size: "icon",
			disabled: e.disabled,
			onClick: (e) => a(n)
		}, {
			default: U(() => [p(B(iD), { class: "w-4 h-4" })]),
			_: 1
		}, 8, ["disabled", "onClick"])]))), 128))])]));
	}
}), TM = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(CO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ value: t, setValue: n }) => [p(B(yO), null, {
				default: U(() => [
					p(B(xO), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(B(gO), null, {
						default: U(() => [p(wM, {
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
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), EM = {
	key: 0,
	class: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block"
}, DM = {
	key: 1,
	class: "text-sm text-muted-foreground mt-2"
}, OM = /* @__PURE__ */ h({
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
		let n = V(e, "modelValue"), r = e, i = t, a = o({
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
		function s() {
			r.mode === "object" && typeof n.value == "object" ? a.value = JSON.stringify(n.value, null, 2) : a.value = JSON.stringify(JSON.parse(a.value), null, 2);
		}
		function u() {
			s(), i("blur");
		}
		return N(s), (t, n) => (F(), l("div", null, [
			e.label ? (F(), l("label", EM, z(e.label), 1)) : c("", !0),
			p(nk, {
				modelValue: a.value,
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				class: A(["min-h-20 font-mono", e.textareaClass]),
				rows: e.rows || (e.mode === "object" ? 6 : 3),
				onBlur: u
			}, null, 8, [
				"modelValue",
				"rows",
				"class"
			]),
			e.hint ? (F(), l("p", DM, z(e.hint), 1)) : c("", !0)
		]));
	}
}), kM = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(CO), { name: e.name }, {
			default: U(({ value: n, setValue: r }) => [p(B(yO), null, {
				default: U(() => [
					p(B(xO), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(B(gO), null, {
						default: U(() => [p(OM, O({
							mode: e.mode,
							"model-value": n
						}, t.$attrs, { "onUpdate:modelValue": r }), null, 16, [
							"mode",
							"model-value",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), AM = /* @__PURE__ */ h({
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
		return (t, n) => (F(), s(B(CO), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: U(({ componentField: n }) => [p(B(yO), null, {
				default: U(() => [
					p(B(xO), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(B(gO), null, {
						default: U(() => [p(Jj, O(t.$attrs, {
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
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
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
}), jM = { class: "flex gap-2" }, MM = /* @__PURE__ */ h({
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
		return (t, r) => (F(), s(B(CO), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ componentField: r }) => [p(B(yO), null, {
				default: U(() => [
					p(B(xO), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(B(gO), null, {
						default: U(() => [u("div", jM, [
							p(B(wO), O({
								type: e.type,
								placeholder: e.placeholder,
								disabled: e.disabled,
								autocomplete: e.autocomplete,
								readonly: e.readonly,
								autofocus: e.autofocus,
								step: e.step,
								class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
							}, r), null, 16, [
								"type",
								"placeholder",
								"disabled",
								"autocomplete",
								"readonly",
								"autofocus",
								"step"
							]),
							e.presets.length > 0 ? (F(), s(B(uO), { key: 0 }, {
								default: U(() => [p(B(pO), { "as-child": "" }, {
									default: U(() => [p(B(lD), {
										variant: "outline",
										size: "sm",
										type: "button",
										class: "h-10"
									}, {
										default: U(() => [p(WA, {
											name: "chevron-down",
											class: "w-4 h-4"
										})]),
										_: 1
									})]),
									_: 1
								}), p(B(dO), { align: "end" }, {
									default: U(() => [(F(!0), l(n, null, oe(e.presets, (e) => (F(), s(B(fO), {
										key: e.value,
										onClick: (t) => r.onChange(e.value)
									}, {
										default: U(() => [f(z(e.label), 1)]),
										_: 2
									}, 1032, ["onClick"]))), 128))]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)) : c("", !0),
							R(t.$slots, "append")
						])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), NM = { class: "flex flex-col gap-3" }, PM = { class: "flex items-center gap-2" }, FM = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, IM = /* @__PURE__ */ h({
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
		let t = V(e, "loading"), n = L(null);
		function r(e) {
			Array.isArray(e) ? n.value = e[0] || null : n.value = e;
		}
		function i(e) {
			n.value = null, e(null);
		}
		return (a, o) => (F(), s(B(CO), { name: e.name }, {
			default: U(({ value: d, setValue: m }) => [p(B(yO), null, {
				default: U(() => [
					p(B(xO), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(B(gO), null, {
						default: U(() => [u("div", NM, [p(mM, {
							loading: t.value,
							"onUpdate:loading": o[0] ||= (e) => t.value = e,
							"file-id": d,
							purpose: e.purpose,
							folder: e.folder,
							"max-size": e.maxSize,
							disabled: e.disabled,
							public: e.public,
							mimetypes: e.mimetypes,
							"onUpdate:fileId": m,
							onUploaded: r
						}, {
							default: U(({ handle: t, loading: n }) => [u("div", PM, [p(pj, {
								type: "button",
								variant: "outline",
								loading: n,
								disabled: e.disabled,
								onClick: t
							}, {
								default: U(() => [p(WA, {
									name: "Upload",
									class: "size-4 mr-2"
								}), f(" " + z(d ? a.$t("Replace") : a.$t("Upload")), 1)]),
								_: 2
							}, 1032, [
								"loading",
								"disabled",
								"onClick"
							]), d ? (F(), s(pj, {
								key: 0,
								type: "button",
								variant: "destructive",
								disabled: e.disabled,
								onClick: (e) => i(m)
							}, {
								default: U(() => [p(WA, {
									name: "X",
									class: "size-4 mr-2"
								}), f(" " + z(a.$t("Clear")), 1)]),
								_: 1
							}, 8, ["disabled", "onClick"])) : c("", !0)])]),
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
						]), d ? (F(), l("p", FM, z(a.$t("Selected file :0", [n.value?.client_name || d])), 1)) : c("", !0)])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(B(vO), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(B(SO))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), LM = ["name"], RM = /* @__PURE__ */ h({
	__name: "FormHiddenField",
	props: { name: {
		type: String,
		required: !0
	} },
	setup(e) {
		return (t, n) => (F(), l("input", {
			class: "hidden",
			name: e.name
		}, null, 8, LM));
	}
}), zM = {
	key: 1,
	class: "text-destructive"
}, BM = /* @__PURE__ */ h({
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
		let t = e, n = ue(null), r = ue({}), i = {
			"text-field": MM,
			textarea: Yj,
			select: Xj,
			autocomplete: cM,
			switch: uM,
			"file-upload": IM,
			"image-upload": vM,
			"color-picker": yM,
			"string-list-input": TM,
			"json-input": kM,
			"date-picker": AM,
			hidden: RM
		};
		async function a() {
			let { component: e, ...a } = t.field, o = null;
			typeof e == "string" && i[e] && (o = i[e]), typeof e == "function" && (o = e()), o ? (r.value = {
				name: t.name,
				...a
			}, n.value = o) : console.error(`Component ${e} not found`);
		}
		return N(a), (e, i) => n.value ? (F(), s(ce(n.value), j(O({ key: 0 }, r.value)), null, 16)) : (F(), l("div", zM, z(e.$t("Error rendering field")) + ": " + z(t.field.component), 1));
	}
}), VM = /* @__PURE__ */ h({
	__name: "FormAutoFieldList",
	props: { fields: {
		type: Object,
		default: () => ({})
	} },
	setup(e) {
		return (t, r) => (F(!0), l(n, null, oe(e.fields, (e, t) => (F(), s(BM, {
			key: t,
			name: t,
			field: e
		}, null, 8, ["name", "field"]))), 128));
	}
}), HM = {
	key: 0,
	class: "mb-2 text-sm text-red-600"
}, UM = /* @__PURE__ */ h({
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
			default: () => Wy.create((e) => e.record(e.string(), e.any()))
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
	setup(e, { expose: t, emit: r }) {
		let i = e, a = r, d = L(!1), m = V(e, "open"), { handleSubmit: h, errors: g, values: _, resetForm: v, setFieldValue: y } = yt({
			validationSchema: a2(i.schema),
			initialValues: i.values
		}), b = o(() => {
			let e = {};
			for (let [t, n] of Object.entries(i.fields)) e[t] = typeof n == "function" ? n(_) : n;
			return e;
		}), x = o(() => {
			let e = {};
			for (let [t, n] of Object.entries(g.value)) i.fields[t] || (e[t] = n);
			return e;
		});
		function S(e) {
			return typeof i.fetch == "function" ? i.fetch(e) : ku.fetch(i.fetch, {
				method: i.method || i.fetchMethod,
				data: e
			});
		}
		let C = h(async (e) => {
			if (!i.fetch && !i.handle) {
				m.value = !1;
				return;
			}
			d.value = !0;
			let [t, n] = await Tu(() => i.handle ? i.handle(e) : S(e));
			t ? (d.value = !1, console.error(t)) : (i.toastOnSuccess && Du.success(i.toastOnSuccess), await new Promise((e) => setTimeout(e, 1e3)), m.value = !1, d.value = !1, v(), a("submit", n));
		});
		return H(m, () => {
			m.value && v({ values: i.values });
		}), t({ setFieldValue: y }), (t, r) => (F(), s(rk, null, {
			fallback: U(() => [R(t.$slots, "default")]),
			default: U(() => [p(B(QD), {
				open: m.value,
				"onUpdate:open": r[1] ||= (e) => m.value = e
			}, {
				default: U(() => [t.$slots.default ? (F(), s(B(aO), { key: 0 }, {
					default: U(() => [R(t.$slots, "default")]),
					_: 3
				})) : c("", !0), p(B(eO), null, {
					default: U(() => [p(B(rO), null, {
						default: U(() => [p(B(iO), null, {
							default: U(() => [f(z(e.title), 1)]),
							_: 1
						}), p(B(tO), null, {
							default: U(() => [f(z(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), u("form", {
						class: "space-y-4 py-2",
						onSubmit: r[0] ||= De((...e) => B(C) && B(C)(...e), ["prevent"])
					}, [
						p(VM, { fields: b.value }, null, 8, ["fields"]),
						Object.keys(x.value).length ? (F(), l("div", HM, [(F(!0), l(n, null, oe(x.value, (e, t) => (F(), l("div", { key: t }, z(e), 1))), 128))])) : c("", !0),
						p(B(nO), null, {
							default: U(() => [p(pj, {
								type: "submit",
								class: "w-full",
								loading: d.value
							}, {
								default: U(() => [f(z(e.submitText), 1)]),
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
}), WM = /* @__PURE__ */ h({
	__name: "PageSubtitle",
	props: { tag: {
		type: String,
		default: "h2"
	} },
	setup(e) {
		return (t, n) => (F(), s(ce(e.tag), { class: "text-muted-foreground text-base" }, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}));
	}
}), GM = /* @__PURE__ */ h({
	__name: "PageTitle",
	props: { tag: {
		type: String,
		default: "h1"
	} },
	setup(e) {
		return (t, n) => (F(), s(ce(e.tag), { class: "text-2xl font-bold" }, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}));
	}
}), KM = /* @__PURE__ */ h({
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
			if (typeof n.fetch == "string" && ([e, t] = await ku.try(n.fetch, { method: n.fetchMethod })), typeof n.fetch == "function") {
				let r = n.fetch;
				[e, t] = await Tu(() => r());
			}
			e ? r.value = !1 : setTimeout(() => {
				r.value = !1, n.toastOnSuccess && Du.success(n.toastOnSuccess), i("fetched", t);
			}, 500);
		}
		function o() {
			if (n.fetch) return a();
			i("confirm");
		}
		return (t, n) => (F(), s(rk, null, {
			fallback: U(() => [p(pj, O(t.$attrs, { loading: r.value }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["loading"])]),
			default: U(() => [p(B(cD), null, {
				default: U(() => [p(B(vD), { "as-child": "" }, {
					default: U(() => [p(pj, O(t.$attrs, { loading: r.value }), {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 16, ["loading"])]),
					_: 3
				}), p(B(pD), null, {
					default: U(() => [p(B(gD), null, {
						default: U(() => [p(B(_D), null, {
							default: U(() => [f(z(e.title), 1)]),
							_: 1
						}), p(B(mD), null, {
							default: U(() => [f(z(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), p(B(hD), null, {
						default: U(() => [p(B(fD), { disabled: r.value }, {
							default: U(() => [f(z(t.$t("Cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), p(B(dD), {
							disabled: r.value,
							onClick: o
						}, {
							default: U(() => [f(z(t.$t("Confirm")), 1)]),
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
}), qM = class {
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
}, JM = class {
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
			if (!a) throw new qy(r);
			let [o, s] = await Tu(() => a(e, ...i));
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
}, YM = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new JM(), this.components = new qM();
	}
};
ki.proxy(YM);
var XM = { class: "flex items-center" }, ZM = { class: "flex-1" }, QM = /* @__PURE__ */ h({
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
		let t = e, r = V(e, "selected"), i = V(e, "loading"), a = V(e, "rows"), d = V(e, "columns"), m = V(e, "orderBy"), h = V(e, "orderDirection"), g = o(() => d.value.map((e, t) => ({
			id: e.id || String(t),
			...e
		}))), _ = o(() => a.value.map((e) => {
			let t = { _raw: e };
			for (let n of g.value) t[n.id] = v(e, n);
			return t;
		}));
		function v(e, t) {
			return typeof t.field == "function" ? t.field(e) : vs(e, t.field);
		}
		function y(e) {
			if (!t.itemKey) return;
			let n = vs(e, t.itemKey);
			if (n) return r.value.includes(n);
		}
		function b(e) {
			if (!t.itemKey) return;
			let n = vs(e, t.itemKey);
			if (!n) return;
			if (!r.value.includes(n)) {
				r.value.push(n);
				return;
			}
			let i = r.value.indexOf(n);
			r.value.splice(i, 1);
		}
		function x() {
			return Array.isArray(m.value) ? m.value : m.value ? [m.value] : [];
		}
		function S() {
			return Array.isArray(h.value) ? h.value : h.value ? [h.value] : [];
		}
		function C(e) {
			if (t.disableSort || e.sortable === !1) return;
			let n = x(), r = S(), i = n.indexOf(e.id);
			i !== -1 && r[i] === "desc" ? (n.splice(i, 1), r.splice(i, 1)) : i === -1 ? (n.push(e.id), r.push("asc")) : r[i] = "desc", m.value = n, h.value = r;
		}
		function w(e) {
			return x().includes(e.id);
		}
		function T(e) {
			let t = x(), n = S(), r = t.indexOf(e.id);
			return r !== -1 && n[r] === "desc";
		}
		return (r, a) => (F(), s(B(KO), { "wrapper-class": B($)("border rounded-lg", t.class, i.value ? "opacity-50 pointer-events-none" : "") }, {
			default: U(() => [p(B(ZO), null, {
				default: U(() => [p(B(YO), null, {
					default: U(() => [e.enableSelection ? (F(), s(B(XO), {
						key: 0,
						class: "w-[50px]"
					})) : c("", !0), (F(!0), l(n, null, oe(g.value, (t, n) => (F(), s(B(XO), {
						key: n,
						class: A(["group", B($)(!e.disableSort && t.sortable !== !1 ? "cursor-pointer select-none" : "", t.class)]),
						onClick: (e) => C(t)
					}, {
						default: U(() => [u("div", XM, [u("div", ZM, [R(r.$slots, `column-${t.id}`, { column: t }, () => [f(z(t.label), 1)])]), !e.disableSort && t.sortable !== !1 ? (F(), s(B(JE), {
							key: 0,
							size: 12,
							class: A([w(t) ? "" : "opacity-0 group-hover:opacity-100", T(t) ? "rotate-180" : ""])
						}, null, 8, ["class"])) : c("", !0)])]),
						_: 2
					}, 1032, ["class", "onClick"]))), 128))]),
					_: 3
				})]),
				_: 3
			}), p(B(qO), null, {
				default: U(() => [_.value.length === 0 ? (F(), s(B(YO), { key: 0 }, {
					default: U(() => [p(B(JO), {
						colspan: g.value.length + +!!e.enableSelection,
						class: "text-center py-4"
					}, {
						default: U(() => [f(z(r.$t("No data")), 1)]),
						_: 1
					}, 8, ["colspan"])]),
					_: 1
				})) : c("", !0), (F(!0), l(n, null, oe(_.value, (t, i) => (F(), s(B(YO), { key: i }, {
					default: U(() => [e.enableSelection ? (F(), s(B(JO), {
						key: 0,
						class: "w-[50px]"
					}, {
						default: U(() => [p(HD, {
							"model-value": y(t),
							"onUpdate:modelValue": (e) => b(t)
						}, null, 8, ["model-value", "onUpdate:modelValue"])]),
						_: 2
					}, 1024)) : c("", !0), (F(!0), l(n, null, oe(g.value, (e, n) => (F(), s(B(JO), {
						key: n,
						class: A(e.class)
					}, {
						default: U(() => [R(r.$slots, `row-${e.id}`, {
							row: t._raw,
							column: e
						}, () => [f(z(t[e.id]), 1)])]),
						_: 2
					}, 1032, ["class"]))), 128))]),
					_: 2
				}, 1024))), 128))]),
				_: 3
			})]),
			_: 3
		}, 8, ["wrapper-class"]));
	}
}), $M = ["rel", "href"], eN = /* @__PURE__ */ h({
	__name: "ZShadowRenderContent",
	props: { link: {
		type: [Object, Array],
		default: () => []
	} },
	setup(e) {
		let t = e, r = o(() => Array.isArray(t.link) ? t.link : [t.link]);
		return (e, t) => (F(), l(n, null, [(F(!0), l(n, null, oe(r.value, (e) => (F(), l("link", {
			key: e.id || e.href,
			rel: e.rel,
			href: e.href
		}, null, 8, $M))), 128)), R(e.$slots, "default")], 64));
	}
}), tN = {
	key: 0,
	shadowrootmode: "open"
}, nN = { "data-shadow-container": "" }, rN = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "ZShadowRender",
	props: { link: {
		type: [Object, Array],
		default: () => []
	} },
	setup(e) {
		let t = e, n = L(), i = L(), a = L(!1);
		return N(() => {
			if (!n.value) return;
			let e = n.value.shadowRoot ?? n.value.attachShadow({ mode: "open" }), t = e.querySelector("[data-shadow-container]");
			t ? t.innerHTML = "" : (t = document.createElement("div"), t.setAttribute("data-shadow-container", ""), e.appendChild(t)), i.value = t, a.value = !0, ie("portal:to", i);
		}), (e, o) => (F(), l("div", {
			ref_key: "host",
			ref: n,
			"data-shadow-host": "",
			"data-allow-mismatch": "children"
		}, [a.value ? c("", !0) : (F(), l("html-template", tN, [u("div", nN, [p(eN, { link: t.link }, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["link"])])])), a.value ? (F(), s(r, {
			key: 1,
			to: i.value
		}, [p(eN, { link: t.link }, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["link"])], 8, ["to"])) : c("", !0)], 512));
	}
}), iN = Ye.v;
function aN() {
	return iN.object({
		log_level: iN.optional(iN.picklist(He.LEVELS), "info"),
		pallet: iN.optional(iN.string())
	});
}
// src/client/pages/config.vue?vue&type=script&setup=true&lang.ts
var oN = { class: "mb-6 flex" }, sN = { class: "flex-1" }, cN = { class: "flex justify-end gap-2" }, lN = /*@__PURE__*/ h({
	__name: "config",
	setup(e) {
		let t = L(!1), n = L(!1), r = L([]), i = He.LEVELS.map((e) => ({
			value: e,
			label: $t(e)
		})), a = o(() => r.value.map((e) => ({
			value: e.id,
			label: e.name || e.id
		}))), { handleSubmit: s, resetForm: c, values: d, errorBag: m } = tt(aN());
		async function h() {
			t.value = !0;
			let [e, n] = await rt.try("/api/design/config"), [i, a] = await rt.try("/api/design/pallets");
			e || c({ values: n }), i || (r.value = a), t.value = !1;
		}
		async function g() {
			n.value = !0;
			let [e] = await rt.try("/api/design/config", {
				method: "PUT",
				data: d
			});
			e || Qe.success($t("Updated successfully")), n.value = !1;
		}
		let _ = s(g, () => et(m));
		return N(h), (e, r) => (F(), l("form", {
			class: "flex flex-col gap-6",
			onSubmit: r[0] ||= De((...e) => B(_) && B(_)(...e), ["prevent"])
		}, [u("div", oN, [u("div", sN, [p(B(GM), null, {
			default: U(() => [f(z(e.$t("Design config")), 1)]),
			_: 1
		}), p(B(WM), null, {
			default: U(() => [f(z(e.$t("Configure the design plugin")), 1)]),
			_: 1
		})]), u("div", cN, [p(B(KA), {
			variant: "outline",
			disabled: t.value,
			onClick: h
		}, {
			default: U(() => [f(z(e.$t("Reload")), 1)]),
			_: 1
		}, 8, ["disabled"]), p(B(KA), {
			type: "submit",
			loading: n.value,
			disabled: t.value
		}, {
			default: U(() => [f(z(e.$t("Save")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])])]), p(B(ID), null, {
			default: U(() => [p(B(BD), null, {
				default: U(() => [p(B(VD), null, {
					default: U(() => [f(z(e.$t("General")), 1)]),
					_: 1
				}), p(B(RD), null, {
					default: U(() => [f(z(e.$t("General design plugin configuration")), 1)]),
					_: 1
				})]),
				_: 1
			}), p(B(LD), { class: "space-y-4" }, {
				default: U(() => [p(B(Xj), {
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
				]), p(B(Xj), {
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
}), uN = /* @__PURE__ */ Dt({ default: () => dN }), dN = lN, fN = Ye.v, pN = fN.object({
	id: fN.string(),
	src: fN.string(),
	weight: fN.number(),
	style: fN.string(),
	format: fN.string()
}), mN = fN.pipe(fN.union([fN.picklist(["anonymous", "use-credentials"]), fN.boolean()]), fN.transform((e) => typeof e == "boolean" ? e ? "anonymous" : void 0 : e)), hN = fN.looseObject({
	id: fN.string(),
	rel: fN.picklist(["stylesheet", "preconnect"]),
	href: fN.string(),
	crossorigin: fN.optional(mN)
});
function gN() {
	return fN.object({
		id: fN.string(),
		source: fN.optional(fN.string(), "unknown"),
		name: fN.string(),
		description: fN.optional(fN.string(), ""),
		enabled: fN.optional(fN.boolean(), !1),
		face: fN.optional(fN.extras.array(pN), []),
		link: fN.optional(fN.extras.array(hN), []),
		context: fN.optional(fN.extras.array(fN.string()), [])
	});
}
// src/client/components/FontFaces.vue?vue&type=script&setup=true&lang.ts
var _N = { class: "flex-1" }, vN = {
	key: 0,
	class: "flex items-center justify-end gap-2"
}, yN = /* @__PURE__ */ h({
	__name: "FontFaces",
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let t = V(e, "font"), n = L(!1), r = L([]), i = o(() => t.value.source === "user"), a = o(() => t.value.face ?? []), d = Ke({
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
		}), m = Ye.create((e) => e.object({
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
			let [s] = await rt.try("/api/design/fonts", {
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
		return (e, t) => (F(), s(B(ID), null, {
			default: U(() => [p(B(BD), { class: "flex items-center" }, {
				default: U(() => [u("div", _N, [p(B(VD), null, {
					default: U(() => [f(z(e.$t("Faces")), 1)]),
					_: 1
				}), p(B(RD), null, {
					default: U(() => [f(z(e.$t("Font face definitions")), 1)]),
					_: 1
				})]), i.value ? (F(), s(B(UM), {
					key: 0,
					fields: B(d),
					schema: B(m),
					title: e.$t("Add face"),
					description: e.$t("Add a font face definition"),
					handle: (e) => g(e)
				}, {
					default: U(() => [p(B(KA), { loading: n.value }, {
						default: U(() => [f(z(e.$t("Add new")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				}, 8, [
					"fields",
					"schema",
					"title",
					"description",
					"handle"
				])) : c("", !0)]),
				_: 1
			}), p(B(LD), null, {
				default: U(() => [p(B(Vj), {
					rows: a.value,
					columns: B(h),
					"hide-pagination": ""
				}, {
					"row-actions": U(({ row: t }) => [i.value ? (F(), l("div", vN, [p(B(UM), {
						fields: B(d),
						schema: B(m),
						values: t,
						title: e.$t("Edit face"),
						description: e.$t("Update the font face definition"),
						handle: (e) => g(e, t)
					}, {
						default: U(() => [p(B(KA), {
							variant: "ghost",
							size: "icon"
						}, {
							default: U(() => [p(B(WA), { name: "Edit" })]),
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
					]), p(B(KM), {
						variant: "ghost",
						size: "icon",
						loading: r.value.includes(t.id),
						onConfirm: (e) => _(t)
					}, {
						default: U(() => [p(B(WA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])])) : c("", !0)]),
					_: 1
				}, 8, ["rows", "columns"])]),
				_: 1
			})]),
			_: 1
		}));
	}
}), bN = /* @__PURE__ */ h({
	__name: "FontContext",
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let t = V(e, "font"), n = o(() => t.value.source === "user"), r = L(!1), i = L(!1), a = Ye.create((e) => e.object({ context: e.extras.array(e.string()) })), { handleSubmit: u, setValues: d } = tt(a);
		async function m() {
			r.value = !0;
			let [e, n] = await rt.try(`/api/design/fonts/${t.value.id}/context`);
			e || d(n), r.value = !1;
		}
		let h = u(async (e) => {
			i.value = !0;
			let [n] = await rt.try(`/api/design/fonts/${t.value.id}/context`, {
				method: "POST",
				data: e
			});
			n ? i.value = !1 : (Qe.success($t("Saved successfully")), await _i(500), i.value = !1, d(e));
		});
		return N(m), (e, t) => (F(), l("form", { onSubmit: t[0] ||= De((...e) => B(h) && B(h)(...e), ["prevent"]) }, [p(B(ID), null, {
			default: U(() => [
				p(B(BD), null, {
					default: U(() => [p(B(VD), null, {
						default: U(() => [f(z(e.$t("Context")), 1)]),
						_: 1
					}), p(B(RD), null, {
						default: U(() => [f(z(e.$t("Font context values")), 1)]),
						_: 1
					})]),
					_: 1
				}),
				p(B(LD), null, {
					default: U(() => [p(B(TM), {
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
				n.value ? (F(), s(B(zD), {
					key: 0,
					class: "flex justify-end"
				}, {
					default: U(() => [p(B(KA), {
						type: "submit",
						loading: i.value,
						disabled: r.value
					}, {
						default: U(() => [f(z(e.$t("Save")), 1)]),
						_: 1
					}, 8, ["loading", "disabled"])]),
					_: 1
				})) : c("", !0)
			]),
			_: 1
		})], 32));
	}
}), xN = { class: "flex-1" }, SN = {
	key: 0,
	class: "flex items-center justify-end gap-2"
}, CN = /* @__PURE__ */ h({
	__name: "FontLinks",
	props: {
		font: { required: !0 },
		fontModifiers: {}
	},
	emits: ["update:font"],
	setup(e) {
		let t = V(e, "font"), n = L(!1), r = L([]), i = o(() => t.value.source === "user"), a = o(() => t.value.link ?? []), d = Ke({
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
		}), m = Ye.create((e) => e.object({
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
			let [s] = await rt.try("/api/design/fonts", {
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
		return (e, t) => (F(), s(B(ID), null, {
			default: U(() => [p(B(BD), { class: "flex items-center" }, {
				default: U(() => [u("div", xN, [p(B(VD), null, {
					default: U(() => [f(z(e.$t("Links")), 1)]),
					_: 1
				}), p(B(RD), null, {
					default: U(() => [f(z(e.$t("Font resource links")), 1)]),
					_: 1
				})]), i.value ? (F(), s(B(UM), {
					key: 0,
					fields: B(d),
					schema: B(m),
					title: e.$t("Add link"),
					description: e.$t("Add a font resource link"),
					handle: (e) => g(e)
				}, {
					default: U(() => [p(B(KA), { loading: n.value }, {
						default: U(() => [f(z(e.$t("Add new")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				}, 8, [
					"fields",
					"schema",
					"title",
					"description",
					"handle"
				])) : c("", !0)]),
				_: 1
			}), p(B(LD), null, {
				default: U(() => [p(B(Vj), {
					rows: a.value,
					columns: B(h),
					"hide-pagination": ""
				}, {
					"row-actions": U(({ row: t }) => [i.value ? (F(), l("div", SN, [p(B(UM), {
						fields: B(d),
						schema: B(m),
						values: t,
						title: e.$t("Edit link"),
						description: e.$t("Update the font resource link"),
						handle: (e) => g(e, t)
					}, {
						default: U(() => [p(B(KA), {
							variant: "ghost",
							size: "icon"
						}, {
							default: U(() => [p(B(WA), { name: "Edit" })]),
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
					]), p(B(KM), {
						variant: "ghost",
						size: "icon",
						loading: r.value.includes(t.href),
						onConfirm: (e) => _(t)
					}, {
						default: U(() => [p(B(WA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])])) : c("", !0)]),
					_: 1
				}, 8, ["rows", "columns"])]),
				_: 1
			})]),
			_: 1
		}));
	}
}), wN = { class: "w-full flex items-center justify-between" }, TN = { class: "w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6" }, EN = { class: "w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6" }, DN = /*@__PURE__*/ h({
	__name: "[id]",
	setup(e) {
		let t = Ue(), n = at(), r = Ge("tab", "links"), i = L(), a = L(!1), d = L(!1), m = o(() => i.value?.source === "user"), { handleSubmit: h, setValues: g } = tt(Ye.create((e) => e.object({
			name: e.string(),
			description: e.optional(e.string(), "")
		})));
		async function _() {
			a.value = !0;
			let [e, r] = await rt.try("/api/design/fonts");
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
			if (!i.value || !m.value) return;
			d.value = !0;
			let [t] = await rt.try("/api/design/fonts", {
				method: "PUT",
				data: {
					...i.value,
					...e,
					source: void 0
				}
			});
			d.value = !1, t || await _();
		});
		return N(_), (e, t) => i.value ? (F(), l("form", {
			key: 0,
			class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4",
			onSubmit: t[4] ||= De((...e) => B(v) && B(v)(...e), ["prevent"])
		}, [
			u("div", wN, [u("div", null, [p(B(GM), null, {
				default: U(() => [f(z(i.value.name || i.value.id), 1)]),
				_: 1
			}), p(B(WM), null, {
				default: U(() => [f(z(e.$t("Manage font details, links, faces, and context")), 1)]),
				_: 1
			})])]),
			u("div", TN, [p(B(ID), null, {
				default: U(() => [
					p(B(BD), null, {
						default: U(() => [p(B(VD), null, {
							default: U(() => [f(z(e.$t("Details")), 1)]),
							_: 1
						}), p(B(RD), null, {
							default: U(() => [f(z(e.$t("Font information")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					p(B(LD), { class: "space-y-4" }, {
						default: U(() => [
							p(B(XA), {
								label: e.$t("ID"),
								"model-value": i.value.id,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							p(B(XA), {
								label: e.$t("Source"),
								"model-value": i.value.source,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							p(B(MM), {
								name: "name",
								label: e.$t("Name"),
								readonly: !m.value
							}, null, 8, ["label", "readonly"]),
							p(B(MM), {
								name: "description",
								label: e.$t("Description"),
								readonly: !m.value
							}, null, 8, ["label", "readonly"])
						]),
						_: 1
					}),
					m.value ? (F(), s(B(zD), {
						key: 0,
						class: "flex justify-end"
					}, {
						default: U(() => [p(B(KA), {
							type: "submit",
							loading: d.value
						}, {
							default: U(() => [f(z(e.$t("Save")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})) : c("", !0)
				]),
				_: 1
			})]),
			u("div", EN, [p(B(QO), {
				modelValue: B(r),
				"onUpdate:modelValue": t[3] ||= (e) => C(r) ? r.value = e : null,
				class: "w-full"
			}, {
				default: U(() => [
					p(B(ek), null, {
						default: U(() => [
							p(B(tk), { value: "links" }, {
								default: U(() => [f(z(e.$t("Links")), 1)]),
								_: 1
							}),
							p(B(tk), { value: "faces" }, {
								default: U(() => [f(z(e.$t("Faces")), 1)]),
								_: 1
							}),
							p(B(tk), { value: "context" }, {
								default: U(() => [f(z(e.$t("Context")), 1)]),
								_: 1
							})
						]),
						_: 1
					}),
					p(B($O), { value: "links" }, {
						default: U(() => [p(CN, {
							font: i.value,
							"onUpdate:font": t[0] ||= (e) => i.value = e
						}, null, 8, ["font"])]),
						_: 1
					}),
					p(B($O), { value: "faces" }, {
						default: U(() => [p(yN, {
							font: i.value,
							"onUpdate:font": t[1] ||= (e) => i.value = e
						}, null, 8, ["font"])]),
						_: 1
					}),
					p(B($O), { value: "context" }, {
						default: U(() => [p(bN, {
							font: i.value,
							"onUpdate:font": t[2] ||= (e) => i.value = e
						}, null, 8, ["font"])]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["modelValue"])])
		], 32)) : a.value ? (F(), s(B(ID), {
			key: 1,
			class: "p-6 text-sm text-muted-foreground"
		}, {
			default: U(() => [f(z(e.$t("Loading...")), 1)]),
			_: 1
		})) : c("", !0);
	}
}), ON = /* @__PURE__ */ Dt({ default: () => kN }), kN = DN, AN = { class: "mb-6 flex" }, jN = { class: "flex-1" }, MN = { class: "flex items-center gap-2" }, NN = { class: "flex items-center justify-end gap-2" }, PN = /*@__PURE__*/ h({
	__name: "index",
	setup(e) {
		let t = L([]), r = L(!1), i = L([]), a = L([]), d = L(!1), m = Ke({
			id: { component: "hidden" },
			name: {
				component: "text-field",
				label: $t("Name")
			},
			description: {
				component: "text-field",
				label: $t("Description")
			}
		}), h = Ke({ name: {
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
		]), v = o(() => [...t.value].sort((e, t) => e.name.localeCompare(t.name)));
		async function y() {
			r.value = !0;
			let [e, n] = await rt.try("/api/design/fonts");
			e || (t.value = n), r.value = !1;
		}
		async function b(e) {
			let [t] = await rt.try("/api/design/fonts", {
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
			let [t] = await rt.try(`/api/design/fonts/${encodeURIComponent(e)}`, { method: "DELETE" });
			i.value = i.value.filter((t) => t !== e), t || await y();
		}
		async function C(e) {
			a.value.push(e);
			let [n, r] = await rt.try(`/api/design/fonts/${encodeURIComponent(e)}/toggle`, { method: "POST" });
			if (a.value = a.value.filter((t) => t !== e), !n) {
				let n = t.value.find((t) => t.id === e);
				n && (n.enabled = r.enabled);
			}
		}
		return N(y), (e, t) => (F(), l(n, null, [u("div", AN, [u("div", jN, [p(B(GM), null, {
			default: U(() => [f(z(e.$t("Fonts")), 1)]),
			_: 1
		}), p(B(WM), null, {
			default: U(() => [f(z(e.$t("Manage design fonts")), 1)]),
			_: 1
		})]), u("div", MN, [
			p(B(UM), {
				fields: B(m),
				schema: B(gN)(),
				values: { id: "" },
				title: e.$t("Add new font"),
				description: e.$t("Create a design font"),
				handle: b
			}, {
				default: U(() => [p(B(KA), null, {
					default: U(() => [f(z(e.$t("Add new")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"fields",
				"schema",
				"title",
				"description"
			]),
			p(B(uO), null, {
				default: U(() => [p(B(pO), { "as-child": "" }, {
					default: U(() => [p(B(KA), {
						variant: "outline",
						size: "icon"
					}, {
						default: U(() => [p(B(WA), { name: "MoreVertical" })]),
						_: 1
					})]),
					_: 1
				}), p(B(dO), { align: "end" }, {
					default: U(() => [p(B(fO), { onSelect: t[0] ||= (e) => d.value = !0 }, {
						default: U(() => [f(z(e.$t("Add Google Font")), 1)]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}),
			p(B(UM), {
				open: d.value,
				"onUpdate:open": t[1] ||= (e) => d.value = e,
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
		])]), p(B(QM), {
			loading: r.value,
			"onUpdate:loading": t[2] ||= (e) => r.value = e,
			rows: v.value,
			columns: B(_),
			"hide-pagination": ""
		}, {
			"row-enabled": U(({ row: t }) => [p(B(GO), {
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
			"row-actions": U(({ row: e }) => [u("div", NN, [p(B(KA), {
				variant: "ghost",
				size: "icon",
				to: `/admin/design/fonts/${e.id}`
			}, {
				default: U(() => [p(B(WA), { name: e.source === "user" ? "Edit" : "Edit2" }, null, 8, ["name"])]),
				_: 2
			}, 1032, ["to"]), e.source === "user" ? (F(), s(B(KM), {
				key: 0,
				variant: "ghost",
				size: "icon",
				loading: i.value.includes(e.id),
				onConfirm: (t) => S(e.id)
			}, {
				default: U(() => [p(B(WA), { name: "Trash2" })]),
				_: 1
			}, 8, ["loading", "onConfirm"])) : c("", !0)])]),
			_: 1
		}, 8, [
			"loading",
			"rows",
			"columns"
		])], 64));
	}
}), FN = /* @__PURE__ */ Dt({ default: () => IN }), IN = PN, LN = Ye.v, RN = LN.looseObject({
	type: LN.picklist(["string", "select"]),
	label: LN.optional(LN.string()),
	description: LN.optional(LN.string()),
	default: LN.optional(LN.string())
});
function zN() {
	return LN.object({
		id: LN.string(),
		source: LN.optional(LN.string()),
		name: LN.optional(LN.string()),
		tokens: LN.optional(LN.record(LN.string(), LN.string()), {}),
		options: LN.optional(LN.record(LN.string(), RN), {}),
		config: LN.optional(LN.record(LN.string(), LN.any()), {})
	});
}
zN.create = () => Ye.create((e) => e.object({
	id: e.string(),
	name: e.optional(e.string())
})), zN.update = () => Ye.create((e) => e.object({ name: e.optional(e.string()) }));
// src/client/components/PalletOptions.vue?vue&type=script&setup=true&lang.ts
var BN = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, VN = /* @__PURE__ */ h({
	__name: "PalletOptions",
	props: {
		pallet: { required: !0 },
		palletModifiers: {}
	},
	emits: ["update:pallet"],
	setup(e) {
		let t = V(e, "pallet"), n = L(!1), r = Ye.create((e) => e.record(e.string(), e.any())), { handleSubmit: i, setValues: a } = tt(r), d = o(() => Object.fromEntries(Object.entries(t.value.options).map(([e, t]) => [e, {
			component: t.type === "select" ? "select" : "text-field",
			label: t.label || e,
			hint: t.description,
			options: t.options || []
		}])));
		function m() {
			return Object.fromEntries(Object.entries(t.value.options).map(([e, n]) => [e, t.value.config?.[e] ?? n.default ?? ""]));
		}
		async function h(e) {
			n.value = !0;
			let [r] = await rt.try("/api/design/pallets/options", {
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
			a(m());
		}, { immediate: !0 });
		let g = i(h);
		return (e, t) => (F(), s(B(ID), null, {
			default: U(() => [p(B(BD), null, {
				default: U(() => [p(B(VD), null, {
					default: U(() => [f(z(e.$t("Options")), 1)]),
					_: 1
				}), p(B(RD), null, {
					default: U(() => [f(z(e.$t("Configure pallet options")), 1)]),
					_: 1
				})]),
				_: 1
			}), u("form", { onSubmit: t[0] ||= De((...e) => B(g) && B(g)(...e), ["prevent"]) }, [p(B(LD), { class: "space-y-4" }, {
				default: U(() => [p(B(VM), { fields: d.value }, null, 8, ["fields"]), Object.keys(d.value).length === 0 ? (F(), l("p", BN, z(e.$t("This pallet has no options.")), 1)) : c("", !0)]),
				_: 1
			}), Object.keys(d.value).length > 0 ? (F(), s(B(zD), {
				key: 0,
				class: "flex justify-end"
			}, {
				default: U(() => [p(B(KA), {
					type: "submit",
					loading: n.value
				}, {
					default: U(() => [f(z(e.$t("Save")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			})) : c("", !0)], 32)]),
			_: 1
		}));
	}
});
// src/shared/utils/parseToken.ts
function HN(e) {
	let [t] = e.split(":");
	return t;
}
function UN(e, t) {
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
var WN = { class: "flex items-center gap-2" }, GN = /* @__PURE__ */ h({
	__name: "TokenValue",
	props: {
		tokens: {},
		value: {}
	},
	setup(e) {
		let t = e, n = o(() => UN(t.tokens, t.value));
		return (e, r) => (F(), l("div", WN, [n.value.type === "color" ? (F(), l("span", {
			key: 0,
			class: "size-4 shrink-0 rounded border",
			style: M({ backgroundColor: n.value.value })
		}, null, 4)) : c("", !0), u("span", null, z(t.value), 1)]));
	}
}), KN = { class: "flex-1" }, qN = {
	key: 0,
	class: "flex items-center justify-end gap-2"
}, JN = /* @__PURE__ */ h({
	__name: "PalletTokens",
	props: {
		pallet: { required: !0 },
		palletModifiers: {}
	},
	emits: ["update:pallet"],
	setup(e) {
		let t = V(e, "pallet"), n = L(!1), r = L([]), i = o(() => t.value.source === "user"), a = o(() => Object.entries(t.value.tokens).map(([e, t]) => ({
			name: e,
			value: t
		}))), d = Ke({
			name: {
				component: "text-field",
				label: $t("Name")
			},
			value: {
				component: "text-field",
				label: $t("Value")
			}
		}), m = Ye.create((e) => e.object({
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
			let [r] = await rt.try("/api/design/pallets", {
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
		return (e, o) => (F(), s(B(ID), null, {
			default: U(() => [p(B(BD), { class: "flex items-center" }, {
				default: U(() => [u("div", KN, [p(B(VD), null, {
					default: U(() => [f(z(e.$t("Tokens")), 1)]),
					_: 1
				}), p(B(RD), null, {
					default: U(() => [f(z(e.$t("Pallet token values")), 1)]),
					_: 1
				})]), u("div", null, [i.value ? (F(), s(B(UM), {
					key: 0,
					fields: B(d),
					schema: B(m),
					title: e.$t("Add token"),
					description: e.$t("Add a token to this pallet"),
					handle: (e) => _(e)
				}, {
					default: U(() => [p(B(KA), { loading: n.value }, {
						default: U(() => [f(z(e.$t("Add new")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				}, 8, [
					"fields",
					"schema",
					"title",
					"description",
					"handle"
				])) : c("", !0)])]),
				_: 1
			}), p(B(LD), null, {
				default: U(() => [p(B(Vj), {
					rows: a.value,
					columns: B(h),
					"hide-pagination": ""
				}, {
					"row-value": U(({ row: e }) => [p(GN, {
						tokens: t.value.tokens,
						value: e.value
					}, null, 8, ["tokens", "value"])]),
					"row-actions": U(({ row: t }) => [i.value ? (F(), l("div", qN, [p(B(UM), {
						fields: B(d),
						schema: B(m),
						values: t,
						title: e.$t("Edit token"),
						description: e.$t("Update the token value"),
						handle: (e) => _(e, t.name)
					}, {
						default: U(() => [p(B(KA), {
							variant: "ghost",
							size: "icon"
						}, {
							default: U(() => [p(B(WA), { name: "Edit" })]),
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
					]), p(B(KM), {
						variant: "ghost",
						size: "icon",
						loading: r.value.includes(t.name),
						onConfirm: (e) => v(t.name)
					}, {
						default: U(() => [p(B(WA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])])) : c("", !0)]),
					_: 1
				}, 8, ["rows", "columns"])]),
				_: 1
			})]),
			_: 1
		}));
	}
}), YN = {
	key: 0,
	class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4"
}, XN = { class: "w-full flex items-center justify-between" }, ZN = { class: "w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6" }, QN = { class: "w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6" }, $N = /*@__PURE__*/ h({
	__name: "[id]",
	setup(e) {
		let t = Ue(), n = at(), r = Ge("tab", "tokens"), i = L(), a = L(!1), d = L(!1), { handleSubmit: m, setValues: h } = tt(zN.update()), g = o(() => i.value?.source === "user");
		async function _() {
			a.value = !0;
			let [e, r] = await rt.try("/api/design/pallets");
			if (e) {
				a.value = !1;
				return;
			}
			let o = r.find((e) => e.id === t.params.id);
			o ? (i.value = o, h({ name: o.name }), a.value = !1) : await n.replace("/admin/design/pallets");
		}
		async function v(e) {
			if (!i.value || !g.value) return;
			d.value = !0;
			let [t] = await rt.try("/api/design/pallets", {
				method: "PUT",
				data: {
					...i.value,
					...e,
					source: void 0
				}
			});
			d.value = !1, t || await _();
		}
		let y = m(async (e) => {
			i.value && await v({
				...i.value,
				...e
			});
		});
		return N(_), (e, t) => i.value ? (F(), l("div", YN, [
			u("div", XN, [u("div", null, [p(B(GM), null, {
				default: U(() => [f(z(i.value.name || i.value.id || e.$t("Pallet")), 1)]),
				_: 1
			}), p(B(WM), null, {
				default: U(() => [f(z(e.$t("Manage pallet details and tokens")), 1)]),
				_: 1
			})])]),
			u("div", ZN, [p(B(ID), null, {
				default: U(() => [p(B(BD), null, {
					default: U(() => [p(B(VD), null, {
						default: U(() => [f(z(e.$t("Details")), 1)]),
						_: 1
					}), p(B(RD), null, {
						default: U(() => [f(z(e.$t("Pallet information")), 1)]),
						_: 1
					})]),
					_: 1
				}), u("form", {
					class: "space-y-4",
					onSubmit: t[0] ||= De((...e) => B(y) && B(y)(...e), ["prevent"])
				}, [p(B(LD), { class: "space-y-4" }, {
					default: U(() => [
						p(B(XA), {
							label: e.$t("ID"),
							"model-value": i.value.id,
							readonly: !0
						}, null, 8, ["label", "model-value"]),
						p(B(XA), {
							label: e.$t("Source"),
							"model-value": i.value.source,
							readonly: !0
						}, null, 8, ["label", "model-value"]),
						p(B(MM), {
							name: "name",
							label: e.$t("Name"),
							readonly: !g.value
						}, null, 8, ["label", "readonly"])
					]),
					_: 1
				}), g.value ? (F(), s(B(zD), {
					key: 0,
					class: "flex justify-end"
				}, {
					default: U(() => [p(B(KA), {
						type: "submit",
						loading: d.value
					}, {
						default: U(() => [f(z(e.$t("Save")), 1)]),
						_: 1
					}, 8, ["loading"])]),
					_: 1
				})) : c("", !0)], 32)]),
				_: 1
			})]),
			u("div", QN, [p(B(QO), {
				modelValue: B(r),
				"onUpdate:modelValue": t[3] ||= (e) => C(r) ? r.value = e : null,
				class: "w-full"
			}, {
				default: U(() => [
					p(B(ek), null, {
						default: U(() => [p(B(tk), { value: "options" }, {
							default: U(() => [f(z(e.$t("Options")), 1)]),
							_: 1
						}), p(B(tk), { value: "tokens" }, {
							default: U(() => [f(z(e.$t("Tokens")), 1)]),
							_: 1
						})]),
						_: 1
					}),
					p(B($O), { value: "options" }, {
						default: U(() => [i.value ? (F(), s(VN, {
							key: 0,
							pallet: i.value,
							"onUpdate:pallet": t[1] ||= (e) => i.value = e
						}, null, 8, ["pallet"])) : c("", !0)]),
						_: 1
					}),
					p(B($O), { value: "tokens" }, {
						default: U(() => [i.value ? (F(), s(JN, {
							key: 0,
							pallet: i.value,
							"onUpdate:pallet": t[2] ||= (e) => i.value = e
						}, null, 8, ["pallet"])) : c("", !0)]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["modelValue"])])
		])) : a.value ? (F(), s(B(ID), {
			key: 1,
			class: "p-6 text-sm text-muted-foreground"
		}, {
			default: U(() => [f(z(e.$t("Loading...")), 1)]),
			_: 1
		})) : c("", !0);
	}
}), eP = /* @__PURE__ */ Dt({ default: () => tP }), tP = $N, nP = { class: "mb-6 flex" }, rP = { class: "flex-1" }, iP = { class: "flex items-center gap-2" }, aP = {
	key: 1,
	class: "flex flex-col gap-3"
}, oP = { class: "flex flex-col flex-1 gap-2" }, sP = { class: "min-w-0 flex-1 font-medium text-foreground" }, cP = { class: "flex gap-1.5" }, lP = ["title"], uP = { class: "flex shrink-0 items-center gap-2" }, dP = /*@__PURE__*/ h({
	__name: "index",
	setup(e) {
		let { response: t, refresh: r } = $e("/api/design/pallets", { default: () => [] }), i = L(""), a = L(!1), d = L([]), m = L(), h = it.get("design.pallet", null), g = [
			"primary",
			"secondary",
			"accent",
			"success",
			"warning",
			"info",
			"danger"
		], _ = Ke({
			id: {
				component: "text-field",
				label: $t("ID")
			},
			name: {
				component: "text-field",
				label: $t("Name")
			}
		}), v = o(() => {
			let e = i.value.trim().toLowerCase();
			return e ? t.value.filter((t) => t.id.toLowerCase().includes(e) || t.name?.toLowerCase().includes(e)) : t.value;
		});
		async function y(e) {
			let [t] = await rt.try("/api/design/pallets", {
				method: "PUT",
				data: e
			});
			if (t) throw t;
			await r();
		}
		async function b(e) {
			d.value.push(e);
			let [t] = await rt.try(`/api/design/pallets/${encodeURIComponent(e)}`, { method: "DELETE" });
			d.value = d.value.filter((t) => t !== e), t || await r();
		}
		async function x(e) {
			m.value = e;
			let [t] = await rt.try(`/api/design/pallets/${encodeURIComponent(e)}/activate`, { method: "POST" });
			t ? m.value = void 0 : window.location.reload();
		}
		return (e, t) => (F(), l(n, null, [u("div", nP, [u("div", rP, [p(B(GM), null, {
			default: U(() => [f(z(e.$t("Pallets")), 1)]),
			_: 1
		}), p(B(WM), null, {
			default: U(() => [f(z(e.$t("Manage design pallets")), 1)]),
			_: 1
		})]), u("div", iP, [p(B(XA), {
			modelValue: i.value,
			"onUpdate:modelValue": t[0] ||= (e) => i.value = e,
			class: "max-w-48",
			placeholder: e.$t("Search")
		}, null, 8, ["modelValue", "placeholder"]), p(B(UM), {
			fields: B(_),
			schema: B(zN).create(),
			title: e.$t("Add new pallet"),
			description: e.$t("Create a design pallet"),
			handle: y
		}, {
			default: U(() => [p(B(KA), null, {
				default: U(() => [f(z(e.$t("Add new")), 1)]),
				_: 1
			})]),
			_: 1
		}, 8, [
			"fields",
			"schema",
			"title",
			"description"
		])])]), a.value ? (F(), s(B(ID), {
			key: 0,
			class: "p-6 text-sm text-muted-foreground"
		}, {
			default: U(() => [f(z(e.$t("Loading...")), 1)]),
			_: 1
		})) : (F(), l("div", aP, [(F(!0), l(n, null, oe(v.value, (t) => (F(), s(B(ID), {
			key: t.id,
			class: "p-0"
		}, {
			default: U(() => [p(B(LD), { class: "flex items-center gap-6 py-4 px-4" }, {
				default: U(() => [u("div", oP, [u("div", sP, z(t.name || t.id), 1), u("div", cP, [(F(), l(n, null, oe(g, (e) => u("div", {
					key: e,
					class: "size-8 rounded border shadow-sm",
					style: M({ backgroundColor: B(UN)(t.tokens, t.tokens[e] || "").value }),
					title: e
				}, null, 12, lP)), 64))])]), u("div", uP, [
					B(h) === t.id ? c("", !0) : (F(), s(B(KA), {
						key: 0,
						loading: m.value === t.id,
						onClick: (e) => x(t.id)
					}, {
						default: U(() => [f(z(e.$t("Activate")), 1)]),
						_: 1
					}, 8, ["loading", "onClick"])),
					p(B(KA), {
						variant: "outline",
						to: `/admin/design/pallets/${encodeURIComponent(t.id)}`
					}, {
						default: U(() => [f(z(e.$t("Edit")), 1)]),
						_: 1
					}, 8, ["to"]),
					t.source === "user" ? (F(), s(B(KM), {
						key: 1,
						variant: "ghost",
						size: "icon",
						loading: d.value.includes(t.id),
						onConfirm: (e) => b(t.id)
					}, {
						default: U(() => [p(B(WA), { name: "Trash2" })]),
						_: 1
					}, 8, ["loading", "onConfirm"])) : c("", !0)
				])]),
				_: 2
			}, 1024)]),
			_: 2
		}, 1024))), 128))]))], 64));
	}
}), fP = /* @__PURE__ */ Dt({ default: () => pP }), pP = dP, mP = Ye.v;
function hP() {
	return mP.object({
		name: mP.string(),
		value: mP.string(),
		source: mP.optional(mP.string())
	});
}
hP.css = () => mP.object({
	root: mP.optional(mP.string(), ":root"),
	source: mP.optional(mP.extras.array(mP.string()), [])
}), hP.record = () => Ye.create((e) => e.pipe(e.record(e.string(), e.union([hP(), e.string()])), e.transform((e) => Object.fromEntries(Object.entries(e).map(([e, t]) => typeof t == "string" ? [e, {
	name: e,
	value: t
}] : [e, t])))));
// src/client/pages/tokens/index.vue?vue&type=script&setup=true&lang.ts
var gP = { class: "mb-6 flex" }, _P = { class: "flex-1" }, vP = { class: "flex items-center gap-3" }, yP = { class: "flex items-center justify-end gap-2" }, bP = /*@__PURE__*/ h({
	__name: "index",
	setup(e) {
		let t = L([]), r = L(!1), i = L([]), a = Ge("search", ""), d = Ge("source", "", { transform: {
			get: (e) => e.split(",").filter(Boolean),
			set: (e) => e.join(",")
		} }), m = Ge("value_type", "", { transform: {
			get: (e) => e.split(",").filter(Boolean),
			set: (e) => e.join(",")
		} }), h = L([]), g = L([]), _ = o(() => Object.fromEntries(t.value.map((e) => [e.name, e.value]))), v = o(() => t.value.filter((e) => {
			let t = HN(e.value), n = a.value.trim().toLowerCase(), r = !0;
			return n && (r = e.name.toLowerCase().includes(n) || e.value.toLowerCase().includes(n)), d.value.length && (r &&= d.value.includes(e.source || "")), m.value.length && (r &&= m.value.includes(t)), r;
		})), y = Ke({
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
			r.value = !0;
			let [e, n] = await rt.try("/api/design/tokens");
			e || (h.value = n.map((e) => e.source || "").filter((e) => e !== "").filter((e, t, n) => n.indexOf(e) === t).map((e) => ({
				value: e,
				label: e
			})), g.value = n.map((e) => UN(_.value, e.value).type).filter((e, t, n) => n.indexOf(e) === t).map((e) => ({
				value: e,
				label: e
			})), t.value = gi(n, ["source", "name"], ["asc", "asc"]), r.value = !1);
		}
		async function S(e) {
			let [t] = await rt.try("/api/design/tokens", {
				method: "PUT",
				data: e
			});
			if (t) throw t;
			Qe.success($t("Saved successfully")), await _i(500), window.location.reload();
		}
		async function w(e) {
			i.value.push(e);
			let [t] = await rt.try(`/api/design/tokens/${encodeURIComponent(e)}`, { method: "DELETE" });
			i.value = i.value.filter((t) => t !== e), t || await x();
		}
		async function T() {
			r.value = !0;
			let [e] = await rt.try("/api/design/tokens/refresh", { method: "POST" });
			e || await x(), r.value = !1;
		}
		return N(x), (e, t) => (F(), l(n, null, [u("div", gP, [u("div", _P, [p(B(GM), null, {
			default: U(() => [f(z(e.$t("Tokens")), 1)]),
			_: 1
		}), p(B(WM), null, {
			default: U(() => [f(z(e.$t("Manage design tokens")), 1)]),
			_: 1
		})]), u("div", vP, [
			p(B(XA), {
				modelValue: B(a),
				"onUpdate:modelValue": t[0] ||= (e) => C(a) ? a.value = e : null,
				class: "w-44",
				placeholder: e.$t("Search")
			}, null, 8, ["modelValue", "placeholder"]),
			p(B(Sj), {
				modelValue: B(d),
				"onUpdate:modelValue": t[1] ||= (e) => C(d) ? d.value = e : null,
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
			p(B(Sj), {
				modelValue: B(m),
				"onUpdate:modelValue": t[2] ||= (e) => C(m) ? m.value = e : null,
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
			p(B(KA), {
				handler: T,
				variant: "outline"
			}, {
				default: U(() => [p(B(WA), { name: "RefreshCw" })]),
				_: 1
			}),
			p(B(UM), {
				fields: B(y),
				schema: B(hP)(),
				title: e.$t("Add new token"),
				description: e.$t("Create a design token"),
				handle: S
			}, {
				default: U(() => [p(B(KA), null, {
					default: U(() => [f(z(e.$t("Add new")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"fields",
				"schema",
				"title",
				"description"
			])
		])]), p(B(Vj), {
			loading: r.value,
			"onUpdate:loading": t[3] ||= (e) => r.value = e,
			rows: v.value,
			columns: B(b),
			"hide-pagination": ""
		}, {
			"row-value": U(({ row: e }) => [p(GN, {
				tokens: _.value,
				value: e.value
			}, null, 8, ["tokens", "value"])]),
			"row-actions": U(({ row: t }) => [u("div", yP, [p(B(UM), {
				title: e.$t("Edit token"),
				description: e.$t("Update the token type and value"),
				handle: S,
				schema: B(hP)(),
				fields: {
					name: { component: "hidden" },
					value: B(y).value
				},
				values: {
					name: t.name,
					value: t.value
				}
			}, {
				default: U(() => [p(B(KA), {
					variant: "ghost",
					size: "icon"
				}, {
					default: U(() => [p(B(WA), { name: t.source === "custom" ? "Edit" : "Edit2" }, null, 8, ["name"])]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1032, [
				"title",
				"description",
				"schema",
				"fields",
				"values"
			]), t.source === "custom" ? (F(), s(B(KM), {
				key: 0,
				variant: "ghost",
				size: "icon",
				loading: i.value.includes(t.name),
				onConfirm: (e) => w(t.name)
			}, {
				default: U(() => [p(B(WA), { name: "Trash2" })]),
				_: 1
			}, 8, ["loading", "onConfirm"])) : c("", !0)])]),
			_: 1
		}, 8, [
			"loading",
			"rows",
			"columns"
		])], 64));
	}
}), xP = /* @__PURE__ */ Dt({ default: () => SP }), SP = bP, CP = "/plugins/01MA2WS4ASGPWBT86E0HCJYMQM/vendor/styles.css";
// src/client/events/routes.ts
function wP(e) {
	let t = {}, n = { link: {
		id: "design",
		rel: "stylesheet",
		href: CP
	} };
	for (let [r, i] of Object.entries(e)) t[r] = b(rN, n, { default: () => b(i.default) });
	return t;
}
var TP = nt("router:registered", ({ router: e }) => {
	e.addSource({
		files: wP(/* #__PURE__ */ Object.assign({
			"../pages/config.vue": uN,
			"../pages/fonts/[id].vue": ON,
			"../pages/fonts/index.vue": FN,
			"../pages/pallets/[id].vue": eP,
			"../pages/pallets/index.vue": fP,
			"../pages/tokens/index.vue": xP
		})),
		strip: ["pages"],
		prefix: "/admin/design",
		layout: "admin",
		guard: ot("auth:required")
	});
});
export { TP as default };
