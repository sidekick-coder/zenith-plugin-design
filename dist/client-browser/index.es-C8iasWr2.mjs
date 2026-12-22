import { r as e, t } from "./rolldown-runtime-DKYsOz5J.mjs";
import { computed as n, customRef as r, defineComponent as i, getCurrentScope as a, h as o, inject as s, nextTick as c, onMounted as l, onScopeDispose as u, onServerPrefetch as d, onUnmounted as f, provide as p, ref as m, shallowRef as h, toValue as g, watch as _ } from "vue";
import { createMemoryHistory as v, createRouter as y, createWebHistory as b, useRoute as x, useRouter as S } from "vue-router";
import { cleanupNonNestedPath as C, isNotNestedPath as w, useForm as T } from "vee-validate";
// node_modules/lodash-es/_freeGlobal.js
var ee = typeof global == "object" && global && global.Object === Object && global, te = typeof self == "object" && self && self.Object === Object && self, E = ee || te || Function("return this")(), D = E.Symbol, O = Object.prototype, ne = O.hasOwnProperty, re = O.toString, ie = D ? D.toStringTag : void 0;
function ae(e) {
	var t = ne.call(e, ie), n = e[ie];
	try {
		e[ie] = void 0;
		var r = !0;
	} catch {}
	var i = re.call(e);
	return r && (t ? e[ie] = n : delete e[ie]), i;
}
// node_modules/lodash-es/_objectToString.js
var k = Object.prototype.toString;
function oe(e) {
	return k.call(e);
}
// node_modules/lodash-es/_baseGetTag.js
var se = "[object Null]", ce = "[object Undefined]", le = D ? D.toStringTag : void 0;
function ue(e) {
	return e == null ? e === void 0 ? ce : se : le && le in Object(e) ? ae(e) : oe(e);
}
// node_modules/lodash-es/isObject.js
function A(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// node_modules/lodash-es/isFunction.js
var de = "[object AsyncFunction]", fe = "[object Function]", pe = "[object GeneratorFunction]", me = "[object Proxy]";
function he(e) {
	if (!A(e)) return !1;
	var t = ue(e);
	return t == fe || t == pe || t == de || t == me;
}
// node_modules/lodash-es/_coreJsData.js
var ge = E["__core-js_shared__"], _e = function() {
	var e = /[^.]+$/.exec(ge && ge.keys && ge.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function ve(e) {
	return !!_e && _e in e;
}
// node_modules/lodash-es/_toSource.js
var ye = Function.prototype.toString;
function be(e) {
	if (e != null) {
		try {
			return ye.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// node_modules/lodash-es/_baseIsNative.js
var xe = /[\\^$.*+?()[\]{}|]/g, Se = /^\[object .+?Constructor\]$/, Ce = Function.prototype, we = Object.prototype, Te = Ce.toString, Ee = we.hasOwnProperty, De = RegExp("^" + Te.call(Ee).replace(xe, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Oe(e) {
	return !A(e) || ve(e) ? !1 : (he(e) ? De : Se).test(be(e));
}
// node_modules/lodash-es/_getValue.js
function ke(e, t) {
	return e?.[t];
}
// node_modules/lodash-es/_getNative.js
function Ae(e, t) {
	var n = ke(e, t);
	return Oe(n) ? n : void 0;
}
// node_modules/lodash-es/_defineProperty.js
var je = function() {
	try {
		var e = Ae(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// node_modules/lodash-es/_baseAssignValue.js
function Me(e, t, n) {
	t == "__proto__" && je ? je(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// node_modules/lodash-es/eq.js
function Ne(e, t) {
	return e === t || e !== e && t !== t;
}
// node_modules/lodash-es/_assignValue.js
var Pe = Object.prototype.hasOwnProperty;
function Fe(e, t, n) {
	var r = e[t];
	(!(Pe.call(e, t) && Ne(r, n)) || n === void 0 && !(t in e)) && Me(e, t, n);
}
// node_modules/lodash-es/isArray.js
var Ie = Array.isArray;
// node_modules/lodash-es/isObjectLike.js
function Le(e) {
	return typeof e == "object" && !!e;
}
// node_modules/lodash-es/isSymbol.js
var Re = "[object Symbol]";
function ze(e) {
	return typeof e == "symbol" || Le(e) && ue(e) == Re;
}
// node_modules/lodash-es/_isKey.js
var Be = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Ve = /^\w*$/;
function He(e, t) {
	if (Ie(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || ze(e) ? !0 : Ve.test(e) || !Be.test(e) || t != null && e in Object(t);
}
// node_modules/lodash-es/_nativeCreate.js
var Ue = Ae(Object, "create"), We = "__lodash_hash_undefined__", Ge = Object.prototype.hasOwnProperty, Ke = Object.prototype.hasOwnProperty, qe = "__lodash_hash_undefined__";
// node_modules/lodash-es/_Hash.js
function Je(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Je.prototype.clear = function() {
	this.__data__ = Ue ? Ue(null) : {}, this.size = 0;
}, Je.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, Je.prototype.get = function(e) {
	var t = this.__data__;
	if (Ue) {
		var n = t[e];
		return n === We ? void 0 : n;
	}
	return Ge.call(t, e) ? t[e] : void 0;
}, Je.prototype.has = function(e) {
	var t = this.__data__;
	return Ue ? t[e] !== void 0 : Ke.call(t, e);
}, Je.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = Ue && t === void 0 ? qe : t, this;
};
// node_modules/lodash-es/_assocIndexOf.js
function Ye(e, t) {
	for (var n = e.length; n--;) if (Ne(e[n][0], t)) return n;
	return -1;
}
// node_modules/lodash-es/_listCacheDelete.js
var Xe = Array.prototype.splice;
// node_modules/lodash-es/_ListCache.js
function Ze(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Ze.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, Ze.prototype.delete = function(e) {
	var t = this.__data__, n = Ye(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Xe.call(t, n, 1), --this.size, !0);
}, Ze.prototype.get = function(e) {
	var t = this.__data__, n = Ye(t, e);
	return n < 0 ? void 0 : t[n][1];
}, Ze.prototype.has = function(e) {
	return Ye(this.__data__, e) > -1;
}, Ze.prototype.set = function(e, t) {
	var n = this.__data__, r = Ye(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// node_modules/lodash-es/_Map.js
var Qe = Ae(E, "Map");
// node_modules/lodash-es/_isKeyable.js
function $e(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// node_modules/lodash-es/_getMapData.js
function et(e, t) {
	var n = e.__data__;
	return $e(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// node_modules/lodash-es/_MapCache.js
function tt(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
tt.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new Je(),
		map: new (Qe || Ze)(),
		string: new Je()
	};
}, tt.prototype.delete = function(e) {
	var t = et(this, e).delete(e);
	return this.size -= +!!t, t;
}, tt.prototype.get = function(e) {
	return et(this, e).get(e);
}, tt.prototype.has = function(e) {
	return et(this, e).has(e);
}, tt.prototype.set = function(e, t) {
	var n = et(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
// node_modules/lodash-es/memoize.js
var nt = "Expected a function";
function rt(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(nt);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (rt.Cache || tt)(), n;
}
rt.Cache = tt;
// node_modules/lodash-es/_memoizeCapped.js
var it = 500;
function at(e) {
	var t = rt(e, function(e) {
		return n.size === it && n.clear(), e;
	}), n = t.cache;
	return t;
}
// node_modules/lodash-es/_stringToPath.js
var ot = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, st = /\\(\\)?/g, ct = at(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(ot, function(e, n, r, i) {
		t.push(r ? i.replace(st, "$1") : n || e);
	}), t;
});
// node_modules/lodash-es/_arrayMap.js
function lt(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// node_modules/lodash-es/_baseToString.js
var ut = 1 / 0, dt = D ? D.prototype : void 0, ft = dt ? dt.toString : void 0;
function pt(e) {
	if (typeof e == "string") return e;
	if (Ie(e)) return lt(e, pt) + "";
	if (ze(e)) return ft ? ft.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -ut ? "-0" : t;
}
// node_modules/lodash-es/toString.js
function mt(e) {
	return e == null ? "" : pt(e);
}
// node_modules/lodash-es/_castPath.js
function ht(e, t) {
	return Ie(e) ? e : He(e, t) ? [e] : ct(mt(e));
}
// node_modules/lodash-es/_isIndex.js
var gt = 0x1fffffffffffff, _t = /^(?:0|[1-9]\d*)$/;
function vt(e, t) {
	var n = typeof e;
	return t ??= gt, !!t && (n == "number" || n != "symbol" && _t.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// node_modules/lodash-es/_toKey.js
var yt = 1 / 0;
function bt(e) {
	if (typeof e == "string" || ze(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -yt ? "-0" : t;
}
// node_modules/lodash-es/_baseSet.js
function xt(e, t, n, r) {
	if (!A(e)) return e;
	t = ht(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = bt(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = A(u) ? u : vt(t[i + 1]) ? [] : {});
		}
		Fe(s, c, l), s = s[c];
	}
	return e;
}
// node_modules/lodash-es/set.js
function St(e, t, n) {
	return e == null ? e : xt(e, t, n);
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/exceptions/BaseException.mjs
var Ct = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
};
// node_modules/lodash-es/_baseGet.js
function wt(e, t) {
	t = ht(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[bt(t[n++])];
	return n && n == r ? e : void 0;
}
// node_modules/lodash-es/get.js
function Tt(e, t, n) {
	var r = e == null ? void 0 : wt(e, t);
	return r === void 0 ? n : r;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/createId.mjs
function Et() {
	return typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : typeof self < "u" && self.crypto && self.crypto.randomUUID ? self.crypto.randomUUID() : typeof window < "u" && window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
function Dt(e = "") {
	return e + Et();
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/tryCatch.mjs
async function Ot(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
Ot.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
// node_modules/@sidekick-coder/zenith-kit/dist/shared/services/LoggerService.mjs
var kt = class e {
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
}, At = function() {
	return E.Date.now();
}, jt = /\s/;
function Mt(e) {
	for (var t = e.length; t-- && jt.test(e.charAt(t)););
	return t;
}
// node_modules/lodash-es/_baseTrim.js
var Nt = /^\s+/;
function Pt(e) {
	return e && e.slice(0, Mt(e) + 1).replace(Nt, "");
}
// node_modules/lodash-es/toNumber.js
var Ft = NaN, It = /^[-+]0x[0-9a-f]+$/i, Lt = /^0b[01]+$/i, Rt = /^0o[0-7]+$/i, zt = parseInt;
function Bt(e) {
	if (typeof e == "number") return e;
	if (ze(e)) return Ft;
	if (A(e)) {
		var t = typeof e.valueOf == "function" ? e.valueOf() : e;
		e = A(t) ? t + "" : t;
	}
	if (typeof e != "string") return e === 0 ? e : +e;
	e = Pt(e);
	var n = Lt.test(e);
	return n || Rt.test(e) ? zt(e.slice(2), n ? 2 : 8) : It.test(e) ? Ft : +e;
}
// node_modules/lodash-es/debounce.js
var Vt = "Expected a function", Ht = Math.max, Ut = Math.min;
function Wt(e, t, n) {
	var r, i, a, o, s, c, l = 0, u = !1, d = !1, f = !0;
	if (typeof e != "function") throw TypeError(Vt);
	t = Bt(t) || 0, A(n) && (u = !!n.leading, d = "maxWait" in n, a = d ? Ht(Bt(n.maxWait) || 0, t) : a, f = "trailing" in n ? !!n.trailing : f);
	function p(t) {
		var n = r, a = i;
		return r = i = void 0, l = t, o = e.apply(a, n), o;
	}
	function m(e) {
		return l = e, s = setTimeout(_, t), u ? p(e) : o;
	}
	function h(e) {
		var n = e - c, r = e - l, i = t - n;
		return d ? Ut(i, a - r) : i;
	}
	function g(e) {
		var n = e - c, r = e - l;
		return c === void 0 || n >= t || n < 0 || d && r >= a;
	}
	function _() {
		var e = At();
		if (g(e)) return v(e);
		s = setTimeout(_, h(e));
	}
	function v(e) {
		return s = void 0, f && r ? p(e) : (r = i = void 0, o);
	}
	function y() {
		var e = At(), n = g(e);
		if (r = arguments, i = this, c = e, n) {
			if (s === void 0) return m(c);
			if (d) return clearTimeout(s), s = setTimeout(_, t), p(c);
		}
		return s === void 0 && (s = setTimeout(_, t)), o;
	}
	return y.cancel = function() {
		s !== void 0 && clearTimeout(s), l = 0, r = c = i = s = void 0;
	}, y.flush = function() {
		return s === void 0 ? o : v(At());
	}, y;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/services/EmmitterService.mjs
var Gt = class e {
	static __container_entry_key = "EmmitterService";
	handlers = [];
	debug;
	logger;
	constructor(e) {
		this.debug = e?.debug || !1, this.logger = e?.logger || new kt(), this.debug && this.logger.debug("emmitter loaded with debug mode enabled");
	}
	static create(t) {
		return new e(t);
	}
	setDebug(e) {
		this.debug = e, this.debug && this.logger.debug("debug mode enabled");
	}
	setLogger(e) {
		this.logger = e;
	}
	on(e, t, n) {
		let r = n?.id || Dt();
		if (n?.unique && this.handlers.some((n) => n.event === e && n.listener === t || n.id === r)) return;
		let i = {
			id: r,
			event: e,
			listener: t
		};
		return this.handlers.push(i), this.debug && this.logger.debug("handler added", i), i;
	}
	once(e, t, n) {
		let r = (n, i) => {
			t(n, i), this.off(e, r);
		};
		return this.on(e, r, n);
	}
	onDebounce(e, t, n) {
		let r = Wt(t, n?.debounce || 300), i = this.on(e, r, n);
		return i && (i.originalListener = t), i;
	}
	onAnyOf(e, t, n) {
		let r = [];
		for (let i of e) {
			let e = this.on(i, t, n);
			e && r.push(e);
		}
		return r;
	}
	off(e, t) {
		this.handlers = this.handlers.filter((n) => n.event !== e || n.listener !== t && n.originalListener !== t), this.debug && this.logger.debug("handler removed", { event: e });
	}
	emit(e, t) {
		this.debug && this.logger.debug("emitting event", {
			event: e,
			args: t
		});
		let n = this.handlers.filter((t) => t.event === e);
		for (let r of n) Ot.sync(() => r.listener(t, { event: e }));
	}
	async emitAndWait(e, t) {
		let n = this.handlers.filter((t) => t.event === e);
		this.debug && this.logger.debug("emitting event and wait", {
			handlers: n.length,
			event: e,
			args: t
		});
		for await (let r of n) await r.listener(t, { event: e });
	}
	list() {
		return this.handlers;
	}
	listByEvent(e) {
		return this.handlers.filter((t) => t.event === e);
	}
	remove(e) {
		let t = Array.isArray(e) ? e : [e];
		this.handlers = this.handlers.filter((e) => !t.includes(e.id)), this.debug && this.logger.debug("handlers removed", { ids: t });
	}
	clear() {
		this.handlers = [], this.debug && this.logger.debug("all handlers cleared");
	}
	hasHandlers() {
		return this.handlers.length > 0;
	}
}, Kt = Object.prototype.hasOwnProperty, qt = Array.isArray, Jt = /* @__PURE__ */ new WeakMap(), Yt = function(e, t) {
	return Jt.set(e, t), e;
};
function Xt(e) {
	return Jt.has(e);
}
var Zt = function(e) {
	return Jt.get(e);
}, Qt = function(e, t) {
	Jt.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var en = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (qt(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, tn = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, nn = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (qt(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (Xt(t)) {
				var i = Zt(t) + 1;
				t[i] = n, Qt(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Kt.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (Xt(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return Yt(o, Zt(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return qt(t) && !qt(n) && (l = tn(t, r)), qt(t) && qt(n) ? (n.forEach(function(n, i) {
		if (Kt.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Kt.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, Xt(n) && !Xt(t) && Yt(t, Zt(n)), Xt(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > Zt(t) && Qt(t, e);
		}
		return t;
	}, l);
}, rn = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, an = function(e) {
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
	return en(t), e;
}, on = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, sn = function(e, t, n, r) {
	if (Xt(e)) {
		var i = Zt(e) + 1;
		return e[i] = t, Qt(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? Yt(tn(a, { plainObjects: r }), a.length - 1) : a;
}, cn = function(e, t) {
	if (qt(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, ln = Object.prototype.hasOwnProperty, un = Array.isArray, j = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: rn,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, dn = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, fn = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, j.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), j.decoder, "key"), c = cn(dn(e.slice(i + 1), t), function(e) {
			return t.decoder(e, j.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = un(c) ? [c] : c), t.comma && un(c) && c.length > t.arrayLimit && (c = sn([], c, t.arrayLimit, t.plainObjects));
		let l = ln.call(n, s);
		l && t.duplicates === "combine" ? n[s] = sn(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, pn = function(e, t, n, r) {
	let i = r ? t : dn(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = Xt(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : sn([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, Yt(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, mn = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && ln.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && ln.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), pn(l, t, n, r);
}, hn = function(e) {
	if (!e) return j;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? j.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || j.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : j.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : j.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : j.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : j.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : j.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : j.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : j.decoder,
		delimiter: typeof e.delimiter == "string" || on(e.delimiter) ? e.delimiter : j.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : j.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : j.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : j.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : j.strictNullHandling
	};
};
function gn(e, t) {
	let n = hn(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? fn(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = mn(o, r[o], n, typeof e == "string");
		i = nn(i, s, n);
	}
	return n.allowSparse === !0 ? i : an(i);
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/rolldown-runtime-P3Pd_6ND.mjs
var _n = Object.defineProperty, vn = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) _n(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || _n(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, yn = /* @__PURE__ */ vn({
	BASE64_REGEX: () => lr,
	BIC_REGEX: () => ur,
	CUID2_REGEX: () => dr,
	DECIMAL_REGEX: () => fr,
	DIGITS_REGEX: () => pr,
	DOMAIN_REGEX: () => mr,
	EMAIL_REGEX: () => hr,
	EMOJI_REGEX: () => gr,
	HEXADECIMAL_REGEX: () => _r,
	HEX_COLOR_REGEX: () => vr,
	IMEI_REGEX: () => yr,
	IPV4_REGEX: () => br,
	IPV6_REGEX: () => xr,
	IP_REGEX: () => Sr,
	ISO_DATE_REGEX: () => Cr,
	ISO_DATE_TIME_REGEX: () => wr,
	ISO_DATE_TIME_SECOND_REGEX: () => Tr,
	ISO_TIMESTAMP_REGEX: () => Or,
	ISO_TIME_REGEX: () => Er,
	ISO_TIME_SECOND_REGEX: () => Dr,
	ISO_WEEK_REGEX: () => kr,
	ISRC_REGEX: () => jr,
	JWS_COMPACT_REGEX: () => Ar,
	KSUID_REGEX: () => Mr,
	MAC48_REGEX: () => Nr,
	MAC64_REGEX: () => Pr,
	MAC_REGEX: () => Fr,
	NANO_ID_REGEX: () => Ir,
	OCTAL_REGEX: () => Lr,
	RFC_EMAIL_REGEX: () => Rr,
	SLUG_REGEX: () => zr,
	ULID_REGEX: () => Br,
	UUID_REGEX: () => Vr,
	ValiError: () => ir,
	_addIssue: () => N,
	_cloneDataset: () => Ln,
	_formatCase: () => Rn,
	_getByteCount: () => Bn,
	_getCodePointCount: () => Vn,
	_getGraphemeCount: () => Un,
	_getLastMetadata: () => Wn,
	_getWordCount: () => Kn,
	_isLuhnAlgo: () => Jn,
	_isSameValueZero: () => Yn,
	_isValidObjectKey: () => Xn,
	_isValueMatch: () => Zn,
	_joinExpects: () => Qn,
	_standardSchema: () => P,
	_stringify: () => M,
	any: () => qo,
	args: () => or,
	argsAsync: () => sr,
	array: () => Jo,
	arrayAsync: () => Yo,
	assert: () => Do,
	awaitAsync: () => cr,
	base64: () => Hr,
	bic: () => Ur,
	bigint: () => Xo,
	blob: () => Zo,
	boolean: () => Qo,
	brand: () => Wr,
	bytes: () => Gr,
	cache: () => ko,
	cacheAsync: () => Ao,
	check: () => Kr,
	checkAsync: () => qr,
	checkItems: () => Jr,
	checkItemsAsync: () => Yr,
	codePoints: () => Xr,
	config: () => jo,
	creditCard: () => ei,
	cuid2: () => ti,
	custom: () => $o,
	customAsync: () => es,
	date: () => ts,
	decimal: () => ni,
	deleteGlobalConfig: () => wn,
	deleteGlobalMessage: () => On,
	deleteSchemaMessage: () => Mn,
	deleteSpecificMessage: () => In,
	description: () => ri,
	digits: () => ii,
	domain: () => ai,
	email: () => oi,
	emoji: () => si,
	empty: () => ci,
	endsWith: () => li,
	entries: () => ui,
	entriesFromList: () => $n,
	entriesFromObjects: () => er,
	enum: () => ns,
	enum_: () => ns,
	everyItem: () => di,
	exactOptional: () => rs,
	exactOptionalAsync: () => is,
	examples: () => fi,
	excludes: () => pi,
	fallback: () => No,
	fallbackAsync: () => Po,
	file: () => as,
	filterItems: () => mi,
	findItem: () => hi,
	finite: () => gi,
	flatten: () => Fo,
	flavor: () => _i,
	forward: () => Io,
	forwardAsync: () => Lo,
	function: () => os,
	function_: () => os,
	getDefault: () => I,
	getDefaults: () => Ro,
	getDefaultsAsync: () => zo,
	getDescription: () => Bo,
	getDotPath: () => tr,
	getExamples: () => Vo,
	getFallback: () => Mo,
	getFallbacks: () => Ho,
	getFallbacksAsync: () => Uo,
	getGlobalConfig: () => Cn,
	getGlobalMessage: () => Dn,
	getMetadata: () => Wo,
	getSchemaMessage: () => jn,
	getSpecificMessage: () => Fn,
	getTitle: () => Go,
	graphemes: () => vi,
	gtValue: () => yi,
	guard: () => bi,
	hash: () => Si,
	hexColor: () => wi,
	hexadecimal: () => Ci,
	imei: () => Ti,
	includes: () => Ei,
	instance: () => ss,
	integer: () => Di,
	intersect: () => ls,
	intersectAsync: () => us,
	ip: () => Oi,
	ipv4: () => ki,
	ipv6: () => Ai,
	is: () => Ko,
	isOfKind: () => nr,
	isOfType: () => rr,
	isValiError: () => ar,
	isbn: () => Ii,
	isoDate: () => Ri,
	isoDateTime: () => zi,
	isoDateTimeSecond: () => Bi,
	isoTime: () => Vi,
	isoTimeSecond: () => Hi,
	isoTimestamp: () => Ui,
	isoWeek: () => Wi,
	isrc: () => Li,
	jwsCompact: () => Gi,
	keyof: () => dc,
	ksuid: () => Ki,
	lazy: () => ds,
	lazyAsync: () => fs,
	length: () => qi,
	literal: () => ps,
	looseObject: () => ms,
	looseObjectAsync: () => hs,
	looseTuple: () => gs,
	looseTupleAsync: () => _s,
	ltValue: () => Ji,
	mac: () => Yi,
	mac48: () => Xi,
	mac64: () => Zi,
	map: () => vs,
	mapAsync: () => ys,
	mapItems: () => Qi,
	maxBytes: () => $i,
	maxCodePoints: () => ea,
	maxEntries: () => ta,
	maxGraphemes: () => na,
	maxLength: () => ra,
	maxSize: () => ia,
	maxValue: () => aa,
	maxWords: () => oa,
	message: () => fc,
	metadata: () => sa,
	mimeType: () => ca,
	minBytes: () => la,
	minCodePoints: () => ua,
	minEntries: () => da,
	minGraphemes: () => fa,
	minLength: () => pa,
	minSize: () => ma,
	minValue: () => ha,
	minWords: () => ga,
	multipleOf: () => _a,
	nan: () => bs,
	nanoid: () => va,
	never: () => xs,
	nonEmpty: () => ya,
	nonNullable: () => Ss,
	nonNullableAsync: () => Cs,
	nonNullish: () => ws,
	nonNullishAsync: () => Ts,
	nonOptional: () => Es,
	nonOptionalAsync: () => Ds,
	normalize: () => ba,
	notBytes: () => xa,
	notCodePoints: () => Sa,
	notEntries: () => Ca,
	notGraphemes: () => wa,
	notLength: () => Ta,
	notSize: () => Ea,
	notValue: () => Da,
	notValues: () => Oa,
	notWords: () => ka,
	null: () => Os,
	null_: () => Os,
	nullable: () => ks,
	nullableAsync: () => As,
	nullish: () => js,
	nullishAsync: () => Ms,
	number: () => Ns,
	object: () => Ps,
	objectAsync: () => Fs,
	objectWithRest: () => Is,
	objectWithRestAsync: () => Ls,
	octal: () => Aa,
	omit: () => pc,
	optional: () => Rs,
	optionalAsync: () => zs,
	parse: () => mc,
	parseAsync: () => hc,
	parseBoolean: () => Na,
	parseJson: () => Pa,
	parser: () => gc,
	parserAsync: () => _c,
	partial: () => vc,
	partialAsync: () => yc,
	partialCheck: () => Ia,
	partialCheckAsync: () => La,
	pick: () => bc,
	picklist: () => Bs,
	pipe: () => xc,
	pipeAsync: () => Sc,
	promise: () => Vs,
	rawCheck: () => Ra,
	rawCheckAsync: () => za,
	rawTransform: () => Ba,
	rawTransformAsync: () => Va,
	readonly: () => Ha,
	record: () => Hs,
	recordAsync: () => Us,
	reduceItems: () => Ua,
	regex: () => Wa,
	required: () => Cc,
	requiredAsync: () => wc,
	returns: () => Ga,
	returnsAsync: () => Ka,
	rfcEmail: () => qa,
	safeInteger: () => Ja,
	safeParse: () => Tc,
	safeParseAsync: () => Ec,
	safeParser: () => Dc,
	safeParserAsync: () => Oc,
	set: () => Ws,
	setAsync: () => Gs,
	setGlobalConfig: () => Sn,
	setGlobalMessage: () => En,
	setSchemaMessage: () => An,
	setSpecificMessage: () => Pn,
	size: () => Ya,
	slug: () => Xa,
	someItem: () => Za,
	sortItems: () => Qa,
	startsWith: () => $a,
	strictObject: () => Ks,
	strictObjectAsync: () => qs,
	strictTuple: () => Js,
	strictTupleAsync: () => Ys,
	string: () => L,
	stringifyJson: () => eo,
	summarize: () => kc,
	symbol: () => Xs,
	title: () => to,
	toBigint: () => no,
	toBoolean: () => ro,
	toCamelCase: () => io,
	toDate: () => ao,
	toKebabCase: () => oo,
	toLowerCase: () => so,
	toMaxValue: () => co,
	toMinValue: () => lo,
	toNumber: () => uo,
	toPascalCase: () => fo,
	toSnakeCase: () => po,
	toString: () => mo,
	toUpperCase: () => ho,
	transform: () => F,
	transformAsync: () => go,
	trim: () => _o,
	trimEnd: () => vo,
	trimStart: () => yo,
	tuple: () => Zs,
	tupleAsync: () => Qs,
	tupleWithRest: () => $s,
	tupleWithRestAsync: () => ec,
	ulid: () => bo,
	undefined: () => tc,
	undefined_: () => tc,
	undefinedable: () => nc,
	undefinedableAsync: () => rc,
	union: () => ac,
	unionAsync: () => oc,
	unknown: () => sc,
	unwrap: () => Ac,
	url: () => xo,
	uuid: () => So,
	value: () => Co,
	values: () => wo,
	variant: () => cc,
	variantAsync: () => lc,
	void: () => uc,
	void_: () => uc,
	words: () => To
}), bn, xn = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function Sn(e) {
	bn = {
		...bn,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cn(e) {
	return !e && !bn ? xn : {
		lang: e?.lang ?? bn?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? bn?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? bn?.abortPipeEarly
	};
}
function wn() {
	bn = void 0;
}
var Tn;
function En(e, t) {
	Tn ||= /* @__PURE__ */ new Map(), Tn.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function Dn(e) {
	return Tn?.get(e);
}
function On(e) {
	Tn?.delete(e);
}
var kn;
function An(e, t) {
	kn ||= /* @__PURE__ */ new Map(), kn.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function jn(e) {
	return kn?.get(e);
}
function Mn(e) {
	kn?.delete(e);
}
var Nn;
function Pn(e, t, n) {
	Nn ||= /* @__PURE__ */ new Map(), Nn.get(e) || Nn.set(e, /* @__PURE__ */ new Map()), Nn.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function Fn(e, t) {
	return Nn?.get(e)?.get(t);
}
function In(e, t) {
	Nn?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function M(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function N(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ M(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ Fn(e.reference, c.lang) ?? (l ? /* @__PURE__ */ jn(c.lang) : null) ?? r.message ?? /* @__PURE__ */ Dn(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function Ln(e) {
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
function Rn(e, t, n, r) {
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
var zn;
/* @__NO_SIDE_EFFECTS__ */
function Bn(e) {
	return zn ||= new TextEncoder(), zn.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function Vn(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var Hn;
/* @__NO_SIDE_EFFECTS__ */
function Un(e) {
	Hn ||= new Intl.Segmenter();
	let t = Hn.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Wn(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ Wn(e, t);
			if (n !== void 0) return n;
		}
	}
}
var Gn;
/* @__NO_SIDE_EFFECTS__ */
function Kn(e, t) {
	Gn ||= /* @__PURE__ */ new Map();
	let n = String(e), r = Gn.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), Gn.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var qn = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Jn(e) {
	let t = e.replace(qn, ""), n = t.length, r = 1, i = 0;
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
function Yn(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function Xn(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function Zn(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function Qn(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function P(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ Cn())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function $n(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function er(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function tr(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function nr(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function rr(e, t) {
	return t.type === e;
}
var ir = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function ar(e) {
	return e instanceof ir;
}
/* @__NO_SIDE_EFFECTS__ */
function or(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: or,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new ir(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sr(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: sr,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new ir(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cr() {
	return {
		kind: "transformation",
		type: "await",
		reference: cr,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var lr = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, ur = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, dr = /^[a-z][\da-z]*$/u, fr = /^[+-]?(?:\d*\.)?\d+$/u, pr = /^\d+$/u, mr = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, hr = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, gr = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, _r = /^(?:0[hx])?[\da-fA-F]+$/u, vr = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, yr = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, br = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, xr = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, Sr = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, Cr = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, wr = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, Tr = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, Er = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, Dr = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, Or = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, kr = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, Ar = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, jr = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, Mr = /^[a-zA-Z0-9]{27}$/u, Nr = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, Pr = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, Fr = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, Ir = /^[\w-]+$/u, Lr = /^(?:0o)?[0-7]+$/u, Rr = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, zr = /^[\da-z]+(?:[-_][\da-z]+)*$/u, Br = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, Vr = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function Hr(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: Hr,
		async: !1,
		expects: null,
		requirement: lr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ur(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: Ur,
		async: !1,
		expects: null,
		requirement: ur,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wr(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Wr,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gr(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: Gr,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Bn(e.value);
				n !== this.requirement && N(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kr(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Kr,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && N(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qr(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: qr,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && N(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jr(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Jr,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || N(this, "item", e, t, {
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
function Yr(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Yr,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					N(this, "item", e, t, {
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
function Xr(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: Xr,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Vn(e.value);
				n !== this.requirement && N(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Zr = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, Qr = /[- ]/gu, $r = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function ei(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: ei,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return Zr.test(e) && (t = e.replace(Qr, "")) && $r.some((e) => e.test(t)) && /* @__PURE__ */ Jn(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && N(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ti(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: ti,
		async: !1,
		expects: null,
		requirement: dr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ni(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: ni,
		async: !1,
		expects: null,
		requirement: fr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ri(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: ri,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ii(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: ii,
		async: !1,
		expects: null,
		requirement: pr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ai(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: ai,
		expects: null,
		async: !1,
		requirement: mr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oi(e) {
	return {
		kind: "validation",
		type: "email",
		reference: oi,
		expects: null,
		async: !1,
		requirement: hr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function si(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: si,
		async: !1,
		expects: null,
		requirement: gr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ci(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: ci,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && N(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function li(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: li,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && N(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ui(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: ui,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && N(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function di(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: di,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && N(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fi(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: fi,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pi(e, t) {
	let n = /* @__PURE__ */ M(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: pi,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && N(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mi(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: mi,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hi(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: hi,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gi(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: gi,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && N(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _i(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: _i,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vi(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: vi,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Un(e.value);
				n !== this.requirement && N(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yi(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: yi,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ M(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bi(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: bi,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (N(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var xi = {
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
function Si(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: Si,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${xi[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ci(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: Ci,
		async: !1,
		expects: null,
		requirement: _r,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wi(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: wi,
		async: !1,
		expects: null,
		requirement: vr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ti(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: Ti,
		async: !1,
		expects: null,
		requirement(e) {
			return yr.test(e) && /* @__PURE__ */ Jn(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && N(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ei(e, t) {
	let n = /* @__PURE__ */ M(e);
	return {
		kind: "validation",
		type: "includes",
		reference: Ei,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && N(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Di(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: Di,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && N(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oi(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: Oi,
		async: !1,
		expects: null,
		requirement: Sr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ki(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: ki,
		async: !1,
		expects: null,
		requirement: br,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ai(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: Ai,
		async: !1,
		expects: null,
		requirement: xr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "IPv6", e, t), e;
		}
	};
}
function ji(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function Mi(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var Ni = /[- ]/gu, Pi = /^\d{9}[\dX]$/u, Fi = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function Ii(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: Ii,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(Ni, "");
			return Pi.test(t) ? ji(t) : Fi.test(t) ? Mi(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && N(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Li(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: Li,
		async: !1,
		expects: null,
		requirement: jr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ri(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: Ri,
		async: !1,
		expects: null,
		requirement: Cr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zi(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: zi,
		async: !1,
		expects: null,
		requirement: wr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bi(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: Bi,
		async: !1,
		expects: null,
		requirement: Tr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vi(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: Vi,
		async: !1,
		expects: null,
		requirement: Er,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hi(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: Hi,
		async: !1,
		expects: null,
		requirement: Dr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ui(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: Ui,
		async: !1,
		expects: null,
		requirement: Or,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wi(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Wi,
		async: !1,
		expects: null,
		requirement: kr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gi(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: Gi,
		async: !1,
		expects: null,
		requirement: Ar,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ki(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Ki,
		async: !1,
		expects: null,
		requirement: Mr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qi(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: qi,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && N(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ji(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Ji,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ M(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yi(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: Yi,
		async: !1,
		expects: null,
		requirement: Fr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xi(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: Xi,
		async: !1,
		expects: null,
		requirement: Nr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zi(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: Zi,
		async: !1,
		expects: null,
		requirement: Pr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qi(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: Qi,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $i(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: $i,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Bn(e.value);
				n > this.requirement && N(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ea(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: ea,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Vn(e.value);
				n > this.requirement && N(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ta(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: ta,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && N(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function na(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: na,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Un(e.value);
				n > this.requirement && N(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ra(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: ra,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && N(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ia(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: ia,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && N(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function aa(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: aa,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ M(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oa(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: oa,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Kn(this.locales, e.value);
				n > this.requirement && N(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sa(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: sa,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ca(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: ca,
		async: !1,
		expects: /* @__PURE__ */ Qn(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && N(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function la(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: la,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Bn(e.value);
				n < this.requirement && N(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ua(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: ua,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Vn(e.value);
				n < this.requirement && N(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function da(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: da,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && N(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fa(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: fa,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Un(e.value);
				n < this.requirement && N(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pa(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: pa,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && N(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ma(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: ma,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && N(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ha(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: ha,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ M(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ga(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: ga,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Kn(this.locales, e.value);
				n < this.requirement && N(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _a(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: _a,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && N(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function va(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: va,
		async: !1,
		expects: null,
		requirement: Ir,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ya(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: ya,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && N(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ba(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: ba,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xa(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: xa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Bn(e.value);
				n === this.requirement && N(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sa(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: Sa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Vn(e.value);
				n === this.requirement && N(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ca(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: Ca,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && N(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wa(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: wa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Un(e.value);
				n === this.requirement && N(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ta(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: Ta,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && N(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ea(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: Ea,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && N(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Da(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: Da,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ M(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ Zn(this.requirement, e.value) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oa(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: Oa,
		async: !1,
		expects: `!${/* @__PURE__ */ Qn(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ M(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ Zn(t, e.value)) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ka(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: ka,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Kn(this.locales, e.value);
				n === this.requirement && N(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Aa(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: Aa,
		async: !1,
		expects: null,
		requirement: Lr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "octal", e, t), e;
		}
	};
}
var ja = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], Ma = [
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
function Na(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? ja, i = e?.falsy ?? Ma, a = e?.truthy ? e.truthy.map(n) : ja, o = e?.falsy ? e.falsy.map(n) : Ma;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: Na,
		expects: /* @__PURE__ */ Qn([...r, ...i].map(M), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (N(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pa(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: Pa,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) N(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fa(e, t) {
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
function Ia(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: Ia,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ Fa(t, e)) && !this.requirement(t.value) && N(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function La(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: La,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ Fa(t, e)) && !await this.requirement(t.value) && N(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ra(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: Ra,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => N(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function za(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: za,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => N(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ba(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Ba,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => N(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Va(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Va,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => N(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ha() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: Ha,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ua(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Ua,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wa(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: Wa,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ga(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Ga,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new ir(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ka(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Ka,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new ir(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qa(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: qa,
		expects: null,
		async: !1,
		requirement: Rr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ja(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Ja,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && N(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ya(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: Ya,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && N(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xa(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: Xa,
		async: !1,
		expects: null,
		requirement: zr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Za(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: Za,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && N(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qa(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: Qa,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $a(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: $a,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && N(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eo(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: eo,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (N(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) N(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function to(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: to,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function no(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: no,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				N(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ro() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: ro,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function io() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: io,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Rn(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ao(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: ao,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (N(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				N(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oo() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: oo,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Rn(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function so() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: so,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function co(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: co,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lo(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: lo,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uo(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: uo,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (N(this, "number", e, t), e.typed = !1);
			} catch {
				N(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fo() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: fo,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Rn(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function po() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: po,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Rn(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mo(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: mo,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				N(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ho() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: ho,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function F(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: F,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function go(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: go,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _o() {
	return {
		kind: "transformation",
		type: "trim",
		reference: _o,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vo() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: vo,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yo() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: yo,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bo(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: bo,
		async: !1,
		expects: null,
		requirement: Br,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xo(e) {
	return {
		kind: "validation",
		type: "url",
		reference: xo,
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
			return e.typed && !this.requirement(e.value) && N(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function So(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: So,
		async: !1,
		expects: null,
		requirement: Vr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && N(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Co(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: Co,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ M(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ Zn(this.requirement, e.value) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wo(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: wo,
		async: !1,
		expects: `${/* @__PURE__ */ Qn(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ M(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ Zn(t, e.value)) && N(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ M(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function To(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: To,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Kn(this.locales, e.value);
				n !== this.requirement && N(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Eo = { abortEarly: !0 };
function Do(e, t) {
	let n = e["~run"]({ value: t }, Eo).issues;
	if (n) throw new ir(n);
}
var Oo = class {
	constructor(e) {
		this.refCount = 0, this.maxSize = e?.maxSize ?? 1e3, this.maxAge = e?.maxAge ?? 1 / 0, this.hasMaxAge = isFinite(this.maxAge);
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
function ko(e, t) {
	return P({
		...e,
		cacheConfig: t,
		cache: new Oo(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ Ln(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ao(e, t) {
	let n;
	return P({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new Oo(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ Ln(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ Ln(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jo(e, t) {
	return P({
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
function Mo(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function No(e, t) {
	return P({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ Mo(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Po(e, t) {
	return P({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ Mo(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fo(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ tr(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Io(e, t) {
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
function Lo(e, t) {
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
function I(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function Ro(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Ro(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Ro) : /* @__PURE__ */ I(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function zo(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ zo(t)]))) : "items" in e ? Promise.all(e.items.map(zo)) : /* @__PURE__ */ I(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Bo(e) {
	return /* @__PURE__ */ Wn(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function Vo(e) {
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
function Ho(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Ho(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Ho) : /* @__PURE__ */ Mo(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Uo(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Uo(t)]))) : "items" in e ? Promise.all(e.items.map(Uo)) : /* @__PURE__ */ Mo(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Wo(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Go(e) {
	return /* @__PURE__ */ Wn(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Ko(e, t) {
	return !e["~run"]({ value: t }, Eo).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function qo() {
	return P({
		kind: "schema",
		type: "any",
		reference: qo,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jo(e, t) {
	return P({
		kind: "schema",
		type: "array",
		reference: Jo,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yo(e, t) {
	return P({
		kind: "schema",
		type: "array",
		reference: Yo,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xo(e) {
	return P({
		kind: "schema",
		type: "bigint",
		reference: Xo,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zo(e) {
	return P({
		kind: "schema",
		type: "blob",
		reference: Zo,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qo(e) {
	return P({
		kind: "schema",
		type: "boolean",
		reference: Qo,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $o(e, t) {
	return P({
		kind: "schema",
		type: "custom",
		reference: $o,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function es(e, t) {
	return P({
		kind: "schema",
		type: "custom",
		reference: es,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ts(e) {
	return P({
		kind: "schema",
		type: "date",
		reference: ts,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? N(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ns(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return P({
		kind: "schema",
		type: "enum",
		reference: ns,
		expects: /* @__PURE__ */ Qn(n.map(M), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rs(e, t) {
	return P({
		kind: "schema",
		type: "exact_optional",
		reference: rs,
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
function is(e, t) {
	return P({
		kind: "schema",
		type: "exact_optional",
		reference: is,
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
function as(e) {
	return P({
		kind: "schema",
		type: "file",
		reference: as,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function os(e) {
	return P({
		kind: "schema",
		type: "function",
		reference: os,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ss(e, t) {
	return P({
		kind: "schema",
		type: "instance",
		reference: ss,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function cs(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ Yn(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ Yn(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ cs(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ cs(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function ls(e, t) {
	return P({
		kind: "schema",
		type: "intersect",
		reference: ls,
		expects: /* @__PURE__ */ Qn(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ cs(e.value, r[n]);
						if (i.issue) {
							N(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function us(e, t) {
	return P({
		kind: "schema",
		type: "intersect",
		reference: us,
		expects: /* @__PURE__ */ Qn(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ cs(e.value, r[n]);
						if (i.issue) {
							N(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ds(e) {
	return P({
		kind: "schema",
		type: "lazy",
		reference: ds,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fs(e) {
	return P({
		kind: "schema",
		type: "lazy",
		reference: fs,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ps(e, t) {
	return P({
		kind: "schema",
		type: "literal",
		reference: ps,
		expects: /* @__PURE__ */ M(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ Yn(e.value, this.literal) ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ms(e, t) {
	return P({
		kind: "schema",
		type: "loose_object",
		reference: ms,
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
						let a = r in n ? n[r] : /* @__PURE__ */ I(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Mo(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (N(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Xn(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hs(e, t) {
	return P({
		kind: "schema",
		type: "loose_object",
		reference: hs,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ I(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Mo(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (N(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Xn(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gs(e, t) {
	return P({
		kind: "schema",
		type: "loose_tuple",
		reference: gs,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _s(e, t) {
	return P({
		kind: "schema",
		type: "loose_tuple",
		reference: _s,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vs(e, t, n) {
	return P({
		kind: "schema",
		type: "map",
		reference: vs,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ys(e, t, n) {
	return P({
		kind: "schema",
		type: "map",
		reference: ys,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bs(e) {
	return P({
		kind: "schema",
		type: "nan",
		reference: bs,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xs(e) {
	return P({
		kind: "schema",
		type: "never",
		reference: xs,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ss(e, t) {
	return P({
		kind: "schema",
		type: "non_nullable",
		reference: Ss,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Cs(e, t) {
	return P({
		kind: "schema",
		type: "non_nullable",
		reference: Cs,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ws(e, t) {
	return P({
		kind: "schema",
		type: "non_nullish",
		reference: ws,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ts(e, t) {
	return P({
		kind: "schema",
		type: "non_nullish",
		reference: Ts,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Es(e, t) {
	return P({
		kind: "schema",
		type: "non_optional",
		reference: Es,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ds(e, t) {
	return P({
		kind: "schema",
		type: "non_optional",
		reference: Ds,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Os(e) {
	return P({
		kind: "schema",
		type: "null",
		reference: Os,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ks(e, t) {
	return P({
		kind: "schema",
		type: "nullable",
		reference: ks,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ I(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function As(e, t) {
	return P({
		kind: "schema",
		type: "nullable",
		reference: As,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ I(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function js(e, t) {
	return P({
		kind: "schema",
		type: "nullish",
		reference: js,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ I(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ms(e, t) {
	return P({
		kind: "schema",
		type: "nullish",
		reference: Ms,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ I(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ns(e) {
	return P({
		kind: "schema",
		type: "number",
		reference: Ns,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ps(e, t) {
	return P({
		kind: "schema",
		type: "object",
		reference: Ps,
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
						let a = r in n ? n[r] : /* @__PURE__ */ I(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Mo(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (N(this, "key", e, t, {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fs(e, t) {
	return P({
		kind: "schema",
		type: "object",
		reference: Fs,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ I(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Mo(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (N(this, "key", e, t, {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Is(e, t, n) {
	return P({
		kind: "schema",
		type: "object_with_rest",
		reference: Is,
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
						let a = r in n ? n[r] : /* @__PURE__ */ I(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Mo(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (N(this, "key", e, t, {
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
					for (let r in n) if (/* @__PURE__ */ Xn(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ls(e, t, n) {
	return P({
		kind: "schema",
		type: "object_with_rest",
		reference: Ls,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ I(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Xn(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Mo(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (N(this, "key", e, t, {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rs(e, t) {
	return P({
		kind: "schema",
		type: "optional",
		reference: Rs,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ I(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zs(e, t) {
	return P({
		kind: "schema",
		type: "optional",
		reference: zs,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ I(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bs(e, t) {
	return P({
		kind: "schema",
		type: "picklist",
		reference: Bs,
		expects: /* @__PURE__ */ Qn(e.map(M), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vs(e) {
	return P({
		kind: "schema",
		type: "promise",
		reference: Vs,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hs(e, t, n) {
	return P({
		kind: "schema",
		type: "record",
		reference: Hs,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ Xn(n, r)) {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Us(e, t, n) {
	return P({
		kind: "schema",
		type: "record",
		reference: Us,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Xn(n, e)).map(([e, n]) => Promise.all([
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ws(e, t) {
	return P({
		kind: "schema",
		type: "set",
		reference: Ws,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gs(e, t) {
	return P({
		kind: "schema",
		type: "set",
		reference: Gs,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ks(e, t) {
	return P({
		kind: "schema",
		type: "strict_object",
		reference: Ks,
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
						let a = r in n ? n[r] : /* @__PURE__ */ I(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Mo(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (N(this, "key", e, t, {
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
						N(this, "key", e, t, {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qs(e, t) {
	return P({
		kind: "schema",
		type: "strict_object",
		reference: qs,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ I(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Mo(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (N(this, "key", e, t, {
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
						N(this, "key", e, t, {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Js(e, t) {
	return P({
		kind: "schema",
		type: "strict_tuple",
		reference: Js,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && N(this, "type", e, t, {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ys(e, t) {
	return P({
		kind: "schema",
		type: "strict_tuple",
		reference: Ys,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && N(this, "type", e, t, {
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function L(e) {
	return P({
		kind: "schema",
		type: "string",
		reference: L,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xs(e) {
	return P({
		kind: "schema",
		type: "symbol",
		reference: Xs,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zs(e, t) {
	return P({
		kind: "schema",
		type: "tuple",
		reference: Zs,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qs(e, t) {
	return P({
		kind: "schema",
		type: "tuple",
		reference: Qs,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $s(e, t, n) {
	return P({
		kind: "schema",
		type: "tuple_with_rest",
		reference: $s,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ec(e, t, n) {
	return P({
		kind: "schema",
		type: "tuple_with_rest",
		reference: ec,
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
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tc(e) {
	return P({
		kind: "schema",
		type: "undefined",
		reference: tc,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function nc(e, t) {
	return P({
		kind: "schema",
		type: "undefinedable",
		reference: nc,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ I(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rc(e, t) {
	return P({
		kind: "schema",
		type: "undefinedable",
		reference: rc,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ I(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ic(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function ac(e, t) {
	return P({
		kind: "schema",
		type: "union",
		reference: ac,
		expects: /* @__PURE__ */ Qn(e.map((e) => e.expects), "|"),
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
				N(this, "type", e, t, { issues: /* @__PURE__ */ ic(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else N(this, "type", e, t, { issues: /* @__PURE__ */ ic(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function oc(e, t) {
	return P({
		kind: "schema",
		type: "union",
		reference: oc,
		expects: /* @__PURE__ */ Qn(e.map((e) => e.expects), "|"),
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
				N(this, "type", e, t, { issues: /* @__PURE__ */ ic(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else N(this, "type", e, t, { issues: /* @__PURE__ */ ic(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function sc() {
	return P({
		kind: "schema",
		type: "unknown",
		reference: sc,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function cc(e, t, n) {
	return P({
		kind: "schema",
		type: "variant",
		reference: cc,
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
								}, Eo).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				N(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ Qn(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lc(e, t, n) {
	return P({
		kind: "schema",
		type: "variant",
		reference: lc,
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
								}, Eo)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				N(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ Qn(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else N(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function uc(e) {
	return P({
		kind: "schema",
		type: "void",
		reference: uc,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : N(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dc(e, t) {
	return /* @__PURE__ */ Bs(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function fc(e, t) {
	return P({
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
function pc(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return P({
		...e,
		entries: n
	});
}
function mc(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ Cn(n));
	if (r.issues) throw new ir(r.issues);
	return r.value;
}
async function hc(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ Cn(n));
	if (r.issues) throw new ir(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function gc(e, t) {
	let n = (n) => mc(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function _c(e, t) {
	let n = (n) => hc(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function vc(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Rs(e.entries[r]) : e.entries[r];
	return P({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function yc(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ zs(e.entries[r]) : e.entries[r];
	return P({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bc(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return P({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xc(...e) {
	return P({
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
function Sc(...e) {
	return P({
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
function Cc(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ Es(e.entries[t], i) : e.entries[t];
	return P({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function wc(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ Ds(e.entries[t], i) : e.entries[t];
	return P({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Tc(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ Cn(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function Ec(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ Cn(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dc(e, t) {
	let n = (n) => /* @__PURE__ */ Tc(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Oc(e, t) {
	let n = (n) => /* @__PURE__ */ Ec(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function kc(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ tr(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Ac(e) {
	return e.wrapped;
}
var jc = (/* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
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
})))(), 1)).default, Mc = 6048e5, Nc = 864e5, Pc = Symbol.for("constructDateFrom");
// node_modules/date-fns/constructFrom.js
function Fc(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && Pc in e ? e[Pc](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
// node_modules/date-fns/toDate.js
function Ic(e, t) {
	return Fc(t || e, e);
}
// node_modules/date-fns/_lib/defaultOptions.js
var Lc = {};
function Rc() {
	return Lc;
}
// node_modules/date-fns/startOfWeek.js
function zc(e, t) {
	let n = Rc(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Ic(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
// node_modules/date-fns/startOfISOWeek.js
function Bc(e, t) {
	return zc(e, {
		...t,
		weekStartsOn: 1
	});
}
// node_modules/date-fns/getISOWeekYear.js
function Vc(e, t) {
	let n = Ic(e, t?.in), r = n.getFullYear(), i = Fc(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Bc(i), o = Fc(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Bc(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
// node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function Hc(e) {
	let t = Ic(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
// node_modules/date-fns/_lib/normalizeDates.js
function Uc(e, ...t) {
	let n = Fc.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
// node_modules/date-fns/startOfDay.js
function Wc(e, t) {
	let n = Ic(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/differenceInCalendarDays.js
function Gc(e, t, n) {
	let [r, i] = Uc(n?.in, e, t), a = Wc(r), o = Wc(i), s = +a - Hc(a), c = +o - Hc(o);
	return Math.round((s - c) / Nc);
}
// node_modules/date-fns/startOfISOWeekYear.js
function Kc(e, t) {
	let n = Vc(e, t), r = Fc(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Bc(r);
}
// node_modules/date-fns/isDate.js
function qc(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
// node_modules/date-fns/isValid.js
function Jc(e) {
	return !(!qc(e) && typeof e != "number" || isNaN(+Ic(e)));
}
// node_modules/date-fns/startOfYear.js
function Yc(e, t) {
	let n = Ic(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var Xc = {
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
}, Zc = (e, t, n) => {
	let r, i = Xc[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
// node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function Qc(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var $c = {
	date: Qc({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: Qc({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: Qc({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, el = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, tl = (e, t, n, r) => el[e];
// node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function nl(e) {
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
var rl = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: nl({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: nl({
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
	month: nl({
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
	day: nl({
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
	dayPeriod: nl({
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
// node_modules/date-fns/locale/_lib/buildMatchFn.js
function il(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? ol(s, (e) => e.test(o)) : al(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function al(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function ol(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
// node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function sl(e) {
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
// node_modules/date-fns/locale/en-US.js
var cl = {
	code: "en-US",
	formatDistance: Zc,
	formatLong: $c,
	formatRelative: tl,
	localize: rl,
	match: {
		ordinalNumber: sl({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: il({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: il({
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
		month: il({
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
		day: il({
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
		dayPeriod: il({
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
// node_modules/date-fns/getDayOfYear.js
function ll(e, t) {
	let n = Ic(e, t?.in);
	return Gc(n, Yc(n)) + 1;
}
// node_modules/date-fns/getISOWeek.js
function ul(e, t) {
	let n = Ic(e, t?.in), r = +Bc(n) - Kc(n);
	return Math.round(r / Mc) + 1;
}
// node_modules/date-fns/getWeekYear.js
function dl(e, t) {
	let n = Ic(e, t?.in), r = n.getFullYear(), i = Rc(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = Fc(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = zc(o, t), c = Fc(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = zc(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
// node_modules/date-fns/startOfWeekYear.js
function fl(e, t) {
	let n = Rc(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = dl(e, t), a = Fc(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), zc(a, t);
}
// node_modules/date-fns/getWeek.js
function pl(e, t) {
	let n = Ic(e, t?.in), r = +zc(n, t) - fl(n, t);
	return Math.round(r / Mc) + 1;
}
// node_modules/date-fns/_lib/addLeadingZeros.js
function R(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
// node_modules/date-fns/_lib/format/lightFormatters.js
var ml = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return R(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : R(n + 1, 2);
	},
	d(e, t) {
		return R(e.getDate(), t.length);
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
		return R(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return R(e.getHours(), t.length);
	},
	m(e, t) {
		return R(e.getMinutes(), t.length);
	},
	s(e, t) {
		return R(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return R(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, hl = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, gl = {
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
		return ml.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = dl(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? R(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : R(a, t.length);
	},
	R: function(e, t) {
		return R(Vc(e), t.length);
	},
	u: function(e, t) {
		return R(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return R(r, 2);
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
			case "qq": return R(r, 2);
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
			case "MM": return ml.M(e, t);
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
			case "LL": return R(r + 1, 2);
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
		let i = pl(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : R(i, t.length);
	},
	I: function(e, t, n) {
		let r = ul(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : R(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : ml.d(e, t);
	},
	D: function(e, t, n) {
		let r = ll(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : R(r, t.length);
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
			case "ee": return R(a, 2);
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
			case "cc": return R(a, t.length);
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
			case "ii": return R(i, t.length);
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
		switch (i = r === 12 ? hl.noon : r === 0 ? hl.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? hl.evening : r >= 12 ? hl.afternoon : r >= 4 ? hl.morning : hl.night, t) {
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
		return ml.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : ml.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : R(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : R(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : ml.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : ml.s(e, t);
	},
	S: function(e, t) {
		return ml.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return vl(r);
			case "XXXX":
			case "XX": return yl(r);
			default: return yl(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return vl(r);
			case "xxxx":
			case "xx": return yl(r);
			default: return yl(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + _l(r, ":");
			default: return "GMT" + yl(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + _l(r, ":");
			default: return "GMT" + yl(r, ":");
		}
	},
	t: function(e, t, n) {
		return R(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return R(+e, t.length);
	}
};
function _l(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + R(a, 2);
}
function vl(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + R(Math.abs(e) / 60, 2) : yl(e, t);
}
function yl(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = R(Math.trunc(r / 60), 2), a = R(r % 60, 2);
	return n + i + t + a;
}
// node_modules/date-fns/_lib/format/longFormatters.js
var bl = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, xl = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, Sl = {
	p: xl,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return bl(e, t);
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
		return a.replace("{{date}}", bl(r, t)).replace("{{time}}", xl(i, t));
	}
}, Cl = /^D+$/, wl = /^Y+$/, Tl = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function El(e) {
	return Cl.test(e);
}
function Dl(e) {
	return wl.test(e);
}
function Ol(e, t, n) {
	let r = kl(e, t, n);
	if (console.warn(r), Tl.includes(e)) throw RangeError(r);
}
function kl(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
// node_modules/date-fns/format.js
var Al = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, jl = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, Ml = /^'([^]*?)'?$/, Nl = /''/g, Pl = /[a-zA-Z]/;
function Fl(e, t, n) {
	let r = Rc(), i = n?.locale ?? r.locale ?? cl, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Ic(e, n?.in);
	if (!Jc(s)) throw RangeError("Invalid time value");
	let c = t.match(jl).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, Sl[t])(e, i.formatLong) : e;
	}).join("").match(Al).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: Il(e)
		};
		if (gl[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(Pl)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && Dl(a) || !n?.useAdditionalDayOfYearTokens && El(a)) && Ol(a, t, String(e)), (0, gl[a[0]])(s, a, i.localize, l);
	}).join("");
}
function Il(e) {
	let t = e.match(Ml);
	return t ? t[1].replace(Nl, "'") : e;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/ValidatorService-lHzftwEi.mjs
function Ll(e = /* @__PURE__ */ qo()) {
	return /* @__PURE__ */ xc(/* @__PURE__ */ qo(), /* @__PURE__ */ F((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Jo(e));
}
Ll.number = () => Ll(/* @__PURE__ */ Ns());
function Rl() {
	return /* @__PURE__ */ xc(/* @__PURE__ */ L(), /* @__PURE__ */ F((e) => e));
}
Rl.milliseconds = () => /* @__PURE__ */ xc(Rl(), /* @__PURE__ */ F(jc)), Rl.futureDate = () => /* @__PURE__ */ xc(Rl(), /* @__PURE__ */ F(jc), /* @__PURE__ */ F((e) => new Date(Date.now() + e)));
var zl = () => /* @__PURE__ */ xc(/* @__PURE__ */ ac([/* @__PURE__ */ L(), /* @__PURE__ */ Ns()]), /* @__PURE__ */ F(Number), /* @__PURE__ */ Di()), Bl = () => /* @__PURE__ */ xc(/* @__PURE__ */ ac([/* @__PURE__ */ L(), /* @__PURE__ */ Qo()]), /* @__PURE__ */ F((e) => e === !0 || e === "true")), Vl = () => /* @__PURE__ */ xc(/* @__PURE__ */ ac([/* @__PURE__ */ L(), /* @__PURE__ */ ts()]), /* @__PURE__ */ F((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ F((e) => e && Fl(e, "yyyy-MM-dd"))), Hl = () => /* @__PURE__ */ xc(/* @__PURE__ */ ac([/* @__PURE__ */ L(), /* @__PURE__ */ ts()]), /* @__PURE__ */ F((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), Fl(e, "yyyy-MM-dd HH:mm"))))), Ul = (e = /* @__PURE__ */ qo()) => /* @__PURE__ */ xc(/* @__PURE__ */ ac([/* @__PURE__ */ L(), /* @__PURE__ */ Jo(/* @__PURE__ */ L())]), /* @__PURE__ */ F((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Jo(e)), Wl = () => /* @__PURE__ */ xc(/* @__PURE__ */ ac([
	/* @__PURE__ */ L(),
	/* @__PURE__ */ Ns(),
	/* @__PURE__ */ Jo(/* @__PURE__ */ L()),
	/* @__PURE__ */ Jo(/* @__PURE__ */ Ns())
]), /* @__PURE__ */ F((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ F((e) => e.map(Number))), Gl = () => /* @__PURE__ */ xc(/* @__PURE__ */ ac([/* @__PURE__ */ L(), /* @__PURE__ */ Hs(/* @__PURE__ */ L(), /* @__PURE__ */ qo())]), /* @__PURE__ */ F((e) => typeof e == "string" ? gn(e) : e), /* @__PURE__ */ F((e) => {
	let t = {};
	for (let n in e) St(t, n, Tt(e, n));
	return t;
}));
function Kl() {
	return Gl();
}
Kl.number = zl, Kl.boolean = Bl, Kl.date = Vl, Kl.datetime = Hl, Kl.array = Ul, Kl.arrayNumber = Wl, Kl.object = Gl;
var ql = () => /* @__PURE__ */ xc(/* @__PURE__ */ L(), /* @__PURE__ */ F((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), St(r, e, n);
	}
	return r;
})), Jl = (e = {}) => /* @__PURE__ */ Ps({
	page: /* @__PURE__ */ Rs(Kl.number(), 1),
	limit: /* @__PURE__ */ Rs(Kl.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ js(e.orderFields ? Kl.array(/* @__PURE__ */ Bs(e.orderFields)) : Kl.array(/* @__PURE__ */ L()), []),
	orderDirection: /* @__PURE__ */ js(Kl.array(/* @__PURE__ */ ac([/* @__PURE__ */ ps("asc"), /* @__PURE__ */ ps("desc")])), [])
});
function Yl(e = {}) {
	return Jl(e);
}
Yl.base = Jl;
var Xl = /* @__PURE__ */ vn({
	array: () => Ll,
	arrayNumber: () => Wl,
	base: () => Jl,
	boolean: () => Bl,
	date: () => Vl,
	datetime: () => Hl,
	keyValue: () => ql,
	ms: () => Rl,
	number: () => zl,
	object: () => Gl,
	pagination: () => Yl,
	url: () => Kl
}), Zl = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...yn,
		extras: Xl
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ Tc(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Fo(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Ct(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ Ec(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ Fo(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ Tc(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/compose.mjs
function Ql(...e) {
	return e.reduce((e, t) => t(e), class {});
}
// node_modules/js-yaml/dist/js-yaml.mjs
var z = Symbol("NOT_RESOLVED");
function B(e, t) {
	return {
		tagName: e,
		nodeKind: "scalar",
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		checkPattern: t.checkPattern ?? ((n) => t.resolve(n, !1, e) !== z),
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function $l(e, t) {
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
function eu(e, t) {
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
var tu = B("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), nu = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], ru = B("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => nu.indexOf(e) === -1 ? z : null,
	identify: (e) => e === null,
	represent: () => "null"
}), iu = B("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : z,
	identify: (e) => e === null,
	represent: () => "null"
}), au = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], ou = B("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => au.indexOf(e) === -1 ? z : null,
	identify: (e) => e === null,
	represent: () => "null"
}), su = [
	"true",
	"True",
	"TRUE"
], cu = [
	"false",
	"False",
	"FALSE"
], lu = B("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => su.indexOf(e) !== -1 || cu.indexOf(e) === -1 && z,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), uu = ["true"], du = ["false"], fu = B("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => uu.indexOf(e) !== -1 || du.indexOf(e) === -1 && z,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), pu = [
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
], mu = [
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
], hu = B("tag:yaml.org,2002:bool", {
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
	resolve: (e) => pu.indexOf(e) !== -1 || mu.indexOf(e) === -1 && z,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), gu = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), _u = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function vu(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function yu(e) {
	return gu.test(e);
}
function bu(e, t) {
	if (t) {
		if (!_u.test(e)) return z;
	} else if (!yu(e)) return z;
	let n = vu(e);
	return Number.isFinite(n) ? n : z;
}
var xu = B("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: bu,
	checkPattern: yu,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Su = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), Cu = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function wu(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Tu(e) {
	return Su.test(e);
}
function Eu(e, t) {
	if (t) {
		if (!Cu.test(e)) return z;
	} else if (!Tu(e)) return z;
	let n = wu(e);
	return Number.isFinite(n) ? n : z;
}
var Du = B("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Eu,
	checkPattern: Tu,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Ou = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function ku(e) {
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
function Au(e) {
	return Ou.test(e);
}
function ju(e) {
	if (!Au(e)) return z;
	let t = ku(e);
	return Number.isFinite(t) ? t : z;
}
var Mu = B("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: ju,
	checkPattern: Au,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Nu = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Pu = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Fu(e) {
	return Nu.test(e);
}
function Iu(e) {
	if (!Fu(e)) return z;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || Pu.test(e) ? r : z;
}
function Lu(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Ru = B("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Iu,
	checkPattern: Fu,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Lu
}), zu = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), Bu = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Vu(e) {
	return zu.test(e);
}
function Hu(e, t) {
	if (t) {
		if (!Bu.test(e)) return z;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : z;
	}
	if (!Vu(e)) return z;
	let n = Number(e);
	return Number.isFinite(n) ? n : z;
}
function Uu(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Wu = B("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Hu,
	checkPattern: Vu,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Uu
}), Gu = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Ku = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function qu(e) {
	return Gu.test(e);
}
function Ju(e) {
	if (!qu(e)) return z;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || Ku.test(e) ? r : z;
}
function Yu(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Xu = B("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Ju,
	checkPattern: qu,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Yu
}), Zu = B("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : z,
	identify: () => !1
}), Qu = /^[A-Za-z0-9+/]*={0,2}$/;
function $u(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !Qu.test(t)) return z;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function ed(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var td = B("tag:yaml.org,2002:binary", {
	resolve: $u,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: ed
}), nd = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), rd = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function id(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function ad(e) {
	return nd.test(e) || rd.test(e);
}
function od(e) {
	let t = nd.exec(e);
	if (t === null && (t = rd.exec(e)), t === null) return z;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = id(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? z : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return z;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = id(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return z;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return z;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var sd = B("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: od,
	checkPattern: ad,
	identify: (e) => {
		if (!(e instanceof Date)) return !1;
		let t = e.getUTCFullYear();
		return t >= 0 && t <= 9999;
	},
	represent: (e) => e.toISOString()
}), cd = $l("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function ld(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var ud = $l("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (ld(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), dd = $l("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), fd = eu("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: ld,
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
}), pd = eu("tag:yaml.org,2002:set", {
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
function md() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function hd() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function gd(e) {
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
var _d = class e {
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
		let t = gd(e), n = [], r = md(), i = hd();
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
			if (t !== z) return {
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
	checkImplicitScalarTag(e) {
		let t = this.implicitScalarByFirstChar.get(e.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let n of t) if (n.checkPattern(e)) return n;
		return this.defaultScalarTag;
	}
	withTags(...t) {
		let n = [];
		for (let e of t) n = n.concat(e);
		return new e([...this.tags, ...n]);
	}
}, vd = new _d([
	tu,
	cd,
	fd
]);
new _d([
	...vd.tags,
	iu,
	fu,
	Du,
	Wu
]);
var yd = new _d([
	...vd.tags,
	ru,
	lu,
	xu,
	Ru
]);
new _d([
	...vd.tags,
	ou,
	hu,
	Mu,
	Xu,
	sd,
	Zu,
	td,
	ud,
	dd,
	pd
]).withTags({
	...Mu,
	checkPattern: (e) => Mu.checkPattern(e) || xu.checkPattern(e)
}, {
	...Xu,
	checkPattern: (e) => Xu.checkPattern(e) || Ru.checkPattern(e)
}), eu("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || ld(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
var bd = 20, xd = 256;
function Sd(e) {
	if (Array.isArray(e)) {
		let t = "";
		for (let n = 0; n < e.length; n++) {
			if (n === bd || t.length === xd) return t + "...";
			let r = e[n];
			if (Array.isArray(r)) return null;
			n > 0 && (t += ",");
			let i = xd - t.length;
			if (r == null) r = "";
			else if (typeof r == "object") {
				let e = Object.prototype.toString.call(r);
				e === "[object Object]" ? r = "[object Object]" : e === "[object Uint8Array]" && (r = "[Binary]");
			}
			let a = String(r);
			if (a.length > i) return t + a.slice(0, i) + "...";
			t += a;
		}
		return t;
	}
	if (typeof e == "object" && e) {
		let t = Object.prototype.toString.call(e);
		if (t === "[object Object]") return "[object Object]";
		if (t === "[object Uint8Array]") return null;
	}
	return String(e);
}
eu("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: ld,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = Sd(t);
		return r === null ? Array.isArray(t) ? "nested arrays are not supported inside keys" : "binary keys are not supported" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = Sd(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var Cd = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, V = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, wd = {
	BLOCK: 1,
	FLOW: 2
}, Td = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function Ed(e) {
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
var Dd = Array(256), Od = Array(256);
for (let e = 0; e < 256; e++) Dd[e] = +!!Ed(e), Od[e] = Ed(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var kd = {
	filename: "",
	schema: yd,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, Ad = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, jd = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${Ad})*$`), RegExp(`^(?:${jd})+$`), RegExp(`^(?:!(?:${Ad})*|${jd}(?:${Ad})*)$`), { ...kd };
function Md(e, t) {
	return !!(e & 1 << t);
}
var Nd = {
	applyQuoteFlowKeysOption: Fd,
	doubleQuoteForInvisibles: Id,
	doubleQuoteWhitespaceOnly: Ld,
	applyForceQuotesOption: Rd,
	tryLongOrMultilineAsBlock: zd,
	forbidRootBlockScalarWithIndentIndicator: Bd,
	quoteInvalidPlain: Vd,
	fallbackToDoubleQuoted: Hd
};
function Pd(e) {
	return e.presenterOptions.quoteStyle === "single" && Md(e.allowedStylesMask, V.SINGLE_QUOTED) ? V.SINGLE_QUOTED : V.DOUBLE_QUOTED;
}
function Fd(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === V.PLAIN && (e.style = V.DOUBLE_QUOTED);
}
function Id(e) {
	e.style === V.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = V.DOUBLE_QUOTED);
}
function Ld(e) {
	e.style === V.PLAIN && /^\s+$/.test(e.node.value) && (e.style = V.DOUBLE_QUOTED);
}
function Rd(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== V.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? V.DOUBLE_QUOTED : Pd(e)));
}
function zd(e) {
	if (e.style !== V.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!Md(e.allowedStylesMask, V.LITERAL_BLOCK)) {
		n && (e.style = V.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = V.LITERAL_BLOCK);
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
	o ? e.style = V.FOLDED_BLOCK : n && (e.style = V.LITERAL_BLOCK);
}
function Bd(e) {
	e.parent === null && (e.style === V.LITERAL_BLOCK || e.style === V.FOLDED_BLOCK) && /^\n* /.test(e.node.value) && (e.style = V.DOUBLE_QUOTED);
}
function Vd(e) {
	e.style === V.PLAIN && !Md(e.allowedStylesMask, V.PLAIN) && (e.style = Pd(e));
}
function Hd(e) {
	Md(e.allowedStylesMask, e.style) || (e.style = V.DOUBLE_QUOTED);
}
var Ud = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", Wd = "[\\n\\r]", Gd = "\\uFEFF", Kd = "[ \\t]", qd = `(?:(?!(?:${Wd}|${Gd}))${Ud})`, Jd = `(?:(?!${Kd})${qd})`, Yd = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", Xd = "[-?:,\\[\\]{}#&*!|>'\"%@`]", Zd = "[,\\[\\]{}]", Qd = Jd, $d = `(?:(?!${Zd})${Jd})`, ef = `(?:(?:(?!${Xd})${Jd})|[?:-](?=${Qd}))`, tf = `(?:(?:(?!${Xd})${Jd})|[?:-](?=${$d}))`, nf = `(?:(?:(?![:#])${Qd})|:(?=${Qd}))#*`, rf = `(?:(?:(?![:#])${$d})|:(?=${$d}))#*`, af = `(?:${Kd}*${nf})*`, of = `(?:${Kd}*${rf})*`, sf = `${ef}#*${af}`, cf = `${tf}#*${of}`, lf = sf, uf = cf, df = `\\n+${nf}${af}`, ff = `\\n+${rf}${of}`, pf = `${sf}(?:${df})*`, mf = `${cf}(?:${ff})*`;
RegExp(`^(?:${pf})$`, "u"), RegExp(`^(?:${mf})$`, "u"), RegExp(`^(?:${lf})$`, "u"), RegExp(`^(?:${uf})$`, "u"), RegExp(`^(?:${Yd})*$`, "u"), RegExp(`^(?:${Yd}|\\n)*$`, "u"), RegExp(`^(?:${qd}|\\n)*$`, "u"), Object.keys(Nd).map((e) => Reflect.get(Nd, e)), Cd.DOCUMENT, Cd.SEQUENCE, Cd.MAPPING, Cd.SCALAR, Cd.ALIAS, Cd.POP, V.PLAIN, V.SINGLE_QUOTED, V.DOUBLE_QUOTED, V.LITERAL_BLOCK, V.FOLDED_BLOCK, wd.BLOCK, wd.FLOW, Td.CLIP, Td.STRIP, Td.KEEP;
// node_modules/@sidekick-coder/zenith-kit/dist/shared/facades/validator.mjs
var hf = new Zl();
hf.v;
// node_modules/@sidekick-coder/zenith-kit/dist/shared/schemas/marketplacePlugin.mjs
var gf = hf.v, _f = gf.object({
	branch: gf.string(),
	main: gf.optional(gf.boolean())
});
gf.pipe(gf.union([gf.string(), _f]), gf.transform((e) => typeof e == "string" ? { branch: e } : e));
// node_modules/@sidekick-coder/zenith-kit/dist/shared/mixins/BaseEntityMixin.mjs
function vf(e) {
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
Ql(vf);
// node_modules/@sidekick-coder/zenith-kit/dist/client/index.es.js
var yf = Object.create, bf = Object.defineProperty, xf = Object.getOwnPropertyDescriptor, Sf = Object.getOwnPropertyNames, Cf = Object.getPrototypeOf, wf = Object.prototype.hasOwnProperty, H = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Tf = (e, t) => {
	let n = {};
	for (var r in e) bf(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || bf(n, Symbol.toStringTag, { value: "Module" }), n;
}, Ef = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = Sf(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !wf.call(e, s) && s !== n && bf(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = xf(t, s)) || r.enumerable
	});
	return e;
}, Df = (e, t, n) => (n = e == null ? {} : yf(Cf(e)), Ef(t || !e || !e.__esModule || !wf.call(e, "default") ? bf(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Of = class extends Gt {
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
}, kf = /* @__PURE__ */ H(((e, t) => {
	t.exports = TypeError;
})), Af = /* @__PURE__ */ H(((e, t) => {
	t.exports = {};
})), jf = /* @__PURE__ */ H(((e, t) => {
	var n = typeof Map == "function" && Map.prototype, r = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, i = n && r && typeof r.get == "function" ? r.get : null, a = n && Map.prototype.forEach, o = typeof Set == "function" && Set.prototype, s = Object.getOwnPropertyDescriptor && o ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, c = o && s && typeof s.get == "function" ? s.get : null, l = o && Set.prototype.forEach, u = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap.prototype.has : null, d = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet.prototype.has : null, f = typeof WeakRef == "function" && WeakRef.prototype ? WeakRef.prototype.deref : null, p = Boolean.prototype.valueOf, m = Object.prototype.toString, h = Function.prototype.toString, g = String.prototype.match, _ = String.prototype.slice, v = String.prototype.replace, y = String.prototype.toUpperCase, b = String.prototype.toLowerCase, x = RegExp.prototype.test, S = Array.prototype.concat, C = Array.prototype.join, w = Array.prototype.slice, T = Math.floor, ee = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, te = Object.getOwnPropertySymbols, E = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null, D = typeof Symbol == "function" && typeof Symbol.iterator == "object", O = typeof Symbol == "function" && Symbol.toStringTag ? Symbol.toStringTag : null, ne = Object.prototype.propertyIsEnumerable, re = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
		return e.__proto__;
	} : null);
	function ie(e, t) {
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
	var ae = Af(), k = ae.custom, oe = ve(k) ? k : null, se = {
		__proto__: null,
		double: "\"",
		single: "'"
	}, ce = {
		__proto__: null,
		double: /(["\\])/g,
		single: /(['\\])/g
	};
	t.exports = function e(t, n, r, o) {
		var s = n || {};
		if (xe(s, "quoteStyle") && !xe(se, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (xe(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !xe(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (xe(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (xe(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return je(t, s);
		if (typeof t == "number") {
			if (t === 0) return 1e400 / t > 0 ? "0" : "-0";
			var f = String(t);
			return d ? ie(t, f) : f;
		}
		if (typeof t == "bigint") {
			var m = String(t) + "n";
			return d ? ie(t, m) : m;
		}
		var h = s.depth === void 0 ? 5 : s.depth;
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return de(t) ? "[Array]" : "[Object]";
		var g = Le(s, r);
		if (o === void 0) o = [];
		else if (we(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return xe(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !pe(t)) {
			var x = Ce(t), T = ze(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (ve(t)) {
			var te = D ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : E.call(t);
			return typeof t == "object" && !D ? Ne(te) : te;
		}
		if (Ae(t)) {
			for (var k = "<" + b.call(String(t.nodeName)), ce = t.attributes || [], A = 0; A < ce.length; A++) k += " " + ce[A].name + "=" + le(ue(ce[A].value), "double", s);
			return k += ">", t.childNodes && t.childNodes.length && (k += "..."), k += "</" + b.call(String(t.nodeName)) + ">", k;
		}
		if (de(t)) {
			if (t.length === 0) return "[]";
			var be = ze(t, y);
			return g && !Ie(be) ? "[" + Re(be, g) + "]" : "[ " + C.call(be, ", ") + " ]";
		}
		if (me(t)) {
			var Me = ze(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !ne.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), Me), ", ") + " }" : Me.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(Me, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (oe && typeof t[oe] == "function" && ae) return ae(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (Te(t)) {
			var Be = [];
			return a && a.call(t, function(e, n) {
				Be.push(y(n, t, !0) + " => " + y(e, t));
			}), Fe("Map", i.call(t), Be, g);
		}
		if (Oe(t)) {
			var Ve = [];
			return l && l.call(t, function(e) {
				Ve.push(y(e, t));
			}), Fe("Set", c.call(t), Ve, g);
		}
		if (Ee(t)) return Pe("WeakMap");
		if (ke(t)) return Pe("WeakSet");
		if (De(t)) return Pe("WeakRef");
		if (ge(t)) return Ne(y(Number(t)));
		if (ye(t)) return Ne(y(ee.call(t)));
		if (_e(t)) return Ne(p.call(t));
		if (he(t)) return Ne(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!fe(t) && !pe(t)) {
			var He = ze(t, y), Ue = re ? re(t) === Object.prototype : t instanceof Object || t.constructor === Object, We = t instanceof Object ? "" : "null prototype", Ge = !Ue && O && Object(t) === t && O in t ? _.call(Se(t), 8, -1) : We ? "Object" : "", Ke = (Ue || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (Ge || We ? "[" + C.call(S.call([], Ge || [], We || []), ": ") + "] " : "");
			return He.length === 0 ? Ke + "{}" : g ? Ke + "{" + Re(He, g) + "}" : Ke + "{ " + C.call(He, ", ") + " }";
		}
		return String(t);
	};
	function le(e, t, n) {
		var r = se[n.quoteStyle || t];
		return r + e + r;
	}
	function ue(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function A(e) {
		return !O || !(typeof e == "object" && (O in e || e[O] !== void 0));
	}
	function de(e) {
		return Se(e) === "[object Array]" && A(e);
	}
	function fe(e) {
		return Se(e) === "[object Date]" && A(e);
	}
	function pe(e) {
		return Se(e) === "[object RegExp]" && A(e);
	}
	function me(e) {
		return Se(e) === "[object Error]" && A(e);
	}
	function he(e) {
		return Se(e) === "[object String]" && A(e);
	}
	function ge(e) {
		return Se(e) === "[object Number]" && A(e);
	}
	function _e(e) {
		return Se(e) === "[object Boolean]" && A(e);
	}
	function ve(e) {
		if (D) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	function ye(e) {
		if (!e || typeof e != "object" || !ee) return !1;
		try {
			return ee.call(e), !0;
		} catch {}
		return !1;
	}
	var be = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function xe(e, t) {
		return be.call(e, t);
	}
	function Se(e) {
		return m.call(e);
	}
	function Ce(e) {
		if (e.name) return e.name;
		var t = g.call(h.call(e), /^function\s*([\w$]+)/);
		return t ? t[1] : null;
	}
	function we(e, t) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
	function Te(e) {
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
	function Ee(e) {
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
	function De(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function Oe(e) {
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
	function ke(e) {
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
	function Ae(e) {
		return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" && e instanceof HTMLElement || typeof e.nodeName == "string" && typeof e.getAttribute == "function";
	}
	function je(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return je(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = ce[t.quoteStyle || "single"];
		return i.lastIndex = 0, le(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, Me), "single", t);
	}
	function Me(e) {
		var t = e.charCodeAt(0), n = {
			8: "b",
			9: "t",
			10: "n",
			12: "f",
			13: "r"
		}[t];
		return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + y.call(t.toString(16));
	}
	function Ne(e) {
		return "Object(" + e + ")";
	}
	function Pe(e) {
		return e + " { ? }";
	}
	function Fe(e, t, n, r) {
		var i = r ? Re(n, r) : C.call(n, ", ");
		return e + " (" + t + ") {" + i + "}";
	}
	function Ie(e) {
		for (var t = 0; t < e.length; t++) if (we(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function Le(e, t) {
		var n;
		if (e.indent === "	") n = "	";
		else if (typeof e.indent == "number" && e.indent > 0) n = C.call(Array(e.indent + 1), " ");
		else return null;
		return {
			base: n,
			prev: C.call(Array(t + 1), n)
		};
	}
	function Re(e, t) {
		if (e.length === 0) return "";
		var n = "\n" + t.prev + t.base;
		return n + C.call(e, "," + n) + "\n" + t.prev;
	}
	function ze(e, t) {
		var n = de(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = xe(e, i) ? t(e[i], e) : "";
		}
		var a = typeof te == "function" ? te(e) : [], o;
		if (D) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) xe(e, c) && (n && String(Number(c)) === c && c < e.length || D && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof te == "function") for (var l = 0; l < a.length; l++) ne.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), Mf = /* @__PURE__ */ H(((e, t) => {
	var n = jf(), r = kf(), i = function(e, t, n) {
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
})), Nf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Object;
})), Pf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Error;
})), Ff = /* @__PURE__ */ H(((e, t) => {
	t.exports = EvalError;
})), If = /* @__PURE__ */ H(((e, t) => {
	t.exports = RangeError;
})), Lf = /* @__PURE__ */ H(((e, t) => {
	t.exports = ReferenceError;
})), Rf = /* @__PURE__ */ H(((e, t) => {
	t.exports = SyntaxError;
})), zf = /* @__PURE__ */ H(((e, t) => {
	t.exports = URIError;
})), Bf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Math.abs;
})), Vf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Math.floor;
})), Hf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Math.max;
})), Uf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Math.min;
})), Wf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Math.pow;
})), Gf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Math.round;
})), Kf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), qf = /* @__PURE__ */ H(((e, t) => {
	var n = Kf();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), Jf = /* @__PURE__ */ H(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), Yf = /* @__PURE__ */ H(((e, t) => {
	var n = Jf();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), Xf = /* @__PURE__ */ H(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), Zf = /* @__PURE__ */ H(((e, t) => {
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
})), Qf = /* @__PURE__ */ H(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = Zf();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), $f = /* @__PURE__ */ H(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), ep = /* @__PURE__ */ H(((e, t) => {
	t.exports = Nf().getPrototypeOf || null;
})), tp = /* @__PURE__ */ H(((e, t) => {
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
})), np = /* @__PURE__ */ H(((e, t) => {
	var n = tp();
	t.exports = Function.prototype.bind || n;
})), rp = /* @__PURE__ */ H(((e, t) => {
	t.exports = Function.prototype.call;
})), ip = /* @__PURE__ */ H(((e, t) => {
	t.exports = Function.prototype.apply;
})), ap = /* @__PURE__ */ H(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), op = /* @__PURE__ */ H(((e, t) => {
	var n = np(), r = ip(), i = rp();
	t.exports = ap() || n.call(i, r);
})), sp = /* @__PURE__ */ H(((e, t) => {
	var n = np(), r = kf(), i = rp(), a = op();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), cp = /* @__PURE__ */ H(((e, t) => {
	var n = sp(), r = Yf(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), lp = /* @__PURE__ */ H(((e, t) => {
	var n = $f(), r = ep(), i = cp();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), up = /* @__PURE__ */ H(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = np().call(n, r);
})), dp = /* @__PURE__ */ H(((e, t) => {
	var n, r = Nf(), i = Pf(), a = Ff(), o = If(), s = Lf(), c = Rf(), l = kf(), u = zf(), d = Bf(), f = Vf(), p = Hf(), m = Uf(), h = Wf(), g = Gf(), _ = qf(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = Yf(), x = Xf(), S = function() {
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
	}() : S, w = Qf()(), T = lp(), ee = ep(), te = $f(), E = ip(), D = rp(), O = {}, ne = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), re = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": O,
		"%AsyncGenerator%": O,
		"%AsyncGeneratorFunction%": O,
		"%AsyncIteratorPrototype%": O,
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
		"%GeneratorFunction%": O,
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
		"%TypedArray%": ne,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": D,
		"%Function.prototype.apply%": E,
		"%Object.defineProperty%": x,
		"%Object.getPrototypeOf%": ee,
		"%Math.abs%": d,
		"%Math.floor%": f,
		"%Math.max%": p,
		"%Math.min%": m,
		"%Math.pow%": h,
		"%Math.round%": g,
		"%Math.sign%": _,
		"%Reflect.getPrototypeOf%": te
	};
	if (T) try {
		null.error;
	} catch (e) {
		re["%Error.prototype%"] = T(T(e));
	}
	var ie = function e(t) {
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
		return re[t] = n, n;
	}, ae = {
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
	}, k = np(), oe = up(), se = k.call(D, Array.prototype.concat), ce = k.call(E, Array.prototype.splice), le = k.call(D, String.prototype.replace), ue = k.call(D, String.prototype.slice), A = k.call(D, RegExp.prototype.exec), de = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, fe = /\\(\\)?/g, pe = function(e) {
		var t = ue(e, 0, 1), n = ue(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return le(e, de, function(e, t, n, i) {
			r[r.length] = n ? le(i, fe, "$1") : t || e;
		}), r;
	}, me = function(e, t) {
		var n = e, r;
		if (oe(ae, n) && (r = ae[n], n = "%" + r[0] + "%"), oe(re, n)) {
			var i = re[n];
			if (i === O && (i = ie(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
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
		if (A(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = pe(e), r = n.length > 0 ? n[0] : "", i = me("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], ce(n, se([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = ue(p, 0, 1), h = ue(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", oe(re, a)) o = re[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = oe(o, p), o = o[p];
				f && !s && (re[a] = o);
			}
		}
		return o;
	};
})), fp = /* @__PURE__ */ H(((e, t) => {
	var n = dp(), r = sp(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), pp = /* @__PURE__ */ H(((e, t) => {
	var n = dp(), r = fp(), i = jf(), a = kf(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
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
})), mp = /* @__PURE__ */ H(((e, t) => {
	var n = dp(), r = fp(), i = jf(), a = pp(), o = kf(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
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
})), hp = /* @__PURE__ */ H(((e, t) => {
	var n = kf(), r = jf(), i = Mf(), a = pp(), o = mp() || a || i;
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
})), gp = /* @__PURE__ */ H(((e, t) => {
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
})), _p = /* @__PURE__ */ H(((e, t) => {
	var n = gp(), r = hp(), i = Xf(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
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
			var ee = [t].concat(n);
			if (r && typeof r.arrayLimit == "number" && ee.length > r.arrayLimit) {
				if (r.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				return c(v(ee, r), ee.length - 1);
			}
			return ee;
		}
		var te = t;
		if (o(t) && !o(n) && (te = v(t, r), m(t) && p(te, t.length - 1)), o(t) && o(n)) {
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
		}, te);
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
	}, ee = typeof Symbol == "function" && typeof Symbol.toPrimitive == "symbol", te = Array.prototype.join, E = Array.prototype.toString, D = Object.prototype.toString, O = function e(t, n) {
		if (!t || typeof t != "object" && typeof t != "function" || ee && t[Symbol.toPrimitive] != null) return t;
		if (o(t) && t.toString === E && t.join === te) {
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
		return D.call(t);
	}, ne = 1024;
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
			if (typeof e == "symbol" ? o = Symbol.prototype.toString.call(e) : typeof e != "string" && (o = String(O(e))), r === "iso-8859-1") return escape(o).replace(/%u[0-9a-f]{4}/gi, function(e) {
				return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
			}).replace(/\+/g, "%2B");
			for (var s = "", c = 0; c < o.length; c += ne) {
				var l = o.length >= ne ? o.slice(c, c + ne) : o;
				if (c + ne < o.length) {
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
		toCoercible: O
	};
})), vp = /* @__PURE__ */ H(((e, t) => {
	var n = hp(), r = _p(), i = gp(), a = Object.prototype.hasOwnProperty, o = {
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
	}, m = {}, h = function e(t, i, a, o, c, u, d, h, g, _, v, y, b, x, S, C, w, T, ee, te) {
		var E = t;
		if (te > ee) throw RangeError("Input depth exceeded depth option of " + ee);
		for (var D = T, O = 0, ne = !1; (D = D.get(m)) !== void 0 && !ne;) {
			var re = D.get(t);
			if (O += 1, re !== void 0) {
				if (re === O) throw RangeError("Cyclic object value");
				ne = !0;
			}
			D.get(m) === void 0 && (O = 0);
		}
		if (E = typeof _ == "function" ? _(i, E) : E, E instanceof Date ? E = b(E) : a === "comma" && s(E) && (E = r.maybeMap(E, function(e) {
			return e instanceof Date ? b(e) : e;
		})), E === null) {
			if (u) return S(g && !C ? g(i, f.encoder, w, "key", x) : i);
			E = "";
		}
		if (p(E) || r.isBuffer(E)) return g ? [S(C ? i : g(i, f.encoder, w, "key", x)) + "=" + S(g(E, f.encoder, w, "value", x))] : [S(i) + "=" + S(String(E))];
		var ie = [];
		if (E === void 0) return ie;
		var ae;
		if (a === "comma" && s(E)) C && g && (E = r.maybeMap(E, function(e) {
			return e == null ? e : g(e, f.encoder, w, "value", x);
		})), ae = [{ value: E.length > 0 ? r.toCoercible(E).join(",") || null : void 0 }];
		else if (s(_)) ae = _;
		else {
			var k = Object.keys(E);
			ae = v ? k.sort(v) : k;
		}
		var oe = String(i), se = o && s(E) && E.length === 1 ? oe + "[]" : oe;
		if (c && s(E) && E.length === 0 && Object.keys(E).length === 0) return S(g && !C ? g(se, f.encoder, w, "key", x) : se) + "[]";
		for (var ce = 0; ce < ae.length; ++ce) {
			var le = ae[ce], ue = typeof le == "object" && le && le.value !== void 0 ? le.value : E[le];
			if (!(d && ue === null)) {
				var A = y && h ? String(le).replace(/\./g, "%2E") : String(le), de = s(E) ? typeof a == "function" ? a(se, A) : se : se + (y ? "." + A : "[" + A + "]");
				T.set(t, O);
				var fe = n();
				fe.set(m, T), l(ie, e(ue, de, a, o, c, u, d, h, a === "comma" && C && s(E) ? null : g, _, v, y, b, x, S, C, w, fe, ee, te + 1));
			}
		}
		return ie;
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
})), yp = /* @__PURE__ */ H(((e, t) => {
	var n = hp(), r = _p(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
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
})), bp = /* @__PURE__ */ Df((/* @__PURE__ */ H(((e, t) => {
	var n = vp(), r = yp();
	t.exports = {
		formats: gp(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function xp(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
xp.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Sp = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, Cp = class {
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
		if (!this.entries.has(t)) throw new Sp(`Entry with key "${String(t)}" not found in container.`);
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
}, wp = globalThis.clientContainer || new Cp();
globalThis.clientContainer = wp;
var Tp = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, Ep = wp.proxy(Tp), Dp = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && Ep.error(t.message), t;
		}
		return Ep.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = bp.default.stringify(t, { arrayFormat: "brackets" });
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
		return xp(() => this.fetch(e, t));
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
}, Op = /^[a-z0-9]+(-[a-z0-9]+)*$/, kp = (e, t, n, r = "") => {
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
		return t && !Ap(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !Ap(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !Ap(e, n) ? null : e;
	}
	return null;
}, Ap = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function jp(e, t) {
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
var Mp = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), Np = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), Pp = Object.freeze({
	...Mp,
	...Np
}), Fp = Object.freeze({
	...Pp,
	body: "",
	hidden: !1
});
function Ip(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function Lp(e, t) {
	let n = Ip(e, t);
	for (let r in Fp) r in Np ? r in e && !(r in n) && (n[r] = Np[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function Rp(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = Lp(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), Lp(e, a);
}
function zp(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = jp(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, Rp(e, i, a)), n.push(i));
	}
	return n;
}
var Bp = {
	provider: "",
	aliases: {},
	not_found: {},
	...Mp
};
function Vp(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function Hp(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !Vp(e, Bp)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !Vp(t, Fp)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !Vp(t, Fp)) return null;
	}
	return t;
}
var Up = Object.create(null);
function Wp(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function Gp(e, t) {
	let n = Up[e] || (Up[e] = Object.create(null));
	return n[t] || (n[t] = Wp(e, t));
}
function Kp(e, t) {
	return Hp(t) ? zp(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function qp(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var Jp = !1;
function Yp(e) {
	return typeof e == "boolean" && (Jp = e), Jp;
}
function Xp(e) {
	let t = typeof e == "string" ? kp(e, !0, Jp) : e;
	if (t) {
		let e = Gp(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function Zp(e, t) {
	let n = kp(e, !0, Jp);
	if (!n) return !1;
	let r = Gp(n.provider, n.prefix);
	return t ? qp(r, n.name, t) : (r.missing.add(n.name), !0);
}
function Qp(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), Jp && !t && !e.prefix) {
		let t = !1;
		return Hp(e) && (e.prefix = "", zp(e, (e, n) => {
			Zp(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return Ap({
		prefix: n,
		name: "a"
	}) ? !!Kp(Gp(t, n), e) : !1;
}
var $p = Object.freeze({
	width: null,
	height: null
}), em = Object.freeze({
	...$p,
	...Np
}), tm = /(-?[0-9.]*[0-9]+[0-9.]*)/g, nm = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function rm(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(tm);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = nm.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function im(e, t = "defs") {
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
function am(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function om(e, t, n) {
	let r = im(e);
	return am(r.defs, t + r.content + n);
}
var sm = (e) => e === "unset" || e === "undefined" || e === "none";
function cm(e, t) {
	let n = {
		...Pp,
		...e
	}, r = {
		...em,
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
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = om(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = rm(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? rm(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		sm(t) || (f[e] = t.toString());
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
var lm = /\sid="(\S+)"/g, um = /* @__PURE__ */ new Map();
function dm(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = um.get(e) || 0;
	return um.set(e, t + 1), t ? `${e}${t}` : e;
}
function fm(e) {
	let t = [], n;
	for (; n = lm.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = dm(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var pm = Object.create(null);
function mm(e, t) {
	pm[e] = t;
}
function hm(e) {
	return pm[e] || pm[""];
}
function gm(e) {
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
var _m = Object.create(null);
_m[""] = gm({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function vm(e, t) {
	let n = gm(t);
	return n !== null && (_m[e] = n, !0);
}
function ym(e) {
	return _m[e];
}
var bm = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function xm(e, t) {
	let n = ym(e);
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
function Sm(e) {
	return e === 404;
}
var Cm = (e, t, n) => {
	let r = [], i = xm(e, t), a = "icons", o = {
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
function wm(e) {
	if (typeof e == "string") {
		let t = ym(e);
		if (t) return t.path;
	}
	return "/";
}
var Tm = {
	prepare: Cm,
	send: (e, t, n) => {
		if (!bm) {
			n("abort", 424);
			return;
		}
		let r = wm(t.provider);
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
		bm(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n(Sm(t) ? "abort" : "next", t);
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
function Em(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function Dm(e) {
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
			}), a.pending.length !== o && (n || Em([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var Om = 0;
function km(e, t, n) {
	let r = Om++, i = Em.bind(null, n, r);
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
function Am(e) {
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
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = Gp(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function jm(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? kp(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var Mm = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function Nm(e, t, n, r) {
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
function Pm(e) {
	let t = {
		...Mm,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = Nm(t, e, i, (e, t) => {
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
function Fm() {}
var Im = Object.create(null);
function Lm(e) {
	if (!Im[e]) {
		let t = ym(e);
		if (!t) return;
		Im[e] = {
			config: t,
			redundancy: Pm(t)
		};
	}
	return Im[e];
}
function Rm(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = hm(e);
		if (!t) return n(void 0, 424), Fm;
		i = t.send;
		let a = Lm(e);
		a && (r = a.redundancy);
	} else {
		let t = gm(e);
		if (t) {
			r = Pm(t);
			let n = hm(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), Fm) : r.query(t, i, n)().abort;
}
function zm() {}
function Bm(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, Dm(e);
	}));
}
function Vm(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(Op) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function Hm(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!Kp(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), Bm(e);
}
function Um(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function Wm(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			Um(e.loadIcons(r, n, t), (t) => {
				Hm(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				Um(i(r, n, t), (t) => {
					Hm(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = Vm(r);
		if (o.length && Hm(e, o, null), !a.length) return;
		let s = n.match(Op) ? hm(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			Rm(t, n, (t) => {
				Hm(e, n.icons, t);
			});
		}) : Hm(e, a, null);
	}));
}
var Gm = (e, t) => {
	let n = Am(jm(e, !0, Yp()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, zm);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(Gp(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = Gp(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && Wm(e, t);
	}), t ? km(t, n, i) : zm;
};
function Km(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in $p ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var qm = /[\s,]+/;
function Jm(e, t) {
	t.split(qm).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function Ym(e, t = 0) {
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
function Xm(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function Zm(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function Qm(e) {
	return "data:image/svg+xml," + Zm(e);
}
function $m(e) {
	return "url(\"" + Qm(e) + "\")";
}
var eh = {
	...em,
	inline: !1
}, th = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, nh = { display: "inline-block" }, rh = { backgroundColor: "currentColor" }, ih = { backgroundColor: "transparent" }, ah = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, oh = {
	webkitMask: rh,
	mask: rh,
	background: ih
};
for (let e in oh) {
	let t = oh[e];
	for (let n in ah) t[e + n] = ah[n];
}
var sh = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	sh[e + "-flip"] = t, sh[e.slice(0, 1) + "-flip"] = t, sh[e + "Flip"] = t;
});
function ch(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var lh = (e, t) => {
	let n = Km(eh, t), r = { ...th }, i = t.mode || "svg", a = {}, s = t.style, c = typeof s == "object" && !(s instanceof Array) ? s : {};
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
				typeof i == "string" ? n[e] = Ym(i) : typeof i == "number" && (n[e] = i);
				break;
			case "ariaHidden":
			case "aria-hidden":
				i !== !0 && i !== "true" && delete r["aria-hidden"];
				break;
			default: {
				let t = sh[e];
				t ? (i === !0 || i === "true" || i === 1) && (n[t] = !0) : eh[e] === void 0 && (r[e] = i);
			}
		}
	}
	typeof t.flip == "string" && Jm(n, t.flip);
	let l = cm(e, n), u = l.attributes;
	if (n.inline && (a.verticalAlign = "-0.125em"), i === "svg") return r.style = {
		...a,
		...c
	}, Object.assign(r, u), r.innerHTML = fm(l.body), o("svg", r);
	let { body: d, width: f, height: p } = e, m = i === "mask" || i !== "bg" && d.indexOf("currentColor") !== -1, h = Xm(d, {
		...u,
		width: f + "",
		height: p + ""
	});
	return r.style = {
		...a,
		"--svg": $m(h),
		width: ch(u.width),
		height: ch(u.height),
		...nh,
		...m ? rh : ih,
		...c
	}, o("span", r);
};
if (Yp(!0), mm("", Tm), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !Qp(e)) && console.error(n);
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
				vm(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var uh = {
	...Pp,
	body: ""
};
i((e, { emit: t }) => {
	let n = m(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = m(!!e.ssr), a = m(""), o = h(null);
	function s() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return a.value = "", { data: i };
		let o;
		if (typeof i != "string" || (o = kp(i, !1, !0)) === null) return null;
		let s = Xp(o);
		if (!s) {
			let e = n.value;
			return e && e.name === i || (s === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: Gm([o], u)
			}), null;
		}
		r(), a.value !== i && (a.value = i, c(() => {
			t("load", i);
		}));
		let l = e.customise;
		if (l) {
			s = Object.assign({}, s);
			let e = l(s.body, o.name, o.prefix, o.provider);
			typeof e == "string" && (s.body = e);
		}
		let d = ["iconify"];
		return o.prefix !== "" && d.push("iconify--" + o.prefix), o.provider !== "" && d.push("iconify--" + o.provider), {
			data: s,
			classes: d
		};
	}
	function u() {
		let e = s();
		e ? e.data !== o.value?.data && (o.value = e) : o.value = null;
	}
	return i.value ? u() : l(() => {
		i.value = !0, u();
	}), _(() => e.icon, u), f(r), () => {
		let t = o.value;
		if (!t) return lh(uh, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), lh({
			...Pp,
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
});
var dh = class e {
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
}, fh = wp.proxy(dh), ph = wp.proxy(Of), mh = class {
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
		if (!t) throw new Sp(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, ph.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, ph.emit("layout:set-options", e);
	}
}, hh = class {
	id;
	aliases;
	order;
	async register() {}
	async load() {}
	async boot() {}
	async shutdown() {}
}, gh = typeof global == "object" && global && global.Object === Object && global, _h = typeof self == "object" && self && self.Object === Object && self, vh = gh || _h || Function("return this")(), yh = vh.Symbol, bh = Object.prototype, xh = bh.hasOwnProperty, Sh = bh.toString, Ch = yh ? yh.toStringTag : void 0;
function wh(e) {
	var t = xh.call(e, Ch), n = e[Ch];
	try {
		e[Ch] = void 0;
		var r = !0;
	} catch {}
	var i = Sh.call(e);
	return r && (t ? e[Ch] = n : delete e[Ch]), i;
}
var Th = Object.prototype.toString;
function Eh(e) {
	return Th.call(e);
}
var Dh = "[object Null]", Oh = "[object Undefined]", kh = yh ? yh.toStringTag : void 0;
function Ah(e) {
	return e == null ? e === void 0 ? Oh : Dh : kh && kh in Object(e) ? wh(e) : Eh(e);
}
function jh(e) {
	return typeof e == "object" && !!e;
}
var Mh = "[object Symbol]";
function Nh(e) {
	return typeof e == "symbol" || jh(e) && Ah(e) == Mh;
}
function Ph(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var Fh = Array.isArray, Ih = 1 / 0, Lh = yh ? yh.prototype : void 0, Rh = Lh ? Lh.toString : void 0;
function zh(e) {
	if (typeof e == "string") return e;
	if (Fh(e)) return Ph(e, zh) + "";
	if (Nh(e)) return Rh ? Rh.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Ih ? "-0" : t;
}
function Bh(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
function Vh(e) {
	return e;
}
var Hh = "[object AsyncFunction]", Uh = "[object Function]", Wh = "[object GeneratorFunction]", Gh = "[object Proxy]";
function Kh(e) {
	if (!Bh(e)) return !1;
	var t = Ah(e);
	return t == Uh || t == Wh || t == Hh || t == Gh;
}
var qh = vh["__core-js_shared__"], Jh = function() {
	var e = /[^.]+$/.exec(qh && qh.keys && qh.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Yh(e) {
	return !!Jh && Jh in e;
}
var Xh = Function.prototype.toString;
function Zh(e) {
	if (e != null) {
		try {
			return Xh.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var Qh = /[\\^$.*+?()[\]{}|]/g, $h = /^\[object .+?Constructor\]$/, eg = Function.prototype, tg = Object.prototype, ng = eg.toString, rg = tg.hasOwnProperty, ig = RegExp("^" + ng.call(rg).replace(Qh, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function ag(e) {
	return !Bh(e) || Yh(e) ? !1 : (Kh(e) ? ig : $h).test(Zh(e));
}
function og(e, t) {
	return e?.[t];
}
function sg(e, t) {
	var n = og(e, t);
	return ag(n) ? n : void 0;
}
var cg = sg(vh, "WeakMap");
function lg(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var ug = 800, dg = 16, fg = Date.now;
function pg(e) {
	var t = 0, n = 0;
	return function() {
		var r = fg(), i = dg - (r - n);
		if (n = r, i > 0) {
			if (++t >= ug) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
function mg(e) {
	return function() {
		return e;
	};
}
var hg = function() {
	try {
		var e = sg(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}(), gg = pg(hg ? function(e, t) {
	return hg(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: mg(t),
		writable: !0
	});
} : Vh);
function _g(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
var vg = 0x1fffffffffffff, yg = /^(?:0|[1-9]\d*)$/;
function bg(e, t) {
	var n = typeof e;
	return t ??= vg, !!t && (n == "number" || n != "symbol" && yg.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
function xg(e, t, n) {
	t == "__proto__" && hg ? hg(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function Sg(e, t) {
	return e === t || e !== e && t !== t;
}
var Cg = Object.prototype.hasOwnProperty;
function wg(e, t, n) {
	var r = e[t];
	(!(Cg.call(e, t) && Sg(r, n)) || n === void 0 && !(t in e)) && xg(e, t, n);
}
function Tg(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? xg(n, s, c) : wg(n, s, c);
	}
	return n;
}
var Eg = Math.max;
function Dg(e, t, n) {
	return t = Eg(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = Eg(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), lg(e, this, s);
	};
}
function Og(e, t) {
	return gg(Dg(e, t, Vh), e + "");
}
var kg = 0x1fffffffffffff;
function Ag(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= kg;
}
function jg(e) {
	return e != null && Ag(e.length) && !Kh(e);
}
function Mg(e, t, n) {
	if (!Bh(n)) return !1;
	var r = typeof t;
	return (r == "number" ? jg(n) && bg(t, n.length) : r == "string" && t in n) ? Sg(n[t], e) : !1;
}
function Ng(e) {
	return Og(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && Mg(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
var Pg = Object.prototype;
function Fg(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Pg);
}
function Ig(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
var Lg = "[object Arguments]";
function Rg(e) {
	return jh(e) && Ah(e) == Lg;
}
var zg = Object.prototype, Bg = zg.hasOwnProperty, Vg = zg.propertyIsEnumerable, Hg = Rg(function() {
	return arguments;
}()) ? Rg : function(e) {
	return jh(e) && Bg.call(e, "callee") && !Vg.call(e, "callee");
};
function Ug() {
	return !1;
}
var Wg = typeof exports == "object" && exports && !exports.nodeType && exports, Gg = Wg && typeof module == "object" && module && !module.nodeType && module, Kg = Gg && Gg.exports === Wg ? vh.Buffer : void 0, qg = (Kg ? Kg.isBuffer : void 0) || Ug, Jg = "[object Arguments]", Yg = "[object Array]", Xg = "[object Boolean]", Zg = "[object Date]", Qg = "[object Error]", $g = "[object Function]", e_ = "[object Map]", t_ = "[object Number]", n_ = "[object Object]", r_ = "[object RegExp]", i_ = "[object Set]", a_ = "[object String]", o_ = "[object WeakMap]", s_ = "[object ArrayBuffer]", c_ = "[object DataView]", l_ = "[object Float32Array]", u_ = "[object Float64Array]", d_ = "[object Int8Array]", f_ = "[object Int16Array]", p_ = "[object Int32Array]", m_ = "[object Uint8Array]", h_ = "[object Uint8ClampedArray]", g_ = "[object Uint16Array]", __ = "[object Uint32Array]", U = {};
U[l_] = U[u_] = U[d_] = U[f_] = U[p_] = U[m_] = U[h_] = U[g_] = U[__] = !0, U[Jg] = U[Yg] = U[s_] = U[Xg] = U[c_] = U[Zg] = U[Qg] = U[$g] = U[e_] = U[t_] = U[n_] = U[r_] = U[i_] = U[a_] = U[o_] = !1;
function v_(e) {
	return jh(e) && Ag(e.length) && !!U[Ah(e)];
}
function y_(e) {
	return function(t) {
		return e(t);
	};
}
var b_ = typeof exports == "object" && exports && !exports.nodeType && exports, x_ = b_ && typeof module == "object" && module && !module.nodeType && module, S_ = x_ && x_.exports === b_ && gh.process, C_ = function() {
	try {
		return x_ && x_.require && x_.require("util").types || S_ && S_.binding && S_.binding("util");
	} catch {}
}(), w_ = C_ && C_.isTypedArray, T_ = w_ ? y_(w_) : v_, E_ = Object.prototype.hasOwnProperty;
function D_(e, t) {
	var n = Fh(e), r = !n && Hg(e), i = !n && !r && qg(e), a = !n && !r && !i && T_(e), o = n || r || i || a, s = o ? Ig(e.length, String) : [], c = s.length;
	for (var l in e) (t || E_.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || bg(l, c))) && s.push(l);
	return s;
}
function O_(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var k_ = O_(Object.keys, Object), A_ = Object.prototype.hasOwnProperty;
function j_(e) {
	if (!Fg(e)) return k_(e);
	var t = [];
	for (var n in Object(e)) A_.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function M_(e) {
	return jg(e) ? D_(e) : j_(e);
}
var N_ = Ng(function(e, t, n, r) {
	Tg(t, M_(t), e, r);
}), P_ = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, F_ = /^\w*$/;
function I_(e, t) {
	if (Fh(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Nh(e) ? !0 : F_.test(e) || !P_.test(e) || t != null && e in Object(t);
}
var L_ = sg(Object, "create"), R_ = "__lodash_hash_undefined__", z_ = Object.prototype.hasOwnProperty, B_ = Object.prototype.hasOwnProperty, V_ = "__lodash_hash_undefined__";
function H_(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
H_.prototype.clear = function() {
	this.__data__ = L_ ? L_(null) : {}, this.size = 0;
}, H_.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, H_.prototype.get = function(e) {
	var t = this.__data__;
	if (L_) {
		var n = t[e];
		return n === R_ ? void 0 : n;
	}
	return z_.call(t, e) ? t[e] : void 0;
}, H_.prototype.has = function(e) {
	var t = this.__data__;
	return L_ ? t[e] !== void 0 : B_.call(t, e);
}, H_.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = L_ && t === void 0 ? V_ : t, this;
};
function U_(e, t) {
	for (var n = e.length; n--;) if (Sg(e[n][0], t)) return n;
	return -1;
}
var W_ = Array.prototype.splice;
function G_(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
G_.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, G_.prototype.delete = function(e) {
	var t = this.__data__, n = U_(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : W_.call(t, n, 1), --this.size, !0);
}, G_.prototype.get = function(e) {
	var t = this.__data__, n = U_(t, e);
	return n < 0 ? void 0 : t[n][1];
}, G_.prototype.has = function(e) {
	return U_(this.__data__, e) > -1;
}, G_.prototype.set = function(e, t) {
	var n = this.__data__, r = U_(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var K_ = sg(vh, "Map");
function q_(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function J_(e, t) {
	var n = e.__data__;
	return q_(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function Y_(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Y_.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new H_(),
		map: new (K_ || G_)(),
		string: new H_()
	};
}, Y_.prototype.delete = function(e) {
	var t = J_(this, e).delete(e);
	return this.size -= +!!t, t;
}, Y_.prototype.get = function(e) {
	return J_(this, e).get(e);
}, Y_.prototype.has = function(e) {
	return J_(this, e).has(e);
}, Y_.prototype.set = function(e, t) {
	var n = J_(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var X_ = "Expected a function";
function Z_(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(X_);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Z_.Cache || Y_)(), n;
}
Z_.Cache = Y_;
var Q_ = 500;
function $_(e) {
	var t = Z_(e, function(e) {
		return n.size === Q_ && n.clear(), e;
	}), n = t.cache;
	return t;
}
var e1 = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t1 = /\\(\\)?/g, n1 = $_(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(e1, function(e, n, r, i) {
		t.push(r ? i.replace(t1, "$1") : n || e);
	}), t;
});
function r1(e) {
	return e == null ? "" : zh(e);
}
function i1(e, t) {
	return Fh(e) ? e : I_(e, t) ? [e] : n1(r1(e));
}
var a1 = 1 / 0;
function o1(e) {
	if (typeof e == "string" || Nh(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -a1 ? "-0" : t;
}
function s1(e, t) {
	t = i1(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[o1(t[n++])];
	return n && n == r ? e : void 0;
}
function c1(e, t, n) {
	var r = e == null ? void 0 : s1(e, t);
	return r === void 0 ? n : r;
}
function l1(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
var u1 = O_(Object.getPrototypeOf, Object), d1 = "[object Object]", f1 = Function.prototype, p1 = Object.prototype, m1 = f1.toString, h1 = p1.hasOwnProperty, g1 = m1.call(Object);
function _1(e) {
	if (!jh(e) || Ah(e) != d1) return !1;
	var t = u1(e);
	if (t === null) return !0;
	var n = h1.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && m1.call(n) == g1;
}
var v1 = "[object DOMException]", y1 = "[object Error]";
function b1(e) {
	if (!jh(e)) return !1;
	var t = Ah(e);
	return t == y1 || t == v1 || typeof e.message == "string" && typeof e.name == "string" && !_1(e);
}
var x1 = Og(function(e, t) {
	try {
		return lg(e, void 0, t);
	} catch (e) {
		return b1(e) ? e : Error(e);
	}
});
function S1(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function C1(e) {
	return function(t) {
		return e?.[t];
	};
}
var w1 = "\\ud800-\\udfff", T1 = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", E1 = "\\u2700-\\u27bf", D1 = "a-z\\xdf-\\xf6\\xf8-\\xff", O1 = "\\xac\\xb1\\xd7\\xf7", k1 = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", A1 = "\\u2000-\\u206f", j1 = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", M1 = "A-Z\\xc0-\\xd6\\xd8-\\xde", N1 = "\\ufe0e\\ufe0f", P1 = O1 + k1 + A1 + j1, F1 = "['’]", I1 = "[" + P1 + "]", L1 = "[" + T1 + "]", R1 = "\\d+", z1 = "[" + E1 + "]", B1 = "[" + D1 + "]", V1 = "[^" + w1 + P1 + R1 + E1 + D1 + M1 + "]", H1 = "(?:" + L1 + "|\\ud83c[\\udffb-\\udfff])", U1 = "[^" + w1 + "]", W1 = "(?:\\ud83c[\\udde6-\\uddff]){2}", G1 = "[\\ud800-\\udbff][\\udc00-\\udfff]", K1 = "[" + M1 + "]", q1 = "\\u200d", J1 = "(?:" + B1 + "|" + V1 + ")", Y1 = "(?:" + K1 + "|" + V1 + ")", X1 = "(?:" + F1 + "(?:d|ll|m|re|s|t|ve))?", Z1 = "(?:" + F1 + "(?:D|LL|M|RE|S|T|VE))?", Q1 = H1 + "?", $1 = "[" + N1 + "]?", e0 = "(?:" + q1 + "(?:" + [
	U1,
	W1,
	G1
].join("|") + ")" + $1 + Q1 + ")*", t0 = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", n0 = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", r0 = $1 + Q1 + e0, i0 = "(?:" + [
	z1,
	W1,
	G1
].join("|") + ")" + r0;
RegExp([
	K1 + "?" + B1 + "+" + X1 + "(?=" + [
		I1,
		K1,
		"$"
	].join("|") + ")",
	Y1 + "+" + Z1 + "(?=" + [
		I1,
		K1 + J1,
		"$"
	].join("|") + ")",
	K1 + "?" + J1 + "+" + X1,
	K1 + "+" + Z1,
	n0,
	t0,
	R1,
	i0
].join("|"), "g");
var a0 = 200;
function o0(e) {
	var t = this.__data__ = new G_(e);
	this.size = t.size;
}
o0.prototype.clear = function() {
	this.__data__ = new G_(), this.size = 0;
}, o0.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, o0.prototype.get = function(e) {
	return this.__data__.get(e);
}, o0.prototype.has = function(e) {
	return this.__data__.has(e);
}, o0.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof G_) {
		var r = n.__data__;
		if (!K_ || r.length < a0 - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new Y_(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
function s0(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
function c0() {
	return [];
}
var l0 = Object.prototype.propertyIsEnumerable, u0 = Object.getOwnPropertySymbols, d0 = u0 ? function(e) {
	return e == null ? [] : (e = Object(e), s0(u0(e), function(t) {
		return l0.call(e, t);
	}));
} : c0;
function f0(e, t, n) {
	var r = t(e);
	return Fh(e) ? r : l1(r, n(e));
}
function p0(e) {
	return f0(e, M_, d0);
}
var m0 = sg(vh, "DataView"), h0 = sg(vh, "Promise"), g0 = sg(vh, "Set"), _0 = "[object Map]", v0 = "[object Object]", y0 = "[object Promise]", b0 = "[object Set]", x0 = "[object WeakMap]", S0 = "[object DataView]", C0 = Zh(m0), w0 = Zh(K_), T0 = Zh(h0), E0 = Zh(g0), D0 = Zh(cg), O0 = Ah;
(m0 && O0(new m0(/* @__PURE__ */ new ArrayBuffer(1))) != S0 || K_ && O0(new K_()) != _0 || h0 && O0(h0.resolve()) != y0 || g0 && O0(new g0()) != b0 || cg && O0(new cg()) != x0) && (O0 = function(e) {
	var t = Ah(e), n = t == v0 ? e.constructor : void 0, r = n ? Zh(n) : "";
	if (r) switch (r) {
		case C0: return S0;
		case w0: return _0;
		case T0: return y0;
		case E0: return b0;
		case D0: return x0;
	}
	return t;
});
var k0 = O0, A0 = vh.Uint8Array, j0 = "__lodash_hash_undefined__";
function M0(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new Y_(); ++t < n;) this.add(e[t]);
}
M0.prototype.add = M0.prototype.push = function(e) {
	return this.__data__.set(e, j0), this;
}, M0.prototype.has = function(e) {
	return this.__data__.has(e);
};
function N0(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
function P0(e, t) {
	return e.has(t);
}
var F0 = 1, I0 = 2;
function L0(e, t, n, r, i, a) {
	var o = n & F0, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & I0 ? new M0() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!N0(t, function(e, t) {
				if (!P0(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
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
function R0(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
function z0(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
var B0 = 1, V0 = 2, H0 = "[object Boolean]", U0 = "[object Date]", W0 = "[object Error]", G0 = "[object Map]", K0 = "[object Number]", q0 = "[object RegExp]", J0 = "[object Set]", Y0 = "[object String]", X0 = "[object Symbol]", Z0 = "[object ArrayBuffer]", Q0 = "[object DataView]", $0 = yh ? yh.prototype : void 0, ev = $0 ? $0.valueOf : void 0;
function tv(e, t, n, r, i, a, o) {
	switch (n) {
		case Q0:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case Z0: return !(e.byteLength != t.byteLength || !a(new A0(e), new A0(t)));
		case H0:
		case U0:
		case K0: return Sg(+e, +t);
		case W0: return e.name == t.name && e.message == t.message;
		case q0:
		case Y0: return e == t + "";
		case G0: var s = R0;
		case J0:
			var c = r & B0;
			if (s ||= z0, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= V0, o.set(e, t);
			var u = L0(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case X0: if (ev) return ev.call(e) == ev.call(t);
	}
	return !1;
}
var nv = 1, rv = Object.prototype.hasOwnProperty;
function iv(e, t, n, r, i, a) {
	var o = n & nv, s = p0(e), c = s.length;
	if (c != p0(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : rv.call(t, u))) return !1;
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
var av = 1, ov = "[object Arguments]", sv = "[object Array]", cv = "[object Object]", lv = Object.prototype.hasOwnProperty;
function uv(e, t, n, r, i, a) {
	var o = Fh(e), s = Fh(t), c = o ? sv : k0(e), l = s ? sv : k0(t);
	c = c == ov ? cv : c, l = l == ov ? cv : l;
	var u = c == cv, d = l == cv, f = c == l;
	if (f && qg(e)) {
		if (!qg(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new o0(), o || T_(e) ? L0(e, t, n, r, i, a) : tv(e, t, c, n, r, i, a);
	if (!(n & av)) {
		var p = u && lv.call(e, "__wrapped__"), m = d && lv.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new o0(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new o0(), iv(e, t, n, r, i, a)) : !1;
}
function dv(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !jh(e) && !jh(t) ? e !== e && t !== t : uv(e, t, n, r, dv, i);
}
var fv = 1, pv = 2;
function mv(e, t, n, r) {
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
			var d = new o0();
			if (r) var f = r(l, u, c, e, t, d);
			if (!(f === void 0 ? dv(u, l, fv | pv, r, d) : f)) return !1;
		}
	}
	return !0;
}
function hv(e) {
	return e === e && !Bh(e);
}
function gv(e) {
	for (var t = M_(e), n = t.length; n--;) {
		var r = t[n], i = e[r];
		t[n] = [
			r,
			i,
			hv(i)
		];
	}
	return t;
}
function _v(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
function vv(e) {
	var t = gv(e);
	return t.length == 1 && t[0][2] ? _v(t[0][0], t[0][1]) : function(n) {
		return n === e || mv(n, e, t);
	};
}
function yv(e, t) {
	return e != null && t in Object(e);
}
function bv(e, t, n) {
	t = i1(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = o1(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Ag(i) && bg(o, i) && (Fh(e) || Hg(e)));
}
function xv(e, t) {
	return e != null && bv(e, t, yv);
}
var Sv = 1, Cv = 2;
function wv(e, t) {
	return I_(e) && hv(t) ? _v(o1(e), t) : function(n) {
		var r = c1(n, e);
		return r === void 0 && r === t ? xv(n, e) : dv(t, r, Sv | Cv);
	};
}
function Tv(e) {
	return function(t) {
		return t?.[e];
	};
}
function Ev(e) {
	return function(t) {
		return s1(t, e);
	};
}
function Dv(e) {
	return I_(e) ? Tv(o1(e)) : Ev(e);
}
function Ov(e) {
	return typeof e == "function" ? e : e == null ? Vh : typeof e == "object" ? Fh(e) ? wv(e[0], e[1]) : vv(e) : Dv(e);
}
function kv(e) {
	return function(t, n, r) {
		for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
			var c = o[e ? s : ++i];
			if (n(a[c], c, a) === !1) break;
		}
		return t;
	};
}
var Av = kv();
function jv(e, t) {
	return e && Av(e, t, M_);
}
function Mv(e, t) {
	return function(n, r) {
		if (n == null) return n;
		if (!jg(n)) return e(n, r);
		for (var i = n.length, a = t ? i : -1, o = Object(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
		return n;
	};
}
var Nv = Mv(jv);
function Pv(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
var Fv = C1({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), Iv = /[&<>"']/g, Lv = RegExp(Iv.source);
function Rv(e) {
	return e = r1(e), e && Lv.test(e) ? e.replace(Iv, Fv) : e;
}
function zv(e, t) {
	var n = -1, r = jg(e) ? Array(e.length) : [];
	return Nv(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
var Bv = Object.prototype.hasOwnProperty;
function Vv(e, t) {
	return e != null && Bv.call(e, t);
}
function Hv(e, t) {
	return e != null && bv(e, t, Vv);
}
function Uv(e, t) {
	return Ph(t, function(t) {
		return e[t];
	});
}
function Wv(e, t) {
	return t.length < 2 ? e : s1(e, S1(t, 0, -1));
}
var Gv = Object.prototype.hasOwnProperty;
function Kv(e, t) {
	t = i1(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = o1(t[n]);
		if (i === "__proto__" && !Gv.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = Wv(e, t);
	return a == null || delete a[o1(Pv(t))];
}
function qv(e, t, n, r) {
	if (!Bh(e)) return e;
	t = i1(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = o1(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = Bh(u) ? u : bg(t[i + 1]) ? [] : {});
		}
		wg(s, c, l), s = s[c];
	}
	return e;
}
function Jv(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
function Yv(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = Nh(e), o = t !== void 0, s = t === null, c = t === t, l = Nh(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
function Xv(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = Yv(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
function Zv(e, t, n) {
	t = t.length ? Ph(t, function(e) {
		return Fh(e) ? function(t) {
			return s1(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [Vh];
	var r = -1;
	return t = Ph(t, y_(Ov)), Jv(zv(e, function(e, n, i) {
		return {
			criteria: Ph(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return Xv(e, t, n);
	});
}
function Qv(e, t, n, r) {
	return e == null ? [] : (Fh(t) || (t = t == null ? [] : [t]), n = r ? void 0 : n, Fh(n) || (n = n == null ? [] : [n]), Zv(e, t, n));
}
function $v(e, t, n) {
	return e == null ? e : qv(e, t, n);
}
var ey = Object.prototype, ty = ey.hasOwnProperty;
function ny(e, t, n, r) {
	return e === void 0 || Sg(e, ey[n]) && !ty.call(r, n) ? t : e;
}
var ry = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function iy(e) {
	return "\\" + ry[e];
}
var ay = /<%=([\s\S]+?)%>/g, oy = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: ay,
	variable: "",
	imports: { _: { escape: Rv } }
}, sy = "Invalid `variable` option passed into `_.template`", cy = "Invalid `imports` option passed into `_.template`", ly = /\b__p \+= '';/g, uy = /\b(__p \+=) '' \+/g, dy = /(__e\(.*?\)|\b__t\)) \+\n'';/g, fy = /[()=,{}\[\]\/\s]/, py = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, my = /($^)/, hy = /['\n\r\u2028\u2029\\]/g, gy = Object.prototype.hasOwnProperty;
function _y(e, t, n) {
	var r = oy.imports._.templateSettings || oy;
	n && Mg(e, t, n) && (t = void 0), e = r1(e), t = N_({}, t, r, ny);
	var i = N_({}, t.imports, r.imports, ny), a = M_(i), o = Uv(i, a);
	_g(a, function(e) {
		if (fy.test(e)) throw Error(cy);
	});
	var s, c, l = 0, u = t.interpolate || my, d = "__p += '", f = RegExp((t.escape || my).source + "|" + u.source + "|" + (u === ay ? py : my).source + "|" + (t.evaluate || my).source + "|$", "g"), p = gy.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(hy, iy), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = gy.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (fy.test(m)) throw Error(sy);
	d = (c ? d.replace(ly, "") : d).replace(uy, "$1").replace(dy, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = x1(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, b1(h)) throw h;
	return h;
}
function vy(e, t) {
	return e == null || Kv(e, t);
}
var yy = class {
	static __container_entry_key = "LifecycleService";
	hooks;
	logger;
	debug = !1;
	constructor(e = {}) {
		this.debug = e.debug ?? this.debug, this.hooks = e.hooks ?? /* @__PURE__ */ new Map(), this.logger = e.logger ?? new dh(), e.onError && (this.onError = e.onError);
	}
	setOnError(e) {
		this.onError = e;
	}
	onError(e, t) {
		Object.assign(e, { context: t }), this.logger.error(`Error in hook ${t.method} (${t.hookId}):`, e);
	}
	mapAliases(e) {
		let t = [], n = Array.from(this.hooks.values());
		for (let r of n) (e.includes(r.id) || r.aliases && r.aliases.find((t) => e.includes(t))) && t.push(r.id);
		return t;
	}
	list(e) {
		let t = Array.from(this.hooks.values());
		if (e?.exclude) {
			let n = Array.isArray(e.exclude) ? e.exclude : [e.exclude];
			n = this.mapAliases(n), t = t.filter((e) => !n.includes(e.id));
		}
		if (e?.include) {
			let n = Array.isArray(e.include) ? e.include : [e.include];
			n = this.mapAliases(n), t = t.filter((e) => n.includes(e.id));
		}
		return t = Qv(t, ["order"], ["asc"]), t;
	}
	add(...e) {
		let t = [];
		for (let n of e) typeof n == "function" ? t.push(new n()) : t.push(n);
		for (let e of t) e.id ? (this.hooks.set(e.id, e), this.debug && this.logger.debug("add " + e.id)) : this.logger.warn("Skipping hook without id:", e);
	}
	async emitMethod(e, t) {
		let n = this.list(t);
		this.debug && this.logger.debug(`emitting ${e} for hooks:`, { hooks: n.map((e) => e.id) });
		for (let n of this.list(t)) {
			let t = () => n[e](), [r] = await xp(() => t());
			r ? this.onError(r, {
				hookId: n.id,
				method: e
			}) : this.debug && this.logger.debug(`${e} ` + n.id);
		}
	}
	async emit(e, t) {
		let n = Array.isArray(e) ? e : [e];
		for await (let e of n) await this.emitMethod(e, t);
	}
	on(e, t) {
		let n = new hh();
		n.id = `custom:${e}:${Date.now()}`, n[e] = t, this.add(n);
	}
	async register(e) {
		return this.emit("register", e);
	}
	async load(e) {
		return this.emit("load", e);
	}
	async boot(e) {
		return this.emit("boot", e);
	}
	async shutdown(e) {
		await this.emit("shutdown", e);
	}
	clear() {
		this.hooks.clear();
	}
}, by = class extends yy {
	addImports(e) {
		let t = [];
		for (let [n, r] of Object.entries(e)) {
			let e = new (r.default || r)();
			e.id = e.id || n, t.push(e);
		}
		t.forEach((e) => this.add(e));
	}
}, xy = class e {
	id;
	label;
	layout;
	to;
	target;
	group;
	order;
	icon;
	parent;
	static from(t) {
		let n = new e();
		return Object.assign(n, t), n;
	}
	merge(e) {
		return Object.assign(this, e), this;
	}
}, Sy = class {
	static __container_entry_key = "MenuService";
	items = /* @__PURE__ */ new Map();
	add(...e) {
		for (let t of e) t.id ||= JSON.stringify(t), this.items.set(t.id, xy.from(t));
	}
	remove(e) {
		this.items.delete(e);
	}
	list(e = {}) {
		let t = Array.from(this.items.values());
		return e.layout && (t = t.filter((t) => t.layout === e.layout)), e.group && (t = t.filter((t) => t.group === e.group || t.parent === e.group)), e.parent && (t = t.filter((t) => t.parent === e.parent)), t.sort((e, t) => (e.order ? e.order : 98) - (t.order ? t.order : 98)), t;
	}
	clear() {
		this.items.clear();
	}
}, Cy = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = y({
			history: t ? v() : b(),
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
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && $v(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && $v(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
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
}, wy = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope, wy && window.document, wy && window.navigator, wy && window.location;
function Ty(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? Ty(i, e, n) : n[e] = i;
	}
	return n;
}
var Ey = class {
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
		return typeof r != "object" || Array.isArray(r) ? !1 : Hv(r, e.substring(t.length + 1));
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
		return typeof a != "object" || Array.isArray(a) ? t : c1(a, e.substring(r.length + 1), t);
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
		(typeof i != "object" || Array.isArray(i)) && (i = {}), $v(i, e.substring(r.length + 1), t), this.entries.set(r, {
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
		n && (typeof n != "object" || Array.isArray(n) || (vy(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return Ty(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return _y(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new Sp(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(Ty(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
}, Dy = wp.proxy(Ey);
function Oy(e, t) {
	let r = wp.get("state") || {}, i = r[e];
	!i && t?.default !== void 0 && (i = t.default()), i && t?.transform && (i = t.transform(i));
	let a = m(i), o = (t) => {
		r[e] = t, wp.set("state", r);
	};
	return _(a, o, { deep: !0 }), n({
		get: () => a.value,
		set: (e) => {
			a.value = e, o(e);
		}
	});
}
var ky = wp.proxy(Dp), Ay = String.prototype.replace, jy = /%20/g, My = {
	RFC1738: "RFC1738",
	RFC3986: "RFC3986"
}, Ny = {
	RFC1738: function(e) {
		return Ay.call(e, jy, "+");
	},
	RFC3986: function(e) {
		return String(e);
	}
};
My.RFC1738, My.RFC3986;
var Py = My.RFC3986, Fy = Object.prototype.hasOwnProperty, Iy = Array.isArray, Ly = /* @__PURE__ */ new WeakMap(), Ry = function(e, t) {
	return Ly.set(e, t), e;
};
function zy(e) {
	return Ly.has(e);
}
var By = function(e) {
	return Ly.get(e);
}, Vy = function(e, t) {
	Ly.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Hy = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (Iy(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, Uy = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, Wy = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (Iy(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (zy(t)) {
				var i = By(t) + 1;
				t[i] = n, Vy(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Fy.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (zy(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return Ry(o, By(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return Iy(t) && !Iy(n) && (l = Uy(t, r)), Iy(t) && Iy(n) ? (n.forEach(function(n, i) {
		if (Fy.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Fy.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, zy(n) && !zy(t) && Ry(t, By(n)), zy(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > By(t) && Vy(t, e);
		}
		return t;
	}, l);
}, Gy = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, Ky = function(e) {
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
	return Hy(t), e;
}, qy = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, Jy = function(e, t, n, r) {
	if (zy(e)) {
		var i = By(e) + 1;
		return e[i] = t, Vy(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? Ry(Uy(a, { plainObjects: r }), a.length - 1) : a;
}, Yy = function(e, t) {
	if (Iy(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
};
Array.isArray, Array.prototype.push, Date.prototype.toISOString, Ny[Py];
var Xy = Object.prototype.hasOwnProperty, Zy = Array.isArray, W = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: Gy,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, Qy = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, $y = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, W.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), W.decoder, "key"), c = Yy(Qy(e.slice(i + 1), t), function(e) {
			return t.decoder(e, W.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = Zy(c) ? [c] : c), t.comma && Zy(c) && c.length > t.arrayLimit && (c = Jy([], c, t.arrayLimit, t.plainObjects));
		let l = Xy.call(n, s);
		l && t.duplicates === "combine" ? n[s] = Jy(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, e2 = function(e, t, n, r) {
	let i = r ? t : Qy(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = zy(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : Jy([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, Ry(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, t2 = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && Xy.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && Xy.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), e2(l, t, n, r);
}, n2 = function(e) {
	if (!e) return W;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? W.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || W.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : W.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : W.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : W.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : W.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : W.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : W.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : W.decoder,
		delimiter: typeof e.delimiter == "string" || qy(e.delimiter) ? e.delimiter : W.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : W.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : W.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : W.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : W.strictNullHandling
	};
};
function r2(e, t) {
	let n = n2(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? $y(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = t2(o, r[o], n, typeof e == "string");
		i = Wy(i, s, n);
	}
	return n.allowSparse === !0 ? i : Ky(i);
}
var i2 = /* @__PURE__ */ Tf({
	BASE64_REGEX: () => J2,
	BIC_REGEX: () => Y2,
	CUID2_REGEX: () => X2,
	DECIMAL_REGEX: () => Z2,
	DIGITS_REGEX: () => Q2,
	DOMAIN_REGEX: () => $2,
	EMAIL_REGEX: () => e4,
	EMOJI_REGEX: () => t4,
	HEXADECIMAL_REGEX: () => n4,
	HEX_COLOR_REGEX: () => r4,
	IMEI_REGEX: () => i4,
	IPV4_REGEX: () => a4,
	IPV6_REGEX: () => o4,
	IP_REGEX: () => s4,
	ISO_DATE_REGEX: () => c4,
	ISO_DATE_TIME_REGEX: () => l4,
	ISO_DATE_TIME_SECOND_REGEX: () => u4,
	ISO_TIMESTAMP_REGEX: () => p4,
	ISO_TIME_REGEX: () => d4,
	ISO_TIME_SECOND_REGEX: () => f4,
	ISO_WEEK_REGEX: () => m4,
	ISRC_REGEX: () => g4,
	JWS_COMPACT_REGEX: () => h4,
	KSUID_REGEX: () => _4,
	MAC48_REGEX: () => v4,
	MAC64_REGEX: () => y4,
	MAC_REGEX: () => b4,
	NANO_ID_REGEX: () => x4,
	OCTAL_REGEX: () => S4,
	RFC_EMAIL_REGEX: () => C4,
	SLUG_REGEX: () => w4,
	ULID_REGEX: () => T4,
	UUID_REGEX: () => E4,
	ValiError: () => U2,
	_addIssue: () => K,
	_cloneDataset: () => S2,
	_formatCase: () => C2,
	_getByteCount: () => T2,
	_getCodePointCount: () => E2,
	_getGraphemeCount: () => O2,
	_getLastMetadata: () => k2,
	_getWordCount: () => j2,
	_isLuhnAlgo: () => N2,
	_isSameValueZero: () => P2,
	_isValidObjectKey: () => F2,
	_isValueMatch: () => I2,
	_joinExpects: () => L2,
	_standardSchema: () => q,
	_stringify: () => G,
	any: () => jb,
	args: () => G2,
	argsAsync: () => K2,
	array: () => Mb,
	arrayAsync: () => Nb,
	assert: () => db,
	awaitAsync: () => q2,
	base64: () => D4,
	bic: () => O4,
	bigint: () => Pb,
	blob: () => Fb,
	boolean: () => Ib,
	brand: () => k4,
	bytes: () => A4,
	cache: () => pb,
	cacheAsync: () => mb,
	check: () => j4,
	checkAsync: () => M4,
	checkItems: () => N4,
	checkItemsAsync: () => P4,
	codePoints: () => F4,
	config: () => hb,
	creditCard: () => z4,
	cuid2: () => B4,
	custom: () => Lb,
	customAsync: () => Rb,
	date: () => zb,
	decimal: () => V4,
	deleteGlobalConfig: () => l2,
	deleteGlobalMessage: () => p2,
	deleteSchemaMessage: () => _2,
	deleteSpecificMessage: () => x2,
	description: () => H4,
	digits: () => U4,
	domain: () => W4,
	email: () => G4,
	emoji: () => K4,
	empty: () => q4,
	endsWith: () => J4,
	entries: () => Y4,
	entriesFromList: () => R2,
	entriesFromObjects: () => z2,
	enum: () => Bb,
	enum_: () => Bb,
	everyItem: () => X4,
	exactOptional: () => Vb,
	exactOptionalAsync: () => Hb,
	examples: () => Z4,
	excludes: () => Q4,
	fallback: () => _b,
	fallbackAsync: () => vb,
	file: () => Ub,
	filterItems: () => $4,
	findItem: () => e3,
	finite: () => t3,
	flatten: () => yb,
	flavor: () => n3,
	forward: () => bb,
	forwardAsync: () => xb,
	function: () => Wb,
	function_: () => Wb,
	getDefault: () => Y,
	getDefaults: () => Sb,
	getDefaultsAsync: () => Cb,
	getDescription: () => wb,
	getDotPath: () => B2,
	getExamples: () => Tb,
	getFallback: () => gb,
	getFallbacks: () => Eb,
	getFallbacksAsync: () => Db,
	getGlobalConfig: () => c2,
	getGlobalMessage: () => f2,
	getMetadata: () => Ob,
	getSchemaMessage: () => g2,
	getSpecificMessage: () => b2,
	getTitle: () => kb,
	graphemes: () => r3,
	gtValue: () => i3,
	guard: () => a3,
	hash: () => s3,
	hexColor: () => l3,
	hexadecimal: () => c3,
	imei: () => u3,
	includes: () => d3,
	instance: () => Gb,
	integer: () => f3,
	intersect: () => qb,
	intersectAsync: () => Jb,
	ip: () => p3,
	ipv4: () => m3,
	ipv6: () => h3,
	is: () => Ab,
	isOfKind: () => V2,
	isOfType: () => H2,
	isValiError: () => W2,
	isbn: () => x3,
	isoDate: () => C3,
	isoDateTime: () => w3,
	isoDateTimeSecond: () => T3,
	isoTime: () => E3,
	isoTimeSecond: () => D3,
	isoTimestamp: () => O3,
	isoWeek: () => k3,
	isrc: () => S3,
	jwsCompact: () => A3,
	keyof: () => X8,
	ksuid: () => j3,
	lazy: () => Yb,
	lazyAsync: () => Xb,
	length: () => M3,
	literal: () => Zb,
	looseObject: () => Qb,
	looseObjectAsync: () => $b,
	looseTuple: () => e8,
	looseTupleAsync: () => t8,
	ltValue: () => N3,
	mac: () => P3,
	mac48: () => F3,
	mac64: () => I3,
	map: () => n8,
	mapAsync: () => r8,
	mapItems: () => L3,
	maxBytes: () => R3,
	maxCodePoints: () => z3,
	maxEntries: () => B3,
	maxGraphemes: () => V3,
	maxLength: () => H3,
	maxSize: () => U3,
	maxValue: () => W3,
	maxWords: () => G3,
	message: () => Z8,
	metadata: () => K3,
	mimeType: () => q3,
	minBytes: () => J3,
	minCodePoints: () => Y3,
	minEntries: () => X3,
	minGraphemes: () => Z3,
	minLength: () => Q3,
	minSize: () => $3,
	minValue: () => e6,
	minWords: () => t6,
	multipleOf: () => n6,
	nan: () => i8,
	nanoid: () => r6,
	never: () => a8,
	nonEmpty: () => i6,
	nonNullable: () => o8,
	nonNullableAsync: () => s8,
	nonNullish: () => c8,
	nonNullishAsync: () => l8,
	nonOptional: () => u8,
	nonOptionalAsync: () => d8,
	normalize: () => a6,
	notBytes: () => o6,
	notCodePoints: () => s6,
	notEntries: () => c6,
	notGraphemes: () => l6,
	notLength: () => u6,
	notSize: () => d6,
	notValue: () => f6,
	notValues: () => p6,
	notWords: () => m6,
	null: () => f8,
	null_: () => f8,
	nullable: () => p8,
	nullableAsync: () => m8,
	nullish: () => h8,
	nullishAsync: () => g8,
	number: () => _8,
	object: () => v8,
	objectAsync: () => y8,
	objectWithRest: () => b8,
	objectWithRestAsync: () => x8,
	octal: () => h6,
	omit: () => Q8,
	optional: () => S8,
	optionalAsync: () => C8,
	parse: () => $8,
	parseAsync: () => ex,
	parseBoolean: () => v6,
	parseJson: () => y6,
	parser: () => tx,
	parserAsync: () => nx,
	partial: () => rx,
	partialAsync: () => ix,
	partialCheck: () => x6,
	partialCheckAsync: () => S6,
	pick: () => ax,
	picklist: () => w8,
	pipe: () => ox,
	pipeAsync: () => sx,
	promise: () => T8,
	rawCheck: () => C6,
	rawCheckAsync: () => w6,
	rawTransform: () => T6,
	rawTransformAsync: () => E6,
	readonly: () => D6,
	record: () => E8,
	recordAsync: () => D8,
	reduceItems: () => O6,
	regex: () => k6,
	required: () => cx,
	requiredAsync: () => lx,
	returns: () => A6,
	returnsAsync: () => j6,
	rfcEmail: () => M6,
	safeInteger: () => N6,
	safeParse: () => ux,
	safeParseAsync: () => dx,
	safeParser: () => fx,
	safeParserAsync: () => px,
	set: () => O8,
	setAsync: () => k8,
	setGlobalConfig: () => s2,
	setGlobalMessage: () => d2,
	setSchemaMessage: () => h2,
	setSpecificMessage: () => y2,
	size: () => P6,
	slug: () => F6,
	someItem: () => I6,
	sortItems: () => L6,
	startsWith: () => R6,
	strictObject: () => A8,
	strictObjectAsync: () => j8,
	strictTuple: () => M8,
	strictTupleAsync: () => N8,
	string: () => P8,
	stringifyJson: () => z6,
	summarize: () => mx,
	symbol: () => F8,
	title: () => B6,
	toBigint: () => V6,
	toBoolean: () => H6,
	toCamelCase: () => U6,
	toDate: () => W6,
	toKebabCase: () => G6,
	toLowerCase: () => K6,
	toMaxValue: () => q6,
	toMinValue: () => J6,
	toNumber: () => Y6,
	toPascalCase: () => X6,
	toSnakeCase: () => Z6,
	toString: () => Q6,
	toUpperCase: () => $6,
	transform: () => J,
	transformAsync: () => eb,
	trim: () => tb,
	trimEnd: () => nb,
	trimStart: () => rb,
	tuple: () => I8,
	tupleAsync: () => L8,
	tupleWithRest: () => R8,
	tupleWithRestAsync: () => z8,
	ulid: () => ib,
	undefined: () => B8,
	undefined_: () => B8,
	undefinedable: () => V8,
	undefinedableAsync: () => H8,
	union: () => W8,
	unionAsync: () => G8,
	unknown: () => K8,
	unwrap: () => hx,
	url: () => ab,
	uuid: () => ob,
	value: () => sb,
	values: () => cb,
	variant: () => q8,
	variantAsync: () => J8,
	void: () => Y8,
	void_: () => Y8,
	words: () => lb
}), a2, o2 = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function s2(e) {
	a2 = {
		...a2,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function c2(e) {
	return !e && !a2 ? o2 : {
		lang: e?.lang ?? a2?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? a2?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? a2?.abortPipeEarly
	};
}
function l2() {
	a2 = void 0;
}
var u2;
function d2(e, t) {
	u2 ||= /* @__PURE__ */ new Map(), u2.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function f2(e) {
	return u2?.get(e);
}
function p2(e) {
	u2?.delete(e);
}
var m2;
function h2(e, t) {
	m2 ||= /* @__PURE__ */ new Map(), m2.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function g2(e) {
	return m2?.get(e);
}
function _2(e) {
	m2?.delete(e);
}
var v2;
function y2(e, t, n) {
	v2 ||= /* @__PURE__ */ new Map(), v2.get(e) || v2.set(e, /* @__PURE__ */ new Map()), v2.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function b2(e, t) {
	return v2?.get(e)?.get(t);
}
function x2(e, t) {
	v2?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function G(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function K(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ G(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ b2(e.reference, c.lang) ?? (l ? /* @__PURE__ */ g2(c.lang) : null) ?? r.message ?? /* @__PURE__ */ f2(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function S2(e) {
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
function C2(e, t, n, r) {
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
var w2;
/* @__NO_SIDE_EFFECTS__ */
function T2(e) {
	return w2 ||= new TextEncoder(), w2.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function E2(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var D2;
/* @__NO_SIDE_EFFECTS__ */
function O2(e) {
	D2 ||= new Intl.Segmenter();
	let t = D2.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function k2(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ k2(e, t);
			if (n !== void 0) return n;
		}
	}
}
var A2;
/* @__NO_SIDE_EFFECTS__ */
function j2(e, t) {
	A2 ||= /* @__PURE__ */ new Map();
	let n = String(e), r = A2.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), A2.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var M2 = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function N2(e) {
	let t = e.replace(M2, ""), n = t.length, r = 1, i = 0;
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
function P2(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function F2(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function I2(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function L2(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function q(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ c2())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function R2(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function z2(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function B2(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function V2(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function H2(e, t) {
	return t.type === e;
}
var U2 = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function W2(e) {
	return e instanceof U2;
}
/* @__NO_SIDE_EFFECTS__ */
function G2(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: G2,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new U2(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function K2(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: K2,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new U2(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function q2() {
	return {
		kind: "transformation",
		type: "await",
		reference: q2,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var J2 = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, Y2 = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, X2 = /^[a-z][\da-z]*$/u, Z2 = /^[+-]?(?:\d*\.)?\d+$/u, Q2 = /^\d+$/u, $2 = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, e4 = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, t4 = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, n4 = /^(?:0[hx])?[\da-fA-F]+$/u, r4 = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, i4 = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, a4 = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, o4 = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, s4 = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, c4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, l4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, u4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, d4 = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, f4 = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, p4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, m4 = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, h4 = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, g4 = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, _4 = /^[a-zA-Z0-9]{27}$/u, v4 = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, y4 = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, b4 = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, x4 = /^[\w-]+$/u, S4 = /^(?:0o)?[0-7]+$/u, C4 = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, w4 = /^[\da-z]+(?:[-_][\da-z]+)*$/u, T4 = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, E4 = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function D4(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: D4,
		async: !1,
		expects: null,
		requirement: J2,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function O4(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: O4,
		async: !1,
		expects: null,
		requirement: Y2,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function k4(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: k4,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function A4(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: A4,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ T2(e.value);
				n !== this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function j4(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: j4,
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
function M4(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: M4,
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
function N4(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: N4,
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
function P4(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: P4,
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
function F4(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: F4,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ E2(e.value);
				n !== this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var I4 = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, L4 = /[- ]/gu, R4 = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function z4(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: z4,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return I4.test(e) && (t = e.replace(L4, "")) && R4.some((e) => e.test(t)) && /* @__PURE__ */ N2(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function B4(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: B4,
		async: !1,
		expects: null,
		requirement: X2,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function V4(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: V4,
		async: !1,
		expects: null,
		requirement: Z2,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function H4(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: H4,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function U4(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: U4,
		async: !1,
		expects: null,
		requirement: Q2,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function W4(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: W4,
		expects: null,
		async: !1,
		requirement: $2,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function G4(e) {
	return {
		kind: "validation",
		type: "email",
		reference: G4,
		expects: null,
		async: !1,
		requirement: e4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function K4(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: K4,
		async: !1,
		expects: null,
		requirement: t4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function q4(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: q4,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function J4(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: J4,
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
function Y4(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: Y4,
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
function X4(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: X4,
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
function Z4(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: Z4,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Q4(e, t) {
	let n = /* @__PURE__ */ G(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: Q4,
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
function $4(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: $4,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function e3(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: e3,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function t3(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: t3,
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
function n3(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: n3,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function r3(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: r3,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ O2(e.value);
				n !== this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function i3(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: i3,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ G(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function a3(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: a3,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (K(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var o3 = {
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
function s3(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: s3,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${o3[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function c3(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: c3,
		async: !1,
		expects: null,
		requirement: n4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function l3(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: l3,
		async: !1,
		expects: null,
		requirement: r4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function u3(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: u3,
		async: !1,
		expects: null,
		requirement(e) {
			return i4.test(e) && /* @__PURE__ */ N2(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function d3(e, t) {
	let n = /* @__PURE__ */ G(e);
	return {
		kind: "validation",
		type: "includes",
		reference: d3,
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
function f3(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: f3,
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
function p3(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: p3,
		async: !1,
		expects: null,
		requirement: s4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function m3(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: m3,
		async: !1,
		expects: null,
		requirement: a4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function h3(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: h3,
		async: !1,
		expects: null,
		requirement: o4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv6", e, t), e;
		}
	};
}
function g3(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function _3(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var v3 = /[- ]/gu, y3 = /^\d{9}[\dX]$/u, b3 = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function x3(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: x3,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(v3, "");
			return y3.test(t) ? g3(t) : b3.test(t) ? _3(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function S3(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: S3,
		async: !1,
		expects: null,
		requirement: g4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function C3(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: C3,
		async: !1,
		expects: null,
		requirement: c4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function w3(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: w3,
		async: !1,
		expects: null,
		requirement: l4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function T3(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: T3,
		async: !1,
		expects: null,
		requirement: u4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function E3(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: E3,
		async: !1,
		expects: null,
		requirement: d4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function D3(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: D3,
		async: !1,
		expects: null,
		requirement: f4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function O3(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: O3,
		async: !1,
		expects: null,
		requirement: p4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function k3(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: k3,
		async: !1,
		expects: null,
		requirement: m4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function A3(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: A3,
		async: !1,
		expects: null,
		requirement: h4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function j3(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: j3,
		async: !1,
		expects: null,
		requirement: _4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function M3(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: M3,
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
function N3(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: N3,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ G(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function P3(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: P3,
		async: !1,
		expects: null,
		requirement: b4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function F3(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: F3,
		async: !1,
		expects: null,
		requirement: v4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function I3(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: I3,
		async: !1,
		expects: null,
		requirement: y4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function L3(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: L3,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function R3(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: R3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ T2(e.value);
				n > this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function z3(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: z3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ E2(e.value);
				n > this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function B3(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: B3,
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
function V3(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: V3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ O2(e.value);
				n > this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function H3(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: H3,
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
function U3(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: U3,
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
function W3(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: W3,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ G(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function G3(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: G3,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(this.locales, e.value);
				n > this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function K3(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: K3,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function q3(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: q3,
		async: !1,
		expects: /* @__PURE__ */ L2(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && K(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function J3(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: J3,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ T2(e.value);
				n < this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Y3(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: Y3,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ E2(e.value);
				n < this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function X3(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: X3,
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
function Z3(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: Z3,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ O2(e.value);
				n < this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Q3(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: Q3,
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
function $3(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: $3,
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
function e6(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: e6,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ G(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function t6(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: t6,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(this.locales, e.value);
				n < this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function n6(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: n6,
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
function r6(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: r6,
		async: !1,
		expects: null,
		requirement: x4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function i6(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: i6,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && K(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function a6(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: a6,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function o6(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: o6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ T2(e.value);
				n === this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function s6(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: s6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ E2(e.value);
				n === this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function c6(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: c6,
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
function l6(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: l6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ O2(e.value);
				n === this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function u6(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: u6,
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
function d6(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: d6,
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
function f6(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: f6,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ G(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ I2(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function p6(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: p6,
		async: !1,
		expects: `!${/* @__PURE__ */ L2(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ G(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ I2(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function m6(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: m6,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(this.locales, e.value);
				n === this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function h6(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: h6,
		async: !1,
		expects: null,
		requirement: S4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "octal", e, t), e;
		}
	};
}
var g6 = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], _6 = [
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
function v6(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? g6, i = e?.falsy ?? _6, a = e?.truthy ? e.truthy.map(n) : g6, o = e?.falsy ? e.falsy.map(n) : _6;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: v6,
		expects: /* @__PURE__ */ L2([...r, ...i].map(G), "|"),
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
function y6(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: y6,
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
function b6(e, t) {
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
function x6(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: x6,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ b6(t, e)) && !this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function S6(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: S6,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ b6(t, e)) && !await this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function C6(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: C6,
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
function w6(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: w6,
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
function T6(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: T6,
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
function E6(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: E6,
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
function D6() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: D6,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function O6(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: O6,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function k6(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: k6,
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
function A6(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: A6,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new U2(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function j6(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: j6,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new U2(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function M6(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: M6,
		expects: null,
		async: !1,
		requirement: C4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function N6(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: N6,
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
function P6(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: P6,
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
function F6(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: F6,
		async: !1,
		expects: null,
		requirement: w4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function I6(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: I6,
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
function L6(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: L6,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function R6(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: R6,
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
function z6(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: z6,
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
function B6(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: B6,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function V6(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: V6,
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
function H6() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: H6,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function U6() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: U6,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ C2(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function W6(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: W6,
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
function G6() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: G6,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ C2(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function K6() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: K6,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function q6(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: q6,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function J6(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: J6,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Y6(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: Y6,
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
function X6() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: X6,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ C2(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Z6() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: Z6,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ C2(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Q6(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: Q6,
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
function $6() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: $6,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function J(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: J,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eb(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: eb,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tb() {
	return {
		kind: "transformation",
		type: "trim",
		reference: tb,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nb() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: nb,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rb() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: rb,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ib(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: ib,
		async: !1,
		expects: null,
		requirement: T4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ab(e) {
	return {
		kind: "validation",
		type: "url",
		reference: ab,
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
function ob(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: ob,
		async: !1,
		expects: null,
		requirement: E4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sb(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: sb,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ G(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ I2(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cb(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: cb,
		async: !1,
		expects: `${/* @__PURE__ */ L2(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ G(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ I2(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ G(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lb(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: lb,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(this.locales, e.value);
				n !== this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var ub = { abortEarly: !0 };
function db(e, t) {
	let n = e["~run"]({ value: t }, ub).issues;
	if (n) throw new U2(n);
}
var fb = class {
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
function pb(e, t) {
	return q({
		...e,
		cacheConfig: t,
		cache: new fb(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ S2(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mb(e, t) {
	let n;
	return q({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new fb(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ S2(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ S2(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hb(e, t) {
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
function gb(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function _b(e, t) {
	return q({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ gb(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vb(e, t) {
	return q({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ gb(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function yb(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ B2(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function bb(e, t) {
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
function xb(e, t) {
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
function Y(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function Sb(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Sb(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Sb) : /* @__PURE__ */ Y(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Cb(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Cb(t)]))) : "items" in e ? Promise.all(e.items.map(Cb)) : /* @__PURE__ */ Y(e);
}
/* @__NO_SIDE_EFFECTS__ */
function wb(e) {
	return /* @__PURE__ */ k2(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function Tb(e) {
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
function Eb(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Eb(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Eb) : /* @__PURE__ */ gb(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Db(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Db(t)]))) : "items" in e ? Promise.all(e.items.map(Db)) : /* @__PURE__ */ gb(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Ob(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function kb(e) {
	return /* @__PURE__ */ k2(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Ab(e, t) {
	return !e["~run"]({ value: t }, ub).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function jb() {
	return q({
		kind: "schema",
		type: "any",
		reference: jb,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mb(e, t) {
	return q({
		kind: "schema",
		type: "array",
		reference: Mb,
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
function Nb(e, t) {
	return q({
		kind: "schema",
		type: "array",
		reference: Nb,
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
function Pb(e) {
	return q({
		kind: "schema",
		type: "bigint",
		reference: Pb,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fb(e) {
	return q({
		kind: "schema",
		type: "blob",
		reference: Fb,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ib(e) {
	return q({
		kind: "schema",
		type: "boolean",
		reference: Ib,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lb(e, t) {
	return q({
		kind: "schema",
		type: "custom",
		reference: Lb,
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
function Rb(e, t) {
	return q({
		kind: "schema",
		type: "custom",
		reference: Rb,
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
function zb(e) {
	return q({
		kind: "schema",
		type: "date",
		reference: zb,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? K(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bb(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return q({
		kind: "schema",
		type: "enum",
		reference: Bb,
		expects: /* @__PURE__ */ L2(n.map(G), "|"),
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
function Vb(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: Vb,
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
function Hb(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: Hb,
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
function Ub(e) {
	return q({
		kind: "schema",
		type: "file",
		reference: Ub,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wb(e) {
	return q({
		kind: "schema",
		type: "function",
		reference: Wb,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gb(e, t) {
	return q({
		kind: "schema",
		type: "instance",
		reference: Gb,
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
function Kb(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ P2(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ P2(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ Kb(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ Kb(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function qb(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: qb,
		expects: /* @__PURE__ */ L2(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Kb(e.value, r[n]);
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
function Jb(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: Jb,
		expects: /* @__PURE__ */ L2(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Kb(e.value, r[n]);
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
function Yb(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: Yb,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xb(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: Xb,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zb(e, t) {
	return q({
		kind: "schema",
		type: "literal",
		reference: Zb,
		expects: /* @__PURE__ */ G(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ P2(e.value, this.literal) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qb(e, t) {
	return q({
		kind: "schema",
		type: "loose_object",
		reference: Qb,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Y(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ gb(i);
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ F2(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $b(e, t) {
	return q({
		kind: "schema",
		type: "loose_object",
		reference: $b,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Y(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ gb(o);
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ F2(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function e8(e, t) {
	return q({
		kind: "schema",
		type: "loose_tuple",
		reference: e8,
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
function t8(e, t) {
	return q({
		kind: "schema",
		type: "loose_tuple",
		reference: t8,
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
function n8(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: n8,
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
function r8(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: r8,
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
function i8(e) {
	return q({
		kind: "schema",
		type: "nan",
		reference: i8,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function a8(e) {
	return q({
		kind: "schema",
		type: "never",
		reference: a8,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function o8(e, t) {
	return q({
		kind: "schema",
		type: "non_nullable",
		reference: o8,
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
function s8(e, t) {
	return q({
		kind: "schema",
		type: "non_nullable",
		reference: s8,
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
function c8(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: c8,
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
function l8(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: l8,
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
function u8(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: u8,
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
function d8(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: d8,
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
function f8(e) {
	return q({
		kind: "schema",
		type: "null",
		reference: f8,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function p8(e, t) {
	return q({
		kind: "schema",
		type: "nullable",
		reference: p8,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ Y(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function m8(e, t) {
	return q({
		kind: "schema",
		type: "nullable",
		reference: m8,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Y(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function h8(e, t) {
	return q({
		kind: "schema",
		type: "nullish",
		reference: h8,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ Y(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function g8(e, t) {
	return q({
		kind: "schema",
		type: "nullish",
		reference: g8,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Y(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _8(e) {
	return q({
		kind: "schema",
		type: "number",
		reference: _8,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function v8(e, t) {
	return q({
		kind: "schema",
		type: "object",
		reference: v8,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Y(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ gb(i);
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
function y8(e, t) {
	return q({
		kind: "schema",
		type: "object",
		reference: y8,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Y(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ gb(o);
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
function b8(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: b8,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Y(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ gb(i);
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
					for (let r in n) if (/* @__PURE__ */ F2(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
function x8(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: x8,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Y(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ F2(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ gb(o);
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
function S8(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: S8,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ Y(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function C8(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: C8,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Y(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function w8(e, t) {
	return q({
		kind: "schema",
		type: "picklist",
		reference: w8,
		expects: /* @__PURE__ */ L2(e.map(G), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function T8(e) {
	return q({
		kind: "schema",
		type: "promise",
		reference: T8,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function E8(e, t, n) {
	return q({
		kind: "schema",
		type: "record",
		reference: E8,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ F2(n, r)) {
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
function D8(e, t, n) {
	return q({
		kind: "schema",
		type: "record",
		reference: D8,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ F2(n, e)).map(([e, n]) => Promise.all([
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
function O8(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: O8,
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
function k8(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: k8,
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
function A8(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: A8,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Y(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ gb(i);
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
function j8(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: j8,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Y(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ gb(o);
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
function M8(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: M8,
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
function N8(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: N8,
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
function P8(e) {
	return q({
		kind: "schema",
		type: "string",
		reference: P8,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function F8(e) {
	return q({
		kind: "schema",
		type: "symbol",
		reference: F8,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function I8(e, t) {
	return q({
		kind: "schema",
		type: "tuple",
		reference: I8,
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
function L8(e, t) {
	return q({
		kind: "schema",
		type: "tuple",
		reference: L8,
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
function R8(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: R8,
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
function z8(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: z8,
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
function B8(e) {
	return q({
		kind: "schema",
		type: "undefined",
		reference: B8,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function V8(e, t) {
	return q({
		kind: "schema",
		type: "undefinedable",
		reference: V8,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ Y(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function H8(e, t) {
	return q({
		kind: "schema",
		type: "undefinedable",
		reference: H8,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Y(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function U8(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function W8(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: W8,
		expects: /* @__PURE__ */ L2(e.map((e) => e.expects), "|"),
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
				K(this, "type", e, t, { issues: /* @__PURE__ */ U8(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ U8(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function G8(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: G8,
		expects: /* @__PURE__ */ L2(e.map((e) => e.expects), "|"),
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
				K(this, "type", e, t, { issues: /* @__PURE__ */ U8(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ U8(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function K8() {
	return q({
		kind: "schema",
		type: "unknown",
		reference: K8,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function q8(e, t, n) {
	return q({
		kind: "schema",
		type: "variant",
		reference: q8,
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
								}, ub).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
					expected: /* @__PURE__ */ L2(o, "|"),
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
function J8(e, t, n) {
	return q({
		kind: "schema",
		type: "variant",
		reference: J8,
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
								}, ub)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
					expected: /* @__PURE__ */ L2(o, "|"),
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
function Y8(e) {
	return q({
		kind: "schema",
		type: "void",
		reference: Y8,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function X8(e, t) {
	return /* @__PURE__ */ w8(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function Z8(e, t) {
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
function Q8(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return q({
		...e,
		entries: n
	});
}
function $8(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ c2(n));
	if (r.issues) throw new U2(r.issues);
	return r.value;
}
async function ex(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ c2(n));
	if (r.issues) throw new U2(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function tx(e, t) {
	let n = (n) => $8(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function nx(e, t) {
	let n = (n) => ex(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function rx(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ S8(e.entries[r]) : e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ix(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ C8(e.entries[r]) : e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ax(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ox(...e) {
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
function sx(...e) {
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
function cx(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ u8(e.entries[t], i) : e.entries[t];
	return q({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lx(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ d8(e.entries[t], i) : e.entries[t];
	return q({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ux(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ c2(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function dx(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ c2(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fx(e, t) {
	let n = (n) => /* @__PURE__ */ ux(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function px(e, t) {
	let n = (n) => /* @__PURE__ */ dx(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function mx(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ B2(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function hx(e) {
	return e.wrapped;
}
function gx(e = /* @__PURE__ */ jb()) {
	return /* @__PURE__ */ ox(/* @__PURE__ */ jb(), /* @__PURE__ */ J((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Mb(e));
}
gx.number = () => gx(/* @__PURE__ */ _8());
var _x = (/* @__PURE__ */ Df((/* @__PURE__ */ H(((e, t) => {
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
function vx() {
	return /* @__PURE__ */ ox(/* @__PURE__ */ P8(), /* @__PURE__ */ J((e) => e));
}
vx.milliseconds = () => /* @__PURE__ */ ox(vx(), /* @__PURE__ */ J(_x)), vx.futureDate = () => /* @__PURE__ */ ox(vx(), /* @__PURE__ */ J(_x), /* @__PURE__ */ J((e) => new Date(Date.now() + e)));
var yx = 6048e5, bx = 864e5, xx = Symbol.for("constructDateFrom");
function Sx(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && xx in e ? e[xx](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Cx(e, t) {
	return Sx(t || e, e);
}
var wx = {};
function Tx() {
	return wx;
}
function Ex(e, t) {
	let n = Tx(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Cx(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function Dx(e, t) {
	return Ex(e, {
		...t,
		weekStartsOn: 1
	});
}
function Ox(e, t) {
	let n = Cx(e, t?.in), r = n.getFullYear(), i = Sx(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Dx(i), o = Sx(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Dx(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function kx(e) {
	let t = Cx(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function Ax(e, ...t) {
	let n = Sx.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function jx(e, t) {
	let n = Cx(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function Mx(e, t, n) {
	let [r, i] = Ax(n?.in, e, t), a = jx(r), o = jx(i), s = +a - kx(a), c = +o - kx(o);
	return Math.round((s - c) / bx);
}
function Nx(e, t) {
	let n = Ox(e, t), r = Sx(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Dx(r);
}
function Px(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function Fx(e) {
	return !(!Px(e) && typeof e != "number" || isNaN(+Cx(e)));
}
function Ix(e, t) {
	let n = Cx(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var Lx = {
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
}, Rx = (e, t, n) => {
	let r, i = Lx[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function zx(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var Bx = {
	date: zx({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: zx({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: zx({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Vx = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, Hx = (e, t, n, r) => Vx[e];
function Ux(e) {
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
var Wx = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: Ux({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: Ux({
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
	month: Ux({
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
	day: Ux({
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
	dayPeriod: Ux({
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
function Gx(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? qx(s, (e) => e.test(o)) : Kx(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function Kx(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function qx(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function Jx(e) {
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
var Yx = {
	code: "en-US",
	formatDistance: Rx,
	formatLong: Bx,
	formatRelative: Hx,
	localize: Wx,
	match: {
		ordinalNumber: Jx({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: Gx({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: Gx({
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
		month: Gx({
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
		day: Gx({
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
		dayPeriod: Gx({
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
function Xx(e, t) {
	let n = Cx(e, t?.in);
	return Mx(n, Ix(n)) + 1;
}
function Zx(e, t) {
	let n = Cx(e, t?.in), r = +Dx(n) - Nx(n);
	return Math.round(r / yx) + 1;
}
function Qx(e, t) {
	let n = Cx(e, t?.in), r = n.getFullYear(), i = Tx(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = Sx(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = Ex(o, t), c = Sx(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = Ex(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function $x(e, t) {
	let n = Tx(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = Qx(e, t), a = Sx(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), Ex(a, t);
}
function e5(e, t) {
	let n = Cx(e, t?.in), r = +Ex(n, t) - $x(n, t);
	return Math.round(r / yx) + 1;
}
function X(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var t5 = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return X(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : X(n + 1, 2);
	},
	d(e, t) {
		return X(e.getDate(), t.length);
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
		return X(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return X(e.getHours(), t.length);
	},
	m(e, t) {
		return X(e.getMinutes(), t.length);
	},
	s(e, t) {
		return X(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return X(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, n5 = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, r5 = {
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
		return t5.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = Qx(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? X(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : X(a, t.length);
	},
	R: function(e, t) {
		return X(Ox(e), t.length);
	},
	u: function(e, t) {
		return X(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return X(r, 2);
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
			case "qq": return X(r, 2);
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
			case "MM": return t5.M(e, t);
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
			case "LL": return X(r + 1, 2);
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
		let i = e5(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : X(i, t.length);
	},
	I: function(e, t, n) {
		let r = Zx(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : X(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : t5.d(e, t);
	},
	D: function(e, t, n) {
		let r = Xx(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : X(r, t.length);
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
			case "ee": return X(a, 2);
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
			case "cc": return X(a, t.length);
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
			case "ii": return X(i, t.length);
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
		switch (i = r === 12 ? n5.noon : r === 0 ? n5.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? n5.evening : r >= 12 ? n5.afternoon : r >= 4 ? n5.morning : n5.night, t) {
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
		return t5.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : t5.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : X(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : X(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : t5.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : t5.s(e, t);
	},
	S: function(e, t) {
		return t5.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return a5(r);
			case "XXXX":
			case "XX": return o5(r);
			default: return o5(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return a5(r);
			case "xxxx":
			case "xx": return o5(r);
			default: return o5(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + i5(r, ":");
			default: return "GMT" + o5(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + i5(r, ":");
			default: return "GMT" + o5(r, ":");
		}
	},
	t: function(e, t, n) {
		return X(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return X(+e, t.length);
	}
};
function i5(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + X(a, 2);
}
function a5(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + X(Math.abs(e) / 60, 2) : o5(e, t);
}
function o5(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = X(Math.trunc(r / 60), 2), a = X(r % 60, 2);
	return n + i + t + a;
}
var s5 = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, c5 = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, l5 = {
	p: c5,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return s5(e, t);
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
		return a.replace("{{date}}", s5(r, t)).replace("{{time}}", c5(i, t));
	}
}, u5 = /^D+$/, d5 = /^Y+$/, f5 = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function p5(e) {
	return u5.test(e);
}
function m5(e) {
	return d5.test(e);
}
function h5(e, t, n) {
	let r = g5(e, t, n);
	if (console.warn(r), f5.includes(e)) throw RangeError(r);
}
function g5(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var _5 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, v5 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, y5 = /^'([^]*?)'?$/, b5 = /''/g, x5 = /[a-zA-Z]/;
function S5(e, t, n) {
	let r = Tx(), i = n?.locale ?? r.locale ?? Yx, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Cx(e, n?.in);
	if (!Fx(s)) throw RangeError("Invalid time value");
	let c = t.match(v5).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, l5[t])(e, i.formatLong) : e;
	}).join("").match(_5).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: C5(e)
		};
		if (r5[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(x5)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && m5(a) || !n?.useAdditionalDayOfYearTokens && p5(a)) && h5(a, t, String(e)), (0, r5[a[0]])(s, a, i.localize, l);
	}).join("");
}
function C5(e) {
	let t = e.match(y5);
	return t ? t[1].replace(b5, "'") : e;
}
var w5 = () => /* @__PURE__ */ ox(/* @__PURE__ */ W8([/* @__PURE__ */ P8(), /* @__PURE__ */ _8()]), /* @__PURE__ */ J(Number), /* @__PURE__ */ f3()), T5 = () => /* @__PURE__ */ ox(/* @__PURE__ */ W8([/* @__PURE__ */ P8(), /* @__PURE__ */ Ib()]), /* @__PURE__ */ J((e) => e === !0 || e === "true")), E5 = () => /* @__PURE__ */ ox(/* @__PURE__ */ W8([/* @__PURE__ */ P8(), /* @__PURE__ */ zb()]), /* @__PURE__ */ J((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ J((e) => e && S5(e, "yyyy-MM-dd"))), D5 = () => /* @__PURE__ */ ox(/* @__PURE__ */ W8([/* @__PURE__ */ P8(), /* @__PURE__ */ zb()]), /* @__PURE__ */ J((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), S5(e, "yyyy-MM-dd HH:mm"))))), O5 = (e = /* @__PURE__ */ jb()) => /* @__PURE__ */ ox(/* @__PURE__ */ W8([/* @__PURE__ */ P8(), /* @__PURE__ */ Mb(/* @__PURE__ */ P8())]), /* @__PURE__ */ J((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Mb(e)), k5 = () => /* @__PURE__ */ ox(/* @__PURE__ */ W8([
	/* @__PURE__ */ P8(),
	/* @__PURE__ */ _8(),
	/* @__PURE__ */ Mb(/* @__PURE__ */ P8()),
	/* @__PURE__ */ Mb(/* @__PURE__ */ _8())
]), /* @__PURE__ */ J((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ J((e) => e.map(Number))), A5 = () => /* @__PURE__ */ ox(/* @__PURE__ */ W8([/* @__PURE__ */ P8(), /* @__PURE__ */ E8(/* @__PURE__ */ P8(), /* @__PURE__ */ jb())]), /* @__PURE__ */ J((e) => typeof e == "string" ? r2(e) : e), /* @__PURE__ */ J((e) => {
	let t = {};
	for (let n in e) $v(t, n, c1(e, n));
	return t;
}));
function j5() {
	return A5();
}
j5.number = w5, j5.boolean = T5, j5.date = E5, j5.datetime = D5, j5.array = O5, j5.arrayNumber = k5, j5.object = A5;
var M5 = () => /* @__PURE__ */ ox(/* @__PURE__ */ P8(), /* @__PURE__ */ J((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), $v(r, e, n);
	}
	return r;
})), N5 = (e = {}) => /* @__PURE__ */ v8({
	page: /* @__PURE__ */ S8(j5.number(), 1),
	limit: /* @__PURE__ */ S8(j5.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ h8(e.orderFields ? j5.array(/* @__PURE__ */ w8(e.orderFields)) : j5.array(/* @__PURE__ */ P8()), []),
	orderDirection: /* @__PURE__ */ h8(j5.array(/* @__PURE__ */ W8([/* @__PURE__ */ Zb("asc"), /* @__PURE__ */ Zb("desc")])), [])
});
function P5(e = {}) {
	return N5(e);
}
P5.base = N5;
var F5 = /* @__PURE__ */ Tf({
	array: () => gx,
	arrayNumber: () => k5,
	base: () => N5,
	boolean: () => T5,
	date: () => E5,
	datetime: () => D5,
	keyValue: () => M5,
	ms: () => vx,
	number: () => w5,
	object: () => A5,
	pagination: () => P5,
	url: () => j5
}), I5 = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...i2,
		extras: F5
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ ux(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ yb(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Sp(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ dx(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ yb(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ ux(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
function L5(...e) {
	return e.reduce((e, t) => t(e), class {});
}
function R5(e) {
	return new Promise((t) => setTimeout(t, e));
}
var Z = Symbol("NOT_RESOLVED");
function Q(e, t) {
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
function z5(e, t) {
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
function B5(e, t) {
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
var V5 = Q("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), H5 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], U5 = Q("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => H5.indexOf(e) === -1 ? Z : null,
	identify: (e) => e === null,
	represent: () => "null"
}), W5 = Q("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : Z,
	identify: (e) => e === null,
	represent: () => "null"
}), G5 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], K5 = Q("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => G5.indexOf(e) === -1 ? Z : null,
	identify: (e) => e === null,
	represent: () => "null"
}), q5 = [
	"true",
	"True",
	"TRUE"
], J5 = [
	"false",
	"False",
	"FALSE"
], Y5 = Q("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => q5.indexOf(e) !== -1 || J5.indexOf(e) === -1 && Z,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), X5 = ["true"], Z5 = ["false"], Q5 = Q("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => X5.indexOf(e) !== -1 || Z5.indexOf(e) === -1 && Z,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), $5 = [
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
], e7 = [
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
], t7 = Q("tag:yaml.org,2002:bool", {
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
	resolve: (e) => $5.indexOf(e) !== -1 || e7.indexOf(e) === -1 && Z,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), n7 = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), r7 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function i7(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function a7(e, t) {
	if (t) {
		if (!r7.test(e)) return Z;
	} else if (!n7.test(e)) return Z;
	let n = i7(e);
	return Number.isFinite(n) ? n : Z;
}
var o7 = Q("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: a7,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), s7 = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), c7 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function l7(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function u7(e, t) {
	if (t) {
		if (!c7.test(e)) return Z;
	} else if (!s7.test(e)) return Z;
	let n = l7(e);
	return Number.isFinite(n) ? n : Z;
}
var d7 = Q("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: u7,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), f7 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function p7(e) {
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
function m7(e) {
	if (!f7.test(e)) return Z;
	let t = p7(e);
	return Number.isFinite(t) ? t : Z;
}
var h7 = Q("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: m7,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), g7 = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), _7 = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function v7(e) {
	if (!g7.test(e)) return Z;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || _7.test(e) ? r : Z;
}
function y7(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var b7 = Q("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: v7,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: y7
}), x7 = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), S7 = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function C7(e, t) {
	if (t) {
		if (!S7.test(e)) return Z;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : Z;
	}
	if (!x7.test(e)) return Z;
	let n = Number(e);
	return Number.isFinite(n) ? n : Z;
}
function w7(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var T7 = Q("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: C7,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: w7
}), E7 = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), D7 = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function O7(e) {
	if (!E7.test(e)) return Z;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || D7.test(e) ? r : Z;
}
function k7(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var A7 = Q("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: O7,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: k7
}), j7 = Q("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : Z,
	identify: () => !1
}), M7 = /^[A-Za-z0-9+/]*={0,2}$/;
function N7(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !M7.test(t)) return Z;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function P7(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var F7 = Q("tag:yaml.org,2002:binary", {
	resolve: N7,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: P7
}), I7 = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), L7 = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function R7(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function z7(e) {
	let t = I7.exec(e);
	if (t === null && (t = L7.exec(e)), t === null) return Z;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = R7(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? Z : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return Z;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = R7(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return Z;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return Z;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var B7 = Q("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: z7,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), V7 = z5("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function H7(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var U7 = z5("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (H7(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), W7 = z5("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), G7 = B5("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: H7,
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
}), K7 = B5("tag:yaml.org,2002:set", {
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
function q7() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function J7() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function Y7(e) {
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
var X7 = class e {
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
		let t = Y7(e), n = [], r = q7(), i = J7();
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
			if (t !== Z) return {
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
}, Z7 = new X7([
	V5,
	V7,
	G7
]);
new X7([
	...Z7.tags,
	W5,
	Q5,
	d7,
	T7
]);
var Q7 = new X7([
	...Z7.tags,
	U5,
	Y5,
	o7,
	b7
]);
new X7([
	...Z7.tags,
	K5,
	t7,
	h7,
	A7,
	B7,
	j7,
	F7,
	U7,
	W7,
	K7
]).withTags({
	...h7,
	resolve: (e, t, n) => {
		let r = h7.resolve(e, t, n);
		return r === Z ? o7.resolve(e, t, n) : r;
	}
}, {
	...A7,
	resolve: (e, t, n) => {
		let r = A7.resolve(e, t, n);
		return r === Z ? b7.resolve(e, t, n) : r;
	}
}), B5("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || H7(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function $7(e) {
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
B5("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: H7,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = $7(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = $7(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var e9 = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, $ = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, t9 = {
	BLOCK: 1,
	FLOW: 2
}, n9 = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function r9(e) {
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
var i9 = Array(256), a9 = Array(256);
for (let e = 0; e < 256; e++) i9[e] = +!!r9(e), a9[e] = r9(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var o9 = {
	filename: "",
	schema: Q7,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, s9 = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, c9 = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${s9})*$`), RegExp(`^(?:${c9})+$`), RegExp(`^(?:!(?:${s9})*|${c9}(?:${s9})*)$`), { ...o9 };
function l9(e, t) {
	return !!(e & 1 << t);
}
var u9 = {
	applyQuoteFlowKeysOption: f9,
	doubleQuoteForInvisibles: p9,
	doubleQuoteWhitespaceOnly: m9,
	applyForceQuotesOption: h9,
	tryLongOrMultilineAsBlock: g9,
	quoteInvalidPlain: _9,
	fallbackToDoubleQuoted: v9
};
function d9(e) {
	return e.presenterOptions.quoteStyle === "single" && l9(e.allowedStylesMask, $.SINGLE_QUOTED) ? $.SINGLE_QUOTED : $.DOUBLE_QUOTED;
}
function f9(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === $.PLAIN && (e.style = $.DOUBLE_QUOTED);
}
function p9(e) {
	e.style === $.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = $.DOUBLE_QUOTED);
}
function m9(e) {
	e.style === $.PLAIN && /^\s+$/.test(e.node.value) && (e.style = $.DOUBLE_QUOTED);
}
function h9(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== $.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? $.DOUBLE_QUOTED : d9(e)));
}
function g9(e) {
	if (e.style !== $.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!l9(e.allowedStylesMask, $.LITERAL_BLOCK)) {
		n && (e.style = $.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = $.LITERAL_BLOCK);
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
	o ? e.style = $.FOLDED_BLOCK : n && (e.style = $.LITERAL_BLOCK);
}
function _9(e) {
	e.style === $.PLAIN && !l9(e.allowedStylesMask, $.PLAIN) && (e.style = d9(e));
}
function v9(e) {
	l9(e.allowedStylesMask, e.style) || (e.style = $.DOUBLE_QUOTED);
}
var y9 = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", b9 = "[\\n\\r]", x9 = "\\uFEFF", S9 = "[ \\t]", C9 = `(?:(?!(?:${b9}|${x9}))${y9})`, w9 = `(?:(?!${S9})${C9})`, T9 = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", E9 = "[-?:,\\[\\]{}#&*!|>'\"%@`]", D9 = "[,\\[\\]{}]", O9 = w9, k9 = `(?:(?!${D9})${w9})`, A9 = `(?:(?:(?!${E9})${w9})|[?:-](?=${O9}))`, j9 = `(?:(?:(?!${E9})${w9})|[?:-](?=${k9}))`, M9 = `(?:(?:(?![:#])${O9})|:(?=${O9}))#*`, N9 = `(?:(?:(?![:#])${k9})|:(?=${k9}))#*`, P9 = `(?:${S9}*${M9})*`, F9 = `(?:${S9}*${N9})*`, I9 = `${A9}#*${P9}`, L9 = `${j9}#*${F9}`, R9 = I9, z9 = L9, B9 = `\\n+${M9}${P9}`, V9 = `\\n+${N9}${F9}`, H9 = `${I9}(?:${B9})*`, U9 = `${L9}(?:${V9})*`;
RegExp(`^(?:${H9})$`, "u"), RegExp(`^(?:${U9})$`, "u"), RegExp(`^(?:${R9})$`, "u"), RegExp(`^(?:${z9})$`, "u"), RegExp(`^(?:${T9})*$`, "u"), RegExp(`^(?:${T9}|\\n)*$`, "u"), RegExp(`^(?:${C9}|\\n)*$`, "u"), Object.keys(u9).map((e) => Reflect.get(u9, e)), e9.DOCUMENT, e9.SEQUENCE, e9.MAPPING, e9.SCALAR, e9.ALIAS, e9.POP, $.PLAIN, $.SINGLE_QUOTED, $.DOUBLE_QUOTED, $.LITERAL_BLOCK, $.FOLDED_BLOCK, t9.BLOCK, t9.FLOW, n9.CLIP, n9.STRIP, n9.KEEP;
var W9 = new I5();
W9.v;
var G9 = W9.v, K9 = G9.object({
	branch: G9.string(),
	main: G9.optional(G9.boolean())
});
G9.pipe(G9.union([G9.string(), K9]), G9.transform((e) => typeof e == "string" ? { branch: e } : e));
var q9 = class extends Sp {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
};
function J9(e) {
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
L5(J9);
function Y9(e, t) {
	let n = m(!1), r = Oy(`fetch:${e}`), i = r.value;
	!i && t?.default !== void 0 && (i = t.default());
	let a = m(i);
	async function o() {
		n.value = !0;
		let [i, o] = await ky.try(e, t);
		i ? (n.value = !1, fh.error(i)) : (await R5(t?.loadingDelay ?? 800), a.value = o, r.value = o);
	}
	async function s() {
		r.value || await o();
	}
	return d(s), l(s), {
		load: o,
		hydrate: s,
		refresh: o,
		loading: n,
		response: a
	};
}
var X9 = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function Z9(e) {
	return Number(e) >= 0;
}
function Q9(e) {
	return typeof e == "object" && !!e;
}
function $9(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function eS(e) {
	if (!Q9(e) || $9(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function tS(e, t) {
	return Object.keys(t).forEach((n) => {
		eS(t[n]) && eS(e[n]) ? (e[n] || (e[n] = {}), tS(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function nS(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) Z9(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function rS(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ dx(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return iS(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ ux(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ Y(/* @__PURE__ */ S8(e));
			return X9(i) && X9(n) ? tS(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !oS(e),
					exists: !0
				};
				let n = aS(t, e);
				return n ? {
					required: !oS(n),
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
function iS(e, t) {
	e.forEach((e) => {
		let n = nS(/* @__PURE__ */ B2(e) || "");
		e.issues && (iS(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function aS(e, t) {
	if (lS(t) || uS(t)) return t.options.map((t) => aS(e, t)).find(Boolean) ?? null;
	if (!cS(t)) return null;
	if (w(e)) return t.entries[C(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		lS(r) && (r = r.options.find((e) => cS(e) && e.entries[t]) ?? r), uS(r) && (r = r.options.find((e) => cS(e) && e.entries[t]) ?? r), cS(r) ? r = r.entries[t] || null : Z9(t) && sS(r) && (r = r.item);
	}
	return null;
}
function oS(e) {
	return e.type === "optional";
}
function sS(e) {
	return X9(e) && "item" in e;
}
function cS(e) {
	return X9(e) && "entries" in e;
}
function lS(e) {
	return e.type === "intersect";
}
function uS(e) {
	return e.type === "variant";
}
function dS(e, t = {}) {
	return T({
		...t,
		validationSchema: rS(e)
	});
}
function fS(e) {
	for (let [t, n] of Object.entries(e.value)) Ep.error(`${t}: ${n}`);
}
var pS = dS;
wp.proxy(mh), m(/* @__PURE__ */ new Map());
var mS = () => x(), hS = () => S(), gS = wp.proxy("route"), _S = wp.proxy(Cy);
function vS(e, t) {
	return a() ? (u(e, t), !0) : !1;
}
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var yS = /* @__PURE__ */ new WeakMap();
function bS(e, t, n = {}) {
	let { mode: i = "replace", route: a = x(), router: o = S(), transform: s } = n, l = (e) => e, u = (e) => e;
	typeof s == "function" ? l = s : s && (s.get && (l = s.get), s.set && (u = s.set)), yS.has(o) || yS.set(o, /* @__PURE__ */ new Map());
	let d = yS.get(o), f = a.query[e];
	vS(() => {
		f = void 0;
	});
	let p, m = r((n, r) => (p = r, {
		get() {
			return n(), l(f === void 0 ? g(t) : f);
		},
		set(n) {
			n = u(n), f !== n && (f = n === g(t) ? void 0 : n, d.set(e, n === g(t) ? void 0 : n), r(), c(() => {
				if (d.size === 0) return;
				let e = Object.fromEntries(d.entries());
				d.clear();
				let { params: t, query: n, hash: r } = a;
				o[g(i)]({
					params: t,
					query: {
						...n,
						...e
					},
					hash: r
				});
			}));
		}
	}));
	return _(() => a.query[e], (e) => {
		f !== l(e) && (f = e, p());
	}, { flush: "sync" }), m;
}
var xS = (e, t, n) => bS(e, t, {
	route: x() || gS,
	router: S() || _S,
	...n
}), SS = class {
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
}, CS = class {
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
			if (!a) throw new q9(r);
			let [o, s] = await xp(() => a(e, ...i));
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
}, wS = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new CS(), this.components = new SS();
	}
}, TS = wp.proxy(wS);
function ES(e, ...t) {
	return async (n, r) => await TS.guards.create({
		to: n,
		from: r
	})(e, ...t);
}
ES.required = function(e, ...t) {
	return async (n, r) => TS.guards.create({
		to: n,
		from: r
	}, { required: !0 })(e, ...t);
}, wp.proxy(by), wp.proxy(Sy);
function DS(e) {
	return e;
}
function OS(e) {
	return e;
}
function kS(e, t, n) {
	return {
		event: e,
		listener: t,
		options: n
	};
}
function AS(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = s(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (p(r, e), e)];
}
var [jS, MS] = AS("Command"), [NS, PS] = AS("CommandGroup"), [FS, IS] = AS("Sidebar");
export { Ie as A, lt as C, He as D, Ze as E, A as F, ue as I, D as L, Ae as M, be as N, ze as O, he as P, E as R, ht as S, Qe as T, kt as _, Dy as a, bt as b, Ep as c, DS as d, ph as f, Gt as g, hf as h, mS as i, Ne as j, Le as k, ES as l, Y9 as m, fS as n, pS as o, kS as p, ky as r, xS as s, hS as t, OS as u, Tt as v, tt as w, vt as x, wt as y, ee as z };
