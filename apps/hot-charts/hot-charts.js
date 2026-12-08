let e, t, n, i, r, a, o, l, s, u, c, d, p;
var f,
  h,
  m,
  v = {},
  y = {};
function g(e) {
  var t = y[e];
  if (void 0 !== t) return t.exports;
  var n = (y[e] = {
    exports: {},
  });
  return (v[e](n, n.exports, g), n.exports);
}
function _(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
(g.m = v),
  (g.add = function (e) {
    Object.assign(g.m, e);
  }),
  g.add({
    6682(e, t) {
      var n,
        i = Object.prototype.hasOwnProperty;
      function r(e) {
        try {
          return encodeURIComponent(e);
        } catch (e) {
          return null;
        }
      }
      t.A = function (e, t) {
        var a,
          o,
          l = [];
        for (o in ("string" != typeof (t = t || "") && (t = "?"), e))
          if (i.call(e, o)) {
            if (
              (!(a = e[o]) && (null === a || a === n || isNaN(a)) && (a = ""),
              (o = r(o)),
              (a = r(a)),
              null === o || null === a)
            )
              continue;
            l.push(o + "=" + a);
          }
        return l.length ? t + l.join("&") : "";
      };
    },
  });
let b = globalThis;
function k(e) {
  if (!e || "object" != typeof e) return !1;
  let t = Object.getPrototypeOf(e);
  return (
    (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) &&
    "[object Object]" === Object.prototype.toString.call(e)
  );
}
function w(e) {
  return k(e) || Array.isArray(e);
}
function O(e, t) {
  let n = Object.keys(t);
  for (let i = 0; i < n.length; i++) {
    let r = n[i];
    if ("__proto__" === r) continue;
    let a = t[r],
      o = e[r];
    w(a) && w(o)
      ? (e[r] = O(o, a))
      : Array.isArray(a)
        ? (e[r] = O([], a))
        : k(a)
          ? (e[r] = O({}, a))
          : (void 0 === o || void 0 !== a) && (e[r] = a);
  }
  return e;
}
function $(e) {
  let t = Object.values(e).filter((e) => "number" == typeof e);
  return Object.entries(e)
    .filter(([e, n]) => -1 === t.indexOf(+e))
    .map(([e, t]) => t);
}
function z(e, t = "|") {
  return e.map((e) => q(e)).join(t);
}
function S(e, t) {
  return "bigint" == typeof t ? t.toString() : t;
}
"function" != typeof b.TextEncoder &&
  (b.TextEncoder = class {
    encode(e = "") {
      let t = [];
      for (let n = 0; n < e.length; n += 1) {
        let i = e.charCodeAt(n);
        if (i >= 0xd800 && i <= 0xdbff && n + 1 < e.length) {
          let t = e.charCodeAt(n + 1);
          t >= 0xdc00 && t <= 0xdfff && ((i = 0x10000 + ((i - 0xd800) << 10) + (t - 0xdc00)), (n += 1));
        }
        i >= 0xd800 && i <= 0xdfff && (i = 0xfffd),
          i < 0x80
            ? t.push(i)
            : i < 0x800
              ? t.push(0xc0 | (i >> 6), 0x80 | (0x3f & i))
              : i < 0x10000
                ? t.push(0xe0 | (i >> 12), 0x80 | ((i >> 6) & 0x3f), 0x80 | (0x3f & i))
                : t.push(0xf0 | (i >> 18), 0x80 | ((i >> 12) & 0x3f), 0x80 | ((i >> 6) & 0x3f), 0x80 | (0x3f & i));
      }
      return new Uint8Array(t);
    }
    encodeInto(e, t) {
      let n = this.encode(e);
      if (n.length > t.length) throw RangeError("encodeInto: destination too small");
      return (
        t.set(n),
        {
          read: e.length,
          written: n.length,
        }
      );
    }
    constructor() {
      _(this, "encoding", "utf-8");
    }
  }),
  "function" != typeof b.TextDecoder &&
    (b.TextDecoder = class {
      decode(e) {
        if (!e) return "";
        let t = ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e),
          n = "",
          i = 0;
        this.ignoreBOM || 0xef !== t[0] || 0xbb !== t[1] || 0xbf !== t[2] || (i = 3);
        let r = () => {
          if (this.fatal) throw TypeError("The encoded data was not valid utf-8");
          return 0xfffd;
        };
        for (; i < t.length; ) {
          let e,
            a = t[i],
            o = 0,
            l = 0;
          if (a < 0x80) e = a;
          else if (a >= 0xc2 && a < 0xe0) (e = 0x1f & a), (o = 1), (l = 0x80);
          else if (a >= 0xe0 && a < 0xf0) (e = 0x0f & a), (o = 2), (l = 0x800);
          else if (a >= 0xf0 && a < 0xf5) (e = 0x07 & a), (o = 3), (l = 0x10000);
          else {
            (n += String.fromCharCode(r())), (i += 1);
            continue;
          }
          let s = 1;
          for (; s <= o; s += 1) {
            let n = t[i + s];
            if (void 0 === n || (0xc0 & n) != 0x80) break;
            e = (e << 6) | (0x3f & n);
          }
          if (s <= o || e < l || e > 0x10ffff || (e >= 0xd800 && e <= 0xdfff)) {
            (n += String.fromCharCode(r())), (i += Math.max(1, s));
            continue;
          }
          (i += o + 1), (n += String.fromCodePoint(e));
        }
        return n;
      }
      constructor(e = "utf-8", t = {}) {
        if (
          (_(this, "encoding", "utf-8"),
          _(this, "fatal", void 0),
          _(this, "ignoreBOM", void 0),
          !/^utf-?8$/i.test(e.trim()))
        )
          throw RangeError(`Unsupported encoding: ${e}`);
        (this.fatal = !0 === t.fatal), (this.ignoreBOM = !0 === t.ignoreBOM);
      }
    });
