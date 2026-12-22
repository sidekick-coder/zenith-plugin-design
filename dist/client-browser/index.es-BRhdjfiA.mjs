import { computed as e, customRef as t, defineComponent as n, getCurrentScope as r, h as i, inject as a, nextTick as o, onMounted as s, onScopeDispose as c, onServerPrefetch as l, onUnmounted as u, provide as d, ref as f, shallowRef as p, toValue as m, watch as h } from "vue";
import { createMemoryHistory as g, createRouter as _, createWebHistory as v, useRoute as y, useRouter as b } from "vue-router";
import { cleanupNonNestedPath as x, isNotNestedPath as S, useForm as C } from "vee-validate";
// node_modules/lodash-es/_freeGlobal.js
var w = typeof global == "object" && global && global.Object === Object && global, T = typeof self == "object" && self && self.Object === Object && self, E = w || T || Function("return this")(), D = E.Symbol, O = Object.prototype, k = O.hasOwnProperty, A = O.toString, ee = D ? D.toStringTag : void 0;
function te(e) {
	var t = k.call(e, ee), n = e[ee];
	try {
		e[ee] = void 0;
		var r = !0;
	} catch {}
	var i = A.call(e);
	return r && (t ? e[ee] = n : delete e[ee]), i;
}
// node_modules/lodash-es/_objectToString.js
var ne = Object.prototype.toString;
function re(e) {
	return ne.call(e);
}
// node_modules/lodash-es/_baseGetTag.js
var ie = "[object Null]", ae = "[object Undefined]", oe = D ? D.toStringTag : void 0;
function se(e) {
	return e == null ? e === void 0 ? ae : ie : oe && oe in Object(e) ? te(e) : re(e);
}
// node_modules/lodash-es/isObject.js
function j(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// node_modules/lodash-es/isFunction.js
var ce = "[object AsyncFunction]", M = "[object Function]", le = "[object GeneratorFunction]", ue = "[object Proxy]";
function de(e) {
	if (!j(e)) return !1;
	var t = se(e);
	return t == M || t == le || t == ce || t == ue;
}
// node_modules/lodash-es/_coreJsData.js
var fe = E["__core-js_shared__"], pe = function() {
	var e = /[^.]+$/.exec(fe && fe.keys && fe.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function me(e) {
	return !!pe && pe in e;
}
// node_modules/lodash-es/_toSource.js
var he = Function.prototype.toString;
function ge(e) {
	if (e != null) {
		try {
			return he.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// node_modules/lodash-es/_baseIsNative.js
var _e = /[\\^$.*+?()[\]{}|]/g, ve = /^\[object .+?Constructor\]$/, ye = Function.prototype, be = Object.prototype, xe = ye.toString, Se = be.hasOwnProperty, Ce = RegExp("^" + xe.call(Se).replace(_e, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function we(e) {
	return !j(e) || me(e) ? !1 : (de(e) ? Ce : ve).test(ge(e));
}
// node_modules/lodash-es/_getValue.js
function Te(e, t) {
	return e?.[t];
}
// node_modules/lodash-es/_getNative.js
function Ee(e, t) {
	var n = Te(e, t);
	return we(n) ? n : void 0;
}
// node_modules/lodash-es/_defineProperty.js
var De = function() {
	try {
		var e = Ee(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// node_modules/lodash-es/_baseAssignValue.js
function Oe(e, t, n) {
	t == "__proto__" && De ? De(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// node_modules/lodash-es/eq.js
function ke(e, t) {
	return e === t || e !== e && t !== t;
}
// node_modules/lodash-es/_assignValue.js
var Ae = Object.prototype.hasOwnProperty;
function je(e, t, n) {
	var r = e[t];
	(!(Ae.call(e, t) && ke(r, n)) || n === void 0 && !(t in e)) && Oe(e, t, n);
}
// node_modules/lodash-es/isArray.js
var Me = Array.isArray;
// node_modules/lodash-es/isObjectLike.js
function Ne(e) {
	return typeof e == "object" && !!e;
}
// node_modules/lodash-es/isSymbol.js
var Pe = "[object Symbol]";
function Fe(e) {
	return typeof e == "symbol" || Ne(e) && se(e) == Pe;
}
// node_modules/lodash-es/_isKey.js
var Ie = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Le = /^\w*$/;
function Re(e, t) {
	if (Me(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Fe(e) ? !0 : Le.test(e) || !Ie.test(e) || t != null && e in Object(t);
}
// node_modules/lodash-es/_nativeCreate.js
var ze = Ee(Object, "create"), Be = "__lodash_hash_undefined__", Ve = Object.prototype.hasOwnProperty, He = Object.prototype.hasOwnProperty, Ue = "__lodash_hash_undefined__";
// node_modules/lodash-es/_Hash.js
function We(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
We.prototype.clear = function() {
	this.__data__ = ze ? ze(null) : {}, this.size = 0;
}, We.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, We.prototype.get = function(e) {
	var t = this.__data__;
	if (ze) {
		var n = t[e];
		return n === Be ? void 0 : n;
	}
	return Ve.call(t, e) ? t[e] : void 0;
}, We.prototype.has = function(e) {
	var t = this.__data__;
	return ze ? t[e] !== void 0 : He.call(t, e);
}, We.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = ze && t === void 0 ? Ue : t, this;
};
// node_modules/lodash-es/_assocIndexOf.js
function Ge(e, t) {
	for (var n = e.length; n--;) if (ke(e[n][0], t)) return n;
	return -1;
}
// node_modules/lodash-es/_listCacheDelete.js
var Ke = Array.prototype.splice;
// node_modules/lodash-es/_ListCache.js
function qe(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
qe.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, qe.prototype.delete = function(e) {
	var t = this.__data__, n = Ge(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Ke.call(t, n, 1), --this.size, !0);
}, qe.prototype.get = function(e) {
	var t = this.__data__, n = Ge(t, e);
	return n < 0 ? void 0 : t[n][1];
}, qe.prototype.has = function(e) {
	return Ge(this.__data__, e) > -1;
}, qe.prototype.set = function(e, t) {
	var n = this.__data__, r = Ge(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// node_modules/lodash-es/_Map.js
var Je = Ee(E, "Map");
// node_modules/lodash-es/_isKeyable.js
function Ye(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// node_modules/lodash-es/_getMapData.js
function Xe(e, t) {
	var n = e.__data__;
	return Ye(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// node_modules/lodash-es/_MapCache.js
function Ze(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Ze.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new We(),
		map: new (Je || qe)(),
		string: new We()
	};
}, Ze.prototype.delete = function(e) {
	var t = Xe(this, e).delete(e);
	return this.size -= +!!t, t;
}, Ze.prototype.get = function(e) {
	return Xe(this, e).get(e);
}, Ze.prototype.has = function(e) {
	return Xe(this, e).has(e);
}, Ze.prototype.set = function(e, t) {
	var n = Xe(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
// node_modules/lodash-es/memoize.js
var Qe = "Expected a function";
function $e(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Qe);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new ($e.Cache || Ze)(), n;
}
$e.Cache = Ze;
// node_modules/lodash-es/_memoizeCapped.js
var et = 500;
function tt(e) {
	var t = $e(e, function(e) {
		return n.size === et && n.clear(), e;
	}), n = t.cache;
	return t;
}
// node_modules/lodash-es/_stringToPath.js
var nt = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, rt = /\\(\\)?/g, it = tt(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(nt, function(e, n, r, i) {
		t.push(r ? i.replace(rt, "$1") : n || e);
	}), t;
});
// node_modules/lodash-es/_arrayMap.js
function at(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// node_modules/lodash-es/_baseToString.js
var ot = 1 / 0, st = D ? D.prototype : void 0, ct = st ? st.toString : void 0;
function lt(e) {
	if (typeof e == "string") return e;
	if (Me(e)) return at(e, lt) + "";
	if (Fe(e)) return ct ? ct.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -ot ? "-0" : t;
}
// node_modules/lodash-es/toString.js
function ut(e) {
	return e == null ? "" : lt(e);
}
// node_modules/lodash-es/_castPath.js
function dt(e, t) {
	return Me(e) ? e : Re(e, t) ? [e] : it(ut(e));
}
// node_modules/lodash-es/_isIndex.js
var ft = 0x1fffffffffffff, pt = /^(?:0|[1-9]\d*)$/;
function mt(e, t) {
	var n = typeof e;
	return t ??= ft, !!t && (n == "number" || n != "symbol" && pt.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// node_modules/lodash-es/_toKey.js
var ht = 1 / 0;
function gt(e) {
	if (typeof e == "string" || Fe(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -ht ? "-0" : t;
}
// node_modules/lodash-es/_baseSet.js
function _t(e, t, n, r) {
	if (!j(e)) return e;
	t = dt(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = gt(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = j(u) ? u : mt(t[i + 1]) ? [] : {});
		}
		je(s, c, l), s = s[c];
	}
	return e;
}
// node_modules/lodash-es/set.js
function vt(e, t, n) {
	return e == null ? e : _t(e, t, n);
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/exceptions/BaseException.js
var yt = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
};
// node_modules/lodash-es/_baseGet.js
function bt(e, t) {
	t = dt(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[gt(t[n++])];
	return n && n == r ? e : void 0;
}
// node_modules/lodash-es/get.js
function xt(e, t, n) {
	var r = e == null ? void 0 : bt(e, t);
	return r === void 0 ? n : r;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/createId.js
function St() {
	return typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : typeof self < "u" && self.crypto && self.crypto.randomUUID ? self.crypto.randomUUID() : typeof window < "u" && window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
function Ct(e = "") {
	return e + St();
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/tryCatch.js
async function wt(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
wt.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
// node_modules/@sidekick-coder/zenith-kit/dist/shared/services/LoggerService.js
var Tt = class e {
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
}, Et = function() {
	return E.Date.now();
}, Dt = /\s/;
function Ot(e) {
	for (var t = e.length; t-- && Dt.test(e.charAt(t)););
	return t;
}
// node_modules/lodash-es/_baseTrim.js
var kt = /^\s+/;
function At(e) {
	return e && e.slice(0, Ot(e) + 1).replace(kt, "");
}
// node_modules/lodash-es/toNumber.js
var jt = NaN, Mt = /^[-+]0x[0-9a-f]+$/i, Nt = /^0b[01]+$/i, Pt = /^0o[0-7]+$/i, Ft = parseInt;
function It(e) {
	if (typeof e == "number") return e;
	if (Fe(e)) return jt;
	if (j(e)) {
		var t = typeof e.valueOf == "function" ? e.valueOf() : e;
		e = j(t) ? t + "" : t;
	}
	if (typeof e != "string") return e === 0 ? e : +e;
	e = At(e);
	var n = Nt.test(e);
	return n || Pt.test(e) ? Ft(e.slice(2), n ? 2 : 8) : Mt.test(e) ? jt : +e;
}
// node_modules/lodash-es/debounce.js
var Lt = "Expected a function", Rt = Math.max, zt = Math.min;
function Bt(e, t, n) {
	var r, i, a, o, s, c, l = 0, u = !1, d = !1, f = !0;
	if (typeof e != "function") throw TypeError(Lt);
	t = It(t) || 0, j(n) && (u = !!n.leading, d = "maxWait" in n, a = d ? Rt(It(n.maxWait) || 0, t) : a, f = "trailing" in n ? !!n.trailing : f);
	function p(t) {
		var n = r, a = i;
		return r = i = void 0, l = t, o = e.apply(a, n), o;
	}
	function m(e) {
		return l = e, s = setTimeout(_, t), u ? p(e) : o;
	}
	function h(e) {
		var n = e - c, r = e - l, i = t - n;
		return d ? zt(i, a - r) : i;
	}
	function g(e) {
		var n = e - c, r = e - l;
		return c === void 0 || n >= t || n < 0 || d && r >= a;
	}
	function _() {
		var e = Et();
		if (g(e)) return v(e);
		s = setTimeout(_, h(e));
	}
	function v(e) {
		return s = void 0, f && r ? p(e) : (r = i = void 0, o);
	}
	function y() {
		var e = Et(), n = g(e);
		if (r = arguments, i = this, c = e, n) {
			if (s === void 0) return m(c);
			if (d) return clearTimeout(s), s = setTimeout(_, t), p(c);
		}
		return s === void 0 && (s = setTimeout(_, t)), o;
	}
	return y.cancel = function() {
		s !== void 0 && clearTimeout(s), l = 0, r = c = i = s = void 0;
	}, y.flush = function() {
		return s === void 0 ? o : v(Et());
	}, y;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/services/EmmitterService.js
var Vt = class e {
	static __container_entry_key = "EmmitterService";
	handlers = [];
	debug;
	logger;
	constructor(e) {
		this.debug = e?.debug || !1, this.logger = e?.logger || new Tt(), this.debug && this.logger.debug("emmitter loaded with debug mode enabled");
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
		let r = n?.id || Ct();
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
		let r = Bt(t, n?.debounce || 300), i = this.on(e, r, n);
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
		for (let r of n) wt.sync(() => r.listener(t, { event: e }));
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
}, Ht = Object.prototype.hasOwnProperty, Ut = Array.isArray, Wt = /* @__PURE__ */ new WeakMap(), Gt = function(e, t) {
	return Wt.set(e, t), e;
};
function Kt(e) {
	return Wt.has(e);
}
var qt = function(e) {
	return Wt.get(e);
}, Jt = function(e, t) {
	Wt.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Yt = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (Ut(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, Xt = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, Zt = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (Ut(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (Kt(t)) {
				var i = qt(t) + 1;
				t[i] = n, Jt(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Ht.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (Kt(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return Gt(o, qt(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return Ut(t) && !Ut(n) && (l = Xt(t, r)), Ut(t) && Ut(n) ? (n.forEach(function(n, i) {
		if (Ht.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Ht.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, Kt(n) && !Kt(t) && Gt(t, qt(n)), Kt(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > qt(t) && Jt(t, e);
		}
		return t;
	}, l);
}, Qt = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, en = function(e) {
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
	return Yt(t), e;
}, tn = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, nn = function(e, t, n, r) {
	if (Kt(e)) {
		var i = qt(e) + 1;
		return e[i] = t, Jt(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? Gt(Xt(a, { plainObjects: r }), a.length - 1) : a;
}, rn = function(e, t) {
	if (Ut(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, an = Object.prototype.hasOwnProperty, on = Array.isArray, N = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: Qt,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, sn = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, cn = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, N.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), N.decoder, "key"), c = rn(sn(e.slice(i + 1), t), function(e) {
			return t.decoder(e, N.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = on(c) ? [c] : c), t.comma && on(c) && c.length > t.arrayLimit && (c = nn([], c, t.arrayLimit, t.plainObjects));
		let l = an.call(n, s);
		l && t.duplicates === "combine" ? n[s] = nn(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, ln = function(e, t, n, r) {
	let i = r ? t : sn(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = Kt(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : nn([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, Gt(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, un = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && an.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && an.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), ln(l, t, n, r);
}, dn = function(e) {
	if (!e) return N;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? N.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || N.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : N.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : N.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : N.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : N.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : N.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : N.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : N.decoder,
		delimiter: typeof e.delimiter == "string" || tn(e.delimiter) ? e.delimiter : N.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : N.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : N.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : N.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : N.strictNullHandling
	};
};
function fn(e, t) {
	let n = dn(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? cn(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = un(o, r[o], n, typeof e == "string");
		i = Zt(i, s, n);
	}
	return n.allowSparse === !0 ? i : en(i);
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/rolldown-runtime-Bl4WtXjF.js
var pn = Object.create, mn = Object.defineProperty, hn = Object.getOwnPropertyDescriptor, gn = Object.getOwnPropertyNames, _n = Object.getPrototypeOf, vn = Object.prototype.hasOwnProperty, yn = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), bn = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) mn(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || mn(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, xn = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = gn(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !vn.call(e, s) && s !== n && mn(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = hn(t, s)) || r.enumerable
	});
	return e;
}, Sn = (e, t, n) => (n = e == null ? {} : pn(_n(e)), xn(t || !e || !e.__esModule || !vn.call(e, "default") ? mn(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Cn = /* @__PURE__ */ bn({
	BASE64_REGEX: () => pr,
	BIC_REGEX: () => mr,
	CUID2_REGEX: () => hr,
	DECIMAL_REGEX: () => gr,
	DIGITS_REGEX: () => _r,
	DOMAIN_REGEX: () => vr,
	EMAIL_REGEX: () => yr,
	EMOJI_REGEX: () => br,
	HEXADECIMAL_REGEX: () => xr,
	HEX_COLOR_REGEX: () => Sr,
	IMEI_REGEX: () => Cr,
	IPV4_REGEX: () => wr,
	IPV6_REGEX: () => Tr,
	IP_REGEX: () => Er,
	ISO_DATE_REGEX: () => Dr,
	ISO_DATE_TIME_REGEX: () => Or,
	ISO_DATE_TIME_SECOND_REGEX: () => kr,
	ISO_TIMESTAMP_REGEX: () => Mr,
	ISO_TIME_REGEX: () => Ar,
	ISO_TIME_SECOND_REGEX: () => jr,
	ISO_WEEK_REGEX: () => Nr,
	ISRC_REGEX: () => Fr,
	JWS_COMPACT_REGEX: () => Pr,
	KSUID_REGEX: () => Ir,
	MAC48_REGEX: () => Lr,
	MAC64_REGEX: () => Rr,
	MAC_REGEX: () => zr,
	NANO_ID_REGEX: () => Br,
	OCTAL_REGEX: () => Vr,
	RFC_EMAIL_REGEX: () => Hr,
	SLUG_REGEX: () => Ur,
	ULID_REGEX: () => Wr,
	UUID_REGEX: () => Gr,
	ValiError: () => cr,
	_addIssue: () => F,
	_cloneDataset: () => Vn,
	_formatCase: () => Hn,
	_getByteCount: () => Wn,
	_getCodePointCount: () => Gn,
	_getGraphemeCount: () => qn,
	_getLastMetadata: () => Jn,
	_getWordCount: () => Xn,
	_isLuhnAlgo: () => Qn,
	_isSameValueZero: () => $n,
	_isValidObjectKey: () => er,
	_isValueMatch: () => tr,
	_joinExpects: () => nr,
	_standardSchema: () => I,
	_stringify: () => P,
	any: () => Zo,
	args: () => ur,
	argsAsync: () => dr,
	array: () => Qo,
	arrayAsync: () => $o,
	assert: () => jo,
	awaitAsync: () => fr,
	base64: () => Kr,
	bic: () => qr,
	bigint: () => es,
	blob: () => ts,
	boolean: () => ns,
	brand: () => Jr,
	bytes: () => Yr,
	cache: () => No,
	cacheAsync: () => Po,
	check: () => Xr,
	checkAsync: () => Zr,
	checkItems: () => Qr,
	checkItemsAsync: () => $r,
	codePoints: () => ei,
	config: () => Fo,
	creditCard: () => ii,
	cuid2: () => ai,
	custom: () => rs,
	customAsync: () => is,
	date: () => as,
	decimal: () => oi,
	deleteGlobalConfig: () => On,
	deleteGlobalMessage: () => Mn,
	deleteSchemaMessage: () => In,
	deleteSpecificMessage: () => Bn,
	description: () => si,
	digits: () => ci,
	domain: () => li,
	email: () => ui,
	emoji: () => di,
	empty: () => fi,
	endsWith: () => pi,
	entries: () => mi,
	entriesFromList: () => rr,
	entriesFromObjects: () => ir,
	enum: () => os,
	enum_: () => os,
	everyItem: () => hi,
	exactOptional: () => ss,
	exactOptionalAsync: () => cs,
	examples: () => gi,
	excludes: () => _i,
	fallback: () => Lo,
	fallbackAsync: () => Ro,
	file: () => ls,
	filterItems: () => vi,
	findItem: () => yi,
	finite: () => bi,
	flatten: () => zo,
	flavor: () => xi,
	forward: () => Bo,
	forwardAsync: () => Vo,
	function: () => us,
	function_: () => us,
	getDefault: () => R,
	getDefaults: () => Ho,
	getDefaultsAsync: () => Uo,
	getDescription: () => Wo,
	getDotPath: () => ar,
	getExamples: () => Go,
	getFallback: () => Io,
	getFallbacks: () => Ko,
	getFallbacksAsync: () => qo,
	getGlobalConfig: () => Dn,
	getGlobalMessage: () => jn,
	getMetadata: () => Jo,
	getSchemaMessage: () => Fn,
	getSpecificMessage: () => zn,
	getTitle: () => Yo,
	graphemes: () => Si,
	gtValue: () => Ci,
	guard: () => wi,
	hash: () => Ei,
	hexColor: () => Oi,
	hexadecimal: () => Di,
	imei: () => ki,
	includes: () => Ai,
	instance: () => ds,
	integer: () => ji,
	intersect: () => ps,
	intersectAsync: () => ms,
	ip: () => Mi,
	ipv4: () => Ni,
	ipv6: () => Pi,
	is: () => Xo,
	isOfKind: () => or,
	isOfType: () => sr,
	isValiError: () => lr,
	isbn: () => Bi,
	isoDate: () => Hi,
	isoDateTime: () => Ui,
	isoDateTimeSecond: () => Wi,
	isoTime: () => Gi,
	isoTimeSecond: () => Ki,
	isoTimestamp: () => qi,
	isoWeek: () => Ji,
	isrc: () => Vi,
	jwsCompact: () => Yi,
	keyof: () => gc,
	ksuid: () => Xi,
	lazy: () => hs,
	lazyAsync: () => gs,
	length: () => Zi,
	literal: () => _s,
	looseObject: () => vs,
	looseObjectAsync: () => ys,
	looseTuple: () => bs,
	looseTupleAsync: () => xs,
	ltValue: () => Qi,
	mac: () => $i,
	mac48: () => ea,
	mac64: () => ta,
	map: () => Ss,
	mapAsync: () => Cs,
	mapItems: () => na,
	maxBytes: () => ra,
	maxCodePoints: () => ia,
	maxEntries: () => aa,
	maxGraphemes: () => oa,
	maxLength: () => sa,
	maxSize: () => ca,
	maxValue: () => la,
	maxWords: () => ua,
	message: () => _c,
	metadata: () => da,
	mimeType: () => fa,
	minBytes: () => pa,
	minCodePoints: () => ma,
	minEntries: () => ha,
	minGraphemes: () => ga,
	minLength: () => _a,
	minSize: () => va,
	minValue: () => ya,
	minWords: () => ba,
	multipleOf: () => xa,
	nan: () => ws,
	nanoid: () => Sa,
	never: () => Ts,
	nonEmpty: () => Ca,
	nonNullable: () => Es,
	nonNullableAsync: () => Ds,
	nonNullish: () => Os,
	nonNullishAsync: () => ks,
	nonOptional: () => As,
	nonOptionalAsync: () => js,
	normalize: () => wa,
	notBytes: () => Ta,
	notCodePoints: () => Ea,
	notEntries: () => Da,
	notGraphemes: () => Oa,
	notLength: () => ka,
	notSize: () => Aa,
	notValue: () => ja,
	notValues: () => Ma,
	notWords: () => Na,
	null: () => Ms,
	null_: () => Ms,
	nullable: () => Ns,
	nullableAsync: () => Ps,
	nullish: () => Fs,
	nullishAsync: () => Is,
	number: () => Ls,
	object: () => Rs,
	objectAsync: () => zs,
	objectWithRest: () => Bs,
	objectWithRestAsync: () => Vs,
	octal: () => Pa,
	omit: () => vc,
	optional: () => Hs,
	optionalAsync: () => Us,
	parse: () => yc,
	parseAsync: () => bc,
	parseBoolean: () => La,
	parseJson: () => Ra,
	parser: () => xc,
	parserAsync: () => Sc,
	partial: () => Cc,
	partialAsync: () => wc,
	partialCheck: () => Ba,
	partialCheckAsync: () => Va,
	pick: () => Tc,
	picklist: () => Ws,
	pipe: () => Ec,
	pipeAsync: () => Dc,
	promise: () => Gs,
	rawCheck: () => Ha,
	rawCheckAsync: () => Ua,
	rawTransform: () => Wa,
	rawTransformAsync: () => Ga,
	readonly: () => Ka,
	record: () => Ks,
	recordAsync: () => qs,
	reduceItems: () => qa,
	regex: () => Ja,
	required: () => Oc,
	requiredAsync: () => kc,
	returns: () => Ya,
	returnsAsync: () => Xa,
	rfcEmail: () => Za,
	safeInteger: () => Qa,
	safeParse: () => Ac,
	safeParseAsync: () => jc,
	safeParser: () => Mc,
	safeParserAsync: () => Nc,
	set: () => Js,
	setAsync: () => Ys,
	setGlobalConfig: () => En,
	setGlobalMessage: () => An,
	setSchemaMessage: () => Pn,
	setSpecificMessage: () => Rn,
	size: () => $a,
	slug: () => eo,
	someItem: () => to,
	sortItems: () => no,
	startsWith: () => ro,
	strictObject: () => Xs,
	strictObjectAsync: () => Zs,
	strictTuple: () => Qs,
	strictTupleAsync: () => $s,
	string: () => ec,
	stringifyJson: () => io,
	summarize: () => Pc,
	symbol: () => tc,
	title: () => ao,
	toBigint: () => oo,
	toBoolean: () => so,
	toCamelCase: () => co,
	toDate: () => lo,
	toKebabCase: () => uo,
	toLowerCase: () => fo,
	toMaxValue: () => po,
	toMinValue: () => mo,
	toNumber: () => ho,
	toPascalCase: () => go,
	toSnakeCase: () => _o,
	toString: () => vo,
	toUpperCase: () => yo,
	transform: () => L,
	transformAsync: () => bo,
	trim: () => xo,
	trimEnd: () => So,
	trimStart: () => Co,
	tuple: () => nc,
	tupleAsync: () => rc,
	tupleWithRest: () => ic,
	tupleWithRestAsync: () => ac,
	ulid: () => wo,
	undefined: () => oc,
	undefined_: () => oc,
	undefinedable: () => sc,
	undefinedableAsync: () => cc,
	union: () => uc,
	unionAsync: () => dc,
	unknown: () => fc,
	unwrap: () => Fc,
	url: () => To,
	uuid: () => Eo,
	value: () => Do,
	values: () => Oo,
	variant: () => pc,
	variantAsync: () => mc,
	void: () => hc,
	void_: () => hc,
	words: () => ko
}), wn, Tn = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function En(e) {
	wn = {
		...wn,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dn(e) {
	return !e && !wn ? Tn : {
		lang: e?.lang ?? wn?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? wn?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? wn?.abortPipeEarly
	};
}
function On() {
	wn = void 0;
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
function Pn(e, t) {
	Nn ||= /* @__PURE__ */ new Map(), Nn.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function Fn(e) {
	return Nn?.get(e);
}
function In(e) {
	Nn?.delete(e);
}
var Ln;
function Rn(e, t, n) {
	Ln ||= /* @__PURE__ */ new Map(), Ln.get(e) || Ln.set(e, /* @__PURE__ */ new Map()), Ln.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function zn(e, t) {
	return Ln?.get(e)?.get(t);
}
function Bn(e, t) {
	Ln?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function P(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function F(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ P(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ zn(e.reference, c.lang) ?? (l ? /* @__PURE__ */ Fn(c.lang) : null) ?? r.message ?? /* @__PURE__ */ jn(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function Vn(e) {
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
function Hn(e, t, n, r) {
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
var Un;
/* @__NO_SIDE_EFFECTS__ */
function Wn(e) {
	return Un ||= new TextEncoder(), Un.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function Gn(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var Kn;
/* @__NO_SIDE_EFFECTS__ */
function qn(e) {
	Kn ||= new Intl.Segmenter();
	let t = Kn.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Jn(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ Jn(e, t);
			if (n !== void 0) return n;
		}
	}
}
var Yn;
/* @__NO_SIDE_EFFECTS__ */
function Xn(e, t) {
	Yn ||= /* @__PURE__ */ new Map();
	let n = String(e), r = Yn.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), Yn.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var Zn = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Qn(e) {
	let t = e.replace(Zn, ""), n = t.length, r = 1, i = 0;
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
function $n(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function er(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function tr(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function nr(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function I(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ Dn())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function rr(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function ir(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function ar(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function or(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function sr(e, t) {
	return t.type === e;
}
var cr = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function lr(e) {
	return e instanceof cr;
}
/* @__NO_SIDE_EFFECTS__ */
function ur(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: ur,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new cr(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function dr(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: dr,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new cr(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fr() {
	return {
		kind: "transformation",
		type: "await",
		reference: fr,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var pr = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, mr = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, hr = /^[a-z][\da-z]*$/u, gr = /^[+-]?(?:\d*\.)?\d+$/u, _r = /^\d+$/u, vr = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, yr = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, br = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, xr = /^(?:0[hx])?[\da-fA-F]+$/u, Sr = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, Cr = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, wr = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, Tr = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, Er = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, Dr = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, Or = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, kr = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, Ar = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, jr = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, Mr = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, Nr = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, Pr = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, Fr = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, Ir = /^[a-zA-Z0-9]{27}$/u, Lr = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, Rr = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, zr = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, Br = /^[\w-]+$/u, Vr = /^(?:0o)?[0-7]+$/u, Hr = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, Ur = /^[\da-z]+(?:[-_][\da-z]+)*$/u, Wr = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, Gr = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function Kr(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: Kr,
		async: !1,
		expects: null,
		requirement: pr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qr(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: qr,
		async: !1,
		expects: null,
		requirement: mr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jr(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Jr,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yr(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: Yr,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Wn(e.value);
				n !== this.requirement && F(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xr(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Xr,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && F(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zr(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Zr,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && F(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qr(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Qr,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || F(this, "item", e, t, {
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
function $r(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: $r,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					F(this, "item", e, t, {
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
function ei(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: ei,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gn(e.value);
				n !== this.requirement && F(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var ti = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, ni = /[- ]/gu, ri = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function ii(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: ii,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return ti.test(e) && (t = e.replace(ni, "")) && ri.some((e) => e.test(t)) && /* @__PURE__ */ Qn(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && F(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ai(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: ai,
		async: !1,
		expects: null,
		requirement: hr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oi(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: oi,
		async: !1,
		expects: null,
		requirement: gr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function si(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: si,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ci(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: ci,
		async: !1,
		expects: null,
		requirement: _r,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function li(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: li,
		expects: null,
		async: !1,
		requirement: vr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ui(e) {
	return {
		kind: "validation",
		type: "email",
		reference: ui,
		expects: null,
		async: !1,
		requirement: yr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function di(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: di,
		async: !1,
		expects: null,
		requirement: br,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fi(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: fi,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && F(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pi(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: pi,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && F(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mi(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: mi,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && F(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hi(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: hi,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && F(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gi(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: gi,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _i(e, t) {
	let n = /* @__PURE__ */ P(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: _i,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && F(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vi(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: vi,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yi(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: yi,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bi(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: bi,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && F(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xi(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: xi,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Si(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: Si,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ qn(e.value);
				n !== this.requirement && F(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ci(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: Ci,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ P(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wi(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: wi,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (F(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var Ti = {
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
function Ei(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: Ei,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${Ti[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Di(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: Di,
		async: !1,
		expects: null,
		requirement: xr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oi(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: Oi,
		async: !1,
		expects: null,
		requirement: Sr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ki(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: ki,
		async: !1,
		expects: null,
		requirement(e) {
			return Cr.test(e) && /* @__PURE__ */ Qn(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && F(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ai(e, t) {
	let n = /* @__PURE__ */ P(e);
	return {
		kind: "validation",
		type: "includes",
		reference: Ai,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && F(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ji(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: ji,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && F(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mi(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: Mi,
		async: !1,
		expects: null,
		requirement: Er,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ni(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: Ni,
		async: !1,
		expects: null,
		requirement: wr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pi(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: Pi,
		async: !1,
		expects: null,
		requirement: Tr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "IPv6", e, t), e;
		}
	};
}
function Fi(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function Ii(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var Li = /[- ]/gu, Ri = /^\d{9}[\dX]$/u, zi = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function Bi(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: Bi,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(Li, "");
			return Ri.test(t) ? Fi(t) : zi.test(t) ? Ii(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && F(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vi(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: Vi,
		async: !1,
		expects: null,
		requirement: Fr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hi(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: Hi,
		async: !1,
		expects: null,
		requirement: Dr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ui(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: Ui,
		async: !1,
		expects: null,
		requirement: Or,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wi(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: Wi,
		async: !1,
		expects: null,
		requirement: kr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gi(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: Gi,
		async: !1,
		expects: null,
		requirement: Ar,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ki(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: Ki,
		async: !1,
		expects: null,
		requirement: jr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qi(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: qi,
		async: !1,
		expects: null,
		requirement: Mr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ji(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Ji,
		async: !1,
		expects: null,
		requirement: Nr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yi(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: Yi,
		async: !1,
		expects: null,
		requirement: Pr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xi(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Xi,
		async: !1,
		expects: null,
		requirement: Ir,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zi(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: Zi,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && F(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qi(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Qi,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ P(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $i(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: $i,
		async: !1,
		expects: null,
		requirement: zr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ea(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: ea,
		async: !1,
		expects: null,
		requirement: Lr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ta(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: ta,
		async: !1,
		expects: null,
		requirement: Rr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function na(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: na,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ra(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: ra,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Wn(e.value);
				n > this.requirement && F(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ia(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: ia,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gn(e.value);
				n > this.requirement && F(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function aa(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: aa,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && F(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oa(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: oa,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ qn(e.value);
				n > this.requirement && F(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sa(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: sa,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && F(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ca(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: ca,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && F(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function la(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: la,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ P(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ua(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: ua,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Xn(this.locales, e.value);
				n > this.requirement && F(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function da(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: da,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fa(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: fa,
		async: !1,
		expects: /* @__PURE__ */ nr(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && F(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pa(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: pa,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Wn(e.value);
				n < this.requirement && F(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ma(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: ma,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gn(e.value);
				n < this.requirement && F(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ha(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: ha,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && F(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ga(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: ga,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ qn(e.value);
				n < this.requirement && F(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _a(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: _a,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && F(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function va(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: va,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && F(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ya(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: ya,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ P(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ba(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: ba,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Xn(this.locales, e.value);
				n < this.requirement && F(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xa(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: xa,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && F(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sa(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: Sa,
		async: !1,
		expects: null,
		requirement: Br,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ca(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: Ca,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && F(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wa(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: wa,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ta(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: Ta,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Wn(e.value);
				n === this.requirement && F(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ea(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: Ea,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gn(e.value);
				n === this.requirement && F(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Da(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: Da,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && F(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oa(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: Oa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ qn(e.value);
				n === this.requirement && F(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ka(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: ka,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && F(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Aa(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: Aa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && F(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ja(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: ja,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ P(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ tr(this.requirement, e.value) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ma(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: Ma,
		async: !1,
		expects: `!${/* @__PURE__ */ nr(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ P(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ tr(t, e.value)) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Na(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: Na,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Xn(this.locales, e.value);
				n === this.requirement && F(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pa(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: Pa,
		async: !1,
		expects: null,
		requirement: Vr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "octal", e, t), e;
		}
	};
}
var Fa = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], Ia = [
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
function La(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? Fa, i = e?.falsy ?? Ia, a = e?.truthy ? e.truthy.map(n) : Fa, o = e?.falsy ? e.falsy.map(n) : Ia;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: La,
		expects: /* @__PURE__ */ nr([...r, ...i].map(P), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (F(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ra(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: Ra,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) F(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function za(e, t) {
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
function Ba(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: Ba,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ za(t, e)) && !this.requirement(t.value) && F(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Va(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: Va,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ za(t, e)) && !await this.requirement(t.value) && F(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ha(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: Ha,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => F(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ua(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: Ua,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => F(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wa(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Wa,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => F(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ga(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Ga,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => F(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ka() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: Ka,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qa(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: qa,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ja(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: Ja,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ya(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Ya,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new cr(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xa(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Xa,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new cr(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Za(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Za,
		expects: null,
		async: !1,
		requirement: Hr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qa(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Qa,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && F(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $a(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: $a,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && F(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eo(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: eo,
		async: !1,
		expects: null,
		requirement: Ur,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function to(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: to,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && F(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function no(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: no,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ro(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: ro,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && F(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function io(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: io,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (F(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) F(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ao(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: ao,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oo(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: oo,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				F(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function so() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: so,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function co() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: co,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Hn(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lo(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: lo,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (F(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				F(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uo() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: uo,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Hn(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fo() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: fo,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function po(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: po,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mo(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: mo,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ho(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: ho,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (F(this, "number", e, t), e.typed = !1);
			} catch {
				F(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function go() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: go,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Hn(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _o() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: _o,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Hn(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vo(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: vo,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				F(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yo() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: yo,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function L(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: L,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bo(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: bo,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xo() {
	return {
		kind: "transformation",
		type: "trim",
		reference: xo,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function So() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: So,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Co() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: Co,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wo(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: wo,
		async: !1,
		expects: null,
		requirement: Wr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function To(e) {
	return {
		kind: "validation",
		type: "url",
		reference: To,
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
			return e.typed && !this.requirement(e.value) && F(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Eo(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: Eo,
		async: !1,
		expects: null,
		requirement: Gr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && F(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Do(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: Do,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ P(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ tr(this.requirement, e.value) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oo(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: Oo,
		async: !1,
		expects: `${/* @__PURE__ */ nr(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ P(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ tr(t, e.value)) && F(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ P(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ko(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: ko,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Xn(this.locales, e.value);
				n !== this.requirement && F(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Ao = { abortEarly: !0 };
function jo(e, t) {
	let n = e["~run"]({ value: t }, Ao).issues;
	if (n) throw new cr(n);
}
var Mo = class {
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
function No(e, t) {
	return I({
		...e,
		cacheConfig: t,
		cache: new Mo(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ Vn(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Po(e, t) {
	let n;
	return I({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new Mo(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ Vn(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ Vn(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fo(e, t) {
	return I({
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
function Io(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function Lo(e, t) {
	return I({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ Io(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ro(e, t) {
	return I({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ Io(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zo(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ ar(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Bo(e, t) {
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
function Vo(e, t) {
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
function R(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function Ho(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Ho(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Ho) : /* @__PURE__ */ R(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Uo(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Uo(t)]))) : "items" in e ? Promise.all(e.items.map(Uo)) : /* @__PURE__ */ R(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Wo(e) {
	return /* @__PURE__ */ Jn(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function Go(e) {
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
function Ko(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Ko(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Ko) : /* @__PURE__ */ Io(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function qo(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ qo(t)]))) : "items" in e ? Promise.all(e.items.map(qo)) : /* @__PURE__ */ Io(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Jo(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Yo(e) {
	return /* @__PURE__ */ Jn(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Xo(e, t) {
	return !e["~run"]({ value: t }, Ao).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function Zo() {
	return I({
		kind: "schema",
		type: "any",
		reference: Zo,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qo(e, t) {
	return I({
		kind: "schema",
		type: "array",
		reference: Qo,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $o(e, t) {
	return I({
		kind: "schema",
		type: "array",
		reference: $o,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function es(e) {
	return I({
		kind: "schema",
		type: "bigint",
		reference: es,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ts(e) {
	return I({
		kind: "schema",
		type: "blob",
		reference: ts,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ns(e) {
	return I({
		kind: "schema",
		type: "boolean",
		reference: ns,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rs(e, t) {
	return I({
		kind: "schema",
		type: "custom",
		reference: rs,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function is(e, t) {
	return I({
		kind: "schema",
		type: "custom",
		reference: is,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function as(e) {
	return I({
		kind: "schema",
		type: "date",
		reference: as,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? F(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function os(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return I({
		kind: "schema",
		type: "enum",
		reference: os,
		expects: /* @__PURE__ */ nr(n.map(P), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ss(e, t) {
	return I({
		kind: "schema",
		type: "exact_optional",
		reference: ss,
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
function cs(e, t) {
	return I({
		kind: "schema",
		type: "exact_optional",
		reference: cs,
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
function ls(e) {
	return I({
		kind: "schema",
		type: "file",
		reference: ls,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function us(e) {
	return I({
		kind: "schema",
		type: "function",
		reference: us,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ds(e, t) {
	return I({
		kind: "schema",
		type: "instance",
		reference: ds,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fs(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ $n(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ $n(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ fs(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ fs(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function ps(e, t) {
	return I({
		kind: "schema",
		type: "intersect",
		reference: ps,
		expects: /* @__PURE__ */ nr(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ fs(e.value, r[n]);
						if (i.issue) {
							F(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ms(e, t) {
	return I({
		kind: "schema",
		type: "intersect",
		reference: ms,
		expects: /* @__PURE__ */ nr(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ fs(e.value, r[n]);
						if (i.issue) {
							F(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hs(e) {
	return I({
		kind: "schema",
		type: "lazy",
		reference: hs,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gs(e) {
	return I({
		kind: "schema",
		type: "lazy",
		reference: gs,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _s(e, t) {
	return I({
		kind: "schema",
		type: "literal",
		reference: _s,
		expects: /* @__PURE__ */ P(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ $n(e.value, this.literal) ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vs(e, t) {
	return I({
		kind: "schema",
		type: "loose_object",
		reference: vs,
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
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Io(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (F(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ er(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ys(e, t) {
	return I({
		kind: "schema",
		type: "loose_object",
		reference: ys,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Io(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (F(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ er(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bs(e, t) {
	return I({
		kind: "schema",
		type: "loose_tuple",
		reference: bs,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xs(e, t) {
	return I({
		kind: "schema",
		type: "loose_tuple",
		reference: xs,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ss(e, t, n) {
	return I({
		kind: "schema",
		type: "map",
		reference: Ss,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Cs(e, t, n) {
	return I({
		kind: "schema",
		type: "map",
		reference: Cs,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ws(e) {
	return I({
		kind: "schema",
		type: "nan",
		reference: ws,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ts(e) {
	return I({
		kind: "schema",
		type: "never",
		reference: Ts,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Es(e, t) {
	return I({
		kind: "schema",
		type: "non_nullable",
		reference: Es,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ds(e, t) {
	return I({
		kind: "schema",
		type: "non_nullable",
		reference: Ds,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Os(e, t) {
	return I({
		kind: "schema",
		type: "non_nullish",
		reference: Os,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ks(e, t) {
	return I({
		kind: "schema",
		type: "non_nullish",
		reference: ks,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function As(e, t) {
	return I({
		kind: "schema",
		type: "non_optional",
		reference: As,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function js(e, t) {
	return I({
		kind: "schema",
		type: "non_optional",
		reference: js,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ms(e) {
	return I({
		kind: "schema",
		type: "null",
		reference: Ms,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ns(e, t) {
	return I({
		kind: "schema",
		type: "nullable",
		reference: Ns,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ps(e, t) {
	return I({
		kind: "schema",
		type: "nullable",
		reference: Ps,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fs(e, t) {
	return I({
		kind: "schema",
		type: "nullish",
		reference: Fs,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Is(e, t) {
	return I({
		kind: "schema",
		type: "nullish",
		reference: Is,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ls(e) {
	return I({
		kind: "schema",
		type: "number",
		reference: Ls,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rs(e, t) {
	return I({
		kind: "schema",
		type: "object",
		reference: Rs,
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
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Io(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (F(this, "key", e, t, {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zs(e, t) {
	return I({
		kind: "schema",
		type: "object",
		reference: zs,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Io(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (F(this, "key", e, t, {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bs(e, t, n) {
	return I({
		kind: "schema",
		type: "object_with_rest",
		reference: Bs,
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
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Io(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (F(this, "key", e, t, {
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
					for (let r in n) if (/* @__PURE__ */ er(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vs(e, t, n) {
	return I({
		kind: "schema",
		type: "object_with_rest",
		reference: Vs,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ er(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Io(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (F(this, "key", e, t, {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hs(e, t) {
	return I({
		kind: "schema",
		type: "optional",
		reference: Hs,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Us(e, t) {
	return I({
		kind: "schema",
		type: "optional",
		reference: Us,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ws(e, t) {
	return I({
		kind: "schema",
		type: "picklist",
		reference: Ws,
		expects: /* @__PURE__ */ nr(e.map(P), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gs(e) {
	return I({
		kind: "schema",
		type: "promise",
		reference: Gs,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ks(e, t, n) {
	return I({
		kind: "schema",
		type: "record",
		reference: Ks,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ er(n, r)) {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qs(e, t, n) {
	return I({
		kind: "schema",
		type: "record",
		reference: qs,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ er(n, e)).map(([e, n]) => Promise.all([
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Js(e, t) {
	return I({
		kind: "schema",
		type: "set",
		reference: Js,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ys(e, t) {
	return I({
		kind: "schema",
		type: "set",
		reference: Ys,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xs(e, t) {
	return I({
		kind: "schema",
		type: "strict_object",
		reference: Xs,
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
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Io(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (F(this, "key", e, t, {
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
						F(this, "key", e, t, {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zs(e, t) {
	return I({
		kind: "schema",
		type: "strict_object",
		reference: Zs,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Io(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (F(this, "key", e, t, {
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
						F(this, "key", e, t, {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qs(e, t) {
	return I({
		kind: "schema",
		type: "strict_tuple",
		reference: Qs,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && F(this, "type", e, t, {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $s(e, t) {
	return I({
		kind: "schema",
		type: "strict_tuple",
		reference: $s,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && F(this, "type", e, t, {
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ec(e) {
	return I({
		kind: "schema",
		type: "string",
		reference: ec,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tc(e) {
	return I({
		kind: "schema",
		type: "symbol",
		reference: tc,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function nc(e, t) {
	return I({
		kind: "schema",
		type: "tuple",
		reference: nc,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rc(e, t) {
	return I({
		kind: "schema",
		type: "tuple",
		reference: rc,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ic(e, t, n) {
	return I({
		kind: "schema",
		type: "tuple_with_rest",
		reference: ic,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ac(e, t, n) {
	return I({
		kind: "schema",
		type: "tuple_with_rest",
		reference: ac,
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
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function oc(e) {
	return I({
		kind: "schema",
		type: "undefined",
		reference: oc,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function sc(e, t) {
	return I({
		kind: "schema",
		type: "undefinedable",
		reference: sc,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function cc(e, t) {
	return I({
		kind: "schema",
		type: "undefinedable",
		reference: cc,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lc(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function uc(e, t) {
	return I({
		kind: "schema",
		type: "union",
		reference: uc,
		expects: /* @__PURE__ */ nr(e.map((e) => e.expects), "|"),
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
				F(this, "type", e, t, { issues: /* @__PURE__ */ lc(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else F(this, "type", e, t, { issues: /* @__PURE__ */ lc(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dc(e, t) {
	return I({
		kind: "schema",
		type: "union",
		reference: dc,
		expects: /* @__PURE__ */ nr(e.map((e) => e.expects), "|"),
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
				F(this, "type", e, t, { issues: /* @__PURE__ */ lc(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else F(this, "type", e, t, { issues: /* @__PURE__ */ lc(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fc() {
	return I({
		kind: "schema",
		type: "unknown",
		reference: fc,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pc(e, t, n) {
	return I({
		kind: "schema",
		type: "variant",
		reference: pc,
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
								}, Ao).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				F(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ nr(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mc(e, t, n) {
	return I({
		kind: "schema",
		type: "variant",
		reference: mc,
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
								}, Ao)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				F(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ nr(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else F(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hc(e) {
	return I({
		kind: "schema",
		type: "void",
		reference: hc,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : F(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gc(e, t) {
	return /* @__PURE__ */ Ws(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function _c(e, t) {
	return I({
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
function vc(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return I({
		...e,
		entries: n
	});
}
function yc(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ Dn(n));
	if (r.issues) throw new cr(r.issues);
	return r.value;
}
async function bc(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ Dn(n));
	if (r.issues) throw new cr(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function xc(e, t) {
	let n = (n) => yc(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Sc(e, t) {
	let n = (n) => bc(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Cc(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Hs(e.entries[r]) : e.entries[r];
	return I({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function wc(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Us(e.entries[r]) : e.entries[r];
	return I({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Tc(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return I({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ec(...e) {
	return I({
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
function Dc(...e) {
	return I({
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
function Oc(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ As(e.entries[t], i) : e.entries[t];
	return I({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function kc(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ js(e.entries[t], i) : e.entries[t];
	return I({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ac(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ Dn(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function jc(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ Dn(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mc(e, t) {
	let n = (n) => /* @__PURE__ */ Ac(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Nc(e, t) {
	let n = (n) => /* @__PURE__ */ jc(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Pc(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ ar(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Fc(e) {
	return e.wrapped;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/ms.js
var Ic = (/* @__PURE__ */ Sn((/* @__PURE__ */ yn(((e, t) => {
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
})))(), 1)).default, Lc = 6048e5, Rc = 864e5, zc = Symbol.for("constructDateFrom");
// node_modules/date-fns/constructFrom.js
function Bc(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && zc in e ? e[zc](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
// node_modules/date-fns/toDate.js
function Vc(e, t) {
	return Bc(t || e, e);
}
// node_modules/date-fns/_lib/defaultOptions.js
var Hc = {};
function Uc() {
	return Hc;
}
// node_modules/date-fns/startOfWeek.js
function Wc(e, t) {
	let n = Uc(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Vc(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
// node_modules/date-fns/startOfISOWeek.js
function Gc(e, t) {
	return Wc(e, {
		...t,
		weekStartsOn: 1
	});
}
// node_modules/date-fns/getISOWeekYear.js
function Kc(e, t) {
	let n = Vc(e, t?.in), r = n.getFullYear(), i = Bc(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Gc(i), o = Bc(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Gc(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
// node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function qc(e) {
	let t = Vc(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
// node_modules/date-fns/_lib/normalizeDates.js
function Jc(e, ...t) {
	let n = Bc.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
// node_modules/date-fns/startOfDay.js
function Yc(e, t) {
	let n = Vc(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/differenceInCalendarDays.js
function Xc(e, t, n) {
	let [r, i] = Jc(n?.in, e, t), a = Yc(r), o = Yc(i), s = +a - qc(a), c = +o - qc(o);
	return Math.round((s - c) / Rc);
}
// node_modules/date-fns/startOfISOWeekYear.js
function Zc(e, t) {
	let n = Kc(e, t), r = Bc(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Gc(r);
}
// node_modules/date-fns/isDate.js
function Qc(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
// node_modules/date-fns/isValid.js
function $c(e) {
	return !(!Qc(e) && typeof e != "number" || isNaN(+Vc(e)));
}
// node_modules/date-fns/startOfYear.js
function el(e, t) {
	let n = Vc(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var tl = {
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
}, nl = (e, t, n) => {
	let r, i = tl[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
// node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function rl(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var il = {
	date: rl({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: rl({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: rl({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, al = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, ol = (e, t, n, r) => al[e];
// node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function sl(e) {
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
var cl = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: sl({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: sl({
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
	month: sl({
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
	day: sl({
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
	dayPeriod: sl({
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
function ll(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? dl(s, (e) => e.test(o)) : ul(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function ul(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function dl(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
// node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function fl(e) {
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
var pl = {
	code: "en-US",
	formatDistance: nl,
	formatLong: il,
	formatRelative: ol,
	localize: cl,
	match: {
		ordinalNumber: fl({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: ll({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: ll({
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
		month: ll({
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
		day: ll({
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
		dayPeriod: ll({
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
function ml(e, t) {
	let n = Vc(e, t?.in);
	return Xc(n, el(n)) + 1;
}
// node_modules/date-fns/getISOWeek.js
function hl(e, t) {
	let n = Vc(e, t?.in), r = +Gc(n) - Zc(n);
	return Math.round(r / Lc) + 1;
}
// node_modules/date-fns/getWeekYear.js
function gl(e, t) {
	let n = Vc(e, t?.in), r = n.getFullYear(), i = Uc(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = Bc(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = Wc(o, t), c = Bc(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = Wc(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
// node_modules/date-fns/startOfWeekYear.js
function _l(e, t) {
	let n = Uc(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = gl(e, t), a = Bc(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), Wc(a, t);
}
// node_modules/date-fns/getWeek.js
function vl(e, t) {
	let n = Vc(e, t?.in), r = +Wc(n, t) - _l(n, t);
	return Math.round(r / Lc) + 1;
}
// node_modules/date-fns/_lib/addLeadingZeros.js
function z(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
// node_modules/date-fns/_lib/format/lightFormatters.js
var yl = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return z(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : z(n + 1, 2);
	},
	d(e, t) {
		return z(e.getDate(), t.length);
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
		return z(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return z(e.getHours(), t.length);
	},
	m(e, t) {
		return z(e.getMinutes(), t.length);
	},
	s(e, t) {
		return z(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return z(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, bl = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, xl = {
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
		return yl.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = gl(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? z(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : z(a, t.length);
	},
	R: function(e, t) {
		return z(Kc(e), t.length);
	},
	u: function(e, t) {
		return z(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return z(r, 2);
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
			case "qq": return z(r, 2);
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
			case "MM": return yl.M(e, t);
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
			case "LL": return z(r + 1, 2);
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
		let i = vl(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : z(i, t.length);
	},
	I: function(e, t, n) {
		let r = hl(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : z(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : yl.d(e, t);
	},
	D: function(e, t, n) {
		let r = ml(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : z(r, t.length);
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
			case "ee": return z(a, 2);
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
			case "cc": return z(a, t.length);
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
			case "ii": return z(i, t.length);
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
		switch (i = r === 12 ? bl.noon : r === 0 ? bl.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? bl.evening : r >= 12 ? bl.afternoon : r >= 4 ? bl.morning : bl.night, t) {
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
		return yl.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : yl.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : z(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : z(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : yl.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : yl.s(e, t);
	},
	S: function(e, t) {
		return yl.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return Cl(r);
			case "XXXX":
			case "XX": return wl(r);
			default: return wl(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return Cl(r);
			case "xxxx":
			case "xx": return wl(r);
			default: return wl(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + Sl(r, ":");
			default: return "GMT" + wl(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + Sl(r, ":");
			default: return "GMT" + wl(r, ":");
		}
	},
	t: function(e, t, n) {
		return z(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return z(+e, t.length);
	}
};
function Sl(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + z(a, 2);
}
function Cl(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + z(Math.abs(e) / 60, 2) : wl(e, t);
}
function wl(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = z(Math.trunc(r / 60), 2), a = z(r % 60, 2);
	return n + i + t + a;
}
// node_modules/date-fns/_lib/format/longFormatters.js
var Tl = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, El = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, Dl = {
	p: El,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return Tl(e, t);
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
		return a.replace("{{date}}", Tl(r, t)).replace("{{time}}", El(i, t));
	}
}, Ol = /^D+$/, kl = /^Y+$/, Al = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function jl(e) {
	return Ol.test(e);
}
function Ml(e) {
	return kl.test(e);
}
function Nl(e, t, n) {
	let r = Pl(e, t, n);
	if (console.warn(r), Al.includes(e)) throw RangeError(r);
}
function Pl(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
// node_modules/date-fns/format.js
var Fl = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, Il = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, Ll = /^'([^]*?)'?$/, Rl = /''/g, zl = /[a-zA-Z]/;
function Bl(e, t, n) {
	let r = Uc(), i = n?.locale ?? r.locale ?? pl, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Vc(e, n?.in);
	if (!$c(s)) throw RangeError("Invalid time value");
	let c = t.match(Il).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, Dl[t])(e, i.formatLong) : e;
	}).join("").match(Fl).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: Vl(e)
		};
		if (xl[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(zl)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && Ml(a) || !n?.useAdditionalDayOfYearTokens && jl(a)) && Nl(a, t, String(e)), (0, xl[a[0]])(s, a, i.localize, l);
	}).join("");
}
function Vl(e) {
	let t = e.match(Ll);
	return t ? t[1].replace(Rl, "'") : e;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/ValidatorService-fAM_Wgc2.js
function Hl(e = /* @__PURE__ */ Zo()) {
	return /* @__PURE__ */ Ec(/* @__PURE__ */ Zo(), /* @__PURE__ */ L((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Qo(e));
}
Hl.number = () => Hl(/* @__PURE__ */ Ls());
function Ul() {
	return /* @__PURE__ */ Ec(/* @__PURE__ */ ec(), /* @__PURE__ */ L((e) => e));
}
Ul.milliseconds = () => /* @__PURE__ */ Ec(Ul(), /* @__PURE__ */ L(Ic)), Ul.futureDate = () => /* @__PURE__ */ Ec(Ul(), /* @__PURE__ */ L(Ic), /* @__PURE__ */ L((e) => new Date(Date.now() + e)));
var Wl = () => /* @__PURE__ */ Ec(/* @__PURE__ */ uc([/* @__PURE__ */ ec(), /* @__PURE__ */ Ls()]), /* @__PURE__ */ L(Number), /* @__PURE__ */ ji()), Gl = () => /* @__PURE__ */ Ec(/* @__PURE__ */ uc([/* @__PURE__ */ ec(), /* @__PURE__ */ ns()]), /* @__PURE__ */ L((e) => e === !0 || e === "true")), Kl = () => /* @__PURE__ */ Ec(/* @__PURE__ */ uc([/* @__PURE__ */ ec(), /* @__PURE__ */ as()]), /* @__PURE__ */ L((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ L((e) => e && Bl(e, "yyyy-MM-dd"))), ql = () => /* @__PURE__ */ Ec(/* @__PURE__ */ uc([/* @__PURE__ */ ec(), /* @__PURE__ */ as()]), /* @__PURE__ */ L((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), Bl(e, "yyyy-MM-dd HH:mm"))))), Jl = (e = /* @__PURE__ */ Zo()) => /* @__PURE__ */ Ec(/* @__PURE__ */ uc([/* @__PURE__ */ ec(), /* @__PURE__ */ Qo(/* @__PURE__ */ ec())]), /* @__PURE__ */ L((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Qo(e)), Yl = () => /* @__PURE__ */ Ec(/* @__PURE__ */ uc([
	/* @__PURE__ */ ec(),
	/* @__PURE__ */ Ls(),
	/* @__PURE__ */ Qo(/* @__PURE__ */ ec()),
	/* @__PURE__ */ Qo(/* @__PURE__ */ Ls())
]), /* @__PURE__ */ L((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ L((e) => e.map(Number))), Xl = () => /* @__PURE__ */ Ec(/* @__PURE__ */ uc([/* @__PURE__ */ ec(), /* @__PURE__ */ Ks(/* @__PURE__ */ ec(), /* @__PURE__ */ Zo())]), /* @__PURE__ */ L((e) => typeof e == "string" ? fn(e) : e), /* @__PURE__ */ L((e) => {
	let t = {};
	for (let n in e) vt(t, n, xt(e, n));
	return t;
}));
function Zl() {
	return Xl();
}
Zl.number = Wl, Zl.boolean = Gl, Zl.date = Kl, Zl.datetime = ql, Zl.array = Jl, Zl.arrayNumber = Yl, Zl.object = Xl;
var Ql = () => /* @__PURE__ */ Ec(/* @__PURE__ */ ec(), /* @__PURE__ */ L((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), vt(r, e, n);
	}
	return r;
})), $l = (e = {}) => /* @__PURE__ */ Rs({
	page: /* @__PURE__ */ Hs(Zl.number(), 1),
	limit: /* @__PURE__ */ Hs(Zl.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ Fs(e.orderFields ? Zl.array(/* @__PURE__ */ Ws(e.orderFields)) : Zl.array(/* @__PURE__ */ ec()), []),
	orderDirection: /* @__PURE__ */ Fs(Zl.array(/* @__PURE__ */ uc([/* @__PURE__ */ _s("asc"), /* @__PURE__ */ _s("desc")])), [])
});
function eu(e = {}) {
	return $l(e);
}
eu.base = $l;
var tu = /* @__PURE__ */ bn({
	array: () => Hl,
	arrayNumber: () => Yl,
	base: () => $l,
	boolean: () => Gl,
	date: () => Kl,
	datetime: () => ql,
	keyValue: () => Ql,
	ms: () => Ul,
	number: () => Wl,
	object: () => Xl,
	pagination: () => eu,
	url: () => Zl
}), nu = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...Cn,
		extras: tu
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ Ac(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ zo(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new yt(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ jc(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ zo(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ Ac(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/compose.js
function ru(...e) {
	return e.reduce((e, t) => t(e), class {});
}
// node_modules/js-yaml/dist/js-yaml.mjs
var B = Symbol("NOT_RESOLVED");
function V(e, t) {
	return {
		tagName: e,
		nodeKind: "scalar",
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		checkPattern: t.checkPattern ?? ((n) => t.resolve(n, !1, e) !== B),
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function iu(e, t) {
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
function au(e, t) {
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
var ou = V("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), su = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], cu = V("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => su.indexOf(e) === -1 ? B : null,
	identify: (e) => e === null,
	represent: () => "null"
}), lu = V("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : B,
	identify: (e) => e === null,
	represent: () => "null"
}), uu = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], du = V("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => uu.indexOf(e) === -1 ? B : null,
	identify: (e) => e === null,
	represent: () => "null"
}), fu = [
	"true",
	"True",
	"TRUE"
], pu = [
	"false",
	"False",
	"FALSE"
], mu = V("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => fu.indexOf(e) !== -1 || pu.indexOf(e) === -1 && B,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), hu = ["true"], gu = ["false"], _u = V("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => hu.indexOf(e) !== -1 || gu.indexOf(e) === -1 && B,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), vu = [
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
], yu = [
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
], bu = V("tag:yaml.org,2002:bool", {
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
	resolve: (e) => vu.indexOf(e) !== -1 || yu.indexOf(e) === -1 && B,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), xu = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), Su = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function Cu(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function wu(e) {
	return xu.test(e);
}
function Tu(e, t) {
	if (t) {
		if (!Su.test(e)) return B;
	} else if (!wu(e)) return B;
	let n = Cu(e);
	return Number.isFinite(n) ? n : B;
}
var Eu = V("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Tu,
	checkPattern: wu,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Du = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), Ou = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function ku(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Au(e) {
	return Du.test(e);
}
function ju(e, t) {
	if (t) {
		if (!Ou.test(e)) return B;
	} else if (!Au(e)) return B;
	let n = ku(e);
	return Number.isFinite(n) ? n : B;
}
var Mu = V("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: ju,
	checkPattern: Au,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Nu = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function Pu(e) {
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
function Fu(e) {
	return Nu.test(e);
}
function Iu(e) {
	if (!Fu(e)) return B;
	let t = Pu(e);
	return Number.isFinite(t) ? t : B;
}
var Lu = V("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Iu,
	checkPattern: Fu,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Ru = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), zu = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Bu(e) {
	return Ru.test(e);
}
function Vu(e) {
	if (!Bu(e)) return B;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || zu.test(e) ? r : B;
}
function Hu(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Uu = V("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Vu,
	checkPattern: Bu,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Hu
}), Wu = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), Gu = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Ku(e) {
	return Wu.test(e);
}
function qu(e, t) {
	if (t) {
		if (!Gu.test(e)) return B;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : B;
	}
	if (!Ku(e)) return B;
	let n = Number(e);
	return Number.isFinite(n) ? n : B;
}
function Ju(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Yu = V("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: qu,
	checkPattern: Ku,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Ju
}), Xu = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Zu = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Qu(e) {
	return Xu.test(e);
}
function $u(e) {
	if (!Qu(e)) return B;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || Zu.test(e) ? r : B;
}
function ed(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var td = V("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: $u,
	checkPattern: Qu,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: ed
}), nd = V("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : B,
	identify: () => !1
}), rd = /^[A-Za-z0-9+/]*={0,2}$/;
function id(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !rd.test(t)) return B;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function ad(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var od = V("tag:yaml.org,2002:binary", {
	resolve: id,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: ad
}), sd = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), cd = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function ld(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function ud(e) {
	return sd.test(e) || cd.test(e);
}
function dd(e) {
	let t = sd.exec(e);
	if (t === null && (t = cd.exec(e)), t === null) return B;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = ld(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? B : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return B;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = ld(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return B;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return B;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var fd = V("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: dd,
	checkPattern: ud,
	identify: (e) => {
		if (!(e instanceof Date)) return !1;
		let t = e.getUTCFullYear();
		return t >= 0 && t <= 9999;
	},
	represent: (e) => e.toISOString()
}), pd = iu("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function md(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var hd = iu("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (md(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), gd = iu("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), _d = au("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: md,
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
}), vd = au("tag:yaml.org,2002:set", {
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
function yd() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function bd() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function xd(e) {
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
var Sd = class e {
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
		let t = xd(e), n = [], r = yd(), i = bd();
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
			if (t !== B) return {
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
}, Cd = new Sd([
	ou,
	pd,
	_d
]);
new Sd([
	...Cd.tags,
	lu,
	_u,
	Mu,
	Yu
]);
var wd = new Sd([
	...Cd.tags,
	cu,
	mu,
	Eu,
	Uu
]);
new Sd([
	...Cd.tags,
	du,
	bu,
	Lu,
	td,
	fd,
	nd,
	od,
	hd,
	gd,
	vd
]).withTags({
	...Lu,
	checkPattern: (e) => Lu.checkPattern(e) || Eu.checkPattern(e)
}, {
	...td,
	checkPattern: (e) => td.checkPattern(e) || Uu.checkPattern(e)
}), au("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || md(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
var Td = 20, Ed = 256;
function Dd(e) {
	if (Array.isArray(e)) {
		let t = "";
		for (let n = 0; n < e.length; n++) {
			if (n === Td || t.length === Ed) return t + "...";
			let r = e[n];
			if (Array.isArray(r)) return null;
			n > 0 && (t += ",");
			let i = Ed - t.length;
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
au("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: md,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = Dd(t);
		return r === null ? Array.isArray(t) ? "nested arrays are not supported inside keys" : "binary keys are not supported" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = Dd(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var Od = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, H = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, kd = {
	BLOCK: 1,
	FLOW: 2
}, Ad = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function jd(e) {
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
var Md = Array(256), Nd = Array(256);
for (let e = 0; e < 256; e++) Md[e] = +!!jd(e), Nd[e] = jd(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var Pd = {
	filename: "",
	schema: wd,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, Fd = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, Id = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${Fd})*$`), RegExp(`^(?:${Id})+$`), RegExp(`^(?:!(?:${Fd})*|${Id}(?:${Fd})*)$`), { ...Pd };
function Ld(e, t) {
	return !!(e & 1 << t);
}
var Rd = {
	applyQuoteFlowKeysOption: Bd,
	doubleQuoteForInvisibles: Vd,
	doubleQuoteWhitespaceOnly: Hd,
	applyForceQuotesOption: Ud,
	tryLongOrMultilineAsBlock: Wd,
	forbidRootBlockScalarWithIndentIndicator: Gd,
	quoteInvalidPlain: Kd,
	fallbackToDoubleQuoted: qd
};
function zd(e) {
	return e.presenterOptions.quoteStyle === "single" && Ld(e.allowedStylesMask, H.SINGLE_QUOTED) ? H.SINGLE_QUOTED : H.DOUBLE_QUOTED;
}
function Bd(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === H.PLAIN && (e.style = H.DOUBLE_QUOTED);
}
function Vd(e) {
	e.style === H.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = H.DOUBLE_QUOTED);
}
function Hd(e) {
	e.style === H.PLAIN && /^\s+$/.test(e.node.value) && (e.style = H.DOUBLE_QUOTED);
}
function Ud(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== H.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? H.DOUBLE_QUOTED : zd(e)));
}
function Wd(e) {
	if (e.style !== H.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!Ld(e.allowedStylesMask, H.LITERAL_BLOCK)) {
		n && (e.style = H.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = H.LITERAL_BLOCK);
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
	o ? e.style = H.FOLDED_BLOCK : n && (e.style = H.LITERAL_BLOCK);
}
function Gd(e) {
	e.parent === null && (e.style === H.LITERAL_BLOCK || e.style === H.FOLDED_BLOCK) && /^\n* /.test(e.node.value) && (e.style = H.DOUBLE_QUOTED);
}
function Kd(e) {
	e.style === H.PLAIN && !Ld(e.allowedStylesMask, H.PLAIN) && (e.style = zd(e));
}
function qd(e) {
	Ld(e.allowedStylesMask, e.style) || (e.style = H.DOUBLE_QUOTED);
}
var Jd = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", Yd = "[\\n\\r]", Xd = "\\uFEFF", Zd = "[ \\t]", Qd = `(?:(?!(?:${Yd}|${Xd}))${Jd})`, $d = `(?:(?!${Zd})${Qd})`, ef = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", tf = "[-?:,\\[\\]{}#&*!|>'\"%@`]", nf = "[,\\[\\]{}]", rf = $d, af = `(?:(?!${nf})${$d})`, of = `(?:(?:(?!${tf})${$d})|[?:-](?=${rf}))`, sf = `(?:(?:(?!${tf})${$d})|[?:-](?=${af}))`, cf = `(?:(?:(?![:#])${rf})|:(?=${rf}))#*`, lf = `(?:(?:(?![:#])${af})|:(?=${af}))#*`, uf = `(?:${Zd}*${cf})*`, df = `(?:${Zd}*${lf})*`, ff = `${of}#*${uf}`, pf = `${sf}#*${df}`, mf = ff, hf = pf, gf = `\\n+${cf}${uf}`, _f = `\\n+${lf}${df}`, vf = `${ff}(?:${gf})*`, yf = `${pf}(?:${_f})*`;
RegExp(`^(?:${vf})$`, "u"), RegExp(`^(?:${yf})$`, "u"), RegExp(`^(?:${mf})$`, "u"), RegExp(`^(?:${hf})$`, "u"), RegExp(`^(?:${ef})*$`, "u"), RegExp(`^(?:${ef}|\\n)*$`, "u"), RegExp(`^(?:${Qd}|\\n)*$`, "u"), Object.keys(Rd).map((e) => Reflect.get(Rd, e)), Od.DOCUMENT, Od.SEQUENCE, Od.MAPPING, Od.SCALAR, Od.ALIAS, Od.POP, H.PLAIN, H.SINGLE_QUOTED, H.DOUBLE_QUOTED, H.LITERAL_BLOCK, H.FOLDED_BLOCK, kd.BLOCK, kd.FLOW, Ad.CLIP, Ad.STRIP, Ad.KEEP;
// node_modules/@sidekick-coder/zenith-kit/dist/shared/facades/validator.js
var bf = new nu();
bf.v;
// node_modules/@sidekick-coder/zenith-kit/dist/shared/schemas/marketplacePlugin.js
var xf = bf.v, Sf = xf.object({
	branch: xf.string(),
	main: xf.optional(xf.boolean())
});
xf.pipe(xf.union([xf.string(), Sf]), xf.transform((e) => typeof e == "string" ? { branch: e } : e));
// node_modules/@sidekick-coder/zenith-kit/dist/shared/mixins/BaseEntityMixin.js
function Cf(e) {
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
ru(Cf);
// node_modules/@sidekick-coder/zenith-kit/dist/client/index.es.js
var wf = Object.create, Tf = Object.defineProperty, Ef = Object.getOwnPropertyDescriptor, Df = Object.getOwnPropertyNames, Of = Object.getPrototypeOf, kf = Object.prototype.hasOwnProperty, U = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Af = (e, t) => {
	let n = {};
	for (var r in e) Tf(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || Tf(n, Symbol.toStringTag, { value: "Module" }), n;
}, jf = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = Df(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !kf.call(e, s) && s !== n && Tf(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Ef(t, s)) || r.enumerable
	});
	return e;
}, Mf = (e, t, n) => (n = e == null ? {} : wf(Of(e)), jf(t || !e || !e.__esModule || !kf.call(e, "default") ? Tf(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Nf = class extends Vt {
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
}, Pf = /* @__PURE__ */ U(((e, t) => {
	t.exports = TypeError;
})), Ff = /* @__PURE__ */ U(((e, t) => {
	t.exports = {};
})), If = /* @__PURE__ */ U(((e, t) => {
	var n = typeof Map == "function" && Map.prototype, r = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, i = n && r && typeof r.get == "function" ? r.get : null, a = n && Map.prototype.forEach, o = typeof Set == "function" && Set.prototype, s = Object.getOwnPropertyDescriptor && o ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, c = o && s && typeof s.get == "function" ? s.get : null, l = o && Set.prototype.forEach, u = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap.prototype.has : null, d = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet.prototype.has : null, f = typeof WeakRef == "function" && WeakRef.prototype ? WeakRef.prototype.deref : null, p = Boolean.prototype.valueOf, m = Object.prototype.toString, h = Function.prototype.toString, g = String.prototype.match, _ = String.prototype.slice, v = String.prototype.replace, y = String.prototype.toUpperCase, b = String.prototype.toLowerCase, x = RegExp.prototype.test, S = Array.prototype.concat, C = Array.prototype.join, w = Array.prototype.slice, T = Math.floor, E = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, D = Object.getOwnPropertySymbols, O = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null, k = typeof Symbol == "function" && typeof Symbol.iterator == "object", A = typeof Symbol == "function" && Symbol.toStringTag ? Symbol.toStringTag : null, ee = Object.prototype.propertyIsEnumerable, te = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
		return e.__proto__;
	} : null);
	function ne(e, t) {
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
	var re = Ff(), ie = re.custom, ae = ge(ie) ? ie : null, oe = {
		__proto__: null,
		double: "\"",
		single: "'"
	}, se = {
		__proto__: null,
		double: /(["\\])/g,
		single: /(['\\])/g
	};
	t.exports = function e(t, n, r, o) {
		var s = n || {};
		if (ye(s, "quoteStyle") && !ye(oe, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (ye(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !ye(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (ye(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (ye(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return ke(t, s);
		if (typeof t == "number") {
			if (t === 0) return 1e400 / t > 0 ? "0" : "-0";
			var f = String(t);
			return d ? ne(t, f) : f;
		}
		if (typeof t == "bigint") {
			var m = String(t) + "n";
			return d ? ne(t, m) : m;
		}
		var h = s.depth === void 0 ? 5 : s.depth;
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return le(t) ? "[Array]" : "[Object]";
		var g = Fe(s, r);
		if (o === void 0) o = [];
		else if (Se(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return ye(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !de(t)) {
			var x = xe(t), T = Le(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (ge(t)) {
			var D = k ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : O.call(t);
			return typeof t == "object" && !k ? je(D) : D;
		}
		if (Oe(t)) {
			for (var ie = "<" + b.call(String(t.nodeName)), se = t.attributes || [], M = 0; M < se.length; M++) ie += " " + se[M].name + "=" + j(ce(se[M].value), "double", s);
			return ie += ">", t.childNodes && t.childNodes.length && (ie += "..."), ie += "</" + b.call(String(t.nodeName)) + ">", ie;
		}
		if (le(t)) {
			if (t.length === 0) return "[]";
			var ve = Le(t, y);
			return g && !Pe(ve) ? "[" + Ie(ve, g) + "]" : "[ " + C.call(ve, ", ") + " ]";
		}
		if (fe(t)) {
			var Ae = Le(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !ee.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), Ae), ", ") + " }" : Ae.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(Ae, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (ae && typeof t[ae] == "function" && re) return re(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (Ce(t)) {
			var Re = [];
			return a && a.call(t, function(e, n) {
				Re.push(y(n, t, !0) + " => " + y(e, t));
			}), Ne("Map", i.call(t), Re, g);
		}
		if (Ee(t)) {
			var ze = [];
			return l && l.call(t, function(e) {
				ze.push(y(e, t));
			}), Ne("Set", c.call(t), ze, g);
		}
		if (we(t)) return Me("WeakMap");
		if (De(t)) return Me("WeakSet");
		if (Te(t)) return Me("WeakRef");
		if (me(t)) return je(y(Number(t)));
		if (_e(t)) return je(y(E.call(t)));
		if (he(t)) return je(p.call(t));
		if (pe(t)) return je(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!ue(t) && !de(t)) {
			var Be = Le(t, y), Ve = te ? te(t) === Object.prototype : t instanceof Object || t.constructor === Object, He = t instanceof Object ? "" : "null prototype", Ue = !Ve && A && Object(t) === t && A in t ? _.call(be(t), 8, -1) : He ? "Object" : "", We = (Ve || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (Ue || He ? "[" + C.call(S.call([], Ue || [], He || []), ": ") + "] " : "");
			return Be.length === 0 ? We + "{}" : g ? We + "{" + Ie(Be, g) + "}" : We + "{ " + C.call(Be, ", ") + " }";
		}
		return String(t);
	};
	function j(e, t, n) {
		var r = oe[n.quoteStyle || t];
		return r + e + r;
	}
	function ce(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function M(e) {
		return !A || !(typeof e == "object" && (A in e || e[A] !== void 0));
	}
	function le(e) {
		return be(e) === "[object Array]" && M(e);
	}
	function ue(e) {
		return be(e) === "[object Date]" && M(e);
	}
	function de(e) {
		return be(e) === "[object RegExp]" && M(e);
	}
	function fe(e) {
		return be(e) === "[object Error]" && M(e);
	}
	function pe(e) {
		return be(e) === "[object String]" && M(e);
	}
	function me(e) {
		return be(e) === "[object Number]" && M(e);
	}
	function he(e) {
		return be(e) === "[object Boolean]" && M(e);
	}
	function ge(e) {
		if (k) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !O) return !1;
		try {
			return O.call(e), !0;
		} catch {}
		return !1;
	}
	function _e(e) {
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	var ve = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function ye(e, t) {
		return ve.call(e, t);
	}
	function be(e) {
		return m.call(e);
	}
	function xe(e) {
		if (e.name) return e.name;
		var t = g.call(h.call(e), /^function\s*([\w$]+)/);
		return t ? t[1] : null;
	}
	function Se(e, t) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
	function Ce(e) {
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
	function we(e) {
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
	function Te(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function Ee(e) {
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
	function De(e) {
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
	function Oe(e) {
		return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" && e instanceof HTMLElement || typeof e.nodeName == "string" && typeof e.getAttribute == "function";
	}
	function ke(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return ke(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = se[t.quoteStyle || "single"];
		return i.lastIndex = 0, j(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, Ae), "single", t);
	}
	function Ae(e) {
		var t = e.charCodeAt(0), n = {
			8: "b",
			9: "t",
			10: "n",
			12: "f",
			13: "r"
		}[t];
		return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + y.call(t.toString(16));
	}
	function je(e) {
		return "Object(" + e + ")";
	}
	function Me(e) {
		return e + " { ? }";
	}
	function Ne(e, t, n, r) {
		var i = r ? Ie(n, r) : C.call(n, ", ");
		return e + " (" + t + ") {" + i + "}";
	}
	function Pe(e) {
		for (var t = 0; t < e.length; t++) if (Se(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function Fe(e, t) {
		var n;
		if (e.indent === "	") n = "	";
		else if (typeof e.indent == "number" && e.indent > 0) n = C.call(Array(e.indent + 1), " ");
		else return null;
		return {
			base: n,
			prev: C.call(Array(t + 1), n)
		};
	}
	function Ie(e, t) {
		if (e.length === 0) return "";
		var n = "\n" + t.prev + t.base;
		return n + C.call(e, "," + n) + "\n" + t.prev;
	}
	function Le(e, t) {
		var n = le(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = ye(e, i) ? t(e[i], e) : "";
		}
		var a = typeof D == "function" ? D(e) : [], o;
		if (k) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) ye(e, c) && (n && String(Number(c)) === c && c < e.length || k && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof D == "function") for (var l = 0; l < a.length; l++) ee.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), Lf = /* @__PURE__ */ U(((e, t) => {
	var n = If(), r = Pf(), i = function(e, t, n) {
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
})), Rf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Object;
})), zf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Error;
})), Bf = /* @__PURE__ */ U(((e, t) => {
	t.exports = EvalError;
})), Vf = /* @__PURE__ */ U(((e, t) => {
	t.exports = RangeError;
})), Hf = /* @__PURE__ */ U(((e, t) => {
	t.exports = ReferenceError;
})), Uf = /* @__PURE__ */ U(((e, t) => {
	t.exports = SyntaxError;
})), Wf = /* @__PURE__ */ U(((e, t) => {
	t.exports = URIError;
})), Gf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.abs;
})), Kf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.floor;
})), qf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.max;
})), Jf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.min;
})), Yf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.pow;
})), Xf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.round;
})), Zf = /* @__PURE__ */ U(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), Qf = /* @__PURE__ */ U(((e, t) => {
	var n = Zf();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), $f = /* @__PURE__ */ U(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), ep = /* @__PURE__ */ U(((e, t) => {
	var n = $f();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), tp = /* @__PURE__ */ U(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), np = /* @__PURE__ */ U(((e, t) => {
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
})), rp = /* @__PURE__ */ U(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = np();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), ip = /* @__PURE__ */ U(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), ap = /* @__PURE__ */ U(((e, t) => {
	t.exports = Rf().getPrototypeOf || null;
})), op = /* @__PURE__ */ U(((e, t) => {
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
})), sp = /* @__PURE__ */ U(((e, t) => {
	var n = op();
	t.exports = Function.prototype.bind || n;
})), cp = /* @__PURE__ */ U(((e, t) => {
	t.exports = Function.prototype.call;
})), lp = /* @__PURE__ */ U(((e, t) => {
	t.exports = Function.prototype.apply;
})), up = /* @__PURE__ */ U(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), dp = /* @__PURE__ */ U(((e, t) => {
	var n = sp(), r = lp(), i = cp();
	t.exports = up() || n.call(i, r);
})), fp = /* @__PURE__ */ U(((e, t) => {
	var n = sp(), r = Pf(), i = cp(), a = dp();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), pp = /* @__PURE__ */ U(((e, t) => {
	var n = fp(), r = ep(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), mp = /* @__PURE__ */ U(((e, t) => {
	var n = ip(), r = ap(), i = pp();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), hp = /* @__PURE__ */ U(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = sp().call(n, r);
})), gp = /* @__PURE__ */ U(((e, t) => {
	var n, r = Rf(), i = zf(), a = Bf(), o = Vf(), s = Hf(), c = Uf(), l = Pf(), u = Wf(), d = Gf(), f = Kf(), p = qf(), m = Jf(), h = Yf(), g = Xf(), _ = Qf(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = ep(), x = tp(), S = function() {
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
	}() : S, w = rp()(), T = mp(), E = ap(), D = ip(), O = lp(), k = cp(), A = {}, ee = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), te = {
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
		"%TypedArray%": ee,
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
		te["%Error.prototype%"] = T(T(e));
	}
	var ne = function e(t) {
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
		return te[t] = n, n;
	}, re = {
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
	}, ie = sp(), ae = hp(), oe = ie.call(k, Array.prototype.concat), se = ie.call(O, Array.prototype.splice), j = ie.call(k, String.prototype.replace), ce = ie.call(k, String.prototype.slice), M = ie.call(k, RegExp.prototype.exec), le = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, ue = /\\(\\)?/g, de = function(e) {
		var t = ce(e, 0, 1), n = ce(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return j(e, le, function(e, t, n, i) {
			r[r.length] = n ? j(i, ue, "$1") : t || e;
		}), r;
	}, fe = function(e, t) {
		var n = e, r;
		if (ae(re, n) && (r = re[n], n = "%" + r[0] + "%"), ae(te, n)) {
			var i = te[n];
			if (i === A && (i = ne(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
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
		if (M(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = de(e), r = n.length > 0 ? n[0] : "", i = fe("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], se(n, oe([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = ce(p, 0, 1), h = ce(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", ae(te, a)) o = te[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = ae(o, p), o = o[p];
				f && !s && (te[a] = o);
			}
		}
		return o;
	};
})), _p = /* @__PURE__ */ U(((e, t) => {
	var n = gp(), r = fp(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), vp = /* @__PURE__ */ U(((e, t) => {
	var n = gp(), r = _p(), i = If(), a = Pf(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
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
})), yp = /* @__PURE__ */ U(((e, t) => {
	var n = gp(), r = _p(), i = If(), a = vp(), o = Pf(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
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
})), bp = /* @__PURE__ */ U(((e, t) => {
	var n = Pf(), r = If(), i = Lf(), a = vp(), o = yp() || a || i;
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
})), xp = /* @__PURE__ */ U(((e, t) => {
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
})), Sp = /* @__PURE__ */ U(((e, t) => {
	var n = xp(), r = bp(), i = tp(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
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
	}, ee = 1024;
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
			for (var s = "", c = 0; c < o.length; c += ee) {
				var l = o.length >= ee ? o.slice(c, c + ee) : o;
				if (c + ee < o.length) {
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
})), Cp = /* @__PURE__ */ U(((e, t) => {
	var n = bp(), r = Sp(), i = xp(), a = Object.prototype.hasOwnProperty, o = {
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
		for (var k = T, A = 0, ee = !1; (k = k.get(m)) !== void 0 && !ee;) {
			var te = k.get(t);
			if (A += 1, te !== void 0) {
				if (te === A) throw RangeError("Cyclic object value");
				ee = !0;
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
		var ne = [];
		if (O === void 0) return ne;
		var re;
		if (a === "comma" && s(O)) C && g && (O = r.maybeMap(O, function(e) {
			return e == null ? e : g(e, f.encoder, w, "value", x);
		})), re = [{ value: O.length > 0 ? r.toCoercible(O).join(",") || null : void 0 }];
		else if (s(_)) re = _;
		else {
			var ie = Object.keys(O);
			re = v ? ie.sort(v) : ie;
		}
		var ae = String(i), oe = o && s(O) && O.length === 1 ? ae + "[]" : ae;
		if (c && s(O) && O.length === 0 && Object.keys(O).length === 0) return S(g && !C ? g(oe, f.encoder, w, "key", x) : oe) + "[]";
		for (var se = 0; se < re.length; ++se) {
			var j = re[se], ce = typeof j == "object" && j && j.value !== void 0 ? j.value : O[j];
			if (!(d && ce === null)) {
				var M = y && h ? String(j).replace(/\./g, "%2E") : String(j), le = s(O) ? typeof a == "function" ? a(oe, M) : oe : oe + (y ? "." + M : "[" + M + "]");
				T.set(t, A);
				var ue = n();
				ue.set(m, T), l(ne, e(ce, le, a, o, c, u, d, h, a === "comma" && C && s(O) ? null : g, _, v, y, b, x, S, C, w, ue, E, D + 1));
			}
		}
		return ne;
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
})), wp = /* @__PURE__ */ U(((e, t) => {
	var n = bp(), r = Sp(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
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
})), Tp = /* @__PURE__ */ Mf((/* @__PURE__ */ U(((e, t) => {
	var n = Cp(), r = wp();
	t.exports = {
		formats: xp(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function Ep(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
Ep.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Dp = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, Op = class {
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
		if (!this.entries.has(t)) throw new Dp(`Entry with key "${String(t)}" not found in container.`);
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
}, kp = globalThis.clientContainer || new Op();
globalThis.clientContainer = kp;
var Ap = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, jp = kp.proxy(Ap), Mp = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && jp.error(t.message), t;
		}
		return jp.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = Tp.default.stringify(t, { arrayFormat: "brackets" });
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
		return Ep(() => this.fetch(e, t));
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
}, Np = String.prototype.replace, Pp = /%20/g, Fp = {
	RFC1738: "RFC1738",
	RFC3986: "RFC3986"
}, Ip = {
	RFC1738: function(e) {
		return Np.call(e, Pp, "+");
	},
	RFC3986: function(e) {
		return String(e);
	}
};
Fp.RFC1738, Fp.RFC3986;
var Lp = Fp.RFC3986, Rp = Object.prototype.hasOwnProperty, zp = Array.isArray, Bp = /* @__PURE__ */ new WeakMap(), Vp = function(e, t) {
	return Bp.set(e, t), e;
};
function Hp(e) {
	return Bp.has(e);
}
var Up = function(e) {
	return Bp.get(e);
}, Wp = function(e, t) {
	Bp.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Gp = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (zp(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, Kp = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, qp = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (zp(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (Hp(t)) {
				var i = Up(t) + 1;
				t[i] = n, Wp(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Rp.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (Hp(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return Vp(o, Up(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return zp(t) && !zp(n) && (l = Kp(t, r)), zp(t) && zp(n) ? (n.forEach(function(n, i) {
		if (Rp.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Rp.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, Hp(n) && !Hp(t) && Vp(t, Up(n)), Hp(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > Up(t) && Wp(t, e);
		}
		return t;
	}, l);
}, Jp = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, Yp = function(e) {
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
	return Gp(t), e;
}, Xp = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, Zp = function(e, t, n, r) {
	if (Hp(e)) {
		var i = Up(e) + 1;
		return e[i] = t, Wp(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? Vp(Kp(a, { plainObjects: r }), a.length - 1) : a;
}, Qp = function(e, t) {
	if (zp(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
};
Array.isArray, Array.prototype.push, Date.prototype.toISOString, Ip[Lp];
var $p = Object.prototype.hasOwnProperty, em = Array.isArray, W = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: Jp,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, tm = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, nm = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, W.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), W.decoder, "key"), c = Qp(tm(e.slice(i + 1), t), function(e) {
			return t.decoder(e, W.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = em(c) ? [c] : c), t.comma && em(c) && c.length > t.arrayLimit && (c = Zp([], c, t.arrayLimit, t.plainObjects));
		let l = $p.call(n, s);
		l && t.duplicates === "combine" ? n[s] = Zp(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, rm = function(e, t, n, r) {
	let i = r ? t : tm(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = Hp(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : Zp([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, Vp(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, im = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && $p.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && $p.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), rm(l, t, n, r);
}, am = function(e) {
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
		delimiter: typeof e.delimiter == "string" || Xp(e.delimiter) ? e.delimiter : W.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : W.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : W.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : W.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : W.strictNullHandling
	};
};
function om(e, t) {
	let n = am(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? nm(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = im(o, r[o], n, typeof e == "string");
		i = qp(i, s, n);
	}
	return n.allowSparse === !0 ? i : Yp(i);
}
var sm = /^[a-z0-9]+(-[a-z0-9]+)*$/, cm = (e, t, n, r = "") => {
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
		return t && !lm(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !lm(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !lm(e, n) ? null : e;
	}
	return null;
}, lm = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function um(e, t) {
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
var dm = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), fm = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), pm = Object.freeze({
	...dm,
	...fm
}), mm = Object.freeze({
	...pm,
	body: "",
	hidden: !1
});
function hm(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function gm(e, t) {
	let n = hm(e, t);
	for (let r in mm) r in fm ? r in e && !(r in n) && (n[r] = fm[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function _m(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = gm(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), gm(e, a);
}
function vm(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = um(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, _m(e, i, a)), n.push(i));
	}
	return n;
}
var ym = {
	provider: "",
	aliases: {},
	not_found: {},
	...dm
};
function bm(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function xm(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !bm(e, ym)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !bm(t, mm)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !bm(t, mm)) return null;
	}
	return t;
}
var Sm = Object.create(null);
function Cm(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function wm(e, t) {
	let n = Sm[e] || (Sm[e] = Object.create(null));
	return n[t] || (n[t] = Cm(e, t));
}
function Tm(e, t) {
	return xm(t) ? vm(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function Em(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var Dm = !1;
function Om(e) {
	return typeof e == "boolean" && (Dm = e), Dm;
}
function km(e) {
	let t = typeof e == "string" ? cm(e, !0, Dm) : e;
	if (t) {
		let e = wm(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function Am(e, t) {
	let n = cm(e, !0, Dm);
	if (!n) return !1;
	let r = wm(n.provider, n.prefix);
	return t ? Em(r, n.name, t) : (r.missing.add(n.name), !0);
}
function jm(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), Dm && !t && !e.prefix) {
		let t = !1;
		return xm(e) && (e.prefix = "", vm(e, (e, n) => {
			Am(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return lm({
		prefix: n,
		name: "a"
	}) ? !!Tm(wm(t, n), e) : !1;
}
var Mm = Object.freeze({
	width: null,
	height: null
}), Nm = Object.freeze({
	...Mm,
	...fm
}), Pm = /(-?[0-9.]*[0-9]+[0-9.]*)/g, Fm = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function Im(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(Pm);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = Fm.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function Lm(e, t = "defs") {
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
function Rm(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function zm(e, t, n) {
	let r = Lm(e);
	return Rm(r.defs, t + r.content + n);
}
var Bm = (e) => e === "unset" || e === "undefined" || e === "none";
function Vm(e, t) {
	let n = {
		...pm,
		...e
	}, r = {
		...Nm,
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
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = zm(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = Im(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? Im(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		Bm(t) || (f[e] = t.toString());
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
var Hm = /\sid="(\S+)"/g, Um = /* @__PURE__ */ new Map();
function Wm(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = Um.get(e) || 0;
	return Um.set(e, t + 1), t ? `${e}${t}` : e;
}
function Gm(e) {
	let t = [], n;
	for (; n = Hm.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = Wm(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var Km = Object.create(null);
function qm(e, t) {
	Km[e] = t;
}
function Jm(e) {
	return Km[e] || Km[""];
}
function Ym(e) {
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
var Xm = Object.create(null);
Xm[""] = Ym({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function Zm(e, t) {
	let n = Ym(t);
	return n !== null && (Xm[e] = n, !0);
}
function Qm(e) {
	return Xm[e];
}
var $m = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function eh(e, t) {
	let n = Qm(e);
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
function th(e) {
	return e === 404;
}
var nh = (e, t, n) => {
	let r = [], i = eh(e, t), a = "icons", o = {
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
function rh(e) {
	if (typeof e == "string") {
		let t = Qm(e);
		if (t) return t.path;
	}
	return "/";
}
var ih = {
	prepare: nh,
	send: (e, t, n) => {
		if (!$m) {
			n("abort", 424);
			return;
		}
		let r = rh(t.provider);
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
		$m(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n(th(t) ? "abort" : "next", t);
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
function ah(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function oh(e) {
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
			}), a.pending.length !== o && (n || ah([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var sh = 0;
function ch(e, t, n) {
	let r = sh++, i = ah.bind(null, n, r);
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
function lh(e) {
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
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = wm(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function uh(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? cm(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var dh = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function fh(e, t, n, r) {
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
function ph(e) {
	let t = {
		...dh,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = fh(t, e, i, (e, t) => {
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
function mh() {}
var hh = Object.create(null);
function gh(e) {
	if (!hh[e]) {
		let t = Qm(e);
		if (!t) return;
		hh[e] = {
			config: t,
			redundancy: ph(t)
		};
	}
	return hh[e];
}
function _h(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = Jm(e);
		if (!t) return n(void 0, 424), mh;
		i = t.send;
		let a = gh(e);
		a && (r = a.redundancy);
	} else {
		let t = Ym(e);
		if (t) {
			r = ph(t);
			let n = Jm(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), mh) : r.query(t, i, n)().abort;
}
function vh() {}
function yh(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, oh(e);
	}));
}
function bh(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(sm) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function xh(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!Tm(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), yh(e);
}
function Sh(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function Ch(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			Sh(e.loadIcons(r, n, t), (t) => {
				xh(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				Sh(i(r, n, t), (t) => {
					xh(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = bh(r);
		if (o.length && xh(e, o, null), !a.length) return;
		let s = n.match(sm) ? Jm(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			_h(t, n, (t) => {
				xh(e, n.icons, t);
			});
		}) : xh(e, a, null);
	}));
}
var wh = (e, t) => {
	let n = lh(uh(e, !0, Om()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, vh);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(wm(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = wm(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && Ch(e, t);
	}), t ? ch(t, n, i) : vh;
};
function Th(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in Mm ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var Eh = /[\s,]+/;
function Dh(e, t) {
	t.split(Eh).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function Oh(e, t = 0) {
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
function kh(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function Ah(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function jh(e) {
	return "data:image/svg+xml," + Ah(e);
}
function Mh(e) {
	return "url(\"" + jh(e) + "\")";
}
var Nh = {
	...Nm,
	inline: !1
}, Ph = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, Fh = { display: "inline-block" }, Ih = { backgroundColor: "currentColor" }, Lh = { backgroundColor: "transparent" }, Rh = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, zh = {
	webkitMask: Ih,
	mask: Ih,
	background: Lh
};
for (let e in zh) {
	let t = zh[e];
	for (let n in Rh) t[e + n] = Rh[n];
}
var Bh = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	Bh[e + "-flip"] = t, Bh[e.slice(0, 1) + "-flip"] = t, Bh[e + "Flip"] = t;
});
function Vh(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var Hh = (e, t) => {
	let n = Th(Nh, t), r = { ...Ph }, a = t.mode || "svg", o = {}, s = t.style, c = typeof s == "object" && !(s instanceof Array) ? s : {};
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
				o.color = i;
				break;
			case "rotate":
				typeof i == "string" ? n[e] = Oh(i) : typeof i == "number" && (n[e] = i);
				break;
			case "ariaHidden":
			case "aria-hidden":
				i !== !0 && i !== "true" && delete r["aria-hidden"];
				break;
			default: {
				let t = Bh[e];
				t ? (i === !0 || i === "true" || i === 1) && (n[t] = !0) : Nh[e] === void 0 && (r[e] = i);
			}
		}
	}
	typeof t.flip == "string" && Dh(n, t.flip);
	let l = Vm(e, n), u = l.attributes;
	if (n.inline && (o.verticalAlign = "-0.125em"), a === "svg") return r.style = {
		...o,
		...c
	}, Object.assign(r, u), r.innerHTML = Gm(l.body), i("svg", r);
	let { body: d, width: f, height: p } = e, m = a === "mask" || a !== "bg" && d.indexOf("currentColor") !== -1, h = kh(d, {
		...u,
		width: f + "",
		height: p + ""
	});
	return r.style = {
		...o,
		"--svg": Mh(h),
		width: Vh(u.width),
		height: Vh(u.height),
		...Fh,
		...m ? Ih : Lh,
		...c
	}, i("span", r);
};
if (Om(!0), qm("", ih), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !jm(e)) && console.error(n);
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
				Zm(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var Uh = {
	...pm,
	body: ""
};
n((e, { emit: t }) => {
	let n = f(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = f(!!e.ssr), a = f(""), c = p(null);
	function l() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return a.value = "", { data: i };
		let s;
		if (typeof i != "string" || (s = cm(i, !1, !0)) === null) return null;
		let c = km(s);
		if (!c) {
			let e = n.value;
			return e && e.name === i || (c === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: wh([s], d)
			}), null;
		}
		r(), a.value !== i && (a.value = i, o(() => {
			t("load", i);
		}));
		let l = e.customise;
		if (l) {
			c = Object.assign({}, c);
			let e = l(c.body, s.name, s.prefix, s.provider);
			typeof e == "string" && (c.body = e);
		}
		let u = ["iconify"];
		return s.prefix !== "" && u.push("iconify--" + s.prefix), s.provider !== "" && u.push("iconify--" + s.provider), {
			data: c,
			classes: u
		};
	}
	function d() {
		let e = l();
		e ? e.data !== c.value?.data && (c.value = e) : c.value = null;
	}
	return i.value ? d() : s(() => {
		i.value = !0, d();
	}), h(() => e.icon, d), u(r), () => {
		let t = c.value;
		if (!t) return Hh(Uh, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), Hh({
			...pm,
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
var Wh = class e {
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
}, Gh = kp.proxy(Wh), Kh = kp.proxy(Nf), qh = class {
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
		if (!t) throw new Dp(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, Kh.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, Kh.emit("layout:set-options", e);
	}
}, Jh = class {
	id;
	aliases;
	order;
	async register() {}
	async load() {}
	async boot() {}
	async shutdown() {}
}, Yh = typeof global == "object" && global && global.Object === Object && global, Xh = typeof self == "object" && self && self.Object === Object && self, Zh = Yh || Xh || Function("return this")(), Qh = Zh.Symbol, $h = Object.prototype, eg = $h.hasOwnProperty, tg = $h.toString, ng = Qh ? Qh.toStringTag : void 0;
function rg(e) {
	var t = eg.call(e, ng), n = e[ng];
	try {
		e[ng] = void 0;
		var r = !0;
	} catch {}
	var i = tg.call(e);
	return r && (t ? e[ng] = n : delete e[ng]), i;
}
var ig = Object.prototype.toString;
function ag(e) {
	return ig.call(e);
}
var og = "[object Null]", sg = "[object Undefined]", cg = Qh ? Qh.toStringTag : void 0;
function lg(e) {
	return e == null ? e === void 0 ? sg : og : cg && cg in Object(e) ? rg(e) : ag(e);
}
function ug(e) {
	return typeof e == "object" && !!e;
}
var dg = "[object Symbol]";
function fg(e) {
	return typeof e == "symbol" || ug(e) && lg(e) == dg;
}
function pg(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var mg = Array.isArray, hg = 1 / 0, gg = Qh ? Qh.prototype : void 0, _g = gg ? gg.toString : void 0;
function vg(e) {
	if (typeof e == "string") return e;
	if (mg(e)) return pg(e, vg) + "";
	if (fg(e)) return _g ? _g.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -hg ? "-0" : t;
}
function yg(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
function bg(e) {
	return e;
}
var xg = "[object AsyncFunction]", Sg = "[object Function]", Cg = "[object GeneratorFunction]", wg = "[object Proxy]";
function Tg(e) {
	if (!yg(e)) return !1;
	var t = lg(e);
	return t == Sg || t == Cg || t == xg || t == wg;
}
var Eg = Zh["__core-js_shared__"], Dg = function() {
	var e = /[^.]+$/.exec(Eg && Eg.keys && Eg.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Og(e) {
	return !!Dg && Dg in e;
}
var kg = Function.prototype.toString;
function Ag(e) {
	if (e != null) {
		try {
			return kg.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var jg = /[\\^$.*+?()[\]{}|]/g, Mg = /^\[object .+?Constructor\]$/, Ng = Function.prototype, Pg = Object.prototype, Fg = Ng.toString, Ig = Pg.hasOwnProperty, Lg = RegExp("^" + Fg.call(Ig).replace(jg, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Rg(e) {
	return !yg(e) || Og(e) ? !1 : (Tg(e) ? Lg : Mg).test(Ag(e));
}
function zg(e, t) {
	return e?.[t];
}
function Bg(e, t) {
	var n = zg(e, t);
	return Rg(n) ? n : void 0;
}
var Vg = Bg(Zh, "WeakMap");
function Hg(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var Ug = 800, Wg = 16, Gg = Date.now;
function Kg(e) {
	var t = 0, n = 0;
	return function() {
		var r = Gg(), i = Wg - (r - n);
		if (n = r, i > 0) {
			if (++t >= Ug) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
function qg(e) {
	return function() {
		return e;
	};
}
var Jg = function() {
	try {
		var e = Bg(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}(), Yg = Kg(Jg ? function(e, t) {
	return Jg(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: qg(t),
		writable: !0
	});
} : bg);
function Xg(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
var Zg = 0x1fffffffffffff, Qg = /^(?:0|[1-9]\d*)$/;
function $g(e, t) {
	var n = typeof e;
	return t ??= Zg, !!t && (n == "number" || n != "symbol" && Qg.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
function e_(e, t, n) {
	t == "__proto__" && Jg ? Jg(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function t_(e, t) {
	return e === t || e !== e && t !== t;
}
var n_ = Object.prototype.hasOwnProperty;
function r_(e, t, n) {
	var r = e[t];
	(!(n_.call(e, t) && t_(r, n)) || n === void 0 && !(t in e)) && e_(e, t, n);
}
function i_(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? e_(n, s, c) : r_(n, s, c);
	}
	return n;
}
var a_ = Math.max;
function o_(e, t, n) {
	return t = a_(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = a_(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), Hg(e, this, s);
	};
}
function s_(e, t) {
	return Yg(o_(e, t, bg), e + "");
}
var c_ = 0x1fffffffffffff;
function l_(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= c_;
}
function u_(e) {
	return e != null && l_(e.length) && !Tg(e);
}
function d_(e, t, n) {
	if (!yg(n)) return !1;
	var r = typeof t;
	return (r == "number" ? u_(n) && $g(t, n.length) : r == "string" && t in n) ? t_(n[t], e) : !1;
}
function f_(e) {
	return s_(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && d_(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
var p_ = Object.prototype;
function m_(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || p_);
}
function h_(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
var g_ = "[object Arguments]";
function __(e) {
	return ug(e) && lg(e) == g_;
}
var v_ = Object.prototype, y_ = v_.hasOwnProperty, b_ = v_.propertyIsEnumerable, x_ = __(function() {
	return arguments;
}()) ? __ : function(e) {
	return ug(e) && y_.call(e, "callee") && !b_.call(e, "callee");
};
function S_() {
	return !1;
}
var C_ = typeof exports == "object" && exports && !exports.nodeType && exports, w_ = C_ && typeof module == "object" && module && !module.nodeType && module, T_ = w_ && w_.exports === C_ ? Zh.Buffer : void 0, E_ = (T_ ? T_.isBuffer : void 0) || S_, D_ = "[object Arguments]", O_ = "[object Array]", k_ = "[object Boolean]", A_ = "[object Date]", j_ = "[object Error]", M_ = "[object Function]", N_ = "[object Map]", P_ = "[object Number]", F_ = "[object Object]", I_ = "[object RegExp]", L_ = "[object Set]", R_ = "[object String]", z_ = "[object WeakMap]", B_ = "[object ArrayBuffer]", V_ = "[object DataView]", H_ = "[object Float32Array]", U_ = "[object Float64Array]", W_ = "[object Int8Array]", G_ = "[object Int16Array]", K_ = "[object Int32Array]", q_ = "[object Uint8Array]", J_ = "[object Uint8ClampedArray]", Y_ = "[object Uint16Array]", X_ = "[object Uint32Array]", G = {};
G[H_] = G[U_] = G[W_] = G[G_] = G[K_] = G[q_] = G[J_] = G[Y_] = G[X_] = !0, G[D_] = G[O_] = G[B_] = G[k_] = G[V_] = G[A_] = G[j_] = G[M_] = G[N_] = G[P_] = G[F_] = G[I_] = G[L_] = G[R_] = G[z_] = !1;
function Z_(e) {
	return ug(e) && l_(e.length) && !!G[lg(e)];
}
function Q_(e) {
	return function(t) {
		return e(t);
	};
}
var $_ = typeof exports == "object" && exports && !exports.nodeType && exports, e1 = $_ && typeof module == "object" && module && !module.nodeType && module, t1 = e1 && e1.exports === $_ && Yh.process, n1 = function() {
	try {
		return e1 && e1.require && e1.require("util").types || t1 && t1.binding && t1.binding("util");
	} catch {}
}(), r1 = n1 && n1.isTypedArray, i1 = r1 ? Q_(r1) : Z_, a1 = Object.prototype.hasOwnProperty;
function o1(e, t) {
	var n = mg(e), r = !n && x_(e), i = !n && !r && E_(e), a = !n && !r && !i && i1(e), o = n || r || i || a, s = o ? h_(e.length, String) : [], c = s.length;
	for (var l in e) (t || a1.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || $g(l, c))) && s.push(l);
	return s;
}
function s1(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var c1 = s1(Object.keys, Object), l1 = Object.prototype.hasOwnProperty;
function u1(e) {
	if (!m_(e)) return c1(e);
	var t = [];
	for (var n in Object(e)) l1.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function d1(e) {
	return u_(e) ? o1(e) : u1(e);
}
var f1 = f_(function(e, t, n, r) {
	i_(t, d1(t), e, r);
}), p1 = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, m1 = /^\w*$/;
function h1(e, t) {
	if (mg(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || fg(e) ? !0 : m1.test(e) || !p1.test(e) || t != null && e in Object(t);
}
var g1 = Bg(Object, "create"), _1 = "__lodash_hash_undefined__", v1 = Object.prototype.hasOwnProperty, y1 = Object.prototype.hasOwnProperty, b1 = "__lodash_hash_undefined__";
function x1(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
x1.prototype.clear = function() {
	this.__data__ = g1 ? g1(null) : {}, this.size = 0;
}, x1.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, x1.prototype.get = function(e) {
	var t = this.__data__;
	if (g1) {
		var n = t[e];
		return n === _1 ? void 0 : n;
	}
	return v1.call(t, e) ? t[e] : void 0;
}, x1.prototype.has = function(e) {
	var t = this.__data__;
	return g1 ? t[e] !== void 0 : y1.call(t, e);
}, x1.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = g1 && t === void 0 ? b1 : t, this;
};
function S1(e, t) {
	for (var n = e.length; n--;) if (t_(e[n][0], t)) return n;
	return -1;
}
var C1 = Array.prototype.splice;
function w1(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
w1.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, w1.prototype.delete = function(e) {
	var t = this.__data__, n = S1(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : C1.call(t, n, 1), --this.size, !0);
}, w1.prototype.get = function(e) {
	var t = this.__data__, n = S1(t, e);
	return n < 0 ? void 0 : t[n][1];
}, w1.prototype.has = function(e) {
	return S1(this.__data__, e) > -1;
}, w1.prototype.set = function(e, t) {
	var n = this.__data__, r = S1(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var T1 = Bg(Zh, "Map");
function E1(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function D1(e, t) {
	var n = e.__data__;
	return E1(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function O1(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
O1.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new x1(),
		map: new (T1 || w1)(),
		string: new x1()
	};
}, O1.prototype.delete = function(e) {
	var t = D1(this, e).delete(e);
	return this.size -= +!!t, t;
}, O1.prototype.get = function(e) {
	return D1(this, e).get(e);
}, O1.prototype.has = function(e) {
	return D1(this, e).has(e);
}, O1.prototype.set = function(e, t) {
	var n = D1(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var k1 = "Expected a function";
function A1(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(k1);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (A1.Cache || O1)(), n;
}
A1.Cache = O1;
var j1 = 500;
function M1(e) {
	var t = A1(e, function(e) {
		return n.size === j1 && n.clear(), e;
	}), n = t.cache;
	return t;
}
var N1 = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, P1 = /\\(\\)?/g, F1 = M1(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(N1, function(e, n, r, i) {
		t.push(r ? i.replace(P1, "$1") : n || e);
	}), t;
});
function I1(e) {
	return e == null ? "" : vg(e);
}
function L1(e, t) {
	return mg(e) ? e : h1(e, t) ? [e] : F1(I1(e));
}
var R1 = 1 / 0;
function z1(e) {
	if (typeof e == "string" || fg(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -R1 ? "-0" : t;
}
function B1(e, t) {
	t = L1(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[z1(t[n++])];
	return n && n == r ? e : void 0;
}
function V1(e, t, n) {
	var r = e == null ? void 0 : B1(e, t);
	return r === void 0 ? n : r;
}
function H1(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
var U1 = s1(Object.getPrototypeOf, Object), W1 = "[object Object]", G1 = Function.prototype, K1 = Object.prototype, q1 = G1.toString, J1 = K1.hasOwnProperty, Y1 = q1.call(Object);
function X1(e) {
	if (!ug(e) || lg(e) != W1) return !1;
	var t = U1(e);
	if (t === null) return !0;
	var n = J1.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && q1.call(n) == Y1;
}
var Z1 = "[object DOMException]", Q1 = "[object Error]";
function $1(e) {
	if (!ug(e)) return !1;
	var t = lg(e);
	return t == Q1 || t == Z1 || typeof e.message == "string" && typeof e.name == "string" && !X1(e);
}
var e0 = s_(function(e, t) {
	try {
		return Hg(e, void 0, t);
	} catch (e) {
		return $1(e) ? e : Error(e);
	}
});
function t0(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function n0(e) {
	return function(t) {
		return e?.[t];
	};
}
var r0 = "\\ud800-\\udfff", i0 = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", a0 = "\\u2700-\\u27bf", o0 = "a-z\\xdf-\\xf6\\xf8-\\xff", s0 = "\\xac\\xb1\\xd7\\xf7", c0 = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", l0 = "\\u2000-\\u206f", u0 = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", d0 = "A-Z\\xc0-\\xd6\\xd8-\\xde", f0 = "\\ufe0e\\ufe0f", p0 = s0 + c0 + l0 + u0, m0 = "['’]", h0 = "[" + p0 + "]", g0 = "[" + i0 + "]", _0 = "\\d+", v0 = "[" + a0 + "]", y0 = "[" + o0 + "]", b0 = "[^" + r0 + p0 + _0 + a0 + o0 + d0 + "]", x0 = "(?:" + g0 + "|\\ud83c[\\udffb-\\udfff])", S0 = "[^" + r0 + "]", C0 = "(?:\\ud83c[\\udde6-\\uddff]){2}", w0 = "[\\ud800-\\udbff][\\udc00-\\udfff]", T0 = "[" + d0 + "]", E0 = "\\u200d", D0 = "(?:" + y0 + "|" + b0 + ")", O0 = "(?:" + T0 + "|" + b0 + ")", k0 = "(?:" + m0 + "(?:d|ll|m|re|s|t|ve))?", A0 = "(?:" + m0 + "(?:D|LL|M|RE|S|T|VE))?", j0 = x0 + "?", M0 = "[" + f0 + "]?", N0 = "(?:" + E0 + "(?:" + [
	S0,
	C0,
	w0
].join("|") + ")" + M0 + j0 + ")*", P0 = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", F0 = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", I0 = M0 + j0 + N0, L0 = "(?:" + [
	v0,
	C0,
	w0
].join("|") + ")" + I0;
RegExp([
	T0 + "?" + y0 + "+" + k0 + "(?=" + [
		h0,
		T0,
		"$"
	].join("|") + ")",
	O0 + "+" + A0 + "(?=" + [
		h0,
		T0 + D0,
		"$"
	].join("|") + ")",
	T0 + "?" + D0 + "+" + k0,
	T0 + "+" + A0,
	F0,
	P0,
	_0,
	L0
].join("|"), "g");
var R0 = 200;
function z0(e) {
	var t = this.__data__ = new w1(e);
	this.size = t.size;
}
z0.prototype.clear = function() {
	this.__data__ = new w1(), this.size = 0;
}, z0.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, z0.prototype.get = function(e) {
	return this.__data__.get(e);
}, z0.prototype.has = function(e) {
	return this.__data__.has(e);
}, z0.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof w1) {
		var r = n.__data__;
		if (!T1 || r.length < R0 - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new O1(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
function B0(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
function V0() {
	return [];
}
var H0 = Object.prototype.propertyIsEnumerable, U0 = Object.getOwnPropertySymbols, W0 = U0 ? function(e) {
	return e == null ? [] : (e = Object(e), B0(U0(e), function(t) {
		return H0.call(e, t);
	}));
} : V0;
function G0(e, t, n) {
	var r = t(e);
	return mg(e) ? r : H1(r, n(e));
}
function K0(e) {
	return G0(e, d1, W0);
}
var q0 = Bg(Zh, "DataView"), J0 = Bg(Zh, "Promise"), Y0 = Bg(Zh, "Set"), X0 = "[object Map]", Z0 = "[object Object]", Q0 = "[object Promise]", $0 = "[object Set]", ev = "[object WeakMap]", tv = "[object DataView]", nv = Ag(q0), rv = Ag(T1), iv = Ag(J0), av = Ag(Y0), ov = Ag(Vg), sv = lg;
(q0 && sv(new q0(/* @__PURE__ */ new ArrayBuffer(1))) != tv || T1 && sv(new T1()) != X0 || J0 && sv(J0.resolve()) != Q0 || Y0 && sv(new Y0()) != $0 || Vg && sv(new Vg()) != ev) && (sv = function(e) {
	var t = lg(e), n = t == Z0 ? e.constructor : void 0, r = n ? Ag(n) : "";
	if (r) switch (r) {
		case nv: return tv;
		case rv: return X0;
		case iv: return Q0;
		case av: return $0;
		case ov: return ev;
	}
	return t;
});
var cv = sv, lv = Zh.Uint8Array, uv = "__lodash_hash_undefined__";
function dv(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new O1(); ++t < n;) this.add(e[t]);
}
dv.prototype.add = dv.prototype.push = function(e) {
	return this.__data__.set(e, uv), this;
}, dv.prototype.has = function(e) {
	return this.__data__.has(e);
};
function fv(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
function pv(e, t) {
	return e.has(t);
}
var mv = 1, hv = 2;
function gv(e, t, n, r, i, a) {
	var o = n & mv, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & hv ? new dv() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!fv(t, function(e, t) {
				if (!pv(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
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
function _v(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
function vv(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
var yv = 1, bv = 2, xv = "[object Boolean]", Sv = "[object Date]", Cv = "[object Error]", wv = "[object Map]", Tv = "[object Number]", Ev = "[object RegExp]", Dv = "[object Set]", Ov = "[object String]", kv = "[object Symbol]", Av = "[object ArrayBuffer]", jv = "[object DataView]", Mv = Qh ? Qh.prototype : void 0, Nv = Mv ? Mv.valueOf : void 0;
function Pv(e, t, n, r, i, a, o) {
	switch (n) {
		case jv:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case Av: return !(e.byteLength != t.byteLength || !a(new lv(e), new lv(t)));
		case xv:
		case Sv:
		case Tv: return t_(+e, +t);
		case Cv: return e.name == t.name && e.message == t.message;
		case Ev:
		case Ov: return e == t + "";
		case wv: var s = _v;
		case Dv:
			var c = r & yv;
			if (s ||= vv, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= bv, o.set(e, t);
			var u = gv(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case kv: if (Nv) return Nv.call(e) == Nv.call(t);
	}
	return !1;
}
var Fv = 1, Iv = Object.prototype.hasOwnProperty;
function Lv(e, t, n, r, i, a) {
	var o = n & Fv, s = K0(e), c = s.length;
	if (c != K0(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : Iv.call(t, u))) return !1;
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
var Rv = 1, zv = "[object Arguments]", Bv = "[object Array]", Vv = "[object Object]", Hv = Object.prototype.hasOwnProperty;
function Uv(e, t, n, r, i, a) {
	var o = mg(e), s = mg(t), c = o ? Bv : cv(e), l = s ? Bv : cv(t);
	c = c == zv ? Vv : c, l = l == zv ? Vv : l;
	var u = c == Vv, d = l == Vv, f = c == l;
	if (f && E_(e)) {
		if (!E_(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new z0(), o || i1(e) ? gv(e, t, n, r, i, a) : Pv(e, t, c, n, r, i, a);
	if (!(n & Rv)) {
		var p = u && Hv.call(e, "__wrapped__"), m = d && Hv.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new z0(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new z0(), Lv(e, t, n, r, i, a)) : !1;
}
function Wv(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !ug(e) && !ug(t) ? e !== e && t !== t : Uv(e, t, n, r, Wv, i);
}
var Gv = 1, Kv = 2;
function qv(e, t, n, r) {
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
			var d = new z0();
			if (r) var f = r(l, u, c, e, t, d);
			if (!(f === void 0 ? Wv(u, l, Gv | Kv, r, d) : f)) return !1;
		}
	}
	return !0;
}
function Jv(e) {
	return e === e && !yg(e);
}
function Yv(e) {
	for (var t = d1(e), n = t.length; n--;) {
		var r = t[n], i = e[r];
		t[n] = [
			r,
			i,
			Jv(i)
		];
	}
	return t;
}
function Xv(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
function Zv(e) {
	var t = Yv(e);
	return t.length == 1 && t[0][2] ? Xv(t[0][0], t[0][1]) : function(n) {
		return n === e || qv(n, e, t);
	};
}
function Qv(e, t) {
	return e != null && t in Object(e);
}
function $v(e, t, n) {
	t = L1(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = z1(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && l_(i) && $g(o, i) && (mg(e) || x_(e)));
}
function ey(e, t) {
	return e != null && $v(e, t, Qv);
}
var ty = 1, ny = 2;
function ry(e, t) {
	return h1(e) && Jv(t) ? Xv(z1(e), t) : function(n) {
		var r = V1(n, e);
		return r === void 0 && r === t ? ey(n, e) : Wv(t, r, ty | ny);
	};
}
function iy(e) {
	return function(t) {
		return t?.[e];
	};
}
function ay(e) {
	return function(t) {
		return B1(t, e);
	};
}
function oy(e) {
	return h1(e) ? iy(z1(e)) : ay(e);
}
function sy(e) {
	return typeof e == "function" ? e : e == null ? bg : typeof e == "object" ? mg(e) ? ry(e[0], e[1]) : Zv(e) : oy(e);
}
function cy(e) {
	return function(t, n, r) {
		for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
			var c = o[e ? s : ++i];
			if (n(a[c], c, a) === !1) break;
		}
		return t;
	};
}
var ly = cy();
function uy(e, t) {
	return e && ly(e, t, d1);
}
function dy(e, t) {
	return function(n, r) {
		if (n == null) return n;
		if (!u_(n)) return e(n, r);
		for (var i = n.length, a = t ? i : -1, o = Object(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
		return n;
	};
}
var fy = dy(uy);
function py(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
var my = n0({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), hy = /[&<>"']/g, gy = RegExp(hy.source);
function _y(e) {
	return e = I1(e), e && gy.test(e) ? e.replace(hy, my) : e;
}
function vy(e, t) {
	var n = -1, r = u_(e) ? Array(e.length) : [];
	return fy(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
var yy = Object.prototype.hasOwnProperty;
function by(e, t) {
	return e != null && yy.call(e, t);
}
function xy(e, t) {
	return e != null && $v(e, t, by);
}
function Sy(e, t) {
	return pg(t, function(t) {
		return e[t];
	});
}
function Cy(e, t) {
	return t.length < 2 ? e : B1(e, t0(t, 0, -1));
}
var wy = Object.prototype.hasOwnProperty;
function Ty(e, t) {
	t = L1(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = z1(t[n]);
		if (i === "__proto__" && !wy.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = Cy(e, t);
	return a == null || delete a[z1(py(t))];
}
function Ey(e, t, n, r) {
	if (!yg(e)) return e;
	t = L1(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = z1(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = yg(u) ? u : $g(t[i + 1]) ? [] : {});
		}
		r_(s, c, l), s = s[c];
	}
	return e;
}
function Dy(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
function Oy(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = fg(e), o = t !== void 0, s = t === null, c = t === t, l = fg(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
function ky(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = Oy(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
function Ay(e, t, n) {
	t = t.length ? pg(t, function(e) {
		return mg(e) ? function(t) {
			return B1(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [bg];
	var r = -1;
	return t = pg(t, Q_(sy)), Dy(vy(e, function(e, n, i) {
		return {
			criteria: pg(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return ky(e, t, n);
	});
}
function jy(e, t, n, r) {
	return e == null ? [] : (mg(t) || (t = t == null ? [] : [t]), n = r ? void 0 : n, mg(n) || (n = n == null ? [] : [n]), Ay(e, t, n));
}
function My(e, t, n) {
	return e == null ? e : Ey(e, t, n);
}
var Ny = Object.prototype, Py = Ny.hasOwnProperty;
function Fy(e, t, n, r) {
	return e === void 0 || t_(e, Ny[n]) && !Py.call(r, n) ? t : e;
}
var Iy = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function Ly(e) {
	return "\\" + Iy[e];
}
var Ry = /<%=([\s\S]+?)%>/g, zy = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: Ry,
	variable: "",
	imports: { _: { escape: _y } }
}, By = "Invalid `variable` option passed into `_.template`", Vy = "Invalid `imports` option passed into `_.template`", Hy = /\b__p \+= '';/g, Uy = /\b(__p \+=) '' \+/g, Wy = /(__e\(.*?\)|\b__t\)) \+\n'';/g, Gy = /[()=,{}\[\]\/\s]/, Ky = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, qy = /($^)/, Jy = /['\n\r\u2028\u2029\\]/g, Yy = Object.prototype.hasOwnProperty;
function Xy(e, t, n) {
	var r = zy.imports._.templateSettings || zy;
	n && d_(e, t, n) && (t = void 0), e = I1(e), t = f1({}, t, r, Fy);
	var i = f1({}, t.imports, r.imports, Fy), a = d1(i), o = Sy(i, a);
	Xg(a, function(e) {
		if (Gy.test(e)) throw Error(Vy);
	});
	var s, c, l = 0, u = t.interpolate || qy, d = "__p += '", f = RegExp((t.escape || qy).source + "|" + u.source + "|" + (u === Ry ? Ky : qy).source + "|" + (t.evaluate || qy).source + "|$", "g"), p = Yy.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(Jy, Ly), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = Yy.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (Gy.test(m)) throw Error(By);
	d = (c ? d.replace(Hy, "") : d).replace(Uy, "$1").replace(Wy, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = e0(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, $1(h)) throw h;
	return h;
}
function Zy(e, t) {
	return e == null || Ty(e, t);
}
var Qy = class {
	static __container_entry_key = "LifecycleService";
	hooks;
	logger;
	debug = !1;
	constructor(e = {}) {
		this.debug = e.debug ?? this.debug, this.hooks = e.hooks ?? /* @__PURE__ */ new Map(), this.logger = e.logger ?? new Wh(), e.onError && (this.onError = e.onError);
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
		return t = jy(t, ["order"], ["asc"]), t;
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
			let t = () => n[e](), [r] = await Ep(() => t());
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
		let n = new Jh();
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
}, $y = class extends Qy {
	addImports(e) {
		let t = [];
		for (let [n, r] of Object.entries(e)) {
			let e = new (r.default || r)();
			e.id = e.id || n, t.push(e);
		}
		t.forEach((e) => this.add(e));
	}
}, e2 = class e {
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
}, t2 = class {
	static __container_entry_key = "MenuService";
	items = /* @__PURE__ */ new Map();
	add(...e) {
		for (let t of e) t.id ||= JSON.stringify(t), this.items.set(t.id, e2.from(t));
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
}, n2 = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = _({
			history: t ? g() : v(),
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
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && My(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && My(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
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
}, r2 = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope, r2 && window.document, r2 && window.navigator, r2 && window.location;
function i2(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? i2(i, e, n) : n[e] = i;
	}
	return n;
}
var a2 = class {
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
		return typeof r != "object" || Array.isArray(r) ? !1 : xy(r, e.substring(t.length + 1));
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
		return typeof a != "object" || Array.isArray(a) ? t : V1(a, e.substring(r.length + 1), t);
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
		(typeof i != "object" || Array.isArray(i)) && (i = {}), My(i, e.substring(r.length + 1), t), this.entries.set(r, {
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
		n && (typeof n != "object" || Array.isArray(n) || (Zy(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return i2(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return Xy(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new Dp(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(i2(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
}, o2 = kp.proxy(a2);
function s2(t, n) {
	let r = kp.get("state") || {}, i = r[t];
	!i && n?.default !== void 0 && (i = n.default()), i && n?.transform && (i = n.transform(i));
	let a = f(i), o = (e) => {
		r[t] = e, kp.set("state", r);
	};
	return h(a, o, { deep: !0 }), e({
		get: () => a.value,
		set: (e) => {
			a.value = e, o(e);
		}
	});
}
var c2 = kp.proxy(Mp), l2 = /* @__PURE__ */ Af({
	BASE64_REGEX: () => $2,
	BIC_REGEX: () => e4,
	CUID2_REGEX: () => t4,
	DECIMAL_REGEX: () => n4,
	DIGITS_REGEX: () => r4,
	DOMAIN_REGEX: () => i4,
	EMAIL_REGEX: () => a4,
	EMOJI_REGEX: () => o4,
	HEXADECIMAL_REGEX: () => s4,
	HEX_COLOR_REGEX: () => c4,
	IMEI_REGEX: () => l4,
	IPV4_REGEX: () => u4,
	IPV6_REGEX: () => d4,
	IP_REGEX: () => f4,
	ISO_DATE_REGEX: () => p4,
	ISO_DATE_TIME_REGEX: () => m4,
	ISO_DATE_TIME_SECOND_REGEX: () => h4,
	ISO_TIMESTAMP_REGEX: () => v4,
	ISO_TIME_REGEX: () => g4,
	ISO_TIME_SECOND_REGEX: () => _4,
	ISO_WEEK_REGEX: () => y4,
	ISRC_REGEX: () => x4,
	JWS_COMPACT_REGEX: () => b4,
	KSUID_REGEX: () => S4,
	MAC48_REGEX: () => C4,
	MAC64_REGEX: () => w4,
	MAC_REGEX: () => T4,
	NANO_ID_REGEX: () => E4,
	OCTAL_REGEX: () => D4,
	RFC_EMAIL_REGEX: () => O4,
	SLUG_REGEX: () => k4,
	ULID_REGEX: () => A4,
	UUID_REGEX: () => j4,
	ValiError: () => J2,
	_addIssue: () => q,
	_cloneDataset: () => D2,
	_formatCase: () => O2,
	_getByteCount: () => A2,
	_getCodePointCount: () => j2,
	_getGraphemeCount: () => N2,
	_getLastMetadata: () => P2,
	_getWordCount: () => I2,
	_isLuhnAlgo: () => R2,
	_isSameValueZero: () => z2,
	_isValidObjectKey: () => B2,
	_isValueMatch: () => V2,
	_joinExpects: () => H2,
	_standardSchema: () => J,
	_stringify: () => K,
	any: () => Ib,
	args: () => X2,
	argsAsync: () => Z2,
	array: () => Lb,
	arrayAsync: () => Rb,
	assert: () => gb,
	awaitAsync: () => Q2,
	base64: () => M4,
	bic: () => N4,
	bigint: () => zb,
	blob: () => Bb,
	boolean: () => Vb,
	brand: () => P4,
	bytes: () => F4,
	cache: () => vb,
	cacheAsync: () => yb,
	check: () => I4,
	checkAsync: () => L4,
	checkItems: () => R4,
	checkItemsAsync: () => z4,
	codePoints: () => B4,
	config: () => bb,
	creditCard: () => W4,
	cuid2: () => G4,
	custom: () => Hb,
	customAsync: () => Ub,
	date: () => Wb,
	decimal: () => K4,
	deleteGlobalConfig: () => m2,
	deleteGlobalMessage: () => v2,
	deleteSchemaMessage: () => S2,
	deleteSpecificMessage: () => E2,
	description: () => q4,
	digits: () => J4,
	domain: () => Y4,
	email: () => X4,
	emoji: () => Z4,
	empty: () => Q4,
	endsWith: () => $4,
	entries: () => e3,
	entriesFromList: () => U2,
	entriesFromObjects: () => W2,
	enum: () => Gb,
	enum_: () => Gb,
	everyItem: () => t3,
	exactOptional: () => Kb,
	exactOptionalAsync: () => qb,
	examples: () => n3,
	excludes: () => r3,
	fallback: () => Sb,
	fallbackAsync: () => Cb,
	file: () => Jb,
	filterItems: () => i3,
	findItem: () => a3,
	finite: () => o3,
	flatten: () => wb,
	flavor: () => s3,
	forward: () => Tb,
	forwardAsync: () => Eb,
	function: () => Yb,
	function_: () => Yb,
	getDefault: () => X,
	getDefaults: () => Db,
	getDefaultsAsync: () => Ob,
	getDescription: () => kb,
	getDotPath: () => G2,
	getExamples: () => Ab,
	getFallback: () => xb,
	getFallbacks: () => jb,
	getFallbacksAsync: () => Mb,
	getGlobalConfig: () => p2,
	getGlobalMessage: () => _2,
	getMetadata: () => Nb,
	getSchemaMessage: () => x2,
	getSpecificMessage: () => T2,
	getTitle: () => Pb,
	graphemes: () => c3,
	gtValue: () => l3,
	guard: () => u3,
	hash: () => f3,
	hexColor: () => m3,
	hexadecimal: () => p3,
	imei: () => h3,
	includes: () => g3,
	instance: () => Xb,
	integer: () => _3,
	intersect: () => Qb,
	intersectAsync: () => $b,
	ip: () => v3,
	ipv4: () => y3,
	ipv6: () => b3,
	is: () => Fb,
	isOfKind: () => K2,
	isOfType: () => q2,
	isValiError: () => Y2,
	isbn: () => E3,
	isoDate: () => O3,
	isoDateTime: () => k3,
	isoDateTimeSecond: () => A3,
	isoTime: () => j3,
	isoTimeSecond: () => M3,
	isoTimestamp: () => N3,
	isoWeek: () => P3,
	isrc: () => D3,
	jwsCompact: () => F3,
	keyof: () => tx,
	ksuid: () => I3,
	lazy: () => e8,
	lazyAsync: () => t8,
	length: () => L3,
	literal: () => n8,
	looseObject: () => r8,
	looseObjectAsync: () => i8,
	looseTuple: () => a8,
	looseTupleAsync: () => o8,
	ltValue: () => R3,
	mac: () => z3,
	mac48: () => B3,
	mac64: () => V3,
	map: () => s8,
	mapAsync: () => c8,
	mapItems: () => H3,
	maxBytes: () => U3,
	maxCodePoints: () => W3,
	maxEntries: () => G3,
	maxGraphemes: () => K3,
	maxLength: () => q3,
	maxSize: () => J3,
	maxValue: () => Y3,
	maxWords: () => X3,
	message: () => nx,
	metadata: () => Z3,
	mimeType: () => Q3,
	minBytes: () => $3,
	minCodePoints: () => e6,
	minEntries: () => t6,
	minGraphemes: () => n6,
	minLength: () => r6,
	minSize: () => i6,
	minValue: () => a6,
	minWords: () => o6,
	multipleOf: () => s6,
	nan: () => l8,
	nanoid: () => c6,
	never: () => u8,
	nonEmpty: () => l6,
	nonNullable: () => d8,
	nonNullableAsync: () => f8,
	nonNullish: () => p8,
	nonNullishAsync: () => m8,
	nonOptional: () => h8,
	nonOptionalAsync: () => g8,
	normalize: () => u6,
	notBytes: () => d6,
	notCodePoints: () => f6,
	notEntries: () => p6,
	notGraphemes: () => m6,
	notLength: () => h6,
	notSize: () => g6,
	notValue: () => _6,
	notValues: () => v6,
	notWords: () => y6,
	null: () => _8,
	null_: () => _8,
	nullable: () => v8,
	nullableAsync: () => y8,
	nullish: () => b8,
	nullishAsync: () => x8,
	number: () => S8,
	object: () => C8,
	objectAsync: () => w8,
	objectWithRest: () => T8,
	objectWithRestAsync: () => E8,
	octal: () => b6,
	omit: () => rx,
	optional: () => D8,
	optionalAsync: () => O8,
	parse: () => ix,
	parseAsync: () => ax,
	parseBoolean: () => C6,
	parseJson: () => w6,
	parser: () => ox,
	parserAsync: () => sx,
	partial: () => cx,
	partialAsync: () => lx,
	partialCheck: () => E6,
	partialCheckAsync: () => D6,
	pick: () => ux,
	picklist: () => k8,
	pipe: () => dx,
	pipeAsync: () => fx,
	promise: () => A8,
	rawCheck: () => O6,
	rawCheckAsync: () => k6,
	rawTransform: () => A6,
	rawTransformAsync: () => j6,
	readonly: () => M6,
	record: () => j8,
	recordAsync: () => M8,
	reduceItems: () => N6,
	regex: () => P6,
	required: () => px,
	requiredAsync: () => mx,
	returns: () => F6,
	returnsAsync: () => I6,
	rfcEmail: () => L6,
	safeInteger: () => R6,
	safeParse: () => hx,
	safeParseAsync: () => gx,
	safeParser: () => _x,
	safeParserAsync: () => vx,
	set: () => N8,
	setAsync: () => P8,
	setGlobalConfig: () => f2,
	setGlobalMessage: () => g2,
	setSchemaMessage: () => b2,
	setSpecificMessage: () => w2,
	size: () => z6,
	slug: () => B6,
	someItem: () => V6,
	sortItems: () => H6,
	startsWith: () => U6,
	strictObject: () => F8,
	strictObjectAsync: () => I8,
	strictTuple: () => L8,
	strictTupleAsync: () => R8,
	string: () => z8,
	stringifyJson: () => W6,
	summarize: () => yx,
	symbol: () => B8,
	title: () => G6,
	toBigint: () => K6,
	toBoolean: () => q6,
	toCamelCase: () => J6,
	toDate: () => Y6,
	toKebabCase: () => X6,
	toLowerCase: () => Z6,
	toMaxValue: () => Q6,
	toMinValue: () => $6,
	toNumber: () => eb,
	toPascalCase: () => tb,
	toSnakeCase: () => nb,
	toString: () => rb,
	toUpperCase: () => ib,
	transform: () => Y,
	transformAsync: () => ab,
	trim: () => ob,
	trimEnd: () => sb,
	trimStart: () => cb,
	tuple: () => V8,
	tupleAsync: () => H8,
	tupleWithRest: () => U8,
	tupleWithRestAsync: () => W8,
	ulid: () => lb,
	undefined: () => G8,
	undefined_: () => G8,
	undefinedable: () => K8,
	undefinedableAsync: () => q8,
	union: () => Y8,
	unionAsync: () => X8,
	unknown: () => Z8,
	unwrap: () => bx,
	url: () => ub,
	uuid: () => db,
	value: () => fb,
	values: () => pb,
	variant: () => Q8,
	variantAsync: () => $8,
	void: () => ex,
	void_: () => ex,
	words: () => mb
}), u2, d2 = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function f2(e) {
	u2 = {
		...u2,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function p2(e) {
	return !e && !u2 ? d2 : {
		lang: e?.lang ?? u2?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? u2?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? u2?.abortPipeEarly
	};
}
function m2() {
	u2 = void 0;
}
var h2;
function g2(e, t) {
	h2 ||= /* @__PURE__ */ new Map(), h2.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function _2(e) {
	return h2?.get(e);
}
function v2(e) {
	h2?.delete(e);
}
var y2;
function b2(e, t) {
	y2 ||= /* @__PURE__ */ new Map(), y2.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function x2(e) {
	return y2?.get(e);
}
function S2(e) {
	y2?.delete(e);
}
var C2;
function w2(e, t, n) {
	C2 ||= /* @__PURE__ */ new Map(), C2.get(e) || C2.set(e, /* @__PURE__ */ new Map()), C2.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function T2(e, t) {
	return C2?.get(e)?.get(t);
}
function E2(e, t) {
	C2?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function K(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function q(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ K(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ T2(e.reference, c.lang) ?? (l ? /* @__PURE__ */ x2(c.lang) : null) ?? r.message ?? /* @__PURE__ */ _2(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function D2(e) {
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
function O2(e, t, n, r) {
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
var k2;
/* @__NO_SIDE_EFFECTS__ */
function A2(e) {
	return k2 ||= new TextEncoder(), k2.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function j2(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var M2;
/* @__NO_SIDE_EFFECTS__ */
function N2(e) {
	M2 ||= new Intl.Segmenter();
	let t = M2.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function P2(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ P2(e, t);
			if (n !== void 0) return n;
		}
	}
}
var F2;
/* @__NO_SIDE_EFFECTS__ */
function I2(e, t) {
	F2 ||= /* @__PURE__ */ new Map();
	let n = String(e), r = F2.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), F2.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var L2 = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function R2(e) {
	let t = e.replace(L2, ""), n = t.length, r = 1, i = 0;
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
function z2(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function B2(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function V2(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function H2(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function J(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ p2())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function U2(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function W2(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function G2(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function K2(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function q2(e, t) {
	return t.type === e;
}
var J2 = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Y2(e) {
	return e instanceof J2;
}
/* @__NO_SIDE_EFFECTS__ */
function X2(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: X2,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new J2(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Z2(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Z2,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new J2(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Q2() {
	return {
		kind: "transformation",
		type: "await",
		reference: Q2,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var $2 = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, e4 = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, t4 = /^[a-z][\da-z]*$/u, n4 = /^[+-]?(?:\d*\.)?\d+$/u, r4 = /^\d+$/u, i4 = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, a4 = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, o4 = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, s4 = /^(?:0[hx])?[\da-fA-F]+$/u, c4 = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, l4 = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, u4 = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, d4 = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, f4 = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, p4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, m4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, h4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, g4 = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, _4 = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, v4 = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, y4 = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, b4 = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, x4 = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, S4 = /^[a-zA-Z0-9]{27}$/u, C4 = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, w4 = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, T4 = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, E4 = /^[\w-]+$/u, D4 = /^(?:0o)?[0-7]+$/u, O4 = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, k4 = /^[\da-z]+(?:[-_][\da-z]+)*$/u, A4 = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, j4 = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function M4(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: M4,
		async: !1,
		expects: null,
		requirement: $2,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function N4(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: N4,
		async: !1,
		expects: null,
		requirement: e4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function P4(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: P4,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function F4(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: F4,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A2(e.value);
				n !== this.requirement && q(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function I4(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: I4,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && q(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function L4(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: L4,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && q(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function R4(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: R4,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || q(this, "item", e, t, {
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
function z4(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: z4,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					q(this, "item", e, t, {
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
function B4(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: B4,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(e.value);
				n !== this.requirement && q(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var V4 = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, H4 = /[- ]/gu, U4 = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function W4(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: W4,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return V4.test(e) && (t = e.replace(H4, "")) && U4.some((e) => e.test(t)) && /* @__PURE__ */ R2(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && q(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function G4(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: G4,
		async: !1,
		expects: null,
		requirement: t4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function K4(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: K4,
		async: !1,
		expects: null,
		requirement: n4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function q4(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: q4,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function J4(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: J4,
		async: !1,
		expects: null,
		requirement: r4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Y4(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: Y4,
		expects: null,
		async: !1,
		requirement: i4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function X4(e) {
	return {
		kind: "validation",
		type: "email",
		reference: X4,
		expects: null,
		async: !1,
		requirement: a4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Z4(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: Z4,
		async: !1,
		expects: null,
		requirement: o4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Q4(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: Q4,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && q(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $4(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: $4,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && q(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function e3(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: e3,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && q(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function t3(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: t3,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && q(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function n3(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: n3,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function r3(e, t) {
	let n = /* @__PURE__ */ K(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: r3,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && q(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function i3(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: i3,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function a3(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: a3,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function o3(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: o3,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && q(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function s3(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: s3,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function c3(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: c3,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ N2(e.value);
				n !== this.requirement && q(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function l3(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: l3,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ K(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function u3(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: u3,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (q(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var d3 = {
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
function f3(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: f3,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${d3[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function p3(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: p3,
		async: !1,
		expects: null,
		requirement: s4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function m3(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: m3,
		async: !1,
		expects: null,
		requirement: c4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function h3(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: h3,
		async: !1,
		expects: null,
		requirement(e) {
			return l4.test(e) && /* @__PURE__ */ R2(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && q(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function g3(e, t) {
	let n = /* @__PURE__ */ K(e);
	return {
		kind: "validation",
		type: "includes",
		reference: g3,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && q(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _3(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: _3,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && q(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function v3(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: v3,
		async: !1,
		expects: null,
		requirement: f4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function y3(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: y3,
		async: !1,
		expects: null,
		requirement: u4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function b3(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: b3,
		async: !1,
		expects: null,
		requirement: d4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "IPv6", e, t), e;
		}
	};
}
function x3(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function S3(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var C3 = /[- ]/gu, w3 = /^\d{9}[\dX]$/u, T3 = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function E3(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: E3,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(C3, "");
			return w3.test(t) ? x3(t) : T3.test(t) ? S3(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && q(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function D3(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: D3,
		async: !1,
		expects: null,
		requirement: x4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function O3(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: O3,
		async: !1,
		expects: null,
		requirement: p4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function k3(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: k3,
		async: !1,
		expects: null,
		requirement: m4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function A3(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: A3,
		async: !1,
		expects: null,
		requirement: h4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function j3(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: j3,
		async: !1,
		expects: null,
		requirement: g4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function M3(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: M3,
		async: !1,
		expects: null,
		requirement: _4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function N3(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: N3,
		async: !1,
		expects: null,
		requirement: v4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function P3(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: P3,
		async: !1,
		expects: null,
		requirement: y4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function F3(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: F3,
		async: !1,
		expects: null,
		requirement: b4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function I3(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: I3,
		async: !1,
		expects: null,
		requirement: S4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function L3(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: L3,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && q(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function R3(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: R3,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ K(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function z3(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: z3,
		async: !1,
		expects: null,
		requirement: T4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function B3(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: B3,
		async: !1,
		expects: null,
		requirement: C4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function V3(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: V3,
		async: !1,
		expects: null,
		requirement: w4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function H3(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: H3,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function U3(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: U3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A2(e.value);
				n > this.requirement && q(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function W3(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: W3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(e.value);
				n > this.requirement && q(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function G3(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: G3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && q(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function K3(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: K3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ N2(e.value);
				n > this.requirement && q(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function q3(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: q3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && q(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function J3(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: J3,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && q(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Y3(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: Y3,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ K(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function X3(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: X3,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ I2(this.locales, e.value);
				n > this.requirement && q(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Z3(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: Z3,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Q3(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: Q3,
		async: !1,
		expects: /* @__PURE__ */ H2(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && q(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $3(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: $3,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A2(e.value);
				n < this.requirement && q(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function e6(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: e6,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(e.value);
				n < this.requirement && q(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function t6(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: t6,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && q(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function n6(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: n6,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ N2(e.value);
				n < this.requirement && q(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function r6(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: r6,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && q(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function i6(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: i6,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && q(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function a6(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: a6,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ K(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function o6(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: o6,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ I2(this.locales, e.value);
				n < this.requirement && q(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function s6(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: s6,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && q(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function c6(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: c6,
		async: !1,
		expects: null,
		requirement: E4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function l6(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: l6,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && q(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function u6(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: u6,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function d6(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: d6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A2(e.value);
				n === this.requirement && q(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function f6(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: f6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j2(e.value);
				n === this.requirement && q(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function p6(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: p6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && q(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function m6(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: m6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ N2(e.value);
				n === this.requirement && q(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function h6(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: h6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && q(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function g6(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: g6,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && q(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _6(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: _6,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ K(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ V2(this.requirement, e.value) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function v6(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: v6,
		async: !1,
		expects: `!${/* @__PURE__ */ H2(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ K(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ V2(t, e.value)) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function y6(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: y6,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ I2(this.locales, e.value);
				n === this.requirement && q(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function b6(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: b6,
		async: !1,
		expects: null,
		requirement: D4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "octal", e, t), e;
		}
	};
}
var x6 = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], S6 = [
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
function C6(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? x6, i = e?.falsy ?? S6, a = e?.truthy ? e.truthy.map(n) : x6, o = e?.falsy ? e.falsy.map(n) : S6;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: C6,
		expects: /* @__PURE__ */ H2([...r, ...i].map(K), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (q(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function w6(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: w6,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) q(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function T6(e, t) {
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
function E6(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: E6,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ T6(t, e)) && !this.requirement(t.value) && q(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function D6(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: D6,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ T6(t, e)) && !await this.requirement(t.value) && q(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function O6(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: O6,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => q(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function k6(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: k6,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => q(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function A6(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: A6,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => q(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function j6(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: j6,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => q(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function M6() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: M6,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function N6(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: N6,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function P6(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: P6,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function F6(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: F6,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new J2(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function I6(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: I6,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new J2(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function L6(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: L6,
		expects: null,
		async: !1,
		requirement: O4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function R6(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: R6,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && q(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function z6(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: z6,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && q(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function B6(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: B6,
		async: !1,
		expects: null,
		requirement: k4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function V6(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: V6,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && q(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function H6(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: H6,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function U6(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: U6,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && q(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function W6(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: W6,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (q(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) q(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function G6(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: G6,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function K6(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: K6,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				q(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function q6() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: q6,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function J6() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: J6,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O2(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Y6(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: Y6,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (q(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				q(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function X6() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: X6,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O2(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Z6() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: Z6,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Q6(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: Q6,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $6(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: $6,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eb(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: eb,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (q(this, "number", e, t), e.typed = !1);
			} catch {
				q(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tb() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: tb,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O2(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nb() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: nb,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O2(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rb(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: rb,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				q(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ib() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: ib,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Y(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Y,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ab(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: ab,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ob() {
	return {
		kind: "transformation",
		type: "trim",
		reference: ob,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sb() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: sb,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cb() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: cb,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lb(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: lb,
		async: !1,
		expects: null,
		requirement: A4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ub(e) {
	return {
		kind: "validation",
		type: "url",
		reference: ub,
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
			return e.typed && !this.requirement(e.value) && q(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function db(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: db,
		async: !1,
		expects: null,
		requirement: j4,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && q(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fb(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: fb,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ K(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ V2(this.requirement, e.value) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pb(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: pb,
		async: !1,
		expects: `${/* @__PURE__ */ H2(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ K(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ V2(t, e.value)) && q(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ K(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mb(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: mb,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ I2(this.locales, e.value);
				n !== this.requirement && q(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var hb = { abortEarly: !0 };
function gb(e, t) {
	let n = e["~run"]({ value: t }, hb).issues;
	if (n) throw new J2(n);
}
var _b = class {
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
function vb(e, t) {
	return J({
		...e,
		cacheConfig: t,
		cache: new _b(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ D2(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function yb(e, t) {
	let n;
	return J({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new _b(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ D2(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ D2(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bb(e, t) {
	return J({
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
function xb(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function Sb(e, t) {
	return J({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ xb(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Cb(e, t) {
	return J({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ xb(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function wb(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ G2(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Tb(e, t) {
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
function Eb(e, t) {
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
function X(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function Db(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Db(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Db) : /* @__PURE__ */ X(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Ob(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Ob(t)]))) : "items" in e ? Promise.all(e.items.map(Ob)) : /* @__PURE__ */ X(e);
}
/* @__NO_SIDE_EFFECTS__ */
function kb(e) {
	return /* @__PURE__ */ P2(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function Ab(e) {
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
function jb(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ jb(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(jb) : /* @__PURE__ */ xb(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Mb(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Mb(t)]))) : "items" in e ? Promise.all(e.items.map(Mb)) : /* @__PURE__ */ xb(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Nb(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Pb(e) {
	return /* @__PURE__ */ P2(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Fb(e, t) {
	return !e["~run"]({ value: t }, hb).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function Ib() {
	return J({
		kind: "schema",
		type: "any",
		reference: Ib,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lb(e, t) {
	return J({
		kind: "schema",
		type: "array",
		reference: Lb,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rb(e, t) {
	return J({
		kind: "schema",
		type: "array",
		reference: Rb,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zb(e) {
	return J({
		kind: "schema",
		type: "bigint",
		reference: zb,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bb(e) {
	return J({
		kind: "schema",
		type: "blob",
		reference: Bb,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vb(e) {
	return J({
		kind: "schema",
		type: "boolean",
		reference: Vb,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hb(e, t) {
	return J({
		kind: "schema",
		type: "custom",
		reference: Hb,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ub(e, t) {
	return J({
		kind: "schema",
		type: "custom",
		reference: Ub,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wb(e) {
	return J({
		kind: "schema",
		type: "date",
		reference: Wb,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? q(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gb(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return J({
		kind: "schema",
		type: "enum",
		reference: Gb,
		expects: /* @__PURE__ */ H2(n.map(K), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Kb(e, t) {
	return J({
		kind: "schema",
		type: "exact_optional",
		reference: Kb,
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
function qb(e, t) {
	return J({
		kind: "schema",
		type: "exact_optional",
		reference: qb,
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
function Jb(e) {
	return J({
		kind: "schema",
		type: "file",
		reference: Jb,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yb(e) {
	return J({
		kind: "schema",
		type: "function",
		reference: Yb,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xb(e, t) {
	return J({
		kind: "schema",
		type: "instance",
		reference: Xb,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zb(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ z2(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ z2(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ Zb(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ Zb(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function Qb(e, t) {
	return J({
		kind: "schema",
		type: "intersect",
		reference: Qb,
		expects: /* @__PURE__ */ H2(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Zb(e.value, r[n]);
						if (i.issue) {
							q(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $b(e, t) {
	return J({
		kind: "schema",
		type: "intersect",
		reference: $b,
		expects: /* @__PURE__ */ H2(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Zb(e.value, r[n]);
						if (i.issue) {
							q(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function e8(e) {
	return J({
		kind: "schema",
		type: "lazy",
		reference: e8,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function t8(e) {
	return J({
		kind: "schema",
		type: "lazy",
		reference: t8,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function n8(e, t) {
	return J({
		kind: "schema",
		type: "literal",
		reference: n8,
		expects: /* @__PURE__ */ K(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ z2(e.value, this.literal) ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function r8(e, t) {
	return J({
		kind: "schema",
		type: "loose_object",
		reference: r8,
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
						let a = r in n ? n[r] : /* @__PURE__ */ X(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ xb(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (q(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ B2(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function i8(e, t) {
	return J({
		kind: "schema",
		type: "loose_object",
		reference: i8,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ X(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ xb(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (q(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ B2(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function a8(e, t) {
	return J({
		kind: "schema",
		type: "loose_tuple",
		reference: a8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function o8(e, t) {
	return J({
		kind: "schema",
		type: "loose_tuple",
		reference: o8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function s8(e, t, n) {
	return J({
		kind: "schema",
		type: "map",
		reference: s8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function c8(e, t, n) {
	return J({
		kind: "schema",
		type: "map",
		reference: c8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function l8(e) {
	return J({
		kind: "schema",
		type: "nan",
		reference: l8,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function u8(e) {
	return J({
		kind: "schema",
		type: "never",
		reference: u8,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function d8(e, t) {
	return J({
		kind: "schema",
		type: "non_nullable",
		reference: d8,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function f8(e, t) {
	return J({
		kind: "schema",
		type: "non_nullable",
		reference: f8,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function p8(e, t) {
	return J({
		kind: "schema",
		type: "non_nullish",
		reference: p8,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function m8(e, t) {
	return J({
		kind: "schema",
		type: "non_nullish",
		reference: m8,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function h8(e, t) {
	return J({
		kind: "schema",
		type: "non_optional",
		reference: h8,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function g8(e, t) {
	return J({
		kind: "schema",
		type: "non_optional",
		reference: g8,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _8(e) {
	return J({
		kind: "schema",
		type: "null",
		reference: _8,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function v8(e, t) {
	return J({
		kind: "schema",
		type: "nullable",
		reference: v8,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ X(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function y8(e, t) {
	return J({
		kind: "schema",
		type: "nullable",
		reference: y8,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ X(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function b8(e, t) {
	return J({
		kind: "schema",
		type: "nullish",
		reference: b8,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ X(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function x8(e, t) {
	return J({
		kind: "schema",
		type: "nullish",
		reference: x8,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ X(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function S8(e) {
	return J({
		kind: "schema",
		type: "number",
		reference: S8,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function C8(e, t) {
	return J({
		kind: "schema",
		type: "object",
		reference: C8,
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
						let a = r in n ? n[r] : /* @__PURE__ */ X(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ xb(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (q(this, "key", e, t, {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function w8(e, t) {
	return J({
		kind: "schema",
		type: "object",
		reference: w8,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ X(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ xb(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (q(this, "key", e, t, {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function T8(e, t, n) {
	return J({
		kind: "schema",
		type: "object_with_rest",
		reference: T8,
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
						let a = r in n ? n[r] : /* @__PURE__ */ X(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ xb(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (q(this, "key", e, t, {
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
					for (let r in n) if (/* @__PURE__ */ B2(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function E8(e, t, n) {
	return J({
		kind: "schema",
		type: "object_with_rest",
		reference: E8,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ X(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ B2(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ xb(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (q(this, "key", e, t, {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function D8(e, t) {
	return J({
		kind: "schema",
		type: "optional",
		reference: D8,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ X(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function O8(e, t) {
	return J({
		kind: "schema",
		type: "optional",
		reference: O8,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ X(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function k8(e, t) {
	return J({
		kind: "schema",
		type: "picklist",
		reference: k8,
		expects: /* @__PURE__ */ H2(e.map(K), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function A8(e) {
	return J({
		kind: "schema",
		type: "promise",
		reference: A8,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function j8(e, t, n) {
	return J({
		kind: "schema",
		type: "record",
		reference: j8,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ B2(n, r)) {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function M8(e, t, n) {
	return J({
		kind: "schema",
		type: "record",
		reference: M8,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ B2(n, e)).map(([e, n]) => Promise.all([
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function N8(e, t) {
	return J({
		kind: "schema",
		type: "set",
		reference: N8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function P8(e, t) {
	return J({
		kind: "schema",
		type: "set",
		reference: P8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function F8(e, t) {
	return J({
		kind: "schema",
		type: "strict_object",
		reference: F8,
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
						let a = r in n ? n[r] : /* @__PURE__ */ X(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ xb(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (q(this, "key", e, t, {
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
						q(this, "key", e, t, {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function I8(e, t) {
	return J({
		kind: "schema",
		type: "strict_object",
		reference: I8,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ X(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ xb(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (q(this, "key", e, t, {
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
						q(this, "key", e, t, {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function L8(e, t) {
	return J({
		kind: "schema",
		type: "strict_tuple",
		reference: L8,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && q(this, "type", e, t, {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function R8(e, t) {
	return J({
		kind: "schema",
		type: "strict_tuple",
		reference: R8,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && q(this, "type", e, t, {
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function z8(e) {
	return J({
		kind: "schema",
		type: "string",
		reference: z8,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function B8(e) {
	return J({
		kind: "schema",
		type: "symbol",
		reference: B8,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function V8(e, t) {
	return J({
		kind: "schema",
		type: "tuple",
		reference: V8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function H8(e, t) {
	return J({
		kind: "schema",
		type: "tuple",
		reference: H8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function U8(e, t, n) {
	return J({
		kind: "schema",
		type: "tuple_with_rest",
		reference: U8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function W8(e, t, n) {
	return J({
		kind: "schema",
		type: "tuple_with_rest",
		reference: W8,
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
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function G8(e) {
	return J({
		kind: "schema",
		type: "undefined",
		reference: G8,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function K8(e, t) {
	return J({
		kind: "schema",
		type: "undefinedable",
		reference: K8,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ X(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function q8(e, t) {
	return J({
		kind: "schema",
		type: "undefinedable",
		reference: q8,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ X(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function J8(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Y8(e, t) {
	return J({
		kind: "schema",
		type: "union",
		reference: Y8,
		expects: /* @__PURE__ */ H2(e.map((e) => e.expects), "|"),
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
				q(this, "type", e, t, { issues: /* @__PURE__ */ J8(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else q(this, "type", e, t, { issues: /* @__PURE__ */ J8(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function X8(e, t) {
	return J({
		kind: "schema",
		type: "union",
		reference: X8,
		expects: /* @__PURE__ */ H2(e.map((e) => e.expects), "|"),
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
				q(this, "type", e, t, { issues: /* @__PURE__ */ J8(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else q(this, "type", e, t, { issues: /* @__PURE__ */ J8(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Z8() {
	return J({
		kind: "schema",
		type: "unknown",
		reference: Z8,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Q8(e, t, n) {
	return J({
		kind: "schema",
		type: "variant",
		reference: Q8,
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
								}, hb).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				q(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ H2(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $8(e, t, n) {
	return J({
		kind: "schema",
		type: "variant",
		reference: $8,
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
								}, hb)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				q(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ H2(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else q(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ex(e) {
	return J({
		kind: "schema",
		type: "void",
		reference: ex,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : q(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tx(e, t) {
	return /* @__PURE__ */ k8(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function nx(e, t) {
	return J({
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
function rx(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return J({
		...e,
		entries: n
	});
}
function ix(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ p2(n));
	if (r.issues) throw new J2(r.issues);
	return r.value;
}
async function ax(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ p2(n));
	if (r.issues) throw new J2(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function ox(e, t) {
	let n = (n) => ix(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function sx(e, t) {
	let n = (n) => ax(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function cx(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ D8(e.entries[r]) : e.entries[r];
	return J({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lx(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ O8(e.entries[r]) : e.entries[r];
	return J({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ux(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return J({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dx(...e) {
	return J({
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
function fx(...e) {
	return J({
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
function px(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ h8(e.entries[t], i) : e.entries[t];
	return J({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mx(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ g8(e.entries[t], i) : e.entries[t];
	return J({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hx(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ p2(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function gx(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ p2(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _x(e, t) {
	let n = (n) => /* @__PURE__ */ hx(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function vx(e, t) {
	let n = (n) => /* @__PURE__ */ gx(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function yx(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ G2(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function bx(e) {
	return e.wrapped;
}
function xx(e = /* @__PURE__ */ Ib()) {
	return /* @__PURE__ */ dx(/* @__PURE__ */ Ib(), /* @__PURE__ */ Y((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Lb(e));
}
xx.number = () => xx(/* @__PURE__ */ S8());
var Sx = (/* @__PURE__ */ Mf((/* @__PURE__ */ U(((e, t) => {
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
function Cx() {
	return /* @__PURE__ */ dx(/* @__PURE__ */ z8(), /* @__PURE__ */ Y((e) => e));
}
Cx.milliseconds = () => /* @__PURE__ */ dx(Cx(), /* @__PURE__ */ Y(Sx)), Cx.futureDate = () => /* @__PURE__ */ dx(Cx(), /* @__PURE__ */ Y(Sx), /* @__PURE__ */ Y((e) => new Date(Date.now() + e)));
var wx = 6048e5, Tx = 864e5, Ex = Symbol.for("constructDateFrom");
function Dx(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && Ex in e ? e[Ex](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Ox(e, t) {
	return Dx(t || e, e);
}
var kx = {};
function Ax() {
	return kx;
}
function jx(e, t) {
	let n = Ax(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Ox(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function Mx(e, t) {
	return jx(e, {
		...t,
		weekStartsOn: 1
	});
}
function Nx(e, t) {
	let n = Ox(e, t?.in), r = n.getFullYear(), i = Dx(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Mx(i), o = Dx(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Mx(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function Px(e) {
	let t = Ox(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function Fx(e, ...t) {
	let n = Dx.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function Ix(e, t) {
	let n = Ox(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function Lx(e, t, n) {
	let [r, i] = Fx(n?.in, e, t), a = Ix(r), o = Ix(i), s = +a - Px(a), c = +o - Px(o);
	return Math.round((s - c) / Tx);
}
function Rx(e, t) {
	let n = Nx(e, t), r = Dx(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Mx(r);
}
function zx(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function Bx(e) {
	return !(!zx(e) && typeof e != "number" || isNaN(+Ox(e)));
}
function Vx(e, t) {
	let n = Ox(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var Hx = {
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
}, Ux = (e, t, n) => {
	let r, i = Hx[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function Wx(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var Gx = {
	date: Wx({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: Wx({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: Wx({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Kx = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, qx = (e, t, n, r) => Kx[e];
function Jx(e) {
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
var Yx = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: Jx({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: Jx({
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
	month: Jx({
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
	day: Jx({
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
	dayPeriod: Jx({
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
function Xx(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? Qx(s, (e) => e.test(o)) : Zx(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function Zx(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function Qx(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function $x(e) {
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
var e5 = {
	code: "en-US",
	formatDistance: Ux,
	formatLong: Gx,
	formatRelative: qx,
	localize: Yx,
	match: {
		ordinalNumber: $x({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: Xx({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: Xx({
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
		month: Xx({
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
		day: Xx({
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
		dayPeriod: Xx({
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
function t5(e, t) {
	let n = Ox(e, t?.in);
	return Lx(n, Vx(n)) + 1;
}
function n5(e, t) {
	let n = Ox(e, t?.in), r = +Mx(n) - Rx(n);
	return Math.round(r / wx) + 1;
}
function r5(e, t) {
	let n = Ox(e, t?.in), r = n.getFullYear(), i = Ax(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = Dx(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = jx(o, t), c = Dx(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = jx(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function i5(e, t) {
	let n = Ax(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = r5(e, t), a = Dx(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), jx(a, t);
}
function a5(e, t) {
	let n = Ox(e, t?.in), r = +jx(n, t) - i5(n, t);
	return Math.round(r / wx) + 1;
}
function Z(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var o5 = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return Z(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : Z(n + 1, 2);
	},
	d(e, t) {
		return Z(e.getDate(), t.length);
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
		return Z(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return Z(e.getHours(), t.length);
	},
	m(e, t) {
		return Z(e.getMinutes(), t.length);
	},
	s(e, t) {
		return Z(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return Z(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, s5 = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, c5 = {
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
		return o5.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = r5(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? Z(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : Z(a, t.length);
	},
	R: function(e, t) {
		return Z(Nx(e), t.length);
	},
	u: function(e, t) {
		return Z(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return Z(r, 2);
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
			case "qq": return Z(r, 2);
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
			case "MM": return o5.M(e, t);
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
			case "LL": return Z(r + 1, 2);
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
		let i = a5(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : Z(i, t.length);
	},
	I: function(e, t, n) {
		let r = n5(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : Z(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : o5.d(e, t);
	},
	D: function(e, t, n) {
		let r = t5(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : Z(r, t.length);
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
			case "ee": return Z(a, 2);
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
			case "cc": return Z(a, t.length);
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
			case "ii": return Z(i, t.length);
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
		switch (i = r === 12 ? s5.noon : r === 0 ? s5.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? s5.evening : r >= 12 ? s5.afternoon : r >= 4 ? s5.morning : s5.night, t) {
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
		return o5.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : o5.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : Z(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : Z(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : o5.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : o5.s(e, t);
	},
	S: function(e, t) {
		return o5.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return u5(r);
			case "XXXX":
			case "XX": return d5(r);
			default: return d5(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return u5(r);
			case "xxxx":
			case "xx": return d5(r);
			default: return d5(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + l5(r, ":");
			default: return "GMT" + d5(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + l5(r, ":");
			default: return "GMT" + d5(r, ":");
		}
	},
	t: function(e, t, n) {
		return Z(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return Z(+e, t.length);
	}
};
function l5(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + Z(a, 2);
}
function u5(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + Z(Math.abs(e) / 60, 2) : d5(e, t);
}
function d5(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Z(Math.trunc(r / 60), 2), a = Z(r % 60, 2);
	return n + i + t + a;
}
var f5 = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, p5 = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, m5 = {
	p: p5,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return f5(e, t);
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
		return a.replace("{{date}}", f5(r, t)).replace("{{time}}", p5(i, t));
	}
}, h5 = /^D+$/, g5 = /^Y+$/, _5 = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function v5(e) {
	return h5.test(e);
}
function y5(e) {
	return g5.test(e);
}
function b5(e, t, n) {
	let r = x5(e, t, n);
	if (console.warn(r), _5.includes(e)) throw RangeError(r);
}
function x5(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var S5 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, C5 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, w5 = /^'([^]*?)'?$/, T5 = /''/g, E5 = /[a-zA-Z]/;
function D5(e, t, n) {
	let r = Ax(), i = n?.locale ?? r.locale ?? e5, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Ox(e, n?.in);
	if (!Bx(s)) throw RangeError("Invalid time value");
	let c = t.match(C5).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, m5[t])(e, i.formatLong) : e;
	}).join("").match(S5).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: O5(e)
		};
		if (c5[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(E5)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && y5(a) || !n?.useAdditionalDayOfYearTokens && v5(a)) && b5(a, t, String(e)), (0, c5[a[0]])(s, a, i.localize, l);
	}).join("");
}
function O5(e) {
	let t = e.match(w5);
	return t ? t[1].replace(T5, "'") : e;
}
var k5 = () => /* @__PURE__ */ dx(/* @__PURE__ */ Y8([/* @__PURE__ */ z8(), /* @__PURE__ */ S8()]), /* @__PURE__ */ Y(Number), /* @__PURE__ */ _3()), A5 = () => /* @__PURE__ */ dx(/* @__PURE__ */ Y8([/* @__PURE__ */ z8(), /* @__PURE__ */ Vb()]), /* @__PURE__ */ Y((e) => e === !0 || e === "true")), j5 = () => /* @__PURE__ */ dx(/* @__PURE__ */ Y8([/* @__PURE__ */ z8(), /* @__PURE__ */ Wb()]), /* @__PURE__ */ Y((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ Y((e) => e && D5(e, "yyyy-MM-dd"))), M5 = () => /* @__PURE__ */ dx(/* @__PURE__ */ Y8([/* @__PURE__ */ z8(), /* @__PURE__ */ Wb()]), /* @__PURE__ */ Y((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), D5(e, "yyyy-MM-dd HH:mm"))))), N5 = (e = /* @__PURE__ */ Ib()) => /* @__PURE__ */ dx(/* @__PURE__ */ Y8([/* @__PURE__ */ z8(), /* @__PURE__ */ Lb(/* @__PURE__ */ z8())]), /* @__PURE__ */ Y((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Lb(e)), P5 = () => /* @__PURE__ */ dx(/* @__PURE__ */ Y8([
	/* @__PURE__ */ z8(),
	/* @__PURE__ */ S8(),
	/* @__PURE__ */ Lb(/* @__PURE__ */ z8()),
	/* @__PURE__ */ Lb(/* @__PURE__ */ S8())
]), /* @__PURE__ */ Y((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ Y((e) => e.map(Number))), F5 = () => /* @__PURE__ */ dx(/* @__PURE__ */ Y8([/* @__PURE__ */ z8(), /* @__PURE__ */ j8(/* @__PURE__ */ z8(), /* @__PURE__ */ Ib())]), /* @__PURE__ */ Y((e) => typeof e == "string" ? om(e) : e), /* @__PURE__ */ Y((e) => {
	let t = {};
	for (let n in e) My(t, n, V1(e, n));
	return t;
}));
function I5() {
	return F5();
}
I5.number = k5, I5.boolean = A5, I5.date = j5, I5.datetime = M5, I5.array = N5, I5.arrayNumber = P5, I5.object = F5;
var L5 = () => /* @__PURE__ */ dx(/* @__PURE__ */ z8(), /* @__PURE__ */ Y((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), My(r, e, n);
	}
	return r;
})), R5 = (e = {}) => /* @__PURE__ */ C8({
	page: /* @__PURE__ */ D8(I5.number(), 1),
	limit: /* @__PURE__ */ D8(I5.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ b8(e.orderFields ? I5.array(/* @__PURE__ */ k8(e.orderFields)) : I5.array(/* @__PURE__ */ z8()), []),
	orderDirection: /* @__PURE__ */ b8(I5.array(/* @__PURE__ */ Y8([/* @__PURE__ */ n8("asc"), /* @__PURE__ */ n8("desc")])), [])
});
function z5(e = {}) {
	return R5(e);
}
z5.base = R5;
var B5 = /* @__PURE__ */ Af({
	array: () => xx,
	arrayNumber: () => P5,
	base: () => R5,
	boolean: () => A5,
	date: () => j5,
	datetime: () => M5,
	keyValue: () => L5,
	ms: () => Cx,
	number: () => k5,
	object: () => F5,
	pagination: () => z5,
	url: () => I5
}), V5 = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...l2,
		extras: B5
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ hx(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ wb(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Dp(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ gx(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ wb(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ hx(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
function H5(...e) {
	return e.reduce((e, t) => t(e), class {});
}
function U5(e) {
	return new Promise((t) => setTimeout(t, e));
}
var Q = Symbol("NOT_RESOLVED");
function W5(e, t) {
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
function G5(e, t) {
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
function K5(e, t) {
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
var q5 = W5("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), J5 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], Y5 = W5("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => J5.indexOf(e) === -1 ? Q : null,
	identify: (e) => e === null,
	represent: () => "null"
}), X5 = W5("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : Q,
	identify: (e) => e === null,
	represent: () => "null"
}), Z5 = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], Q5 = W5("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => Z5.indexOf(e) === -1 ? Q : null,
	identify: (e) => e === null,
	represent: () => "null"
}), $5 = [
	"true",
	"True",
	"TRUE"
], e7 = [
	"false",
	"False",
	"FALSE"
], t7 = W5("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => $5.indexOf(e) !== -1 || e7.indexOf(e) === -1 && Q,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), n7 = ["true"], r7 = ["false"], i7 = W5("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => n7.indexOf(e) !== -1 || r7.indexOf(e) === -1 && Q,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), a7 = [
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
], o7 = [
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
], s7 = W5("tag:yaml.org,2002:bool", {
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
	resolve: (e) => a7.indexOf(e) !== -1 || o7.indexOf(e) === -1 && Q,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), c7 = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), l7 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function u7(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function d7(e, t) {
	if (t) {
		if (!l7.test(e)) return Q;
	} else if (!c7.test(e)) return Q;
	let n = u7(e);
	return Number.isFinite(n) ? n : Q;
}
var f7 = W5("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: d7,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), p7 = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), m7 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function h7(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function g7(e, t) {
	if (t) {
		if (!m7.test(e)) return Q;
	} else if (!p7.test(e)) return Q;
	let n = h7(e);
	return Number.isFinite(n) ? n : Q;
}
var _7 = W5("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: g7,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), v7 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function y7(e) {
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
function b7(e) {
	if (!v7.test(e)) return Q;
	let t = y7(e);
	return Number.isFinite(t) ? t : Q;
}
var x7 = W5("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: b7,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), S7 = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), C7 = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function w7(e) {
	if (!S7.test(e)) return Q;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || C7.test(e) ? r : Q;
}
function T7(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var E7 = W5("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: w7,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: T7
}), D7 = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), O7 = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function k7(e, t) {
	if (t) {
		if (!O7.test(e)) return Q;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : Q;
	}
	if (!D7.test(e)) return Q;
	let n = Number(e);
	return Number.isFinite(n) ? n : Q;
}
function A7(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var j7 = W5("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: k7,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: A7
}), M7 = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), N7 = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function P7(e) {
	if (!M7.test(e)) return Q;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || N7.test(e) ? r : Q;
}
function F7(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var I7 = W5("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: P7,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: F7
}), L7 = W5("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : Q,
	identify: () => !1
}), R7 = /^[A-Za-z0-9+/]*={0,2}$/;
function z7(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !R7.test(t)) return Q;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function B7(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var V7 = W5("tag:yaml.org,2002:binary", {
	resolve: z7,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: B7
}), H7 = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), U7 = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function W7(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function G7(e) {
	let t = H7.exec(e);
	if (t === null && (t = U7.exec(e)), t === null) return Q;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = W7(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? Q : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return Q;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = W7(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return Q;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return Q;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var K7 = W5("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: G7,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), q7 = G5("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function J7(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var Y7 = G5("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (J7(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), X7 = G5("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), Z7 = K5("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: J7,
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
}), Q7 = K5("tag:yaml.org,2002:set", {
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
function $7() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function e9() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function t9(e) {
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
var n9 = class e {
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
		let t = t9(e), n = [], r = $7(), i = e9();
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
			if (t !== Q) return {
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
}, r9 = new n9([
	q5,
	q7,
	Z7
]);
new n9([
	...r9.tags,
	X5,
	i7,
	_7,
	j7
]);
var i9 = new n9([
	...r9.tags,
	Y5,
	t7,
	f7,
	E7
]);
new n9([
	...r9.tags,
	Q5,
	s7,
	x7,
	I7,
	K7,
	L7,
	V7,
	Y7,
	X7,
	Q7
]).withTags({
	...x7,
	resolve: (e, t, n) => {
		let r = x7.resolve(e, t, n);
		return r === Q ? f7.resolve(e, t, n) : r;
	}
}, {
	...I7,
	resolve: (e, t, n) => {
		let r = I7.resolve(e, t, n);
		return r === Q ? E7.resolve(e, t, n) : r;
	}
}), K5("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || J7(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function a9(e) {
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
K5("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: J7,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = a9(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = a9(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var o9 = {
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
}, s9 = {
	BLOCK: 1,
	FLOW: 2
}, c9 = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function l9(e) {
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
var u9 = Array(256), d9 = Array(256);
for (let e = 0; e < 256; e++) u9[e] = +!!l9(e), d9[e] = l9(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var f9 = {
	filename: "",
	schema: i9,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, p9 = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, m9 = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${p9})*$`), RegExp(`^(?:${m9})+$`), RegExp(`^(?:!(?:${p9})*|${m9}(?:${p9})*)$`), { ...f9 };
function h9(e, t) {
	return !!(e & 1 << t);
}
var g9 = {
	applyQuoteFlowKeysOption: v9,
	doubleQuoteForInvisibles: y9,
	doubleQuoteWhitespaceOnly: b9,
	applyForceQuotesOption: x9,
	tryLongOrMultilineAsBlock: S9,
	quoteInvalidPlain: C9,
	fallbackToDoubleQuoted: w9
};
function _9(e) {
	return e.presenterOptions.quoteStyle === "single" && h9(e.allowedStylesMask, $.SINGLE_QUOTED) ? $.SINGLE_QUOTED : $.DOUBLE_QUOTED;
}
function v9(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === $.PLAIN && (e.style = $.DOUBLE_QUOTED);
}
function y9(e) {
	e.style === $.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = $.DOUBLE_QUOTED);
}
function b9(e) {
	e.style === $.PLAIN && /^\s+$/.test(e.node.value) && (e.style = $.DOUBLE_QUOTED);
}
function x9(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== $.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? $.DOUBLE_QUOTED : _9(e)));
}
function S9(e) {
	if (e.style !== $.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!h9(e.allowedStylesMask, $.LITERAL_BLOCK)) {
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
function C9(e) {
	e.style === $.PLAIN && !h9(e.allowedStylesMask, $.PLAIN) && (e.style = _9(e));
}
function w9(e) {
	h9(e.allowedStylesMask, e.style) || (e.style = $.DOUBLE_QUOTED);
}
var T9 = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", E9 = "[\\n\\r]", D9 = "\\uFEFF", O9 = "[ \\t]", k9 = `(?:(?!(?:${E9}|${D9}))${T9})`, A9 = `(?:(?!${O9})${k9})`, j9 = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", M9 = "[-?:,\\[\\]{}#&*!|>'\"%@`]", N9 = "[,\\[\\]{}]", P9 = A9, F9 = `(?:(?!${N9})${A9})`, I9 = `(?:(?:(?!${M9})${A9})|[?:-](?=${P9}))`, L9 = `(?:(?:(?!${M9})${A9})|[?:-](?=${F9}))`, R9 = `(?:(?:(?![:#])${P9})|:(?=${P9}))#*`, z9 = `(?:(?:(?![:#])${F9})|:(?=${F9}))#*`, B9 = `(?:${O9}*${R9})*`, V9 = `(?:${O9}*${z9})*`, H9 = `${I9}#*${B9}`, U9 = `${L9}#*${V9}`, W9 = H9, G9 = U9, K9 = `\\n+${R9}${B9}`, q9 = `\\n+${z9}${V9}`, J9 = `${H9}(?:${K9})*`, Y9 = `${U9}(?:${q9})*`;
RegExp(`^(?:${J9})$`, "u"), RegExp(`^(?:${Y9})$`, "u"), RegExp(`^(?:${W9})$`, "u"), RegExp(`^(?:${G9})$`, "u"), RegExp(`^(?:${j9})*$`, "u"), RegExp(`^(?:${j9}|\\n)*$`, "u"), RegExp(`^(?:${k9}|\\n)*$`, "u"), Object.keys(g9).map((e) => Reflect.get(g9, e)), o9.DOCUMENT, o9.SEQUENCE, o9.MAPPING, o9.SCALAR, o9.ALIAS, o9.POP, $.PLAIN, $.SINGLE_QUOTED, $.DOUBLE_QUOTED, $.LITERAL_BLOCK, $.FOLDED_BLOCK, s9.BLOCK, s9.FLOW, c9.CLIP, c9.STRIP, c9.KEEP;
var X9 = new V5();
X9.v;
var Z9 = X9.v, Q9 = Z9.object({
	branch: Z9.string(),
	main: Z9.optional(Z9.boolean())
});
Z9.pipe(Z9.union([Z9.string(), Q9]), Z9.transform((e) => typeof e == "string" ? { branch: e } : e));
var $9 = class extends Dp {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
};
function eS(e) {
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
H5(eS);
function tS(e, t) {
	let n = f(!1), r = s2(`fetch:${e}`), i = r.value;
	!i && t?.default !== void 0 && (i = t.default());
	let a = f(i);
	async function o() {
		n.value = !0;
		let [i, o] = await c2.try(e, t);
		i ? (n.value = !1, Gh.error(i)) : (await U5(t?.loadingDelay ?? 800), a.value = o, r.value = o);
	}
	async function c() {
		r.value || await o();
	}
	return l(c), s(c), {
		load: o,
		hydrate: c,
		refresh: o,
		loading: n,
		response: a
	};
}
var nS = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function rS(e) {
	return Number(e) >= 0;
}
function iS(e) {
	return typeof e == "object" && !!e;
}
function aS(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function oS(e) {
	if (!iS(e) || aS(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function sS(e, t) {
	return Object.keys(t).forEach((n) => {
		oS(t[n]) && oS(e[n]) ? (e[n] || (e[n] = {}), sS(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function cS(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) rS(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function lS(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ gx(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return uS(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ hx(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ X(/* @__PURE__ */ D8(e));
			return nS(i) && nS(n) ? sS(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !fS(e),
					exists: !0
				};
				let n = dS(t, e);
				return n ? {
					required: !fS(n),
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
function uS(e, t) {
	e.forEach((e) => {
		let n = cS(/* @__PURE__ */ G2(e) || "");
		e.issues && (uS(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function dS(e, t) {
	if (hS(t) || gS(t)) return t.options.map((t) => dS(e, t)).find(Boolean) ?? null;
	if (!mS(t)) return null;
	if (S(e)) return t.entries[x(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		hS(r) && (r = r.options.find((e) => mS(e) && e.entries[t]) ?? r), gS(r) && (r = r.options.find((e) => mS(e) && e.entries[t]) ?? r), mS(r) ? r = r.entries[t] || null : rS(t) && pS(r) && (r = r.item);
	}
	return null;
}
function fS(e) {
	return e.type === "optional";
}
function pS(e) {
	return nS(e) && "item" in e;
}
function mS(e) {
	return nS(e) && "entries" in e;
}
function hS(e) {
	return e.type === "intersect";
}
function gS(e) {
	return e.type === "variant";
}
function _S(e, t = {}) {
	return C({
		...t,
		validationSchema: lS(e)
	});
}
function vS(e) {
	for (let [t, n] of Object.entries(e.value)) jp.error(`${t}: ${n}`);
}
var yS = _S;
kp.proxy(qh), f(/* @__PURE__ */ new Map());
var bS = () => y(), xS = () => b(), SS = kp.proxy("route"), CS = kp.proxy(n2);
function wS(e, t) {
	return r() ? (c(e, t), !0) : !1;
}
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var TS = /* @__PURE__ */ new WeakMap();
function ES(e, n, r = {}) {
	let { mode: i = "replace", route: a = y(), router: s = b(), transform: c } = r, l = (e) => e, u = (e) => e;
	typeof c == "function" ? l = c : c && (c.get && (l = c.get), c.set && (u = c.set)), TS.has(s) || TS.set(s, /* @__PURE__ */ new Map());
	let d = TS.get(s), f = a.query[e];
	wS(() => {
		f = void 0;
	});
	let p, g = t((t, r) => (p = r, {
		get() {
			return t(), l(f === void 0 ? m(n) : f);
		},
		set(t) {
			t = u(t), f !== t && (f = t === m(n) ? void 0 : t, d.set(e, t === m(n) ? void 0 : t), r(), o(() => {
				if (d.size === 0) return;
				let e = Object.fromEntries(d.entries());
				d.clear();
				let { params: t, query: n, hash: r } = a;
				s[m(i)]({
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
	return h(() => a.query[e], (e) => {
		f !== l(e) && (f = e, p());
	}, { flush: "sync" }), g;
}
var DS = (e, t, n) => ES(e, t, {
	route: y() || SS,
	router: b() || CS,
	...n
}), OS = class {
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
}, kS = class {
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
			if (!a) throw new $9(r);
			let [o, s] = await Ep(() => a(e, ...i));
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
}, AS = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new kS(), this.components = new OS();
	}
}, jS = kp.proxy(AS);
function MS(e, ...t) {
	return async (n, r) => await jS.guards.create({
		to: n,
		from: r
	})(e, ...t);
}
MS.required = function(e, ...t) {
	return async (n, r) => jS.guards.create({
		to: n,
		from: r
	}, { required: !0 })(e, ...t);
}, kp.proxy($y), kp.proxy(t2);
function NS(e) {
	return e;
}
function PS(e) {
	return e;
}
function FS(e, t, n) {
	return {
		event: e,
		listener: t,
		options: n
	};
}
function IS(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = a(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (d(r, e), e)];
}
var [LS, RS] = IS("Command"), [zS, BS] = IS("CommandGroup"), [VS, HS] = IS("Sidebar");
export { Me as A, at as C, Re as D, qe as E, j as F, se as I, D as L, Ee as M, ge as N, Fe as O, de as P, E as R, dt as S, Je as T, Tt as _, bS as a, gt as b, DS as c, PS as d, NS as f, Vt as g, bf as h, Kh as i, ke as j, Ne as k, jp as l, tS as m, vS as n, yS as o, FS as p, c2 as r, o2 as s, xS as t, MS as u, xt as v, Ze as w, mt as x, bt as y, w as z };
