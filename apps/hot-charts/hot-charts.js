let e, t, n, r, i, a, o, l, s, u, c, d, p;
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
        r = Object.prototype.hasOwnProperty;
      function i(e) {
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
          if (r.call(e, o)) {
            if (
              (!(a = e[o]) && (null === a || a === n || isNaN(a)) && (a = ""),
              (o = i(o)),
              (a = i(a)),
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
  for (let r = 0; r < n.length; r++) {
    let i = n[r];
    if ("__proto__" === i) continue;
    let a = t[i],
      o = e[i];
    w(a) && w(o)
      ? (e[i] = O(o, a))
      : Array.isArray(a)
        ? (e[i] = O([], a))
        : k(a)
          ? (e[i] = O({}, a))
          : (void 0 === o || void 0 !== a) && (e[i] = a);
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
  return e.map((e) => B(e)).join(t);
}
function P(e, t) {
  return "bigint" == typeof t ? t.toString() : t;
}
"function" != typeof b.TextEncoder &&
  (b.TextEncoder = class {
    encode(e = "") {
      let t = [];
      for (let n = 0; n < e.length; n += 1) {
        let r = e.charCodeAt(n);
        if (r >= 0xd800 && r <= 0xdbff && n + 1 < e.length) {
          let t = e.charCodeAt(n + 1);
          t >= 0xdc00 && t <= 0xdfff && ((r = 0x10000 + ((r - 0xd800) << 10) + (t - 0xdc00)), (n += 1));
        }
        r >= 0xd800 && r <= 0xdfff && (r = 0xfffd),
          r < 0x80
            ? t.push(r)
            : r < 0x800
              ? t.push(0xc0 | (r >> 6), 0x80 | (0x3f & r))
              : r < 0x10000
                ? t.push(0xe0 | (r >> 12), 0x80 | ((r >> 6) & 0x3f), 0x80 | (0x3f & r))
                : t.push(0xf0 | (r >> 18), 0x80 | ((r >> 12) & 0x3f), 0x80 | ((r >> 6) & 0x3f), 0x80 | (0x3f & r));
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
          r = 0;
        this.ignoreBOM || 0xef !== t[0] || 0xbb !== t[1] || 0xbf !== t[2] || (r = 3);
        let i = () => {
          if (this.fatal) throw TypeError("The encoded data was not valid utf-8");
          return 0xfffd;
        };
        for (; r < t.length; ) {
          let e,
            a = t[r],
            o = 0,
            l = 0;
          if (a < 0x80) e = a;
          else if (a >= 0xc2 && a < 0xe0) (e = 0x1f & a), (o = 1), (l = 0x80);
          else if (a >= 0xe0 && a < 0xf0) (e = 0x0f & a), (o = 2), (l = 0x800);
          else if (a >= 0xf0 && a < 0xf5) (e = 0x07 & a), (o = 3), (l = 0x10000);
          else {
            (n += String.fromCharCode(i())), (r += 1);
            continue;
          }
          let s = 1;
          for (; s <= o; s += 1) {
            let n = t[r + s];
            if (void 0 === n || (0xc0 & n) != 0x80) break;
            e = (e << 6) | (0x3f & n);
          }
          if (s <= o || e < l || e > 0x10ffff || (e >= 0xd800 && e <= 0xdfff)) {
            (n += String.fromCharCode(i())), (r += Math.max(1, s));
            continue;
          }
          (r += o + 1), (n += String.fromCodePoint(e));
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
class S {
  constructor(e) {
    (this._getter = e), (this._value = void 0);
  }
  get value() {
    let e = this._getter;
    return (void 0 !== e && ((this._value = e()), (this._getter = void 0)), this._value);
  }
}
function x(e) {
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
function E(e, t, n, r) {
  let i = I(t);
  for (let a of n) {
    let n = Object.getOwnPropertyDescriptor(i, a);
    n.enumerable &&
      (n.get
        ? A(e, a, () => {
            let e = t._zod.def.shape[a];
            return r ? r(e, a) : e;
          })
        : N(e, a, r ? r(n.value, a) : n.value));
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
let M = new S(() => {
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
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (r._zod.parent = e), r);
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
function B(e) {
  return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`;
}
let q = {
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
function V(e, t) {
  let n = I(e),
    r = [];
  for (let e of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
    t[e] && r.push(e);
  }
  return r;
}
function H(e, t) {
  let n = {};
  E(n, e, Reflect.ownKeys(I(e)));
  for (let e of Reflect.ownKeys(t)) {
    let r = Object.getOwnPropertyDescriptor(t, e);
    r.enumerable && (r.get ? A(n, e, () => t[e]) : N(n, e, r.value));
  }
  return n;
}
function G(e, t, n, r = "partial") {
  let i = t._zod.def.checks;
  if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
  let a = n ? new Set(V(t, n)) : void 0,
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
    let r = e.maximum ?? e.length ?? e.size;
    r >= 0 && t.push([r, n]);
  }
  return t;
}
function et(e, t, n) {
  var r;
  for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function en(e, t, n) {
  let r = e.inst?._zod?.traits;
  r?.has("$ZodType") && (r.has("$ZodCheck") ? (e.schema ?? (e.schema = e.inst)) : (e.schema = e.inst));
  let i = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0,
    a = e.message
      ? e.message
      : (Q(e.inst?._zod.def?.error?.(e)) ??
        Q(i?.(e)) ??
        Q(t?.error?.(e)) ??
        Q(n.customError?.(e)) ??
        Q(n.localeError?.(e)) ??
        "Invalid input"),
    o = {};
  for (let t of Object.keys(e))
    "inst" !== t && "schema" !== t && "continue" !== t && "input" !== t && "__proto__" !== t && (o[t] = e[t]);
  return (o.path ?? (o.path = []), (o.message = a), t?.reportInput && (o.input = e.input), o);
}
let er = /[\uD800-\uDBFF]/;
function ei(e) {
  let t = e.length;
  if (!er.test(e)) return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (0xfc00 & e.charCodeAt(r)) == 0xd800 && (0xfc00 & e.charCodeAt(r + 1)) == 0xdc00 && (n--, r++);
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
  let [t, n, r] = e;
  return "string" == typeof t
    ? {
        message: t,
        code: "custom",
        input: n,
        inst: r,
      }
    : {
        ...t,
      };
}
function es(e, t, n, r = !0) {
  return (
    Object.defineProperty(e, t, {
      configurable: !0,
      writable: !0,
      enumerable: r,
      value: n,
    }),
    n
  );
}
function eu(e, t) {
  for (let n in e) {
    let r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return es(this, n, r(this));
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
function ep(t, n, r) {
  let i = Object.getPrototypeOf(t._zod);
  if (n in i && e !== t._zod) {
    e = void 0;
    return;
  }
  (e = t._zod),
    Object.defineProperty(i, n, {
      configurable: !0,
      get() {
        Object.defineProperty(this, n, ed);
        let e = ec;
        ec = !1;
        try {
          let t = r(this);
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
function em(e, t, n, r) {
  function i(e) {
    (this.def = e), (this.constr = u), (this.traits = new Set());
  }
  i.prototype = {};
  let a = n && new WeakSet();
  function o(r, o) {
    if (r._zod) {
      if (r._zod.traits.has(e)) return;
    } else {
      ef.value = new i(o);
      try {
        Object.defineProperty(r, "_zod", ef);
      } finally {
        ef.value = void 0;
      }
    }
    if ((r._zod.traits.add(e), t(r, o), a)) {
      let e = Object.getPrototypeOf(r),
        t = r._zod.constr.prototype,
        i = e;
      for (; i && i !== t; ) i = Object.getPrototypeOf(i);
      let o = i ?? e;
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
    for (let e in l) Object.prototype.hasOwnProperty.call(l, e) && (e in r || (r[e] = l[e].bind(r)));
  }
  let l = r?.Parent ?? Object;
  class s extends l {}
  function u(e) {
    let t = r?.Parent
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
    let i = globalThis.__zod_globalConfig?.postProcessor;
    return (i && i(t), t);
  }
  return (
    Object.defineProperty(s, "name", {
      value: e,
    }),
    Object.defineProperty(u, "init", {
      value: o,
    }),
    Object.defineProperty(u, Symbol.hasInstance, {
      value: (t) => (!!r?.Parent && t instanceof r.Parent) || t?._zod?.traits?.has(e),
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
      return (e.message ?? (e.message = JSON.stringify(e.def, P, 2)), e.message);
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
let eP = g("6682");
function eS(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function ex(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        eS(a, r, i, o, l, "next", e);
      }
      function l(e) {
        eS(a, r, i, o, l, "throw", e);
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
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        ej(e, t, n[t]);
      });
  }
  return e;
}
function eI(e, t) {
  if (null == e) return {};
  var n,
    r,
    i,
    a = {};
  if ("u" > typeof Reflect && Reflect.ownKeys) {
    for (n = Reflect.ownKeys(Object(e)), i = 0; i < n.length; i++)
      (r = n[i]), !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
    return a;
  }
  if (
    ((a = (function (e, t) {
      if (null == e) return {};
      var n,
        r,
        i = {},
        a = Object.getOwnPropertyNames(e);
      for (r = 0; r < a.length; r++)
        (n = a[r]), !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
      return i;
    })(e, t)),
    Object.getOwnPropertySymbols)
  )
    for (n = Object.getOwnPropertySymbols(e), i = 0; i < n.length; i++)
      (r = n[i]), !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  return a;
}
let eA = new Set(["x-api-key", "authorization", "cookie"]),
  eN = (e) => {
    var t, n;
    let { schema: r, successStatus: i } = e,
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
  constructor(e, t, n, r) {
    super(`HTTP ${e} - Expected: [${t.join(", ")}] - ${n.method} ${n.url}`),
      ej(this, "statusCode", void 0),
      ej(this, "expectedStatus", void 0),
      ej(this, "context", void 0),
      ej(this, "response", void 0),
      (this.statusCode = e),
      (this.expectedStatus = t),
      (this.context = n),
      (this.response = r),
      (this.name = "HttpStatusError"),
      console.error(`🚫 HTTP Request Failed: ${n.method} ${n.url}`, "Status", e),
      n.body && console.error("Request Body:", JSON.stringify(n.body)),
      n.options && console.error("Request Options:", eN(n.options)),
      console.error("Response:", {
        headers: r.headers,
        data: r.data,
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
    return ex(function* () {
      var n;
      null != t || (t = {}), null != (n = t).headers || (n.headers = {}), (t.headers = this.buildHeaders(t.headers));
      let r = yield this.executeRequest("GET", e, t),
        i = {
          url: e,
          method: "GET",
          options: t,
        };
      return this.handleResponse(r, i, t);
    }).call(this);
  }
  post(e, t, n) {
    return ex(function* () {
      var r;
      null != n || (n = {}), null != (r = n).headers || (r.headers = {}), (n.headers = this.buildHeaders(n.headers));
      let i = yield this.executeRequest("POST", e, t, n),
        a = {
          url: e,
          method: "POST",
          body: t,
          options: n,
        };
      return this.handleResponse(i, a, n);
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
  executeRequest(e, t, n, r) {
    return ex(function* () {
      var i, a, o;
      let l = "GET" === e,
        s = null != (i = l ? n : r) ? i : {},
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
      f && (m = `${t}?${(0, eP.A)(f)}`), console.debug("⬆️ fetch", m, null != d ? d : "", eN(h));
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
        var r, i;
        if (e.fromCache) return e;
        if ((null == n || null == (i = n.successStatus) ? void 0 : i.length) && !n.successStatus.includes(e.statusCode))
          throw new eE(e.statusCode, n.successStatus, t, e);
        if (null == n ? void 0 : n.schema) {
          let r = n.schema.safeParse(e.data);
          if (!r.success) throw new eC(t, e, r.error);
          e.data = r.data;
        }
        let a = e.headers["set-cookie"] || e.headers["Set-Cookie"];
        if (a) {
          let e = a.split(",").reduce((e, t) => {
            if (!t) return e;
            let [n] = t.split(";"),
              [r, ...i] = n.split("=");
            return (r && i.length > 0 && (e[r.trim()] = i.join("=").trim()), e);
          }, {});
          this.setCookie(e);
        }
        let o = this.getCacheConfig(n),
          l = null != (r = this.storageAdapter) ? r : eD.storageAdapter;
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
  eB = {
    alloc(e, n, r) {
      let i = t;
      if (!i) return r;
      t = void 0;
      let a = {
        value: r,
        issues: null,
      };
      return (i.set(n.value, a), eK.push(a), r);
    },
    guard(e) {
      var t;
      (t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            n = (e, n) => {
              var r, i;
              let a;
              if (
                "backward" !== n.direction &&
                ((r = n), (i = e.value), void 0 !== (a = r[eF]?.backEdges) && eU(i) && a.has(i))
              )
                throw new eM();
              return t(e, n);
            };
          (e._zod.parse = n), e._zod.run === t && (e._zod.run = n);
        });
    },
    attach(e) {
      var n;
      let r,
        i,
        a,
        o = !1;
      (n = e._zod).deferred ?? (n.deferred = []),
        e._zod.deferred.push(() => {
          let n = e._zod.parse,
            l = (s, u) => {
              let c;
              if (void 0 === r) {
                let t = (function e(t, n, r) {
                  var i, a;
                  let o = eL.get(t);
                  if (void 0 !== o) return 2 * !!o;
                  if (n.has(t)) return 2;
                  n.add(t);
                  let l = 0,
                    s = (t) => {
                      if (2 !== l && t?._zod) {
                        let i = e(t, n, r);
                        i > l && (l = i);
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
                          ? ((t, i) => {
                              let a = 0;
                              for (let o of Reflect.ownKeys(t)) {
                                let l = Object.getOwnPropertyDescriptor(t, o);
                                if (i && !l.enumerable) continue;
                                let s = l.get ? 1 : l.value?._zod ? e(l.value, n, r) : 0;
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
                      let i = c._cachedInner ?? (r ? t._zod.innerType : void 0);
                      u(i ? e(i, n, !1) : 1);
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
                  return (n.delete(t), (i = t), 1 !== (a = l) && eL.set(i, 2 === a), a);
                })(e, new Set(), !1);
                if (0 === t) return ((e._zod.parse = n), e._zod.run === l && (e._zod.run = n), n(s, u));
                2 === t || o ? (r = !0) : (o = !0);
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
                i === u)
              )
                c = a;
              else {
                var f;
                let t;
                (t = (f = p).buckets.get(e)) || ((t = new WeakMap()), f.buckets.set(e, t)), (c = t), (i = u), (a = c);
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
  eq = /^[cC][0-9a-z]{6,}$/,
  eW = /^[0-9a-z]+$/,
  eV = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
  eH = /^[0-9a-vA-V]{20}$/,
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
  e8 =
    "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
  e7 = RegExp(`^${e8}$`);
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
  tr = /^-?\d+(?:\.\d+)?$/,
  ti = /^(?:true|false)$/i,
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
    e._zod.check = (r) => {
      (t.inclusive ? r.value <= t.value : r.value < t.value) ||
        r.issues.push({
          origin: tu[typeof r.value] ?? n,
          code: "too_big",
          maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
          input: r.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort,
        });
    };
  }),
  td = em("$ZodCheckGreaterThan", (e, t) => {
    tl.init(e, t);
    let n = tu[typeof t.value];
    e._zod.check = (r) => {
      (t.inclusive ? r.value >= t.value : r.value > t.value) ||
        r.issues.push({
          origin: tu[typeof r.value] ?? n,
          code: "too_small",
          minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
          input: r.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort,
        });
    };
  }),
  tp = em("$ZodCheckMultipleOf", (e, t) => {
    tl.init(e, t),
      (e._zod.check = (n) => {
        let r, i, a;
        if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
        ("bigint" == typeof n.value
          ? t.value !== BigInt(0) && n.value % t.value === BigInt(0)
          : 0 ==
            ((i = Math.round((r = n.value / t.value))),
            (a = 4 * Number.EPSILON * Math.max(Math.abs(r), 1)),
            Math.abs(r - i) < a ? 0 : r - i)) ||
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
      r = n ? "int" : "number",
      [i, a] = q[t.format];
    e._zod.check = (o) => {
      let l = o.value;
      if (n) {
        if (!Number.isInteger(l))
          return void o.issues.push({
            expected: r,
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
                origin: r,
                inclusive: !0,
                continue: !t.abort,
              })
            : o.issues.push({
                input: l,
                code: "too_small",
                minimum: Number.MIN_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: r,
                inclusive: !0,
                continue: !t.abort,
              }));
      }
      l < i &&
        o.issues.push({
          origin: "number",
          input: l,
          code: "too_small",
          minimum: i,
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
        let r = n.value,
          i = r.length;
        if (("string" == typeof r && i > t.maximum ? ei(r) : i) <= t.maximum) return;
        let a = ea(r);
        n.issues.push({
          origin: a,
          code: "too_big",
          maximum: t.maximum,
          inclusive: !0,
          input: r,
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
        let r = n.value,
          i = r.length;
        if (("string" == typeof r && i >= t.minimum && i < 2 * t.minimum ? ei(r) : i) >= t.minimum) return;
        let a = ea(r);
        n.issues.push({
          origin: a,
          code: "too_small",
          minimum: t.minimum,
          inclusive: !0,
          input: r,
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
        let r = n.value,
          i = r.length,
          a = "string" == typeof r && i >= t.length && i <= 2 * t.length ? ei(r) : i;
        if (a === t.length) return;
        let o = ea(r),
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
    var n, r;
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
        : ((r = e._zod).check ?? (r.check = () => {}));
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
      r = new RegExp("number" == typeof t.position ? `^.{${t.position},}${n}` : n);
    (t.pattern = r),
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
let tP = {
    major: 4,
    minor: 6,
    patch: 7,
  },
  tS = em(
    "$ZodType",
    (e, t) => {
      var n;
      e ?? (e = {}), (e._zod.def = t), (e._zod.bag = e._zod.bag || {}), (e._zod.version = tP);
      let r = e._zod.def.checks,
        i = e._zod.traits.has("$ZodCheck") ? [e, ...(r ?? [])] : r?.length ? [...r] : [];
      for (let t of i) for (let n of t._zod.onattach) n(e);
      if (0 === i.length)
        (n = e._zod).deferred ?? (n.deferred = []),
          e._zod.deferred?.push(() => {
            e._zod.run = e._zod.parse;
          });
      else {
        let t = (t, n, r) => {
            let i;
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
              if (l instanceof Promise && r?.async === !1) throw new ev();
              if (i || l instanceof Promise)
                i = (i ?? Promise.resolve()).then(async () => {
                  await l, t.issues.length !== n && (et(t.issues, n, e), a || (a = X(t, n)));
                });
              else {
                if (t.issues.length === n) continue;
                et(t.issues, n, e), a || (a = X(t, n));
              }
            }
            return i ? i.then(() => t) : t;
          },
          n = (n, r, a) => {
            if (X(n)) return ((n.aborted = !0), n);
            let o = t(r, i, a);
            if (o instanceof Promise) {
              if (!1 === a.async) throw new ev();
              return o.then((t) => e._zod.parse(t, a));
            }
            return e._zod.parse(o, a);
          };
        e._zod.run = (r, a) => {
          if (a.skipChecks) return e._zod.parse(r, a);
          if ("backward" === a.direction) {
            let t = e._zod.parse(
              {
                value: r.value,
                issues: [],
              },
              {
                ...a,
                skipChecks: !0,
              },
            );
            return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
          }
          let o = e._zod.parse(r, a);
          if (o instanceof Promise) {
            if (!1 === a.async) throw new ev();
            return o.then((e) => t(e, i, a));
          }
          return t(o, i, a);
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
  tx = (e, t) =>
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
        let r = e._zod.run(
          {
            value: t,
            issues: [],
          },
          n,
        );
        if (!(r instanceof Promise)) return tx(r, n);
      } catch (e) {}
      return (async function (e, t) {
        let n = {
          async: !0,
        };
        return tx(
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
    tS.init(e, t),
      (e._zod.pattern = t.pattern ?? tt),
      (e._zod.parse = (n, r) => {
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
          var r, i;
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
            (((r = t.hostname).lastIndex = 0), !r.test(o.hostname)) &&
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
              (((i = t.protocol).lastIndex = 0),
              !i.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol)) &&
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
        } catch (r) {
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
    t.pattern ?? (t.pattern = eq), tI.init(e, t);
  }),
  tJ = em("$ZodCUID2", (e, t) => {
    t.pattern ?? (t.pattern = eW), tI.init(e, t);
  }),
  tL = em("$ZodULID", (e, t) => {
    t.pattern ?? (t.pattern = eV), tI.init(e, t);
  }),
  tK = em("$ZodXID", (e, t) => {
    t.pattern ?? (t.pattern = eH), tI.init(e, t);
  }),
  tB = em("$ZodKSUID", (e, t) => {
    t.pattern ?? (t.pattern = eG), tI.init(e, t);
  }),
  tq = em("$ZodISODateTime", (e, t) => {
    let n, r, i;
    t.pattern ??
      ((n = ["Z"]),
      t.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"),
      (r = `${te({
        precision: t.precision,
        seconds: !0,
      })}(?:${n.join("|")})`),
      (i = t.local
        ? `${r}|${te({
            precision: t.precision,
          })}`
        : r),
      (t.pattern = RegExp(`^${e8}T(?:${i})$`))),
      tI.init(e, t);
  }),
  tW = em("$ZodISODate", (e, t) => {
    t.pattern ?? (t.pattern = e7), tI.init(e, t);
  }),
  tV = em("$ZodISOTime", (e, t) => {
    t.pattern ?? (t.pattern = RegExp(`^${te(t)}$`)), tI.init(e, t);
  }),
  tH = em("$ZodISODuration", (e, t) => {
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
          let [n, r] = t;
          if (!r) return !1;
          let i = Number(r);
          return `${i}` === r && !(i < 0) && !(i > 128) && tY(n);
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
  t8 = em("$ZodJWT", (e, t) => {
    tI.init(e, t),
      (e._zod.check = (n) => {
        !(function (e, t = null) {
          try {
            let n = e.split(".");
            if (3 !== n.length) return !1;
            let [r] = n;
            if (!r) return !1;
            let i = JSON.parse(atob(r));
            if (("typ" in i && i?.typ !== "JWT") || !i.alg || (t && (!("alg" in i) || i.alg !== t))) return !1;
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
  t7 = em("$ZodNumber", (e, t) => {
    tS.init(e, t),
      (e._zod.pattern = tr),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = Number(n.value);
          } catch (e) {}
        let i = n.value;
        if ("number" == typeof i && !Number.isNaN(i) && Number.isFinite(i)) return n;
        let a = "number" == typeof i ? (Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i)) : void 0;
        return (
          n.issues.push({
            expected: "number",
            code: "invalid_type",
            input: i,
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
    tf.init(e, t), t7.init(e, t);
  }),
  nt = em("$ZodBoolean", (e, t) => {
    tS.init(e, t),
      (e._zod.pattern = ti),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = !!n.value;
          } catch (e) {}
        let i = n.value;
        return (
          "boolean" == typeof i ||
            n.issues.push({
              expected: "boolean",
              code: "invalid_type",
              input: i,
              inst: e,
            }),
          n
        );
      });
  }),
  nn = em("$ZodUnknown", (e, t) => {
    tS.init(e, t), (e._zod.parse = (e) => e);
  }),
  nr = em("$ZodNever", (e, t) => {
    tS.init(e, t),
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
  ni = (e) => (Array.isArray(e) ? e.length : -1);
function na(e, t, n) {
  e.issues.length && t.issues.push(...Y(n, e.issues)), (t.value[n] = e.value);
}
let no = em("$ZodArray", (e, t) => {
  tS.init(e, t);
  let n = eg.memoizer;
  n?.attach(e),
    (e._zod.parse = (r, i) => {
      let a = r.value;
      if (!Array.isArray(a))
        return (
          r.issues.push({
            expected: "array",
            code: "invalid_type",
            input: a,
            inst: e,
          }),
          r
        );
      r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
      let o = [],
        l = i?.abortEarly;
      for (let e = 0; e < a.length; e++) {
        let n = a[e],
          s = t.element._zod.run(
            {
              value: n,
              issues: [],
            },
            i,
          );
        if (s instanceof Promise) o.push(s.then((t) => na(t, r, e)));
        else if ((na(s, r, e), l && 0 !== s.issues.length && X(s))) break;
      }
      return o.length ? Promise.all(o).then(() => r) : r;
    }),
    (function (e, t) {
      let n = ee(e._zod.def.checks);
      if (!n.length) return;
      let r = Math.min(...n.map((e) => e[0])),
        i = e._zod.parse;
      e._zod.parse = (n, a) => {
        let o = t(n.value);
        if (o > r && !a?.skipChecks && a?.direction !== "backward") {
          for (let [t, r] of ee(e._zod.def.checks))
            if (o > t && r._zod.def.when(n)) {
              let t = n.issues.length;
              return (r._zod.check(n), (n.issues[t].continue = !1), et(n.issues, t, e), n);
            }
        }
        return i(n, a);
      };
    })(e, ni);
});
function nl(e, t, n, r, i, a) {
  let o = n in r,
    l = "optional" === a;
  if (o || !l || "optional" !== i) {
    if (e.issues.length) {
      if (void 0 !== i && l && !o) return;
      t.issues.push(...Y(n, e.issues));
    }
    if (!o && void 0 === i) {
      e.issues.length ||
        t.issues.push({
          code: "invalid_type",
          expected: "nonoptional",
          input: void 0,
          path: [n],
        });
      return;
    }
    void 0 === e.value ? (o || ("defaulted" === i && !l)) && (t.value[n] = void 0) : (t.value[n] = e.value);
  }
}
let ns = [];
function nu(e) {
  var t;
  let n = Object.keys(e.shape),
    r = Object.getOwnPropertySymbols(e.shape),
    i = r.length ? r : ns,
    a = i.length ? [...n, ...i] : n;
  for (let t of a)
    if (!e.shape?.[t]?._zod?.traits?.has("$ZodType"))
      throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
  let o = Object.keys((t = e.shape)).filter((e) => void 0 !== t[e]._zod.optin && "optional" === t[e]._zod.optout);
  return {
    ...e,
    allKeys: a,
    symbolKeys: i,
    keySet: new Set(n),
    numKeys: n.length,
    optionalKeys: new Set(o),
  };
}
function nc(e, t, n, r, i, a, o) {
  let l = [],
    s = i.keySet,
    u = i.catchall._zod,
    c = u.def.type,
    d = u.optin,
    p = u.optout,
    f = 0;
  for (let i in t) {
    if (o && n.issues.length !== f) {
      if (X(n, f)) break;
      f = n.issues.length;
    }
    if (s.has(i)) continue;
    if ("__proto__" === i) {
      "never" === c && l.push(i);
      continue;
    }
    if ("never" === c) {
      l.push(i);
      continue;
    }
    let a = u.run(
      {
        value: t[i],
        issues: [],
      },
      r,
    );
    a instanceof Promise ? e.push(a.then((e) => nl(e, n, i, t, d, p))) : nl(a, n, i, t, d, p);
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
    tS.init(e, t);
    let r = Object.getOwnPropertyDescriptor(t, "shape"),
      i = r?.get ? r.get.raw : (t.shape ?? {});
    if (i) {
      let e = () => {
        let n = {
          ...i,
        };
        return (
          Object.defineProperty(t, "shape", {
            value: n,
          }),
          (e.raw = n),
          n
        );
      };
      (e.raw = i),
        Object.defineProperty(t, "shape", {
          get: e,
        });
    }
    let a = new S(() => nu(t));
    ep(e, "propValues", (e) => {
      let t = e.def.shape,
        n = {};
      for (let e in t) {
        let r = t[e]._zod;
        if (r.values) {
          for (let t of (Object.prototype.hasOwnProperty.call(n, e) || j(n, e, new Set()), r.values)) n[e].add(t);
          void 0 !== r.optin && n[e].add(void 0);
        }
      }
      return n;
    });
    let o = t.catchall,
      l = eg.memoizer;
    l?.attach(e),
      (e._zod.parse = (t, r) => {
        n ?? (n = a.value);
        let i = t.value;
        if (!Z(i))
          return (
            t.issues.push({
              expected: "object",
              code: "invalid_type",
              input: i,
              inst: e,
            }),
            t
          );
        t.value = l ? l.alloc(e, t, {}, r) : {};
        let s = [],
          u = n.shape,
          c = r?.abortEarly,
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
                value: i[e],
                issues: [],
              },
              r,
            );
          l instanceof Promise ? s.push(l.then((n) => nl(n, t, e, i, a, o))) : nl(l, t, e, i, a, o);
        }
        return o ? nc(s, i, t, r, a.value, e, !0 === c) : s.length ? Promise.all(s).then(() => t) : t;
      });
  }),
  np = em("$ZodObjectJIT", (e, t) => {
    let n, r;
    nd.init(e, t);
    let i = e._zod.parse,
      a = new S(() => nu(t)),
      o = eg.memoizer,
      l = !eg.jitless,
      s = l && M.value,
      u = t.catchall;
    e._zod.parse = (c, d) => {
      r ?? (r = a.value);
      let p = c.value;
      return Z(p)
        ? l && s && d?.async === !1 && !0 !== d.jitless
          ? (n ||
              (n = ((t) => {
                let n = a.value,
                  r = n.symbolKeys,
                  i = new tz(["payload", "ctx"], {
                    shape: t,
                    inst: e,
                    memo: o,
                    syms: r,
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
                i.write("const input = payload.value;");
                let u = Object.create(null),
                  c = 0;
                for (let e of n.allKeys) u[e] = `key_${c++}`;
                for (let e of (i.write(
                  o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};",
                ),
                n.allKeys)) {
                  if ("__proto__" === e) continue;
                  let n = u[e],
                    a = "symbol" == typeof e ? `syms[${r.indexOf(e)}]` : JSON.stringify(e),
                    o = `${a} in input`,
                    c = t[e],
                    d = c?._zod?.optin,
                    p = void 0 !== d,
                    f = c?._zod?.optout === "optional";
                  if ((i.write(`const ${n} = ${l(a)};`), p && f)) {
                    let e = "optional" === d ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
                    i.write(`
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
                      ? (i.write(`
        if (${n}.issues.length) {${s(n, a)}
        }
      `),
                        "defaulted" === d
                          ? i.write(`newResult[${a}] = ${n}.value;`)
                          : i.write(`
        if (${n}.value !== undefined || ${o}) {
          newResult[${a}] = ${n}.value;
        }
      `))
                      : i.write(`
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
                return (i.write("payload.value = newResult;"), i.write("return payload;"), i.compile());
              })(t.shape)),
            (c = n(c, d)),
            u)
            ? nc([], p, c, d, r, e, d?.abortEarly === !0)
            : c
          : i(c, d)
        : (c.issues.push({
            expected: "object",
            code: "invalid_type",
            input: p,
            inst: e,
          }),
          c);
    };
  });
function nf(e, t, n, r) {
  for (let n of e) if (0 === n.issues.length) return ((t.value = n.value), t);
  let i = e.filter((e) => !X(e));
  return 1 === i.length
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => en(e, r, e_()))),
      }),
      t);
}
let nh = em("$ZodUnion", (e, t) => {
    tS.init(e, t),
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
          return RegExp(`^(${t.map((e) => x(e.source)).join("|")})$`);
        }
      });
    let n = 1 === t.options.length ? t.options[0]._zod.run : null;
    e._zod.parse = (r, i) => {
      if (n) return n(r, i);
      let a = !1,
        o = [];
      for (let e of t.options) {
        let t = e._zod.run(
          {
            value: r.value,
            issues: [],
          },
          i,
        );
        if (t instanceof Promise) o.push(t), (a = !0);
        else {
          if (0 === t.issues.length) return t;
          o.push(t);
        }
      }
      return a ? Promise.all(o).then((t) => nf(t, r, e, i)) : nf(o, r, e, i);
    };
  }),
  nm = em("$ZodIntersection", (e, t) => {
    tS.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run(
            {
              value: r,
              issues: [],
            },
            n,
          ),
          a = t.right._zod.run(
            {
              value: r,
              issues: [],
            },
            n,
          );
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => nv(e, t, n))
          : nv(e, i, a);
      });
  });
function nv(e, t, n) {
  let r,
    i = new Map(),
    a = new Map(),
    o = (e, t) => {
      let n;
      if ("unrecognized_keys" !== e.code || e.path?.length)
        if ("invalid_key" !== e.code || "record" !== e.origin || e.path?.length !== 1) return !1;
        else {
          let t = String(e.path[0]);
          a.has(t) || a.set(t, e), (n = [t]);
        }
      else r ?? (r = e), (n = e.keys);
      for (let e of n) i.has(e) || i.set(e, {}), (i.get(e)[t] = !0);
      return !0;
    };
  for (let n of t.issues) o(n, "l") || e.issues.push(n);
  for (let t of n.issues) o(t, "r") || e.issues.push(t);
  let l = [...i].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if (l.length) {
    let t = r ? l.filter((e) => r.keys.includes(e)) : [];
    for (let n of (t.length &&
      e.issues.push({
        ...r,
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
      let r = Object.keys(n),
        i = Object.keys(t).filter((e) => -1 !== r.indexOf(e)),
        a = {
          ...t,
          ...n,
        };
      for (let r of (Object.prototype.hasOwnProperty.call(a, "__proto__") && delete a.__proto__, i)) {
        if ("__proto__" === r) continue;
        let i = e(t[r], n[r]);
        if (!i.valid)
          return {
            valid: !1,
            mergeErrorPath: [r, ...i.mergeErrorPath],
          };
        a[r] = i.data;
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
      let r = [];
      for (let i = 0; i < t.length; i++) {
        let a = e(t[i], n[i]);
        if (!a.valid)
          return {
            valid: !1,
            mergeErrorPath: [i, ...a.mergeErrorPath],
          };
        r.push(a.data);
      }
      return {
        valid: !0,
        data: r,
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
    tS.init(e, t);
    let n = eg.memoizer;
    n?.attach(e),
      (e._zod.parse = (r, i) => {
        let a = r.value;
        if (!F(a))
          return (
            r.issues.push({
              expected: "record",
              code: "invalid_type",
              input: a,
              inst: e,
            }),
            r
          );
        let o = [],
          l = t.keyType._zod.values;
        if (l && !t.partial) {
          let s;
          r.value = n ? n.alloc(e, r, {}, i) : {};
          let u = new Set();
          for (let n of l)
            if ("string" == typeof n || "number" == typeof n || "symbol" == typeof n) {
              if ((u.add("number" == typeof n ? n.toString() : n), "__proto__" === n)) continue;
              let l = t.keyType._zod.run(
                {
                  value: n,
                  issues: [],
                },
                i,
              );
              if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
              if (l.issues.length) {
                r.issues.push({
                  code: "invalid_key",
                  origin: "record",
                  issues: l.issues.map((e) => en(e, i, e_())),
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
                i,
              );
              c instanceof Promise
                ? o.push(
                    c.then((e) => {
                      e.issues.length && r.issues.push(...Y(n, e.issues)), (r.value[s] = e.value);
                    }),
                  )
                : (c.issues.length && r.issues.push(...Y(n, c.issues)), (r.value[s] = c.value));
            }
          for (let e in a)
            if (!u.has(e))
              if ("loose" === t.mode) {
                if ("__proto__" === e) continue;
                r.value[e] = a[e];
              } else (s = s ?? []).push(e);
          s &&
            s.length > 0 &&
            r.issues.push({
              code: "unrecognized_keys",
              input: a,
              inst: e,
              keys: s,
              continue: !0,
            });
        } else {
          let s;
          for (let u of ((r.value = n ? n.alloc(e, r, {}, i) : {}), Reflect.ownKeys(a))) {
            if ("__proto__" === u || !Object.prototype.propertyIsEnumerable.call(a, u)) continue;
            let n = t.keyType._zod.run(
              {
                value: u,
                issues: [],
              },
              i,
            );
            if (n instanceof Promise) throw Error("Async schemas not supported in object keys currently");
            if ("string" == typeof u && tr.test(u) && n.issues.length) {
              let e = t.keyType._zod.run(
                {
                  value: Number(u),
                  issues: [],
                },
                i,
              );
              if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
              0 === e.issues.length && (n = e);
            }
            if (n.issues.length) {
              "loose" === t.mode
                ? (r.value[u] = a[u])
                : l
                  ? (s = s ?? []).push(u)
                  : r.issues.push({
                      code: "invalid_key",
                      origin: "record",
                      issues: n.issues.map((e) => en(e, i, e_())),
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
              i,
            );
            d instanceof Promise
              ? o.push(
                  d.then((e) => {
                    e.issues.length && r.issues.push(...Y(u, e.issues)), (r.value[c] = e.value);
                  }),
                )
              : (d.issues.length && r.issues.push(...Y(u, d.issues)), (r.value[c] = d.value));
          }
          s &&
            s.length > 0 &&
            r.issues.push({
              code: "unrecognized_keys",
              input: a,
              inst: e,
              keys: s,
              continue: !0,
            });
        }
        return o.length ? Promise.all(o).then(() => r) : r;
      });
  }),
  ng = em("$ZodEnum", (e, t) => {
    tS.init(e, t);
    let n = $(t.entries),
      r = new Set(n);
    (e._zod.values = r),
      ep(e, "pattern", (e) => {
        let t = $(e.def.entries).filter((e) => U.has(typeof e));
        return new RegExp(t.length ? `^(${t.map((e) => J(e.toString())).join("|")})$` : "^[^\\s\\S]$");
      }),
      (e._zod.parse = (t, i) => {
        let a = t.value;
        return (
          r.has(a) ||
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
    tS.init(e, t),
      (e._zod.optin = "optional"),
      eg.memoizer?.guard(e),
      (e._zod.parse = (n, r) => {
        if ("backward" === r.direction) throw new ey(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => ((n.value = e), n));
        if (i instanceof Promise) throw new ev();
        return ((n.value = i), n);
      });
  });
function nb(e, t) {
  return ((e.value = t.issues.length ? void 0 : t.value), e);
}
let nk = em("$ZodOptional", (e, t) => {
    tS.init(e, t),
      ep(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
      (e._zod.optout = "optional"),
      ep(e, "values", (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t, void 0]) : void 0;
      }),
      ep(e, "pattern", (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${x(t.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (void 0 === e.value) {
          if ("defaulted" !== t.innerType._zod.optin) return e;
          let r = t.innerType._zod.run(
            {
              value: e.value,
              issues: [],
            },
            n,
          );
          return r instanceof Promise ? r.then((t) => nb(e, t)) : nb(e, r);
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
    tS.init(e, t),
      ep(e, "optin", (e) => e.def.innerType._zod.optin),
      ep(e, "optout", (e) => e.def.innerType._zod.optout),
      ep(e, "pattern", (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${x(t.source)}|null)$`) : void 0;
      }),
      ep(e, "values", (e) => (e.def.innerType._zod.values ? new Set([...e.def.innerType._zod.values, null]) : void 0)),
      (e._zod.parse = (e, n) => (null === e.value ? e : t.innerType._zod.run(e, n)));
  }),
  n$ = em("$ZodDefault", (e, t) => {
    tS.init(e, t),
      (e._zod.optin = "defaulted"),
      ep(e, "values", (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if ("backward" === n.direction) return t.innerType._zod.run(e, n);
        if (void 0 === e.value) return ((e.value = t.defaultValue), e);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => nz(e, t)) : nz(r, t);
      });
  });
function nz(e, t) {
  return (void 0 === e.value && (e.value = t.defaultValue), e);
}
let nP = em("$ZodPrefault", (e, t) => {
    tS.init(e, t),
      (e._zod.optin = "defaulted"),
      ep(e, "values", (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        "backward" === n.direction || (void 0 === e.value && (e.value = t.defaultValue)), t.innerType._zod.run(e, n)
      ));
  }),
  nS = em("$ZodNonOptional", (e, t) => {
    tS.init(e, t),
      ep(e, "values", (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t].filter((e) => void 0 !== e)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t) => nx(t, e)) : nx(i, e);
      });
  });
function nx(e, t) {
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
function nj(e, t, n, r) {
  return (
    t.issues.length
      ? (e.value = n.catchValue({
          ...t,
          value: e.value,
          error: {
            issues: t.issues.map((e) => en(e, r, e_())),
          },
          input: e.value,
        }))
      : ((e.value = t.value), t.memo && (e.memo = !0)),
    e
  );
}
let nT = em("$ZodCatch", (e, t) => {
    tS.init(e, t),
      ep(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
      ep(e, "optout", (e) => e.def.innerType._zod.optout),
      ep(e, "values", (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if ("backward" === n.direction) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run(
          {
            value: e.value,
            issues: [],
          },
          n,
        );
        return r instanceof Promise ? r.then((r) => nj(e, r, t, n)) : nj(e, r, t, n);
      });
  }),
  nI = em("$ZodPipe", (e, t) => {
    tS.init(e, t),
      ep(e, "values", (e) => e.def.in._zod.values),
      ep(e, "optin", (e) => e.def.in._zod.optin),
      ep(e, "optout", (e) => e.def.out._zod.optout),
      ep(e, "propValues", (e) => e.def.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if ("backward" === n.direction) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise ? r.then((e) => nA(e, t.in, n)) : nA(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => nA(e, t.out, n)) : nA(r, t.out, n);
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
  tS.init(e, t),
    ep(e, "propValues", (e) => e.def.innerType._zod.propValues),
    ep(e, "values", (e) => e.def.innerType._zod.values),
    ep(e, "optin", (e) => e.def.innerType?._zod?.optin),
    ep(e, "optout", (e) => e.def.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if ("backward" === n.direction) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(nE) : nE(r);
    });
});
function nE(e) {
  return (e.memo || (e.value = Object.freeze(e.value)), e);
}
let nC = em("$ZodCustom", (e, t) => {
  tl.init(e, t),
    tS.init(e, t),
    (e._zod.parse = (e, t) => e),
    (e._zod.check = (n) => {
      let r = n.value,
        i = t.fn(r);
      if (i instanceof Promise) return i.then((t) => nD(t, n, r, e));
      nD(i, n, r, e);
    });
});
function nD(e, t, n, r) {
  if (!e) {
    let e = {
      code: "custom",
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(el(e));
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
        let r = {
          ...n,
          ...this._map.get(e),
        };
        return Object.keys(r).length ? r : void 0;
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
function nB(e, t) {
  return new tm({
    check: "min_length",
    ...K(t),
    minimum: e,
  });
}
function nq(e, t) {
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
function nV(e, ...t) {
  for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && j(e, t, n[t]);
  return e;
}
function nH(e) {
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
function nG(e, t, n, r, i) {
  let a =
    "function" == typeof t.unrepresentable
      ? t.unrepresentable({
          zodSchema: e,
          path: r.path,
          message: i,
        })
      : t.unrepresentable;
  if ("any" === a) return !1;
  if (void 0 === a || "throw" === a) throw Error(i);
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
  var r;
  let i = e._zod.def,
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
    let r = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path,
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
    else {
      let n = o.schema,
        a = t.processors[i.type];
      if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      a(e, t, n, r);
    }
    let a = e._zod.parent;
    a && (o.ref || (o.ref = a), nX(a, t, r), (t.seen.get(a).isParent = !0));
  }
  let s = t.metadataRegistry.get(e);
  return (
    s && nV(o.schema, s),
    "input" === t.io &&
      (function e(t, n) {
        let r = n ?? {
          seen: new Set(),
        };
        if (r.seen.has(t)) return !1;
        r.seen.add(t);
        let i = t._zod.def;
        if ("transform" === i.type) return !0;
        if ("array" === i.type) return e(i.element, r);
        if ("set" === i.type) return e(i.valueType, r);
        if ("lazy" === i.type) return e(i.getter(), r);
        if (
          "promise" === i.type ||
          "optional" === i.type ||
          "nonoptional" === i.type ||
          "nullable" === i.type ||
          "readonly" === i.type ||
          "default" === i.type ||
          "prefault" === i.type ||
          "catch" === i.type
        )
          return e(i.innerType, r);
        if ("intersection" === i.type) return e(i.left, r) || e(i.right, r);
        if ("record" === i.type || "map" === i.type) return e(i.keyType, r) || e(i.valueType, r);
        if ("pipe" === i.type) return !!t._zod.traits.has("$ZodCodec") || e(i.in, r) || e(i.out, r);
        if ("object" === i.type) {
          for (let t in i.shape) if (e(i.shape[t], r)) return !0;
          return !1;
        }
        if ("union" === i.type) {
          for (let t of i.options) if (e(t, r)) return !0;
          return !1;
        }
        if ("tuple" === i.type) {
          for (let t of i.items) if (e(t, r)) return !0;
          if (i.rest && e(i.rest, r)) return !0;
        }
        return !1;
      })(e) &&
      (delete o.schema.examples, delete o.schema.default),
    "input" === t.io && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)),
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
  let r = new Map();
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = r.get(n);
      if (e && e !== t[0])
        throw Error(
          `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
        );
      r.set(n, t[0]);
    }
  }
  let i = (t) => {
    if (t[1].schema.$ref) return;
    let r = t[1],
      { ref: i, defId: a } = ((t) => {
        let r = "draft-2020-12" === e.target ? "$defs" : "definitions";
        if (e.external) {
          let n = e.external.registry.get(t[0])?.id,
            i = e.external.uri ?? ((e) => e);
          if (n)
            return {
              ref: i(n),
            };
          let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
          return (
            (t[1].defId = a),
            {
              defId: a,
              ref: `${i("__shared")}#/${r}/${nY(a)}`,
            }
          );
        }
        let i = `#/${r}/`;
        if (t[1] === n && !t[1].schema.id)
          return {
            ref: "#",
          };
        let a = t[1].schema.id ?? `__schema${e.counter++}`;
        return {
          defId: a,
          ref: i + nY(a),
        };
      })(t);
    (r.def = {
      ...r.schema,
    }),
      a && (r.defId = a);
    let o = r.schema;
    for (let e in o) delete o[e];
    o.$ref = i;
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
    let r = n[1];
    if (t === n[0]) {
      i(n);
      continue;
    }
    if (e.external) {
      let r = e.external.registry.get(n[0])?.id;
      if (t !== n[0] && r) {
        i(n);
        continue;
      }
    }
    if (e.metadataRegistry.get(n[0])?.id || r.cycle) {
      i(n);
      continue;
    }
    r.count > 1 && "ref" === e.reused && i(n);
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
    r = new Set();
  for (let e of t) {
    for (let r in e.properties) {
      if (Object.prototype.hasOwnProperty.call(n, r)) continue;
      let e = [];
      for (let n of t) {
        let t = n.properties?.[r] ?? n2(n);
        null != t && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
      }
      j(
        n,
        r,
        1 === e.length
          ? e[0]
          : (n3(e) ?? {
              allOf: e,
            }),
      );
    }
    for (let t of e.required ?? []) r.add(t);
  }
  let i = {
    type: "object",
    properties: n,
  };
  if ((r.size && (i.required = [...r]), t.every((e) => !1 === e.additionalProperties))) i.additionalProperties = !1;
  else {
    let e = [];
    for (let n of t) {
      let t = n2(n);
      t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
    }
    1 === e.length
      ? (i.additionalProperties = e[0])
      : e.length > 1 &&
        (i.additionalProperties = {
          allOf: e,
        });
  }
  return i;
}
function n4(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
  let r = (t) => {
    let n = e.seen.get(t);
    if (null === n.ref) return;
    let i = n.def ?? n.schema,
      a = {
        ...i,
      },
      o = n.ref;
    if (((n.ref = null), o)) {
      r(o);
      let n = e.seen.get(o),
        l = n.schema;
      if (
        (l.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target)
          ? ((i.allOf = i.allOf ?? []), i.allOf.push(l))
          : nV(i, l),
        nV(i, a),
        t._zod.parent === o)
      )
        for (let e in i) "$ref" !== e && "allOf" !== e && (e in a || delete i[e]);
      if (l.$ref && n.def)
        for (let e in i)
          "$ref" !== e &&
            "allOf" !== e &&
            e in n.def &&
            JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
            delete i[e];
    }
    let l = t._zod.parent;
    if (l && l !== o) {
      r(l);
      let t = e.seen.get(l);
      if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
        for (let e in i)
          "$ref" !== e &&
            "allOf" !== e &&
            e in t.def &&
            JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
            delete i[e];
    }
    e.override({
      zodSchema: t,
      jsonSchema: i,
      path: n.path ?? [],
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    if ("openapi-3.0" !== e.target)
      for (let t of e.seen.entries())
        !(function e(t) {
          let n = t.anyOf;
          if (!Array.isArray(n) || 0 === n.length || void 0 !== t.type) return;
          let r = [];
          for (let t of n) {
            if (!t || "object" != typeof t) return;
            e(t);
            let n = Object.keys(t);
            if (1 !== n.length || "type" !== n[0]) return;
            let i = t.type;
            for (let e of Array.isArray(i) ? i : [i]) {
              if ("string" != typeof e) return;
              r.includes(e) || r.push(e);
            }
          }
          delete t.anyOf, (t.type = 1 === r.length ? r[0] : r);
        })(t[1].def ?? t[1].schema);
    for (let t of e.deferred) t();
    if (e.intersections.length) {
      let t = new Map();
      for (let n of e.seen.values())
        for (let e of [n.schema, n.def]) {
          let n = e?.allOf;
          if (!Array.isArray(n)) continue;
          let r = t.get(n);
          r ? r.push(e) : t.set(n, [e]);
        }
      for (let n of e.intersections)
        for (let e of t.get(n) ?? [])
          !(function (e) {
            let t = e.allOf;
            if (!Array.isArray(t) || t.length < 2) return;
            for (let t of n0) if (t in e) return;
            let n = t.filter((e) => n1.some((t) => Array.isArray(e[t]))),
              r = null;
            if (n.length) {
              let e = n[0],
                i = n1.find((t) => Array.isArray(e[t]));
              if (1 !== Object.keys(e).length) return;
              let a = t.filter((t) => t !== e),
                o = e[i].map((e) => n3([...a, e]));
              if (o.some((e) => !e)) return;
              r = {
                [i]: o,
              };
            } else r = n3(t);
            r && (delete e.allOf, nV(e, r));
          })(e);
    }
  }
  let i = {};
  if (
    ("draft-2020-12" === e.target
      ? (i.$schema = "https://json-schema.org/draft/2020-12/schema")
      : "draft-07" === e.target
        ? (i.$schema = "http://json-schema.org/draft-07/schema#")
        : "draft-04" === e.target
          ? (i.$schema = "http://json-schema.org/draft-04/schema#")
          : e.target,
    e.external?.uri)
  ) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error("Schema is missing an `id` property");
    i.$id = e.external.uri(n);
  }
  nV(i, n.defId ? n.schema : (n.def ?? n.schema));
  let a = e.metadataRegistry.get(t)?.id;
  void 0 !== a && i.id === a && delete i.id;
  let o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def && e.defId && (e.def.id === e.defId && delete e.def.id, j(o, e.defId, e.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external),
    e.external || (Object.keys(o).length > 0 && ("draft-2020-12" === e.target ? (i.$defs = o) : (i.definitions = o)));
  try {
    let n = JSON.parse(JSON.stringify(i));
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
    (r) => {
      let { libraryOptions: i, target: a } = r ?? {},
        o = nH({
          ...(i ?? {}),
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
  n8 = (e, t) => {
    n9(e, "minimum", t), n6(e, "maximum", t);
  },
  n7 = (e, t) => {
    e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
  },
  re = (e, t) => {
    e.patterns ?? (e.patterns = new Set()), e.patterns.add(t);
  },
  rt = (e, t) => {
    e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
  },
  rn = (e, t) => {
    (e.format = t), t.includes("int") && (e.isInt = !0);
  },
  rr = (e, t) => n9(e, "minimum", t.minimum),
  ri = (e, t) => n6(e, "maximum", t.maximum),
  ra = (e) => (t, n) => {
    rn(t, n.format);
    let [r, i] = e[n.format];
    n9(t, "minimum", r), n6(t, "maximum", i);
  },
  ro = {
    greater_than: (e, t) => n9(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
    less_than: (e, t) => n6(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
    multiple_of: (e, t) => n7(e, t.value),
    number_format: ra(q),
    bigint_format: ra(W),
    min_length: rr,
    max_length: ri,
    length_equals: (e, t) => n8(e, t.length),
    min_size: rr,
    max_size: ri,
    size_equals: (e, t) => n8(e, t.size),
    string_format: (e, t) => {
      rn(e, t.format),
        t.pattern && re(e, t.pattern),
        ("base64" === t.format || "base64url" === t.format) && (e.contentEncoding = t.format),
        (t.local || -1 === t.precision) && (e.laxFormat = !0);
    },
    mime_type: (e, t) => rt(e, t.mime),
  };
function rl(e) {
  let t = {},
    n = e._zod.def;
  for (let r of e._zod.traits.has("$ZodCheck") ? [e, ...(n.checks ?? [])] : (n.checks ?? []))
    ro[r._zod.def.check]?.(t, r._zod.def);
  let r = e._zod.bag;
  for (let e of (void 0 !== r.minimum && n9(t, "minimum", r.minimum),
  void 0 !== r.exclusiveMinimum && n9(t, "exclusiveMinimum", r.exclusiveMinimum),
  void 0 !== r.maximum && n6(t, "maximum", r.maximum),
  void 0 !== r.exclusiveMaximum && n6(t, "exclusiveMaximum", r.exclusiveMaximum),
  void 0 !== r.multipleOf && n7(t, r.multipleOf),
  void 0 !== r.format && (t.format ?? (t.format = r.format), r.format.includes("int") && (t.isInt = !0)),
  r.mime && rt(t, r.mime),
  r.patterns ?? []))
    re(t, e);
  return t;
}
let rs = {
    guid: "uuid",
    url: "uri",
    datetime: "date-time",
    json_string: "json-string",
    regex: "",
  },
  ru = new Map([
    [t3, /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/],
    [t5, /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/],
  ]),
  rc = (e) => ru.get(e) ?? e;
function rd(e) {
  let t = e._zod.def;
  return "pipe" === t.type && t.in._zod.traits.has("$ZodTransform")
    ? rd(t.out)
    : "catch" === t.type
      ? rd(t.innerType)
      : e._zod.optin;
}
let rp = new WeakMap(),
  rf = Symbol();
function rh(e, t, n, r, i) {
  let a = !1,
    o = JSON.stringify(e, (e, t) => ("bigint" != typeof t ? t : ((a = !0), null)));
  return a ? (nG(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), rf) : JSON.parse(o);
}
let rm = (e, t, n, r) => {
  let i = e._zod.def;
  nX(i.innerType, t, r), (t.seen.get(e).ref = i.innerType);
};
function rv(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err,
  };
}
let ry = (e) => {
    let t = (n, r, i, a) => {
      let o = i
          ? {
              ...i,
              async: !1,
            }
          : {
              async: !1,
            },
        l = n._zod.run(
          {
            value: r,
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
  rg = (e) => {
    let t = async (n, r, i, a) => {
      let o = i
          ? {
              ...i,
              async: !0,
            }
          : {
              async: !0,
            },
        l = n._zod.run(
          {
            value: r,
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
  r_ = (e) => (t, n, r) => {
    let i = r
        ? {
            ...r,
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
        i,
      );
    if (a instanceof Promise) throw new ev();
    return a.issues.length
      ? rb(e, a.issues, i)
      : {
          success: !0,
          data: a.value,
        };
  };
function rb(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return (r || ((r = new e(t.map((e) => en(e, n, e_())))), (t = void 0), (n = void 0)), r);
    },
    set error(e) {
      (r = e), (t = void 0), (n = void 0);
    },
  };
}
let rk = (e) => async (t, n, r) => {
    let i = r
        ? {
            ...r,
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
        i,
      );
    return (
      a instanceof Promise && (a = await a),
      a.issues.length
        ? rb(e, a.issues, i)
        : {
            success: !0,
            data: a.value,
          }
    );
  },
  rw = Symbol.for("zod.compile.invalid"),
  rO = Symbol.for("zod.compile.fallback"),
  r$ = new WeakSet([Object.prototype, Error.prototype]);
function rz(e, t, n) {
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
let rP = em(
    "ZodError",
    (e, t) => {
      e$.init(e, t), (e.name = "ZodError");
      let n = Object.getPrototypeOf(e);
      r$.has(n) ||
        (r$.add(n),
        rz(
          n,
          "format",
          (e) => (t) =>
            (function (e, t = (e) => e.message) {
              let n = {
                  _errors: [],
                },
                r = (e, i = []) => {
                  for (let a of e.issues)
                    if ("invalid_union" === a.code && a.errors.length)
                      a.errors.map((e) =>
                        r(
                          {
                            issues: e,
                          },
                          [...i, ...a.path],
                        ),
                      );
                    else if ("invalid_key" === a.code)
                      r(
                        {
                          issues: a.issues,
                        },
                        [...i, ...a.path],
                      );
                    else if ("invalid_element" === a.code)
                      r(
                        {
                          issues: a.issues,
                        },
                        [...i, ...a.path],
                      );
                    else {
                      let e = [...i, ...a.path];
                      if (0 === e.length) n._errors.push(t(a));
                      else {
                        let r = n,
                          i = 0;
                        for (; i < e.length; ) {
                          let n = e[i],
                            o = i === e.length - 1;
                          if ("_errors" === n) {
                            o && r._errors.push(t(a)), i++;
                            continue;
                          }
                          Object.prototype.hasOwnProperty.call(r, n) ||
                            Object.defineProperty(r, n, {
                              value: {
                                _errors: [],
                              },
                              enumerable: !0,
                              writable: !0,
                              configurable: !0,
                            });
                          let l = r[n];
                          o && l._errors.push(t(a)), (r = l), i++;
                        }
                      }
                    }
                };
              return (r(e), n);
            })(e, t),
        ),
        rz(
          n,
          "flatten",
          (e) => (t) =>
            (function (e, t = (e) => e.message) {
              let n = {},
                r = [];
              for (let o of e.issues)
                if (o.path.length > 0) {
                  var i, a;
                  ((i = o.path[0]),
                  (a = () => []),
                  !Object.prototype.hasOwnProperty.call(n, i) &&
                    ("__proto__" === i
                      ? Object.defineProperty(n, i, {
                          value: a(),
                          writable: !0,
                          enumerable: !0,
                          configurable: !0,
                        })
                      : (n[i] = a())),
                  n[i]).push(t(o));
                } else r.push(t(o));
              return {
                formErrors: r,
                fieldErrors: n,
              };
            })(e, t),
        ),
        rz(n, "addIssue", (e) => (t) => {
          e.issues.push(t), (e.message = JSON.stringify(e.issues, P, 2));
        }),
        rz(n, "addIssues", (e) => (t) => {
          e.issues.push(...t), (e.message = JSON.stringify(e.issues, P, 2));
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
  rS = ry(rP),
  rx = rg(rP),
  rj = r_(rP),
  rT = rk(rP),
  rI =
    ((n = ry(rP)),
    (r = (e, t, i, a) =>
      n(
        e,
        t,
        i
          ? {
              ...i,
              direction: "backward",
            }
          : {
              direction: "backward",
            },
        rv(r, a),
      ))),
  rA = ((i = ry(rP)), (a = (e, t, n, r) => i(e, t, n, rv(a, r)))),
  rN =
    ((o = rg(rP)),
    (l = async (e, t, n, r) => {
      let i = n
        ? {
            ...n,
            direction: "backward",
          }
        : {
            direction: "backward",
          };
      return await o(e, t, i, rv(l, r));
    })),
  rE = ((s = rg(rP)), (u = async (e, t, n, r) => await s(e, t, n, rv(u, r)))),
  rC = (e, t, n) => {
    let r = n
      ? {
          ...n,
          direction: "backward",
        }
      : {
          direction: "backward",
        };
    return r_(rP)(e, t, r);
  },
  rD = (e, t, n) => r_(rP)(e, t, n),
  rZ = async (e, t, n) => {
    let r = n
      ? {
          ...n,
          direction: "backward",
        }
      : {
          direction: "backward",
        };
    return rk(rP)(e, t, r);
  },
  rM = async (e, t, n) => rk(rP)(e, t, n);
function rF() {
  eg.memoizer ||
    e_({
      memoizer: eB,
    });
}
let rR = em(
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
            function r(e, t) {
              return "number" !== e || "number" != typeof t || Number.isFinite(t) ? (n[e] ?? e) : String(t);
            }
            return (n) => {
              switch (n.code) {
                case "invalid_type": {
                  let e = r(n.expected),
                    t = r(eo(n.input), n.input);
                  return `Invalid input: expected ${e}, received ${t}`;
                }
                case "invalid_value":
                  if (1 === n.values.length) return `Invalid input: expected ${B(n.values[0])}`;
                  return `Invalid option: expected one of ${z(n.values, "|")}`;
                case "too_big": {
                  let t = n.exact ? "exactly " : n.inclusive ? "<=" : "<",
                    r = e[n.origin] ?? null;
                  if (r)
                    return `Too big: expected ${n.origin ?? "value"} to have ${t}${n.maximum.toString()} ${r.unit ?? "elements"}`;
                  return `Too big: expected ${n.origin ?? "value"} to be ${t}${n.maximum.toString()}`;
                }
                case "too_small": {
                  let t = n.exact ? "exactly " : n.inclusive ? ">=" : ">",
                    r = e[n.origin] ?? null;
                  if (r) return `Too small: expected ${n.origin} to have ${t}${n.minimum.toString()} ${r.unit}`;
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
      tS.init(e, t),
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
            return new iR({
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
            let r, i;
            return (
              (n = (t) => (
                (t.addIssue = (e) => {
                  "string" == typeof e
                    ? t.issues.push(el(e, t.value, r._zod.def))
                    : (e.fatal && (e.continue = !1),
                      e.code ?? (e.code = "custom"),
                      "input" in e || (e.input = t.value),
                      e.inst ?? (e.inst = r),
                      e.continue ?? (e.continue = !r._zod.def.abort),
                      t.issues.push(el(e)));
                }),
                e(t.value, t)
              )),
              ((i = new tl({
                check: "custom",
                ...K(t),
              }))._zod.check = n),
              (r = i)
            );
          })(e, t),
        );
      },
      overwrite(e) {
        return this.check(nW(e));
      },
      optional() {
        return ij(this);
      },
      exactOptional() {
        var e;
        return (
          (e = this),
          new iT({
            type: "optional",
            innerType: e,
          })
        );
      },
      nullable() {
        return iA(this);
      },
      nullish() {
        return ij(iA(this));
      },
      nonoptional(e) {
        var t;
        return (
          (t = this),
          new iC({
            type: "nonoptional",
            innerType: t,
            ...K(e),
          })
        );
      },
      array() {
        return iv(this);
      },
      or(e) {
        return ik([this, e]);
      },
      and(e) {
        var t;
        return (
          (t = this),
          new iw({
            type: "intersection",
            left: t,
            right: e,
          })
        );
      },
      transform(e) {
        return iM(
          this,
          new iS({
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
          new iN({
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
          new iE({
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
          return new iD({
            type: "catch",
            innerType: e,
            catchValue: "function" == typeof t ? t : (((n = () => t)["~constantCatch"] = !0), n),
          });
        })(this, e);
      },
      pipe(e) {
        return iM(this, e);
      },
      readonly() {
        var e;
        return (
          (e = this),
          new iF({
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
        return rS(this, t, n, {
          callee: e,
        });
      },
      parseAsync: async function e(t, n) {
        return await rx(this, t, n, {
          callee: e,
        });
      },
      safeParse(e, t) {
        return rj(this, e, t);
      },
      async safeParseAsync(e, t) {
        return rT(this, e, t);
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
          if (n(e) !== rw) return !0;
          if (!0 === n.definite && void 0 === t) return !1;
        }
        return (function (e, t, n) {
          let r,
            i = n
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
              ? ((i[rO] = !0),
                (r = a(
                  {
                    value: t,
                    issues: [],
                  },
                  i,
                )))
              : (r = e._zod.run(
                  {
                    value: t,
                    issues: [],
                  },
                  i,
                )),
            r instanceof Promise)
          )
            throw new ev();
          return 0 === r.issues.length;
        })(this, e, t);
      },
      validateAsync(e, t) {
        return (async (e, t, n) => {
          let r = n
              ? {
                  ...n,
                  async: !0,
                  abortEarly: !0,
                }
              : {
                  async: !0,
                  abortEarly: !0,
                },
            i = e._zod.run(
              {
                value: t,
                issues: [],
              },
              r,
            );
          return (i instanceof Promise && (i = await i), 0 === i.issues.length);
        })(this, e, t);
      },
      encode: function e(t, n) {
        return rI(this, t, n, {
          callee: e,
        });
      },
      decode: function e(t, n) {
        return rA(this, t, n, {
          callee: e,
        });
      },
      encodeAsync: async function e(t, n) {
        return await rN(this, t, n, {
          callee: e,
        });
      },
      decodeAsync: async function e(t, n) {
        return await rE(this, t, n, {
          callee: e,
        });
      },
      safeEncode(e, t) {
        return rC(this, e, t);
      },
      safeDecode(e, t) {
        return rD(this, e, t);
      },
      async safeEncodeAsync(e, t) {
        return rZ(this, e, t);
      },
      async safeDecodeAsync(e, t) {
        return rM(this, e, t);
      },
      toJSONSchema(e) {
        return (
          (e, t = {}) =>
          (n) => {
            let r = nH({
              ...n,
              processors: t,
            });
            return (nX(e, r), nQ(r, e), n4(r, e));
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
  rU = em(
    "_ZodString",
    (e, t) => {
      tT.init(e, t),
        rR.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
          ((e, t, n) => {
            n.type = "string";
            let { minimum: r, maximum: i, format: a, patterns: o, contentEncoding: l, laxFormat: s } = rl(e);
            if (
              ("number" == typeof r && (n.minLength = r),
              "number" == typeof i && (n.maxLength = i),
              a &&
                ((n.format = rs[a] ?? a), "" === n.format && delete n.format, ("time" === a || s) && delete n.format),
              l && (n.contentEncoding = l),
              o && o.size > 0)
            ) {
              let e = [...o].map(rc);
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
        format: (e) => rl(e).format ?? null,
        minLength: (e) => rl(e).minimum ?? null,
        maxLength: (e) => rl(e).maximum ?? null,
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
          return this.check(nB(...e));
        },
        max(...e) {
          return this.check(nK(...e));
        },
        length(...e) {
          return this.check(nq(...e));
        },
        nonempty(...e) {
          return this.check(nB(1, ...e));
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
  rJ = em(
    "ZodString",
    (e, t) => {
      tT.init(e, t), rU.init(e, t);
    },
    {
      email(e) {
        return this.check(
          new rH({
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
          new rY({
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
          new ii({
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
          new rQ({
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
          new rG({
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
          new rX({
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
          new rX({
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
          new rX({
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
          new rX({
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
          new r0({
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
          new r1({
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
          new r2({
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
          new r3({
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
          new ie({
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
          new it({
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
          new r4({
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
          new r5({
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
          new r9({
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
          new r6({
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
          new r8({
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
          new r7({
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
          new ir({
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
          new rB({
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
          new rq({
            type: "string",
            format: "date",
            check: "string_format",
            ...K(e),
          }),
        );
      },
      time(e) {
        return this.check(
          new rW({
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
          new rV({
            type: "string",
            format: "duration",
            check: "string_format",
            ...K(e),
          }),
        );
      },
    },
  );
function rL(e) {
  return new rJ(
    nM({
      type: "string",
      ...K(e),
    }),
  );
}
let rK = em("ZodStringFormat", (e, t) => {
    tI.init(e, t), rU.init(e, t);
  }),
  rB = em("ZodISODateTime", (e, t) => {
    tq.init(e, t), rK.init(e, t);
  }),
  rq = em("ZodISODate", (e, t) => {
    tW.init(e, t), rK.init(e, t);
  }),
  rW = em("ZodISOTime", (e, t) => {
    tV.init(e, t), rK.init(e, t);
  }),
  rV = em("ZodISODuration", (e, t) => {
    tH.init(e, t), rK.init(e, t);
  }),
  rH = em("ZodEmail", (e, t) => {
    tE.init(e, t), rK.init(e, t);
  }),
  rG = em("ZodGUID", (e, t) => {
    tA.init(e, t), rK.init(e, t);
  }),
  rX = em("ZodUUID", (e, t) => {
    tN.init(e, t), rK.init(e, t);
  }),
  rY = em("ZodURL", (e, t) => {
    tM.init(e, t), rK.init(e, t);
  }),
  rQ = em("ZodEmoji", (e, t) => {
    tF.init(e, t), rK.init(e, t);
  }),
  r0 = em("ZodNanoID", (e, t) => {
    tR.init(e, t), rK.init(e, t);
  }),
  r1 = em("ZodCUID", (e, t) => {
    tU.init(e, t), rK.init(e, t);
  }),
  r2 = em("ZodCUID2", (e, t) => {
    tJ.init(e, t), rK.init(e, t);
  }),
  r3 = em("ZodULID", (e, t) => {
    tL.init(e, t), rK.init(e, t);
  }),
  r4 = em("ZodXID", (e, t) => {
    tK.init(e, t), rK.init(e, t);
  }),
  r5 = em("ZodKSUID", (e, t) => {
    tB.init(e, t), rK.init(e, t);
  }),
  r9 = em("ZodIPv4", (e, t) => {
    tG.init(e, t), rK.init(e, t);
  }),
  r6 = em("ZodIPv6", (e, t) => {
    tQ.init(e, t), rK.init(e, t);
  }),
  r8 = em("ZodCIDRv4", (e, t) => {
    t0.init(e, t), rK.init(e, t);
  }),
  r7 = em("ZodCIDRv6", (e, t) => {
    t1.init(e, t), rK.init(e, t);
  }),
  ie = em("ZodBase64", (e, t) => {
    t4.init(e, t), rK.init(e, t);
  }),
  it = em("ZodBase64URL", (e, t) => {
    t9.init(e, t), rK.init(e, t);
  }),
  ir = em("ZodE164", (e, t) => {
    t6.init(e, t), rK.init(e, t);
  }),
  ii = em("ZodJWT", (e, t) => {
    t8.init(e, t), rK.init(e, t);
  }),
  ia = em(
    "ZodNumber",
    (e, t) => {
      t7.init(e, t),
        rR.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
          ((e, t, n, r) => {
            let { minimum: i, maximum: a, multipleOf: o, exclusiveMaximum: l, exclusiveMinimum: s, isInt: u } = rl(e);
            n.type = u ? "integer" : "number";
            let c = "number" == typeof s && s >= (i ?? -1 / 0),
              d = "number" == typeof l && l <= (a ?? 1 / 0),
              p = "draft-04" === t.target || "openapi-3.0" === t.target;
            if (
              (c
                ? p
                  ? ((n.minimum = s), (n.exclusiveMinimum = !0))
                  : (n.exclusiveMinimum = s)
                : "number" == typeof i && (n.minimum = i),
              d
                ? p
                  ? ((n.maximum = l), (n.exclusiveMaximum = !0))
                  : (n.exclusiveMaximum = l)
                : "number" == typeof a && (n.maximum = a),
              o)
            ) {
              let i = new Set();
              for (let a of o)
                Number.isFinite(a) && 0 !== a
                  ? i.add(Math.abs(a))
                  : nG(e, t, n, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
              let [a, ...l] = i;
              void 0 !== a && (n.multipleOf = a),
                l.length &&
                  (n.allOf = [
                    ...(n.allOf ?? []),
                    ...l.map((e) => ({
                      multipleOf: e,
                    })),
                  ]);
            }
          })(e, t, n, r)),
        (e.isFinite = !0);
    },
    eu(
      {
        minValue: (e) => {
          let { minimum: t, exclusiveMinimum: n } = rl(e);
          return Math.max(t ?? -1 / 0, n ?? -1 / 0);
        },
        maxValue: (e) => {
          let { maximum: t, exclusiveMaximum: n } = rl(e);
          return Math.min(t ?? 1 / 0, n ?? 1 / 0);
        },
        isInt: (e) => {
          let { isInt: t, multipleOf: n } = rl(e);
          return !!t || !!n?.some(Number.isSafeInteger);
        },
        format: (e) => rl(e).format ?? null,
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
          return this.check(is(e));
        },
        safe(e) {
          return this.check(is(e));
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
function io(e) {
  return new ia(
    nM({
      type: "number",
      checks: [],
      ...K(e),
    }),
  );
}
let il = em("ZodNumberFormat", (e, t) => {
  ne.init(e, t), ia.init(e, t);
});
function is(e) {
  return new il({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...K(e),
  });
}
let iu = em("ZodBoolean", (e, t) => {
  nt.init(e, t),
    rR.init(e, t),
    (e._zod.processJSONSchema = (e, t, n) => {
      t.type = "boolean";
    });
});
function ic(e) {
  return new iu({
    type: "boolean",
    ...K(e),
  });
}
let id = em("ZodUnknown", (e, t) => {
  nn.init(e, t), rR.init(e, t), (e._zod.processJSONSchema = (e, t, n) => void 0);
});
function ip() {
  return new id({
    type: "unknown",
  });
}
let ih = em("ZodNever", (e, t) => {
    nr.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (e, t, n) => {
        t.not = {};
      });
  }),
  im = em(
    "ZodArray",
    (e, t) => {
      rF(),
        no.init(e, t),
        rR.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
          ((e, t, n, r) => {
            let i = e._zod.def,
              { minimum: a, maximum: o } = rl(e);
            "number" == typeof a && (n.minItems = a),
              "number" == typeof o && (n.maxItems = o),
              (n.type = "array"),
              (n.items = nX(i.element, t, {
                ...r,
                path: [...r.path, "items"],
              }));
          })(e, t, n, r)),
        (e.element = t.element);
    },
    {
      min(e, t) {
        return this.check(nB(e, t));
      },
      nonempty(e) {
        return this.check(nB(1, e));
      },
      max(e, t) {
        return this.check(nK(e, t));
      },
      length(e, t) {
        return this.check(nq(e, t));
      },
      unwrap() {
        return this.element;
      },
    },
  );
function iv(e, t) {
  return new im({
    type: "array",
    element: e,
    ...K(t),
  });
}
let iy = em(
  "ZodObject",
  (e, t) => {
    var n;
    let r, i;
    rF(),
      np.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n, r) => {
          let i = e._zod.def,
            a = i.shape;
          if (
            Object.getOwnPropertySymbols(a).length &&
            nG(e, t, n, r, "Symbol keys cannot be represented in JSON Schema")
          )
            return;
          for (let e in ((n.type = "object"), (n.properties = {}), a))
            j(
              n.properties,
              e,
              nX(a[e], t, {
                ...r,
                path: [...r.path, "properties", e],
              }),
            );
          let o = [];
          for (let e of Object.keys(a)) {
            let n = i.shape[e];
            ("input" === t.io ? void 0 === rd(n) : void 0 === n._zod.optout) && o.push(e);
          }
          o.length > 0 && (n.required = o),
            i.catchall?._zod.def.type === "never"
              ? (n.additionalProperties = !1)
              : i.catchall
                ? i.catchall &&
                  (n.additionalProperties = nX(i.catchall, t, {
                    ...r,
                    path: [...r.path, "additionalProperties"],
                  }))
                : "output" === t.io && (n.additionalProperties = !1);
        })(e, t, n, r)),
      (n = "shape"),
      (i = n in (r = Object.getPrototypeOf(e)) ? void 0 : r) &&
        Object.defineProperty(i, n, {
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
      return iP(Object.keys(this._zod.def.shape));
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
          catchall: ip(),
        }),
      );
    },
    loose() {
      return this.clone(
        C(this._zod.def, {
          catchall: ip(),
        }),
      );
    },
    strict() {
      return this.clone(
        C(this._zod.def, {
          catchall: new ih({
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
          shape: H(this, e),
        }),
      );
    },
    safeExtend(e) {
      if (!F(e)) throw Error("Invalid input to safeExtend: expected a plain object");
      return L(
        this,
        C(this._zod.def, {
          shape: H(this, e),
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
          r = n.checks;
        if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
        let i = {};
        return (
          E(i, e, V(e, t)),
          L(
            e,
            C(n, {
              shape: i,
              checks: [],
            }),
          )
        );
      })(this, e);
    },
    omit(e) {
      return (function (e, t) {
        let n = e._zod.def,
          r = n.checks;
        if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
        let i = new Set(V(e, t)),
          a = {};
        return (
          E(
            a,
            e,
            Reflect.ownKeys(I(e)).filter((e) => !i.has(e)),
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
      return G(ix, this, e[0]);
    },
    exactPartial(...e) {
      return G(iT, this, e[0], "exactPartial");
    },
    required(...e) {
      var t;
      let n, r;
      return (
        (n = (t = e[0]) ? new Set(V(this, t)) : void 0),
        E((r = {}), this, Reflect.ownKeys(I(this)), (e, t) =>
          n && !n.has(t)
            ? e
            : new iC({
                type: "nonoptional",
                innerType: e,
              }),
        ),
        L(
          this,
          C(this._zod.def, {
            shape: r,
          }),
        )
      );
    },
  },
);
function ig(e, t) {
  return new iy({
    type: "object",
    shape: e ?? {},
    ...K(t),
  });
}
function i_(e, t) {
  return new iy({
    type: "object",
    shape: e,
    catchall: ip(),
    ...K(t),
  });
}
let ib = em("ZodUnion", (e, t) => {
  nh.init(e, t),
    rR.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => {
      let i, a, o;
      (a = !1 === (i = e._zod.def).inclusive),
        (o = i.options.map((e, n) =>
          nX(e, t, {
            ...r,
            path: [...r.path, a ? "oneOf" : "anyOf", n],
          }),
        )),
        a ? (n.oneOf = o) : (n.anyOf = o);
    }),
    (e.options = t.options);
});
function ik(e, t) {
  return new ib({
    type: "union",
    options: e,
    ...K(t),
  });
}
let iw = em("ZodIntersection", (e, t) => {
    nm.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i, a, o, l, s;
        (a = nX((i = e._zod.def).left, t, {
          ...r,
          path: [...r.path, "allOf", 0],
        })),
          (o = nX(i.right, t, {
            ...r,
            path: [...r.path, "allOf", 1],
          })),
          (n.allOf = s =
            [
              ...((l = (e) => "allOf" in e && 1 === Object.keys(e).length)(a) ? a.allOf : [a]),
              ...(l(o) ? o.allOf : [o]),
            ]),
          t.intersections.push(s);
      });
  }),
  iO = em("ZodRecord", (e, t) => {
    rF(),
      ny.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n, r) => {
          let i = e._zod.def;
          n.type = "object";
          let a = i.keyType,
            o = rl(a).patterns;
          if ("loose" === i.mode && o && o.size > 0) {
            let e = nX(i.valueType, t, {
              ...r,
              path: [...r.path, "patternProperties", "*"],
            });
            for (let t of ((n.patternProperties = {}), o)) j(n.patternProperties, rc(t).source, e);
          } else {
            if ("draft-07" === t.target || "draft-2020-12" === t.target) {
              n.propertyNames = nX(i.keyType, t, {
                ...r,
                path: [...r.path, "propertyNames"],
              });
              let a = rp.get(t);
              a ||
                ((a = []),
                rp.set(t, a),
                t.deferred.push(() =>
                  (function (e) {
                    let t = new Map();
                    for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
                    let n = new Map();
                    for (let r of rp.get(e) ?? []) {
                      let i = e.seen.get(r),
                        a = (i?.def ?? i?.schema)?.propertyNames;
                      if (!a || !0 === a || n.has(a)) continue;
                      let o = (function e(t, n, r) {
                        if (n.$ref) {
                          if (r.has(n)) return n;
                          r.add(n);
                          let i = t.get(n)?.def;
                          if (!i) return n;
                          let a = e(t, i, r);
                          return a === i ? n : a;
                        }
                        for (let i of ["anyOf", "oneOf"]) {
                          let a = n[i];
                          if (!Array.isArray(a)) continue;
                          let o = a.map((n) => e(t, n, r));
                          o.some((e, t) => e !== a[t]) &&
                            (n = {
                              ...n,
                              [i]: o,
                            });
                        }
                        let i = Array.isArray(n.type) ? n.type : [n.type],
                          a = !i.includes("string") && i.some((e) => "number" === e || "integer" === e),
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
                          a && ((h.type = "string"), o || (h.pattern = (i.includes("number") ? tr : tn).source)),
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
            n.additionalProperties = nX(i.valueType, t, {
              ...r,
              path: [...r.path, "additionalProperties"],
            });
          }
          let l = a._zod.values,
            s = "input" === t.io && void 0 !== rd(i.valueType);
          if (l && !i.partial && !s) {
            let e = [...l].filter((e) => "string" == typeof e || "number" == typeof e);
            e.length > 0 && (n.required = e.map(String));
          }
        })(e, t, n, r)),
      (e.keyType = t.keyType),
      (e.valueType = t.valueType);
  });
function i$(e, t, n) {
  return new iO(
    t && t._zod
      ? {
          type: "record",
          keyType: e,
          valueType: t,
          ...K(n),
        }
      : {
          type: "record",
          keyType: rL(),
          valueType: e,
          ...K(t),
        },
  );
}
let iz = em("ZodEnum", (e, t) => {
  ng.init(e, t),
    rR.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) =>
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
  (e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new iz({
      ...t,
      checks: [],
      ...K(r),
      entries: i,
    });
  }),
    (e.exclude = (e, r) => {
      let i = {
        ...t.entries,
      };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new iz({
        ...t,
        checks: [],
        ...K(r),
        entries: i,
      });
    });
});
function iP(e, t) {
  return new iz({
    type: "enum",
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...K(t),
  });
}
let iS = em("ZodTransform", (e, t) => {
    rF(),
      n_.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        nG(e, t, n, r, "Transforms cannot be represented in JSON Schema");
      }),
      (e._zod.parse = (n, r) => {
        if ("backward" === r.direction) throw new ey(e.constructor.name);
        n.addIssue = (r) => {
          "string" == typeof r
            ? n.issues.push(el(r, n.value, t))
            : (r.fatal && (r.continue = !1),
              r.code ?? (r.code = "custom"),
              "input" in r || (r.input = n.value),
              r.inst ?? (r.inst = e),
              n.issues.push(el(r)));
        };
        let i = t.transform(n.value, n);
        return i instanceof Promise ? i.then((e) => ((n.value = e), n)) : ((n.value = i), n);
      });
  }),
  ix = em("ZodOptional", (e, t) => {
    nk.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => rm(e, t, n, r)),
      (e.unwrap = () => e._zod.def.innerType);
  });
function ij(e) {
  return new ix({
    type: "optional",
    innerType: e,
  });
}
let iT = em("ZodExactOptional", (e, t) => {
    nw.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => rm(e, t, n, r)),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  iI = em("ZodNullable", (e, t) => {
    nO.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i, a, o;
        (a = nX((i = e._zod.def).innerType, t, r)),
          (o = t.seen.get(e)),
          "openapi-3.0" === t.target
            ? ((o.ref = i.innerType), (n.nullable = !0))
            : (n.anyOf = [
                a,
                {
                  type: "null",
                },
              ]);
      }),
      (e.unwrap = () => e._zod.def.innerType);
  });
function iA(e) {
  return new iI({
    type: "nullable",
    innerType: e,
  });
}
let iN = em("ZodDefault", (e, t) => {
    n$.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i, a;
        nX((i = e._zod.def).innerType, t, r),
          (t.seen.get(e).ref = i.innerType),
          (a = rh(i.defaultValue, e, t, n, r)) !== rf && (n.default = a);
      }),
      (e.unwrap = () => e._zod.def.innerType),
      (e.removeDefault = e.unwrap);
  }),
  iE = em("ZodPrefault", (e, t) => {
    nP.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n, r) => {
          let i = e._zod.def;
          if ((nX(i.innerType, t, r), (t.seen.get(e).ref = i.innerType), "input" !== t.io)) return;
          let a = rh(i.defaultValue, e, t, n, r);
          a !== rf && (n._prefault = a);
        })(e, t, n, r)),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  iC = em("ZodNonOptional", (e, t) => {
    nS.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i;
        nX((i = e._zod.def).innerType, t, r), (t.seen.get(e).ref = i.innerType);
      }),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  iD = em("ZodCatch", (e, t) => {
    nT.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n, r) => {
          let i,
            a = e._zod.def;
          nX(a.innerType, t, r), (t.seen.get(e).ref = a.innerType);
          try {
            i = a.catchValue(void 0);
          } catch {
            nG(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
            return;
          }
          n.default = i;
        })(e, t, n, r)),
      (e.unwrap = () => e._zod.def.innerType),
      (e.removeCatch = e.unwrap);
  }),
  iZ = em("ZodPipe", (e, t) => {
    nI.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i, a, o;
        (a = (i = e._zod.def).in._zod.traits.has("$ZodTransform")),
          nX((o = "input" === t.io ? (a ? i.out : i.in) : i.out), t, r),
          (t.seen.get(e).ref = o);
      }),
      (e.in = t.in),
      (e.out = t.out);
  });
function iM(e, t) {
  return new iZ({
    type: "pipe",
    in: e,
    out: t,
  });
}
let iF = em("ZodReadonly", (e, t) => {
    nN.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i;
        nX((i = e._zod.def).innerType, t, r), (t.seen.get(e).ref = i.innerType), (n.readOnly = !0);
      }),
      (e.unwrap = () => e._zod.def.innerType);
  }),
  iR = em("ZodCustom", (e, t) => {
    nC.init(e, t),
      rR.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        nG(e, t, n, r, "Custom types cannot be represented in JSON Schema");
      });
  });
function iU(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function iJ(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        iU(a, r, i, o, l, "next", e);
      }
      function l(e) {
        iU(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
let iL = ig({
    value: rL(),
    expiresAt: io(),
  }),
  iK = new (class {
    get(e) {
      return iJ(function* () {
        let t,
          n = yield Widget.storage.get(e);
        if (!n) return null;
        let r =
          "string" == typeof n
            ? (function (e, t) {
                let n = eZ(e);
                if (!n) return null;
                let { success: r, data: i, error: a } = t.safeParse(n);
                return r ? i : (console.warn(`Failed to parse JSON with Zod: ${e}`, a), null);
              })(n, iL)
            : (t = iL.safeParse(n)).success
              ? t.data
              : null;
        return r
          ? r.expiresAt < Date.now()
            ? (console.warn(`Storage value for key: ${e} has expired`), this.remove(e), null)
            : r.value
          : (console.warn(`Failed to parse storage value for key: ${e}`), this.remove(e), null);
      }).call(this);
    }
    set(e, t, n) {
      var r;
      let i = null != (r = null == n ? void 0 : n.ttl) ? r : this.defaultTTL,
        a = Date.now() + i,
        o = iL.parse({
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
      return iJ(function* () {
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
  eD.initializeStorageAdapter(iK);
class iB {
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
function iq(e) {
  return new rJ(
    nM({
      type: "string",
      coerce: !0,
      ...K(e),
    }),
  );
}
function iW(e) {
  return new ia(
    nM({
      type: "number",
      coerce: !0,
      checks: [],
      ...K(e),
    }),
  );
}
function iV(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function iH(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        iV(a, r, i, o, l, "next", e);
      }
      function l(e) {
        iV(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function iG(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        var r;
        (r = n[t]),
          t in e
            ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = r);
      });
  }
  return e;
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
            r = p[n] ?? n;
          if (/^[A-Z]/.test(e.expected)) return `无效输入：期望 instanceof ${e.expected}，实际接收 ${r}`;
          return `无效输入：期望 ${t}，实际接收 ${r}`;
        }
        case "invalid_value":
          if (1 === e.values.length) return `无效输入：期望 ${B(e.values[0])}`;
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
let iX = new iB("TMDB");
ig({
  id: io(),
  title: rL().optional(),
  name: rL().optional(),
  poster_path: rL().nullish(),
  backdrop_path: rL().nullish(),
  release_date: rL().nullish(),
  first_air_date: rL().nullish(),
  vote_average: io().nullish(),
  overview: rL().nullish(),
  genres: iv(
    ig({
      id: io(),
      name: rL(),
    }),
  ).optional(),
});
let iY = ig({
    id: io(),
    title: rL().optional(),
    name: rL().optional(),
    original_title: rL().optional(),
    original_name: rL().optional(),
    original_language: rL().nullish(),
    origin_country: iv(rL()).optional(),
    poster_path: rL().nullish(),
    backdrop_path: rL().nullish(),
    release_date: rL().nullish(),
    first_air_date: rL().nullish(),
    vote_average: io().nullish(),
    overview: rL().nullish(),
    popularity: io().nullish(),
  }),
  iQ = ig({
    results: iv(iY).default([]),
  }),
  i0 = ig({
    id: io(),
    media_type: iP(["movie", "tv"]),
    title: rL().optional(),
    name: rL().optional(),
    poster_path: rL().nullish(),
    backdrop_path: rL().nullish(),
    release_date: rL().nullish(),
    first_air_date: rL().nullish(),
    vote_average: io().nullish(),
    overview: rL().nullish(),
  }),
  i1 = ig({
    results: iv(i0).default([]),
  }),
  i2 = ig({
    id: io(),
    title: rL().optional(),
    name: rL().optional(),
    poster_path: rL().nullish(),
    backdrop_path: rL().nullish(),
    release_date: rL().nullish(),
    first_air_date: rL().nullish(),
    vote_average: io().nullish(),
    overview: rL().nullish(),
  }),
  i3 = ig({
    results: iv(i2).default([]),
  });
function i4(e, t) {
  return iH(function* () {
    let n = `charts:tmdb:toprated:${e}:${t}`,
      r = yield iK.getJson(n);
    if (r) return r;
    let i = yield Widget.tmdb.get(`${e}/top_rated`, {
        params: {
          language: t,
        },
      }),
      a = i3.safeParse(i);
    if (!a.success) return [];
    let o = [];
    for (let t of a.data.results) {
      var l, s, u, c, d;
      let n = null == (u = null != (l = t.title) ? l : t.name) ? void 0 : u.trim();
      if (!n || !(t.poster_path || t.backdrop_path)) continue;
      let r = ae(t.vote_average),
        i = null == (c = null != (s = t.release_date) ? s : t.first_air_date) ? void 0 : c.trim();
      o.push(
        iG(
          {
            id: t.id,
            type: "tmdb",
            mediaType: e,
            title: n,
          },
          t.poster_path
            ? {
                posterPath: t.poster_path,
              }
            : {},
          t.backdrop_path
            ? {
                backdropPath: t.backdrop_path,
              }
            : {},
          i
            ? {
                releaseDate: i,
              }
            : {},
          void 0 !== r
            ? {
                rating: r,
              }
            : {},
          (null == (d = t.overview) ? void 0 : d.trim())
            ? {
                description: t.overview.trim(),
              }
            : {},
        ),
      );
    }
    return (
      iK.setJson(n, o, {
        ttl: 86400000,
      }),
      o
    );
  })();
}
function i5(e, t) {
  return iH(function* (e, t, n = {}) {
    var r, i, a, o, l, s, u, c;
    let d = null != (r = n.sortBy) ? r : "popularity.desc",
      p = null != (i = n.minVoteCount) ? i : 0,
      f = (null == (a = n.dateFrom) ? void 0 : a.trim()) || "",
      h = `charts:tmdb:discover:cn:${e}:${d}:${p}:${f}:${t}`,
      m = yield iK.getJson(h);
    if (m) return m;
    let v = {
      language: t,
      with_origin_country: "CN",
      sort_by: d,
      page: 1,
    };
    p > 0 && (v["vote_count.gte"] = p), f && (v["movie" === e ? "primary_release_date.gte" : "first_air_date.gte"] = f);
    let y = yield Widget.tmdb.get(`discover/${e}`, {
        params: v,
      }),
      g = i3.safeParse(y);
    if (!g.success) return [];
    let _ = [];
    for (let t of g.data.results) {
      let n = null == (s = null != (o = t.title) ? o : t.name) ? void 0 : s.trim();
      if (!n || !(t.poster_path || t.backdrop_path)) continue;
      let r = ae(t.vote_average),
        i = null == (u = null != (l = t.release_date) ? l : t.first_air_date) ? void 0 : u.trim();
      _.push(
        iG(
          {
            id: t.id,
            type: "tmdb",
            mediaType: e,
            title: n,
          },
          t.poster_path
            ? {
                posterPath: t.poster_path,
              }
            : {},
          t.backdrop_path
            ? {
                backdropPath: t.backdrop_path,
              }
            : {},
          i
            ? {
                releaseDate: i,
              }
            : {},
          void 0 !== r
            ? {
                rating: r,
              }
            : {},
          (null == (c = t.overview) ? void 0 : c.trim())
            ? {
                description: t.overview.trim(),
              }
            : {},
        ),
      );
    }
    return (
      iK.setJson(h, _, {
        ttl: 86400000,
      }),
      _
    );
  }).apply(this, arguments);
}
let i9 = /[\u3400-\u9fff]/,
  i6 = {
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
function i8(e) {
  return e
    .trim()
    .toLocaleLowerCase()
    .replace(/[\s·•・:：!！?？,，.。、'"“”‘’\-—–_~～()（）[\]【】《》「」『』]/g, "");
}
function i7(e) {
  if (!e) return null;
  let t = /^(\d{4})/.exec(e.trim());
  if (!t) return null;
  let n = Number(t[1]);
  return Number.isSafeInteger(n) ? n : null;
}
function ae(e) {
  if ("number" == typeof e && Number.isFinite(e) && !(e <= 0)) return Number(e.toFixed(1));
}
function at(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function an(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        at(a, r, i, o, l, "next", e);
      }
      function l(e) {
        at(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function ar(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        var r;
        (r = n[t]),
          t in e
            ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = r);
      });
  }
  return e;
}
let ai = "charts:detail:";
function aa(e, t) {
  return an(function* () {
    var n, r;
    let i = e.filter((e) => e.nativeId.trim() && e.title.trim());
    if (!i.length) return [];
    let a = yield ((n = (e) =>
        an(function* () {
          var n, r, i, a, o, l, s, u, c, d;
          let p,
            f,
            h = yield ((n = t.language),
            iH(function* () {
              let t = `charts:tmdb:search:${e.platform}:${e.nativeId}:${n}`,
                r = yield iK.getJson(t);
              if (r) return r.found ? r.match : null;
              let i = (function (e) {
                let t = [],
                  n = new Set(),
                  r = (e, r, i) => {
                    let a = e.trim(),
                      o = i8(a);
                    !a ||
                      !o ||
                      n.has(o) ||
                      (n.add(o),
                      t.push({
                        query: a,
                        strippedSeason: r,
                        inferredSeason: i,
                      }));
                  },
                  i = e
                    .replace(
                      /\s*[[【(（][^\]】)）]*(?:版|语|配音|独播|限免|会员|纯享|加更|精编|4k|hd|抢先|未删减|彩蛋|特辑)[^\]】)）]*[\]】)）]/gi,
                      "",
                    )
                    .replace(/\s*(?:首播|独播|普通话版|国语版|粤语版|完整版|未删减版)$/gi, "")
                    .trim(),
                  a = /(?:年番|特别篇|番外篇|剧场版|\bSP\b|\bOVA\b|[·•・:：]\s*[^·•・:：]+篇$)/i.test(i),
                  o = /第\s*([0-9一二三四五六七八九十百零两]+)\s*[季部辑]/i.exec(i),
                  l = o
                    ? (function (e) {
                        let t = e.trim();
                        if (/^\d+$/.test(t)) {
                          let e = Number(t);
                          return Number.isSafeInteger(e) && e >= 1 && e <= 99 ? e : null;
                        }
                        return t in i6
                          ? i6[t]
                          : 2 === t.length && "十" === t[0] && t[1] in i6
                            ? 10 + i6[t[1]]
                            : 2 === t.length && "十" === t[1] && t[0] in i6
                              ? 10 * i6[t[0]]
                              : 3 === t.length && "十" === t[1] && t[0] in i6 && t[2] in i6
                                ? 10 * i6[t[0]] + i6[t[2]]
                                : null;
                      })(o[1])
                    : null;
                r(i, !1, a ? null : null != l ? l : 1);
                let s = i
                  .replace(/\s*第\s*[0-9一二三四五六七八九十百零两]+\s*[季部辑期话回篇].*$/i, "")
                  .replace(/\s*(?:年番|特别篇|番外篇|剧场版|SP|OVA)(?:\s*[0-9一二三四五六七八九十]+)?$/i, "")
                  .trim();
                r(s, !0, a ? null : l);
                let u = s.replace(/[·•・:：]\s*[^·•・:：]+篇$/, "").trim();
                r(u, !0, null);
                let c = /^(.{2,}?[\u3400-\u9fff])\s*([1-9][0-9]?)$/.exec(u);
                if (c) {
                  let e = Number(c[2]);
                  r(c[1], !0, !a && Number.isSafeInteger(e) && e >= 1 ? e : null);
                }
                return t;
              })(e.title);
              if (!i.length) return null;
              let a =
                  "movie" === e.mediaType
                    ? ["movie"]
                    : "tv" === e.mediaType
                      ? e.allowMovieFallback
                        ? ["tv", "movie"]
                        : ["tv"]
                      : ["tv", "movie"],
                o = i7(e.releaseDate),
                l = i9.test(e.title),
                s = null,
                u = !1;
              for (let e of a) {
                for (let t of i) {
                  let r = i8(t.query);
                  try {
                    let i = yield Widget.tmdb.get(`search/${e}`, {
                        params: {
                          query: t.query,
                          language: n,
                          include_adult: "false",
                        },
                      }),
                      a = iQ.safeParse(i);
                    if (!a.success) continue;
                    let u = [];
                    for (let n of a.data.results) {
                      let i = (function (e, t, n, r, i, a) {
                        var o, l, s, u, c, d, p, f, h;
                        if (
                          !Number.isSafeInteger(e.id) ||
                          e.id <= 0 ||
                          ![e.title, e.name, e.original_title, e.original_name]
                            .filter((e) => "string" == typeof e && e.trim().length > 0)
                            .map(i8)
                            .includes(t)
                        )
                          return null;
                        let m = i7(null != (o = e.release_date) ? o : e.first_air_date),
                          v = i ? 80 : 100,
                          y = !1;
                        if (null !== r && null !== m) {
                          let e = Math.abs(m - r);
                          if ((0 === e && (y = !0), "movie" === n)) {
                            if (0 === e) v += 25;
                            else if (1 === e) v += 12;
                            else if (e > 2 && !i) return null;
                          } else if (i) {
                            if (m > r + 1) return null;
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
                              rating: ae(e.vote_average),
                              description: (null == (h = e.overview) ? void 0 : h.trim()) || void 0,
                            },
                            score: v,
                            exactYearMatch: y,
                          }
                        );
                      })(n, r, e, o, t.strippedSeason, l);
                      i && u.push(i);
                    }
                    if (u.length) {
                      u.sort((e, t) => t.score - e.score);
                      let n = u[0],
                        r = u.filter((e) => e.exactYearMatch),
                        i = 1 === u.length || (n.exactYearMatch && 1 === r.length),
                        a = "tv" === e ? t.inferredSeason : null;
                      (!s || n.score > s.score) &&
                        (s = {
                          score: n.score,
                          match: {
                            meta: n.meta,
                            highConfidence: i,
                            inferredSeason: a,
                          },
                        });
                    }
                    if (s && !t.strippedSeason) break;
                  } catch (e) {
                    (u = !0), iX.warn("TMDB search failed", t.query, e instanceof Error ? e.message : e);
                  }
                }
                if (s) break;
              }
              return s
                ? (iK.setJson(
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
                    iK.setJson(
                      t,
                      {
                        found: !1,
                      },
                      {
                        ttl: 7200000,
                      },
                    ),
                  null);
            })());
          return h && h.meta.posterPath
            ? ar(
                {
                  id: (r = h.meta).id,
                  type: "tmdb",
                  mediaType: r.mediaType,
                  title: null != (i = r.title) ? i : e.title,
                },
                e.subtitle
                  ? {
                      subtitle: e.subtitle,
                    }
                  : {},
                r.posterPath || e.posterUrl
                  ? {
                      posterPath: null != (a = r.posterPath) ? a : e.posterUrl,
                    }
                  : {},
                r.backdropPath || e.backdropUrl
                  ? {
                      backdropPath: null != (o = r.backdropPath) ? o : e.backdropUrl,
                    }
                  : {},
                r.releaseDate || e.releaseDate
                  ? {
                      releaseDate: null != (l = r.releaseDate) ? l : e.releaseDate,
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
                      description: null != (s = r.description) ? s : e.description,
                    }
                  : {},
                r.genreTitle || e.genreTitle
                  ? {
                      genreTitle: null != (u = r.genreTitle) ? u : e.genreTitle,
                    }
                  : {},
              )
            : t.skipUnmatched
              ? null
              : ((f = ar(
                  {
                    id: (p = `${e.platform}:${e.nativeId}`),
                    type: "url",
                    link: p,
                    mediaType: null != (c = e.mediaType) ? c : "tv",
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
                        coverUrl: null != (d = e.posterUrl) ? d : e.backdropUrl,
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
                iK.setJson(`${ai}${p}`, f, {
                  ttl: 7200000,
                }),
                f);
        })()),
      an(function* () {
        let e = Array(i.length),
          t = 0,
          r = Array.from(
            {
              length: Math.min(6, i.length),
            },
            () =>
              an(function* () {
                for (; t < i.length; ) {
                  let r = t;
                  (t += 1), (e[r] = yield n(i[r]));
                }
              })(),
          );
        return (yield Promise.all(r), e);
      })()),
      o = new Set(),
      l = [];
    for (let e of a) {
      if (!e) continue;
      let t = `${e.type}:${null != ((r = e.mediaType)) ? r : ""}:${e.id}`;
      o.has(t) || (o.add(t), l.push(e));
    }
    return l;
  })();
}
let ao = ig({
  language: rL().trim().catch("zh-CN"),
  "global.tmdb.skipUnmatched": iP(["true", "false"])
    .catch("true")
    .transform((e) => "true" === e),
}).transform((e) => ({
  language: e.language || "zh-CN",
  skipUnmatched: e["global.tmdb.skipUnmatched"],
}));
function al(e) {
  return ao.parse(e);
}
function as(e) {
  let t = Number(null != e ? e : 1);
  return !Number.isSafeInteger(t) || t < 1 ? 1 : t;
}
let au = i_({
    season_id: ik([io(), rL()]).transform((e) => String(e)),
    title: rL().optional().default(""),
    cover: rL().optional().default(""),
    ss_horizontal_cover: rL().optional().default(""),
    desc: rL().optional().default(""),
    badge: rL().optional().default(""),
    rating: rL().optional().default(""),
    rank: io().optional(),
    icon_font: i_({
      text: rL().optional(),
    }).optional(),
    stat: i_({
      view: io().optional(),
      follow: io().optional(),
    }).optional(),
    new_ep: i_({
      cover: rL().optional(),
      index_show: rL().optional(),
    }).optional(),
  }),
  ac = i_({
    code: io().optional(),
    message: rL().optional(),
    data: i_({
      list: iv(au).optional().default([]),
    }).optional(),
  }),
  ad = i_({
    season_id: ik([io(), rL()]).transform((e) => String(e)),
    title: rL().optional().default(""),
    subTitle: rL().optional().default(""),
    cover: rL().optional().default(""),
    badge: rL().optional().default(""),
    index_show: rL().optional().default(""),
    order: rL().optional().default(""),
    score: ik([rL(), io()])
      .optional()
      .transform((e) => (null == e ? "" : String(e))),
    first_ep: i_({
      cover: rL().optional(),
    }).optional(),
  }),
  ap = i_({
    code: io().optional(),
    message: rL().optional(),
    data: i_({
      has_next: io().optional(),
      num: io().optional(),
      size: io().optional(),
      total: io().optional(),
      list: iv(ad).optional().default([]),
    }).optional(),
  });
function af(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function ah(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        af(a, r, i, o, l, "next", e);
      }
      function l(e) {
        af(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function am(e, t, n) {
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
function av(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        am(e, t, n[t]);
      });
  }
  return e;
}
function ay(e, t) {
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
let ag = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.bilibili.com",
    Referer: "https://www.bilibili.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  a_ = [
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
  ab = a_[0],
  ak = new Map(a_.map((e) => [e.key, e]));
function aw(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = ak.get(n)) ? t : ab;
}
let aO = {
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
function a$(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
function az(e) {
  let t = /^(\d+(?:\.\d+)?)/.exec(String(null != e ? e : "").trim());
  if (!t) return;
  let n = Number(t[1]);
  return Number.isFinite(n) && n > 0 ? n : void 0;
}
function aP(e) {
  let t = String(null != e ? e : "").trim(),
    n = /^(\d{4}-\d{2}-\d{2})/.exec(t);
  if (n) return n[1];
  let r = /^(\d{4})年(\d{1,2})月(\d{1,2})日/.exec(t);
  if (r) return `${r[1]}-${r[2].padStart(2, "0")}-${r[3].padStart(2, "0")}`;
}
function aS(e) {
  let t = e.trim();
  return t ? (/^ss\d+$/i.test(t) ? t.toLowerCase() : `ss${t}`) : "";
}
class ax {
  fetchPgcRank(e, t, n) {
    return ah(function* () {
      var r, i, a;
      let o =
          null !=
          (r =
            null ==
              (a = (yield this.fetch.get("https://api.bilibili.com/pgc/season/rank/web/list", {
                params: {
                  day: t,
                  season_type: e.seasonType,
                },
                schema: ac,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:bilibili:rank:${e.seasonType}:${t}`,
                  ttl: 300000,
                },
              })).data) || null == (i = a.data)
              ? void 0
              : i.list)
            ? r
            : [],
        l = (n - 1) * 20;
      if (l >= o.length) return [];
      let s = o.slice(l, l + 20),
        u = [];
      for (let t = 0; t < s.length; t += 1) {
        let n = (function (e, t, n) {
          var r, i, a, o, l;
          let s = aS(e.season_id),
            u = e.title.trim();
          if (!s || !u) return null;
          let c = aP((null == (i = e.new_ep) || null == (r = i.index_show) ? void 0 : r.trim()) || ""),
            d = az(e.rating),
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
            f = a$(e.cover),
            h = a$(e.ss_horizontal_cover || (null == (l = e.new_ep) ? void 0 : l.cover));
          return av(
            ay(
              av(
                ay(
                  av(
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
    return ah(function* () {
      var r, i, a;
      let o =
          null !=
          (r =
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
                schema: ap,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:bilibili:index:${e.seasonType}:${t}:${n}`,
                  ttl: 300000,
                },
              })).data) || null == (i = a.data)
              ? void 0
              : i.list)
            ? r
            : [],
        l = [];
      for (let t = 0; t < o.length; t += 1) {
        let r = (n - 1) * 20 + t + 1,
          i = (function (e, t, n) {
            var r;
            let i = aS(e.season_id),
              a = e.title.trim();
            if (!i || !a) return null;
            let o = aP(e.index_show.trim()),
              l = az(e.score),
              s = e.subTitle.trim() || void 0,
              u = e.order.trim() || void 0,
              c = s || u || (void 0 !== l ? `${l}分` : void 0) || void 0,
              d = a$(e.cover),
              p = a$(null == (r = e.first_ep) ? void 0 : r.cover);
            return av(
              ay(
                av(
                  ay(
                    av(
                      {
                        platform: "bilibili",
                        nativeId: i,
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
          })(o[t], r, e);
        i && l.push(i);
      }
      return l;
    }).call(this);
  }
  fetchChart(e, t, n) {
    return ah(function* () {
      var r, i;
      let a,
        o,
        l = aw(e),
        [s, u] = ((r = l.key),
        (a = aO[r]),
        (o = String(null != t ? t : "").trim()),
        null != (i = a.find((e) => e.value === o)) ? i : a[0]).value.split(":");
      return "index" === s ? this.fetchPgcIndex(l, u || "2", n) : this.fetchPgcRank(l, u || "3", n);
    }).call(this);
  }
  constructor() {
    am(
      this,
      "fetch",
      new eD({
        headers: ag,
      }),
    );
  }
}
function aj(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function aT(e, t) {
  var n;
  return ((n = function* () {
    var n;
    let r = aw(e.channel),
      i = new ax();
    return aa(yield i.fetchChart(r.key, null != (n = e.chart) ? n : "", e.page), t);
  }),
  function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, i) {
      var a = n.apply(e, t);
      function o(e) {
        aj(a, r, i, o, l, "next", e);
      }
      function l(e) {
        aj(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  })();
}
function aI(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function aA(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        aI(a, r, i, o, l, "next", e);
      }
      function l(e) {
        aI(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function aN(e, t, n) {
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
function aE(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        aN(e, t, n[t]);
      });
  }
  return e;
}
a_.map((e) => ({
  title: e.title,
  value: e.key,
}));
let aC = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Referer: "https://movie.douban.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  },
  aD = [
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
  aZ = new Map(aD.map((e) => [`${e.type}:${e.tag}`, e])),
  aM = ig({
    subjects: iv(
      ig({
        id: rL(),
        title: rL(),
        rate: rL().catch(""),
        url: rL().catch(""),
        cover: rL().catch(""),
        episodes_info: rL().catch(""),
      }),
    ).default([]),
  });
class aF {
  fetchTagChart(e, t, n) {
    return aA(function* () {
      var r, i;
      return (
        null !=
        (r =
          null ==
          (i = (yield this.fetch.get(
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
              schema: aM,
              successStatus: [200],
              cache: {
                cacheKey: `charts:douban:tag:${e}:${t}:${n}`,
                ttl: 1800000,
              },
            },
          )).data)
            ? void 0
            : i.subjects)
          ? r
          : []
      )
        .map((t, r) =>
          (function (e, t, n) {
            let r = e.id.trim(),
              i = e.title.trim();
            if (!r || !i) return null;
            let a = Number(e.rate),
              o = e.episodes_info.trim();
            return aE(
              {
                id: r,
                type: "douban",
                mediaType: "movie" === t ? "movie" : "tv",
                title: i,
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
          })(t, e, (n - 1) * 20 + r + 1),
        )
        .filter((e) => null !== e);
    }).call(this);
  }
  fetchTop250(e) {
    return aA(function* () {
      if (e < 1 || e > 10) return [];
      let t = (e - 1) * 25,
        n = `charts:douban:top250:${e}`,
        r = yield iK.getJson(n);
      if (r) return r;
      let i = yield Widget.http.get(`https://movie.douban.com/top250?start=${t}`, {
          headers: aC,
        }),
        a = "string" == typeof i.data ? i.data : "",
        o = Widget.html.load(a),
        l = [];
      return (
        o("ol.grid_view > li").each((e, n) => {
          var r, i, a, s, u, c, d;
          let p = o(n),
            f = null != (r = p.find("a").attr("href")) ? r : "",
            h = null != (i = null == (u = /subject\/(\d+)/.exec(f)) ? void 0 : u[1]) ? i : "",
            m = p.find(".title").first().text().trim();
          if (!h || !m) return;
          let v = null != (a = null == (c = p.find("img").attr("src")) ? void 0 : c.trim()) ? a : "",
            y = Number(p.find(".rating_num").text().trim()),
            g = p.find(".bd p").first().text(),
            _ = null != (s = null == (d = /(\d{4})/.exec(g)) ? void 0 : d[1]) ? s : "",
            b = p.find(".inq").text().trim();
          l.push(
            aE(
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
        iK.setJson(n, l, {
          ttl: 1800000,
        }),
        l
      );
    })();
  }
  constructor() {
    aN(
      this,
      "fetch",
      new eD({
        headers: aC,
      }),
    );
  }
}
function aR(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function aU(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        aR(a, r, i, o, l, "next", e);
      }
      function l(e) {
        aR(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
let aJ = aD.map((e) => ({
    title: e.title,
    value: `${e.type}:${e.tag}`,
  })),
  aL = ig({
    title: rL().optional().default(""),
    img: rL().optional().default(""),
    imageCover: rL().optional().default(""),
    desc: rL().optional().default(""),
    tags: rL().optional().default(""),
    promptDesc: rL().optional().default(""),
    recIndex: rL().optional().default(""),
    badgeIndex: rL().optional().default(""),
    aid: iq().optional().default(""),
    id: iq().optional().default(""),
    tvid: iq().optional().default(""),
    order: iW().optional(),
    channelId: iW().optional(),
  }),
  aK = ig({
    code: iq().optional(),
    data: ig({
      items: iv(
        ig({
          name: rL().optional(),
          subCardTitle: rL().optional(),
          contents: iv(aL).optional().default([]),
        }),
      )
        .optional()
        .default([]),
    }).optional(),
  }).transform((e) => {
    var t, n, r, i;
    return null != (t = null == (i = e.data) || null == (r = i.items) || null == (n = r[0]) ? void 0 : n.contents)
      ? t
      : [];
  });
function aB(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function aq(e, t, n) {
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
function aW(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        aq(e, t, n[t]);
      });
  }
  return e;
}
let aV = "17.121.27187",
  aH = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.iqiyi.com",
    Referer: "https://www.iqiyi.com/ranks1/2/0",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  aG = [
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
  aX = aG[1],
  aY = new Map(aG.map((e) => [e.key, e]));
function aQ(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = aY.get(n)) ? t : aX;
}
let a0 = {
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
function a1(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
class a2 {
  fetchChart(e, t, n) {
    var r;
    return ((r = function* () {
      var r, i, a;
      let o,
        l,
        s = aQ(e),
        u = ((i = s.key),
        (o = a0[i]),
        (l = String(null != t ? t : "").trim()),
        null != (a = o.find((e) => e.value === l)) ? a : o[0]).value,
        c =
          null !=
          (r = (yield this.fetch.get("https://mesh.if.iqiyi.com/portal/pcw/rankList/comSecRankList", {
            params: {
              v: aV,
              refresh: "0",
              server: "false",
              page_st: u,
              tag: u,
              category_id: s.channelId,
              channelId: s.channelId,
              date: "",
              pg_num: String(n),
              version: aV,
            },
            headers: {
              Referer: `https://www.iqiyi.com/ranks1/${s.channelId}/${u}`,
            },
            schema: aK,
            successStatus: [200],
            cache: {
              cacheKey: `charts:iqiyi:rank:${s.channelId}:${u}:${n}`,
              ttl: 300000,
            },
          })).data)
            ? r
            : [],
        d = [];
      for (let e = 0; e < c.length; e += 1) {
        let t = (n - 1) * 25 + e + 1,
          r = (function (e, t, n) {
            var r, i, a, o;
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
              c = null != (r = n.mediaType) ? r : u.mediaType,
              d = null != (i = n.allowMovieFallback) ? i : u.allowMovieFallback,
              { releaseDate: p, genreTitle: f } = (function (e) {
                let t,
                  n = String(null != e ? e : "")
                    .split("/")
                    .map((e) => e.trim())
                    .filter(Boolean);
                if (!n.length) return {};
                let r = 0;
                /^\d{4}$/.test(n[0]) && ((t = n[0]), (r = 1));
                let i = n[r],
                  a = i
                    ? i
                        .split(/\s+/)
                        .map((e) => e.trim())
                        .filter(Boolean)
                        .slice(0, 3)
                        .join(" / ")
                    : void 0;
                return aW(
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
              v = a1(e.img),
              y = a1(e.imageCover);
            return aW(
              ((a = aW(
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
        r && d.push(r);
      }
      return d;
    }),
    function () {
      var e = this,
        t = arguments;
      return new Promise(function (n, i) {
        var a = r.apply(e, t);
        function o(e) {
          aB(a, n, i, o, l, "next", e);
        }
        function l(e) {
          aB(a, n, i, o, l, "throw", e);
        }
        o(void 0);
      });
    }).call(this);
  }
  constructor() {
    aq(
      this,
      "fetch",
      new eD({
        headers: aH,
      }),
    );
  }
}
function a3(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function a4(e, t) {
  var n;
  return ((n = function* () {
    var n;
    let r = aQ(e.channel),
      i = new a2();
    return aa(yield i.fetchChart(r.key, null != (n = e.chart) ? n : "", e.page), t);
  }),
  function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, i) {
      var a = n.apply(e, t);
      function o(e) {
        a3(a, r, i, o, l, "next", e);
      }
      function l(e) {
        a3(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  })();
}
aG.map((e) => ({
  title: e.title,
  value: e.key,
}));
let a5 = i_({
    clipId: ik([rL(), io()]).transform((e) => String(e)),
    title: rL().optional().default(""),
    subtitle: rL().optional().default(""),
    story: rL().optional().default(""),
    img: rL().optional().default(""),
    imgUrlH: rL().optional().default(""),
    imgV: rL().optional().default(""),
    updateInfo: rL().optional().default(""),
    year: ik([rL(), io()])
      .optional()
      .transform((e) => (null == e ? "" : String(e))),
    kind: iv(rL()).optional().default([]),
    rightCorner: i_({
      text: rL().optional(),
    }).optional(),
  }),
  a9 = i_({
    code: io().optional(),
    msg: rL().optional(),
    data: i_({
      hasMore: ic().optional(),
      totalHits: io().optional(),
      hitDocs: iv(a5).optional().default([]),
    }).optional(),
  }),
  a6 = i_({
    jumpId: ik([rL(), io()])
      .optional()
      .transform((e) => (null == e ? "" : String(e))),
    jumpKind: ik([rL(), io()]).optional(),
    name: rL().optional().default(""),
    subName: rL().optional().default(""),
    updateInfo: rL().optional().default(""),
    imageV: rL().optional().default(""),
    imageH: rL().optional().default(""),
    imageNew: rL().optional().default(""),
    videoUrl: rL().optional().default(""),
  }),
  a8 = i_({
    data: i_({
      title: rL().optional(),
      items: iv(a6).optional().default([]),
    }).optional(),
  }),
  a7 = i_({
    moduleTitle: rL().optional().default(""),
    DSLList: iv(a8).optional().default([]),
  }),
  oe = i_({
    code: io().optional(),
    msg: rL().optional(),
    data: iv(a7).optional().default([]),
  });
function ot(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function on(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        ot(a, r, i, o, l, "next", e);
      }
      function l(e) {
        ot(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function or(e, t, n) {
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
function oi(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        or(e, t, n[t]);
      });
  }
  return e;
}
function oa(e, t) {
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
let oo = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.mgtv.com",
    Referer: "https://www.mgtv.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  ol = [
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
  os = ol[0],
  ou = new Map(ol.map((e) => [e.key, e]));
function oc(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = ou.get(n)) ? t : os;
}
let od = {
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
function op(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
let of = /(?:花絮|特辑|专访|预告|官宣|杀青|片花|看点|抢先看)/;
class oh {
  fetchDynamicShelf(e, t, n, r) {
    return on(function* () {
      var i, a, o;
      if (r > 1) return [];
      let l = (
          null !=
          (i =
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
                schema: oe,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:mgtv:dc:${e}`,
                  ttl: 300000,
                },
              },
            )).data)
              ? void 0
              : o.data)
            ? i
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
          let r = e.jumpId.trim(),
            i = e.name.trim();
          if (!/^\d+$/.test(r) || !i || of.test(i)) return null;
          let a = e.subName.trim() || void 0,
            o = op(e.imageV || e.imageNew),
            l = op(e.imageH);
          return oi(
            oa(
              oi(
                oa(
                  oi(
                    {
                      platform: "mgtv",
                      nativeId: r,
                      title: i,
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
    return on(function* () {
      var r, i, a, o, l;
      let s,
        u,
        c = oc(e),
        d = ((o = c.key),
        (s = od[o]),
        (u = String(null != t ? t : "").trim()),
        null != (l = s.find((e) => e.value === u)) ? l : s[0]).value.split(":");
      if ("dc" === d[0] && d[1] && d[2]) return this.fetchDynamicShelf(d[1], d.slice(2).join(":"), c, n);
      let p = d[1] || "c2",
        f = d[2] || "a1",
        h = d[3] || "a1",
        m = d[4] || "a1",
        v =
          null !=
          (r =
            null ==
              (a = (yield this.fetch.get("https://pianku.api.mgtv.com/rider/list/pcweb/v3", {
                params: oa(
                  oi(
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
                schema: a9,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:mgtv:pianku:${c.channelId}:${p}:${f}:${h}:${m}:${n}`,
                  ttl: 300000,
                },
              })).data) || null == (i = a.data)
              ? void 0
              : i.hitDocs)
            ? r
            : [],
        y = [];
      for (let e = 0; e < v.length; e += 1) {
        let t = (n - 1) * 20 + e + 1,
          r = (function (e, t, n) {
            let r = e.clipId.trim(),
              i = e.title.trim();
            if (!r || !i) return null;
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
              c = op(e.img || e.imgV),
              d = op(e.imgUrlH);
            return oi(
              oa(
                oi(
                  oa(
                    oi(
                      {
                        platform: "mgtv",
                        nativeId: r,
                        title: i,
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
        r && y.push(r);
      }
      return y;
    }).call(this);
  }
  constructor() {
    or(
      this,
      "fetch",
      new eD({
        headers: oo,
      }),
    );
  }
}
function om(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function ov(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    r && t.push(r);
  }
  return t;
}
ol.map((e) => ({
  title: e.title,
  value: e.key,
}));
let oy = ig({
    page_strategy_id: rL().optional().default(""),
    page_module_id: rL().optional().default(""),
    module_strategy_id: i$(rL(), ip()).optional().default({}),
    sub_module_id: rL().optional().default(""),
    flip_params: i$(rL(), rL()).optional().default({}),
    relace_children_key: iv(rL()).optional().default([]),
  }),
  og = ig({
    tab_name: rL(),
    tab_type: rL(),
    tab_mvl_sub_mod_id: rL().optional(),
    tab_vl_data_src: rL().optional(),
    rank_channel_id: rL().optional(),
    rank_name: rL().optional(),
    rank_page_size: rL().optional(),
    is_recommend_type: rL().optional(),
  }).passthrough(),
  o_ = ig({
    cid: rL().optional(),
    item_id: rL().optional(),
    title: rL().optional(),
    mz_title: rL().optional(),
    priority_title: rL().optional(),
    sub_title: rL().optional(),
    mz_sub_title: rL().optional(),
    rec_subtitle: rL().optional(),
    rec_normal_reason: rL().optional(),
    image_url: rL().optional(),
    ready_image_url: rL().optional(),
    image_url_vertical: rL().optional(),
    rank_num: rL().optional(),
    publish_date: rL().optional(),
    type: rL().optional(),
    media_firstid: rL().optional(),
    main_genre: rL().optional(),
    topic_label: rL().optional(),
  }).passthrough(),
  ob = ig({
    id: rL().optional(),
    type: rL().optional(),
    params: i$(rL(), rL()).optional().default({}),
    flip_infos: i$(rL(), oy).optional(),
    children_list: i$(
      rL(),
      ig({
        cards: iv(
          ig({
            params: ip().transform((e) => {
              var t;
              return null != (t = o_.safeParse(e).data) ? t : null;
            }),
          }).transform((e) => e.params),
        )
          .transform((e) => ov(e))
          .optional()
          .default([]),
      }),
    ).optional(),
  }),
  ok = ig({
    ret: io().optional(),
    data: ig({
      CardList: iv(ob).optional().default([]),
    }).optional(),
  }).transform((e) => {
    var t, n, r;
    for (let i of null != (t = null == (n = e.data) ? void 0 : n.CardList) ? t : []) {
      let e = i.params.multi_tab,
        t = null == (r = i.flip_infos) ? void 0 : r.change;
      if (!e || !t) continue;
      let n = eZ(e);
      if (!Array.isArray(n)) continue;
      let a = ov(
        n.map((e) => {
          var t;
          return null != (t = og.safeParse(e).data) ? t : null;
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
  ow = ig({
    ret: io().optional(),
    data: ig({
      card: ob.optional(),
    }).optional(),
  }).transform((e) => {
    var t, n, r, i, a, o, l, s;
    return {
      items:
        null !=
        (t =
          null == (a = e.data) || null == (i = a.card) || null == (r = i.children_list) || null == (n = r.list)
            ? void 0
            : n.cards)
          ? t
          : [],
      nextFlipInfo: null == (s = e.data) || null == (l = s.card) || null == (o = l.flip_infos) ? void 0 : o.change,
    };
  }),
  oO = ig({
    Query: rL().optional().default(""),
    ID: rL().optional().default(""),
    SecondTitle: rL().optional().default(""),
    HzImgURL: rL().optional().default(""),
    VideoType: iq().optional().default(""),
    HotLevel: io().optional(),
  }),
  o$ = ig({
    data: ig({
      ErrCode: io().optional(),
      Results: iv(
        ig({
          ChannelID: iq().optional(),
          ChannelName: rL().optional(),
          Result: ig({
            TotalNum: io().optional(),
            ListInfo: iv(oO).optional().default([]),
          }).optional(),
        }),
      )
        .optional()
        .default([]),
    }).optional(),
  }).transform((e) => {
    var t, n, r, i, a;
    return null !=
      (t =
        null == (a = e.data) || null == (i = a.Results) || null == (r = i[0]) || null == (n = r.Result)
          ? void 0
          : n.ListInfo)
      ? t
      : [];
  });
function oz(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function oP(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        oz(a, r, i, o, l, "next", e);
      }
      function l(e) {
        oz(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function oS(e, t, n) {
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
function ox(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        oS(e, t, n[t]);
      });
  }
  return e;
}
function oj(e, t) {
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
let oT =
    "https://pbaccess.video.qq.com/trpc.vector_layout.page_view.PageService/getCard?video_appid=3000010&vversion_platform=2",
  oI = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://v.qq.com",
    Referer: "https://v.qq.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  oA = "100113",
  oN = [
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
  oE = oN[1],
  oC = new Map(oN.map((e) => [e.key, e]));
function oD(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = oC.get(n)) ? t : oE;
}
let oZ = {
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
function oM(e) {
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
function oF(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t;
}
function oR(e, t) {
  var n, r, i, a;
  let o = (e.cid || e.item_id || "").trim(),
    l = (e.mz_title || e.title || e.priority_title || "").trim();
  if (!o || !l) return null;
  let s = oM(e.type || e.media_firstid),
    u = null != (n = t.mediaType) ? n : s.mediaType,
    c = null != (r = t.allowMovieFallback) ? r : s.allowMovieFallback,
    d = e.rank_num ? Number(e.rank_num) : 0 / 0,
    p = (e.mz_sub_title || e.sub_title || e.rec_subtitle || "").trim() || void 0,
    f = (e.rec_normal_reason || e.rec_subtitle || "").trim() || void 0,
    h =
      (null == (i = e.main_genre) ? void 0 : i.trim()) ||
      (e.topic_label
        ? e.topic_label
            .split("|")
            .map((e) => e.trim())
            .filter(Boolean)
            .slice(0, 3)
            .join(" / ")
        : void 0);
  return ox(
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
    oF(e.image_url_vertical)
      ? {
          posterUrl: oF(e.image_url_vertical),
        }
      : {},
    oF(e.ready_image_url || e.image_url)
      ? {
          backdropUrl: oF(e.ready_image_url || e.image_url),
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
function oU(e) {
  return oj(ox({}, e), {
    module_strategy_id: ox({}, e.module_strategy_id),
    flip_params: ox({}, e.flip_params),
    relace_children_key: [...e.relace_children_key],
  });
}
class oJ {
  getShelfMeta(e) {
    return oP(function* () {
      let t = `charts:tencent:shelf:${e}`,
        n = yield iK.getJson(t);
      if (n) return n;
      let r = yield this.fetch.post(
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
          schema: ok,
          successStatus: [200],
        },
      );
      if (!r.data) throw Error(`未获取到腾讯视频频道 ${e} 的榜单配置`);
      return (
        iK.setJson(t, r.data, {
          ttl: 7200000,
        }),
        r.data
      );
    }).call(this);
  }
  fetchHotSearch(e, t, n) {
    return oP(function* () {
      var r;
      let i = t - 1,
        a =
          null !=
          (r = (yield this.fetch.get(
            "https://pbaccess.video.qq.com/trpc.tencentvideohotlistdata.hotlistdata.DoSearchHotListHttp/getSearchHotListHttp",
            {
              params: {
                ChannelID: e,
                PageSize: 20,
                PageNum: i,
                SceneID: 2,
              },
              headers: {
                Referer: `https://v.qq.com${n.refererPath}`,
              },
              schema: o$,
              successStatus: [200],
              cache: {
                cacheKey: `charts:tencent:hotsearch:${e}:${t}`,
                ttl: 300000,
              },
            },
          )).data)
            ? r
            : [],
        o = [];
      for (let e = 0; e < a.length; e += 1) {
        let t = (function (e, t, n) {
          var r, i;
          let a = e.ID.trim(),
            o = e.Query.trim();
          if (!a || !o) return null;
          let l = oM(e.VideoType),
            s = null != (r = n.mediaType) ? r : l.mediaType,
            u = null != (i = n.allowMovieFallback) ? i : l.allowMovieFallback,
            c = e.SecondTitle.trim() || void 0,
            d = oF(e.HzImgURL);
          return ox(
            oj(
              ox(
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
        })(a[e], 20 * i + e + 1, n);
        t && o.push(t);
      }
      return o;
    }).call(this);
  }
  fetchHotRank(e, t, n, r) {
    return oP(function* () {
      var i, a, o, l;
      let s = e.pageId;
      if (!s) throw Error(`频道 ${e.title} 不支持 hot_rank 榜单`);
      let u = yield this.getShelfMeta(s),
        c =
          null != (i = u.tabs.find((e) => "hot_rank" === e.tab_type && e.rank_name === t))
            ? i
            : u.tabs.find((e) => "hot_rank" === e.tab_type);
      if ((c || s === oA || (c = (u = yield this.getShelfMeta(oA)).tabs.find((e) => "hot_rank" === e.tab_type)), !c))
        throw Error(`未找到腾讯视频 ${e.title} 的榜单模板`);
      let d = r - 1,
        p = oU(u.flipInfo);
      (p.flip_params.source_key = s),
        (p.flip_params.page_num = String(d)),
        d > 0 && ((p.sub_module_id = ""), (p.flip_params.flip_context = `page_num=${d}&offset=${12 * d}`));
      let f = oj(
          ox(
            oj(
              ox(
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
              oT,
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
                schema: ow,
                successStatus: [200],
                cache: {
                  cacheKey: `charts:tencent:hot_rank:${s}:${t}:${r}`,
                  ttl: 300000,
                },
              },
            )).data)
              ? void 0
              : o.items)
            ? a
            : [];
      return !h.length || (r > 1 && (null == (l = h[0]) ? void 0 : l.rank_num) === "1")
        ? []
        : h.map((t) => oR(t, e)).filter((e) => null !== e);
    }).call(this);
  }
  fetchShelfTab(e, t, n, r) {
    return oP(function* () {
      var i, a;
      let o = e.pageId;
      if (!o) return [];
      let l = yield this.getShelfMeta(o),
        s = l.tabs.find(t);
      if (!s) return (this.logger.warn(`频道 ${e.title} 未找到目标 Tab`, n), []);
      let u = "coming_soon" === s.tab_type;
      if (!u && r > 1) return [];
      let c = r - 1,
        d = oU(l.flipInfo);
      (d.flip_params.page_num = String(c)),
        u && c > 0 && ((d.sub_module_id = ""), (d.flip_params.flip_context = `offset=${36 * c}`));
      let p = oj(ox({}, Object.fromEntries(Object.entries(s).filter((e) => "string" == typeof e[1]))), {
        page_id: "scms_shake",
        page_type: "scms_shake",
        source_key: "",
        tag_id: "",
        tag_type: "",
        new_mark_label_enabled: "1",
      });
      return (
        null !=
        (i =
          null ==
          (a = (yield this.fetch.post(
            oT,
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
              schema: ow,
              successStatus: [200],
              cache: {
                cacheKey: `charts:tencent:tab:${o}:${n}:${r}`,
                ttl: 300000,
              },
            },
          )).data)
            ? void 0
            : a.items)
          ? i
          : []
      )
        .map((t) => oR(t, e))
        .filter((e) => null !== e);
    }).call(this);
  }
  fetchChart(e, t, n) {
    return oP(function* () {
      var r, i;
      let a,
        o,
        l = oD(e),
        s =
          ((r = l.key),
          (a = oZ[r]),
          (o = String(null != t ? t : "").trim()),
          null != (i = a.find((e) => e.value === o)) ? i : a[0]),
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
    oS(this, "logger", new iB("腾讯视频")),
      oS(
        this,
        "fetch",
        new eD({
          headers: oI,
        }),
      );
  }
}
function oL(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function oK(e, t) {
  var n;
  return ((n = function* () {
    var n;
    let r = oD(e.channel),
      i = new oJ();
    return aa(yield i.fetchChart(r.key, null != (n = e.chart) ? n : "", e.page), t);
  }),
  function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, i) {
      var a = n.apply(e, t);
      function o(e) {
        oL(a, r, i, o, l, "next", e);
      }
      function l(e) {
        oL(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  })();
}
oN.map((e) => ({
  title: e.title,
  value: e.key,
}));
let oB = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15,
    21,
  ],
  oq = Array.from(
    {
      length: 64,
    },
    (e, t) => Math.floor(0x100000000 * Math.abs(Math.sin(t + 1))) >>> 0,
  );
function oW(e) {
  let t = "";
  for (let n = 0; n < 4; n += 1) t += ((e >>> (8 * n)) & 0xff).toString(16).padStart(2, "0");
  return t;
}
let oV = i_({
    uiType: io().optional(),
    text: i_({
      title: rL().optional(),
    }).optional(),
  }),
  oH = i_({
    title: rL().optional().default(""),
    subtitle: rL().optional().default(""),
    desc: rL().optional().default(""),
    summary: rL().optional().default(""),
    img: rL().optional().default(""),
    hImg: rL().optional().default(""),
    tags: iv(oV).optional().default([]),
    trackShow: i_({
      id: rL().optional(),
    }).optional(),
    action: i_({
      type: rL().optional(),
      value: rL().optional(),
    }).optional(),
    topLeftMark: i_({
      text: i_({
        title: rL().optional(),
      }).optional(),
    }).optional(),
  }),
  oG = i_({
    id: ik([io(), rL()]).optional(),
    level: io().optional(),
    data: oH.optional(),
  }),
  oX = i_({
    subIndex: io().optional(),
    level: io().optional(),
    index: io().optional(),
    pageId: io().optional(),
    id: io().optional(),
    scene: rL().optional(),
    spmA: rL().optional(),
    spmB: rL().optional(),
    spmC: rL().optional(),
    pageName: rL().optional(),
  }),
  oY = i_({
    more: ic().optional(),
    typeName: rL().optional(),
    data: i_({
      session: oX.optional(),
    }).optional(),
    nodes: iv(oG).optional().default([]),
  }),
  oQ = i_({
    more: ic().optional(),
    data: i_({
      session: oX.optional(),
    }).optional(),
    nodes: iv(ip()).optional().default([]),
  }),
  o0 = i_({
    ret: iv(rL()).optional().default([]),
    data: i_({
      2019041100: i_({
        data: oQ.optional(),
      }).optional(),
    }).optional(),
  });
function o1(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function o2(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        o1(a, r, i, o, l, "next", e);
      }
      function l(e) {
        o1(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function o3(e, t, n) {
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
function o4(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        o3(e, t, n[t]);
      });
  }
  return e;
}
let o5 = "24679788",
  o9 = "charts:youku:mtop-cookie:v1",
  o6 = {
    Accept: "application/json",
    "Accept-Language": "zh-CN,zh;q=0.9",
    Origin: "https://www.youku.com",
    Referer: "https://www.youku.com/",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
  },
  o8 = JSON.stringify({
    device: "pcweb",
    os: "pcweb",
    ver: "1.0.0.0",
    guid: "1590141704165YXe",
    appPackageKey: "com.youku.pcweb",
    appkey: o5,
  }),
  o7 = [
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
  le = o7[1],
  lt = new Map(o7.map((e) => [e.key, e]));
function ln(e) {
  var t;
  let n = String(null != e ? e : "").trim();
  return null != (t = lt.get(n)) ? t : le;
}
let lr = {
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
function li(e) {
  let t = null == e ? void 0 : e.trim();
  if (t) return t.startsWith("//") ? `https:${t}` : t.startsWith("http://") ? `https://${t.slice(7)}` : t;
}
class la {
  loadCachedCookie() {
    return o2(function* () {
      if (this.fetch.getCookie("_m_h5_tk")) return;
      let e = yield iK.getJson(o9);
      (null == e ? void 0 : e._m_h5_tk) &&
        this.fetch.setCookie(
          o4(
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
    return o2(function* () {
      let t = (function (e) {
        if (!e) return null;
        let t = e["set-cookie"] || e["Set-Cookie"] || "";
        if (!t) return null;
        let n = /(?:^|[,\s;])_m_h5_tk=([^;\s,]+)/.exec(t);
        if (!(null == n ? void 0 : n[1])) return null;
        let r = /(?:^|[,\s;])_m_h5_tk_enc=([^;\s,]+)/.exec(t);
        return o4(
          {
            _m_h5_tk: n[1],
          },
          (null == r ? void 0 : r[1])
            ? {
                _m_h5_tk_enc: r[1],
              }
            : {},
        );
      })(e);
      t &&
        this.fetch.setCookie(
          o4(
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
      let r = this.fetch.getCookie("_m_h5_tk_enc");
      return (
        yield iK.setJson(
          o9,
          o4(
            {
              _m_h5_tk: n,
            },
            r
              ? {
                  _m_h5_tk_enc: r,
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
    return o2(function* () {
      var t;
      yield this.loadCachedCookie();
      let n = () =>
          o2(function* () {
            var t, n, r, i, a;
            let o = String(Date.now()),
              l =
                ((a =
                  (n = this.fetch.getCookie("_m_h5_tk")) &&
                  null != (r = null == (i = n.split("_")[0]) ? void 0 : i.trim())
                    ? r
                    : ""),
                (function (e) {
                  let t = new TextEncoder().encode(e),
                    n = 8 * t.length,
                    r = (((t.length + 8) >> 6) + 1) * 64,
                    i = new Uint8Array(r);
                  i.set(t), (i[t.length] = 0x80);
                  let a = new DataView(i.buffer);
                  a.setUint32(r - 8, n >>> 0, !0), a.setUint32(r - 4, Math.floor(n / 0x100000000) >>> 0, !0);
                  let o = 0x67452301,
                    l = 0xefcdab89,
                    s = 0x98badcfe,
                    u = 0x10325476,
                    c = new Uint32Array(16);
                  for (let e = 0; e < r; e += 64) {
                    for (let t = 0; t < 16; t += 1) c[t] = a.getUint32(e + 4 * t, !0);
                    let t = o,
                      n = l,
                      r = s,
                      i = u;
                    for (let e = 0; e < 64; e += 1) {
                      let a, o;
                      e < 16
                        ? ((a = (n & r) | (~n & i)), (o = e))
                        : e < 32
                          ? ((a = (i & n) | (~i & r)), (o = (5 * e + 1) % 16))
                          : e < 48
                            ? ((a = n ^ r ^ i), (o = (3 * e + 5) % 16))
                            : ((a = r ^ (n | ~i)), (o = (7 * e) % 16));
                      let l = (t + a + oq[e] + c[o]) >>> 0,
                        s = oB[e],
                        u = ((l << s) | (l >>> (32 - s))) >>> 0;
                      (t = i), (i = r), (r = n), (n = (n + u) >>> 0);
                    }
                    (o = (o + t) >>> 0), (l = (l + n) >>> 0), (s = (s + r) >>> 0), (u = (u + i) >>> 0);
                  }
                  return `${oW(o)}${oW(l)}${oW(s)}${oW(u)}`;
                })(`${a}&${o}&${o5}&${e}`)),
              s = yield this.fetch.get("https://acs.youku.com/h5/mtop.youku.columbus.gateway.new.execute/1.0/", {
                params: {
                  jsv: "2.6.1",
                  appKey: o5,
                  t: o,
                  sign: l,
                  api: "mtop.youku.columbus.gateway.new.execute",
                  v: "1.0",
                  dataType: "json",
                  type: "originaljson",
                  data: e,
                },
                schema: o0,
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
        r = yield n();
      return (null == (t = r.data.ret) ? void 0 : t.length) && t.some((e) => e.includes("FAIL_SYS_TOKEN")) && r.updated
        ? (yield n()).data
        : r.data;
    }).call(this);
  }
  fetchChart(e, t, n) {
    return o2(function* () {
      var r, i, a, o, l, s;
      let u,
        c,
        d,
        p = ln(e),
        f = Number(
          ((l = p.key),
          (c = lr[l]),
          (d = String(null != t ? t : "").trim()),
          null != (s = c.find((e) => e.value === d)) ? s : c[0]).value,
        );
      if (!Number.isSafeInteger(f) || f <= 0) return [];
      let h = `charts:youku:billboard:${p.key}:${f}:${n}`,
        m = yield iK.getJson(h);
      if (m) return m;
      if (n > 1) {
        let e = `charts:youku:session:${f}:${n}`,
          t = yield iK.getJson(e);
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
        appKey: o5,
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
          system_info: o8,
        }),
        g = (function (e, t) {
          var n, r, i;
          let a = null == (i = e.data) || null == (r = i["2019041100"]) ? void 0 : r.data;
          if (!a) return null;
          if (t > 1) {
            let e = oY.safeParse(a);
            return e.success ? e.data : null;
          }
          let o = [...(null != (n = a.nodes) ? n : [])];
          for (; o.length > 0; ) {
            let e = o.shift();
            if (e && "object" == typeof e) {
              if ("KU_FLIX_V_GRID_BILLOARD_COMPONENT" === e.typeName) {
                let t = oY.safeParse(e);
                return t.success ? t.data : null;
              }
              if (Array.isArray(e.nodes)) for (let t of e.nodes) o.push(t);
            }
          }
          return null;
        })(yield this.executeGateway(y), n),
        _ = null != (r = null == g ? void 0 : g.nodes) ? r : [],
        b = `charts:youku:session:${f}:${n + 1}`;
      (null == g ? void 0 : g.more) === !1 || 0 === _.length
        ? yield iK.setJson(
            b,
            {
              ended: !0,
            },
            {
              ttl: 300000,
            },
          )
        : (null == g || null == (a = g.data) ? void 0 : a.session) &&
          (yield iK.setJson(
            b,
            {
              ended: !1,
              session: g.data.session,
            },
            {
              ttl: 300000,
            },
          ));
      let k = n > 1 ? (null != (i = null == u ? void 0 : u.subIndex) ? i : (n - 1) * 20) : 0,
        w = [];
      for (let e = 0; e < _.length; e += 1) {
        let t = (function (e, t, n) {
          var r, i, a, o;
          let l = e.data;
          if (!l) return null;
          let s = (
              (null == (r = l.action) ? void 0 : r.value) ||
              (null == (i = l.trackShow) ? void 0 : i.id) ||
              ""
            ).trim(),
            u = l.title.trim();
          if (!s || !u) return null;
          let { updateStatus: c, genreTitle: d } = (function (e) {
              let t, n, r;
              for (let o of null != e ? e : []) {
                var i, a;
                let e = null == (a = o.text) || null == (i = a.title) ? void 0 : i.trim();
                e &&
                  (1 !== o.uiType || t
                    ? 2 !== o.uiType || n
                      ? (11 !== o.uiType && 12 !== o.uiType) || r || (r = e)
                      : (n = e
                          .split(/[·/]/)
                          .map((e) => e.trim())
                          .filter(Boolean)
                          .slice(0, 3)
                          .join(" / "))
                    : (t = e));
              }
              return o4(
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
                r
                  ? {
                      badge: r,
                    }
                  : {},
              );
            })(l.tags),
            p = n.mediaType;
          !p && c && /[集期话]/.test(c) && (p = "tv");
          let f = l.desc.trim() || void 0,
            h = l.subtitle.trim() || f || d || void 0,
            m = li(l.img),
            v = li(l.hImg);
          return o4(
            ((a = o4(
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
          (yield iK.setJson(h, w, {
            ttl: 300000,
          })),
        w
      );
    }).call(this);
  }
  constructor() {
    o3(
      this,
      "fetch",
      new eD({
        headers: o6,
      }),
    );
  }
}
function lo(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function ll(e, t) {
  var n;
  return ((n = function* () {
    var n;
    let r = ln(e.channel),
      i = new la();
    return aa(yield i.fetchChart(r.key, null != (n = e.chart) ? n : "", e.page), t);
  }),
  function () {
    var e = this,
      t = arguments;
    return new Promise(function (r, i) {
      var a = n.apply(e, t);
      function o(e) {
        lo(a, r, i, o, l, "next", e);
      }
      function l(e) {
        lo(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  })();
}
function ls(e, t, n, r, i, a, o) {
  try {
    var l = e[a](o),
      s = l.value;
  } catch (e) {
    n(e);
    return;
  }
  l.done ? t(s) : Promise.resolve(s).then(r, i);
}
function lu(e) {
  return function () {
    var t = this,
      n = arguments;
    return new Promise(function (r, i) {
      var a = e.apply(t, n);
      function o(e) {
        ls(a, r, i, o, l, "next", e);
      }
      function l(e) {
        ls(a, r, i, o, l, "throw", e);
      }
      o(void 0);
    });
  };
}
function lc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        var r;
        (r = n[t]),
          t in e
            ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = r);
      });
  }
  return e;
}
function ld(e, t) {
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
function lp(e, t) {
  let n = [];
  for (let r of e)
    for (let e of t[r.key])
      n.push({
        title: `${r.title} · ${e.title}`,
        value: `${r.key}|${e.value}`,
      });
  return n;
}
function lf(e) {
  let t = String(null != e ? e : "").trim(),
    n = t.indexOf("|");
  return n < 0
    ? {}
    : {
        channel: t.slice(0, n),
        chart: t.slice(n + 1),
      };
}
o7.map((e) => ({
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
    requiredVersion: "0.0.1",
    i18n: {
      "zh-Hant": {
        热门榜单: "熱門榜單",
        豆瓣榜单: "豆瓣榜單",
        本周趋势: "本週趨勢",
        本周热门: "本週熱門",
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
        本周趋势: "Trending",
        本周热门: "This Week",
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
        id: "trending",
        title: "本周趋势",
        subtitle: "TMDB 每日/每周热门趋势榜",
        functionName: "loadTrending",
        cacheDuration: 1800,
        params: [
          {
            name: "time_window",
            title: "时间范围",
            type: "enumeration",
            value: "week",
            enumOptions: [
              {
                title: "本周",
                value: "week",
              },
              {
                title: "今日",
                value: "day",
              },
            ],
          },
        ],
      },
      {
        id: "top-rated",
        title: "综合高分",
        subtitle: "TMDB 高分与豆瓣高分、Top250 综合",
        functionName: "loadTopRated",
        cacheDuration: 1800,
        params: [],
      },
      {
        id: "anime-charts",
        title: "动漫热榜",
        subtitle: "B站国创/番剧、腾讯、爱奇艺、优酷多平台动漫热门聚合",
        functionName: "loadAnimeCharts",
        cacheDuration: 1800,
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
            enumOptions: aJ,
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
            enumOptions: lp(oN, oZ),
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
            enumOptions: lp(aG, a0),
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
            enumOptions: lp(o7, lr),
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
            enumOptions: lp(ol, od),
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
            enumOptions: lp(a_, aO),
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
    lu(function* () {
      var t;
      let n = as(e.page);
      return (
        (t = ld(lc({}, e), {
          page: n,
        })),
        aU(function* () {
          var e, n;
          let r = al(t),
            i = ((e = t.chart), null != (n = aZ.get(String(null != e ? e : "").trim())) ? n : aD[0]),
            a = new aF();
          return aa(
            (yield a.fetchTagChart(i.type, i.tag, t.page)).map((e) => {
              var t;
              return {
                platform: "douban",
                nativeId: e.id,
                title: e.title,
                subtitle: e.subtitle,
                description: e.description,
                mediaType: "movie" === i.type ? "movie" : "tv",
                rating: e.rating,
                posterUrl: null != (t = e.posterPath) ? t : e.coverUrl,
              };
            }),
            r,
          );
        })()
      );
    })()),
  (loadTrending = (e) =>
    lu(function* () {
      var t;
      let n = al(e),
        r = (null == e ? void 0 : e.time_window) === "day" ? "day" : "week",
        i = `${new Date().getFullYear()}-01-01`,
        [a, o, l] = yield Promise.all([
          ((t = n.language),
          iH(function* () {
            let e = `charts:tmdb:trending:${r}:${t}`,
              n = yield iK.getJson(e);
            if (n) return n;
            let i = yield Widget.tmdb.get(`trending/all/${r}`, {
                params: {
                  language: t,
                },
              }),
              a = i1.safeParse(i);
            if (!a.success) return [];
            let o = [];
            for (let e of a.data.results) {
              var l, s, u, c, d;
              let t = null == (u = null != (l = e.title) ? l : e.name) ? void 0 : u.trim();
              if (!t || !(e.poster_path || e.backdrop_path)) continue;
              let n = ae(e.vote_average),
                r = null == (c = null != (s = e.release_date) ? s : e.first_air_date) ? void 0 : c.trim();
              o.push(
                iG(
                  {
                    id: e.id,
                    type: "tmdb",
                    mediaType: e.media_type,
                    title: t,
                  },
                  e.poster_path
                    ? {
                        posterPath: e.poster_path,
                      }
                    : {},
                  e.backdrop_path
                    ? {
                        backdropPath: e.backdrop_path,
                      }
                    : {},
                  r
                    ? {
                        releaseDate: r,
                      }
                    : {},
                  void 0 !== n
                    ? {
                        rating: n,
                      }
                    : {},
                  (null == (d = e.overview) ? void 0 : d.trim())
                    ? {
                        description: e.overview.trim(),
                      }
                    : {},
                ),
              );
            }
            return (
              iK.setJson(e, o, {
                ttl: 86400000,
              }),
              o
            );
          })()).catch(() => []),
          i5("movie", n.language, {
            dateFrom: i,
          }).catch(() => []),
          i5("tv", n.language, {
            dateFrom: i,
          }).catch(() => []),
        ]),
        s = new Set(),
        u = (e) => {
          let t = "tmdb" === e.type ? `tmdb:${e.mediaType}:${e.id}` : `${e.type}:${e.id}`;
          return s.has(t) ? null : (s.add(t), e);
        },
        c = a.map(u).filter((e) => null !== e),
        d = [...o, ...l].map(u).filter((e) => null !== e),
        p = [],
        f = 0,
        h = 0;
      for (; p.length < 40 && (f < c.length || h < d.length); )
        f < c.length && p.push(c[f++]), h < d.length && p.push(d[h++]);
      let m = new Date().getFullYear();
      return p
        .filter((e) => {
          var t;
          if (!e.releaseDate) return !0;
          let n = Number(null == (t = /^(\d{4})/.exec(e.releaseDate)) ? void 0 : t[1]);
          return !Number.isSafeInteger(n) || n >= m;
        })
        .slice(0, 20)
        .map((e) => {
          var t;
          return ld(lc({}, e), {
            backdropPath: null != (t = e.backdropPath) ? t : e.posterPath,
          });
        });
    })()),
  (loadTopRated = (e) =>
    lu(function* () {
      let t = al(e),
        [n, r, i, a] = yield Promise.all([
          i4("movie", t.language).catch(() => []),
          i4("tv", t.language).catch(() => []),
          i5("movie", t.language, {
            sortBy: "vote_average.desc",
            minVoteCount: 200,
          }).catch(() => []),
          i5("tv", t.language, {
            sortBy: "vote_average.desc",
            minVoteCount: 100,
          }).catch(() => []),
        ]),
        o = (e, t) => {
          let n = [];
          for (let r = 0; r < Math.max(e.length, t.length); r++)
            r < e.length && n.push(e[r]), r < t.length && n.push(t[r]);
          return n;
        },
        l = o(n, r),
        s = o(i, a),
        u = new Set(),
        c = (e) => {
          let t = "tmdb" === e.type ? `tmdb:${e.mediaType}:${e.id}` : `${e.type}:${e.id}`;
          return u.has(t) ? null : (u.add(t), e);
        },
        d = l.map(c).filter((e) => null !== e),
        p = s.map(c).filter((e) => null !== e),
        f = [],
        h = 0,
        m = 0;
      for (; f.length < 40 && (h < d.length || m < p.length); )
        h < d.length && f.push(d[h++]), m < p.length && f.push(p[m++]);
      return f.map((e) => {
        var t;
        return ld(lc({}, e), {
          backdropPath: null != (t = e.backdropPath) ? t : e.posterPath,
        });
      });
    })()),
  (loadDoubanTop250 = (e) =>
    lu(function* () {
      var t;
      let n = as(e.page);
      return (
        (t = ld(lc({}, e), {
          page: n,
        })),
        aU(function* () {
          let e = al(t),
            n = new aF();
          return aa(
            (yield n.fetchTop250(t.page)).map((e) => {
              var t;
              return {
                platform: "douban",
                nativeId: e.id,
                title: e.title,
                subtitle: e.subtitle,
                description: e.description,
                mediaType: "movie",
                rating: e.rating,
                posterUrl: null != (t = e.posterPath) ? t : e.coverUrl,
              };
            }),
            e,
          );
        })()
      );
    })()),
  (loadTencentCharts = (e) =>
    lu(function* () {
      let t = al(e),
        n = as(e.page),
        { channel: r, chart: i } = lf(e.chart);
      return oK(
        {
          channel: r,
          chart: i,
          page: n,
        },
        t,
      );
    })()),
  (loadIqiyiCharts = (e) =>
    lu(function* () {
      let t = al(e),
        n = as(e.page),
        { channel: r, chart: i } = lf(e.chart);
      return a4(
        {
          channel: r,
          chart: i,
          page: n,
        },
        t,
      );
    })()),
  (loadYoukuCharts = (e) =>
    lu(function* () {
      let t = al(e),
        n = as(e.page),
        { channel: r, chart: i } = lf(e.chart);
      return ll(
        {
          channel: r,
          chart: i,
          page: n,
        },
        t,
      );
    })()),
  (loadMgtvCharts = (e) =>
    lu(function* () {
      var t, n;
      let r = al(e),
        i = as(e.page),
        { channel: a, chart: o } = lf(e.chart);
      return (
        (t = {
          channel: a,
          chart: o,
          page: i,
        }),
        ((n = function* () {
          var e;
          let n = oc(t.channel),
            i = new oh();
          return aa(yield i.fetchChart(n.key, null != (e = t.chart) ? e : "", t.page), r);
        }),
        function () {
          var e = this,
            t = arguments;
          return new Promise(function (r, i) {
            var a = n.apply(e, t);
            function o(e) {
              om(a, r, i, o, l, "next", e);
            }
            function l(e) {
              om(a, r, i, o, l, "throw", e);
            }
            o(void 0);
          });
        })()
      );
    })()),
  (loadBilibiliCharts = (e) =>
    lu(function* () {
      let t = al(e),
        n = as(e.page),
        { channel: r, chart: i } = lf(e.chart);
      return aT(
        {
          channel: r,
          chart: i,
          page: n,
        },
        t,
      );
    })()),
  (loadAnimeCharts = (e) =>
    lu(function* () {
      let t = al(e),
        n = as(e.page),
        r = yield Promise.all([
          aT(
            {
              channel: "guochuang",
              chart: "rank:3",
              page: n,
            },
            t,
          ).catch(() => []),
          oK(
            {
              channel: "cartoon",
              chart: "hot_rank:HotPlay",
              page: n,
            },
            t,
          ).catch(() => []),
          a4(
            {
              channel: "cartoon",
              chart: "0",
              page: n,
            },
            t,
          ).catch(() => []),
          ll(
            {
              channel: "cartoon",
              chart: "6942",
              page: n,
            },
            t,
          ).catch(() => []),
          aT(
            {
              channel: "bangumi",
              chart: "rank:3",
              page: n,
            },
            t,
          ).catch(() => []),
        ]),
        i = new Set(),
        a = (e) => {
          let t = "tmdb" === e.type ? `tmdb:${e.mediaType}:${e.id}` : `${e.type}:${e.id}`;
          return i.has(t) ? null : (i.add(t), e);
        },
        o = r.map((e) => e.map(a).filter((e) => null !== e)).filter((e) => e.length > 0),
        l = [],
        s = !1;
      for (; l.length < 30 && !s; )
        for (let e of ((s = !0), o)) if (e.length > 0 && (l.push(e.shift()), (s = !1), l.length >= 30)) break;
      return l.map((e) => {
        var t;
        return ld(lc({}, e), {
          backdropPath: null != (t = e.backdropPath) ? t : e.posterPath,
        });
      });
    })()),
  (loadCarouselVideos = (e) =>
    lu(function* () {
      let t = al(e),
        n = new aF(),
        [r, i] = yield Promise.all([n.fetchTagChart("movie", "热门", 1), n.fetchTagChart("movie", "最新", 1)]),
        a = new Set(),
        o = [];
      for (let e of [...r, ...i]) {
        let t = e.title.trim();
        a.has(t) || (a.add(t), o.push(e));
      }
      let l = o.map((e) => {
        var t;
        return {
          platform: "douban",
          nativeId: e.id,
          title: e.title,
          subtitle: e.subtitle,
          mediaType: "movie",
          rating: e.rating,
          posterUrl: null != (t = e.posterPath) ? t : e.coverUrl,
        };
      });
      return (yield aa(
        l,
        ld(lc({}, t), {
          skipUnmatched: !1,
        }),
      ))
        .sort((e, t) => {
          var n, r;
          return (null != (n = t.rating) ? n : 0) - (null != (r = e.rating) ? r : 0);
        })
        .slice(0, 20)
        .map((e) => {
          var t;
          return ld(lc({}, e), {
            backdropPath: null != (t = e.backdropPath) ? t : e.posterPath,
          });
        });
    })()),
  (loadDetail = (e) =>
    lu(function* () {
      let t = yield an(function* () {
        let t = e.trim();
        if (!/^(?:tencent|youku|iqiyi|mgtv|bilibili|douban):[a-zA-Z0-9_-]+$/.test(t))
          throw Error(`无法识别的详情链接: ${e}`);
        return iK.getJson(`${ai}${t}`);
      })();
      return null != t ? t : [];
    })());