class x {
  constructor(e) {
    (this._getter = e), (this._value = void 0);
  }
  get value() {
    let e = this._getter;
    return (void 0 !== e && ((this._value = e()), (this._getter = void 0)), this._value);
  }
}
function P(e) {
  let t = +!!e.startsWith("^"),
    n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function j(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function T(e) {
  let t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function I(e) {
  return T(e._zod.def) ?? e._zod.def.shape;
}
function A(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      let e = n();
      return (j(this, t, e), e);
    },
    enumerable: !0,
    configurable: !0,
  });
}
function N(e, t, n) {
  t in e ? j(e, t, n) : (e[t] = n);
}
function E(e, t, n, i) {
  let r = I(t);
  for (let a of n) {
    let n = Object.getOwnPropertyDescriptor(r, a);
    n.enumerable &&
      (n.get
        ? A(e, a, () => {
            let e = t._zod.def.shape[a];
            return i ? i(e, a) : e;
          })
        : N(e, a, i ? i(n.value, a) : n.value));
  }
}
function C(...e) {
  let t = {};
  for (let n of e) Object.assign(t, Object.getOwnPropertyDescriptors(n));
  return Object.defineProperties({}, t);
}
let D = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function Z(e) {
  return "object" == typeof e && null !== e && !Array.isArray(e);
}
let M = new x(() => {
  if (eg.jitless || ("u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare"))) return !1;
  try {
    return (Function(""), !0);
  } catch (e) {
    return !1;
  }
});
function F(e) {
  if (!1 === Z(e)) return !1;
  let t = e.constructor;
  if (void 0 === t || "function" != typeof t) return !0;
  let n = t.prototype;
  return !1 !== Z(n) && !1 !== Object.prototype.hasOwnProperty.call(n, "isPrototypeOf");
}
function R(e) {
  return F(e)
    ? {
        ...e,
      }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
let U = new Set(["string", "number", "symbol"]);
function J(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function L(e, t, n) {
  let i = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (i._zod.parent = e), i);
}
function K(e) {
  if (!e) return {};
  if ("string" == typeof e)
    return {
      error: () => e,
    };
  if (e?.message !== void 0) {
    if (e?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
    e.error = e.message;
  }
  return (delete e.message, "string" == typeof e.error)
    ? {
        ...e,
        error: () => e.error,
      }
    : e;
}
function q(e) {
  return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`;
}
let B = {
    safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-3.4028234663852886e38, 3.4028234663852886e38],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
  },
  W = {
    int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
    uint64: [BigInt(0), BigInt("18446744073709551615")],
  };
function H(e, t) {
  let n = I(e),
    i = [];
  for (let e of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
    t[e] && i.push(e);
  }
  return i;
}
function V(e, t) {
  let n = {};
  E(n, e, Reflect.ownKeys(I(e)));
  for (let e of Reflect.ownKeys(t)) {
    let i = Object.getOwnPropertyDescriptor(t, e);
    i.enumerable && (i.get ? A(n, e, () => t[e]) : N(n, e, i.value));
  }
  return n;
}
function G(e, t, n, i = "partial") {
  let r = t._zod.def.checks;
  if (r && r.length > 0) throw Error(`.${i}() cannot be used on object schemas containing refinements`);
  let a = n ? new Set(H(t, n)) : void 0,
    o = {};
  return (
    E(
      o,
      t,
      Reflect.ownKeys(I(t)),
      e &&
        ((t, n) =>
          a && !a.has(n)
            ? t
            : new e({
                type: "optional",
                innerType: t,
              })),
    ),
    L(
      t,
      C(t._zod.def, {
        shape: o,
        checks: [],
      }),
    )
  );
}
function X(e, t = 0) {
  if (!0 === e.aborted) return !0;
  for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function Y(e, t) {
  return t.map((t) => (t.path ?? (t.path = []), t.path.unshift(e), t));
}
function Q(e) {
  return "string" == typeof e ? e : e?.message;
}
function ee(e) {
  let t = [];
  for (let n of e ?? []) {
    let e = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(e.check)) break;
    let i = e.maximum ?? e.length ?? e.size;
    i >= 0 && t.push([i, n]);
  }
  return t;
}
function et(e, t, n) {
  var i;
  for (let r = t; r < e.length; r++) (i = e[r]).schema ?? (i.schema = n);
}
function en(e, t, n) {
  let i = e.inst?._zod?.traits;
  i?.has("$ZodType") && (i.has("$ZodCheck") ? (e.schema ?? (e.schema = e.inst)) : (e.schema = e.inst));
  let r = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0,
    a = e.message
      ? e.message
      : (Q(e.inst?._zod.def?.error?.(e)) ??
        Q(r?.(e)) ??
        Q(t?.error?.(e)) ??
        Q(n.customError?.(e)) ??
        Q(n.localeError?.(e)) ??
        "Invalid input"),
    o = {};
  for (let t of Object.keys(e))
    "inst" !== t && "schema" !== t && "continue" !== t && "input" !== t && "__proto__" !== t && (o[t] = e[t]);
  return (o.path ?? (o.path = []), (o.message = a), t?.reportInput && (o.input = e.input), o);
}
let ei = /[\uD800-\uDBFF]/;
function er(e) {
  let t = e.length;
  if (!ei.test(e)) return t;
  let n = t;
  for (let i = 0; i < t - 1; i++)
    (0xfc00 & e.charCodeAt(i)) == 0xd800 && (0xfc00 & e.charCodeAt(i + 1)) == 0xdc00 && (n--, i++);
  return n;
}
function ea(e) {
  return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
}
function eo(e) {
  let t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object":
      if (null === e) return "null";
      if (Array.isArray(e)) return "array";
      if (e && Object.getPrototypeOf(e) !== Object.prototype && "constructor" in e && e.constructor)
        return e.constructor.name;
  }
  return t;
}
function el(...e) {
  let [t, n, i] = e;
  return "string" == typeof t
    ? {
        message: t,
        code: "custom",
        input: n,
        inst: i,
      }
    : {
        ...t,
      };
}
function es(e, t, n, i = !0) {
  return (
    Object.defineProperty(e, t, {
      configurable: !0,
      writable: !0,
      enumerable: i,
      value: n,
    }),
    n
  );
}
function eu(e, t) {
  for (let n in e) {
    let i = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return es(this, n, i(this));
      },
      set(e) {
        es(this, n, e);
      },
    });
  }
  return t;
}
let ec = !1,
  ed = {
    configurable: !0,
    get() {
      ec = !0;
    },
  };
function ep(t, n, i) {
  let r = Object.getPrototypeOf(t._zod);
  if (n in r && e !== t._zod) {
    e = void 0;
    return;
  }
  (e = t._zod),
    Object.defineProperty(r, n, {
      configurable: !0,
      get() {
        Object.defineProperty(this, n, ed);
        let e = ec;
        ec = !1;
        try {
          let t = i(this);
          return (
            ec
              ? delete this[n]
              : Object.defineProperty(this, n, {
                  configurable: !0,
                  writable: !0,
                  value: t,
                }),
            (ec = ec || e),
            t
          );
        } catch (t) {
          throw (delete this[n], (ec = ec || e), t);
        }
      },
      set(e) {
        Object.defineProperty(this, n, {
          configurable: !0,
          writable: !0,
          value: e,
        });
      },
    });
}
let ef = {
    value: void 0,
    enumerable: !1,
  },
  eh = "captureStackTrace" in Error ? Error : null;
function em(e, t, n, i) {
  function r(e) {
    (this.def = e), (this.constr = u), (this.traits = new Set());
  }
  r.prototype = {};
  let a = n && new WeakSet();
  function o(i, o) {
    if (i._zod) {
      if (i._zod.traits.has(e)) return;
    } else {
      ef.value = new r(o);
      try {
        Object.defineProperty(i, "_zod", ef);
      } finally {
        ef.value = void 0;
      }
    }
    if ((i._zod.traits.add(e), t(i, o), a)) {
      let e = Object.getPrototypeOf(i),
        t = i._zod.constr.prototype,
        r = e;
      for (; r && r !== t; ) r = Object.getPrototypeOf(r);
      let o = r ?? e;
      if (!a.has(o)) {
        a.add(o);
        for (let e in n) {
          let t = Object.getOwnPropertyDescriptor(n, e);
          t.get
            ? Object.defineProperty(o, e, {
                ...t,
                enumerable: !1,
              })
            : (function (e, t, n) {
                Object.defineProperty(e, t, {
                  configurable: !0,
                  get() {
                    return this == null ? n : es(this, t, n.bind(this));
                  },
                  set(e) {
                    es(this, t, e);
                  },
                });
              })(o, e, t.value);
        }
      }
    }
    let l = u.prototype;
    for (let e in l) Object.prototype.hasOwnProperty.call(l, e) && (e in i || (i[e] = l[e].bind(i)));
  }
  let l = i?.Parent ?? Object;
  class s extends l {}
  function u(e) {
    let t = i?.Parent
      ? (function (e) {
          let t = eh;
          if (t) {
            let n = t.stackTraceLimit;
            if ("number" == typeof n) {
              try {
                t.stackTraceLimit = 0;
              } catch {
                return ((eh = null), new e());
              }
              try {
                return new e();
              } finally {
                t.stackTraceLimit = n;
              }
            }
          }
          return new e();
        })(s)
      : this;
    o(t, e);
    let n = t._zod.deferred;
    if (n) {
      for (let e of n) e();
      t._zod.deferred = void 0;
    }
    let r = globalThis.__zod_globalConfig?.postProcessor;
    return (r && r(t), t);
  }
  return (
    Object.defineProperty(s, "name", {
      value: e,
    }),
    Object.defineProperty(u, "init", {
      value: o,
    }),
    Object.defineProperty(u, Symbol.hasInstance, {
      value: (t) => (!!i?.Parent && t instanceof i.Parent) || t?._zod?.traits?.has(e),
    }),
    Object.defineProperty(u, "name", {
      value: e,
    }),
    u
  );
}
class ev extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class ey extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), (this.name = "ZodEncodeError");
  }
}
(h = globalThis).__zod_globalConfig ?? (h.__zod_globalConfig = {});
let eg = globalThis.__zod_globalConfig;
function e_(e) {
  return (e && Object.assign(eg, e), eg);
}
let eb = {
    get: function () {
      let e = this._zod;
      return (e.message ?? (e.message = JSON.stringify(e.def, S, 2)), e.message);
    },
    set: function (e) {
      this._zod.message = e;
    },
    enumerable: !0,
    configurable: !0,
  },
  ek = {
    value: void 0,
    enumerable: !1,
  },
  ew = new WeakSet([Object.prototype, Error.prototype]),
  eO = (e, t) => {
    (e.name = "$ZodError"),
      (ek.value = t),
      Object.defineProperty(e, "issues", ek),
      (ek.value = void 0),
      Object.defineProperty(e, "message", eb);
    let n = Object.getPrototypeOf(e);
    ew.has(n) ||
      (ew.add(n),
      Object.defineProperty(n, "toString", {
        configurable: !0,
        enumerable: !1,
        get() {
          let e = () => this.message;
          return (
            Object.defineProperty(this, "toString", {
              value: e,
              configurable: !0,
              writable: !0,
            }),
            e
          );
        },
        set(e) {
          Object.defineProperty(this, "toString", {
            value: e,
            configurable: !0,
            writable: !0,
          });
        },
      }));
  },
  e$ = em("$ZodError", eO);
function ez(e) {
  let t = [];
  for (let n of [...e.issues].sort((e, t) => (e.path ?? []).length - (t.path ?? []).length))
    t.push(`✖ ${n.message}`),
      n.path?.length &&
        t.push(
          `  → at ${(function (e) {
            let t = [];
            for (let n of e.map((e) => ("object" == typeof e ? e.key : e)))
              "number" == typeof n
                ? t.push(`[${n}]`)
                : "symbol" == typeof n
                  ? t.push(`[${JSON.stringify(String(n))}]`)
                  : /[^\w$]/.test(n)
                    ? t.push(`[${JSON.stringify(n)}]`)
                    : (t.length && t.push("."), t.push(n));
            return t.join("");
          })(n.path)}`,
        );
  return t.join("\n");
}
em("$ZodError", eO, void 0, {
  Parent: Error,
});
let eS = g("6682");
function ex(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function eP(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        ex(a, i, r, o, l, "next", e);
      }
      function l(e) {
        ex(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function ej(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function eT(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        ej(e, t, n[t]);
      });
  }
  return e;
}
function eI(e, t) {
  if (null == e) return {};
  var n,
    i,
    r,
    a = {};
  if ("u" > typeof Reflect && Reflect.ownKeys) {
    for (n = Reflect.ownKeys(Object(e)), r = 0; r < n.length; r++)
      (i = n[r]), !(t.indexOf(i) >= 0) && Object.prototype.propertyIsEnumerable.call(e, i) && (a[i] = e[i]);
    return a;
  }
  if (
    ((a = (function (e, t) {
      if (null == e) return {};
      var n,
        i,
        r = {},
        a = Object.getOwnPropertyNames(e);
      for (i = 0; i < a.length; i++)
        (n = a[i]), !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
      return r;
    })(e, t)),
    Object.getOwnPropertySymbols)
  )
    for (n = Object.getOwnPropertySymbols(e), r = 0; r < n.length; r++)
      (i = n[r]), !(t.indexOf(i) >= 0) && Object.prototype.propertyIsEnumerable.call(e, i) && (a[i] = e[i]);
  return a;
}
let eA = new Set(["x-api-key", "authorization", "cookie"]),
  eN = (e) => {
    var t, n;
    let { schema: i, successStatus: r } = e,
      a = eI(e, ["schema", "successStatus"]);
    return a.headers
      ? ((t = eT({}, a)),
        (n = n =
          {
            headers: Object.fromEntries(
              Object.entries(a.headers).map(([e, t]) => [e, eA.has(e.toLowerCase()) ? "[redacted]" : t]),
            ),
          }),
        Object.getOwnPropertyDescriptors
          ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
          : (function (e) {
              var t = Object.keys(e);
              if (Object.getOwnPropertySymbols) {
                var n = Object.getOwnPropertySymbols(e);
                t.push.apply(t, n);
              }
              return t;
            })(Object(n)).forEach(function (e) {
              Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
            }),
        t)
      : a;
  };
class eE extends Error {
  constructor(e, t, n, i) {
    super(`HTTP ${e} - Expected: [${t.join(", ")}] - ${n.method} ${n.url}`),
      ej(this, "statusCode", void 0),
      ej(this, "expectedStatus", void 0),
      ej(this, "context", void 0),
      ej(this, "response", void 0),
      (this.statusCode = e),
      (this.expectedStatus = t),
      (this.context = n),
      (this.response = i),
      (this.name = "HttpStatusError"),
      console.error(`🚫 HTTP Request Failed: ${n.method} ${n.url}`, "Status", e),
      n.body && console.error("Request Body:", JSON.stringify(n.body)),
      n.options && console.error("Request Options:", eN(n.options)),
      console.error("Response:", {
        headers: i.headers,
        data: i.data,
      });
  }
}
class eC extends Error {
  constructor(e, t, n) {
    super(`Failed to parse response with schema: ${ez(n)}`),
      ej(this, "context", void 0),
      ej(this, "response", void 0),
      ej(this, "error", void 0),
      (this.context = e),
      (this.response = t),
      (this.error = n),
      (this.name = "HttpSchemaError"),
      console.error(`🚫 HTTP Request Failed Failed to parse response with schema: ${ez(n)}: ${e.method} ${e.url}`),
      e.options && console.error("Request Options:", eN(e.options)),
      console.error("Response:", {
        headers: t.headers,
        data: t.data,
      });
  }
}
class eD {
  static initializeAdapter(e) {
    eD.adapter = e;
  }
  static initializeStorageAdapter(e) {
    eD.storageAdapter = e;
  }
  static getAdapter() {
    if (!eD.adapter) throw Error("@rexnow/libs-fetch: fetch adapter has not been initialized");
    return eD.adapter;
  }
  setCookie(e) {
    this.cookie = O(this.cookie, e);
  }
  getCookie(e) {
    return this.cookie[e];
  }
  setHeaders(e) {
    this.headers = O(this.headers, e);
  }
  get(e, t) {
    return eP(function* () {
      var n;
      null != t || (t = {}), null != (n = t).headers || (n.headers = {}), (t.headers = this.buildHeaders(t.headers));
      let i = yield this.executeRequest("GET", e, t),
        r = {
          url: e,
          method: "GET",
          options: t,
        };
      return this.handleResponse(i, r, t);
    }).call(this);
  }
  post(e, t, n) {
    return eP(function* () {
      var i;
      null != n || (n = {}), null != (i = n).headers || (i.headers = {}), (n.headers = this.buildHeaders(n.headers));
      let r = yield this.executeRequest("POST", e, t, n),
        a = {
          url: e,
          method: "POST",
          body: t,
          options: n,
        };
      return this.handleResponse(r, a, n);
    }).call(this);
  }
  buildHeaders(e) {
    let t = Object.entries(this.cookie)
      .map(([e, t]) => `${e}=${t}`)
      .join("; ");
    return eT(
      {},
      this.headers,
      t && {
        Cookie: t,
      },
      e,
    );
  }
  executeRequest(e, t, n, i) {
    return eP(function* () {
      var r, a, o;
      let l = "GET" === e,
        s = null != (r = l ? n : i) ? r : {},
        u = this.getCacheConfig(s),
        c = null != (a = this.storageAdapter) ? a : eD.storageAdapter;
      if ((null == u ? void 0 : u.cacheKey) && c) {
        let e = yield c.getJson(u.cacheKey);
        if (e)
          return (
            console.debug("♻️ fetch cache hit", u.cacheKey),
            {
              data: e,
              statusCode: 200,
              headers: {},
              fromCache: !0,
            }
          );
      }
      let d = l ? void 0 : n,
        { schema: p, params: f } = s,
        h = eI(s, ["schema", "params"]),
        m = t;
      f && (m = `${t}?${(0, eS.A)(f)}`), console.debug("⬆️ fetch", m, null != d ? d : "", eN(h));
      let v = null != (o = this.adapter) ? o : eD.getAdapter();
      return l ? v.get(m, h) : v.post(m, d, h);
    }).call(this);
  }
  getCacheConfig(e) {
    return "string" == typeof (null == e ? void 0 : e.cache)
      ? {
          cacheKey: e.cache,
          ttl: void 0,
        }
      : null == e
        ? void 0
        : e.cache;
  }
  constructor(e = {}) {
    var t, n;
    ej(this, "cookie", void 0),
      ej(this, "headers", void 0),
      ej(this, "adapter", void 0),
      ej(this, "storageAdapter", void 0),
      ej(this, "handleResponse", (e, t, n) => {
        var i, r;
        if (e.fromCache) return e;
        if ((null == n || null == (r = n.successStatus) ? void 0 : r.length) && !n.successStatus.includes(e.statusCode))
          throw new eE(e.statusCode, n.successStatus, t, e);
        if (null == n ? void 0 : n.schema) {
          let i = n.schema.safeParse(e.data);
          if (!i.success) throw new eC(t, e, i.error);
          e.data = i.data;
        }
        let a = e.headers["set-cookie"] || e.headers["Set-Cookie"];
        if (a) {
          let e = a.split(",").reduce((e, t) => {
            if (!t) return e;
            let [n] = t.split(";"),
              [i, ...r] = n.split("=");
            return (i && r.length > 0 && (e[i.trim()] = r.join("=").trim()), e);
          }, {});
          this.setCookie(e);
        }
        let o = this.getCacheConfig(n),
          l = null != (i = this.storageAdapter) ? i : eD.storageAdapter;
        return (
          (null == o ? void 0 : o.cacheKey) &&
            l &&
            l.setJson(o.cacheKey, e.data, {
              ttl: o.ttl,
            }),
          e
        );
      }),
      (this.cookie = null != (t = e.cookie) ? t : {}),
      (this.headers = null != (n = e.headers) ? n : {}),
      (this.adapter = e.adapter),
      (this.storageAdapter = e.storageAdapter);
  }
}
function eZ(e) {
  try {
    if (!e) return null;
    return JSON.parse(e);
  } catch (e) {
    return null;
  }
}
ej(eD, "adapter", void 0), ej(eD, "storageAdapter", void 0);
class eM extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), (this.name = "ZodCyclicError");
  }
}
let eF = "~memo",
  eR = [];
function eU(e) {
  return null !== e && "object" == typeof e;
}
function eJ(e) {
  return e.map((e) =>
    e.path
      ? {
          ...e,
          path: e.path.slice(),
        }
      : {
          ...e,
        },
  );
}
let eL = new WeakMap(),
  eK = [],
  eq = {
    alloc(e, n, i) {
      let r = t;
      if (!r) return i;
      t = void 0;
      let a = {
        value: i,
        issues: null,
      };
      return (r.set(n.value, a), eK.push(a), i);
    },
    guard(e) {
      var t;
      (t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            n = (e, n) => {
              var i, r;
              let a;
              if (
                "backward" !== n.direction &&
                ((i = n), (r = e.value), void 0 !== (a = i[eF]?.backEdges) && eU(r) && a.has(r))
              )
                throw new eM();
              return t(e, n);
            };
          (e._zod.parse = n), e._zod.run === t && (e._zod.run = n);
        });
    },
    attach(e) {
      var n;
      let i,
        r,
        a,
        o = !1;
      (n = e._zod).deferred ?? (n.deferred = []),
        e._zod.deferred.push(() => {
          let n = e._zod.parse,
            l = (s, u) => {
              let c;
              if (void 0 === i) {
                let t = (function e(t, n, i) {
                  var r, a;
                  let o = eL.get(t);
                  if (void 0 !== o) return 2 * !!o;
                  if (n.has(t)) return 2;
                  n.add(t);
                  let l = 0,
                    s = (t) => {
                      if (2 !== l && t?._zod) {
                        let r = e(t, n, i);
                        r > l && (l = r);
                      }
                    },
                    u = (e) => {
                      e > l && (l = e);
                    },
                    c = t._zod.def;
                  switch (c.type) {
                    case "object": {
                      let t = T(c);
                      u(
                        t
                          ? ((t, r) => {
                              let a = 0;
                              for (let o of Reflect.ownKeys(t)) {
                                let l = Object.getOwnPropertyDescriptor(t, o);
                                if (r && !l.enumerable) continue;
                                let s = l.get ? 1 : l.value?._zod ? e(l.value, n, i) : 0;
                                s > a && (a = s);
                              }
                              return a;
                            })(t, !0)
                          : 1,
                      ),
                        s(c.catchall);
                      break;
                    }
                    case "array":
                      s(c.element);
                      break;
                    case "tuple":
                      for (let e of c.items) s(e);
                      s(c.rest);
                      break;
                    case "record":
                    case "map":
                      s(c.keyType), s(c.valueType);
                      break;
                    case "set":
                      s(c.valueType);
                      break;
                    case "union":
                      for (let e of c.options) s(e);
                      break;
                    case "intersection":
                      s(c.left), s(c.right);
                      break;
                    case "optional":
                    case "nullable":
                    case "default":
                    case "prefault":
                    case "catch":
                    case "readonly":
                    case "nonoptional":
                    case "promise":
                    case "success":
                      s(c.innerType);
                      break;
                    case "pipe":
                      s(c.in), s(c.out);
                      break;
                    case "function":
                      s(c.input), s(c.output);
                      break;
                    case "lazy": {
                      let r = c._cachedInner ?? (i ? t._zod.innerType : void 0);
                      u(r ? e(r, n, !1) : 1);
                      break;
                    }
                    case "template_literal":
                    case "string":
                    case "number":
                    case "int":
                    case "boolean":
                    case "bigint":
                    case "symbol":
                    case "undefined":
                    case "null":
                    case "void":
                    case "never":
                    case "any":
                    case "unknown":
                    case "date":
                    case "nan":
                    case "enum":
                    case "literal":
                    case "file":
                    case "transform":
                    case "custom":
                      break;
                    default:
                      for (let e in c) {
                        let t = Object.getOwnPropertyDescriptor(c, e);
                        if (!t || t.get) continue;
                        let n = t.value;
                        if (n && "object" == typeof n) {
                          if (n._zod) s(n);
                          else if (Array.isArray(n)) for (let e of n) s(e);
                        }
                      }
                  }
                  return (n.delete(t), (r = t), 1 !== (a = l) && eL.set(r, 2 === a), a);
                })(e, new Set(), !1);
                if (0 === t) return ((e._zod.parse = n), e._zod.run === l && (e._zod.run = n), n(s, u));
                2 === t || o ? (i = !0) : (o = !0);
              }
              let d = s.value;
              if (!eU(d)) return n(s, u);
              let p = u[eF];
              if (
                (p ||
                  ((p = {
                    buckets: new WeakMap(),
                    backEdges: void 0,
                  }),
                  (u[eF] = p)),
                r === u)
              )
                c = a;
              else {
                var f;
                let t;
                (t = (f = p).buckets.get(e)) || ((t = new WeakMap()), f.buckets.set(e, t)), (c = t), (r = u), (a = c);
              }
              let h = c.get(d);
              if (h)
                return (
                  (s.value = h.value),
                  h.issues
                    ? h.issues.length && s.issues.push(...eJ(h.issues))
                    : ((s.memo = !0), p.backEdges ?? (p.backEdges = new WeakSet()), p.backEdges.add(h.value)),
                  s
                );
              t = c;
              let m = eK.length,
                v = n(s, u);
              t = void 0;
              let y = eK.length > m ? eK.pop() : void 0;
              return v instanceof Promise
                ? v.then((e) => (y && (y.issues = e.issues.length ? eJ(e.issues) : eR), e))
                : (y && (y.issues = v.issues.length ? eJ(v.issues) : eR), v);
            };
          (e._zod.parse = l), e._zod.run === n && (e._zod.run = l);
        });
    },
  },
  eB = /^[cC][0-9a-z]{6,}$/,
  eW = /^[0-9a-z]+$/,
  eH = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
  eV = /^[0-9a-vA-V]{20}$/,
  eG = /^[A-Za-z0-9]{27}$/,
  eX = /^[a-zA-Z0-9_-]{21}$/,
  eY = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  eQ = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  e0 = (e) =>
    e
      ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`)
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  e1 = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  e2 =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  e3 =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  e4 =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  e5 =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  e9 = /^https?$/,
  e6 = /^\+[1-9]\d{6,14}$/,
  e7 =
    "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
  e8 = RegExp(`^${e7}$`);
function te(e) {
  let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return "number" == typeof e.precision
    ? -1 === e.precision
      ? `${t}`
      : 0 === e.precision
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : e.seconds
      ? `${t}:[0-5]\\d(?:\\.\\d+)?`
      : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
let tt = /^[\s\S]{0,}$/,
  tn = /^-?\d+$/,
  ti = /^-?\d+(?:\.\d+)?$/,
  tr = /^(?:true|false)$/i,
  ta = /^[^A-Z]*$/,
  to = /^[^a-z]*$/,
  tl = em("$ZodCheck", (e, t) => {
    var n;
    e._zod ?? (e._zod = {}), (e._zod.def = t), (n = e._zod).onattach ?? (n.onattach = []);
  }),
  ts = (e) => {
    let t = e.value;
    return null != t && void 0 !== t.length;
  },
  tu = {
    number: "number",
    bigint: "bigint",
    object: "date",
  },
  tc = em("$ZodCheckLessThan", (e, t) => {
    tl.init(e, t);
    let n = tu[typeof t.value];
    e._zod.check = (i) => {
      (t.inclusive ? i.value <= t.value : i.value < t.value) ||
        i.issues.push({
          origin: tu[typeof i.value] ?? n,
          code: "too_big",
          maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
          input: i.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort,
        });
    };
  }),
  td = em("$ZodCheckGreaterThan", (e, t) => {
    tl.init(e, t);
    let n = tu[typeof t.value];
    e._zod.check = (i) => {
      (t.inclusive ? i.value >= t.value : i.value > t.value) ||
        i.issues.push({
          origin: tu[typeof i.value] ?? n,
          code: "too_small",
          minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
          input: i.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort,
        });
    };
  }),
  tp = em("$ZodCheckMultipleOf", (e, t) => {
    tl.init(e, t),
      (e._zod.check = (n) => {
        let i, r, a;
        if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
        ("bigint" == typeof n.value
          ? t.value !== BigInt(0) && n.value % t.value === BigInt(0)
          : 0 ==
            ((r = Math.round((i = n.value / t.value))),
            (a = 4 * Number.EPSILON * Math.max(Math.abs(i), 1)),
            Math.abs(i - r) < a ? 0 : i - r)) ||
          n.issues.push({
            origin: typeof n.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  tf = em("$ZodCheckNumberFormat", (e, t) => {
    tl.init(e, t), (t.format = t.format || "float64");
    let n = t.format?.includes("int"),
      i = n ? "int" : "number",
      [r, a] = B[t.format];
    e._zod.check = (o) => {
      let l = o.value;
      if (n) {
        if (!Number.isInteger(l))
          return void o.issues.push({
            expected: i,
            format: t.format,
            code: "invalid_type",
            continue: !1,
            input: l,
            inst: e,
          });
        if (!Number.isSafeInteger(l))
          return void (l > 0
            ? o.issues.push({
                input: l,
                code: "too_big",
                maximum: Number.MAX_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: i,
                inclusive: !0,
                continue: !t.abort,
              })
            : o.issues.push({
                input: l,
                code: "too_small",
                minimum: Number.MIN_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: i,
                inclusive: !0,
                continue: !t.abort,
              }));
      }
      l < r &&
        o.issues.push({
          origin: "number",
          input: l,
          code: "too_small",
          minimum: r,
          inclusive: !0,
          inst: e,
          continue: !t.abort,
        }),
        l > a &&
          o.issues.push({
            origin: "number",
            input: l,
            code: "too_big",
            maximum: a,
            inclusive: !0,
            inst: e,
            continue: !t.abort,
          });
    };
  }),
  th = em("$ZodCheckMaxLength", (e, t) => {
    var n;
    tl.init(e, t),
      (n = e._zod.def).when ?? (n.when = ts),
      (e._zod.check = (n) => {
        let i = n.value,
          r = i.length;
        if (("string" == typeof i && r > t.maximum ? er(i) : r) <= t.maximum) return;
        let a = ea(i);
        n.issues.push({
          origin: a,
          code: "too_big",
          maximum: t.maximum,
          inclusive: !0,
          input: i,
          inst: e,
          continue: !t.abort,
        });
      });
  }),
  tm = em("$ZodCheckMinLength", (e, t) => {
    var n;
    tl.init(e, t),
      (n = e._zod.def).when ?? (n.when = ts),
      (e._zod.check = (n) => {
        let i = n.value,
          r = i.length;
        if (("string" == typeof i && r >= t.minimum && r < 2 * t.minimum ? er(i) : r) >= t.minimum) return;
        let a = ea(i);
        n.issues.push({
          origin: a,
          code: "too_small",
          minimum: t.minimum,
          inclusive: !0,
          input: i,
          inst: e,
          continue: !t.abort,
        });
      });
  }),
  tv = em("$ZodCheckLengthEquals", (e, t) => {
    var n;
    tl.init(e, t),
      (n = e._zod.def).when ?? (n.when = ts),
      (e._zod.check = (n) => {
        let i = n.value,
          r = i.length,
          a = "string" == typeof i && r >= t.length && r <= 2 * t.length ? er(i) : r;
        if (a === t.length) return;
        let o = ea(i),
          l = a > t.length;
        n.issues.push({
          origin: o,
          ...(l
            ? {
                code: "too_big",
                maximum: t.length,
              }
            : {
                code: "too_small",
                minimum: t.length,
              }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      });
  }),
  ty = em("$ZodCheckStringFormat", (e, t) => {
    var n, i;
    tl.init(e, t),
      t.pattern
        ? ((n = e._zod).check ??
          (n.check = (n) => {
            (t.pattern.lastIndex = 0),
              t.pattern.test(n.value) ||
                n.issues.push({
                  origin: "string",
                  code: "invalid_format",
                  format: t.format,
                  input: n.value,
                  ...(t.pattern
                    ? {
                        pattern: t.pattern.toString(),
                      }
                    : {}),
                  inst: e,
                  continue: !t.abort,
                });
          }))
        : ((i = e._zod).check ?? (i.check = () => {}));
  }),
  tg = em("$ZodCheckRegex", (e, t) => {
    ty.init(e, t),
      (e._zod.check = (n) => {
        (t.pattern.lastIndex = 0),
          t.pattern.test(n.value) ||
            n.issues.push({
              origin: "string",
              code: "invalid_format",
              format: "regex",
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            });
      });
  }),
  t_ = em("$ZodCheckLowerCase", (e, t) => {
    t.pattern ?? (t.pattern = ta), ty.init(e, t);
  }),
  tb = em("$ZodCheckUpperCase", (e, t) => {
    t.pattern ?? (t.pattern = to), ty.init(e, t);
  }),
  tk = em("$ZodCheckIncludes", (e, t) => {
    tl.init(e, t);
    let n = J(t.includes),
      i = new RegExp("number" == typeof t.position ? `^.{${t.position},}${n}` : n);
    (t.pattern = i),
      (e._zod.check = (n) => {
        n.value.includes(t.includes, t.position) ||
          n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: t.includes,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  tw = em("$ZodCheckStartsWith", (e, t) => {
    tl.init(e, t);
    let n = RegExp(`^${J(t.prefix)}.*`);
    t.pattern ?? (t.pattern = n),
      (e._zod.check = (n) => {
        n.value.startsWith(t.prefix) ||
          n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  tO = em("$ZodCheckEndsWith", (e, t) => {
    tl.init(e, t);
    let n = RegExp(`.*${J(t.suffix)}$`);
    t.pattern ?? (t.pattern = n),
      (e._zod.check = (n) => {
        n.value.endsWith(t.suffix) ||
          n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  t$ = em("$ZodCheckOverwrite", (e, t) => {
    tl.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      });
  });
class tz {
  constructor(e = [], t = {}) {
    (this.content = []), (this.indent = 0), (this.args = e), (this.closed = t);
  }
  indented(e) {
    this.indent += 1;
    try {
      e(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(e) {
    if ("function" == typeof e) {
      e(this, {
        execution: "sync",
      }),
        e(this, {
          execution: "async",
        });
      return;
    }
    let t = e.split("\n").filter((e) => e),
      n = Math.min(...t.map((e) => e.length - e.trimStart().length));
    for (let e of t.map((e) => e.slice(n)).map((e) => " ".repeat(2 * this.indent) + e)) this.content.push(e);
  }
  compile() {
    let e = Function,
      t = this?.content ?? [""];
    return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(
      ...Object.values(this.closed),
    );
  }
}
let tS = {
    major: 4,
    minor: 6,
    patch: 7,
  },
  tx = em(
    "$ZodType",
    (e, t) => {
      var n;
      e ?? (e = {}), (e._zod.def = t), (e._zod.bag = e._zod.bag || {}), (e._zod.version = tS);
      let i = e._zod.def.checks,
        r = e._zod.traits.has("$ZodCheck") ? [e, ...(i ?? [])] : i?.length ? [...i] : [];
      for (let t of r) for (let n of t._zod.onattach) n(e);
      if (0 === r.length)
        (n = e._zod).deferred ?? (n.deferred = []),
          e._zod.deferred?.push(() => {
            e._zod.run = e._zod.parse;
          });
      else {
        let t = (t, n, i) => {
            let r;
            if (t.memo) return t;
            let a = X(t);
            for (let o of n) {
              if (o._zod.def.when) {
                if (
                  (function (e, t = 0) {
                    if (!0 === e.aborted) return !0;
                    for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
                    return !1;
                  })(t) ||
                  !o._zod.def.when(t)
                )
                  continue;
              } else if (a) continue;
              let n = t.issues.length,
                l = o._zod.check(t);
              if (l instanceof Promise && i?.async === !1) throw new ev();
              if (r || l instanceof Promise)
                r = (r ?? Promise.resolve()).then(async () => {
                  await l, t.issues.length !== n && (et(t.issues, n, e), a || (a = X(t, n)));
                });
              else {
                if (t.issues.length === n) continue;
                et(t.issues, n, e), a || (a = X(t, n));
              }
            }
            return r ? r.then(() => t) : t;
          },
          n = (n, i, a) => {
            if (X(n)) return ((n.aborted = !0), n);
            let o = t(i, r, a);
            if (o instanceof Promise) {
              if (!1 === a.async) throw new ev();
              return o.then((t) => e._zod.parse(t, a));
            }
            return e._zod.parse(o, a);
          };
        e._zod.run = (i, a) => {
          if (a.skipChecks) return e._zod.parse(i, a);
          if ("backward" === a.direction) {
            let t = e._zod.parse(
              {
                value: i.value,
                issues: [],
              },
              {
                ...a,
                skipChecks: !0,
              },
            );
            return t instanceof Promise ? t.then((e) => n(e, i, a)) : n(t, i, a);
          }
          let o = e._zod.parse(i, a);
          if (o instanceof Promise) {
            if (!1 === a.async) throw new ev();
            return o.then((e) => t(e, r, a));
          }
          return t(o, r, a);
        };
      }
    },
    {
      get "~standard"() {
        return es(this, "~standard", tj(this), !1);
      },
      set "~standard"(e) {
        es(this, "~standard", e);
      },
    },
  ),
  tP = (e, t) =>
    e.issues.length
      ? {
          issues: e.issues.map((e) => en(e, t, e_())),
        }
      : {
          value: e.value,
        };
function tj(e) {
  return {
    validate: (t) => {
      let n = {
        async: !1,
      };
      try {
        let i = e._zod.run(
          {
            value: t,
            issues: [],
          },
          n,
        );
        if (!(i instanceof Promise)) return tP(i, n);
      } catch (e) {}
      return (async function (e, t) {
        let n = {
          async: !0,
        };
        return tP(
          await e._zod.run(
            {
              value: t,
              issues: [],
            },
            n,
          ),
          n,
        );
      })(e, t);
    },
    vendor: "zod",
    version: 1,
  };
}
let tT = em("$ZodString", (e, t) => {
    tx.init(e, t),
      (e._zod.pattern = t.pattern ?? tt),
      (e._zod.parse = (n, i) => {
        if (t.coerce)
          try {
            n.value = String(n.value);
          } catch (e) {}
        return (
          "string" == typeof n.value ||
            n.issues.push({
              expected: "string",
              code: "invalid_type",
              input: n.value,
              inst: e,
            }),
          n
        );
      });
  }),
  tI = em("$ZodStringFormat", (e, t) => {
    ty.init(e, t), tT.init(e, t);
  }),
  tA = em("$ZodGUID", (e, t) => {
    t.pattern ?? (t.pattern = eQ), tI.init(e, t);
  }),
  tN = em("$ZodUUID", (e, t) => {
    if (t.version) {
      let e = {
        v1: 1,
        v2: 2,
        v3: 3,
        v4: 4,
        v5: 5,
        v6: 6,
        v7: 7,
        v8: 8,
      }[t.version];
      if (void 0 === e) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ?? (t.pattern = e0(e));
    } else t.pattern ?? (t.pattern = e0());
    tI.init(e, t);
  }),
  tE = em("$ZodEmail", (e, t) => {
    t.pattern ?? (t.pattern = e1), tI.init(e, t);
  });
function tC(e) {
  try {
    if ("u" > typeof URL && "function" == typeof URL.canParse) return URL.canParse(e);
    return (new URL(e), !0);
  } catch {
    return !1;
  }
}
let tD = /[\t\n\r]/g;
function tZ(e) {
  return e.replace(tD, "");
}
let tM = em("$ZodURL", (e, t) => {
    tI.init(e, t),
      (e._zod.check = (n) => {
        try {
          var i, r;
          let a = n.value.trim(),
            o =
              "normalize" in t || "hostname" in t || "protocol" in t
                ? (function (e, t) {
                    if (!t.normalize && t.protocol?.source === e9.source && !/^https?:\/\//i.test(e)) return 1;
                    try {
                      if ("u" > typeof URL) {
                        let t = URL;
                        if ("function" == typeof t.parse) return t.parse(e) ?? 2;
                      }
                      return new URL(e);
                    } catch {
                      return 2;
                    }
                  })(a, t)
                : tC(a) || 2;
          if (1 === o)
            return void n.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid URL format",
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
          if (2 === o)
            return void n.issues.push({
              code: "invalid_format",
              format: "url",
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
          if (!0 === o) {
            n.value = tZ(a);
            return;
          }
          t.hostname &&
            (((i = t.hostname).lastIndex = 0), !i.test(o.hostname)) &&
            n.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid hostname",
              pattern: t.hostname.source,
              input: n.value,
              inst: e,
              continue: !t.abort,
            }),
            t.protocol &&
              (((r = t.protocol).lastIndex = 0),
              !r.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol)) &&
              n.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid protocol",
                pattern: t.protocol.source,
                input: n.value,
                inst: e,
                continue: !t.abort,
              }),
            (n.value = t.normalize ? o.href : tZ(a));
          return;
        } catch (i) {
          n.issues.push({
            code: "invalid_format",
            format: "url",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      });
  }),
  tF = em("$ZodEmoji", (e, t) => {
    t.pattern ??
      (t.pattern = RegExp(
        "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$",
        "u",
      )),
      tI.init(e, t);
  }),
  tR = em("$ZodNanoID", (e, t) => {
    var n;
    if (void 0 !== t.length && (!Number.isInteger(t.length) || t.length < 1))
      throw Error(`Invalid nanoid length: ${t.length}`);
    t.pattern ?? (t.pattern = void 0 === t.length ? eX : ((n = t.length), RegExp(`^[a-zA-Z0-9_-]{${n}}$`))),
      tI.init(e, t);
  }),
  tU = em("$ZodCUID", (e, t) => {
    t.pattern ?? (t.pattern = eB), tI.init(e, t);
  }),
  tJ = em("$ZodCUID2", (e, t) => {
    t.pattern ?? (t.pattern = eW), tI.init(e, t);
  }),
  tL = em("$ZodULID", (e, t) => {
    t.pattern ?? (t.pattern = eH), tI.init(e, t);
  }),
  tK = em("$ZodXID", (e, t) => {
    t.pattern ?? (t.pattern = eV), tI.init(e, t);
  }),
  tq = em("$ZodKSUID", (e, t) => {
    t.pattern ?? (t.pattern = eG), tI.init(e, t);
  }),
  tB = em("$ZodISODateTime", (e, t) => {
    let n, i, r;
    t.pattern ??
      ((n = ["Z"]),
      t.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"),
      (i = `${te({
        precision: t.precision,
        seconds: !0,
      })}(?:${n.join("|")})`),
      (r = t.local
        ? `${i}|${te({
            precision: t.precision,
          })}`
        : i),
      (t.pattern = RegExp(`^${e7}T(?:${r})$`))),
      tI.init(e, t);
  }),
  tW = em("$ZodISODate", (e, t) => {
    t.pattern ?? (t.pattern = e8), tI.init(e, t);
  }),
  tH = em("$ZodISOTime", (e, t) => {
    t.pattern ?? (t.pattern = RegExp(`^${te(t)}$`)), tI.init(e, t);
  }),
  tV = em("$ZodISODuration", (e, t) => {
    t.pattern ?? (t.pattern = eY), tI.init(e, t);
  }),
  tG = em("$ZodIPv4", (e, t) => {
    t.pattern ?? (t.pattern = e2), tI.init(e, t);
  }),
  tX = /^[0-9a-fA-F:.]+$/;
function tY(e) {
  return !!tX.test(e) && tC(`http://[${e}]`);
}
let tQ = em("$ZodIPv6", (e, t) => {
    t.pattern ?? (t.pattern = e3),
      tI.init(e, t),
      (e._zod.check = (n) => {
        tY(n.value) ||
          n.issues.push({
            code: "invalid_format",
            format: "ipv6",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  t0 = em("$ZodCIDRv4", (e, t) => {
    t.pattern ?? (t.pattern = e4), tI.init(e, t);
  }),
  t1 = em("$ZodCIDRv6", (e, t) => {
    t.pattern ?? (t.pattern = e5),
      tI.init(e, t),
      (e._zod.check = (n) => {
        !(function (e) {
          let t = e.split("/");
          if (2 !== t.length) return !1;
          let [n, i] = t;
          if (!i) return !1;
          let r = Number(i);
          return `${r}` === i && !(r < 0) && !(r > 128) && tY(n);
        })(n.value) &&
          n.issues.push({
            code: "invalid_format",
            format: "cidrv6",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  });
function t2(e) {
  if ("" === e) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
let t3 = /^[0-9a-zA-Z+/]*={0,2}$/,
  t4 = em("$ZodBase64", (e, t) => {
    t.pattern ?? (t.pattern = t3),
      tI.init(e, t),
      (e._zod.check = (n) => {
        t2(n.value) ||
          n.issues.push({
            code: "invalid_format",
            format: "base64",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  t5 = /^[A-Za-z0-9_-]*$/,
  t9 = em("$ZodBase64URL", (e, t) => {
    t.pattern ?? (t.pattern = t5),
      tI.init(e, t),
      (e._zod.check = (n) => {
        !(function (e) {
          if (!t5.test(e)) return !1;
          let t = e.replace(/[-_]/g, (e) => ("-" === e ? "+" : "/"));
          return t2(t.padEnd(4 * Math.ceil(t.length / 4), "="));
        })(n.value) &&
          n.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  t6 = em("$ZodE164", (e, t) => {
    t.pattern ?? (t.pattern = e6), tI.init(e, t);
  }),
  t7 = em("$ZodJWT", (e, t) => {
    tI.init(e, t),
      (e._zod.check = (n) => {
        !(function (e, t = null) {
          try {
            let n = e.split(".");
            if (3 !== n.length) return !1;
            let [i] = n;
            if (!i) return !1;
            let r = JSON.parse(atob(i));
            if (("typ" in r && r?.typ !== "JWT") || !r.alg || (t && (!("alg" in r) || r.alg !== t))) return !1;
            return !0;
          } catch {
            return !1;
          }
        })(n.value, t.alg) &&
          n.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      });
  }),
  t8 = em("$ZodNumber", (e, t) => {
    tx.init(e, t),
      (e._zod.pattern = ti),
      (e._zod.parse = (n, i) => {
        if (t.coerce)
          try {
            n.value = Number(n.value);
          } catch (e) {}
        let r = n.value;
        if ("number" == typeof r && !Number.isNaN(r) && Number.isFinite(r)) return n;
        let a = "number" == typeof r ? (Number.isNaN(r) ? "NaN" : Number.isFinite(r) ? void 0 : String(r)) : void 0;
        return (
          n.issues.push({
            expected: "number",
            code: "invalid_type",
            input: r,
            inst: e,
            ...(a
              ? {
                  received: a,
                }
              : {}),
          }),
          n
        );
      });
  }),
  ne = em("$ZodNumberFormat", (e, t) => {
    tf.init(e, t), t8.init(e, t);
  }),
  nt = em("$ZodBoolean", (e, t) => {
    tx.init(e, t),
      (e._zod.pattern = tr),
      (e._zod.parse = (n, i) => {
        if (t.coerce)
          try {
            n.value = !!n.value;
          } catch (e) {}
        let r = n.value;
        return (
          "boolean" == typeof r ||
            n.issues.push({
              expected: "boolean",
              code: "invalid_type",
              input: r,
              inst: e,
            }),
          n
        );
      });
  }),
  nn = em("$ZodUnknown", (e, t) => {
    tx.init(e, t), (e._zod.parse = (e) => e);
  }),
  ni = em("$ZodNever", (e, t) => {
    tx.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: "never",
          code: "invalid_type",
          input: t.value,
          inst: e,
        }),
        t
      ));
  }),
  nr = (e) => (Array.isArray(e) ? e.length : -1);
function na(e, t, n) {
  e.issues.length && t.issues.push(...Y(n, e.issues)), (t.value[n] = e.value);
}
let no = em("$ZodArray", (e, t) => {
  tx.init(e, t);
  let n = eg.memoizer;
  n?.attach(e),
    (e._zod.parse = (i, r) => {
      let a = i.value;
      if (!Array.isArray(a))
        return (
          i.issues.push({
            expected: "array",
            code: "invalid_type",
            input: a,
            inst: e,
          }),
          i
        );
      i.value = n ? n.alloc(e, i, Array(a.length), r) : Array(a.length);
      let o = [],
        l = r?.abortEarly;
      for (let e = 0; e < a.length; e++) {
        let n = a[e],
          s = t.element._zod.run(
            {
              value: n,
              issues: [],
            },
            r,
          );
        if (s instanceof Promise) o.push(s.then((t) => na(t, i, e)));
        else if ((na(s, i, e), l && 0 !== s.issues.length && X(s))) break;
      }
      return o.length ? Promise.all(o).then(() => i) : i;
    }),
    (function (e, t) {
      let n = ee(e._zod.def.checks);
      if (!n.length) return;
      let i = Math.min(...n.map((e) => e[0])),
        r = e._zod.parse;
      e._zod.parse = (n, a) => {
        let o = t(n.value);
        if (o > i && !a?.skipChecks && a?.direction !== "backward") {
          for (let [t, i] of ee(e._zod.def.checks))
            if (o > t && i._zod.def.when(n)) {
              let t = n.issues.length;
              return (i._zod.check(n), (n.issues[t].continue = !1), et(n.issues, t, e), n);
            }
        }
        return r(n, a);
      };
    })(e, nr);
});
function nl(e, t, n, i, r, a) {
  let o = n in i,
    l = "optional" === a;
  if (o || !l || "optional" !== r) {
    if (e.issues.length) {
      if (void 0 !== r && l && !o) return;
      t.issues.push(...Y(n, e.issues));
    }
    if (!o && void 0 === r) {
      e.issues.length ||
        t.issues.push({
          code: "invalid_type",
          expected: "nonoptional",
          input: void 0,
          path: [n],
        });
      return;
    }
    void 0 === e.value ? (o || ("defaulted" === r && !l)) && (t.value[n] = void 0) : (t.value[n] = e.value);
  }
}
let ns = [];
function nu(e) {
  var t;
  let n = Object.keys(e.shape),
    i = Object.getOwnPropertySymbols(e.shape),
    r = i.length ? i : ns,
    a = r.length ? [...n, ...r] : n;
  for (let t of a)
    if (!e.shape?.[t]?._zod?.traits?.has("$ZodType"))
      throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
  let o = Object.keys((t = e.shape)).filter((e) => void 0 !== t[e]._zod.optin && "optional" === t[e]._zod.optout);
  return {
    ...e,
    allKeys: a,
    symbolKeys: r,
    keySet: new Set(n),
    numKeys: n.length,
    optionalKeys: new Set(o),
  };
}
function nc(e, t, n, i, r, a, o) {
  let l = [],
    s = r.keySet,
    u = r.catchall._zod,
    c = u.def.type,
    d = u.optin,
    p = u.optout,
    f = 0;
  for (let r in t) {
    if (o && n.issues.length !== f) {
      if (X(n, f)) break;
      f = n.issues.length;
    }
    if (s.has(r)) continue;
    if ("__proto__" === r) {
      "never" === c && l.push(r);
      continue;
    }
    if ("never" === c) {
      l.push(r);
      continue;
    }
    let a = u.run(
      {
        value: t[r],
        issues: [],
      },
      i,
    );
    a instanceof Promise ? e.push(a.then((e) => nl(e, n, r, t, d, p))) : nl(a, n, r, t, d, p);
  }
  return (l.length &&
    n.issues.push({
      code: "unrecognized_keys",
      keys: l,
      input: t,
      inst: a,
      continue: !0,
    }),
  e.length)
    ? Promise.all(e).then(() => n)
    : n;
}
let nd = em("$ZodObject", (e, t) => {
    let n;
    tx.init(e, t);
    let i = Object.getOwnPropertyDescriptor(t, "shape"),
      r = i?.get ? i.get.raw : (t.shape ?? {});
    if (r) {
      let e = () => {
        let n = {
          ...r,
        };
        return (
          Object.defineProperty(t, "shape", {
            value: n,
          }),
          (e.raw = n),
          n
        );
      };
      (e.raw = r),
        Object.defineProperty(t, "shape", {
          get: e,
        });
    }
    let a = new x(() => nu(t));
    ep(e, "propValues", (e) => {
      let t = e.def.shape,
        n = {};
      for (let e in t) {
        let i = t[e]._zod;
        if (i.values) {
          for (let t of (Object.prototype.hasOwnProperty.call(n, e) || j(n, e, new Set()), i.values)) n[e].add(t);
          void 0 !== i.optin && n[e].add(void 0);
        }
      }
      return n;
    });
    let o = t.catchall,
      l = eg.memoizer;
    l?.attach(e),
      (e._zod.parse = (t, i) => {
        n ?? (n = a.value);
        let r = t.value;
        if (!Z(r))
          return (
            t.issues.push({
              expected: "object",
              code: "invalid_type",
              input: r,
              inst: e,
            }),
            t
          );
        t.value = l ? l.alloc(e, t, {}, i) : {};
        let s = [],
          u = n.shape,
          c = i?.abortEarly,
          d = t.issues.length;
        for (let e of n.allKeys) {
          if (c && t.issues.length !== d) {
            if (X(t, d)) break;
            d = t.issues.length;
          }
          if ("__proto__" === e) continue;
          let n = u[e],
            a = n._zod.optin,
            o = n._zod.optout,
            l = n._zod.run(
              {
                value: r[e],
                issues: [],
              },
              i,
            );
          l instanceof Promise ? s.push(l.then((n) => nl(n, t, e, r, a, o))) : nl(l, t, e, r, a, o);
        }
        return o ? nc(s, r, t, i, a.value, e, !0 === c) : s.length ? Promise.all(s).then(() => t) : t;
      });
  }),
  np = em("$ZodObjectJIT", (e, t) => {
    let n, i;
    nd.init(e, t);
    let r = e._zod.parse,
      a = new x(() => nu(t)),
      o = eg.memoizer,
      l = !eg.jitless,
      s = l && M.value,
      u = t.catchall;
    e._zod.parse = (c, d) => {
      i ?? (i = a.value);
      let p = c.value;
      return Z(p)
        ? l && s && d?.async === !1 && !0 !== d.jitless
          ? (n ||
              (n = ((t) => {
                let n = a.value,
                  i = n.symbolKeys,
                  r = new tz(["payload", "ctx"], {
                    shape: t,
                    inst: e,
                    memo: o,
                    syms: i,
                  }),
                  l = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
                  s = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
                r.write("const input = payload.value;");
                let u = Object.create(null),
                  c = 0;
                for (let e of n.allKeys) u[e] = `key_${c++}`;
                for (let e of (r.write(
                  o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};",
                ),
                n.allKeys)) {
                  if ("__proto__" === e) continue;
                  let n = u[e],
                    a = "symbol" == typeof e ? `syms[${i.indexOf(e)}]` : JSON.stringify(e),
                    o = `${a} in input`,
                    c = t[e],
                    d = c?._zod?.optin,
                    p = void 0 !== d,
                    f = c?._zod?.optout === "optional";
                  if ((r.write(`const ${n} = ${l(a)};`), p && f)) {
                    let e = "optional" === d ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
                    r.write(`
        const ${n}_present = ${o};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${s(n, a)}
          }

          if (${e}) {
            newResult[${a}] = ${n}.value;
          }
        }

      `);
                  } else
                    p
                      ? (r.write(`
        if (${n}.issues.length) {${s(n, a)}
        }
      `),
                        "defaulted" === d
                          ? r.write(`newResult[${a}] = ${n}.value;`)
                          : r.write(`
        if (${n}.value !== undefined || ${o}) {
          newResult[${a}] = ${n}.value;
        }
      `))
                      : r.write(`
        const ${n}_present = ${o};
        if (${n}.issues.length) {${s(n, a)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${a}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${a}] = ${n}.value;
        }

      `);
                }
                return (r.write("payload.value = newResult;"), r.write("return payload;"), r.compile());
              })(t.shape)),
            (c = n(c, d)),
            u)
            ? nc([], p, c, d, i, e, d?.abortEarly === !0)
            : c
          : r(c, d)
        : (c.issues.push({
            expected: "object",
            code: "invalid_type",
            input: p,
            inst: e,
          }),
          c);
    };
  });
function nf(e, t, n, i) {
  for (let n of e) if (0 === n.issues.length) return ((t.value = n.value), t);
  let r = e.filter((e) => !X(e));
  return 1 === r.length
    ? ((t.value = r[0].value), r[0])
    : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => en(e, i, e_()))),
      }),
      t);
}
let nh = em("$ZodUnion", (e, t) => {
    tx.init(e, t),
      ep(e, "optin", (e) =>
        e.def.options.some((e) => "defaulted" === e._zod.optin)
          ? "defaulted"
          : e.def.options.some((e) => void 0 !== e._zod.optin)
            ? "optional"
            : void 0,
      ),
      ep(e, "optout", (e) => (e.def.options.some((e) => "optional" === e._zod.optout) ? "optional" : void 0)),
      ep(e, "values", (e) => {
        if (e.def.options.every((e) => e._zod.values))
          return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
      }),
      ep(e, "pattern", (e) => {
        if (e.def.options.every((e) => e._zod.pattern)) {
          let t = e.def.options.map((e) => e._zod.pattern);
          return RegExp(`^(${t.map((e) => P(e.source)).join("|")})$`);
        }
      });
    let n = 1 === t.options.length ? t.options[0]._zod.run : null;
    e._zod.parse = (i, r) => {
      if (n) return n(i, r);
      let a = !1,
        o = [];
      for (let e of t.options) {
        let t = e._zod.run(
          {
            value: i.value,
            issues: [],
          },
          r,
        );
        if (t instanceof Promise) o.push(t), (a = !0);
        else {
          if (0 === t.issues.length) return t;
          o.push(t);
        }
      }
      return a ? Promise.all(o).then((t) => nf(t, i, e, r)) : nf(o, i, e, r);
    };
  }),
  nm = em("$ZodIntersection", (e, t) => {
    tx.init(e, t),
      (e._zod.parse = (e, n) => {
        let i = e.value,
          r = t.left._zod.run(
            {
              value: i,
              issues: [],
            },
            n,
          ),
          a = t.right._zod.run(
            {
              value: i,
              issues: [],
            },
            n,
          );
        return r instanceof Promise || a instanceof Promise
          ? Promise.all([r, a]).then(([t, n]) => nv(e, t, n))
          : nv(e, r, a);
      });
  });
function nv(e, t, n) {
  let i,
    r = new Map(),
    a = new Map(),
    o = (e, t) => {
      let n;
      if ("unrecognized_keys" !== e.code || e.path?.length)
        if ("invalid_key" !== e.code || "record" !== e.origin || e.path?.length !== 1) return !1;
        else {
          let t = String(e.path[0]);
          a.has(t) || a.set(t, e), (n = [t]);
        }
      else i ?? (i = e), (n = e.keys);
      for (let e of n) r.has(e) || r.set(e, {}), (r.get(e)[t] = !0);
      return !0;
    };
  for (let n of t.issues) o(n, "l") || e.issues.push(n);
  for (let t of n.issues) o(t, "r") || e.issues.push(t);
  let l = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if (l.length) {
    let t = i ? l.filter((e) => i.keys.includes(e)) : [];
    for (let n of (t.length &&
      e.issues.push({
        ...i,
        keys: t,
      }),
    l))
      !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
  }
  let s = (function e(t, n) {
    if (t === n || (t instanceof Date && n instanceof Date && +t == +n))
      return {
        valid: !0,
        data: t,
      };
    if (F(t) && F(n)) {
      let i = Object.keys(n),
        r = Object.keys(t).filter((e) => -1 !== i.indexOf(e)),
        a = {
          ...t,
          ...n,
        };
      for (let i of (Object.prototype.hasOwnProperty.call(a, "__proto__") && delete a.__proto__, r)) {
        if ("__proto__" === i) continue;
        let r = e(t[i], n[i]);
        if (!r.valid)
          return {
            valid: !1,
            mergeErrorPath: [i, ...r.mergeErrorPath],
          };
        a[i] = r.data;
      }
      return {
        valid: !0,
        data: a,
      };
    }
    if (Array.isArray(t) && Array.isArray(n)) {
      if (t.length !== n.length)
        return {
          valid: !1,
          mergeErrorPath: [],
        };
      let i = [];
      for (let r = 0; r < t.length; r++) {
        let a = e(t[r], n[r]);
        if (!a.valid)
          return {
            valid: !1,
            mergeErrorPath: [r, ...a.mergeErrorPath],
          };
        i.push(a.data);
      }
      return {
        valid: !0,
        data: i,
      };
    }
    return {
      valid: !1,
      mergeErrorPath: [],
    };
  })(t.value, n.value);
  if (!s.valid) {
    if (X(e)) return e;
    throw Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`);
  }
  return ((e.value = s.data), e);
}
let ny = em("$ZodRecord", (e, t) => {
    tx.init(e, t);
    let n = eg.memoizer;
    n?.attach(e),
      (e._zod.parse = (i, r) => {
        let a = i.value;
        if (!F(a))
          return (
            i.issues.push({
              expected: "record",
              code: "invalid_type",
              input: a,
              inst: e,
            }),
            i
          );
        let o = [],
          l = t.keyType._zod.values;
        if (l && !t.partial) {
          let s;
          i.value = n ? n.alloc(e, i, {}, r) : {};
          let u = new Set();
          for (let n of l)
            if ("string" == typeof n || "number" == typeof n || "symbol" == typeof n) {
              if ((u.add("number" == typeof n ? n.toString() : n), "__proto__" === n)) continue;
              let l = t.keyType._zod.run(
                {
                  value: n,
                  issues: [],
                },
                r,
              );
              if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
              if (l.issues.length) {
                i.issues.push({
                  code: "invalid_key",
                  origin: "record",
                  issues: l.issues.map((e) => en(e, r, e_())),
                  input: n,
                  path: [n],
                  inst: e,
                });
                continue;
              }
              let s = l.value;
              if ("__proto__" === s) continue;
              let c = t.valueType._zod.run(
                {
                  value: a[n],
                  issues: [],
                },
                r,
              );
              c instanceof Promise
                ? o.push(
                    c.then((e) => {
                      e.issues.length && i.issues.push(...Y(n, e.issues)), (i.value[s] = e.value);
                    }),
                  )
                : (c.issues.length && i.issues.push(...Y(n, c.issues)), (i.value[s] = c.value));
            }
          for (let e in a)
            if (!u.has(e))
              if ("loose" === t.mode) {
                if ("__proto__" === e) continue;
                i.value[e] = a[e];
              } else (s = s ?? []).push(e);
          s &&
            s.length > 0 &&
            i.issues.push({
              code: "unrecognized_keys",
              input: a,
              inst: e,
              keys: s,
              continue: !0,
            });
        } else {
          let s;
          for (let u of ((i.value = n ? n.alloc(e, i, {}, r) : {}), Reflect.ownKeys(a))) {
            if ("__proto__" === u || !Object.prototype.propertyIsEnumerable.call(a, u)) continue;
            let n = t.keyType._zod.run(
              {
                value: u,
                issues: [],
              },
              r,
            );
            if (n instanceof Promise) throw Error("Async schemas not supported in object keys currently");
            if ("string" == typeof u && ti.test(u) && n.issues.length) {
              let e = t.keyType._zod.run(
                {
                  value: Number(u),
                  issues: [],
                },
                r,
              );
              if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
              0 === e.issues.length && (n = e);
            }
            if (n.issues.length) {
              "loose" === t.mode
                ? (i.value[u] = a[u])
                : l
                  ? (s = s ?? []).push(u)
                  : i.issues.push({
                      code: "invalid_key",
                      origin: "record",
                      issues: n.issues.map((e) => en(e, r, e_())),
                      input: u,
                      path: [u],
                      inst: e,
                    });
              continue;
            }
            let c = n.value;
            if ("__proto__" === c) continue;
            let d = t.valueType._zod.run(
              {
                value: a[u],
                issues: [],
              },
              r,
            );
            d instanceof Promise
              ? o.push(
                  d.then((e) => {
                    e.issues.length && i.issues.push(...Y(u, e.issues)), (i.value[c] = e.value);
                  }),
                )
              : (d.issues.length && i.issues.push(...Y(u, d.issues)), (i.value[c] = d.value));
          }
          s &&
            s.length > 0 &&
            i.issues.push({
              code: "unrecognized_keys",
              input: a,
              inst: e,
              keys: s,
              continue: !0,
            });
        }
        return o.length ? Promise.all(o).then(() => i) : i;
      });
  }),
  ng = em("$ZodEnum", (e, t) => {
    tx.init(e, t);
    let n = $(t.entries),
      i = new Set(n);
    (e._zod.values = i),
      ep(e, "pattern", (e) => {
        let t = $(e.def.entries).filter((e) => U.has(typeof e));
        return new RegExp(t.length ? `^(${t.map((e) => J(e.toString())).join("|")})$` : "^[^\\s\\S]$");
      }),
      (e._zod.parse = (t, r) => {
        let a = t.value;
        return (
          i.has(a) ||
            t.issues.push({
              code: "invalid_value",
              values: n,
              input: a,
              inst: e,
            }),
          t
        );
      });
  }),
  n_ = em("$ZodTransform", (e, t) => {
    tx.init(e, t),
      (e._zod.optin = "optional"),
      eg.memoizer?.guard(e),
      (e._zod.parse = (n, i) => {
        if ("backward" === i.direction) throw new ey(e.constructor.name);
        let r = t.transform(n.value, n);
        if (i.async) return (r instanceof Promise ? r : Promise.resolve(r)).then((e) => ((n.value = e), n));
        if (r instanceof Promise) throw new ev();
        return ((n.value = r), n);
      });
  });
function nb(e, t) {
  return ((e.value = t.issues.length ? void 0 : t.value), e);
}
let nk = em("$ZodOptional", (e, t) => {
    tx.init(e, t),
      ep(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
      (e._zod.optout = "optional"),
      ep(e, "values", (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t, void 0]) : void 0;
      }),
      ep(e, "pattern", (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${P(t.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (void 0 === e.value) {
          if ("defaulted" !== t.innerType._zod.optin) return e;
          let i = t.innerType._zod.run(
            {
              value: e.value,
              issues: [],
            },
            n,
          );
          return i instanceof Promise ? i.then((t) => nb(e, t)) : nb(e, i);
        }
        return t.innerType._zod.run(e, n);
      });
  }),
  nw = em("$ZodExactOptional", (e, t) => {
    nk.init(e, t),
      ep(e, "values", (e) => e.def.innerType._zod.values),
      ep(e, "pattern", (e) => e.def.innerType._zod.pattern),
      (e._zod.parse = (e, n) => t.innerType._zod.run(e, n));
  }),
  nO = em("$ZodNullable", (e, t) => {
    tx.init(e, t),
      ep(e, "optin", (e) => e.def.innerType._zod.optin),
      ep(e, "optout", (e) => e.def.innerType._zod.optout),
      ep(e, "pattern", (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${P(t.source)}|null)$`) : void 0;
      }),
      ep(e, "values", (e) => (e.def.innerType._zod.values ? new Set([...e.def.innerType._zod.values, null]) : void 0)),
      (e._zod.parse = (e, n) => (null === e.value ? e : t.innerType._zod.run(e, n)));
  }),
  n$ = em("$ZodDefault", (e, t) => {
    tx.init(e, t),
      (e._zod.optin = "defaulted"),
      ep(e, "values", (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if ("backward" === n.direction) return t.innerType._zod.run(e, n);
        if (void 0 === e.value) return ((e.value = t.defaultValue), e);
        let i = t.innerType._zod.run(e, n);
        return i instanceof Promise ? i.then((e) => nz(e, t)) : nz(i, t);
      });
  });
function nz(e, t) {
  return (void 0 === e.value && (e.value = t.defaultValue), e);
}
let nS = em("$ZodPrefault", (e, t) => {
    tx.init(e, t),
      (e._zod.optin = "defaulted"),
      ep(e, "values", (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        "backward" === n.direction || (void 0 === e.value && (e.value = t.defaultValue)), t.innerType._zod.run(e, n)
      ));
  }),
  nx = em("$ZodNonOptional", (e, t) => {
    tx.init(e, t),
      ep(e, "values", (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t].filter((e) => void 0 !== e)) : void 0;
      }),
      (e._zod.parse = (n, i) => {
        let r = t.innerType._zod.run(n, i);
        return r instanceof Promise ? r.then((t) => nP(t, e)) : nP(r, e);
      });
  });
function nP(e, t) {
  return (
    e.issues.length ||
      void 0 !== e.value ||
      e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: t,
      }),
    e
  );
}
function nj(e, t, n, i) {
  return (
    t.issues.length
      ? (e.value = n.catchValue({
          ...t,
          value: e.value,
          error: {
            issues: t.issues.map((e) => en(e, i, e_())),
          },
          input: e.value,
        }))
      : ((e.value = t.value), t.memo && (e.memo = !0)),
    e
  );
}
let nT = em("$ZodCatch", (e, t) => {
    tx.init(e, t),
      ep(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
      ep(e, "optout", (e) => e.def.innerType._zod.optout),
      ep(e, "values", (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if ("backward" === n.direction) return t.innerType._zod.run(e, n);
        let i = t.innerType._zod.run(
          {
            value: e.value,
            issues: [],
          },
          n,
        );
        return i instanceof Promise ? i.then((i) => nj(e, i, t, n)) : nj(e, i, t, n);
      });
  }),
  nI = em("$ZodPipe", (e, t) => {
    tx.init(e, t),
      ep(e, "values", (e) => e.def.in._zod.values),
      ep(e, "optin", (e) => e.def.in._zod.optin),
      ep(e, "optout", (e) => e.def.out._zod.optout),
      ep(e, "propValues", (e) => e.def.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if ("backward" === n.direction) {
          let i = t.out._zod.run(e, n);
          return i instanceof Promise ? i.then((e) => nA(e, t.in, n)) : nA(i, t.in, n);
        }
        let i = t.in._zod.run(e, n);
        return i instanceof Promise ? i.then((e) => nA(e, t.out, n)) : nA(i, t.out, n);
      });
  });
function nA(e, t, n) {
  return e.issues.some((e) => "unrecognized_keys" !== e.code)
    ? ((e.aborted = !0), e)
    : t._zod.run(
        {
          value: e.value,
          issues: e.issues,
        },
        n,
      );
}
let nN = em("$ZodReadonly", (e, t) => {
  tx.init(e, t),
    ep(e, "propValues", (e) => e.def.innerType._zod.propValues),
    ep(e, "values", (e) => e.def.innerType._zod.values),
    ep(e, "optin", (e) => e.def.innerType?._zod?.optin),
    ep(e, "optout", (e) => e.def.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if ("backward" === n.direction) return t.innerType._zod.run(e, n);
      let i = t.innerType._zod.run(e, n);
      return i instanceof Promise ? i.then(nE) : nE(i);
    });
});
function nE(e) {
  return (e.memo || (e.value = Object.freeze(e.value)), e);
}
let nC = em("$ZodCustom", (e, t) => {
  tl.init(e, t),
    tx.init(e, t),
    (e._zod.parse = (e, t) => e),
    (e._zod.check = (n) => {
      let i = n.value,
        r = t.fn(i);
      if (r instanceof Promise) return r.then((t) => nD(t, n, i, e));
      nD(r, n, i, e);
    });
});
function nD(e, t, n, i) {
  if (!e) {
    let e = {
      code: "custom",
      input: n,
      inst: i,
      path: [...(i._zod.def.path ?? [])],
      continue: !i._zod.def.abort,
    };
    i._zod.def.params && (e.params = i._zod.def.params), t.issues.push(el(e));
  }
}
(m = globalThis).__zod_globalRegistry ??
  (m.__zod_globalRegistry = new (class e {
    constructor() {
      (this._map = new WeakMap()), (this._idmap = new Map());
    }
    add(e, ...t) {
      let n = t[0];
      return (this._map.set(e, n), n && "object" == typeof n && "id" in n && this._idmap.set(n.id, e), this);
    }
    clear() {
      return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
    }
    remove(e) {
      let t = this._map.get(e);
      return (t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this);
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = {
          ...(this.get(t) ?? {}),
        };
        delete n.id;
        let i = {
          ...n,
          ...this._map.get(e),
        };
        return Object.keys(i).length ? i : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  })());
let nZ = globalThis.__zod_globalRegistry;
function nM(e) {
  return (e.checks && (e.checks = [...e.checks]), e);
}
function nF(e, t) {
  return new tc({
    check: "less_than",
    ...K(t),
    value: e,
    inclusive: !1,
  });
}
function nR(e, t) {
  return new tc({
    check: "less_than",
    ...K(t),
    value: e,
    inclusive: !0,
  });
}
function nU(e, t) {
  return new td({
    check: "greater_than",
    ...K(t),
    value: e,
    inclusive: !1,
  });
}
function nJ(e, t) {
  return new td({
    check: "greater_than",
    ...K(t),
    value: e,
    inclusive: !0,
  });
}
function nL(e, t) {
  return new tp({
    check: "multiple_of",
    ...K(t),
    value: e,
  });
}
function nK(e, t) {
  return new th({
    check: "max_length",
    ...K(t),
    maximum: e,
  });
}
function nq(e, t) {
  return new tm({
    check: "min_length",
    ...K(t),
    minimum: e,
  });
}
function nB(e, t) {
  return new tv({
    check: "length_equals",
    ...K(t),
    length: e,
  });
}
function nW(e) {
  return new t$({
    check: "overwrite",
    tx: e,
  });
}
function nH(e, ...t) {
  for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && j(e, t, n[t]);
  return e;
}
function nV(e) {
  let t = e?.target ?? "draft-2020-12";
  return (
    "draft-4" === t && (t = "draft-04"),
    "draft-7" === t && (t = "draft-07"),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? nZ,
      target: t,
      unrepresentable: e?.unrepresentable ?? "throw",
      override: e?.override ?? (() => {}),
      io: e?.io ?? "output",
      counter: 0,
      seen: new Map(),
      sharedDefsExtractedFor: void 0,
      sharedEmitDoneFor: void 0,
      cycles: e?.cycles ?? "ref",
      reused: e?.reused ?? "inline",
      intersections: [],
      deferred: [],
      external: e?.external ?? void 0,
    }
  );
}
function nG(e, t, n, i, r) {
  let a =
    "function" == typeof t.unrepresentable
      ? t.unrepresentable({
          zodSchema: e,
          path: i.path,
          message: r,
        })
      : t.unrepresentable;
  if ("any" === a) return !1;
  if (void 0 === a || "throw" === a) throw Error(r);
  return (Object.assign(n, a), !0);
}
function nX(
  e,
  t,
  n = {
    path: [],
    schemaPath: [],
  },
) {
  var i;
  let r = e._zod.def,
    a = t.seen.get(e);
  if (a) return (a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema);
  let o = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: n.path,
  };
  t.seen.set(e, o), (t.sharedDefsExtractedFor = void 0), (t.sharedEmitDoneFor = void 0);
  let l = e._zod.toJSONSchema?.();
  if (l) o.schema = l;
  else {
    let i = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path,
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, i);
    else {
      let n = o.schema,
        a = t.processors[r.type];
      if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);
      a(e, t, n, i);
    }
    let a = e._zod.parent;
    a && (o.ref || (o.ref = a), nX(a, t, i), (t.seen.get(a).isParent = !0));
  }
  let s = t.metadataRegistry.get(e);
  return (
    s && nH(o.schema, s),
    "input" === t.io &&
      (function e(t, n) {
        let i = n ?? {
          seen: new Set(),
        };
        if (i.seen.has(t)) return !1;
        i.seen.add(t);
        let r = t._zod.def;
        if ("transform" === r.type) return !0;
        if ("array" === r.type) return e(r.element, i);
        if ("set" === r.type) return e(r.valueType, i);
        if ("lazy" === r.type) return e(r.getter(), i);
        if (
          "promise" === r.type ||
          "optional" === r.type ||
          "nonoptional" === r.type ||
          "nullable" === r.type ||
          "readonly" === r.type ||
          "default" === r.type ||
          "prefault" === r.type ||
          "catch" === r.type
        )
          return e(r.innerType, i);
        if ("intersection" === r.type) return e(r.left, i) || e(r.right, i);
        if ("record" === r.type || "map" === r.type) return e(r.keyType, i) || e(r.valueType, i);
        if ("pipe" === r.type) return !!t._zod.traits.has("$ZodCodec") || e(r.in, i) || e(r.out, i);
        if ("object" === r.type) {
          for (let t in r.shape) if (e(r.shape[t], i)) return !0;
          return !1;
        }
        if ("union" === r.type) {
          for (let t of r.options) if (e(t, i)) return !0;
          return !1;
        }
        if ("tuple" === r.type) {
          for (let t of r.items) if (e(t, i)) return !0;
          if (r.rest && e(r.rest, i)) return !0;
        }
        return !1;
      })(e) &&
      (delete o.schema.examples, delete o.schema.default),
    "input" === t.io && "_prefault" in o.schema && ((i = o.schema).default ?? (i.default = o.schema._prefault)),
    delete o.schema._prefault,
    t.seen.get(e).schema
  );
}
function nY(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function nQ(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  let i = new Map();
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = i.get(n);
      if (e && e !== t[0])
        throw Error(
          `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
        );
      i.set(n, t[0]);
    }
  }
  let r = (t) => {
    if (t[1].schema.$ref) return;
    let i = t[1],
      { ref: r, defId: a } = ((t) => {
        let i = "draft-2020-12" === e.target ? "$defs" : "definitions";
        if (e.external) {
          let n = e.external.registry.get(t[0])?.id,
            r = e.external.uri ?? ((e) => e);
          if (n)
            return {
              ref: r(n),
            };
          let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
          return (
            (t[1].defId = a),
            {
              defId: a,
              ref: `${r("__shared")}#/${i}/${nY(a)}`,
            }
          );
        }
        let r = `#/${i}/`;
        if (t[1] === n && !t[1].schema.id)
          return {
            ref: "#",
          };
        let a = t[1].schema.id ?? `__schema${e.counter++}`;
        return {
          defId: a,
          ref: r + nY(a),
        };
      })(t);
    (i.def = {
      ...i.schema,
    }),
      a && (i.defId = a);
    let o = i.schema;
    for (let e in o) delete o[e];
    o.$ref = r;
  };
  if ("throw" === e.cycles)
    for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle)
        throw Error(
          `Cycle detected: #/${e.cycle?.join("/")}/<root>\n\nSet the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`,
        );
    }
  for (let n of e.seen.entries()) {
    let i = n[1];
    if (t === n[0]) {
      r(n);
      continue;
    }
    if (e.external) {
      let i = e.external.registry.get(n[0])?.id;
      if (t !== n[0] && i) {
        r(n);
        continue;
      }
    }
    if (e.metadataRegistry.get(n[0])?.id || i.cycle) {
      r(n);
      continue;
    }
    i.count > 1 && "ref" === e.reused && r(n);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
let n0 = new Set(["type", "properties", "required", "additionalProperties"]),
  n1 = ["oneOf", "anyOf"];
function n2(e) {
  let t = e.additionalProperties;
  return void 0 === t || !1 === t || "object" != typeof t || null === t ? null : Object.keys(t).length ? t : null;
}
function n3(e) {
  let t = [];
  for (let n of e) {
    if ("object" != typeof n || "object" !== n.type) return null;
    for (let e in n) if (!n0.has(e)) return null;
    t.push(n);
  }
  let n = {},
    i = new Set();
  for (let e of t) {
    for (let i in e.properties) {
      if (Object.prototype.hasOwnProperty.call(n, i)) continue;
      let e = [];
      for (let n of t) {
        let t = n.properties?.[i] ?? n2(n);
        null != t && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
      }
      j(
        n,
        i,
        1 === e.length
          ? e[0]
          : (n3(e) ?? {
              allOf: e,
            }),
      );
    }
    for (let t of e.required ?? []) i.add(t);
  }
  let r = {
    type: "object",
    properties: n,
  };
  if ((i.size && (r.required = [...i]), t.every((e) => !1 === e.additionalProperties))) r.additionalProperties = !1;
  else {
    let e = [];
    for (let n of t) {
      let t = n2(n);
      t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
    }
    1 === e.length
      ? (r.additionalProperties = e[0])
      : e.length > 1 &&
        (r.additionalProperties = {
          allOf: e,
        });
  }
  return r;
}
function n4(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
  let i = (t) => {
    let n = e.seen.get(t);
    if (null === n.ref) return;
    let r = n.def ?? n.schema,
      a = {
        ...r,
      },
      o = n.ref;
    if (((n.ref = null), o)) {
      i(o);
      let n = e.seen.get(o),
        l = n.schema;
      if (
        (l.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target)
          ? ((r.allOf = r.allOf ?? []), r.allOf.push(l))
          : nH(r, l),
        nH(r, a),
        t._zod.parent === o)
      )
        for (let e in r) "$ref" !== e && "allOf" !== e && (e in a || delete r[e]);
      if (l.$ref && n.def)
        for (let e in r)
          "$ref" !== e &&
            "allOf" !== e &&
            e in n.def &&
            JSON.stringify(r[e]) === JSON.stringify(n.def[e]) &&
            delete r[e];
    }
    let l = t._zod.parent;
    if (l && l !== o) {
      i(l);
      let t = e.seen.get(l);
      if (t?.schema.$ref && ((r.$ref = t.schema.$ref), t.def))
        for (let e in r)
          "$ref" !== e &&
            "allOf" !== e &&
            e in t.def &&
            JSON.stringify(r[e]) === JSON.stringify(t.def[e]) &&
            delete r[e];
    }
    e.override({
      zodSchema: t,
      jsonSchema: r,
      path: n.path ?? [],
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let t of [...e.seen.entries()].reverse()) i(t[0]);
    if ("openapi-3.0" !== e.target)
      for (let t of e.seen.entries())
        !(function e(t) {
          let n = t.anyOf;
          if (!Array.isArray(n) || 0 === n.length || void 0 !== t.type) return;
          let i = [];
          for (let t of n) {
            if (!t || "object" != typeof t) return;
            e(t);
            let n = Object.keys(t);
            if (1 !== n.length || "type" !== n[0]) return;
            let r = t.type;
            for (let e of Array.isArray(r) ? r : [r]) {
              if ("string" != typeof e) return;
              i.includes(e) || i.push(e);
            }
          }
          delete t.anyOf, (t.type = 1 === i.length ? i[0] : i);
        })(t[1].def ?? t[1].schema);
    for (let t of e.deferred) t();
    if (e.intersections.length) {
      let t = new Map();
      for (let n of e.seen.values())
        for (let e of [n.schema, n.def]) {
          let n = e?.allOf;
          if (!Array.isArray(n)) continue;
          let i = t.get(n);
          i ? i.push(e) : t.set(n, [e]);
        }
      for (let n of e.intersections)
        for (let e of t.get(n) ?? [])
          !(function (e) {
            let t = e.allOf;
            if (!Array.isArray(t) || t.length < 2) return;
            for (let t of n0) if (t in e) return;
            let n = t.filter((e) => n1.some((t) => Array.isArray(e[t]))),
              i = null;
            if (n.length) {
              let e = n[0],
                r = n1.find((t) => Array.isArray(e[t]));
              if (1 !== Object.keys(e).length) return;
              let a = t.filter((t) => t !== e),
                o = e[r].map((e) => n3([...a, e]));
              if (o.some((e) => !e)) return;
              i = {
                [r]: o,
              };
            } else i = n3(t);
            i && (delete e.allOf, nH(e, i));
          })(e);
    }
  }
  let r = {};
  if (
    ("draft-2020-12" === e.target
      ? (r.$schema = "https://json-schema.org/draft/2020-12/schema")
      : "draft-07" === e.target
        ? (r.$schema = "http://json-schema.org/draft-07/schema#")
        : "draft-04" === e.target
          ? (r.$schema = "http://json-schema.org/draft-04/schema#")
          : e.target,
    e.external?.uri)
  ) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error("Schema is missing an `id` property");
    r.$id = e.external.uri(n);
  }
  nH(r, n.defId ? n.schema : (n.def ?? n.schema));
  let a = e.metadataRegistry.get(t)?.id;
  void 0 !== a && r.id === a && delete r.id;
  let o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def && e.defId && (e.def.id === e.defId && delete e.def.id, j(o, e.defId, e.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external),
    e.external || (Object.keys(o).length > 0 && ("draft-2020-12" === e.target ? (r.$defs = o) : (r.definitions = o)));
  try {
    let n = JSON.parse(JSON.stringify(r));
    return (
      Object.defineProperty(n, "~standard", {
        value: {
          ...t["~standard"],
          jsonSchema: {
            input: n5(t, "input", e.processors),
            output: n5(t, "output", e.processors),
          },
        },
        enumerable: !1,
        writable: !1,
      }),
      n
    );
  } catch (e) {
    throw Error("Error converting schema to JSON.");
  }
}
let n5 =
    (e, t, n = {}) =>
    (i) => {
      let { libraryOptions: r, target: a } = i ?? {},
        o = nV({
          ...(r ?? {}),
          target: a,
          io: t,
          processors: n,
        });
      return (nX(e, o), nQ(o, e), n4(o, e));
    },
  n9 = (e, t, n) => {
    (void 0 === e[t] || n > e[t]) && (e[t] = n);
  },
  n6 = (e, t, n) => {
    (void 0 === e[t] || n < e[t]) && (e[t] = n);
  },
  n7 = (e, t) => {
    n9(e, "minimum", t), n6(e, "maximum", t);
  },
  n8 = (e, t) => {
    e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
  },
  ie = (e, t) => {
    e.patterns ?? (e.patterns = new Set()), e.patterns.add(t);
  },
  it = (e, t) => {
    e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
  },
  ii = (e, t) => {
    (e.format = t), t.includes("int") && (e.isInt = !0);
  },
  ir = (e, t) => n9(e, "minimum", t.minimum),
  ia = (e, t) => n6(e, "maximum", t.maximum),
  io = (e) => (t, n) => {
    ii(t, n.format);
    let [i, r] = e[n.format];
    n9(t, "minimum", i), n6(t, "maximum", r);
  },
  il = {
    greater_than: (e, t) => n9(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
    less_than: (e, t) => n6(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
    multiple_of: (e, t) => n8(e, t.value),
    number_format: io(B),
    bigint_format: io(W),
    min_length: ir,
    max_length: ia,
    length_equals: (e, t) => n7(e, t.length),
    min_size: ir,
    max_size: ia,
    size_equals: (e, t) => n7(e, t.size),
    string_format: (e, t) => {
      ii(e, t.format),
        t.pattern && ie(e, t.pattern),
        ("base64" === t.format || "base64url" === t.format) && (e.contentEncoding = t.format),
        (t.local || -1 === t.precision) && (e.laxFormat = !0);
    },
    mime_type: (e, t) => it(e, t.mime),
  };
function is(e) {
  let t = {},
    n = e._zod.def;
  for (let i of e._zod.traits.has("$ZodCheck") ? [e, ...(n.checks ?? [])] : (n.checks ?? []))
    il[i._zod.def.check]?.(t, i._zod.def);
  let i = e._zod.bag;
  for (let e of (void 0 !== i.minimum && n9(t, "minimum", i.minimum),
  void 0 !== i.exclusiveMinimum && n9(t, "exclusiveMinimum", i.exclusiveMinimum),
  void 0 !== i.maximum && n6(t, "maximum", i.maximum),
  void 0 !== i.exclusiveMaximum && n6(t, "exclusiveMaximum", i.exclusiveMaximum),
  void 0 !== i.multipleOf && n8(t, i.multipleOf),
  void 0 !== i.format && (t.format ?? (t.format = i.format), i.format.includes("int") && (t.isInt = !0)),
  i.mime && it(t, i.mime),
  i.patterns ?? []))
    ie(t, e);
  return t;
}
let iu = {
    guid: "uuid",
    url: "uri",
    datetime: "date-time",
    json_string: "json-string",
    regex: "",
  },
  ic = new Map([
    [t3, /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/],
    [t5, /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/],
  ]),
  id = (e) => ic.get(e) ?? e;
function ip(e) {
  let t = e._zod.def;
  return "pipe" === t.type && t.in._zod.traits.has("$ZodTransform")
    ? ip(t.out)
    : "catch" === t.type
      ? ip(t.innerType)
      : e._zod.optin;
}
let ih = new WeakMap(),
  im = Symbol();
function iv(e, t, n, i, r) {
  let a = !1,
    o = JSON.stringify(e, (e, t) => ("bigint" != typeof t ? t : ((a = !0), null)));
  return a ? (nG(t, n, i, r, "BigInt defaults cannot be represented in JSON Schema"), im) : JSON.parse(o);
}
let iy = (e, t, n, i) => {
  let r = e._zod.def;
  nX(r.innerType, t, i), (t.seen.get(e).ref = r.innerType);
};
function ig(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err,
  };
}
let i_ = (e) => {
    let t = (n, i, r, a) => {
      let o = r
          ? {
              ...r,
              async: !1,
            }
          : {
              async: !1,
            },
        l = n._zod.run(
          {
            value: i,
            issues: [],
          },
          o,
        );
      if (l instanceof Promise) throw new ev();
      if (l.issues.length) {
        let n = new (a?.Err ?? e)(l.issues.map((e) => en(e, o, e_())));
        throw (D(n, a?.callee ?? t), n);
      }
      return l.value;
    };
    return t;
  },
  ib = (e) => {
    let t = async (n, i, r, a) => {
      let o = r
          ? {
              ...r,
              async: !0,
            }
          : {
              async: !0,
            },
        l = n._zod.run(
          {
            value: i,
            issues: [],
          },
          o,
        );
      if ((l instanceof Promise && (l = await l), l.issues.length)) {
        let n = new (a?.Err ?? e)(l.issues.map((e) => en(e, o, e_())));
        throw (D(n, a?.callee ?? t), n);
      }
      return l.value;
    };
    return t;
  },
  ik = (e) => (t, n, i) => {
    let r = i
        ? {
            ...i,
            async: !1,
          }
        : {
            async: !1,
          },
      a = t._zod.run(
        {
          value: n,
          issues: [],
        },
        r,
      );
    if (a instanceof Promise) throw new ev();
    return a.issues.length
      ? iw(e, a.issues, r)
      : {
          success: !0,
          data: a.value,
        };
  };
function iw(e, t, n) {
  let i;
  return {
    success: !1,
    get error() {
      return (i || ((i = new e(t.map((e) => en(e, n, e_())))), (t = void 0), (n = void 0)), i);
    },
    set error(e) {
      (i = e), (t = void 0), (n = void 0);
    },
  };
}
let iO = (e) => async (t, n, i) => {
    let r = i
        ? {
            ...i,
            async: !0,
          }
        : {
            async: !0,
          },
      a = t._zod.run(
        {
          value: n,
          issues: [],
        },
        r,
      );
    return (
      a instanceof Promise && (a = await a),
      a.issues.length
        ? iw(e, a.issues, r)
        : {
            success: !0,
            data: a.value,
          }
    );
  },
  i$ = Symbol.for("zod.compile.invalid"),
  iz = Symbol.for("zod.compile.fallback"),
  iS = new WeakSet([Object.prototype, Error.prototype]);
function ix(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      let e = n(this);
      return (
        Object.defineProperty(this, t, {
          value: e,
          configurable: !0,
          writable: !0,
        }),
        e
      );
    },
    set(e) {
      Object.defineProperty(this, t, {
        value: e,
        configurable: !0,
        writable: !0,
      });
    },
  });
}
let iP = em(
    "ZodError",
    (e, t) => {
      e$.init(e, t), (e.name = "ZodError");
      let n = Object.getPrototypeOf(e);
      iS.has(n) ||
        (iS.add(n),
        ix(
          n,
          "format",
          (e) => (t) =>
            (function (e, t = (e) => e.message) {
              let n = {
                  _errors: [],
                },
                i = (e, r = []) => {
                  for (let a of e.issues)
                    if ("invalid_union" === a.code && a.errors.length)
                      a.errors.map((e) =>
                        i(
                          {
                            issues: e,
                          },
                          [...r, ...a.path],
                        ),
                      );
                    else if ("invalid_key" === a.code)
                      i(
                        {
                          issues: a.issues,
                        },
                        [...r, ...a.path],
                      );
                    else if ("invalid_element" === a.code)
                      i(
                        {
                          issues: a.issues,
                        },
                        [...r, ...a.path],
                      );
                    else {
                      let e = [...r, ...a.path];
                      if (0 === e.length) n._errors.push(t(a));
                      else {
                        let i = n,
                          r = 0;
                        for (; r < e.length; ) {
                          let n = e[r],
                            o = r === e.length - 1;
                          if ("_errors" === n) {
                            o && i._errors.push(t(a)), r++;
                            continue;
                          }
                          Object.prototype.hasOwnProperty.call(i, n) ||
                            Object.defineProperty(i, n, {
                              value: {
                                _errors: [],
                              },
                              enumerable: !0,
                              writable: !0,
                              configurable: !0,
                            });
                          let l = i[n];
                          o && l._errors.push(t(a)), (i = l), r++;
                        }
                      }
                    }
                };
              return (i(e), n);
            })(e, t),
        ),
        ix(
          n,
          "flatten",
          (e) => (t) =>
            (function (e, t = (e) => e.message) {
              let n = {},
                i = [];
              for (let o of e.issues)
                if (o.path.length > 0) {
                  var r, a;
                  ((r = o.path[0]),
                  (a = () => []),
                  !Object.prototype.hasOwnProperty.call(n, r) &&
                    ("__proto__" === r
                      ? Object.defineProperty(n, r, {
                          value: a(),
                          writable: !0,
                          enumerable: !0,
                          configurable: !0,
                        })
                      : (n[r] = a())),
                  n[r]).push(t(o));
                } else i.push(t(o));
              return {
                formErrors: i,
                fieldErrors: n,
              };
            })(e, t),
        ),
        ix(n, "addIssue", (e) => (t) => {
          e.issues.push(t), (e.message = JSON.stringify(e.issues, S, 2));
        }),
        ix(n, "addIssues", (e) => (t) => {
          e.issues.push(...t), (e.message = JSON.stringify(e.issues, S, 2));
        }),
        Object.defineProperty(n, "isEmpty", {
          configurable: !0,
          enumerable: !1,
          get() {
            return 0 === this.issues.length;
          },
        }));
    },
    void 0,
    {
      Parent: Error,
    },
  ),
  ij = i_(iP),
  iT = ib(iP),
  iI = ik(iP),
  iA = iO(iP),
  iN =
    ((n = i_(iP)),
    (i = (e, t, r, a) =>
      n(
        e,
        t,
        r
          ? {
              ...r,
              direction: "backward",
            }
          : {
              direction: "backward",
            },
        ig(i, a),
      ))),
  iE = ((r = i_(iP)), (a = (e, t, n, i) => r(e, t, n, ig(a, i)))),
  iC =
    ((o = ib(iP)),
    (l = async (e, t, n, i) => {
      let r = n
        ? {
            ...n,
            direction: "backward",
          }
        : {
            direction: "backward",
          };
      return await o(e, t, r, ig(l, i));
    })),
  iD = ((s = ib(iP)), (u = async (e, t, n, i) => await s(e, t, n, ig(u, i)))),
  iZ = (e, t, n) => {
    let i = n
      ? {
          ...n,
          direction: "backward",
        }
      : {
          direction: "backward",
        };
    return ik(iP)(e, t, i);
  },
  iM = (e, t, n) => ik(iP)(e, t, n),
  iF = async (e, t, n) => {
    let i = n
      ? {
          ...n,
          direction: "backward",
        }
      : {
          direction: "backward",
        };
    return iO(iP)(e, t, i);
  },
  iR = async (e, t, n) => iO(iP)(e, t, n);
function iU() {
  eg.memoizer ||
    e_({
      memoizer: eq,
    });
}
let iJ = em(
    "ZodType",
    (e, t) => (
      eg.localeError ||
        e_({
          localeError: (() => {
            let e = {
                string: {
                  unit: "characters",
                  verb: "to have",
                },
                file: {
                  unit: "bytes",
                  verb: "to have",
                },
                array: {
                  unit: "items",
                  verb: "to have",
                },
                set: {
                  unit: "items",
                  verb: "to have",
                },
                map: {
                  unit: "entries",
                  verb: "to have",
                },
              },
              t = {
                regex: "input",
                email: "email address",
                url: "URL",
                emoji: "emoji",
                uuid: "UUID",
                uuidv4: "UUIDv4",
                uuidv6: "UUIDv6",
                nanoid: "nanoid",
                guid: "GUID",
                cuid: "cuid",
                cuid2: "cuid2",
                ulid: "ULID",
                xid: "XID",
                ksuid: "KSUID",
                datetime: "ISO datetime",
                date: "ISO date",
                time: "ISO time",
                duration: "ISO duration",
                ipv4: "IPv4 address",
                ipv6: "IPv6 address",
                mac: "MAC address",
                cidrv4: "IPv4 range",
                cidrv6: "IPv6 range",
                base64: "base64-encoded string",
                base64url: "base64url-encoded string",
                json_string: "JSON string",
                e164: "E.164 number",
                currency_code: "currency code",
                credit_card: "credit card number",
                iban: "IBAN",
                jwt: "JWT",
                template_literal: "input",
              },
              n = {
                nan: "NaN",
              };
            function i(e, t) {
              return "number" !== e || "number" != typeof t || Number.isFinite(t) ? (n[e] ?? e) : String(t);
            }
            return (n) => {
              switch (n.code) {
                case "invalid_type": {
                  let e = i(n.expected),
                    t = i(eo(n.input), n.input);
                  return `Invalid input: expected ${e}, received ${t}`;
                }
                case "invalid_value":
                  if (1 === n.values.length) return `Invalid input: expected ${q(n.values[0])}`;
                  return `Invalid option: expected one of ${z(n.values, "|")}`;
                case "too_big": {
                  let t = n.exact ? "exactly " : n.inclusive ? "<=" : "<",
                    i = e[n.origin] ?? null;
                  if (i)
                    return `Too big: expected ${n.origin ?? "value"} to have ${t}${n.maximum.toString()} ${i.unit ?? "elements"}`;
                  return `Too big: expected ${n.origin ?? "value"} to be ${t}${n.maximum.toString()}`;
                }
                case "too_small": {
                  let t = n.exact ? "exactly " : n.inclusive ? ">=" : ">",
                    i = e[n.origin] ?? null;
                  if (i) return `Too small: expected ${n.origin} to have ${t}${n.minimum.toString()} ${i.unit}`;
                  return `Too small: expected ${n.origin} to be ${t}${n.minimum.toString()}`;
                }
                case "invalid_format":
                  if ("starts_with" === n.format) return `Invalid string: must start with "${n.prefix}"`;
                  if ("ends_with" === n.format) return `Invalid string: must end with "${n.suffix}"`;
                  if ("includes" === n.format) return `Invalid string: must include "${n.includes}"`;
                  if ("regex" === n.format) return `Invalid string: must match pattern ${n.pattern}`;
                  return `Invalid ${t[n.format] ?? n.format}`;
                case "not_multiple_of":
                  return `Invalid number: must be a multiple of ${n.divisor}`;
                case "unrecognized_keys":
                  return `Unrecognized key${n.keys.length > 1 ? "s" : ""}: ${z(n.keys, ", ")}`;
                case "invalid_key":
                  return `Invalid key in ${n.origin}`;
                case "invalid_union":
                  if (n.options && Array.isArray(n.options) && n.options.length > 0) {
                    let e = n.options.map((e) => `'${e}'`).join(" | ");
                    return `Invalid discriminator value. Expected ${e}`;
                  }
                  if (!1 === n.inclusive) return "Invalid input: more than one option matched";
                  return "Invalid input";
                case "invalid_element":
                  return `Invalid value in ${n.origin}`;
                default:
                  return "Invalid input";
              }
            };
          })(),
        }),
      tx.init(e, t),
      (e.def = t),
      (e.type = t.type),
      e
    ),
    {
      check(...e) {
        let t = this.def;
        return this.clone(
          C(t, {
            checks: [
              ...(t.checks ?? []),
              ...e.map((e) =>
                "function" == typeof e
                  ? {
                      _zod: {
                        check: e,
                        def: {
                          check: "custom",
                        },
                        onattach: [],
                      },
                    }
                  : e,
              ),
            ],
          }),
          {
            parent: !0,
          },
        );
      },
      with(...e) {
        return this.check(...e);
      },
      clone(e, t) {
        return L(this, e, t);
      },
      brand() {
        return this;
      },
      register(e, t) {
        return (e.add(this, t), this);
      },
      refine(e, t) {
        return this.check(
          (function (e, t = {}) {
            return new rR({
              type: "custom",
              check: "custom",
              fn: e,
              ...K(t),
            });
          })(e, t),
        );
      },
      superRefine(e, t) {
        return this.check(
          (function (e, t) {
            var n;
            let i, r;
            return (
              (n = (t) => (
                (t.addIssue = (e) => {
                  "string" == typeof e
                    ? t.issues.push(el(e, t.value, i._zod.def))
                    : (e.fatal && (e.continue = !1),
                      e.code ?? (e.code = "custom"),
                      "input" in e || (e.input = t.value),
                      e.inst ?? (e.inst = i),
                      e.continue ?? (e.continue = !i._zod.def.abort),
                      t.issues.push(el(e)));
                }),
                e(t.value, t)
              )),
              ((r = new tl({
                check: "custom",
                ...K(t),
              }))._zod.check = n),
              (i = r)
            );
          })(e, t),
        );
      },
      overwrite(e) {
        return this.check(nW(e));
      },
      optional() {
        return rj(this);
      },
      exactOptional() {
        var e;
        return (
          (e = this),
          new rT({
            type: "optional",
            innerType: e,
          })
        );
      },
      nullable() {
        return rA(this);
      },
      nullish() {
        return rj(rA(this));
      },
      nonoptional(e) {
        var t;
        return (
          (t = this),
          new rC({
            type: "nonoptional",
            innerType: t,
            ...K(e),
          })
        );
      },
      array() {
        return rv(this);
      },
      or(e) {
        return rk([this, e]);
      },
      and(e) {
        var t;
        return (
          (t = this),
          new rw({
            type: "intersection",
            left: t,
            right: e,
          })
        );
      },
      transform(e) {
        return rM(
          this,
          new rx({
            type: "transform",
            transform: e,
          }),
        );
      },
      default(e) {
        var t, n;
        return (
          (t = this),
          (n = e),
          new rN({
            type: "default",
            innerType: t,
            get defaultValue() {
              return "function" == typeof n ? n() : R(n);
            },
          })
        );
      },
      prefault(e) {
        var t, n;
        return (
          (t = this),
          (n = e),
          new rE({
            type: "prefault",
            innerType: t,
            get defaultValue() {
              return "function" == typeof n ? n() : R(n);
            },
          })
        );
      },
      catch(e) {
        return (function (e, t) {
          let n;
          return new rD({
            type: "catch",
            innerType: e,
            catchValue: "function" == typeof t ? t : (((n = () => t)["~constantCatch"] = !0), n),
          });
        })(this, e);
      },
      pipe(e) {
        return rM(this, e);
      },
      readonly() {
        var e;
        return (
          (e = this),
          new rF({
            type: "readonly",
            innerType: e,
          })
        );
      },
      describe(e) {
        let t = this.clone();
        return (
          nZ.add(t, {
            description: e,
          }),
          t
        );
      },
      meta(...e) {
        if (0 === e.length) return nZ.get(this);
        let t = this.clone();
        return (nZ.add(t, e[0]), t);
      },
      isOptional() {
        return this.safeParse(void 0).success;
      },
      isNullable() {
        return this.safeParse(null).success;
      },
      apply(e, ...t) {
        return 0 === t.length ? e(this) : e(this, ...t);
      },
      get "~standard"() {
        return es(
          this,
          "~standard",
          {
            ...tj(this),
            jsonSchema: {
              input: n5(this, "input"),
              output: n5(this, "output"),
            },
          },
          !1,
        );
      },
      set "~standard"(e) {
        es(this, "~standard", e);
      },
      parse: function e(t, n) {
        return ij(this, t, n, {
          callee: e,
        });
      },
      parseAsync: async function e(t, n) {
        return await iT(this, t, n, {
          callee: e,
        });
      },
      safeParse(e, t) {
        return iI(this, e, t);
      },
      async safeParseAsync(e, t) {
        return iA(this, e, t);
      },
      get spa() {
        return this?.safeParseAsync;
      },
      set spa(e) {
        es(this, "spa", e);
      },
      validate(e, t) {
        let n = this._zod.bag.validator;
        if (void 0 !== n) {
          if (n(e) !== i$) return !0;
          if (!0 === n.definite && void 0 === t) return !1;
        }
        return (function (e, t, n) {
          let i,
            r = n
              ? {
                  ...n,
                  async: !1,
                  abortEarly: !0,
                }
              : {
                  async: !1,
                  abortEarly: !0,
                },
            a = e._zod.bag.fallbackRun;
          if (
            (a
              ? ((r[iz] = !0),
                (i = a(
                  {
                    value: t,
                    issues: [],
                  },
                  r,
                )))
              : (i = e._zod.run(
                  {
                    value: t,
                    issues: [],
                  },
                  r,
                )),
            i instanceof Promise)
          )
            throw new ev();
          return 0 === i.issues.length;
        })(this, e, t);
      },
      validateAsync(e, t) {
        return (async (e, t, n) => {
          let i = n
              ? {
                  ...n,
                  async: !0,
                  abortEarly: !0,
                }
              : {
                  async: !0,
                  abortEarly: !0,
                },
            r = e._zod.run(
              {
                value: t,
                issues: [],
              },
              i,
            );
          return (r instanceof Promise && (r = await r), 0 === r.issues.length);
        })(this, e, t);
      },
      encode: function e(t, n) {
        return iN(this, t, n, {
          callee: e,
        });
      },
      decode: function e(t, n) {
        return iE(this, t, n, {
          callee: e,
        });
      },
      encodeAsync: async function e(t, n) {
        return await iC(this, t, n, {
          callee: e,
        });
      },
      decodeAsync: async function e(t, n) {
        return await iD(this, t, n, {
          callee: e,
        });
      },
      safeEncode(e, t) {
        return iZ(this, e, t);
      },
      safeDecode(e, t) {
        return iM(this, e, t);
      },
      async safeEncodeAsync(e, t) {
        return iF(this, e, t);
      },
      async safeDecodeAsync(e, t) {
        return iR(this, e, t);
      },
      toJSONSchema(e) {
        return (
          (e, t = {}) =>
          (n) => {
            let i = nV({
              ...n,
              processors: t,
            });
            return (nX(e, i), nQ(i, e), n4(i, e));
          }
        )(
          this,
          {},
        )(e);
      },
      get description() {
        return nZ.get(this)?.description;
      },
      get _def() {
        return this._zod.def;
      },
    },
  ),
  iL = em(
    "_ZodString",
    (e, t) => {
      tT.init(e, t),
        iJ.init(e, t),
        (e._zod.processJSONSchema = (t, n, i) =>
          ((e, t, n) => {
            n.type = "string";
            let { minimum: i, maximum: r, format: a, patterns: o, contentEncoding: l, laxFormat: s } = is(e);
            if (
              ("number" == typeof i && (n.minLength = i),
              "number" == typeof r && (n.maxLength = r),
              a &&
                ((n.format = iu[a] ?? a), "" === n.format && delete n.format, ("time" === a || s) && delete n.format),
              l && (n.contentEncoding = l),
              o && o.size > 0)
            ) {
              let e = [...o].map(id);
              1 === e.length
                ? (n.pattern = e[0].source)
                : e.length > 1 &&
                  (n.allOf = [
                    ...e.map((e) => ({
                      ...("draft-07" === t.target || "draft-04" === t.target || "openapi-3.0" === t.target
                        ? {
                            type: "string",
                          }
                        : {}),
                      pattern: e.source,
                    })),
                  ]);
            }
          })(e, t, n));
    },
    eu(
      {
        format: (e) => is(e).format ?? null,
        minLength: (e) => is(e).minimum ?? null,
        maxLength: (e) => is(e).maximum ?? null,
      },
      {
        regex(...e) {
          return this.check(
            (function (e, t) {
              return new tg({
                check: "string_format",
                format: "regex",
                ...K(t),
                pattern: e,
              });
            })(...e),
          );
        },
        includes(...e) {
          return this.check(
            (function (e, t) {
              return new tk({
                check: "string_format",
                format: "includes",
                ...K(t),
                includes: e,
              });
            })(...e),
          );
        },
        startsWith(...e) {
          return this.check(
            (function (e, t) {
              return new tw({
                check: "string_format",
                format: "starts_with",
                ...K(t),
                prefix: e,
              });
            })(...e),
          );
        },
        endsWith(...e) {
          return this.check(
            (function (e, t) {
              return new tO({
                check: "string_format",
                format: "ends_with",
                ...K(t),
                suffix: e,
              });
            })(...e),
          );
        },
        min(...e) {
          return this.check(nq(...e));
        },
        max(...e) {
          return this.check(nK(...e));
        },
        length(...e) {
          return this.check(nB(...e));
        },
        nonempty(...e) {
          return this.check(nq(1, ...e));
        },
        lowercase(e) {
          return this.check(
            new t_({
              check: "string_format",
              format: "lowercase",
              ...K(e),
            }),
          );
        },
        uppercase(e) {
          return this.check(
            new tb({
              check: "string_format",
              format: "uppercase",
              ...K(e),
            }),
          );
        },
        trim() {
          return this.check(nW((e) => e.trim()));
        },
        normalize(...e) {
          return this.check(
            (function (e) {
              return nW((t) => t.normalize(e));
            })(...e),
          );
        },
        toLowerCase() {
          return this.check(nW((e) => e.toLowerCase()));
        },
        toUpperCase() {
          return this.check(nW((e) => e.toUpperCase()));
        },
        slugify() {
          return this.check(
            nW((e) =>
              e
                .toLowerCase()
                .trim()
                .replace(/[^\w\s-]/g, "")
                .replace(/[\s_-]+/g, "-")
                .replace(/^-+|-+$/g, ""),
            ),
          );
        },
      },
    ),
  ),
  iK = em(
    "ZodString",
    (e, t) => {
      tT.init(e, t), iL.init(e, t);
    },
    {
      email(e) {
        return this.check(
          new iX({
            type: "string",
            format: "email",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      url(e) {
        return this.check(
          new i0({
            type: "string",
            format: "url",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      jwt(e) {
        return this.check(
          new ra({
            type: "string",
            format: "jwt",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      emoji(e) {
        return this.check(
          new i1({
            type: "string",
            format: "emoji",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      guid(e) {
        return this.check(
          new iY({
            type: "string",
            format: "guid",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      uuid(e) {
        return this.check(
          new iQ({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      uuidv4(e) {
        return this.check(
          new iQ({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v4",
            ...K(e),
          }),
        );
      },
      uuidv6(e) {
        return this.check(
          new iQ({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v6",
            ...K(e),
          }),
        );
      },
      uuidv7(e) {
        return this.check(
          new iQ({
            type: "string",
            format: "uuid",
            check: "string_format",
            abort: !1,
            version: "v7",
            ...K(e),
          }),
        );
      },
      nanoid(e) {
        return this.check(
          new i2({
            type: "string",
            format: "nanoid",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      cuid(e) {
        return this.check(
          new i3({
            type: "string",
            format: "cuid",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      cuid2(e) {
        return this.check(
          new i4({
            type: "string",
            format: "cuid2",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      ulid(e) {
        return this.check(
          new i5({
            type: "string",
            format: "ulid",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      base64(e) {
        return this.check(
          new rn({
            type: "string",
            format: "base64",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      base64url(e) {
        return this.check(
          new ri({
            type: "string",
            format: "base64url",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      xid(e) {
        return this.check(
          new i9({
            type: "string",
            format: "xid",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      ksuid(e) {
        return this.check(
          new i6({
            type: "string",
            format: "ksuid",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      ipv4(e) {
        return this.check(
          new i7({
            type: "string",
            format: "ipv4",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      ipv6(e) {
        return this.check(
          new i8({
            type: "string",
            format: "ipv6",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      cidrv4(e) {
        return this.check(
          new re({
            type: "string",
            format: "cidrv4",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      cidrv6(e) {
        return this.check(
          new rt({
            type: "string",
            format: "cidrv6",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      e164(e) {
        return this.check(
          new rr({
            type: "string",
            format: "e164",
            check: "string_format",
            abort: !1,
            ...K(e),
          }),
        );
      },
      datetime(e) {
        return this.check(
          new iW({
            type: "string",
            format: "datetime",
            check: "string_format",
            offset: !1,
            local: !1,
            precision: null,
            ...K(e),
          }),
        );
      },
      date(e) {
        return this.check(
          new iH({
            type: "string",
            format: "date",
            check: "string_format",
            ...K(e),
          }),
        );
      },
      time(e) {
        return this.check(
          new iV({
            type: "string",
            format: "time",
            check: "string_format",
            precision: null,
            ...K(e),
          }),
        );
      },
      duration(e) {
        return this.check(
          new iG({
            type: "string",
            format: "duration",
            check: "string_format",
            ...K(e),
          }),
        );
      },
    },
  );
function iq(e) {
  return new iK(
    nM({
      type: "string",
      ...K(e),
    }),
  );
}
let iB = em("ZodStringFormat", (e, t) => {
    tI.init(e, t), iL.init(e, t);
  }),
  iW = em("ZodISODateTime", (e, t) => {
    tB.init(e, t), iB.init(e, t);
  }),
  iH = em("ZodISODate", (e, t) => {
    tW.init(e, t), iB.init(e, t);
  }),
  iV = em("ZodISOTime", (e, t) => {
    tH.init(e, t), iB.init(e, t);
  }),
  iG = em("ZodISODuration", (e, t) => {
    tV.init(e, t), iB.init(e, t);
  }),
  iX = em("ZodEmail", (e, t) => {
    tE.init(e, t), iB.init(e, t);
  }),
  iY = em("ZodGUID", (e, t) => {
    tA.init(e, t), iB.init(e, t);
  }),
  iQ = em("ZodUUID", (e, t) => {
    tN.init(e, t), iB.init(e, t);
  }),
  i0 = em("ZodURL", (e, t) => {
    tM.init(e, t), iB.init(e, t);
  }),
  i1 = em("ZodEmoji", (e, t) => {
    tF.init(e, t), iB.init(e, t);
  }),
  i2 = em("ZodNanoID", (e, t) => {
    tR.init(e, t), iB.init(e, t);
  }),
  i3 = em("ZodCUID", (e, t) => {
    tU.init(e, t), iB.init(e, t);
  }),
  i4 = em("ZodCUID2", (e, t) => {
    tJ.init(e, t), iB.init(e, t);
  }),
  i5 = em("ZodULID", (e, t) => {
    tL.init(e, t), iB.init(e, t);
  }),
  i9 = em("ZodXID", (e, t) => {
    tK.init(e, t), iB.init(e, t);
  }),
  i6 = em("ZodKSUID", (e, t) => {
    tq.init(e, t), iB.init(e, t);
  }),
  i7 = em("ZodIPv4", (e, t) => {
    tG.init(e, t), iB.init(e, t);
  }),
  i8 = em("ZodIPv6", (e, t) => {
    tQ.init(e, t), iB.init(e, t);
  }),
  re = em("ZodCIDRv4", (e, t) => {
    t0.init(e, t), iB.init(e, t);
  }),
  rt = em("ZodCIDRv6", (e, t) => {
    t1.init(e, t), iB.init(e, t);
  }),
  rn = em("ZodBase64", (e, t) => {
    t4.init(e, t), iB.init(e, t);
  }),
  ri = em("ZodBase64URL", (e, t) => {
    t9.init(e, t), iB.init(e, t);
  }),
  rr = em("ZodE164", (e, t) => {
    t6.init(e, t), iB.init(e, t);
  }),
  ra = em("ZodJWT", (e, t) => {
    t7.init(e, t), iB.init(e, t);
  }),
  ro = em(
    "ZodNumber",
    (e, t) => {
      t8.init(e, t),
        iJ.init(e, t),
        (e._zod.processJSONSchema = (t, n, i) =>
          ((e, t, n, i) => {
            let { minimum: r, maximum: a, multipleOf: o, exclusiveMaximum: l, exclusiveMinimum: s, isInt: u } = is(e);
            n.type = u ? "integer" : "number";
            let c = "number" == typeof s && s >= (r ?? -1 / 0),
              d = "number" == typeof l && l <= (a ?? 1 / 0),
              p = "draft-04" === t.target || "openapi-3.0" === t.target;
            if (
              (c
                ? p
                  ? ((n.minimum = s), (n.exclusiveMinimum = !0))
                  : (n.exclusiveMinimum = s)
                : "number" == typeof r && (n.minimum = r),
              d
                ? p
                  ? ((n.maximum = l), (n.exclusiveMaximum = !0))
                  : (n.exclusiveMaximum = l)
                : "number" == typeof a && (n.maximum = a),
              o)
            ) {
              let r = new Set();
              for (let a of o)
                Number.isFinite(a) && 0 !== a
                  ? r.add(Math.abs(a))
                  : nG(e, t, n, i, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
              let [a, ...l] = r;
              void 0 !== a && (n.multipleOf = a),
                l.length &&
                  (n.allOf = [
                    ...(n.allOf ?? []),
                    ...l.map((e) => ({
                      multipleOf: e,
                    })),
                  ]);
            }
          })(e, t, n, i)),
        (e.isFinite = !0);
    },
    eu(
      {
        minValue: (e) => {
          let { minimum: t, exclusiveMinimum: n } = is(e);
          return Math.max(t ?? -1 / 0, n ?? -1 / 0);
        },
        maxValue: (e) => {
          let { maximum: t, exclusiveMaximum: n } = is(e);
          return Math.min(t ?? 1 / 0, n ?? 1 / 0);
        },
        isInt: (e) => {
          let { isInt: t, multipleOf: n } = is(e);
          return !!t || !!n?.some(Number.isSafeInteger);
        },
        format: (e) => is(e).format ?? null,
      },
      {
        gt(e, t) {
          return this.check(nU(e, t));
        },
        gte(e, t) {
          return this.check(nJ(e, t));
        },
        min(e, t) {
          return this.check(nJ(e, t));
        },
        lt(e, t) {
          return this.check(nF(e, t));
        },
        lte(e, t) {
          return this.check(nR(e, t));
        },
        max(e, t) {
          return this.check(nR(e, t));
        },
        int(e) {
          return this.check(ru(e));
        },
        safe(e) {
          return this.check(ru(e));
        },
        positive(e) {
          return this.check(nU(0, e));
        },
        nonnegative(e) {
          return this.check(nJ(0, e));
        },
        negative(e) {
          return this.check(nF(0, e));
        },
        nonpositive(e) {
          return this.check(nR(0, e));
        },
        multipleOf(e, t) {
          return this.check(nL(e, t));
        },
        step(e, t) {
          return this.check(nL(e, t));
        },
        finite() {
          return this;
        },
      },
    ),
  );
function rl(e) {
  return new ro(
    nM({
      type: "number",
      checks: [],
      ...K(e),
    }),
  );
}
let rs = em("ZodNumberFormat", (e, t) => {
  ne.init(e, t), ro.init(e, t);
});
function ru(e) {
  return new rs({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...K(e),
  });
}
let rc = em("ZodBoolean", (e, t) => {
  nt.init(e, t),
    iJ.init(e, t),
    (e._zod.processJSONSchema = (e, t, n) => {
      t.type = "boolean";
    });
});
function rd(e) {
  return new rc({
    type: "boolean",
    ...K(e),
  });
}
let rp = em("ZodUnknown", (e, t) => {
  nn.init(e, t), iJ.init(e, t), (e._zod.processJSONSchema = (e, t, n) => void 0);
});
function rf() {
  return new rp({
    type: "unknown",
  });
}
let rh = em("ZodNever", (e, t) => {
    ni.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (e, t, n) => {
        t.not = {};
      });
  }),
  rm = em(
    "ZodArray",
    (e, t) => {
      iU(),
        no.init(e, t),
        iJ.init(e, t),
        (e._zod.processJSONSchema = (t, n, i) =>
          ((e, t, n, i) => {
            let r = e._zod.def,
              { minimum: a, maximum: o } = is(e);
            "number" == typeof a && (n.minItems = a),
              "number" == typeof o && (n.maxItems = o),
              (n.type = "array"),
              (n.items = nX(r.element, t, {
                ...i,
                path: [...i.path, "items"],
              }));
          })(e, t, n, i)),
        (e.element = t.element);
    },
    {
      min(e, t) {
        return this.check(nq(e, t));
      },
      nonempty(e) {
        return this.check(nq(1, e));
      },
      max(e, t) {
        return this.check(nK(e, t));
      },
      length(e, t) {
        return this.check(nB(e, t));
      },
      unwrap() {
        return this.element;
      },
    },
  );
function rv(e, t) {
  return new rm({
    type: "array",
    element: e,
    ...K(t),
  });
}
let ry = em(
  "ZodObject",
  (e, t) => {
    var n;
    let i, r;
    iU(),
      np.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) =>
        ((e, t, n, i) => {
          let r = e._zod.def,
            a = r.shape;
          if (
            Object.getOwnPropertySymbols(a).length &&
            nG(e, t, n, i, "Symbol keys cannot be represented in JSON Schema")
          )
            return;
          for (let e in ((n.type = "object"), (n.properties = {}), a))
            j(
              n.properties,
              e,
              nX(a[e], t, {
                ...i,
                path: [...i.path, "properties", e],
              }),
            );
          let o = [];
          for (let e of Object.keys(a)) {
            let n = r.shape[e];
            ("input" === t.io ? void 0 === ip(n) : void 0 === n._zod.optout) && o.push(e);
          }
          o.length > 0 && (n.required = o),
            r.catchall?._zod.def.type === "never"
              ? (n.additionalProperties = !1)
              : r.catchall
                ? r.catchall &&
                  (n.additionalProperties = nX(r.catchall, t, {
                    ...i,
                    path: [...i.path, "additionalProperties"],
                  }))
                : "output" === t.io && (n.additionalProperties = !1);
        })(e, t, n, i)),
      (n = "shape"),
      (r = n in (i = Object.getPrototypeOf(e)) ? void 0 : i) &&
        Object.defineProperty(r, n, {
          configurable: !0,
          get() {
            let e = {
              configurable: !0,
              writable: !0,
              enumerable: !1,
              value: void 0,
            };
            return (
              Object.defineProperty(this, n, e),
              (e.value = ((e) => e._zod.def.shape)(this)),
              Object.defineProperty(this, n, e),
              e.value
            );
          },
          set(e) {
            Object.defineProperty(this, n, {
              configurable: !0,
              writable: !0,
              enumerable: !1,
              value: e,
            });
          },
        });
  },
  {
    keyof() {
      return rS(Object.keys(this._zod.def.shape));
    },
    catchall(e) {
      return this.clone(
        C(this._zod.def, {
          catchall: e,
        }),
      );
    },
    passthrough() {
      return this.clone(
        C(this._zod.def, {
          catchall: rf(),
        }),
      );
    },
    loose() {
      return this.clone(
        C(this._zod.def, {
          catchall: rf(),
        }),
      );
    },
    strict() {
      return this.clone(
        C(this._zod.def, {
          catchall: new rh({
            type: "never",
            ...K(void 0),
          }),
        }),
      );
    },
    strip() {
      return this.clone(
        C(this._zod.def, {
          catchall: void 0,
        }),
      );
    },
    extend(e) {
      if (!F(e)) throw Error("Invalid input to extend: expected a plain object");
      let t = this._zod.def.checks;
      if (t && t.length > 0) {
        let t = I(this);
        for (let n of Reflect.ownKeys(e))
          if (void 0 !== Object.getOwnPropertyDescriptor(t, n))
            throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
      return L(
        this,
        C(this._zod.def, {
          shape: V(this, e),
        }),
      );
    },
    safeExtend(e) {
      if (!F(e)) throw Error("Invalid input to safeExtend: expected a plain object");
      return L(
        this,
        C(this._zod.def, {
          shape: V(this, e),
        }),
      );
    },
    merge(e) {
      if (!e?._zod?.def)
        throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
      if (this._zod.def.checks?.length)
        throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
      let t = {};
      return (
        E(t, this, Reflect.ownKeys(I(this))),
        E(t, e, Reflect.ownKeys(I(e))),
        L(
          this,
          C(this._zod.def, {
            shape: t,
            get catchall() {
              return e._zod.def.catchall;
            },
            checks: e._zod.def.checks ?? [],
          }),
        )
      );
    },
    pick(e) {
      return (function (e, t) {
        let n = e._zod.def,
          i = n.checks;
        if (i && i.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
        let r = {};
        return (
          E(r, e, H(e, t)),
          L(
            e,
            C(n, {
              shape: r,
              checks: [],
            }),
          )
        );
      })(this, e);
    },
    omit(e) {
      return (function (e, t) {
        let n = e._zod.def,
          i = n.checks;
        if (i && i.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
        let r = new Set(H(e, t)),
          a = {};
        return (
          E(
            a,
            e,
            Reflect.ownKeys(I(e)).filter((e) => !r.has(e)),
          ),
          L(
            e,
            C(n, {
              shape: a,
              checks: [],
            }),
          )
        );
      })(this, e);
    },
    partial(...e) {
      return G(rP, this, e[0]);
    },
    exactPartial(...e) {
      return G(rT, this, e[0], "exactPartial");
    },
    required(...e) {
      var t;
      let n, i;
      return (
        (n = (t = e[0]) ? new Set(H(this, t)) : void 0),
        E((i = {}), this, Reflect.ownKeys(I(this)), (e, t) =>
          n && !n.has(t)
            ? e
            : new rC({
                type: "nonoptional",
                innerType: e,
              }),
        ),
        L(
          this,
          C(this._zod.def, {
            shape: i,
          }),
        )
      );
    },
  },
);
function rg(e, t) {
  return new ry({
    type: "object",
    shape: e ?? {},
    ...K(t),
  });
}
function r_(e, t) {
  return new ry({
    type: "object",
    shape: e,
    catchall: rf(),
    ...K(t),
  });
}
let rb = em("ZodUnion", (e, t) => {
  nh.init(e, t),
    iJ.init(e, t),
    (e._zod.processJSONSchema = (t, n, i) => {
      let r, a, o;
      (a = !1 === (r = e._zod.def).inclusive),
        (o = r.options.map((e, n) =>
          nX(e, t, {
            ...i,
            path: [...i.path, a ? "oneOf" : "anyOf", n],
          }),
        )),
        a ? (n.oneOf = o) : (n.anyOf = o);
    }),
    (e.options = t.options);
});
function rk(e, t) {
  return new rb({
    type: "union",
    options: e,
    ...K(t),
  });
}
let rw = em("ZodIntersection", (e, t) => {
    nm.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        let r, a, o, l, s;
        (a = nX((r = e._zod.def).left, t, {
          ...i,
          path: [...i.path, "allOf", 0],
        })),
          (o = nX(r.right, t, {
            ...i,
            path: [...i.path, "allOf", 1],
          })),
          (n.allOf = s =
            [
              ...((l = (e) => "allOf" in e && 1 === Object.keys(e).length)(a) ? a.allOf : [a]),
              ...(l(o) ? o.allOf : [o]),
            ]),
          t.intersections.push(s);
      });
  }),
  rO = em("ZodRecord", (e, t) => {
    iU(),
      ny.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) =>
        ((e, t, n, i) => {
          let r = e._zod.def;
          n.type = "object";
          let a = r.keyType,
            o = is(a).patterns;
          if ("loose" === r.mode && o && o.size > 0) {
            let e = nX(r.valueType, t, {
              ...i,
              path: [...i.path, "patternProperties", "*"],
            });
            for (let t of ((n.patternProperties = {}), o)) j(n.patternProperties, id(t).source, e);
          } else {
            if ("draft-07" === t.target || "draft-2020-12" === t.target) {
              n.propertyNames = nX(r.keyType, t, {
                ...i,
                path: [...i.path, "propertyNames"],
              });
              let a = ih.get(t);
              a ||
                ((a = []),
                ih.set(t, a),
                t.deferred.push(() =>
                  (function (e) {
                    let t = new Map();
                    for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
                    let n = new Map();
                    for (let i of ih.get(e) ?? []) {
                      let r = e.seen.get(i),
                        a = (r?.def ?? r?.schema)?.propertyNames;
                      if (!a || !0 === a || n.has(a)) continue;
                      let o = (function e(t, n, i) {
                        if (n.$ref) {
                          if (i.has(n)) return n;
                          i.add(n);
                          let r = t.get(n)?.def;
                          if (!r) return n;
                          let a = e(t, r, i);
                          return a === r ? n : a;
                        }
                        for (let r of ["anyOf", "oneOf"]) {
                          let a = n[r];
                          if (!Array.isArray(a)) continue;
                          let o = a.map((n) => e(t, n, i));
                          o.some((e, t) => e !== a[t]) &&
                            (n = {
                              ...n,
                              [r]: o,
                            });
                        }
                        let r = Array.isArray(n.type) ? n.type : [n.type],
                          a = !r.includes("string") && r.some((e) => "number" === e || "integer" === e),
                          o = n.enum ?? (void 0 !== n.const ? [n.const] : void 0);
                        if (!a && !o?.some((e) => "number" == typeof e)) return n;
                        let {
                          minimum: l,
                          maximum: s,
                          exclusiveMinimum: u,
                          exclusiveMaximum: c,
                          multipleOf: d,
                          format: p,
                          id: f,
                          ...h
                        } = n;
                        return (
                          h.enum
                            ? (h.enum = h.enum.map((e) => ("number" == typeof e ? String(e) : e)))
                            : "number" == typeof h.const && (h.const = String(h.const)),
                          a && ((h.type = "string"), o || (h.pattern = (r.includes("number") ? ti : tn).source)),
                          h
                        );
                      })(t, a, new Set());
                      o !== a && n.set(a, o);
                    }
                    if (n.size)
                      for (let t of e.seen.values())
                        for (let e of [t.schema, t.def]) {
                          let t = e && n.get(e.propertyNames);
                          t && (e.propertyNames = t);
                        }
                  })(t),
                )),
                a.push(e);
            }
            n.additionalProperties = nX(r.valueType, t, {
              ...i,
              path: [...i.path, "additionalProperties"],
            });
          }
          let l = a._zod.values,
            s = "input" === t.io && void 0 !== ip(r.valueType);
          if (l && !r.partial && !s) {
            let e = [...l].filter((e) => "string" == typeof e || "number" == typeof e);
            e.length > 0 && (n.required = e.map(String));
          }
        })(e, t, n, i)),
      (e.keyType = t.keyType),
      (e.valueType = t.valueType);
  });
function r$(e, t, n) {
  return new rO(
    t && t._zod
      ? {
          type: "record",
          keyType: e,
          valueType: t,
          ...K(n),
        }
      : {
          type: "record",
          keyType: iq(),
          valueType: e,
          ...K(t),
        },
  );
}
let rz = em("ZodEnum", (e, t) => {
  ng.init(e, t),
    iJ.init(e, t),
    (e._zod.processJSONSchema = (t, n, i) =>
      ((e, t) => {
        let n = $(e._zod.def.entries);
        if (0 === n.length) {
          t.not = {};
          return;
        }
        n.every((e) => "number" == typeof e) && (t.type = "number"),
          n.every((e) => "string" == typeof e) && (t.type = "string"),
          (t.enum = n);
      })(e, n)),
    (e.enum = t.entries),
    (e.options = [...e._zod.values]);
  let n = new Set(Object.keys(t.entries));
  (e.extract = (e, i) => {
    let r = {};
    for (let i of e)
      if (n.has(i)) r[i] = t.entries[i];
      else throw Error(`Key ${i} not found in enum`);
    return new rz({
      ...t,
      checks: [],
      ...K(i),
      entries: r,
    });
  }),
    (e.exclude = (e, i) => {
      let r = {
        ...t.entries,
      };
      for (let t of e)
        if (n.has(t)) delete r[t];
        else throw Error(`Key ${t} not found in enum`);
      return new rz({
        ...t,
        checks: [],
        ...K(i),
        entries: r,
      });
    });
});
function rS(e, t) {
  return new rz({
    type: "enum",
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...K(t),
  });
}
let rx = em("ZodTransform", (e, t) => {
    iU(),
      n_.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        nG(e, t, n, i, "Transforms cannot be represented in JSON Schema");
      }),
      (e._zod.parse = (n, i) => {
        if ("backward" === i.direction) throw new ey(e.constructor.name);
        n.addIssue = (i) => {
          "string" == typeof i
            ? n.issues.push(el(i, n.value, t))
            : (i.fatal && (i.continue = !1),
              i.code ?? (i.code = "custom"),
              "input" in i || (i.input = n.value),
              i.inst ?? (i.inst = e),
              n.issues.push(el(i)));
        };
        let r = t.transform(n.value, n);
        return r instanceof Promise ? r.then((e) => ((n.value = e), n)) : ((n.value = r), n);
      });
  }),
  rP = em("ZodOptional", (e, t) => {
    nk.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => iy(e, t, n, i)),
      (e.unwrap = () => e._zod.def.innerType);
  });
function rj(e) {
  return new rP({
    type: "optional",
    innerType: e,
  });
}
let rT = em("ZodExactOptional", (e, t) => {
    nw.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => iy(e, t, n, i)),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  rI = em("ZodNullable", (e, t) => {
    nO.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        let r, a, o;
        (a = nX((r = e._zod.def).innerType, t, i)),
          (o = t.seen.get(e)),
          "openapi-3.0" === t.target
            ? ((o.ref = r.innerType), (n.nullable = !0))
            : (n.anyOf = [
                a,
                {
                  type: "null",
                },
              ]);
      }),
      (e.unwrap = () => e._zod.def.innerType);
  });
function rA(e) {
  return new rI({
    type: "nullable",
    innerType: e,
  });
}
let rN = em("ZodDefault", (e, t) => {
    n$.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        let r, a;
        nX((r = e._zod.def).innerType, t, i),
          (t.seen.get(e).ref = r.innerType),
          (a = iv(r.defaultValue, e, t, n, i)) !== im && (n.default = a);
      }),
      (e.unwrap = () => e._zod.def.innerType),
      (e.removeDefault = e.unwrap);
  }),
  rE = em("ZodPrefault", (e, t) => {
    nS.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) =>
        ((e, t, n, i) => {
          let r = e._zod.def;
          if ((nX(r.innerType, t, i), (t.seen.get(e).ref = r.innerType), "input" !== t.io)) return;
          let a = iv(r.defaultValue, e, t, n, i);
          a !== im && (n._prefault = a);
        })(e, t, n, i)),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  rC = em("ZodNonOptional", (e, t) => {
    nx.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        let r;
        nX((r = e._zod.def).innerType, t, i), (t.seen.get(e).ref = r.innerType);
      }),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  rD = em("ZodCatch", (e, t) => {
    nT.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) =>
        ((e, t, n, i) => {
          let r,
            a = e._zod.def;
          nX(a.innerType, t, i), (t.seen.get(e).ref = a.innerType);
          try {
            r = a.catchValue(void 0);
          } catch {
            nG(e, t, n, i, "Dynamic catch values are not supported in JSON Schema");
            return;
          }
          n.default = r;
        })(e, t, n, i)),
      (e.unwrap = () => e._zod.def.innerType),
      (e.removeCatch = e.unwrap);
  }),
  rZ = em("ZodPipe", (e, t) => {
    nI.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        let r, a, o;
        (a = (r = e._zod.def).in._zod.traits.has("$ZodTransform")),
          nX((o = "input" === t.io ? (a ? r.out : r.in) : r.out), t, i),
          (t.seen.get(e).ref = o);
      }),
      (e.in = t.in),
      (e.out = t.out);
  });
function rM(e, t) {
  return new rZ({
    type: "pipe",
    in: e,
    out: t,
  });
}
let rF = em("ZodReadonly", (e, t) => {
    nN.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        let r;
        nX((r = e._zod.def).innerType, t, i), (t.seen.get(e).ref = r.innerType), (n.readOnly = !0);
      }),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  rR = em("ZodCustom", (e, t) => {
    nC.init(e, t),
      iJ.init(e, t),
      (e._zod.processJSONSchema = (t, n, i) => {
        nG(e, t, n, i, "Custom types cannot be represented in JSON Schema");
      });
  });
function rU(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function rJ(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        rU(a, i, r, o, l, "next", e);
      }
      function l(e) {
        rU(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
let rL = rg({
    value: iq(),
    expiresAt: rl(),
  }),
  rK = new (class {
    get(e) {
      return rJ(function* () {
        let t,
          n = yield Widget.storage.get(e);
        if (!n) return null;
        let i =
          "string" == typeof n
            ? (function (e, t) {
                let n = eZ(e);
                if (!n) return null;
                let { success: i, data: r, error: a } = t.safeParse(n);
                return i ? r : (console.warn(`Failed to parse JSON with Zod: ${e}`, a), null);
              })(n, rL)
            : (t = rL.safeParse(n)).success
              ? t.data
              : null;
        return i
          ? i.expiresAt < Date.now()
            ? (console.warn(`Storage value for key: ${e} has expired`), this.remove(e), null)
            : i.value
          : (console.warn(`Failed to parse storage value for key: ${e}`), this.remove(e), null);
      }).call(this);
    }
    set(e, t, n) {
      var i;
      let r = null != (i = null == n ? void 0 : n.ttl) ? i : this.defaultTTL,
        a = Date.now() + r,
        o = rL.parse({
          value: t,
          expiresAt: a,
        });
      return Widget.storage.set(e, JSON.stringify(o));
    }
    remove(e) {
      return Widget.storage.remove(e);
    }
    clear() {
      return Widget.storage.clear();
    }
    getJson(e) {
      return rJ(function* () {
        let t = yield this.get(e);
        return t ? eZ(t) : null;
      }).call(this);
    }
    setJson(e, t, n) {
      return this.set(e, JSON.stringify(t), n);
    }
    constructor() {
      var e;
      (e = "defaultTTL") in this
        ? Object.defineProperty(this, e, {
            value: 300000,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (this[e] = 300000);
    }
  })();
(f = {
  get: Widget.http.get.bind(Widget.http),
  post: Widget.http.post.bind(Widget.http),
}),
  eD.initializeAdapter(f),
  eD.initializeStorageAdapter(rK);
class rq {
  debug(e, ...t) {
    console.debug(`[${this.name}] ${e}`, ...t);
  }
  info(e, ...t) {
    console.info(`[${this.name}] ${e}`, ...t);
  }
  warn(e, ...t) {
    console.warn(`[${this.name}] ${e}`, ...t);
  }
  error(e, ...t) {
    console.error(`[${this.name}] ${e}`, ...t);
  }
  constructor(e) {
    var t, n;
    (n = void 0),
      (t = "name") in this
        ? Object.defineProperty(this, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (this[t] = n),
      (this.name = e);
  }
}
function rB(e) {
  return new iK(
    nM({
      type: "string",
      coerce: !0,
      ...K(e),
    }),
  );
}
function rW(e) {
  return new ro(
    nM({
      type: "number",
      coerce: !0,
      checks: [],
      ...K(e),
    }),
  );
}
function rH(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
e_({
  localeError:
    ((c = {
      string: {
        unit: "字符",
        verb: "包含",
      },
      file: {
        unit: "字节",
        verb: "包含",
      },
      array: {
        unit: "项",
        verb: "包含",
      },
      set: {
        unit: "项",
        verb: "包含",
      },
      map: {
        unit: "项",
        verb: "包含",
      },
    }),
    (d = {
      regex: "输入",
      email: "电子邮件",
      url: "URL",
      emoji: "表情符号",
      uuid: "UUID",
      uuidv4: "UUIDv4",
      uuidv6: "UUIDv6",
      nanoid: "nanoid",
      guid: "GUID",
      cuid: "cuid",
      cuid2: "cuid2",
      ulid: "ULID",
      xid: "XID",
      ksuid: "KSUID",
      datetime: "ISO日期时间",
      date: "ISO日期",
      time: "ISO时间",
      duration: "ISO时长",
      ipv4: "IPv4地址",
      ipv6: "IPv6地址",
      mac: "MAC地址",
      cidrv4: "IPv4网段",
      cidrv6: "IPv6网段",
      base64: "base64编码字符串",
      base64url: "base64url编码字符串",
      json_string: "JSON字符串",
      e164: "E.164号码",
      credit_card: "信用卡号",
      currency_code: "货币代码",
      iban: "IBAN",
      jwt: "JWT",
      template_literal: "输入",
    }),
    (p = {
      nan: "NaN",
      number: "数字",
      array: "数组",
      null: "空值(null)",
    }),
    (e) => {
      switch (e.code) {
        case "invalid_type": {
          let t = p[e.expected] ?? e.expected,
            n = eo(e.input),
            i = p[n] ?? n;
          if (/^[A-Z]/.test(e.expected)) return `无效输入：期望 instanceof ${e.expected}，实际接收 ${i}`;
          return `无效输入：期望 ${t}，实际接收 ${i}`;
        }
        case "invalid_value":
          if (1 === e.values.length) return `无效输入：期望 ${q(e.values[0])}`;
          return `无效选项：期望以下之一 ${z(e.values, "|")}`;
        case "too_big": {
          let t = e.inclusive ? "<=" : "<",
            n = c[e.origin] ?? null;
          if (n) return `数值过大：期望 ${e.origin ?? "值"} ${t}${e.maximum.toString()} ${n.unit ?? "个元素"}`;
          return `数值过大：期望 ${e.origin ?? "值"} ${t}${e.maximum.toString()}`;
        }
        case "too_small": {
          let t = e.inclusive ? ">=" : ">",
            n = c[e.origin] ?? null;
          if (n) return `数值过小：期望 ${e.origin} ${t}${e.minimum.toString()} ${n.unit}`;
          return `数值过小：期望 ${e.origin} ${t}${e.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === e.format) return `无效字符串：必须以 "${e.prefix}" 开头`;
          if ("ends_with" === e.format) return `无效字符串：必须以 "${e.suffix}" 结尾`;
          if ("includes" === e.format) return `无效字符串：必须包含 "${e.includes}"`;
          if ("regex" === e.format) return `无效字符串：必须满足正则表达式 ${e.pattern}`;
          return `无效${d[e.format] ?? e.format}`;
        case "not_multiple_of":
          return `无效数字：必须是 ${e.divisor} 的倍数`;
        case "unrecognized_keys":
          return `出现未知的键(key): ${z(e.keys, ", ")}`;
        case "invalid_key":
          return `${e.origin} 中的键(key)无效`;
        case "invalid_union":
        default:
          return "无效输入";
        case "invalid_element":
          return `${e.origin} 中包含无效值(value)`;
      }
    }),
});
let rV = new rq("TMDB");
rg({
  id: rl(),
  title: iq().optional(),
  name: iq().optional(),
  poster_path: iq().nullish(),
  backdrop_path: iq().nullish(),
  release_date: iq().nullish(),
  first_air_date: iq().nullish(),
  vote_average: rl().nullish(),
  overview: iq().nullish(),
  genres: rv(
    rg({
      id: rl(),
      name: iq(),
    }),
  ).optional(),
});
let rG = rg({
    id: rl(),
    title: iq().optional(),
    name: iq().optional(),
    original_title: iq().optional(),
    original_name: iq().optional(),
    original_language: iq().nullish(),
    origin_country: rv(iq()).optional(),
    poster_path: iq().nullish(),
    backdrop_path: iq().nullish(),
    release_date: iq().nullish(),
    first_air_date: iq().nullish(),
    vote_average: rl().nullish(),
    overview: iq().nullish(),
    popularity: rl().nullish(),
  }),
  rX = rg({
    results: rv(rG).default([]),
  }),
  rY = /[\u3400-\u9fff]/,
  rQ = {
    一: 1,
    二: 2,
    两: 2,
    三: 3,
    四: 4,
    五: 5,
    六: 6,
    七: 7,
    八: 8,
    九: 9,
    十: 10,
  };
function r0(e) {
  return e
    .trim()
    .toLocaleLowerCase()
    .replace(/[\s·•・:：!！?？,，.。、'"“”‘’\-—–_~～()（）[\]【】《》「」『』]/g, "");
}
function r1(e) {
  if (!e) return null;
  let t = /^(\d{4})/.exec(e.trim());
  if (!t) return null;
  let n = Number(t[1]);
  return Number.isSafeInteger(n) ? n : null;
}
function r2(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function r3(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        r2(a, i, r, o, l, "next", e);
      }
      function l(e) {
        r2(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function r4(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        var i;
        (i = n[t]),
          t in e
            ? Object.defineProperty(e, t, {
                value: i,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = i);
      });
  }
  return e;
}
let r5 = "charts:detail:";
function r9(e, t) {
  return r3(function* () {
    var n, i;
    let r = e.filter((e) => e.nativeId.trim() && e.title.trim());
    if (!r.length) return [];
    let a = yield ((n = (e) =>
        r3(function* () {
          var n, i, r, a, o, l, s, u, c, d, p;
          let f,
            h,
            m = yield ((n = t.language),
            ((i = function* () {
              let t = `charts:tmdb:search:${e.platform}:${e.nativeId}:${n}`,
                i = yield rK.getJson(t);
              if (i) return i.found ? i.match : null;
              let r = (function (e) {
                let t = [],
                  n = new Set(),
                  i = (e, i, r) => {
                    let a = e.trim(),
                      o = r0(a);
                    !a ||
                      !o ||
                      n.has(o) ||
                      (n.add(o),
                      t.push({
                        query: a,
                        strippedSeason: i,
                        inferredSeason: r,
                      }));
                  },
                  r = e
                    .replace(
                      /\s*[[【(（][^\]】)）]*(?:版|语|配音|独播|限免|会员|纯享|加更|精编|4k|hd|抢先|未删减|彩蛋|特辑)[^\]】)）]*[\]】)）]/gi,
                      "",
                    )
                    .replace(/\s*(?:首播|独播|普通话版|国语版|粤语版|完整版|未删减版)$/gi, "")
                    .trim(),
                  a = /(?:年番|特别篇|番外篇|剧场版|\bSP\b|\bOVA\b|[·•・:：]\s*[^·•・:：]+篇$)/i.test(r),
                  o = /第\s*([0-9一二三四五六七八九十百零两]+)\s*[季部辑]/i.exec(r),
                  l = o
                    ? (function (e) {
                        let t = e.trim();
                        if (/^\d+$/.test(t)) {
                          let e = Number(t);
                          return Number.isSafeInteger(e) && e >= 1 && e <= 99 ? e : null;
                        }
                        return t in rQ
                          ? rQ[t]
                          : 2 === t.length && "十" === t[0] && t[1] in rQ
                            ? 10 + rQ[t[1]]
                            : 2 === t.length && "十" === t[1] && t[0] in rQ
                              ? 10 * rQ[t[0]]
                              : 3 === t.length && "十" === t[1] && t[0] in rQ && t[2] in rQ
                                ? 10 * rQ[t[0]] + rQ[t[2]]
                                : null;
                      })(o[1])
                    : null;
                i(r, !1, a ? null : null != l ? l : 1);
                let s = r
                  .replace(/\s*第\s*[0-9一二三四五六七八九十百零两]+\s*[季部辑期话回篇].*$/i, "")
                  .replace(/\s*(?:年番|特别篇|番外篇|剧场版|SP|OVA)(?:\s*[0-9一二三四五六七八九十]+)?$/i, "")
                  .trim();
                i(s, !0, a ? null : l);
                let u = s.replace(/[·•・:：]\s*[^·•・:：]+篇$/, "").trim();
                i(u, !0, null);
                let c = /^(.{2,}?[\u3400-\u9fff])\s*([1-9][0-9]?)$/.exec(u);
                if (c) {
                  let e = Number(c[2]);
                  i(c[1], !0, !a && Number.isSafeInteger(e) && e >= 1 ? e : null);
                }
                return t;
              })(e.title);
              if (!r.length) return null;
              let a =
                  "movie" === e.mediaType
                    ? ["movie"]
                    : "tv" === e.mediaType
                      ? e.allowMovieFallback
                        ? ["tv", "movie"]
                        : ["tv"]
                      : ["tv", "movie"],
                o = r1(e.releaseDate),
                l = rY.test(e.title),
                s = null,
                u = !1;
              for (let e of a) {
                for (let t of r) {
                  let i = r0(t.query);
                  try {
                    let r = yield Widget.tmdb.get(`search/${e}`, {
                        params: {
                          query: t.query,
                          language: n,
                          include_adult: "false",
                        },
                      }),
                      a = rX.safeParse(r);
                    if (!a.success) continue;
                    let u = [];
                    for (let n of a.data.results) {
                      let r = (function (e, t, n, i, r, a) {
                        var o, l, s, u, c, d, p, f, h;
                        if (
                          !Number.isSafeInteger(e.id) ||
                          e.id <= 0 ||
                          ![e.title, e.name, e.original_title, e.original_name]
                            .filter((e) => "string" == typeof e && e.trim().length > 0)
                            .map(r0)
                            .includes(t)
                        )
                          return null;
                        let m = r1(null != (o = e.release_date) ? o : e.first_air_date),
                          v = r ? 80 : 100,
                          y = !1;
                        if (null !== i && null !== m) {
                          let e = Math.abs(m - i);
                          if ((0 === e && (y = !0), "movie" === n)) {
                            if (0 === e) v += 25;
                            else if (1 === e) v += 12;
                            else if (e > 2 && !r) return null;
                          } else if (r) {
                            if (m > i + 1) return null;
                            0 === e && (v += 10);
                          } else 0 === e ? (v += 20) : 1 === e && (v += 10);
                        }
                        return (
                          a &&
                            ("zh" === e.original_language ||
                              "cn" === e.original_language ||
                              (null == (l = e.origin_country)
                                ? void 0
                                : l.some((e) => "CN" === e || "TW" === e || "HK" === e))) &&
                            (v += 15),
                          e.poster_path && (v += 5),
                          "number" == typeof e.popularity &&
                            e.popularity > 0 &&
                            (v += Math.min(10, 3 * Math.log10(e.popularity + 1))),
                          {
                            candidate: e,
                            meta: {
                              id: e.id,
                              mediaType: n,
                              title: (null == (p = null != (s = e.title) ? s : e.name) ? void 0 : p.trim()) || void 0,
                              posterPath: null != (u = e.poster_path) ? u : void 0,
                              backdropPath: null != (c = e.backdrop_path) ? c : void 0,
                              releaseDate:
                                (null == (f = null != (d = e.release_date) ? d : e.first_air_date)
                                  ? void 0
                                  : f.trim()) || void 0,
                              rating: (function (e) {
                                if ("number" == typeof e && Number.isFinite(e) && !(e <= 0))
                                  return Number(e.toFixed(1));
                              })(e.vote_average),
                              description: (null == (h = e.overview) ? void 0 : h.trim()) || void 0,
                            },
                            score: v,
                            exactYearMatch: y,
                          }
                        );
                      })(n, i, e, o, t.strippedSeason, l);
                      r && u.push(r);
                    }
                    if (u.length) {
                      u.sort((e, t) => t.score - e.score);
                      let n = u[0],
                        i = u.filter((e) => e.exactYearMatch),
                        r = 1 === u.length || (n.exactYearMatch && 1 === i.length),
                        a = "tv" === e ? t.inferredSeason : null;
                      (!s || n.score > s.score) &&
                        (s = {
                          score: n.score,
                          match: {
                            meta: n.meta,
                            highConfidence: r,
                            inferredSeason: a,
                          },
                        });
                    }
                    if (s && !t.strippedSeason) break;
                  } catch (e) {
                    (u = !0), rV.warn("TMDB search failed", t.query, e instanceof Error ? e.message : e);
                  }
                }
                if (s) break;
              }
              return s
                ? (rK.setJson(
                    t,
                    {
                      found: !0,
                      match: s.match,
                    },
                    {
                      ttl: 86400000,
                    },
                  ),
                  s.match)
                : (u ||
                    rK.setJson(
                      t,
                      {
                        found: !1,
                      },
                      {
                        ttl: 7200000,
                      },
                    ),
                  null);
            }),
            function () {
              var e = this,
                t = arguments;
              return new Promise(function (n, r) {
                var a = i.apply(e, t);
                function o(e) {
                  rH(a, n, r, o, l, "next", e);
                }
                function l(e) {
                  rH(a, n, r, o, l, "throw", e);
                }
                o(void 0);
              });
            })());
          return m
            ? r4(
                {
                  id: (r = m.meta).id,
                  type: "tmdb",
                  mediaType: r.mediaType,
                  title: null != (a = r.title) ? a : e.title,
                },
                e.subtitle
                  ? {
                      subtitle: e.subtitle,
                    }
                  : {},
                r.posterPath || e.posterUrl
                  ? {
                      posterPath: null != (o = r.posterPath) ? o : e.posterUrl,
                    }
                  : {},
                r.backdropPath || e.backdropUrl
                  ? {
                      backdropPath: null != (l = r.backdropPath) ? l : e.backdropUrl,
                    }
                  : {},
                r.releaseDate || e.releaseDate
                  ? {
                      releaseDate: null != (s = r.releaseDate) ? s : e.releaseDate,
                    }
                  : {},
                void 0 !== r.rating
                  ? {
                      rating: r.rating,
                    }
                  : void 0 !== e.rating
                    ? {
                        rating: e.rating,
                      }
                    : {},
                r.description || e.description
                  ? {
                      description: null != (u = r.description) ? u : e.description,
                    }
                  : {},
                r.genreTitle || e.genreTitle
                  ? {
                      genreTitle: null != (c = r.genreTitle) ? c : e.genreTitle,
                    }
                  : {},
              )
            : t.skipUnmatched
              ? null
              : ((h = r4(
                  {
                    id: (f = `${e.platform}:${e.nativeId}`),
                    type: "url",
                    link: f,
                    mediaType: null != (d = e.mediaType) ? d : "tv",
                    title: e.title,
                  },
                  e.subtitle
                    ? {
                        subtitle: e.subtitle,
                      }
                    : {},
                  e.posterUrl
                    ? {
                        posterPath: e.posterUrl,
                      }
                    : {},
                  e.backdropUrl
                    ? {
                        backdropPath: e.backdropUrl,
                      }
                    : {},
                  e.posterUrl || e.backdropUrl
                    ? {
                        coverUrl: null != (p = e.posterUrl) ? p : e.backdropUrl,
                      }
                    : {},
                  e.releaseDate
                    ? {
                        releaseDate: e.releaseDate,
                      }
                    : {},
                  void 0 !== e.rating
                    ? {
                        rating: e.rating,
                      }
                    : {},
                  e.description
                    ? {
                        description: e.description,
                      }
                    : {},
                  e.genreTitle
                    ? {
                        genreTitle: e.genreTitle,
                      }
                    : {},
                )),
                rK.setJson(`${r5}${f}`, h, {
                  ttl: 7200000,
                }),
                h);
        })()),
      r3(function* () {
        let e = Array(r.length),
          t = 0,
          i = Array.from(
            {
              length: Math.min(6, r.length),
            },
            () =>
              r3(function* () {
                for (; t < r.length; ) {
                  let i = t;
                  (t += 1), (e[i] = yield n(r[i]));
                }
              })(),
          );
        return (yield Promise.all(i), e);
      })()),
      o = new Set(),
      l = [];
    for (let e of a) {
      if (!e) continue;
      let t = `${e.type}:${null != ((i = e.mediaType)) ? i : ""}:${e.id}`;
      o.has(t) || (o.add(t), l.push(e));
    }
    return l;
  })();
}
let r6 = rg({
  language: iq().trim().catch("zh-CN"),
  "global.tmdb.skipUnmatched": rS(["true", "false"])
    .catch("true")
    .transform((e) => "true" === e),
}).transform((e) => ({
  language: e.language || "zh-CN",
  skipUnmatched: e["global.tmdb.skipUnmatched"],
}));
function r7(e) {
  return r6.parse(e);
}
function r8(e) {
  let t = Number(null != e ? e : 1);
  return !Number.isSafeInteger(t) || t < 1 ? 1 : t;
}
let ae = r_({
    season_id: rk([rl(), iq()]).transform((e) => String(e)),
    title: iq().optional().default(""),
    cover: iq().optional().default(""),
    ss_horizontal_cover: iq().optional().default(""),
    desc: iq().optional().default(""),
    badge: iq().optional().default(""),
    rating: iq().optional().default(""),
    rank: rl().optional(),
    icon_font: r_({
      text: iq().optional(),
    }).optional(),
    stat: r_({
      view: rl().optional(),
      follow: rl().optional(),
    }).optional(),
    new_ep: r_({
      cover: iq().optional(),
      index_show: iq().optional(),
    }).optional(),
  }),
  at = r_({
    code: rl().optional(),
    message: iq().optional(),
    data: r_({
      list: rv(ae).optional().default([]),
    }).optional(),
  }),
  an = r_({
    season_id: rk([rl(), iq()]).transform((e) => String(e)),
    title: iq().optional().default(""),
    subTitle: iq().optional().default(""),
    cover: iq().optional().default(""),
    badge: iq().optional().default(""),
    index_show: iq().optional().default(""),
    order: iq().optional().default(""),
    score: rk([iq(), rl()])
      .optional()
      .transform((e) => (null == e ? "" : String(e))),
    first_ep: r_({
      cover: iq().optional(),
    }).optional(),
  }),
  ai = r_({
    code: rl().optional(),
    message: iq().optional(),
    data: r_({
      has_next: rl().optional(),
      num: rl().optional(),
      size: rl().optional(),
      total: rl().optional(),
      list: rv(an).optional().default([]),
    }).optional(),
  });
function ar(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function aa(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        ar(a, i, r, o, l, "next", e);
      }
      function l(e) {
        ar(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function ao(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function al(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        ao(e, t, n[t]);
      });
  }
  return e;
}
function as(e, t) {
  return (
    (t = null != t ? t : {}),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : (function (e) {
          var t = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
          }
          return t;
        })(Object(t)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
        }),
    e
  );
}
let au = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.bilibili.com",
    Referer: "https://www.bilibili.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  ac = [
    {
      key: "bangumi",
      title: "番剧",
      seasonType: "1",
      mediaType: "tv",
    },
    {
      key: "guochuang",
      title: "国创",
      seasonType: "4",
      mediaType: "tv",
    },
    {
      key: "movie",
      title: "电影",
      seasonType: "2",
      mediaType: "movie",
    },
    {
      key: "tv",
      title: "电视剧",
      seasonType: "5",
      mediaType: "tv",
    },
    {
      key: "doco",
      title: "纪录片",
      seasonType: "3",
      mediaType: "tv",
      allowMovieFallback: !0,
    },
    {
      key: "variety",
      title: "综艺",
      seasonType: "7",
      mediaType: "tv",
    },
  ],
  ad = ac[0],
  ap = new Map(ac.map((e) => [e.key, e]));
function af(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = ap.get(n)) ? t : ad;
}
let ah = {
  bangumi: [
    {
      title: "热播榜（3日）",
      value: "rank:3",
    },
    {
      title: "周榜（7日）",
      value: "rank:7",
    },
    {
      title: "追番榜",
      value: "index:3",
    },
    {
      title: "播放榜",
      value: "index:2",
    },
    {
      title: "高分榜",
      value: "index:4",
    },
    {
      title: "弹幕榜",
      value: "index:1",
    },
    {
      title: "新番榜",
      value: "index:5",
    },
    {
      title: "更新榜",
      value: "index:0",
    },
  ],
  guochuang: [
    {
      title: "热播榜（3日）",
      value: "rank:3",
    },
    {
      title: "周榜（7日）",
      value: "rank:7",
    },
    {
      title: "追番榜",
      value: "index:3",
    },
    {
      title: "播放榜",
      value: "index:2",
    },
    {
      title: "高分榜",
      value: "index:4",
    },
    {
      title: "弹幕榜",
      value: "index:1",
    },
    {
      title: "新番榜",
      value: "index:5",
    },
    {
      title: "更新榜",
      value: "index:0",
    },
  ],
  movie: [
    {
      title: "热播榜（3日）",
      value: "rank:3",
    },
    {
      title: "周榜（7日）",
      value: "rank:7",
    },
    {
      title: "播放榜",
      value: "index:2",
    },
    {
      title: "高分榜",
      value: "index:4",
    },
    {
      title: "弹幕榜",
      value: "index:1",
    },
    {
      title: "新片榜",
      value: "index:6",
    },
    {
      title: "追看榜",
      value: "index:3",
    },
  ],
  tv: [
    {
      title: "热播榜（3日）",
      value: "rank:3",
    },
    {
      title: "周榜（7日）",
      value: "rank:7",
    },
    {
      title: "追剧榜",
      value: "index:3",
    },
    {
      title: "播放榜",
      value: "index:2",
    },
    {
      title: "高分榜",
      value: "index:4",
    },
    {
      title: "弹幕榜",
      value: "index:1",
    },
    {
      title: "新剧榜",
      value: "index:6",
    },
    {
      title: "更新榜",
      value: "index:0",
    },
  ],
  doco: [
    {
      title: "热播榜（3日）",
      value: "rank:3",
    },
    {
      title: "周榜（7日）",
      value: "rank:7",
    },
    {
      title: "播放榜",
      value: "index:2",
    },
    {
      title: "追剧榜",
      value: "index:3",
    },
    {
      title: "高分榜",
      value: "index:4",
    },
    {
      title: "弹幕榜",
      value: "index:1",
    },
    {
      title: "新片榜",
      value: "index:6",
    },
    {
      title: "更新榜",
      value: "index:0",
    },
  ],
  variety: [
    {
      title: "热播榜（3日）",
      value: "rank:3",
    },
    {
      title: "周榜（7日）",
      value: "rank:7",
    },
    {
      title: "播放榜",
      value: "index:2",
    },
    {
      title: "追看榜",
      value: "index:3",
    },
    {
      title: "高分榜",
      value: "index:4",
    },
    {
      title: "弹幕榜",
      value: "index:1",
    },
    {
      title: "更新榜",
      value: "index:0",
    },
  ],
};
function am(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
function av(e) {
  let t = /^(\d+(?:\.\d+)?)/.exec(String(null != e ? e : "").trim());
  if (!t) return;
  let n = Number(t[1]);
  return Number.isFinite(n) && n > 0 ? n : void 0;
}
function ay(e) {
  let t = String(null != e ? e : "").trim(),
    n = /^(\d{4}-\d{2}-\d{2})/.exec(t);
  if (n) return n[1];
  let i = /^(\d{4})年(\d{1,2})月(\d{1,2})日/.exec(t);
  if (i) return `${i[1]}-${i[2].padStart(2, "0")}-${i[3].padStart(2, "0")}`;
}
function ag(e) {
  let t = e.trim();
  return t ? (/^ss\d+$/i.test(t) ? t.toLowerCase() : `ss${t}`) : "";
}
class a_ {
  fetchPgcRank(e, t, n) {
    return aa(function* () {
      var i, r, a;
      let o =
          null !=
          (i =
            null ==
              (a = (yield this.fetch.get("https://api.bilibili.com/pgc/season/rank/web/list", {
                params: {
                  day: t,
                  season_type: e.seasonType,
                },
                schema: at,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:bilibili:rank:${e.seasonType}:${t}`,
                  ttl: 300000,
                },
              })).data) || null == (r = a.data)
              ? void 0
              : r.list)
            ? i
            : [],
        l = (n - 1) * 20;
      if (l >= o.length) return [];
      let s = o.slice(l, l + 20),
        u = [];
      for (let t = 0; t < s.length; t += 1) {
        let n = (function (e, t, n) {
          var i, r, a, o, l;
          let s = ag(e.season_id),
            u = e.title.trim();
          if (!s || !u) return null;
          let c = ay((null == (r = e.new_ep) || null == (i = r.index_show) ? void 0 : i.trim()) || ""),
            d = av(e.rating),
            p =
              [
                void 0 !== d ? `${d}分` : void 0,
                (function (e, t) {
                  let n = null == e ? void 0 : e.trim();
                  return n
                    ? n.endsWith("播放")
                      ? n
                      : `${n}播放`
                    : "number" == typeof t && Number.isFinite(t) && t > 0
                      ? t >= 100000000
                        ? `${(t / 100000000).toFixed(1)}亿播放`
                        : t >= 10000
                          ? `${(t / 10000).toFixed(1)}万播放`
                          : `${Math.round(t)}播放`
                      : void 0;
                })(null == (a = e.icon_font) ? void 0 : a.text, null == (o = e.stat) ? void 0 : o.view),
              ]
                .filter(Boolean)
                .join(" · ") || void 0,
            f = am(e.cover),
            h = am(e.ss_horizontal_cover || (null == (l = e.new_ep) ? void 0 : l.cover));
          return al(
            as(
              al(
                as(
                  al(
                    {
                      platform: "bilibili",
                      nativeId: s,
                      title: u,
                    },
                    p
                      ? {
                          subtitle: p,
                        }
                      : {},
                  ),
                  {
                    mediaType: n.mediaType,
                  },
                ),
                n.allowMovieFallback
                  ? {
                      allowMovieFallback: !0,
                    }
                  : {},
              ),
              {
                rank: e.rank && e.rank > 0 ? e.rank : t,
              },
            ),
            f
              ? {
                  posterUrl: f,
                }
              : {},
            h
              ? {
                  backdropUrl: h,
                }
              : {},
            c
              ? {
                  releaseDate: c,
                }
              : {},
            void 0 !== d
              ? {
                  rating: d,
                }
              : {},
          );
        })(s[t], l + t + 1, e);
        n && u.push(n);
      }
      return u;
    }).call(this);
  }
  fetchPgcIndex(e, t, n) {
    return aa(function* () {
      var i, r, a;
      let o =
          null !=
          (i =
            null ==
              (a = (yield this.fetch.get("https://api.bilibili.com/pgc/season/index/result", {
                params: {
                  st: e.seasonType,
                  season_type: e.seasonType,
                  type: "1",
                  order: t,
                  sort: "0",
                  page: String(n),
                  pagesize: String(20),
                  season_version: "-1",
                  spoken_language_type: "-1",
                  area: "-1",
                  is_finish: "-1",
                  copyright: "-1",
                  season_status: "-1",
                  season_month: "-1",
                  year: "-1",
                  style_id: "-1",
                },
                schema: ai,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:bilibili:index:${e.seasonType}:${t}:${n}`,
                  ttl: 300000,
                },
              })).data) || null == (r = a.data)
              ? void 0
              : r.list)
            ? i
            : [],
        l = [];
      for (let t = 0; t < o.length; t += 1) {
        let i = (n - 1) * 20 + t + 1,
          r = (function (e, t, n) {
            var i;
            let r = ag(e.season_id),
              a = e.title.trim();
            if (!r || !a) return null;
            let o = ay(e.index_show.trim()),
              l = av(e.score),
              s = e.subTitle.trim() || void 0,
              u = e.order.trim() || void 0,
              c = s || u || (void 0 !== l ? `${l}分` : void 0) || void 0,
              d = am(e.cover),
              p = am(null == (i = e.first_ep) ? void 0 : i.cover);
            return al(
              as(
                al(
                  as(
                    al(
                      {
                        platform: "bilibili",
                        nativeId: r,
                        title: a,
                      },
                      c
                        ? {
                            subtitle: c,
                          }
                        : {},
                      s
                        ? {
                            description: s,
                          }
                        : {},
                    ),
                    {
                      mediaType: n.mediaType,
                    },
                  ),
                  n.allowMovieFallback
                    ? {
                        allowMovieFallback: !0,
                      }
                    : {},
                ),
                {
                  rank: t,
                },
              ),
              d
                ? {
                    posterUrl: d,
                  }
                : {},
              p
                ? {
                    backdropUrl: p,
                  }
                : {},
              o
                ? {
                    releaseDate: o,
                  }
                : {},
              void 0 !== l
                ? {
                    rating: l,
                  }
                : {},
            );
          })(o[t], i, e);
        r && l.push(r);
      }
      return l;
    }).call(this);
  }
  fetchChart(e, t, n) {
    return aa(function* () {
      var i, r;
      let a,
        o,
        l = af(e),
        [s, u] = ((i = l.key),
        (a = ah[i]),
        (o = String(null != t ? t : "").trim()),
        null != (r = a.find((e) => e.value === o)) ? r : a[0]).value.split(":");
      return "index" === s ? this.fetchPgcIndex(l, u || "2", n) : this.fetchPgcRank(l, u || "3", n);
    }).call(this);
  }
  constructor() {
    ao(
      this,
      "fetch",
      new eD({
        headers: au,
      }),
    );
  }
}
function ab(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function ak(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function aw(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        ak(a, i, r, o, l, "next", e);
      }
      function l(e) {
        ak(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function aO(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function a$(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        aO(e, t, n[t]);
      });
  }
  return e;
}
ac.map((e) => ({
  title: e.title,
  value: e.key,
}));
let az = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: "https://movie.douban.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  },
  aS = [
    {
      type: "movie",
      tag: "热门",
      title: "热门电影",
    },
    {
      type: "movie",
      tag: "最新",
      title: "最新电影",
    },
    {
      type: "movie",
      tag: "经典",
      title: "经典电影",
    },
    {
      type: "movie",
      tag: "豆瓣高分",
      title: "高分电影",
    },
    {
      type: "movie",
      tag: "冷门佳片",
      title: "冷门佳片",
    },
    {
      type: "movie",
      tag: "华语",
      title: "华语电影",
    },
    {
      type: "movie",
      tag: "欧美",
      title: "欧美电影",
    },
    {
      type: "movie",
      tag: "日本",
      title: "日本电影",
    },
    {
      type: "movie",
      tag: "韩国",
      title: "韩国电影",
    },
    {
      type: "tv",
      tag: "热门",
      title: "热门剧集",
    },
    {
      type: "tv",
      tag: "国产剧",
      title: "国产剧",
    },
    {
      type: "tv",
      tag: "美剧",
      title: "美剧",
    },
    {
      type: "tv",
      tag: "英剧",
      title: "英剧",
    },
    {
      type: "tv",
      tag: "日剧",
      title: "日剧",
    },
    {
      type: "tv",
      tag: "韩剧",
      title: "韩剧",
    },
    {
      type: "tv",
      tag: "港剧",
      title: "港剧",
    },
    {
      type: "tv",
      tag: "日本动画",
      title: "日本动画",
    },
    {
      type: "tv",
      tag: "综艺",
      title: "综艺",
    },
    {
      type: "tv",
      tag: "纪录片",
      title: "纪录片",
    },
  ],
  ax = new Map(aS.map((e) => [`${e.type}:${e.tag}`, e])),
  aP = rg({
    subjects: rv(
      rg({
        id: iq(),
        title: iq(),
        rate: iq().catch(""),
        url: iq().catch(""),
        cover: iq().catch(""),
        episodes_info: iq().catch(""),
      }),
    ).default([]),
  });
class aj {
  fetchTagChart(e, t, n) {
    return aw(function* () {
      var i, r;
      return (
        null !=
        (i =
          null ==
          (r = (yield this.fetch.get(
            "https://movie.douban.com/j/search_subjects",
            {
              params: {
                type: e,
                tag: t,
                sort: "recommend",
                page_limit: 20,
                page_start: (n - 1) * 20,
              },
            },
            {
              schema: aP,
              successStatus: [200],
              cache: {
                cacheKey: `charts:douban:tag:${e}:${t}:${n}`,
                ttl: 1800000,
              },
            },
          )).data)
            ? void 0
            : r.subjects)
          ? i
          : []
      )
        .map((t, i) =>
          (function (e, t, n) {
            let i = e.id.trim(),
              r = e.title.trim();
            if (!i || !r) return null;
            let a = Number(e.rate),
              o = e.episodes_info.trim();
            return a$(
              {
                id: i,
                type: "douban",
                mediaType: "movie" === t ? "movie" : "tv",
                title: r,
              },
              o
                ? {
                    subtitle: o,
                  }
                : n > 0
                  ? {
                      subtitle: `No.${n}`,
                    }
                  : {},
              e.cover
                ? {
                    posterPath: e.cover,
                    coverUrl: e.cover,
                  }
                : {},
              Number.isFinite(a) && a > 0
                ? {
                    rating: Number(a.toFixed(1)),
                  }
                : {},
            );
          })(t, e, (n - 1) * 20 + i + 1),
        )
        .filter((e) => null !== e);
    }).call(this);
  }
  fetchTop250(e) {
    return aw(function* () {
      if (e < 1 || e > 10) return [];
      let t = (e - 1) * 25,
        n = `charts:douban:top250:${e}`,
        i = yield rK.getJson(n);
      if (i) return i;
      let r = yield Widget.http.get(`https://movie.douban.com/top250?start=${t}`, {
          headers: az,
        }),
        a = "string" == typeof r.data ? r.data : "",
        o = Widget.html.load(a),
        l = [];
      return (
        o("ol.grid_view > li").each((e, n) => {
          var i, r, a, s, u, c, d;
          let p = o(n),
            f = null != (i = p.find("a").attr("href")) ? i : "",
            h = null != (r = null == (u = /subject\/(\d+)/.exec(f)) ? void 0 : u[1]) ? r : "",
            m = p.find(".title").first().text().trim();
          if (!h || !m) return;
          let v = null != (a = null == (c = p.find("img").attr("src")) ? void 0 : c.trim()) ? a : "",
            y = Number(p.find(".rating_num").text().trim()),
            g = p.find(".bd p").first().text(),
            _ = null != (s = null == (d = /(\d{4})/.exec(g)) ? void 0 : d[1]) ? s : "",
            b = p.find(".inq").text().trim();
          l.push(
            a$(
              {
                id: h,
                type: "douban",
                mediaType: "movie",
                title: m,
                subtitle: `No.${t + e + 1}${_ ? ` · ${_}` : ""}`,
              },
              v
                ? {
                    posterPath: v,
                    coverUrl: v,
                  }
                : {},
              Number.isFinite(y) && y > 0
                ? {
                    rating: y,
                  }
                : {},
              b
                ? {
                    description: b,
                  }
                : {},
            ),
          );
        }),
        rK.setJson(n, l, {
          ttl: 1800000,
        }),
        l
      );
    })();
  }
  constructor() {
    aO(
      this,
      "fetch",
      new eD({
        headers: az,
      }),
    );
  }
}
function aT(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function aI(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        aT(a, i, r, o, l, "next", e);
      }
      function l(e) {
        aT(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
let aA = aS.map((e) => ({
    title: e.title,
    value: `${e.type}:${e.tag}`,
  })),
  aN = rg({
    title: iq().optional().default(""),
    img: iq().optional().default(""),
    imageCover: iq().optional().default(""),
    desc: iq().optional().default(""),
    tags: iq().optional().default(""),
    promptDesc: iq().optional().default(""),
    recIndex: iq().optional().default(""),
    badgeIndex: iq().optional().default(""),
    aid: rB().optional().default(""),
    id: rB().optional().default(""),
    tvid: rB().optional().default(""),
    order: rW().optional(),
    channelId: rW().optional(),
  }),
  aE = rg({
    code: rB().optional(),
    data: rg({
      items: rv(
        rg({
          name: iq().optional(),
          subCardTitle: iq().optional(),
          contents: rv(aN).optional().default([]),
        }),
      )
        .optional()
        .default([]),
    }).optional(),
  }).transform((e) => {
    var t, n, i, r;
    return null != (t = null == (r = e.data) || null == (i = r.items) || null == (n = i[0]) ? void 0 : n.contents)
      ? t
      : [];
  });
function aC(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function aD(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function aZ(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        aD(e, t, n[t]);
      });
  }
  return e;
}
let aM = "17.121.27187",
  aF = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.iqiyi.com",
    Referer: "https://www.iqiyi.com/ranks1/2/0",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  aR = [
    {
      key: "all",
      title: "全站",
      channelId: "-1",
    },
    {
      key: "tv",
      title: "电视剧",
      channelId: "2",
      mediaType: "tv",
    },
    {
      key: "movie",
      title: "电影",
      channelId: "1",
      mediaType: "movie",
    },
    {
      key: "variety",
      title: "综艺",
      channelId: "6",
      mediaType: "tv",
    },
    {
      key: "cartoon",
      title: "动漫",
      channelId: "4",
      mediaType: "tv",
    },
    {
      key: "doco",
      title: "纪录片",
      channelId: "3",
      mediaType: "tv",
      allowMovieFallback: !0,
    },
    {
      key: "child",
      title: "少儿",
      channelId: "15",
      mediaType: "tv",
    },
  ],
  aU = aR[1],
  aJ = new Map(aR.map((e) => [e.key, e]));
function aL(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = aJ.get(n)) ? t : aU;
}
let aK = {
  all: [
    {
      title: "热播榜",
      value: "0",
    },
    {
      title: "飙升榜",
      value: "-1",
    },
    {
      title: "热搜榜",
      value: "-10",
    },
    {
      title: "必看榜",
      value: "-6",
    },
    {
      title: "免费榜",
      value: "-18",
    },
    {
      title: "期待榜",
      value: "-8",
    },
    {
      title: "N 刷榜",
      value: "-21",
    },
  ],
  tv: [
    {
      title: "热播榜",
      value: "0",
    },
    {
      title: "飙升榜",
      value: "-1",
    },
    {
      title: "必看榜",
      value: "-6",
    },
    {
      title: "高分榜",
      value: "-4",
    },
    {
      title: "免费榜",
      value: "-18",
    },
    {
      title: "期待榜",
      value: "-8",
    },
    {
      title: "N 刷榜",
      value: "-21",
    },
    {
      title: "都市榜",
      value: "8014138172289033",
    },
    {
      title: "悬疑罪案榜",
      value: "5836257895783433",
    },
    {
      title: "古偶榜",
      value: "4560012032092733",
    },
    {
      title: "年代榜",
      value: "4087536347797533",
    },
    {
      title: "仙侠榜",
      value: "2702998094667233",
    },
    {
      title: "谍战榜",
      value: "3986463450987233",
    },
    {
      title: "家庭榜",
      value: "2375714428805633",
    },
    {
      title: "警匪榜",
      value: "7245663290192433",
    },
    {
      title: "喜剧榜",
      value: "3842875764248933",
    },
    {
      title: "励志榜",
      value: "2971723653646733",
    },
  ],
  movie: [
    {
      title: "热播榜",
      value: "0",
    },
    {
      title: "飙升榜",
      value: "-1",
    },
    {
      title: "热搜榜",
      value: "-10",
    },
    {
      title: "必看榜",
      value: "-6",
    },
    {
      title: "高分榜",
      value: "-4",
    },
    {
      title: "免费榜",
      value: "-18",
    },
    {
      title: "票房榜",
      value: "-22",
    },
    {
      title: "网络票房榜",
      value: "-23",
    },
    {
      title: "云影院票房榜",
      value: "-16",
    },
    {
      title: "N 刷榜",
      value: "-21",
    },
    {
      title: "动作榜",
      value: "7086834452347833",
    },
    {
      title: "科幻榜",
      value: "2771984357569433",
    },
    {
      title: "悬疑罪案榜",
      value: "5836257895783433",
    },
    {
      title: "喜剧榜",
      value: "3842875764248933",
    },
    {
      title: "奇幻榜",
      value: "8035796650176933",
    },
    {
      title: "枪战榜",
      value: "8201844980650933",
    },
    {
      title: "战争榜",
      value: "4705204050526533",
    },
    {
      title: "家庭榜",
      value: "2375714428805633",
    },
    {
      title: "青春榜",
      value: "8902937931540733",
    },
    {
      title: "恐怖榜",
      value: "7128547076428333",
    },
  ],
  variety: [
    {
      title: "热播榜",
      value: "0",
    },
    {
      title: "飙升榜",
      value: "-1",
    },
    {
      title: "必看榜",
      value: "-6",
    },
    {
      title: "高分榜",
      value: "-4",
    },
    {
      title: "真人秀榜",
      value: "7220796148913633",
    },
    {
      title: "搞笑榜",
      value: "4749323172149933",
    },
    {
      title: "音乐榜",
      value: "1733179584798033",
    },
    {
      title: "情感榜",
      value: "5844279554260833",
    },
    {
      title: "游戏榜",
      value: "2709415421448933",
    },
    {
      title: "旅行榜",
      value: "4529529729880233",
    },
    {
      title: "美食榜",
      value: "1295197031954033",
    },
    {
      title: "文化榜",
      value: "1026471472974333",
    },
    {
      title: "访谈榜",
      value: "7119723252103433",
    },
    {
      title: "益智榜",
      value: "8540358968380133",
    },
  ],
  cartoon: [
    {
      title: "热播榜",
      value: "0",
    },
    {
      title: "飙升榜",
      value: "-1",
    },
    {
      title: "热搜榜",
      value: "-10",
    },
    {
      title: "国漫榜",
      value: "8052642132978633",
    },
    {
      title: "日漫榜",
      value: "6234934322090433",
    },
    {
      title: "必看榜",
      value: "-6",
    },
    {
      title: "高分榜",
      value: "-4",
    },
    {
      title: "免费榜",
      value: "-18",
    },
    {
      title: "期待榜",
      value: "-8",
    },
    {
      title: "热血榜",
      value: "1521407801005233",
    },
    {
      title: "奇幻榜",
      value: "8035796650176933",
    },
    {
      title: "动作榜",
      value: "7086834452347833",
    },
    {
      title: "推理榜",
      value: "7174270529747233",
    },
    {
      title: "恋爱榜",
      value: "1843878471780633",
    },
    {
      title: "冒险榜",
      value: "5354958387163433",
    },
    {
      title: "搞笑榜",
      value: "1708312443519433",
    },
    {
      title: "校园榜",
      value: "4022560914133933",
    },
    {
      title: "日常榜",
      value: "7226411309847633",
    },
    {
      title: "泡面榜",
      value: "5139977939979833",
    },
  ],
  doco: [
    {
      title: "热播榜",
      value: "0",
    },
    {
      title: "飙升榜",
      value: "-1",
    },
    {
      title: "高分榜",
      value: "-4",
    },
    {
      title: "人文榜",
      value: "7692469667361233",
    },
    {
      title: "自然榜",
      value: "3254086032037333",
    },
    {
      title: "探秘榜",
      value: "5384638523528433",
    },
    {
      title: "历史榜",
      value: "5641331594792433",
    },
    {
      title: "军事榜",
      value: "8868444800089633",
    },
    {
      title: "美食榜",
      value: "5083826330640833",
    },
    {
      title: "社会榜",
      value: "4868043717609733",
    },
  ],
  child: [
    {
      title: "热播榜",
      value: "0",
    },
    {
      title: "飙升榜",
      value: "-1",
    },
    {
      title: "高分榜",
      value: "-4",
    },
    {
      title: "动画片榜",
      value: "7418128947447833",
    },
    {
      title: "少儿电影榜",
      value: "4633009124233433",
    },
    {
      title: "益智榜",
      value: "3822019452208733",
    },
    {
      title: "儿歌榜",
      value: "2475985159768133",
    },
    {
      title: "百科榜",
      value: "3087235535715533",
    },
  ],
};
function aq(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
class aB {
  fetchChart(e, t, n) {
    var i;
    return ((i = function* () {
      var i, r, a;
      let o,
        l,
        s = aL(e),
        u = ((r = s.key),
        (o = aK[r]),
        (l = String(null != t ? t : "").trim()),
        null != (a = o.find((e) => e.value === l)) ? a : o[0]).value,
        c =
          null !=
          (i = (yield this.fetch.get("https://mesh.if.iqiyi.com/portal/pcw/rankList/comSecRankList", {
            params: {
              v: aM,
              refresh: "0",
              server: "false",
              page_st: u,
              tag: u,
              category_id: s.channelId,
              channelId: s.channelId,
              date: "",
              pg_num: String(n),
              version: aM,
            },
            headers: {
              Referer: `https://www.iqiyi.com/ranks1/${s.channelId}/${u}`,
            },
            schema: aE,
            successStatus: [200],
            cache: {
              cacheKey: `charts:iqiyi:rank:${s.channelId}:${u}:${n}`,
              ttl: 300000,
            },
          })).data)
            ? i
            : [],
        d = [];
      for (let e = 0; e < c.length; e += 1) {
        let t = (n - 1) * 25 + e + 1,
          i = (function (e, t, n) {
            var i, r, a, o;
            let l = (e.aid || e.id || e.tvid).trim(),
              s = e.title.trim();
            if (!l || !s) return null;
            let u = (function (e) {
                switch (e) {
                  case 1:
                    return {
                      mediaType: "movie",
                    };
                  case 2:
                  case 4:
                  case 6:
                  case 15:
                  case 35:
                  case 37:
                  case 10010:
                    return {
                      mediaType: "tv",
                    };
                  case 3:
                    return {
                      mediaType: "tv",
                      allowMovieFallback: !0,
                    };
                  default:
                    return {};
                }
              })(e.channelId),
              c = null != (i = n.mediaType) ? i : u.mediaType,
              d = null != (r = n.allowMovieFallback) ? r : u.allowMovieFallback,
              { releaseDate: p, genreTitle: f } = (function (e) {
                let t,
                  n = String(null != e ? e : "")
                    .split("/")
                    .map((e) => e.trim())
                    .filter(Boolean);
                if (!n.length) return {};
                let i = 0;
                /^\d{4}$/.test(n[0]) && ((t = n[0]), (i = 1));
                let r = n[i],
                  a = r
                    ? r
                        .split(/\s+/)
                        .map((e) => e.trim())
                        .filter(Boolean)
                        .slice(0, 3)
                        .join(" / ")
                    : void 0;
                return aZ(
                  {},
                  t
                    ? {
                        releaseDate: t,
                      }
                    : {},
                  a
                    ? {
                        genreTitle: a,
                      }
                    : {},
                );
              })(e.tags),
              h = (e.promptDesc || e.badgeIndex || e.recIndex).trim() || void 0,
              m = e.desc.trim() || void 0,
              v = aq(e.img),
              y = aq(e.imageCover);
            return aZ(
              ((a = aZ(
                {
                  platform: "iqiyi",
                  nativeId: l,
                  title: s,
                },
                h
                  ? {
                      subtitle: h,
                    }
                  : {},
                m
                  ? {
                      description: m,
                    }
                  : {},
                c
                  ? {
                      mediaType: c,
                    }
                  : {},
                d
                  ? {
                      allowMovieFallback: d,
                    }
                  : {},
              )),
              (o = o =
                {
                  rank: t,
                }),
              Object.getOwnPropertyDescriptors
                ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(o))
                : (function (e) {
                    var t = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                      var n = Object.getOwnPropertySymbols(e);
                      t.push.apply(t, n);
                    }
                    return t;
                  })(Object(o)).forEach(function (e) {
                    Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(o, e));
                  }),
              a),
              v
                ? {
                    posterUrl: v,
                  }
                : {},
              y
                ? {
                    backdropUrl: y,
                  }
                : {},
              p
                ? {
                    releaseDate: p,
                  }
                : {},
              f
                ? {
                    genreTitle: f,
                  }
                : {},
            );
          })(c[e], t, s);
        i && d.push(i);
      }
      return d;
    }),
    function () {
      var e = this,
        t = arguments;
      return new Promise(function (n, r) {
        var a = i.apply(e, t);
        function o(e) {
          aC(a, n, r, o, l, "next", e);
        }
        function l(e) {
          aC(a, n, r, o, l, "throw", e);
        }
        o(void 0);
      });
    }).call(this);
  }
  constructor() {
    aD(
      this,
      "fetch",
      new eD({
        headers: aF,
      }),
    );
  }
}
function aW(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
aR.map((e) => ({
  title: e.title,
  value: e.key,
}));
let aH = r_({
    clipId: rk([iq(), rl()]).transform((e) => String(e)),
    title: iq().optional().default(""),
    subtitle: iq().optional().default(""),
    story: iq().optional().default(""),
    img: iq().optional().default(""),
    imgUrlH: iq().optional().default(""),
    imgV: iq().optional().default(""),
    updateInfo: iq().optional().default(""),
    year: rk([iq(), rl()])
      .optional()
      .transform((e) => (null == e ? "" : String(e))),
    kind: rv(iq()).optional().default([]),
    rightCorner: r_({
      text: iq().optional(),
    }).optional(),
  }),
  aV = r_({
    code: rl().optional(),
    msg: iq().optional(),
    data: r_({
      hasMore: rd().optional(),
      totalHits: rl().optional(),
      hitDocs: rv(aH).optional().default([]),
    }).optional(),
  }),
  aG = r_({
    jumpId: rk([iq(), rl()])
      .optional()
      .transform((e) => (null == e ? "" : String(e))),
    jumpKind: rk([iq(), rl()]).optional(),
    name: iq().optional().default(""),
    subName: iq().optional().default(""),
    updateInfo: iq().optional().default(""),
    imageV: iq().optional().default(""),
    imageH: iq().optional().default(""),
    imageNew: iq().optional().default(""),
    videoUrl: iq().optional().default(""),
  }),
  aX = r_({
    data: r_({
      title: iq().optional(),
      items: rv(aG).optional().default([]),
    }).optional(),
  }),
  aY = r_({
    moduleTitle: iq().optional().default(""),
    DSLList: rv(aX).optional().default([]),
  }),
  aQ = r_({
    code: rl().optional(),
    msg: iq().optional(),
    data: rv(aY).optional().default([]),
  });
function a0(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function a1(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        a0(a, i, r, o, l, "next", e);
      }
      function l(e) {
        a0(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function a2(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function a3(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        a2(e, t, n[t]);
      });
  }
  return e;
}
function a4(e, t) {
  return (
    (t = null != t ? t : {}),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : (function (e) {
          var t = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
          }
          return t;
        })(Object(t)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
        }),
    e
  );
}
let a5 = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.mgtv.com",
    Referer: "https://www.mgtv.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  a9 = [
    {
      key: "tv",
      title: "电视剧",
      channelId: "2",
      mediaType: "tv",
    },
    {
      key: "variety",
      title: "综艺",
      channelId: "1",
      mediaType: "tv",
    },
    {
      key: "movie",
      title: "电影",
      channelId: "3",
      mediaType: "movie",
    },
    {
      key: "cartoon",
      title: "动漫",
      channelId: "50",
      mediaType: "tv",
    },
    {
      key: "doco",
      title: "纪录片",
      channelId: "51",
      mediaType: "tv",
      allowMovieFallback: !0,
    },
    {
      key: "child",
      title: "少儿",
      channelId: "10",
      mediaType: "tv",
    },
  ],
  a6 = a9[0],
  a7 = new Map(a9.map((e) => [e.key, e]));
function a8(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = a7.get(n)) ? t : a6;
}
let oe = {
  tv: [
    {
      title: "热播榜",
      value: "pianku:c2:a1:a1:a1",
    },
    {
      title: "正在热播",
      value: "dc:4:热播剧集",
    },
    {
      title: "最新榜",
      value: "pianku:c1:a1:a1:a1",
    },
    {
      title: "免费榜",
      value: "pianku:c2:a1:b1:a1",
    },
    {
      title: "爱情榜",
      value: "pianku:c2:3094:a1:a1",
    },
    {
      title: "都市榜",
      value: "pianku:c2:3093:a1:a1",
    },
    {
      title: "古装榜",
      value: "pianku:c2:148:a1:a1",
    },
    {
      title: "悬疑榜",
      value: "pianku:c2:3002:a1:a1",
    },
    {
      title: "青春榜",
      value: "pianku:c2:3003:a1:a1",
    },
    {
      title: "奇幻榜",
      value: "pianku:c2:3092:a1:a1",
    },
    {
      title: "家庭榜",
      value: "pianku:c2:3007:a1:a1",
    },
    {
      title: "武侠榜",
      value: "pianku:c2:3090:a1:a1",
    },
  ],
  variety: [
    {
      title: "热播榜",
      value: "pianku:c2:a1:a1:a1",
    },
    {
      title: "王牌节目",
      value: "dc:6:王牌节目",
    },
    {
      title: "最新榜",
      value: "pianku:c1:a1:a1:a1",
    },
    {
      title: "免费榜",
      value: "pianku:c2:a1:b1:a1",
    },
    {
      title: "推理榜",
      value: "pianku:c2:3075:a1:a1",
    },
    {
      title: "音乐榜",
      value: "pianku:c2:8:a1:a1",
    },
    {
      title: "生活榜",
      value: "pianku:c2:9:a1:a1",
    },
    {
      title: "情感榜",
      value: "pianku:c2:7:a1:a1",
    },
    {
      title: "旅游榜",
      value: "pianku:c2:170:a1:a1",
    },
    {
      title: "文化榜",
      value: "pianku:c2:3143:a1:a1",
    },
  ],
  movie: [
    {
      title: "热播榜",
      value: "pianku:c2:a1:a1:a1",
    },
    {
      title: "最新榜",
      value: "pianku:c1:a1:a1:a1",
    },
    {
      title: "院线大片",
      value: "pianku:c2:a1:a1:182",
    },
    {
      title: "独播影院",
      value: "pianku:c2:a1:a1:183",
    },
    {
      title: "免费榜",
      value: "pianku:c2:a1:b1:a1",
    },
    {
      title: "爱情榜",
      value: "pianku:c2:175:a1:a1",
    },
    {
      title: "喜剧榜",
      value: "pianku:c2:176:a1:a1",
    },
    {
      title: "剧情榜",
      value: "pianku:c2:3028:a1:a1",
    },
    {
      title: "科幻榜",
      value: "pianku:c2:178:a1:a1",
    },
    {
      title: "奇幻榜",
      value: "pianku:c2:3027:a1:a1",
    },
    {
      title: "青春榜",
      value: "pianku:c2:39:a1:a1",
    },
  ],
  cartoon: [
    {
      title: "热播榜",
      value: "pianku:c2:a1:a1:a1",
    },
    {
      title: "最新榜",
      value: "pianku:c1:a1:a1:a1",
    },
    {
      title: "TV 版",
      value: "pianku:c2:a1:a1:57",
    },
    {
      title: "剧场版",
      value: "pianku:c2:a1:a1:165",
    },
    {
      title: "恋爱榜",
      value: "pianku:c2:84:a1:a1",
    },
    {
      title: "冒险榜",
      value: "pianku:c2:87:a1:a1",
    },
    {
      title: "玄幻榜",
      value: "pianku:c2:3150:a1:a1",
    },
    {
      title: "搞笑榜",
      value: "pianku:c2:62:a1:a1",
    },
    {
      title: "魔法榜",
      value: "pianku:c2:64:a1:a1",
    },
    {
      title: "武侠榜",
      value: "pianku:c2:195:a1:a1",
    },
  ],
  doco: [
    {
      title: "热播榜",
      value: "pianku:c2:a1:a1:a1",
    },
    {
      title: "最新榜",
      value: "pianku:c1:a1:a1:a1",
    },
    {
      title: "文化榜",
      value: "pianku:c2:98:a1:a1",
    },
    {
      title: "历史榜",
      value: "pianku:c2:100:a1:a1",
    },
    {
      title: "生活榜",
      value: "pianku:c2:97:a1:a1",
    },
    {
      title: "励志榜",
      value: "pianku:c2:99:a1:a1",
    },
    {
      title: "乡村榜",
      value: "pianku:c2:3147:a1:a1",
    },
    {
      title: "职业榜",
      value: "pianku:c2:3148:a1:a1",
    },
  ],
  child: [
    {
      title: "热播榜",
      value: "pianku:c2:a1:a1:a1",
    },
    {
      title: "最新榜",
      value: "pianku:c1:a1:a1:a1",
    },
    {
      title: "冒险榜",
      value: "pianku:c2:87:a1:a1",
    },
    {
      title: "益智榜",
      value: "pianku:c2:83:a1:a1",
    },
    {
      title: "魔法榜",
      value: "pianku:c2:3103:a1:a1",
    },
    {
      title: "机甲榜",
      value: "pianku:c2:3104:a1:a1",
    },
    {
      title: "儿歌榜",
      value: "pianku:c2:184:a1:a1",
    },
    {
      title: "经典榜",
      value: "pianku:c2:95:a1:a1",
    },
  ],
};
function ot(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
let on = /(?:花絮|特辑|专访|预告|官宣|杀青|片花|看点|抢先看)/;
class oi {
  fetchDynamicShelf(e, t, n, i) {
    return a1(function* () {
      var r, a, o;
      if (i > 1) return [];
      let l = (
          null !=
          (r =
            null ==
            (o = (yield this.fetch.get(
              `https://dc.bz.mgtv.com/dynamic/v1/channel/index/e9255ee8-25e8-4908-8db7-d308581b4c34/9.1.4/10_15/10000000/space/0/4/${e}`,
              {
                params: {
                  osType: "mac",
                  seqId: "e9255ee8-25e8-4908-8db7-d308581b4c34",
                  device: "pc",
                  playList: "",
                  cxid: "8kpqp21m4cm",
                },
                schema: aQ,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:mgtv:dc:${e}`,
                  ttl: 300000,
                },
              },
            )).data)
              ? void 0
              : o.data)
            ? r
            : []
        ).find((e) => e.moduleTitle.trim() === t),
        s = (null != (a = null == l ? void 0 : l.DSLList) ? a : []).flatMap((e) => {
          var t, n;
          return null != (t = null == (n = e.data) ? void 0 : n.items) ? t : [];
        }),
        u = new Set(),
        c = [];
      for (let e of s) {
        let t = (function (e, t, n) {
          let i = e.jumpId.trim(),
            r = e.name.trim();
          if (!/^\d+$/.test(i) || !r || on.test(r)) return null;
          let a = e.subName.trim() || void 0,
            o = ot(e.imageV || e.imageNew),
            l = ot(e.imageH);
          return a3(
            a4(
              a3(
                a4(
                  a3(
                    {
                      platform: "mgtv",
                      nativeId: i,
                      title: r,
                    },
                    a
                      ? {
                          subtitle: a,
                        }
                      : {},
                  ),
                  {
                    mediaType: n.mediaType,
                  },
                ),
                n.allowMovieFallback
                  ? {
                      allowMovieFallback: !0,
                    }
                  : {},
              ),
              {
                rank: t,
              },
            ),
            o
              ? {
                  posterUrl: o,
                }
              : {},
            l
              ? {
                  backdropUrl: l,
                }
              : {},
          );
        })(e, c.length + 1, n);
        !t || u.has(t.nativeId) || (u.add(t.nativeId), c.push(t));
      }
      return c;
    }).call(this);
  }
  fetchChart(e, t, n) {
    return a1(function* () {
      var i, r, a, o, l;
      let s,
        u,
        c = a8(e),
        d = ((o = c.key),
        (s = oe[o]),
        (u = String(null != t ? t : "").trim()),
        null != (l = s.find((e) => e.value === u)) ? l : s[0]).value.split(":");
      if ("dc" === d[0] && d[1] && d[2]) return this.fetchDynamicShelf(d[1], d.slice(2).join(":"), c, n);
      let p = d[1] || "c2",
        f = d[2] || "a1",
        h = d[3] || "a1",
        m = d[4] || "a1",
        v =
          null !=
          (i =
            null ==
              (a = (yield this.fetch.get("https://pianku.api.mgtv.com/rider/list/pcweb/v3", {
                params: a4(
                  a3(
                    {
                      allowedRC: "1",
                      platform: "pcweb",
                      channelId: c.channelId,
                      pn: String(n),
                      pc: String(20),
                      hudong: "1",
                      _support: "10000000",
                      kind: f,
                      area: "a1",
                      year: "all",
                      chargeInfo: h,
                    },
                    "a1" !== m
                      ? {
                          edition: m,
                        }
                      : {},
                  ),
                  {
                    sort: p,
                  },
                ),
                schema: aV,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:mgtv:pianku:${c.channelId}:${p}:${f}:${h}:${m}:${n}`,
                  ttl: 300000,
                },
              })).data) || null == (r = a.data)
              ? void 0
              : r.hitDocs)
            ? i
            : [],
        y = [];
      for (let e = 0; e < v.length; e += 1) {
        let t = (n - 1) * 20 + e + 1,
          i = (function (e, t, n) {
            let i = e.clipId.trim(),
              r = e.title.trim();
            if (!i || !r) return null;
            let a = e.kind
                .map((e) => e.trim())
                .filter((e) => e && "芒果出品" !== e)
                .slice(0, 3),
              o = a.length ? a.join(" / ") : void 0,
              l = /^\d{4}$/.test(e.year.trim()) ? e.year.trim() : void 0,
              s = e.story.trim() || void 0,
              u =
                (function (e) {
                  let t = String(null != e ? e : "").trim();
                  if (t) {
                    if (/[,，]/.test(t)) {
                      let e = t
                        .split(/[,，]/)
                        .map((e) => e.trim())
                        .filter(Boolean)
                        .slice(0, 3);
                      return e.length ? e.join(" · ") : void 0;
                    }
                    return t;
                  }
                })(e.subtitle) ||
                s ||
                o ||
                void 0,
              c = ot(e.img || e.imgV),
              d = ot(e.imgUrlH);
            return a3(
              a4(
                a3(
                  a4(
                    a3(
                      {
                        platform: "mgtv",
                        nativeId: i,
                        title: r,
                      },
                      u
                        ? {
                            subtitle: u,
                          }
                        : {},
                      s
                        ? {
                            description: s,
                          }
                        : {},
                    ),
                    {
                      mediaType: n.mediaType,
                    },
                  ),
                  n.allowMovieFallback
                    ? {
                        allowMovieFallback: !0,
                      }
                    : {},
                ),
                {
                  rank: t,
                },
              ),
              c
                ? {
                    posterUrl: c,
                  }
                : {},
              d
                ? {
                    backdropUrl: d,
                  }
                : {},
              l
                ? {
                    releaseDate: l,
                  }
                : {},
              o
                ? {
                    genreTitle: o,
                  }
                : {},
            );
          })(v[e], t, c);
        i && y.push(i);
      }
      return y;
    }).call(this);
  }
  constructor() {
    a2(
      this,
      "fetch",
      new eD({
        headers: a5,
      }),
    );
  }
}
function or(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function oa(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let i = e[n];
    i && t.push(i);
  }
  return t;
}
a9.map((e) => ({
  title: e.title,
  value: e.key,
}));
let oo = rg({
    page_strategy_id: iq().optional().default(""),
    page_module_id: iq().optional().default(""),
    module_strategy_id: r$(iq(), rf()).optional().default({}),
    sub_module_id: iq().optional().default(""),
    flip_params: r$(iq(), iq()).optional().default({}),
    relace_children_key: rv(iq()).optional().default([]),
  }),
  ol = rg({
    tab_name: iq(),
    tab_type: iq(),
    tab_mvl_sub_mod_id: iq().optional(),
    tab_vl_data_src: iq().optional(),
    rank_channel_id: iq().optional(),
    rank_name: iq().optional(),
    rank_page_size: iq().optional(),
    is_recommend_type: iq().optional(),
  }).passthrough(),
  os = rg({
    cid: iq().optional(),
    item_id: iq().optional(),
    title: iq().optional(),
    mz_title: iq().optional(),
    priority_title: iq().optional(),
    sub_title: iq().optional(),
    mz_sub_title: iq().optional(),
    rec_subtitle: iq().optional(),
    rec_normal_reason: iq().optional(),
    image_url: iq().optional(),
    ready_image_url: iq().optional(),
    image_url_vertical: iq().optional(),
    rank_num: iq().optional(),
    publish_date: iq().optional(),
    type: iq().optional(),
    media_firstid: iq().optional(),
    main_genre: iq().optional(),
    topic_label: iq().optional(),
  }).passthrough(),
  ou = rg({
    id: iq().optional(),
    type: iq().optional(),
    params: r$(iq(), iq()).optional().default({}),
    flip_infos: r$(iq(), oo).optional(),
    children_list: r$(
      iq(),
      rg({
        cards: rv(
          rg({
            params: rf().transform((e) => {
              var t;
              return null != (t = os.safeParse(e).data) ? t : null;
            }),
          }).transform((e) => e.params),
        )
          .transform((e) => oa(e))
          .optional()
          .default([]),
      }),
    ).optional(),
  }),
  oc = rg({
    ret: rl().optional(),
    data: rg({
      CardList: rv(ou).optional().default([]),
    }).optional(),
  }).transform((e) => {
    var t, n, i;
    for (let r of null != (t = null == (n = e.data) ? void 0 : n.CardList) ? t : []) {
      let e = r.params.multi_tab,
        t = null == (i = r.flip_infos) ? void 0 : i.change;
      if (!e || !t) continue;
      let n = eZ(e);
      if (!Array.isArray(n)) continue;
      let a = oa(
        n.map((e) => {
          var t;
          return null != (t = ol.safeParse(e).data) ? t : null;
        }),
      );
      if (a.length)
        return {
          flipInfo: t,
          tabs: a,
        };
    }
    return null;
  }),
  od = rg({
    ret: rl().optional(),
    data: rg({
      card: ou.optional(),
    }).optional(),
  }).transform((e) => {
    var t, n, i, r, a, o, l, s;
    return {
      items:
        null !=
        (t =
          null == (a = e.data) || null == (r = a.card) || null == (i = r.children_list) || null == (n = i.list)
            ? void 0
            : n.cards)
          ? t
          : [],
      nextFlipInfo: null == (s = e.data) || null == (l = s.card) || null == (o = l.flip_infos) ? void 0 : o.change,
    };
  }),
  op = rg({
    Query: iq().optional().default(""),
    ID: iq().optional().default(""),
    SecondTitle: iq().optional().default(""),
    HzImgURL: iq().optional().default(""),
    VideoType: rB().optional().default(""),
    HotLevel: rl().optional(),
  }),
  of = rg({
    data: rg({
      ErrCode: rl().optional(),
      Results: rv(
        rg({
          ChannelID: rB().optional(),
          ChannelName: iq().optional(),
          Result: rg({
            TotalNum: rl().optional(),
            ListInfo: rv(op).optional().default([]),
          }).optional(),
        }),
      )
        .optional()
        .default([]),
    }).optional(),
  }).transform((e) => {
    var t, n, i, r, a;
    return null !=
      (t =
        null == (a = e.data) || null == (r = a.Results) || null == (i = r[0]) || null == (n = i.Result)
          ? void 0
          : n.ListInfo)
      ? t
      : [];
  });
function oh(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function om(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        oh(a, i, r, o, l, "next", e);
      }
      function l(e) {
        oh(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function ov(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function oy(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        ov(e, t, n[t]);
      });
  }
  return e;
}
function og(e, t) {
  return (
    (t = null != t ? t : {}),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : (function (e) {
          var t = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
          }
          return t;
        })(Object(t)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
        }),
    e
  );
}
let o_ =
    "https://pbaccess.video.qq.com/trpc.vector_layout.page_view.PageService/getCard?video_appid=3000010&vversion_platform=2",
  ob = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://v.qq.com",
    Referer: "https://v.qq.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  ok = "100113",
  ow = [
    {
      key: "all",
      title: "全站",
      refererPath: "/ranks/pages/index.html?t=hotsearch",
    },
    {
      key: "tv",
      title: "电视剧",
      pageId: "100113",
      refererPath: "/channel/tv",
      mediaType: "tv",
    },
    {
      key: "movie",
      title: "电影",
      pageId: "100173",
      refererPath: "/channel/movie",
      mediaType: "movie",
    },
    {
      key: "variety",
      title: "综艺",
      pageId: "100109",
      refererPath: "/channel/variety",
      mediaType: "tv",
    },
    {
      key: "cartoon",
      title: "动漫",
      pageId: "100119",
      refererPath: "/channel/cartoon",
      mediaType: "tv",
    },
    {
      key: "doco",
      title: "纪录片",
      pageId: "100105",
      refererPath: "/channel/doco",
      mediaType: "tv",
      allowMovieFallback: !0,
    },
    {
      key: "child",
      title: "少儿",
      pageId: "100150",
      refererPath: "/channel/child",
      mediaType: "tv",
    },
  ],
  oO = ow[1],
  o$ = new Map(ow.map((e) => [e.key, e]));
function oz(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = o$.get(n)) ? t : oO;
}
let oS = {
  all: [
    {
      title: "热搜总榜",
      value: "hotsearch:0",
    },
  ],
  tv: [
    {
      title: "热播榜",
      value: "hot_rank:HotPlay",
    },
    {
      title: "飙升榜",
      value: "hot_rank:Soar",
    },
    {
      title: "热搜榜",
      value: "hot_rank:HotSearch",
    },
    {
      title: "N 刷榜",
      value: "hot_rank:WatchNtimes",
    },
    {
      title: "女频榜",
      value: "hot_rank:FemaleLike",
    },
    {
      title: "男频榜",
      value: "hot_rank:MaleLike",
    },
    {
      title: "即将上线",
      value: "tab:coming_soon",
    },
  ],
  movie: [
    {
      title: "热播榜",
      value: "hot_rank:HotPlay",
    },
    {
      title: "热搜榜",
      value: "hotsearch:1",
    },
    {
      title: "最新",
      value: "tab:new_film",
    },
    {
      title: "高分",
      value: "tab:high_score",
    },
    {
      title: "免费",
      value: "tab:free_film",
    },
    {
      title: "即将上线",
      value: "tab:coming_soon",
    },
  ],
  variety: [
    {
      title: "热播榜",
      value: "hot_rank:HotPlay",
    },
    {
      title: "飙升榜",
      value: "hot_rank:Soar",
    },
    {
      title: "热搜榜",
      value: "hot_rank:HotSearch",
    },
    {
      title: "游戏综艺榜",
      value: "hot_rank:Game",
    },
    {
      title: "情感综艺榜",
      value: "hot_rank:Emotion",
    },
    {
      title: "音乐舞台榜",
      value: "hot_rank:Music",
    },
    {
      title: "喜剧综艺榜",
      value: "hot_rank:Comedy",
    },
    {
      title: "脱口秀综艺榜",
      value: "hot_rank:Talkshow",
    },
    {
      title: "即将上线",
      value: "tab:coming_soon",
    },
  ],
  cartoon: [
    {
      title: "热播榜",
      value: "hot_rank:HotPlay",
    },
    {
      title: "热搜榜",
      value: "hotsearch:3",
    },
    {
      title: "即将上线",
      value: "tab:coming_soon",
    },
  ],
  doco: [
    {
      title: "热播榜",
      value: "hot_rank:HotPlay",
    },
    {
      title: "热搜榜",
      value: "hotsearch:9",
    },
    {
      title: "近期上新",
      value: "tab:recent",
    },
    {
      title: "豆瓣高分",
      value: "rec:豆瓣高分",
    },
    {
      title: "腾讯出品",
      value: "rec:腾讯出品",
    },
    {
      title: "央视",
      value: "rec:央视",
    },
    {
      title: "BBC",
      value: "rec:BBC",
    },
    {
      title: "国家地理",
      value: "rec:国家地理",
    },
  ],
  child: [
    {
      title: "热播榜",
      value: "hot_rank:HotPlay",
    },
    {
      title: "热搜榜",
      value: "hotsearch:106",
    },
  ],
};
function ox(e) {
  switch (e) {
    case "1":
      return {
        mediaType: "movie",
      };
    case "2":
    case "3":
    case "10":
    case "106":
      return {
        mediaType: "tv",
      };
    case "9":
      return {
        mediaType: "tv",
        allowMovieFallback: !0,
      };
    default:
      return {};
  }
}
function oP(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t;
}
function oj(e, t) {
  var n, i, r, a;
  let o = (e.cid || e.item_id || "").trim(),
    l = (e.mz_title || e.title || e.priority_title || "").trim();
  if (!o || !l) return null;
  let s = ox(e.type || e.media_firstid),
    u = null != (n = t.mediaType) ? n : s.mediaType,
    c = null != (i = t.allowMovieFallback) ? i : s.allowMovieFallback,
    d = e.rank_num ? Number(e.rank_num) : 0 / 0,
    p = (e.mz_sub_title || e.sub_title || e.rec_subtitle || "").trim() || void 0,
    f = (e.rec_normal_reason || e.rec_subtitle || "").trim() || void 0,
    h =
      (null == (r = e.main_genre) ? void 0 : r.trim()) ||
      (e.topic_label
        ? e.topic_label
            .split("|")
            .map((e) => e.trim())
            .filter(Boolean)
            .slice(0, 3)
            .join(" / ")
        : void 0);
  return oy(
    {
      platform: "tencent",
      nativeId: o,
      title: l,
    },
    p
      ? {
          subtitle: p,
        }
      : {},
    f
      ? {
          description: f,
        }
      : {},
    u
      ? {
          mediaType: u,
        }
      : {},
    c
      ? {
          allowMovieFallback: c,
        }
      : {},
    Number.isSafeInteger(d) && d > 0
      ? {
          rank: d,
        }
      : {},
    oP(e.image_url_vertical)
      ? {
          posterUrl: oP(e.image_url_vertical),
        }
      : {},
    oP(e.ready_image_url || e.image_url)
      ? {
          backdropUrl: oP(e.ready_image_url || e.image_url),
        }
      : {},
    (null == (a = e.publish_date) ? void 0 : a.trim())
      ? {
          releaseDate: e.publish_date.trim(),
        }
      : {},
    h
      ? {
          genreTitle: h,
        }
      : {},
  );
}
function oT(e) {
  return og(oy({}, e), {
    module_strategy_id: oy({}, e.module_strategy_id),
    flip_params: oy({}, e.flip_params),
    relace_children_key: [...e.relace_children_key],
  });
}
class oI {
  getShelfMeta(e) {
    return om(function* () {
      let t = `charts:tencent:shelf:${e}`,
        n = yield rK.getJson(t);
      if (n) return n;
      let i = yield this.fetch.post(
        "https://pbaccess.video.qq.com/trpc.vector_layout.page_view.PageService/getPage?video_appid=3000010&vversion_platform=2",
        {
          page_params: {
            page_type: "channel",
            page_id: e,
            scene: "channel",
            new_mark_label_enabled: "1",
          },
          page_bypass_params: {
            params: {
              platform_id: "2",
              caller_id: "3000010",
              data_mode: "default",
              user_mode: "default",
              specified_strategy: "",
              page_type: "channel",
              page_id: e,
              scene: "channel",
              new_mark_label_enabled: "1",
            },
            scene: "channel",
            app_version: "",
            abtest_bypass_id: "",
          },
          page_context: null,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          schema: oc,
          successStatus: [200],
        },
      );
      if (!i.data) throw Error(`未获取到腾讯视频频道 ${e} 的榜单配置`);
      return (
        rK.setJson(t, i.data, {
          ttl: 7200000,
        }),
        i.data
      );
    }).call(this);
  }
  fetchHotSearch(e, t, n) {
    return om(function* () {
      var i;
      let r = t - 1,
        a =
          null !=
          (i = (yield this.fetch.get(
            "https://pbaccess.video.qq.com/trpc.tencentvideohotlistdata.hotlistdata.DoSearchHotListHttp/getSearchHotListHttp",
            {
              params: {
                ChannelID: e,
                PageSize: 20,
                PageNum: r,
                SceneID: 2,
              },
              headers: {
                Referer: `https://v.qq.com${n.refererPath}`,
              },
              schema: of,
              successStatus: [200],
              cache: {
                cacheKey: `charts:tencent:hotsearch:${e}:${t}`,
                ttl: 300000,
              },
            },
          )).data)
            ? i
            : [],
        o = [];
      for (let e = 0; e < a.length; e += 1) {
        let t = (function (e, t, n) {
          var i, r;
          let a = e.ID.trim(),
            o = e.Query.trim();
          if (!a || !o) return null;
          let l = ox(e.VideoType),
            s = null != (i = n.mediaType) ? i : l.mediaType,
            u = null != (r = n.allowMovieFallback) ? r : l.allowMovieFallback,
            c = e.SecondTitle.trim() || void 0,
            d = oP(e.HzImgURL);
          return oy(
            og(
              oy(
                {
                  platform: "tencent",
                  nativeId: a,
                  title: o,
                },
                c
                  ? {
                      subtitle: c,
                    }
                  : {},
                s
                  ? {
                      mediaType: s,
                    }
                  : {},
                u
                  ? {
                      allowMovieFallback: u,
                    }
                  : {},
              ),
              {
                rank: t,
              },
            ),
            d
              ? {
                  backdropUrl: d,
                }
              : {},
          );
        })(a[e], 20 * r + e + 1, n);
        t && o.push(t);
      }
      return o;
    }).call(this);
  }
  fetchHotRank(e, t, n, i) {
    return om(function* () {
      var r, a, o, l;
      let s = e.pageId;
      if (!s) throw Error(`频道 ${e.title} 不支持 hot_rank 榜单`);
      let u = yield this.getShelfMeta(s),
        c =
          null != (r = u.tabs.find((e) => "hot_rank" === e.tab_type && e.rank_name === t))
            ? r
            : u.tabs.find((e) => "hot_rank" === e.tab_type);
      if ((c || s === ok || (c = (u = yield this.getShelfMeta(ok)).tabs.find((e) => "hot_rank" === e.tab_type)), !c))
        throw Error(`未找到腾讯视频 ${e.title} 的榜单模板`);
      let d = i - 1,
        p = oT(u.flipInfo);
      (p.flip_params.source_key = s),
        (p.flip_params.page_num = String(d)),
        d > 0 && ((p.sub_module_id = ""), (p.flip_params.flip_context = `page_num=${d}&offset=${12 * d}`));
      let f = og(
          oy(
            og(
              oy(
                {
                  rank_channel_id: s,
                  rank_name: t,
                  rank_page_size: String(12),
                },
                c.tab_mvl_sub_mod_id
                  ? {
                      tab_mvl_sub_mod_id: c.tab_mvl_sub_mod_id,
                    }
                  : {},
              ),
              {
                tab_name: n,
                tab_type: "hot_rank",
              },
            ),
            c.tab_vl_data_src
              ? {
                  tab_vl_data_src: c.tab_vl_data_src,
                }
              : {},
          ),
          {
            page_id: "scms_shake",
            page_type: "scms_shake",
            source_key: "",
            tag_id: "",
            tag_type: "",
            new_mark_label_enabled: "1",
          },
        ),
        h =
          null !=
          (a =
            null ==
            (o = (yield this.fetch.post(
              o_,
              {
                page_params: f,
                page_context:
                  0 === d
                    ? {
                        page_index: "1",
                      }
                    : {},
                flip_info: p,
              },
              {
                headers: {
                  "Content-Type": "application/json",
                  Referer: `https://v.qq.com${e.refererPath}`,
                },
                schema: od,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:tencent:hot_rank:${s}:${t}:${i}`,
                  ttl: 300000,
                },
              },
            )).data)
              ? void 0
              : o.items)
            ? a
            : [];
      return !h.length || (i > 1 && (null == (l = h[0]) ? void 0 : l.rank_num) === "1")
        ? []
        : h.map((t) => oj(t, e)).filter((e) => null !== e);
    }).call(this);
  }
  fetchShelfTab(e, t, n, i) {
    return om(function* () {
      var r, a;
      let o = e.pageId;
      if (!o) return [];
      let l = yield this.getShelfMeta(o),
        s = l.tabs.find(t);
      if (!s) return (this.logger.warn(`频道 ${e.title} 未找到目标 Tab`, n), []);
      let u = "coming_soon" === s.tab_type;
      if (!u && i > 1) return [];
      let c = i - 1,
        d = oT(l.flipInfo);
      (d.flip_params.page_num = String(c)),
        u && c > 0 && ((d.sub_module_id = ""), (d.flip_params.flip_context = `offset=${36 * c}`));
      let p = og(oy({}, Object.fromEntries(Object.entries(s).filter((e) => "string" == typeof e[1]))), {
        page_id: "scms_shake",
        page_type: "scms_shake",
        source_key: "",
        tag_id: "",
        tag_type: "",
        new_mark_label_enabled: "1",
      });
      return (
        null !=
        (r =
          null ==
          (a = (yield this.fetch.post(
            o_,
            {
              page_params: p,
              page_context:
                0 === c
                  ? {
                      page_index: "1",
                    }
                  : {},
              flip_info: d,
            },
            {
              headers: {
                "Content-Type": "application/json",
                Referer: `https://v.qq.com${e.refererPath}`,
              },
              schema: od,
              successStatus: [200],
              cache: {
                cacheKey: `charts:tencent:tab:${o}:${n}:${i}`,
                ttl: 300000,
              },
            },
          )).data)
            ? void 0
            : a.items)
          ? r
          : []
      )
        .map((t) => oj(t, e))
        .filter((e) => null !== e);
    }).call(this);
  }
  fetchChart(e, t, n) {
    return om(function* () {
      var i, r;
      let a,
        o,
        l = oz(e),
        s =
          ((i = l.key),
          (a = oS[i]),
          (o = String(null != t ? t : "").trim()),
          null != (r = a.find((e) => e.value === o)) ? r : a[0]),
        [u, ...c] = s.value.split(":"),
        d = c.join(":");
      switch (u) {
        case "hotsearch":
          return this.fetchHotSearch(d, n, l);
        case "hot_rank":
          return this.fetchHotRank(l, d, s.title, n);
        case "tab":
          return this.fetchShelfTab(l, (e) => e.tab_type === d, `tab:${d}`, n);
        case "rec":
          return this.fetchShelfTab(l, (e) => "rec" === e.tab_type && e.tab_name === d, `rec:${d}`, n);
        default:
          throw Error(`不支持的腾讯视频榜单类型: ${s.value}`);
      }
    }).call(this);
  }
  constructor() {
    ov(this, "logger", new rq("腾讯视频")),
      ov(
        this,
        "fetch",
        new eD({
          headers: ob,
        }),
      );
  }
}
function oA(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
ow.map((e) => ({
  title: e.title,
  value: e.key,
}));
let oN = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15,
    21,
  ],
  oE = Array.from(
    {
      length: 64,
    },
    (e, t) => Math.floor(0x100000000 * Math.abs(Math.sin(t + 1))) >>> 0,
  );
function oC(e) {
  let t = "";
  for (let n = 0; n < 4; n += 1) t += ((e >>> (8 * n)) & 0xff).toString(16).padStart(2, "0");
  return t;
}
let oD = r_({
    uiType: rl().optional(),
    text: r_({
      title: iq().optional(),
    }).optional(),
  }),
  oZ = r_({
    title: iq().optional().default(""),
    subtitle: iq().optional().default(""),
    desc: iq().optional().default(""),
    summary: iq().optional().default(""),
    img: iq().optional().default(""),
    hImg: iq().optional().default(""),
    tags: rv(oD).optional().default([]),
    trackShow: r_({
      id: iq().optional(),
    }).optional(),
    action: r_({
      type: iq().optional(),
      value: iq().optional(),
    }).optional(),
    topLeftMark: r_({
      text: r_({
        title: iq().optional(),
      }).optional(),
    }).optional(),
  }),
  oM = r_({
    id: rk([rl(), iq()]).optional(),
    level: rl().optional(),
    data: oZ.optional(),
  }),
  oF = r_({
    subIndex: rl().optional(),
    level: rl().optional(),
    index: rl().optional(),
    pageId: rl().optional(),
    id: rl().optional(),
    scene: iq().optional(),
    spmA: iq().optional(),
    spmB: iq().optional(),
    spmC: iq().optional(),
    pageName: iq().optional(),
  }),
  oR = r_({
    more: rd().optional(),
    typeName: iq().optional(),
    data: r_({
      session: oF.optional(),
    }).optional(),
    nodes: rv(oM).optional().default([]),
  }),
  oU = r_({
    more: rd().optional(),
    data: r_({
      session: oF.optional(),
    }).optional(),
    nodes: rv(rf()).optional().default([]),
  }),
  oJ = r_({
    ret: rv(iq()).optional().default([]),
    data: r_({
      2019041100: r_({
        data: oU.optional(),
      }).optional(),
    }).optional(),
  });
function oL(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function oK(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        oL(a, i, r, o, l, "next", e);
      }
      function l(e) {
        oL(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function oq(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function oB(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      i = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (i = i.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      i.forEach(function (t) {
        oq(e, t, n[t]);
      });
  }
  return e;
}
let oW = "24679788",
  oH = "charts:youku:mtop-cookie:v1",
  oV = {
    Accept: "application/json",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.youku.com",
    Referer: "https://www.youku.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  oG = JSON.stringify({
    device: "pcweb",
    os: "pcweb",
    ver: "1.0.0.0",
    guid: "1590141704165YXe",
    appPackageKey: "com.youku.pcweb",
    appkey: oW,
  }),
  oX = [
    {
      key: "all",
      title: "全站",
    },
    {
      key: "tv",
      title: "电视剧",
      mediaType: "tv",
    },
    {
      key: "movie",
      title: "电影",
      mediaType: "movie",
    },
    {
      key: "variety",
      title: "综艺",
      mediaType: "tv",
    },
    {
      key: "cartoon",
      title: "动漫",
      mediaType: "tv",
    },
    {
      key: "doco",
      title: "纪录片",
      mediaType: "tv",
      allowMovieFallback: !0,
    },
    {
      key: "child",
      title: "少儿",
      mediaType: "tv",
    },
  ],
  oY = oX[1],
  oQ = new Map(oX.map((e) => [e.key, e]));
function o0(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = oQ.get(n)) ? t : oY;
}
let o1 = {
  all: [
    {
      title: "热度榜",
      value: "6912",
    },
    {
      title: "热搜榜",
      value: "10469",
    },
  ],
  tv: [
    {
      title: "热度榜",
      value: "6906",
    },
    {
      title: "必看榜",
      value: "10390",
    },
    {
      title: "7日畅销榜",
      value: "10423",
    },
    {
      title: "年度畅销榜",
      value: "10422",
    },
    {
      title: "热搜榜",
      value: "10470",
    },
    {
      title: "预约榜",
      value: "9806",
    },
    {
      title: "独播榜",
      value: "6983",
    },
    {
      title: "弹幕榜",
      value: "9053",
    },
    {
      title: "古装榜",
      value: "6992",
    },
    {
      title: "甜宠榜",
      value: "792",
    },
  ],
  movie: [
    {
      title: "热度榜",
      value: "6905",
    },
    {
      title: "必看榜",
      value: "10389",
    },
    {
      title: "畅销榜",
      value: "10419",
    },
    {
      title: "热搜榜",
      value: "10472",
    },
  ],
  variety: [
    {
      title: "热度榜",
      value: "6929",
    },
    {
      title: "热搜榜",
      value: "10471",
    },
    {
      title: "预约榜",
      value: "10055",
    },
    {
      title: "弹幕榜",
      value: "9057",
    },
    {
      title: "真人秀榜",
      value: "350",
    },
    {
      title: "德云榜",
      value: "6933",
    },
    {
      title: "搞笑榜",
      value: "7637",
    },
    {
      title: "歌舞榜",
      value: "7636",
    },
    {
      title: "嗑糖榜",
      value: "7638",
    },
    {
      title: "旅行榜",
      value: "10379",
    },
  ],
  cartoon: [
    {
      title: "热度榜",
      value: "6938",
    },
    {
      title: "7日畅销榜",
      value: "10468",
    },
    {
      title: "年度畅销榜",
      value: "10460",
    },
    {
      title: "热搜榜",
      value: "10473",
    },
    {
      title: "新番榜",
      value: "6943",
    },
    {
      title: "国创榜",
      value: "6942",
    },
    {
      title: "男生榜",
      value: "6941",
    },
    {
      title: "热血榜",
      value: "375",
    },
  ],
  doco: [
    {
      title: "热度榜",
      value: "6899",
    },
    {
      title: "纪录片电影榜",
      value: "6920",
    },
  ],
  child: [
    {
      title: "热度榜",
      value: "6900",
    },
    {
      title: "必看榜",
      value: "10393",
    },
    {
      title: "热搜榜",
      value: "10474",
    },
  ],
};
function o2(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
class o3 {
  loadCachedCookie() {
    return oK(function* () {
      if (this.fetch.getCookie("_m_h5_tk")) return;
      let e = yield rK.getJson(oH);
      (null == e ? void 0 : e._m_h5_tk) &&
        this.fetch.setCookie(
          oB(
            {
              _m_h5_tk: e._m_h5_tk,
            },
            e._m_h5_tk_enc
              ? {
                  _m_h5_tk_enc: e._m_h5_tk_enc,
                }
              : {},
          ),
        );
    }).call(this);
  }
  persistCurrentCookie(e) {
    return oK(function* () {
      let t = (function (e) {
        if (!e) return null;
        let t = e["set-cookie"] || e["Set-Cookie"] || "";
        if (!t) return null;
        let n = /(?:^|[,\s;])_m_h5_tk=([^;\s,]+)/.exec(t);
        if (!(null == n ? void 0 : n[1])) return null;
        let i = /(?:^|[,\s;])_m_h5_tk_enc=([^;\s,]+)/.exec(t);
        return oB(
          {
            _m_h5_tk: n[1],
          },
          (null == i ? void 0 : i[1])
            ? {
                _m_h5_tk_enc: i[1],
              }
            : {},
        );
      })(e);
      t &&
        this.fetch.setCookie(
          oB(
            {
              _m_h5_tk: t._m_h5_tk,
            },
            t._m_h5_tk_enc
              ? {
                  _m_h5_tk_enc: t._m_h5_tk_enc,
                }
              : {},
          ),
        );
      let n = this.fetch.getCookie("_m_h5_tk");
      if (!n) return !1;
      let i = this.fetch.getCookie("_m_h5_tk_enc");
      return (
        yield rK.setJson(
          oH,
          oB(
            {
              _m_h5_tk: n,
            },
            i
              ? {
                  _m_h5_tk_enc: i,
                }
              : {},
          ),
          {
            ttl: 1800,
          },
        ),
        !0
      );
    }).call(this);
  }
  executeGateway(e) {
    return oK(function* () {
      var t;
      yield this.loadCachedCookie();
      let n = () =>
          oK(function* () {
            var t, n, i, r, a;
            let o = String(Date.now()),
              l =
                ((a =
                  (n = this.fetch.getCookie("_m_h5_tk")) &&
                  null != (i = null == (r = n.split("_")[0]) ? void 0 : r.trim())
                    ? i
                    : ""),
                (function (e) {
                  let t = new TextEncoder().encode(e),
                    n = 8 * t.length,
                    i = (((t.length + 8) >> 6) + 1) * 64,
                    r = new Uint8Array(i);
                  r.set(t), (r[t.length] = 0x80);
                  let a = new DataView(r.buffer);
                  a.setUint32(i - 8, n >>> 0, !0), a.setUint32(i - 4, Math.floor(n / 0x100000000) >>> 0, !0);
                  let o = 0x67452301,
                    l = 0xefcdab89,
                    s = 0x98badcfe,
                    u = 0x10325476,
                    c = new Uint32Array(16);
                  for (let e = 0; e < i; e += 64) {
                    for (let t = 0; t < 16; t += 1) c[t] = a.getUint32(e + 4 * t, !0);
                    let t = o,
                      n = l,
                      i = s,
                      r = u;
                    for (let e = 0; e < 64; e += 1) {
                      let a, o;
                      e < 16
                        ? ((a = (n & i) | (~n & r)), (o = e))
                        : e < 32
                          ? ((a = (r & n) | (~r & i)), (o = (5 * e + 1) % 16))
                          : e < 48
                            ? ((a = n ^ i ^ r), (o = (3 * e + 5) % 16))
                            : ((a = i ^ (n | ~r)), (o = (7 * e) % 16));
                      let l = (t + a + oE[e] + c[o]) >>> 0,
                        s = oN[e],
                        u = ((l << s) | (l >>> (32 - s))) >>> 0;
                      (t = r), (r = i), (i = n), (n = (n + u) >>> 0);
                    }
                    (o = (o + t) >>> 0), (l = (l + n) >>> 0), (s = (s + i) >>> 0), (u = (u + r) >>> 0);
                  }
                  return `${oC(o)}${oC(l)}${oC(s)}${oC(u)}`;
                })(`${a}&${o}&${oW}&${e}`)),
              s = yield this.fetch.get("https://acs.youku.com/h5/mtop.youku.columbus.gateway.new.execute/1.0/", {
                params: {
                  jsv: "2.6.1",
                  appKey: oW,
                  t: o,
                  sign: l,
                  api: "mtop.youku.columbus.gateway.new.execute",
                  v: "1.0",
                  dataType: "json",
                  type: "originaljson",
                  data: e,
                },
                schema: oJ,
                successStatus: [200],
              }),
              u = yield this.persistCurrentCookie(s.headers);
            return {
              data:
                null != (t = s.data)
                  ? t
                  : {
                      ret: [],
                    },
              updated: u,
            };
          }).call(this),
        i = yield n();
      return (null == (t = i.data.ret) ? void 0 : t.length) && t.some((e) => e.includes("FAIL_SYS_TOKEN")) && i.updated
        ? (yield n()).data
        : i.data;
    }).call(this);
  }
  fetchChart(e, t, n) {
    return oK(function* () {
      var i, r, a, o, l, s;
      let u,
        c,
        d,
        p = o0(e),
        f = Number(
          ((l = p.key),
          (c = o1[l]),
          (d = String(null != t ? t : "").trim()),
          null != (s = c.find((e) => e.value === d)) ? s : c[0]).value,
        );
      if (!Number.isSafeInteger(f) || f <= 0) return [];
      let h = `charts:youku:billboard:${p.key}:${f}:${n}`,
        m = yield rK.getJson(h);
      if (m) return m;
      if (n > 1) {
        let e = `charts:youku:session:${f}:${n}`,
          t = yield rK.getJson(e);
        if (null == t ? void 0 : t.ended) return [];
        u =
          null != (o = null == t ? void 0 : t.session)
            ? o
            : {
                subIndex: (n - 1) * 20,
                level: 2,
                index: 1,
                pageId: 8721,
                id: 298348,
                scene: "search_component_paging",
                spmA: "a2h8d",
                spmB: "BANGDAN_BILLBOARD",
                spmC: "drawer1",
                pageName: "page_guidenode_BANGDAN_BILLBOARD",
              };
      }
      let v = {
        debug: 0,
        appPackageKey: "com.youku.pcweb",
        appPackageId: "com.youku.pcweb",
        reqSubNode: 1,
        gray: "0",
        pageNo: n,
        bizKey: "kuflix_node_page",
        showNodeList: 0,
        nodeKey: "BANGDAN_BILLBOARD",
        appKey: oW,
        ip: "127.0.0.1",
        bizContext: JSON.stringify({
          clarity: "4",
          billboardId: f,
        }),
      };
      u && (v.session = JSON.stringify(u));
      let y = JSON.stringify({
          ms_codes: "2019041100",
          params: JSON.stringify(v),
          system_info: oG,
        }),
        g = (function (e, t) {
          var n, i, r;
          let a = null == (r = e.data) || null == (i = r["2019041100"]) ? void 0 : i.data;
          if (!a) return null;
          if (t > 1) {
            let e = oR.safeParse(a);
            return e.success ? e.data : null;
          }
          let o = [...(null != (n = a.nodes) ? n : [])];
          for (; o.length > 0; ) {
            let e = o.shift();
            if (e && "object" == typeof e) {
              if ("KU_FLIX_V_GRID_BILLOARD_COMPONENT" === e.typeName) {
                let t = oR.safeParse(e);
                return t.success ? t.data : null;
              }
              if (Array.isArray(e.nodes)) for (let t of e.nodes) o.push(t);
            }
          }
          return null;
        })(yield this.executeGateway(y), n),
        _ = null != (i = null == g ? void 0 : g.nodes) ? i : [],
        b = `charts:youku:session:${f}:${n + 1}`;
      (null == g ? void 0 : g.more) === !1 || 0 === _.length
        ? yield rK.setJson(
            b,
            {
              ended: !0,
            },
            {
              ttl: 300000,
            },
          )
        : (null == g || null == (a = g.data) ? void 0 : a.session) &&
          (yield rK.setJson(
            b,
            {
              ended: !1,
              session: g.data.session,
            },
            {
              ttl: 300000,
            },
          ));
      let k = n > 1 ? (null != (r = null == u ? void 0 : u.subIndex) ? r : (n - 1) * 20) : 0,
        w = [];
      for (let e = 0; e < _.length; e += 1) {
        let t = (function (e, t, n) {
          var i, r, a, o;
          let l = e.data;
          if (!l) return null;
          let s = (
              (null == (i = l.action) ? void 0 : i.value) ||
              (null == (r = l.trackShow) ? void 0 : r.id) ||
              ""
            ).trim(),
            u = l.title.trim();
          if (!s || !u) return null;
          let { updateStatus: c, genreTitle: d } = (function (e) {
              let t, n, i;
              for (let o of null != e ? e : []) {
                var r, a;
                let e = null == (a = o.text) || null == (r = a.title) ? void 0 : r.trim();
                e &&
                  (1 !== o.uiType || t
                    ? 2 !== o.uiType || n
                      ? (11 !== o.uiType && 12 !== o.uiType) || i || (i = e)
                      : (n = e
                          .split(/[·/]/)
                          .map((e) => e.trim())
                          .filter(Boolean)
                          .slice(0, 3)
                          .join(" / "))
                    : (t = e));
              }
              return oB(
                {},
                t
                  ? {
                      updateStatus: t,
                    }
                  : {},
                n
                  ? {
                      genreTitle: n,
                    }
                  : {},
                i
                  ? {
                      badge: i,
                    }
                  : {},
              );
            })(l.tags),
            p = n.mediaType;
          !p && c && /[集期话]/.test(c) && (p = "tv");
          let f = l.desc.trim() || void 0,
            h = l.subtitle.trim() || f || d || void 0,
            m = o2(l.img),
            v = o2(l.hImg);
          return oB(
            ((a = oB(
              {
                platform: "youku",
                nativeId: s,
                title: u,
              },
              h
                ? {
                    subtitle: h,
                  }
                : {},
              f
                ? {
                    description: f,
                  }
                : {},
              p
                ? {
                    mediaType: p,
                  }
                : {},
              n.allowMovieFallback
                ? {
                    allowMovieFallback: !0,
                  }
                : {},
            )),
            (o = o =
              {
                rank: t,
              }),
            Object.getOwnPropertyDescriptors
              ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(o))
              : (function (e) {
                  var t = Object.keys(e);
                  if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t.push.apply(t, n);
                  }
                  return t;
                })(Object(o)).forEach(function (e) {
                  Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(o, e));
                }),
            a),
            m
              ? {
                  posterUrl: m,
                }
              : {},
            v
              ? {
                  backdropUrl: v,
                }
              : {},
            d
              ? {
                  genreTitle: d,
                }
              : {},
          );
        })(_[e], k + e + 1, p);
        t && w.push(t);
      }
      return (
        (w.length > 0 || null !== g) &&
          (yield rK.setJson(h, w, {
            ttl: 300000,
          })),
        w
      );
    }).call(this);
  }
  constructor() {
    oq(
      this,
      "fetch",
      new eD({
        headers: oV,
      }),
    );
  }
}
function o4(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function o5(e, t, n, i, r, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(i, r);
}
function o9(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (i, r) {
      var a = e.apply(t, n);
      function o(e) {
        o5(a, i, r, o, l, "next", e);
      }
      function l(e) {
        o5(a, i, r, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function o6(e, t) {
  let n = [];
  for (let i of e)
    for (let e of t[i.key])
      n.push({
        title: `${i.title} · ${e.title}`,
        value: `${i.key}|${e.value}`,
      });
  return n;
}
function o7(e) {
  let t = String(null != e ? e : "").trim(),
    n = t.indexOf("|");
  return n < 0
    ? {}
    : {
        channel: t.slice(0, n),
        chart: t.slice(n + 1),
      };
}
oX.map((e) => ({
  title: e.title,
  value: e.key,
})),
  (WidgetMetadata = {
    id: "baranwang.charts.hot",
    title: "热门榜单",
    description:
      "热门影视榜单聚合插件：豆瓣分类标签榜与 Top250，以及腾讯视频、爱奇艺、优酷视频、芒果 TV、哔哩哔哩的热播榜、热搜榜与题材榜单",
    author: "Baran",
    version: "0.0.1",
    site: "https://github.com/baranwang/rex-widget/tree/main/apps/hot-charts",
    iconurl: "https://fastly.jsdelivr.net/gh/baranwang/rex-widget@main/apps/hot-charts/assets/icon.png",
    requiredVersion: "0.0.6",
    i18n: {
      "zh-Hant": {
        热门榜单: "熱門榜單",
        豆瓣榜单: "豆瓣榜單",
        "豆瓣 Top250": "豆瓣 Top250",
        腾讯视频: "騰訊視頻",
        爱奇艺: "愛奇藝",
        优酷视频: "優酷視頻",
        "芒果 TV": "芒果 TV",
        哔哩哔哩: "嗶哩嗶哩",
        榜单: "排行榜",
        页码: "頁碼",
        语言: "語言",
        全站: "全站",
        电视剧: "電視劇",
        电影: "電影",
        综艺: "綜藝",
        动漫: "動漫",
        番剧: "番劇",
        国创: "國創",
        纪录片: "紀錄片",
        少儿: "少兒",
        "跳过未匹配 TMDB 的条目": "略過未匹配 TMDB 的項目",
        开启: "開啟",
        关闭: "關閉",
      },
      en: {
        热门榜单: "Hot Charts",
        豆瓣榜单: "Douban Charts",
        "豆瓣 Top250": "Douban Top 250",
        腾讯视频: "Tencent Video",
        爱奇艺: "iQIYI",
        优酷视频: "Youku",
        "芒果 TV": "Mango TV",
        哔哩哔哩: "Bilibili",
        榜单: "Chart",
        页码: "Page",
        语言: "Language",
        全站: "All",
        电视剧: "TV Shows",
        电影: "Movies",
        综艺: "Variety",
        动漫: "Anime",
        番剧: "Anime",
        国创: "Donghua",
        纪录片: "Documentary",
        少儿: "Kids",
        "跳过未匹配 TMDB 的条目": "Skip unmatched TMDB items",
        开启: "On",
        关闭: "Off",
      },
    },
    globalParams: [
      {
        name: "language",
        title: "语言",
        type: "language",
      },
      {
        name: "global.tmdb.skipUnmatched",
        title: "跳过未匹配 TMDB 的条目",
        description: "开启后仅展示匹配到 TMDB 的影视条目；关闭后会以平台信息保留未匹配条目",
        value: "true",
        type: "enumeration",
        enumOptions: [
          {
            title: "开启",
            value: "true",
          },
          {
            title: "关闭",
            value: "false",
          },
        ],
      },
    ],
    modules: [
      {
        id: "douban",
        title: "豆瓣榜单",
        subtitle: "热门电影/剧集、高分经典与分类题材榜",
        functionName: "loadDoubanCharts",
        cacheDuration: 1800,
        params: [
          {
            name: "chart",
            title: "榜单",
            type: "enumeration",
            value: "movie:热门",
            enumOptions: aA,
          },
          {
            name: "page",
            title: "页码",
            type: "page",
            value: "1",
          },
        ],
      },
      {
        id: "douban-top250",
        title: "豆瓣 Top250",
        subtitle: "豆瓣电影 Top250 经典榜单",
        functionName: "loadDoubanTop250",
        cacheDuration: 86400,
        params: [
          {
            name: "page",
            title: "页码",
            type: "page",
            value: "1",
          },
        ],
      },
      {
        id: "tencent",
        title: "腾讯视频",
        subtitle: "热播榜、飙升榜、热搜榜与分类榜单",
        functionName: "loadTencentCharts",
        cacheDuration: 1800,
        params: [
          {
            name: "chart",
            title: "榜单",
            type: "enumeration",
            value: "tv|hot_rank:HotPlay",
            enumOptions: o6(ow, oS),
          },
          {
            name: "page",
            title: "页码",
            type: "page",
            value: "1",
          },
        ],
      },
      {
        id: "iqiyi",
        title: "爱奇艺",
        subtitle: "热播榜、飙升榜、必看榜、高分榜与题材榜",
        functionName: "loadIqiyiCharts",
        cacheDuration: 1800,
        params: [
          {
            name: "chart",
            title: "榜单",
            type: "enumeration",
            value: "tv|0",
            enumOptions: o6(aR, aK),
          },
          {
            name: "page",
            title: "页码",
            type: "page",
            value: "1",
          },
        ],
      },
      {
        id: "youku",
        title: "优酷视频",
        subtitle: "热度榜、必看榜、畅销榜、热搜榜与分类榜单",
        functionName: "loadYoukuCharts",
        cacheDuration: 1800,
        params: [
          {
            name: "chart",
            title: "榜单",
            type: "enumeration",
            value: "tv|6906",
            enumOptions: o6(oX, o1),
          },
          {
            name: "page",
            title: "页码",
            type: "page",
            value: "1",
          },
        ],
      },
      {
        id: "mgtv",
        title: "芒果 TV",
        subtitle: "热播榜、王牌节目、最新榜与题材榜单",
        functionName: "loadMgtvCharts",
        cacheDuration: 1800,
        params: [
          {
            name: "chart",
            title: "榜单",
            type: "enumeration",
            value: "tv|pianku:c2:a1:a1:a1",
            enumOptions: o6(a9, oe),
          },
          {
            name: "page",
            title: "页码",
            type: "page",
            value: "1",
          },
        ],
      },
      {
        id: "bilibili",
        title: "哔哩哔哩",
        subtitle: "番剧、国创、电影、剧集、纪录片与综艺热播/高分榜",
        functionName: "loadBilibiliCharts",
        cacheDuration: 1800,
        params: [
          {
            name: "chart",
            title: "榜单",
            type: "enumeration",
            value: "bangumi|rank:3",
            enumOptions: o6(ac, ah),
          },
          {
            name: "page",
            title: "页码",
            type: "page",
            value: "1",
          },
        ],
      },
    ],
  }),
  (loadDoubanCharts = (e) =>
    o9(function* () {
      var t;
      let n = r8(e.page);
      return (
        (t = {
          chart: e.chart,
          page: n,
        }),
        aI(function* () {
          var e, n;
          let i = ((e = t.chart), null != (n = ax.get(String(null != e ? e : "").trim())) ? n : aS[0]);
          return new aj().fetchTagChart(i.type, i.tag, t.page);
        })()
      );
    })()),
  (loadDoubanTop250 = (e) =>
    o9(function* () {
      var t;
      return (
        (t = {
          page: r8(e.page),
        }),
        aI(function* () {
          return new aj().fetchTop250(t.page);
        })()
      );
    })()),
  (loadTencentCharts = (e) =>
    o9(function* () {
      var t, n;
      let i = r7(e),
        r = r8(e.page),
        { channel: a, chart: o } = o7(e.chart);
      return (
        (t = {
          channel: a,
          chart: o,
          page: r,
        }),
        ((n = function* () {
          var e;
          let n = oz(t.channel),
            r = new oI();
          return r9(yield r.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page), i);
        }),
        function () {
          var e = this,
            t = arguments;
          return new Promise(function (i, r) {
            var a = n.apply(e, t);
            function o(e) {
              oA(a, i, r, o, l, "next", e);
            }
            function l(e) {
              oA(a, i, r, o, l, "throw", e);
            }
            o(void 0);
          });
        })()
      );
    })()),
  (loadIqiyiCharts = (e) =>
    o9(function* () {
      var t, n;
      let i = r7(e),
        r = r8(e.page),
        { channel: a, chart: o } = o7(e.chart);
      return (
        (t = {
          channel: a,
          chart: o,
          page: r,
        }),
        ((n = function* () {
          var e;
          let n = aL(t.channel),
            r = new aB();
          return r9(yield r.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page), i);
        }),
        function () {
          var e = this,
            t = arguments;
          return new Promise(function (i, r) {
            var a = n.apply(e, t);
            function o(e) {
              aW(a, i, r, o, l, "next", e);
            }
            function l(e) {
              aW(a, i, r, o, l, "throw", e);
            }
            o(void 0);
          });
        })()
      );
    })()),
  (loadYoukuCharts = (e) =>
    o9(function* () {
      var t, n;
      let i = r7(e),
        r = r8(e.page),
        { channel: a, chart: o } = o7(e.chart);
      return (
        (t = {
          channel: a,
          chart: o,
          page: r,
        }),
        ((n = function* () {
          var e;
          let n = o0(t.channel),
            r = new o3();
          return r9(yield r.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page), i);
        }),
        function () {
          var e = this,
            t = arguments;
          return new Promise(function (i, r) {
            var a = n.apply(e, t);
            function o(e) {
              o4(a, i, r, o, l, "next", e);
            }
            function l(e) {
              o4(a, i, r, o, l, "throw", e);
            }
            o(void 0);
          });
        })()
      );
    })()),
  (loadMgtvCharts = (e) =>
    o9(function* () {
      var t, n;
      let i = r7(e),
        r = r8(e.page),
        { channel: a, chart: o } = o7(e.chart);
      return (
        (t = {
          channel: a,
          chart: o,
          page: r,
        }),
        ((n = function* () {
          var e;
          let n = a8(t.channel),
            r = new oi();
          return r9(yield r.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page), i);
        }),
        function () {
          var e = this,
            t = arguments;
          return new Promise(function (i, r) {
            var a = n.apply(e, t);
            function o(e) {
              or(a, i, r, o, l, "next", e);
            }
            function l(e) {
              or(a, i, r, o, l, "throw", e);
            }
            o(void 0);
          });
        })()
      );
    })()),
  (loadBilibiliCharts = (e) =>
    o9(function* () {
      var t, n;
      let i = r7(e),
        r = r8(e.page),
        { channel: a, chart: o } = o7(e.chart);
      return (
        (t = {
          channel: a,
          chart: o,
          page: r,
        }),
        ((n = function* () {
          var e;
          let n = af(t.channel),
            r = new a_();
          return r9(yield r.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page), i);
        }),
        function () {
          var e = this,
            t = arguments;
          return new Promise(function (i, r) {
            var a = n.apply(e, t);
            function o(e) {
              ab(a, i, r, o, l, "next", e);
            }
            function l(e) {
              ab(a, i, r, o, l, "throw", e);
            }
            o(void 0);
          });
        })()
      );
    })()),
  (loadDetail = (e) =>
    o9(function* () {
      let t = yield r3(function* () {
        let t = e.trim();
        if (!/^(?:tencent|youku|iqiyi|mgtv|bilibili):[a-zA-Z0-9_-]+$/.test(t)) throw Error(`无法识别的详情链接: ${e}`);
        return rK.getJson(`${r5}${t}`);
      })();
      return null != t ? t : [];
    })());
