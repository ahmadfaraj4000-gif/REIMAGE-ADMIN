var cf = { exports: {} }, zu = {};
var g0;
function lh() {
  if (g0) return zu;
  g0 = 1;
  var x = /* @__PURE__ */ Symbol.for("react.transitional.element"), G = /* @__PURE__ */ Symbol.for("react.fragment");
  function R(v, P, I) {
    var vl = null;
    if (I !== void 0 && (vl = "" + I), P.key !== void 0 && (vl = "" + P.key), "key" in P) {
      I = {};
      for (var M in P)
        M !== "key" && (I[M] = P[M]);
    } else I = P;
    return P = I.ref, {
      $$typeof: x,
      type: v,
      key: vl,
      ref: P !== void 0 ? P : null,
      props: I
    };
  }
  return zu.Fragment = G, zu.jsx = R, zu.jsxs = R, zu;
}
var S0;
function th() {
  return S0 || (S0 = 1, cf.exports = lh()), cf.exports;
}
var g = th(), ff = { exports: {} }, Eu = {}, sf = { exports: {} }, of = {};
var p0;
function ah() {
  return p0 || (p0 = 1, (function(x) {
    function G(p, m) {
      var U = p.length;
      p.push(m);
      l: for (; 0 < U; ) {
        var Z = U - 1 >>> 1, B = p[Z];
        if (0 < P(B, m))
          p[Z] = m, p[U] = B, U = Z;
        else break l;
      }
    }
    function R(p) {
      return p.length === 0 ? null : p[0];
    }
    function v(p) {
      if (p.length === 0) return null;
      var m = p[0], U = p.pop();
      if (U !== m) {
        p[0] = U;
        l: for (var Z = 0, B = p.length, s = B >>> 1; Z < s; ) {
          var E = 2 * (Z + 1) - 1, O = p[E], N = E + 1, Q = p[N];
          if (0 > P(O, U))
            N < B && 0 > P(Q, O) ? (p[Z] = Q, p[N] = U, Z = N) : (p[Z] = O, p[E] = U, Z = E);
          else if (N < B && 0 > P(Q, U))
            p[Z] = Q, p[N] = U, Z = N;
          else break l;
        }
      }
      return m;
    }
    function P(p, m) {
      var U = p.sortIndex - m.sortIndex;
      return U !== 0 ? U : p.id - m.id;
    }
    if (x.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var I = performance;
      x.unstable_now = function() {
        return I.now();
      };
    } else {
      var vl = Date, M = vl.now();
      x.unstable_now = function() {
        return vl.now() - M;
      };
    }
    var _ = [], A = [], $ = 1, C = null, sl = 3, yl = !1, jl = !1, Ol = !1, Pl = !1, Gl = typeof setTimeout == "function" ? setTimeout : null, At = typeof clearTimeout == "function" ? clearTimeout : null, Ml = typeof setImmediate < "u" ? setImmediate : null;
    function Ql(p) {
      for (var m = R(A); m !== null; ) {
        if (m.callback === null) v(A);
        else if (m.startTime <= p)
          v(A), m.sortIndex = m.expirationTime, G(_, m);
        else break;
        m = R(A);
      }
    }
    function lt(p) {
      if (Ol = !1, Ql(p), !jl)
        if (R(_) !== null)
          jl = !0, Rl || (Rl = !0, dl());
        else {
          var m = R(A);
          m !== null && at(lt, m.startTime - p);
        }
    }
    var Rl = !1, V = -1, Xl = 5, tt = -1;
    function Ht() {
      return Pl ? !0 : !(x.unstable_now() - tt < Xl);
    }
    function gl() {
      if (Pl = !1, Rl) {
        var p = x.unstable_now();
        tt = p;
        var m = !0;
        try {
          l: {
            jl = !1, Ol && (Ol = !1, At(V), V = -1), yl = !0;
            var U = sl;
            try {
              t: {
                for (Ql(p), C = R(_); C !== null && !(C.expirationTime > p && Ht()); ) {
                  var Z = C.callback;
                  if (typeof Z == "function") {
                    C.callback = null, sl = C.priorityLevel;
                    var B = Z(
                      C.expirationTime <= p
                    );
                    if (p = x.unstable_now(), typeof B == "function") {
                      C.callback = B, Ql(p), m = !0;
                      break t;
                    }
                    C === R(_) && v(_), Ql(p);
                  } else v(_);
                  C = R(_);
                }
                if (C !== null) m = !0;
                else {
                  var s = R(A);
                  s !== null && at(
                    lt,
                    s.startTime - p
                  ), m = !1;
                }
              }
              break l;
            } finally {
              C = null, sl = U, yl = !1;
            }
            m = void 0;
          }
        } finally {
          m ? dl() : Rl = !1;
        }
      }
    }
    var dl;
    if (typeof Ml == "function")
      dl = function() {
        Ml(gl);
      };
    else if (typeof MessageChannel < "u") {
      var rt = new MessageChannel(), xt = rt.port2;
      rt.port1.onmessage = gl, dl = function() {
        xt.postMessage(null);
      };
    } else
      dl = function() {
        Gl(gl, 0);
      };
    function at(p, m) {
      V = Gl(function() {
        p(x.unstable_now());
      }, m);
    }
    x.unstable_IdlePriority = 5, x.unstable_ImmediatePriority = 1, x.unstable_LowPriority = 4, x.unstable_NormalPriority = 3, x.unstable_Profiling = null, x.unstable_UserBlockingPriority = 2, x.unstable_cancelCallback = function(p) {
      p.callback = null;
    }, x.unstable_forceFrameRate = function(p) {
      0 > p || 125 < p ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Xl = 0 < p ? Math.floor(1e3 / p) : 5;
    }, x.unstable_getCurrentPriorityLevel = function() {
      return sl;
    }, x.unstable_next = function(p) {
      switch (sl) {
        case 1:
        case 2:
        case 3:
          var m = 3;
          break;
        default:
          m = sl;
      }
      var U = sl;
      sl = m;
      try {
        return p();
      } finally {
        sl = U;
      }
    }, x.unstable_requestPaint = function() {
      Pl = !0;
    }, x.unstable_runWithPriority = function(p, m) {
      switch (p) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          p = 3;
      }
      var U = sl;
      sl = p;
      try {
        return m();
      } finally {
        sl = U;
      }
    }, x.unstable_scheduleCallback = function(p, m, U) {
      var Z = x.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? Z + U : Z) : U = Z, p) {
        case 1:
          var B = -1;
          break;
        case 2:
          B = 250;
          break;
        case 5:
          B = 1073741823;
          break;
        case 4:
          B = 1e4;
          break;
        default:
          B = 5e3;
      }
      return B = U + B, p = {
        id: $++,
        callback: m,
        priorityLevel: p,
        startTime: U,
        expirationTime: B,
        sortIndex: -1
      }, U > Z ? (p.sortIndex = U, G(A, p), R(_) === null && p === R(A) && (Ol ? (At(V), V = -1) : Ol = !0, at(lt, U - Z))) : (p.sortIndex = B, G(_, p), jl || yl || (jl = !0, Rl || (Rl = !0, dl()))), p;
    }, x.unstable_shouldYield = Ht, x.unstable_wrapCallback = function(p) {
      var m = sl;
      return function() {
        var U = sl;
        sl = m;
        try {
          return p.apply(this, arguments);
        } finally {
          sl = U;
        }
      };
    };
  })(of)), of;
}
var b0;
function eh() {
  return b0 || (b0 = 1, sf.exports = ah()), sf.exports;
}
var df = { exports: {} }, Y = {};
var z0;
function uh() {
  if (z0) return Y;
  z0 = 1;
  var x = /* @__PURE__ */ Symbol.for("react.transitional.element"), G = /* @__PURE__ */ Symbol.for("react.portal"), R = /* @__PURE__ */ Symbol.for("react.fragment"), v = /* @__PURE__ */ Symbol.for("react.strict_mode"), P = /* @__PURE__ */ Symbol.for("react.profiler"), I = /* @__PURE__ */ Symbol.for("react.consumer"), vl = /* @__PURE__ */ Symbol.for("react.context"), M = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), A = /* @__PURE__ */ Symbol.for("react.memo"), $ = /* @__PURE__ */ Symbol.for("react.lazy"), C = /* @__PURE__ */ Symbol.for("react.activity"), sl = Symbol.iterator;
  function yl(s) {
    return s === null || typeof s != "object" ? null : (s = sl && s[sl] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var jl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, Ol = Object.assign, Pl = {};
  function Gl(s, E, O) {
    this.props = s, this.context = E, this.refs = Pl, this.updater = O || jl;
  }
  Gl.prototype.isReactComponent = {}, Gl.prototype.setState = function(s, E) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, E, "setState");
  }, Gl.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function At() {
  }
  At.prototype = Gl.prototype;
  function Ml(s, E, O) {
    this.props = s, this.context = E, this.refs = Pl, this.updater = O || jl;
  }
  var Ql = Ml.prototype = new At();
  Ql.constructor = Ml, Ol(Ql, Gl.prototype), Ql.isPureReactComponent = !0;
  var lt = Array.isArray;
  function Rl() {
  }
  var V = { H: null, A: null, T: null, S: null }, Xl = Object.prototype.hasOwnProperty;
  function tt(s, E, O) {
    var N = O.ref;
    return {
      $$typeof: x,
      type: s,
      key: E,
      ref: N !== void 0 ? N : null,
      props: O
    };
  }
  function Ht(s, E) {
    return tt(s.type, E, s.props);
  }
  function gl(s) {
    return typeof s == "object" && s !== null && s.$$typeof === x;
  }
  function dl(s) {
    var E = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(O) {
      return E[O];
    });
  }
  var rt = /\/+/g;
  function xt(s, E) {
    return typeof s == "object" && s !== null && s.key != null ? dl("" + s.key) : E.toString(36);
  }
  function at(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(Rl, Rl) : (s.status = "pending", s.then(
          function(E) {
            s.status === "pending" && (s.status = "fulfilled", s.value = E);
          },
          function(E) {
            s.status === "pending" && (s.status = "rejected", s.reason = E);
          }
        )), s.status) {
          case "fulfilled":
            return s.value;
          case "rejected":
            throw s.reason;
        }
    }
    throw s;
  }
  function p(s, E, O, N, Q) {
    var K = typeof s;
    (K === "undefined" || K === "boolean") && (s = null);
    var el = !1;
    if (s === null) el = !0;
    else
      switch (K) {
        case "bigint":
        case "string":
        case "number":
          el = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case x:
            case G:
              el = !0;
              break;
            case $:
              return el = s._init, p(
                el(s._payload),
                E,
                O,
                N,
                Q
              );
          }
      }
    if (el)
      return Q = Q(s), el = N === "" ? "." + xt(s, 0) : N, lt(Q) ? (O = "", el != null && (O = el.replace(rt, "$&/") + "/"), p(Q, E, O, "", function(Me) {
        return Me;
      })) : Q != null && (gl(Q) && (Q = Ht(
        Q,
        O + (Q.key == null || s && s.key === Q.key ? "" : ("" + Q.key).replace(
          rt,
          "$&/"
        ) + "/") + el
      )), E.push(Q)), 1;
    el = 0;
    var Ll = N === "" ? "." : N + ":";
    if (lt(s))
      for (var bl = 0; bl < s.length; bl++)
        N = s[bl], K = Ll + xt(N, bl), el += p(
          N,
          E,
          O,
          K,
          Q
        );
    else if (bl = yl(s), typeof bl == "function")
      for (s = bl.call(s), bl = 0; !(N = s.next()).done; )
        N = N.value, K = Ll + xt(N, bl++), el += p(
          N,
          E,
          O,
          K,
          Q
        );
    else if (K === "object") {
      if (typeof s.then == "function")
        return p(
          at(s),
          E,
          O,
          N,
          Q
        );
      throw E = String(s), Error(
        "Objects are not valid as a React child (found: " + (E === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : E) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return el;
  }
  function m(s, E, O) {
    if (s == null) return s;
    var N = [], Q = 0;
    return p(s, N, "", "", function(K) {
      return E.call(O, K, Q++);
    }), N;
  }
  function U(s) {
    if (s._status === -1) {
      var E = s._result;
      E = E(), E.then(
        function(O) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = O);
        },
        function(O) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = O);
        }
      ), s._status === -1 && (s._status = 0, s._result = E);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var Z = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var E = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(E)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  }, B = {
    map: m,
    forEach: function(s, E, O) {
      m(
        s,
        function() {
          E.apply(this, arguments);
        },
        O
      );
    },
    count: function(s) {
      var E = 0;
      return m(s, function() {
        E++;
      }), E;
    },
    toArray: function(s) {
      return m(s, function(E) {
        return E;
      }) || [];
    },
    only: function(s) {
      if (!gl(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return Y.Activity = C, Y.Children = B, Y.Component = Gl, Y.Fragment = R, Y.Profiler = P, Y.PureComponent = Ml, Y.StrictMode = v, Y.Suspense = _, Y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, Y.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return V.H.useMemoCache(s);
    }
  }, Y.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, Y.cacheSignal = function() {
    return null;
  }, Y.cloneElement = function(s, E, O) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var N = Ol({}, s.props), Q = s.key;
    if (E != null)
      for (K in E.key !== void 0 && (Q = "" + E.key), E)
        !Xl.call(E, K) || K === "key" || K === "__self" || K === "__source" || K === "ref" && E.ref === void 0 || (N[K] = E[K]);
    var K = arguments.length - 2;
    if (K === 1) N.children = O;
    else if (1 < K) {
      for (var el = Array(K), Ll = 0; Ll < K; Ll++)
        el[Ll] = arguments[Ll + 2];
      N.children = el;
    }
    return tt(s.type, Q, N);
  }, Y.createContext = function(s) {
    return s = {
      $$typeof: vl,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: I,
      _context: s
    }, s;
  }, Y.createElement = function(s, E, O) {
    var N, Q = {}, K = null;
    if (E != null)
      for (N in E.key !== void 0 && (K = "" + E.key), E)
        Xl.call(E, N) && N !== "key" && N !== "__self" && N !== "__source" && (Q[N] = E[N]);
    var el = arguments.length - 2;
    if (el === 1) Q.children = O;
    else if (1 < el) {
      for (var Ll = Array(el), bl = 0; bl < el; bl++)
        Ll[bl] = arguments[bl + 2];
      Q.children = Ll;
    }
    if (s && s.defaultProps)
      for (N in el = s.defaultProps, el)
        Q[N] === void 0 && (Q[N] = el[N]);
    return tt(s, K, Q);
  }, Y.createRef = function() {
    return { current: null };
  }, Y.forwardRef = function(s) {
    return { $$typeof: M, render: s };
  }, Y.isValidElement = gl, Y.lazy = function(s) {
    return {
      $$typeof: $,
      _payload: { _status: -1, _result: s },
      _init: U
    };
  }, Y.memo = function(s, E) {
    return {
      $$typeof: A,
      type: s,
      compare: E === void 0 ? null : E
    };
  }, Y.startTransition = function(s) {
    var E = V.T, O = {};
    V.T = O;
    try {
      var N = s(), Q = V.S;
      Q !== null && Q(O, N), typeof N == "object" && N !== null && typeof N.then == "function" && N.then(Rl, Z);
    } catch (K) {
      Z(K);
    } finally {
      E !== null && O.types !== null && (E.types = O.types), V.T = E;
    }
  }, Y.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, Y.use = function(s) {
    return V.H.use(s);
  }, Y.useActionState = function(s, E, O) {
    return V.H.useActionState(s, E, O);
  }, Y.useCallback = function(s, E) {
    return V.H.useCallback(s, E);
  }, Y.useContext = function(s) {
    return V.H.useContext(s);
  }, Y.useDebugValue = function() {
  }, Y.useDeferredValue = function(s, E) {
    return V.H.useDeferredValue(s, E);
  }, Y.useEffect = function(s, E) {
    return V.H.useEffect(s, E);
  }, Y.useEffectEvent = function(s) {
    return V.H.useEffectEvent(s);
  }, Y.useId = function() {
    return V.H.useId();
  }, Y.useImperativeHandle = function(s, E, O) {
    return V.H.useImperativeHandle(s, E, O);
  }, Y.useInsertionEffect = function(s, E) {
    return V.H.useInsertionEffect(s, E);
  }, Y.useLayoutEffect = function(s, E) {
    return V.H.useLayoutEffect(s, E);
  }, Y.useMemo = function(s, E) {
    return V.H.useMemo(s, E);
  }, Y.useOptimistic = function(s, E) {
    return V.H.useOptimistic(s, E);
  }, Y.useReducer = function(s, E, O) {
    return V.H.useReducer(s, E, O);
  }, Y.useRef = function(s) {
    return V.H.useRef(s);
  }, Y.useState = function(s) {
    return V.H.useState(s);
  }, Y.useSyncExternalStore = function(s, E, O) {
    return V.H.useSyncExternalStore(
      s,
      E,
      O
    );
  }, Y.useTransition = function() {
    return V.H.useTransition();
  }, Y.version = "19.2.3", Y;
}
var E0;
function hf() {
  return E0 || (E0 = 1, df.exports = uh()), df.exports;
}
var mf = { exports: {} }, Zl = {};
var T0;
function nh() {
  if (T0) return Zl;
  T0 = 1;
  var x = hf();
  function G(_) {
    var A = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      A += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var $ = 2; $ < arguments.length; $++)
        A += "&args[]=" + encodeURIComponent(arguments[$]);
    }
    return "Minified React error #" + _ + "; visit " + A + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function R() {
  }
  var v = {
    d: {
      f: R,
      r: function() {
        throw Error(G(522));
      },
      D: R,
      C: R,
      L: R,
      m: R,
      X: R,
      S: R,
      M: R
    },
    p: 0,
    findDOMNode: null
  }, P = /* @__PURE__ */ Symbol.for("react.portal");
  function I(_, A, $) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: P,
      key: C == null ? null : "" + C,
      children: _,
      containerInfo: A,
      implementation: $
    };
  }
  var vl = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(_, A) {
    if (_ === "font") return "";
    if (typeof A == "string")
      return A === "use-credentials" ? A : "";
  }
  return Zl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = v, Zl.createPortal = function(_, A) {
    var $ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!A || A.nodeType !== 1 && A.nodeType !== 9 && A.nodeType !== 11)
      throw Error(G(299));
    return I(_, A, null, $);
  }, Zl.flushSync = function(_) {
    var A = vl.T, $ = v.p;
    try {
      if (vl.T = null, v.p = 2, _) return _();
    } finally {
      vl.T = A, v.p = $, v.d.f();
    }
  }, Zl.preconnect = function(_, A) {
    typeof _ == "string" && (A ? (A = A.crossOrigin, A = typeof A == "string" ? A === "use-credentials" ? A : "" : void 0) : A = null, v.d.C(_, A));
  }, Zl.prefetchDNS = function(_) {
    typeof _ == "string" && v.d.D(_);
  }, Zl.preinit = function(_, A) {
    if (typeof _ == "string" && A && typeof A.as == "string") {
      var $ = A.as, C = M($, A.crossOrigin), sl = typeof A.integrity == "string" ? A.integrity : void 0, yl = typeof A.fetchPriority == "string" ? A.fetchPriority : void 0;
      $ === "style" ? v.d.S(
        _,
        typeof A.precedence == "string" ? A.precedence : void 0,
        {
          crossOrigin: C,
          integrity: sl,
          fetchPriority: yl
        }
      ) : $ === "script" && v.d.X(_, {
        crossOrigin: C,
        integrity: sl,
        fetchPriority: yl,
        nonce: typeof A.nonce == "string" ? A.nonce : void 0
      });
    }
  }, Zl.preinitModule = function(_, A) {
    if (typeof _ == "string")
      if (typeof A == "object" && A !== null) {
        if (A.as == null || A.as === "script") {
          var $ = M(
            A.as,
            A.crossOrigin
          );
          v.d.M(_, {
            crossOrigin: $,
            integrity: typeof A.integrity == "string" ? A.integrity : void 0,
            nonce: typeof A.nonce == "string" ? A.nonce : void 0
          });
        }
      } else A == null && v.d.M(_);
  }, Zl.preload = function(_, A) {
    if (typeof _ == "string" && typeof A == "object" && A !== null && typeof A.as == "string") {
      var $ = A.as, C = M($, A.crossOrigin);
      v.d.L(_, $, {
        crossOrigin: C,
        integrity: typeof A.integrity == "string" ? A.integrity : void 0,
        nonce: typeof A.nonce == "string" ? A.nonce : void 0,
        type: typeof A.type == "string" ? A.type : void 0,
        fetchPriority: typeof A.fetchPriority == "string" ? A.fetchPriority : void 0,
        referrerPolicy: typeof A.referrerPolicy == "string" ? A.referrerPolicy : void 0,
        imageSrcSet: typeof A.imageSrcSet == "string" ? A.imageSrcSet : void 0,
        imageSizes: typeof A.imageSizes == "string" ? A.imageSizes : void 0,
        media: typeof A.media == "string" ? A.media : void 0
      });
    }
  }, Zl.preloadModule = function(_, A) {
    if (typeof _ == "string")
      if (A) {
        var $ = M(A.as, A.crossOrigin);
        v.d.m(_, {
          as: typeof A.as == "string" && A.as !== "script" ? A.as : void 0,
          crossOrigin: $,
          integrity: typeof A.integrity == "string" ? A.integrity : void 0
        });
      } else v.d.m(_);
  }, Zl.requestFormReset = function(_) {
    v.d.r(_);
  }, Zl.unstable_batchedUpdates = function(_, A) {
    return _(A);
  }, Zl.useFormState = function(_, A, $) {
    return vl.H.useFormState(_, A, $);
  }, Zl.useFormStatus = function() {
    return vl.H.useHostTransitionStatus();
  }, Zl.version = "19.2.3", Zl;
}
var A0;
function ih() {
  if (A0) return mf.exports;
  A0 = 1;
  function x() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x);
      } catch (G) {
        console.error(G);
      }
  }
  return x(), mf.exports = nh(), mf.exports;
}
var x0;
function ch() {
  if (x0) return Eu;
  x0 = 1;
  var x = eh(), G = hf(), R = ih();
  function v(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function P(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function I(l) {
    var t = l, a = l;
    if (l.alternate) for (; t.return; ) t = t.return;
    else {
      l = t;
      do
        t = l, (t.flags & 4098) !== 0 && (a = t.return), l = t.return;
      while (l);
    }
    return t.tag === 3 ? a : null;
  }
  function vl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function M(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _(l) {
    if (I(l) !== l)
      throw Error(v(188));
  }
  function A(l) {
    var t = l.alternate;
    if (!t) {
      if (t = I(l), t === null) throw Error(v(188));
      return t !== l ? null : l;
    }
    for (var a = l, e = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (e = u.return, e !== null) {
          a = e;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === a) return _(u), l;
          if (n === e) return _(u), t;
          n = n.sibling;
        }
        throw Error(v(188));
      }
      if (a.return !== e.return) a = u, e = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(v(189));
        }
      }
      if (a.alternate !== e) throw Error(v(190));
    }
    if (a.tag !== 3) throw Error(v(188));
    return a.stateNode.current === a ? l : t;
  }
  function $(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = $(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  var C = Object.assign, sl = /* @__PURE__ */ Symbol.for("react.element"), yl = /* @__PURE__ */ Symbol.for("react.transitional.element"), jl = /* @__PURE__ */ Symbol.for("react.portal"), Ol = /* @__PURE__ */ Symbol.for("react.fragment"), Pl = /* @__PURE__ */ Symbol.for("react.strict_mode"), Gl = /* @__PURE__ */ Symbol.for("react.profiler"), At = /* @__PURE__ */ Symbol.for("react.consumer"), Ml = /* @__PURE__ */ Symbol.for("react.context"), Ql = /* @__PURE__ */ Symbol.for("react.forward_ref"), lt = /* @__PURE__ */ Symbol.for("react.suspense"), Rl = /* @__PURE__ */ Symbol.for("react.suspense_list"), V = /* @__PURE__ */ Symbol.for("react.memo"), Xl = /* @__PURE__ */ Symbol.for("react.lazy"), tt = /* @__PURE__ */ Symbol.for("react.activity"), Ht = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), gl = Symbol.iterator;
  function dl(l) {
    return l === null || typeof l != "object" ? null : (l = gl && l[gl] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var rt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function xt(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === rt ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Ol:
        return "Fragment";
      case Gl:
        return "Profiler";
      case Pl:
        return "StrictMode";
      case lt:
        return "Suspense";
      case Rl:
        return "SuspenseList";
      case tt:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case jl:
          return "Portal";
        case Ml:
          return l.displayName || "Context";
        case At:
          return (l._context.displayName || "Context") + ".Consumer";
        case Ql:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case V:
          return t = l.displayName || null, t !== null ? t : xt(l.type) || "Memo";
        case Xl:
          t = l._payload, l = l._init;
          try {
            return xt(l(t));
          } catch {
          }
      }
    return null;
  }
  var at = Array.isArray, p = G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, m = R.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Z = [], B = -1;
  function s(l) {
    return { current: l };
  }
  function E(l) {
    0 > B || (l.current = Z[B], Z[B] = null, B--);
  }
  function O(l, t) {
    B++, Z[B] = l.current, l.current = t;
  }
  var N = s(null), Q = s(null), K = s(null), el = s(null);
  function Ll(l, t) {
    switch (O(K, t), O(Q, l), O(N, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? Qd(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = Qd(t), l = Xd(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    E(N), O(N, l);
  }
  function bl() {
    E(N), E(Q), E(K);
  }
  function Me(l) {
    l.memoizedState !== null && O(el, l);
    var t = N.current, a = Xd(t, l.type);
    t !== a && (O(Q, l), O(N, a));
  }
  function Tu(l) {
    Q.current === l && (E(N), E(Q)), el.current === l && (E(el), gu._currentValue = U);
  }
  var Zn, vf;
  function xa(l) {
    if (Zn === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Zn = t && t[1] || "", vf = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zn + l + vf;
  }
  var Ln = !1;
  function Vn(l, t) {
    if (!l || Ln) return "";
    Ln = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var e = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (S) {
                  var y = S;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (S) {
                  y = S;
                }
                l.call(T.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (S) {
                y = S;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (S) {
            if (S && y && typeof S.stack == "string")
              return [S.stack, y.stack];
          }
          return [null, null];
        }
      };
      e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        e.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        e.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = e.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), h = c.split(`
`);
        for (u = e = 0; e < f.length && !f[e].includes("DetermineComponentFrameRoot"); )
          e++;
        for (; u < h.length && !h[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (e === f.length || u === h.length)
          for (e = f.length - 1, u = h.length - 1; 1 <= e && 0 <= u && f[e] !== h[u]; )
            u--;
        for (; 1 <= e && 0 <= u; e--, u--)
          if (f[e] !== h[u]) {
            if (e !== 1 || u !== 1)
              do
                if (e--, u--, 0 > u || f[e] !== h[u]) {
                  var b = `
` + f[e].replace(" at new ", " at ");
                  return l.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", l.displayName)), b;
                }
              while (1 <= e && 0 <= u);
            break;
          }
      }
    } finally {
      Ln = !1, Error.prepareStackTrace = a;
    }
    return (a = l ? l.displayName || l.name : "") ? xa(a) : "";
  }
  function N0(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return xa(l.type);
      case 16:
        return xa("Lazy");
      case 13:
        return l.child !== t && t !== null ? xa("Suspense Fallback") : xa("Suspense");
      case 19:
        return xa("SuspenseList");
      case 0:
      case 15:
        return Vn(l.type, !1);
      case 11:
        return Vn(l.type.render, !1);
      case 1:
        return Vn(l.type, !0);
      case 31:
        return xa("Activity");
      default:
        return "";
    }
  }
  function yf(l) {
    try {
      var t = "", a = null;
      do
        t += N0(l, a), a = l, l = l.return;
      while (l);
      return t;
    } catch (e) {
      return `
Error generating stack: ` + e.message + `
` + e.stack;
    }
  }
  var Kn = Object.prototype.hasOwnProperty, Jn = x.unstable_scheduleCallback, wn = x.unstable_cancelCallback, j0 = x.unstable_shouldYield, R0 = x.unstable_requestPaint, et = x.unstable_now, H0 = x.unstable_getCurrentPriorityLevel, gf = x.unstable_ImmediatePriority, Sf = x.unstable_UserBlockingPriority, Au = x.unstable_NormalPriority, C0 = x.unstable_LowPriority, pf = x.unstable_IdlePriority, q0 = x.log, B0 = x.unstable_setDisableYieldValue, Ue = null, ut = null;
  function la(l) {
    if (typeof q0 == "function" && B0(l), ut && typeof ut.setStrictMode == "function")
      try {
        ut.setStrictMode(Ue, l);
      } catch {
      }
  }
  var nt = Math.clz32 ? Math.clz32 : Q0, Y0 = Math.log, G0 = Math.LN2;
  function Q0(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Y0(l) / G0 | 0) | 0;
  }
  var xu = 256, _u = 262144, Ou = 4194304;
  function _a(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function Mu(l, t, a) {
    var e = l.pendingLanes;
    if (e === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = e & 134217727;
    return c !== 0 ? (e = c & ~n, e !== 0 ? u = _a(e) : (i &= c, i !== 0 ? u = _a(i) : a || (a = c & ~l, a !== 0 && (u = _a(a))))) : (c = e & ~n, c !== 0 ? u = _a(c) : i !== 0 ? u = _a(i) : a || (a = e & ~l, a !== 0 && (u = _a(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, a = t & -t, n >= a || n === 32 && (a & 4194048) !== 0) ? t : u;
  }
  function De(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function X0(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function bf() {
    var l = Ou;
    return Ou <<= 1, (Ou & 62914560) === 0 && (Ou = 4194304), l;
  }
  function $n(l) {
    for (var t = [], a = 0; 31 > a; a++) t.push(l);
    return t;
  }
  function Ne(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Z0(l, t, a, e, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = a, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= a, l.entangledLanes &= a, l.errorRecoveryDisabledLanes &= a, l.shellSuspendCounter = 0;
    var c = l.entanglements, f = l.expirationTimes, h = l.hiddenUpdates;
    for (a = i & ~a; 0 < a; ) {
      var b = 31 - nt(a), T = 1 << b;
      c[b] = 0, f[b] = -1;
      var y = h[b];
      if (y !== null)
        for (h[b] = null, b = 0; b < y.length; b++) {
          var S = y[b];
          S !== null && (S.lane &= -536870913);
        }
      a &= ~T;
    }
    e !== 0 && zf(l, e, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function zf(l, t, a) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var e = 31 - nt(t);
    l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | a & 261930;
  }
  function Ef(l, t) {
    var a = l.entangledLanes |= t;
    for (l = l.entanglements; a; ) {
      var e = 31 - nt(a), u = 1 << e;
      u & t | l[e] & t && (l[e] |= t), a &= ~u;
    }
  }
  function Tf(l, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Wn(a), (a & (l.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Wn(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function kn(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Af() {
    var l = m.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : o0(l.type));
  }
  function xf(l, t) {
    var a = m.p;
    try {
      return m.p = l, t();
    } finally {
      m.p = a;
    }
  }
  var ta = Math.random().toString(36).slice(2), Hl = "__reactFiber$" + ta, Kl = "__reactProps$" + ta, Va = "__reactContainer$" + ta, Fn = "__reactEvents$" + ta, L0 = "__reactListeners$" + ta, V0 = "__reactHandles$" + ta, _f = "__reactResources$" + ta, je = "__reactMarker$" + ta;
  function In(l) {
    delete l[Hl], delete l[Kl], delete l[Fn], delete l[L0], delete l[V0];
  }
  function Ka(l) {
    var t = l[Hl];
    if (t) return t;
    for (var a = l.parentNode; a; ) {
      if (t = a[Va] || a[Hl]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (l = $d(l); l !== null; ) {
            if (a = l[Hl]) return a;
            l = $d(l);
          }
        return t;
      }
      l = a, a = l.parentNode;
    }
    return null;
  }
  function Ja(l) {
    if (l = l[Hl] || l[Va]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Re(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(v(33));
  }
  function wa(l) {
    var t = l[_f];
    return t || (t = l[_f] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Dl(l) {
    l[je] = !0;
  }
  var Of = /* @__PURE__ */ new Set(), Mf = {};
  function Oa(l, t) {
    $a(l, t), $a(l + "Capture", t);
  }
  function $a(l, t) {
    for (Mf[l] = t, l = 0; l < t.length; l++)
      Of.add(t[l]);
  }
  var K0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Uf = {}, Df = {};
  function J0(l) {
    return Kn.call(Df, l) ? !0 : Kn.call(Uf, l) ? !1 : K0.test(l) ? Df[l] = !0 : (Uf[l] = !0, !1);
  }
  function Uu(l, t, a) {
    if (J0(t))
      if (a === null) l.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var e = t.toLowerCase().slice(0, 5);
            if (e !== "data-" && e !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, "" + a);
      }
  }
  function Du(l, t, a) {
    if (a === null) l.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, "" + a);
    }
  }
  function Ct(l, t, a, e) {
    if (e === null) l.removeAttribute(a);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(a);
          return;
      }
      l.setAttributeNS(t, a, "" + e);
    }
  }
  function ht(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Nf(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function w0(l, t, a) {
    var e = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof e < "u" && typeof e.get == "function" && typeof e.set == "function") {
      var u = e.get, n = e.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          a = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: e.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(i) {
          a = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Pn(l) {
    if (!l._valueTracker) {
      var t = Nf(l) ? "checked" : "value";
      l._valueTracker = w0(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function jf(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), e = "";
    return l && (e = Nf(l) ? l.checked ? "true" : "false" : l.value), l = e, l !== a ? (t.setValue(l), !0) : !1;
  }
  function Nu(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var $0 = /[\n"\\]/g;
  function vt(l) {
    return l.replace(
      $0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function li(l, t, a, e, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + ht(t)) : l.value !== "" + ht(t) && (l.value = "" + ht(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? ti(l, i, ht(t)) : a != null ? ti(l, i, ht(a)) : e != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + ht(c) : l.removeAttribute("name");
  }
  function Rf(l, t, a, e, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Pn(l);
        return;
      }
      a = a != null ? "" + ht(a) : "", t = t != null ? "" + ht(t) : a, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    e = e ?? u, e = typeof e != "function" && typeof e != "symbol" && !!e, l.checked = c ? l.checked : !!e, l.defaultChecked = !!e, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Pn(l);
  }
  function ti(l, t, a) {
    t === "number" && Nu(l.ownerDocument) === l || l.defaultValue === "" + a || (l.defaultValue = "" + a);
  }
  function Wa(l, t, a, e) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < a.length; u++)
        t["$" + a[u]] = !0;
      for (a = 0; a < l.length; a++)
        u = t.hasOwnProperty("$" + l[a].value), l[a].selected !== u && (l[a].selected = u), u && e && (l[a].defaultSelected = !0);
    } else {
      for (a = "" + ht(a), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === a) {
          l[u].selected = !0, e && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Hf(l, t, a) {
    if (t != null && (t = "" + ht(t), t !== l.value && (l.value = t), a == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = a != null ? "" + ht(a) : "";
  }
  function Cf(l, t, a, e) {
    if (t == null) {
      if (e != null) {
        if (a != null) throw Error(v(92));
        if (at(e)) {
          if (1 < e.length) throw Error(v(93));
          e = e[0];
        }
        a = e;
      }
      a == null && (a = ""), t = a;
    }
    a = ht(t), l.defaultValue = a, e = l.textContent, e === a && e !== "" && e !== null && (l.value = e), Pn(l);
  }
  function ka(l, t) {
    if (t) {
      var a = l.firstChild;
      if (a && a === l.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var W0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function qf(l, t, a) {
    var e = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? e ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : e ? l.setProperty(t, a) : typeof a != "number" || a === 0 || W0.has(t) ? t === "float" ? l.cssFloat = a : l[t] = ("" + a).trim() : l[t] = a + "px";
  }
  function Bf(l, t, a) {
    if (t != null && typeof t != "object")
      throw Error(v(62));
    if (l = l.style, a != null) {
      for (var e in a)
        !a.hasOwnProperty(e) || t != null && t.hasOwnProperty(e) || (e.indexOf("--") === 0 ? l.setProperty(e, "") : e === "float" ? l.cssFloat = "" : l[e] = "");
      for (var u in t)
        e = t[u], t.hasOwnProperty(u) && a[u] !== e && qf(l, u, e);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && qf(l, n, t[n]);
  }
  function ai(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var k0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), F0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ju(l) {
    return F0.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function qt() {
  }
  var ei = null;
  function ui(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Fa = null, Ia = null;
  function Yf(l) {
    var t = Ja(l);
    if (t && (l = t.stateNode)) {
      var a = l[Kl] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (li(
            l,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = l; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + vt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var e = a[t];
              if (e !== l && e.form === l.form) {
                var u = e[Kl] || null;
                if (!u) throw Error(v(90));
                li(
                  e,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              e = a[t], e.form === l.form && jf(e);
          }
          break l;
        case "textarea":
          Hf(l, a.value, a.defaultValue);
          break l;
        case "select":
          t = a.value, t != null && Wa(l, !!a.multiple, t, !1);
      }
    }
  }
  var ni = !1;
  function Gf(l, t, a) {
    if (ni) return l(t, a);
    ni = !0;
    try {
      var e = l(t);
      return e;
    } finally {
      if (ni = !1, (Fa !== null || Ia !== null) && (bn(), Fa && (t = Fa, l = Ia, Ia = Fa = null, Yf(t), l)))
        for (t = 0; t < l.length; t++) Yf(l[t]);
    }
  }
  function He(l, t) {
    var a = l.stateNode;
    if (a === null) return null;
    var e = a[Kl] || null;
    if (e === null) return null;
    a = e[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (e = !e.disabled) || (l = l.type, e = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !e;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (a && typeof a != "function")
      throw Error(
        v(231, t, typeof a)
      );
    return a;
  }
  var Bt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ii = !1;
  if (Bt)
    try {
      var Ce = {};
      Object.defineProperty(Ce, "passive", {
        get: function() {
          ii = !0;
        }
      }), window.addEventListener("test", Ce, Ce), window.removeEventListener("test", Ce, Ce);
    } catch {
      ii = !1;
    }
  var aa = null, ci = null, Ru = null;
  function Qf() {
    if (Ru) return Ru;
    var l, t = ci, a = t.length, e, u = "value" in aa ? aa.value : aa.textContent, n = u.length;
    for (l = 0; l < a && t[l] === u[l]; l++) ;
    var i = a - l;
    for (e = 1; e <= i && t[a - e] === u[n - e]; e++) ;
    return Ru = u.slice(l, 1 < e ? 1 - e : void 0);
  }
  function Hu(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Cu() {
    return !0;
  }
  function Xf() {
    return !1;
  }
  function Jl(l) {
    function t(a, e, u, n, i) {
      this._reactName = a, this._targetInst = u, this.type = e, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (a = l[c], this[c] = a ? a(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Cu : Xf, this.isPropagationStopped = Xf, this;
    }
    return C(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Cu);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Cu);
      },
      persist: function() {
      },
      isPersistent: Cu
    }), t;
  }
  var Ma = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, qu = Jl(Ma), qe = C({}, Ma, { view: 0, detail: 0 }), I0 = Jl(qe), fi, si, Be, Bu = C({}, qe, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: di,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Be && (Be && l.type === "mousemove" ? (fi = l.screenX - Be.screenX, si = l.screenY - Be.screenY) : si = fi = 0, Be = l), fi);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : si;
    }
  }), Zf = Jl(Bu), P0 = C({}, Bu, { dataTransfer: 0 }), lm = Jl(P0), tm = C({}, qe, { relatedTarget: 0 }), oi = Jl(tm), am = C({}, Ma, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), em = Jl(am), um = C({}, Ma, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), nm = Jl(um), im = C({}, Ma, { data: 0 }), Lf = Jl(im), cm = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, fm = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, sm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function om(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = sm[l]) ? !!t[l] : !1;
  }
  function di() {
    return om;
  }
  var dm = C({}, qe, {
    key: function(l) {
      if (l.key) {
        var t = cm[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Hu(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? fm[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: di,
    charCode: function(l) {
      return l.type === "keypress" ? Hu(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Hu(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), mm = Jl(dm), rm = C({}, Bu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Vf = Jl(rm), hm = C({}, qe, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: di
  }), vm = Jl(hm), ym = C({}, Ma, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), gm = Jl(ym), Sm = C({}, Bu, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), pm = Jl(Sm), bm = C({}, Ma, {
    newState: 0,
    oldState: 0
  }), zm = Jl(bm), Em = [9, 13, 27, 32], mi = Bt && "CompositionEvent" in window, Ye = null;
  Bt && "documentMode" in document && (Ye = document.documentMode);
  var Tm = Bt && "TextEvent" in window && !Ye, Kf = Bt && (!mi || Ye && 8 < Ye && 11 >= Ye), Jf = " ", wf = !1;
  function $f(l, t) {
    switch (l) {
      case "keyup":
        return Em.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Wf(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Pa = !1;
  function Am(l, t) {
    switch (l) {
      case "compositionend":
        return Wf(t);
      case "keypress":
        return t.which !== 32 ? null : (wf = !0, Jf);
      case "textInput":
        return l = t.data, l === Jf && wf ? null : l;
      default:
        return null;
    }
  }
  function xm(l, t) {
    if (Pa)
      return l === "compositionend" || !mi && $f(l, t) ? (l = Qf(), Ru = ci = aa = null, Pa = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Kf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var _m = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function kf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!_m[l.type] : t === "textarea";
  }
  function Ff(l, t, a, e) {
    Fa ? Ia ? Ia.push(e) : Ia = [e] : Fa = e, t = On(t, "onChange"), 0 < t.length && (a = new qu(
      "onChange",
      "change",
      null,
      a,
      e
    ), l.push({ event: a, listeners: t }));
  }
  var Ge = null, Qe = null;
  function Om(l) {
    Hd(l, 0);
  }
  function Yu(l) {
    var t = Re(l);
    if (jf(t)) return l;
  }
  function If(l, t) {
    if (l === "change") return t;
  }
  var Pf = !1;
  if (Bt) {
    var ri;
    if (Bt) {
      var hi = "oninput" in document;
      if (!hi) {
        var ls = document.createElement("div");
        ls.setAttribute("oninput", "return;"), hi = typeof ls.oninput == "function";
      }
      ri = hi;
    } else ri = !1;
    Pf = ri && (!document.documentMode || 9 < document.documentMode);
  }
  function ts() {
    Ge && (Ge.detachEvent("onpropertychange", as), Qe = Ge = null);
  }
  function as(l) {
    if (l.propertyName === "value" && Yu(Qe)) {
      var t = [];
      Ff(
        t,
        Qe,
        l,
        ui(l)
      ), Gf(Om, t);
    }
  }
  function Mm(l, t, a) {
    l === "focusin" ? (ts(), Ge = t, Qe = a, Ge.attachEvent("onpropertychange", as)) : l === "focusout" && ts();
  }
  function Um(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Yu(Qe);
  }
  function Dm(l, t) {
    if (l === "click") return Yu(t);
  }
  function Nm(l, t) {
    if (l === "input" || l === "change")
      return Yu(t);
  }
  function jm(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var it = typeof Object.is == "function" ? Object.is : jm;
  function Xe(l, t) {
    if (it(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(l), e = Object.keys(t);
    if (a.length !== e.length) return !1;
    for (e = 0; e < a.length; e++) {
      var u = a[e];
      if (!Kn.call(t, u) || !it(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function es(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function us(l, t) {
    var a = es(l);
    l = 0;
    for (var e; a; ) {
      if (a.nodeType === 3) {
        if (e = l + a.textContent.length, l <= t && e >= t)
          return { node: a, offset: t - l };
        l = e;
      }
      l: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break l;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = es(a);
    }
  }
  function ns(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ns(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function is(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = Nu(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) l = t.contentWindow;
      else break;
      t = Nu(l.document);
    }
    return t;
  }
  function vi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Rm = Bt && "documentMode" in document && 11 >= document.documentMode, le = null, yi = null, Ze = null, gi = !1;
  function cs(l, t, a) {
    var e = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    gi || le == null || le !== Nu(e) || (e = le, "selectionStart" in e && vi(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), Ze && Xe(Ze, e) || (Ze = e, e = On(yi, "onSelect"), 0 < e.length && (t = new qu(
      "onSelect",
      "select",
      null,
      t,
      a
    ), l.push({ event: t, listeners: e }), t.target = le)));
  }
  function Ua(l, t) {
    var a = {};
    return a[l.toLowerCase()] = t.toLowerCase(), a["Webkit" + l] = "webkit" + t, a["Moz" + l] = "moz" + t, a;
  }
  var te = {
    animationend: Ua("Animation", "AnimationEnd"),
    animationiteration: Ua("Animation", "AnimationIteration"),
    animationstart: Ua("Animation", "AnimationStart"),
    transitionrun: Ua("Transition", "TransitionRun"),
    transitionstart: Ua("Transition", "TransitionStart"),
    transitioncancel: Ua("Transition", "TransitionCancel"),
    transitionend: Ua("Transition", "TransitionEnd")
  }, Si = {}, fs = {};
  Bt && (fs = document.createElement("div").style, "AnimationEvent" in window || (delete te.animationend.animation, delete te.animationiteration.animation, delete te.animationstart.animation), "TransitionEvent" in window || delete te.transitionend.transition);
  function Da(l) {
    if (Si[l]) return Si[l];
    if (!te[l]) return l;
    var t = te[l], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in fs)
        return Si[l] = t[a];
    return l;
  }
  var ss = Da("animationend"), os = Da("animationiteration"), ds = Da("animationstart"), Hm = Da("transitionrun"), Cm = Da("transitionstart"), qm = Da("transitioncancel"), ms = Da("transitionend"), rs = /* @__PURE__ */ new Map(), pi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  pi.push("scrollEnd");
  function _t(l, t) {
    rs.set(l, t), Oa(t, [l]);
  }
  var Gu = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, yt = [], ae = 0, bi = 0;
  function Qu() {
    for (var l = ae, t = bi = ae = 0; t < l; ) {
      var a = yt[t];
      yt[t++] = null;
      var e = yt[t];
      yt[t++] = null;
      var u = yt[t];
      yt[t++] = null;
      var n = yt[t];
      if (yt[t++] = null, e !== null && u !== null) {
        var i = e.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), e.pending = u;
      }
      n !== 0 && hs(a, u, n);
    }
  }
  function Xu(l, t, a, e) {
    yt[ae++] = l, yt[ae++] = t, yt[ae++] = a, yt[ae++] = e, bi |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e);
  }
  function zi(l, t, a, e) {
    return Xu(l, t, a, e), Zu(l);
  }
  function Na(l, t) {
    return Xu(l, null, null, t), Zu(l);
  }
  function hs(l, t, a) {
    l.lanes |= a;
    var e = l.alternate;
    e !== null && (e.lanes |= a);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= a, e = n.alternate, e !== null && (e.childLanes |= a), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - nt(a), l = n.hiddenUpdates, e = l[u], e === null ? l[u] = [t] : e.push(t), t.lane = a | 536870912), n) : null;
  }
  function Zu(l) {
    if (50 < ou)
      throw ou = 0, Dc = null, Error(v(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var ee = {};
  function Bm(l, t, a, e) {
    this.tag = l, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ct(l, t, a, e) {
    return new Bm(l, t, a, e);
  }
  function Ei(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function Yt(l, t) {
    var a = l.alternate;
    return a === null ? (a = ct(
      l.tag,
      t,
      l.key,
      l.mode
    ), a.elementType = l.elementType, a.type = l.type, a.stateNode = l.stateNode, a.alternate = l, l.alternate = a) : (a.pendingProps = t, a.type = l.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = l.flags & 65011712, a.childLanes = l.childLanes, a.lanes = l.lanes, a.child = l.child, a.memoizedProps = l.memoizedProps, a.memoizedState = l.memoizedState, a.updateQueue = l.updateQueue, t = l.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = l.sibling, a.index = l.index, a.ref = l.ref, a.refCleanup = l.refCleanup, a;
  }
  function vs(l, t) {
    l.flags &= 65011714;
    var a = l.alternate;
    return a === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = a.childLanes, l.lanes = a.lanes, l.child = a.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = a.memoizedProps, l.memoizedState = a.memoizedState, l.updateQueue = a.updateQueue, l.type = a.type, t = a.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Lu(l, t, a, e, u, n) {
    var i = 0;
    if (e = l, typeof l == "function") Ei(l) && (i = 1);
    else if (typeof l == "string")
      i = Zr(
        l,
        a,
        N.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (l) {
        case tt:
          return l = ct(31, a, t, u), l.elementType = tt, l.lanes = n, l;
        case Ol:
          return ja(a.children, u, n, t);
        case Pl:
          i = 8, u |= 24;
          break;
        case Gl:
          return l = ct(12, a, t, u | 2), l.elementType = Gl, l.lanes = n, l;
        case lt:
          return l = ct(13, a, t, u), l.elementType = lt, l.lanes = n, l;
        case Rl:
          return l = ct(19, a, t, u), l.elementType = Rl, l.lanes = n, l;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case Ml:
                i = 10;
                break l;
              case At:
                i = 9;
                break l;
              case Ql:
                i = 11;
                break l;
              case V:
                i = 14;
                break l;
              case Xl:
                i = 16, e = null;
                break l;
            }
          i = 29, a = Error(
            v(130, l === null ? "null" : typeof l, "")
          ), e = null;
      }
    return t = ct(i, a, t, u), t.elementType = l, t.type = e, t.lanes = n, t;
  }
  function ja(l, t, a, e) {
    return l = ct(7, l, e, t), l.lanes = a, l;
  }
  function Ti(l, t, a) {
    return l = ct(6, l, null, t), l.lanes = a, l;
  }
  function ys(l) {
    var t = ct(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Ai(l, t, a) {
    return t = ct(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var gs = /* @__PURE__ */ new WeakMap();
  function gt(l, t) {
    if (typeof l == "object" && l !== null) {
      var a = gs.get(l);
      return a !== void 0 ? a : (t = {
        value: l,
        source: t,
        stack: yf(t)
      }, gs.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: yf(t)
    };
  }
  var ue = [], ne = 0, Vu = null, Le = 0, St = [], pt = 0, ea = null, Ut = 1, Dt = "";
  function Gt(l, t) {
    ue[ne++] = Le, ue[ne++] = Vu, Vu = l, Le = t;
  }
  function Ss(l, t, a) {
    St[pt++] = Ut, St[pt++] = Dt, St[pt++] = ea, ea = l;
    var e = Ut;
    l = Dt;
    var u = 32 - nt(e) - 1;
    e &= ~(1 << u), a += 1;
    var n = 32 - nt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (e & (1 << i) - 1).toString(32), e >>= i, u -= i, Ut = 1 << 32 - nt(t) + u | a << u | e, Dt = n + l;
    } else
      Ut = 1 << n | a << u | e, Dt = l;
  }
  function xi(l) {
    l.return !== null && (Gt(l, 1), Ss(l, 1, 0));
  }
  function _i(l) {
    for (; l === Vu; )
      Vu = ue[--ne], ue[ne] = null, Le = ue[--ne], ue[ne] = null;
    for (; l === ea; )
      ea = St[--pt], St[pt] = null, Dt = St[--pt], St[pt] = null, Ut = St[--pt], St[pt] = null;
  }
  function ps(l, t) {
    St[pt++] = Ut, St[pt++] = Dt, St[pt++] = ea, Ut = t.id, Dt = t.overflow, ea = l;
  }
  var Cl = null, ml = null, F = !1, ua = null, bt = !1, Oi = Error(v(519));
  function na(l) {
    var t = Error(
      v(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ve(gt(t, l)), Oi;
  }
  function bs(l) {
    var t = l.stateNode, a = l.type, e = l.memoizedProps;
    switch (t[Hl] = l, t[Kl] = e, a) {
      case "dialog":
        w("cancel", t), w("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        w("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < mu.length; a++)
          w(mu[a], t);
        break;
      case "source":
        w("error", t);
        break;
      case "img":
      case "image":
      case "link":
        w("error", t), w("load", t);
        break;
      case "details":
        w("toggle", t);
        break;
      case "input":
        w("invalid", t), Rf(
          t,
          e.value,
          e.defaultValue,
          e.checked,
          e.defaultChecked,
          e.type,
          e.name,
          !0
        );
        break;
      case "select":
        w("invalid", t);
        break;
      case "textarea":
        w("invalid", t), Cf(t, e.value, e.defaultValue, e.children);
    }
    a = e.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || e.suppressHydrationWarning === !0 || Yd(t.textContent, a) ? (e.popover != null && (w("beforetoggle", t), w("toggle", t)), e.onScroll != null && w("scroll", t), e.onScrollEnd != null && w("scrollend", t), e.onClick != null && (t.onclick = qt), t = !0) : t = !1, t || na(l, !0);
  }
  function zs(l) {
    for (Cl = l.return; Cl; )
      switch (Cl.tag) {
        case 5:
        case 31:
        case 13:
          bt = !1;
          return;
        case 27:
        case 3:
          bt = !0;
          return;
        default:
          Cl = Cl.return;
      }
  }
  function ie(l) {
    if (l !== Cl) return !1;
    if (!F) return zs(l), F = !0, !1;
    var t = l.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = l.type, a = !(a !== "form" && a !== "button") || Kc(l.type, l.memoizedProps)), a = !a), a && ml && na(l), zs(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(v(317));
      ml = wd(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(v(317));
      ml = wd(l);
    } else
      t === 27 ? (t = ml, pa(l.type) ? (l = kc, kc = null, ml = l) : ml = t) : ml = Cl ? Et(l.stateNode.nextSibling) : null;
    return !0;
  }
  function Ra() {
    ml = Cl = null, F = !1;
  }
  function Mi() {
    var l = ua;
    return l !== null && (kl === null ? kl = l : kl.push.apply(
      kl,
      l
    ), ua = null), l;
  }
  function Ve(l) {
    ua === null ? ua = [l] : ua.push(l);
  }
  var Ui = s(null), Ha = null, Qt = null;
  function ia(l, t, a) {
    O(Ui, t._currentValue), t._currentValue = a;
  }
  function Xt(l) {
    l._currentValue = Ui.current, E(Ui);
  }
  function Di(l, t, a) {
    for (; l !== null; ) {
      var e = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, e !== null && (e.childLanes |= t)) : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t), l === a) break;
      l = l.return;
    }
  }
  function Ni(l, t, a, e) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var f = 0; f < t.length; f++)
            if (c.context === t[f]) {
              n.lanes |= a, c = n.alternate, c !== null && (c.lanes |= a), Di(
                n.return,
                a,
                l
              ), e || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(v(341));
        i.lanes |= a, n = i.alternate, n !== null && (n.lanes |= a), Di(i, a, l), i = null;
      } else i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ce(l, t, a, e) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(v(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          it(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === el.current) {
        if (i = u.alternate, i === null) throw Error(v(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(gu) : l = [gu]);
      }
      u = u.return;
    }
    l !== null && Ni(
      t,
      l,
      a,
      e
    ), t.flags |= 262144;
  }
  function Ku(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!it(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function Ca(l) {
    Ha = l, Qt = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function ql(l) {
    return Es(Ha, l);
  }
  function Ju(l, t) {
    return Ha === null && Ca(l), Es(l, t);
  }
  function Es(l, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Qt === null) {
      if (l === null) throw Error(v(308));
      Qt = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else Qt = Qt.next = t;
    return a;
  }
  var Ym = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, e) {
        l.push(e);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(a) {
        return a();
      });
    };
  }, Gm = x.unstable_scheduleCallback, Qm = x.unstable_NormalPriority, Tl = {
    $$typeof: Ml,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ji() {
    return {
      controller: new Ym(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ke(l) {
    l.refCount--, l.refCount === 0 && Gm(Qm, function() {
      l.controller.abort();
    });
  }
  var Je = null, Ri = 0, fe = 0, se = null;
  function Xm(l, t) {
    if (Je === null) {
      var a = Je = [];
      Ri = 0, fe = qc(), se = {
        status: "pending",
        value: void 0,
        then: function(e) {
          a.push(e);
        }
      };
    }
    return Ri++, t.then(Ts, Ts), t;
  }
  function Ts() {
    if (--Ri === 0 && Je !== null) {
      se !== null && (se.status = "fulfilled");
      var l = Je;
      Je = null, fe = 0, se = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Zm(l, t) {
    var a = [], e = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return l.then(
      function() {
        e.status = "fulfilled", e.value = t;
        for (var u = 0; u < a.length; u++) (0, a[u])(t);
      },
      function(u) {
        for (e.status = "rejected", e.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), e;
  }
  var As = p.S;
  p.S = function(l, t) {
    fd = et(), typeof t == "object" && t !== null && typeof t.then == "function" && Xm(l, t), As !== null && As(l, t);
  };
  var qa = s(null);
  function Hi() {
    var l = qa.current;
    return l !== null ? l : ol.pooledCache;
  }
  function wu(l, t) {
    t === null ? O(qa, qa.current) : O(qa, t.pool);
  }
  function xs() {
    var l = Hi();
    return l === null ? null : { parent: Tl._currentValue, pool: l };
  }
  var oe = Error(v(460)), Ci = Error(v(474)), $u = Error(v(542)), Wu = { then: function() {
  } };
  function _s(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Os(l, t, a) {
    switch (a = l[a], a === void 0 ? l.push(t) : a !== t && (t.then(qt, qt), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Us(l), l;
      default:
        if (typeof t.status == "string") t.then(qt, qt);
        else {
          if (l = ol, l !== null && 100 < l.shellSuspendCounter)
            throw Error(v(482));
          l = t, l.status = "pending", l.then(
            function(e) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = e;
              }
            },
            function(e) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = e;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Us(l), l;
        }
        throw Ya = t, oe;
    }
  }
  function Ba(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ya = a, oe) : a;
    }
  }
  var Ya = null;
  function Ms() {
    if (Ya === null) throw Error(v(459));
    var l = Ya;
    return Ya = null, l;
  }
  function Us(l) {
    if (l === oe || l === $u)
      throw Error(v(483));
  }
  var de = null, we = 0;
  function ku(l) {
    var t = we;
    return we += 1, de === null && (de = []), Os(de, l, t);
  }
  function $e(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Fu(l, t) {
    throw t.$$typeof === sl ? Error(v(525)) : (l = Object.prototype.toString.call(t), Error(
      v(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Ds(l) {
    function t(d, o) {
      if (l) {
        var r = d.deletions;
        r === null ? (d.deletions = [o], d.flags |= 16) : r.push(o);
      }
    }
    function a(d, o) {
      if (!l) return null;
      for (; o !== null; )
        t(d, o), o = o.sibling;
      return null;
    }
    function e(d) {
      for (var o = /* @__PURE__ */ new Map(); d !== null; )
        d.key !== null ? o.set(d.key, d) : o.set(d.index, d), d = d.sibling;
      return o;
    }
    function u(d, o) {
      return d = Yt(d, o), d.index = 0, d.sibling = null, d;
    }
    function n(d, o, r) {
      return d.index = r, l ? (r = d.alternate, r !== null ? (r = r.index, r < o ? (d.flags |= 67108866, o) : r) : (d.flags |= 67108866, o)) : (d.flags |= 1048576, o);
    }
    function i(d) {
      return l && d.alternate === null && (d.flags |= 67108866), d;
    }
    function c(d, o, r, z) {
      return o === null || o.tag !== 6 ? (o = Ti(r, d.mode, z), o.return = d, o) : (o = u(o, r), o.return = d, o);
    }
    function f(d, o, r, z) {
      var H = r.type;
      return H === Ol ? b(
        d,
        o,
        r.props.children,
        z,
        r.key
      ) : o !== null && (o.elementType === H || typeof H == "object" && H !== null && H.$$typeof === Xl && Ba(H) === o.type) ? (o = u(o, r.props), $e(o, r), o.return = d, o) : (o = Lu(
        r.type,
        r.key,
        r.props,
        null,
        d.mode,
        z
      ), $e(o, r), o.return = d, o);
    }
    function h(d, o, r, z) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== r.containerInfo || o.stateNode.implementation !== r.implementation ? (o = Ai(r, d.mode, z), o.return = d, o) : (o = u(o, r.children || []), o.return = d, o);
    }
    function b(d, o, r, z, H) {
      return o === null || o.tag !== 7 ? (o = ja(
        r,
        d.mode,
        z,
        H
      ), o.return = d, o) : (o = u(o, r), o.return = d, o);
    }
    function T(d, o, r) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = Ti(
          "" + o,
          d.mode,
          r
        ), o.return = d, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case yl:
            return r = Lu(
              o.type,
              o.key,
              o.props,
              null,
              d.mode,
              r
            ), $e(r, o), r.return = d, r;
          case jl:
            return o = Ai(
              o,
              d.mode,
              r
            ), o.return = d, o;
          case Xl:
            return o = Ba(o), T(d, o, r);
        }
        if (at(o) || dl(o))
          return o = ja(
            o,
            d.mode,
            r,
            null
          ), o.return = d, o;
        if (typeof o.then == "function")
          return T(d, ku(o), r);
        if (o.$$typeof === Ml)
          return T(
            d,
            Ju(d, o),
            r
          );
        Fu(d, o);
      }
      return null;
    }
    function y(d, o, r, z) {
      var H = o !== null ? o.key : null;
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return H !== null ? null : c(d, o, "" + r, z);
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case yl:
            return r.key === H ? f(d, o, r, z) : null;
          case jl:
            return r.key === H ? h(d, o, r, z) : null;
          case Xl:
            return r = Ba(r), y(d, o, r, z);
        }
        if (at(r) || dl(r))
          return H !== null ? null : b(d, o, r, z, null);
        if (typeof r.then == "function")
          return y(
            d,
            o,
            ku(r),
            z
          );
        if (r.$$typeof === Ml)
          return y(
            d,
            o,
            Ju(d, r),
            z
          );
        Fu(d, r);
      }
      return null;
    }
    function S(d, o, r, z, H) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return d = d.get(r) || null, c(o, d, "" + z, H);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case yl:
            return d = d.get(
              z.key === null ? r : z.key
            ) || null, f(o, d, z, H);
          case jl:
            return d = d.get(
              z.key === null ? r : z.key
            ) || null, h(o, d, z, H);
          case Xl:
            return z = Ba(z), S(
              d,
              o,
              r,
              z,
              H
            );
        }
        if (at(z) || dl(z))
          return d = d.get(r) || null, b(o, d, z, H, null);
        if (typeof z.then == "function")
          return S(
            d,
            o,
            r,
            ku(z),
            H
          );
        if (z.$$typeof === Ml)
          return S(
            d,
            o,
            r,
            Ju(o, z),
            H
          );
        Fu(o, z);
      }
      return null;
    }
    function D(d, o, r, z) {
      for (var H = null, ll = null, j = o, L = o = 0, k = null; j !== null && L < r.length; L++) {
        j.index > L ? (k = j, j = null) : k = j.sibling;
        var tl = y(
          d,
          j,
          r[L],
          z
        );
        if (tl === null) {
          j === null && (j = k);
          break;
        }
        l && j && tl.alternate === null && t(d, j), o = n(tl, o, L), ll === null ? H = tl : ll.sibling = tl, ll = tl, j = k;
      }
      if (L === r.length)
        return a(d, j), F && Gt(d, L), H;
      if (j === null) {
        for (; L < r.length; L++)
          j = T(d, r[L], z), j !== null && (o = n(
            j,
            o,
            L
          ), ll === null ? H = j : ll.sibling = j, ll = j);
        return F && Gt(d, L), H;
      }
      for (j = e(j); L < r.length; L++)
        k = S(
          j,
          d,
          L,
          r[L],
          z
        ), k !== null && (l && k.alternate !== null && j.delete(
          k.key === null ? L : k.key
        ), o = n(
          k,
          o,
          L
        ), ll === null ? H = k : ll.sibling = k, ll = k);
      return l && j.forEach(function(Aa) {
        return t(d, Aa);
      }), F && Gt(d, L), H;
    }
    function q(d, o, r, z) {
      if (r == null) throw Error(v(151));
      for (var H = null, ll = null, j = o, L = o = 0, k = null, tl = r.next(); j !== null && !tl.done; L++, tl = r.next()) {
        j.index > L ? (k = j, j = null) : k = j.sibling;
        var Aa = y(d, j, tl.value, z);
        if (Aa === null) {
          j === null && (j = k);
          break;
        }
        l && j && Aa.alternate === null && t(d, j), o = n(Aa, o, L), ll === null ? H = Aa : ll.sibling = Aa, ll = Aa, j = k;
      }
      if (tl.done)
        return a(d, j), F && Gt(d, L), H;
      if (j === null) {
        for (; !tl.done; L++, tl = r.next())
          tl = T(d, tl.value, z), tl !== null && (o = n(tl, o, L), ll === null ? H = tl : ll.sibling = tl, ll = tl);
        return F && Gt(d, L), H;
      }
      for (j = e(j); !tl.done; L++, tl = r.next())
        tl = S(j, d, L, tl.value, z), tl !== null && (l && tl.alternate !== null && j.delete(tl.key === null ? L : tl.key), o = n(tl, o, L), ll === null ? H = tl : ll.sibling = tl, ll = tl);
      return l && j.forEach(function(Pr) {
        return t(d, Pr);
      }), F && Gt(d, L), H;
    }
    function fl(d, o, r, z) {
      if (typeof r == "object" && r !== null && r.type === Ol && r.key === null && (r = r.props.children), typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case yl:
            l: {
              for (var H = r.key; o !== null; ) {
                if (o.key === H) {
                  if (H = r.type, H === Ol) {
                    if (o.tag === 7) {
                      a(
                        d,
                        o.sibling
                      ), z = u(
                        o,
                        r.props.children
                      ), z.return = d, d = z;
                      break l;
                    }
                  } else if (o.elementType === H || typeof H == "object" && H !== null && H.$$typeof === Xl && Ba(H) === o.type) {
                    a(
                      d,
                      o.sibling
                    ), z = u(o, r.props), $e(z, r), z.return = d, d = z;
                    break l;
                  }
                  a(d, o);
                  break;
                } else t(d, o);
                o = o.sibling;
              }
              r.type === Ol ? (z = ja(
                r.props.children,
                d.mode,
                z,
                r.key
              ), z.return = d, d = z) : (z = Lu(
                r.type,
                r.key,
                r.props,
                null,
                d.mode,
                z
              ), $e(z, r), z.return = d, d = z);
            }
            return i(d);
          case jl:
            l: {
              for (H = r.key; o !== null; ) {
                if (o.key === H)
                  if (o.tag === 4 && o.stateNode.containerInfo === r.containerInfo && o.stateNode.implementation === r.implementation) {
                    a(
                      d,
                      o.sibling
                    ), z = u(o, r.children || []), z.return = d, d = z;
                    break l;
                  } else {
                    a(d, o);
                    break;
                  }
                else t(d, o);
                o = o.sibling;
              }
              z = Ai(r, d.mode, z), z.return = d, d = z;
            }
            return i(d);
          case Xl:
            return r = Ba(r), fl(
              d,
              o,
              r,
              z
            );
        }
        if (at(r))
          return D(
            d,
            o,
            r,
            z
          );
        if (dl(r)) {
          if (H = dl(r), typeof H != "function") throw Error(v(150));
          return r = H.call(r), q(
            d,
            o,
            r,
            z
          );
        }
        if (typeof r.then == "function")
          return fl(
            d,
            o,
            ku(r),
            z
          );
        if (r.$$typeof === Ml)
          return fl(
            d,
            o,
            Ju(d, r),
            z
          );
        Fu(d, r);
      }
      return typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint" ? (r = "" + r, o !== null && o.tag === 6 ? (a(d, o.sibling), z = u(o, r), z.return = d, d = z) : (a(d, o), z = Ti(r, d.mode, z), z.return = d, d = z), i(d)) : a(d, o);
    }
    return function(d, o, r, z) {
      try {
        we = 0;
        var H = fl(
          d,
          o,
          r,
          z
        );
        return de = null, H;
      } catch (j) {
        if (j === oe || j === $u) throw j;
        var ll = ct(29, j, null, d.mode);
        return ll.lanes = z, ll.return = d, ll;
      }
    };
  }
  var Ga = Ds(!0), Ns = Ds(!1), ca = !1;
  function qi(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bi(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function fa(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function sa(l, t, a) {
    var e = l.updateQueue;
    if (e === null) return null;
    if (e = e.shared, (al & 2) !== 0) {
      var u = e.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), e.pending = t, t = Zu(l), hs(l, null, a), t;
    }
    return Xu(l, e, t, a), Zu(l);
  }
  function We(l, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var e = t.lanes;
      e &= l.pendingLanes, a |= e, t.lanes = a, Ef(l, a);
    }
  }
  function Yi(l, t) {
    var a = l.updateQueue, e = l.alternate;
    if (e !== null && (e = e.updateQueue, a === e)) {
      var u = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var i = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, a = a.next;
        } while (a !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      a = {
        baseState: e.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: e.shared,
        callbacks: e.callbacks
      }, l.updateQueue = a;
      return;
    }
    l = a.lastBaseUpdate, l === null ? a.firstBaseUpdate = t : l.next = t, a.lastBaseUpdate = t;
  }
  var Gi = !1;
  function ke() {
    if (Gi) {
      var l = se;
      if (l !== null) throw l;
    }
  }
  function Fe(l, t, a, e) {
    Gi = !1;
    var u = l.updateQueue;
    ca = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c, h = f.next;
      f.next = null, i === null ? n = h : i.next = h, i = f;
      var b = l.alternate;
      b !== null && (b = b.updateQueue, c = b.lastBaseUpdate, c !== i && (c === null ? b.firstBaseUpdate = h : c.next = h, b.lastBaseUpdate = f));
    }
    if (n !== null) {
      var T = u.baseState;
      i = 0, b = h = f = null, c = n;
      do {
        var y = c.lane & -536870913, S = y !== c.lane;
        if (S ? (W & y) === y : (e & y) === y) {
          y !== 0 && y === fe && (Gi = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var D = l, q = c;
            y = t;
            var fl = a;
            switch (q.tag) {
              case 1:
                if (D = q.payload, typeof D == "function") {
                  T = D.call(fl, T, y);
                  break l;
                }
                T = D;
                break l;
              case 3:
                D.flags = D.flags & -65537 | 128;
              case 0:
                if (D = q.payload, y = typeof D == "function" ? D.call(fl, T, y) : D, y == null) break l;
                T = C({}, T, y);
                break l;
              case 2:
                ca = !0;
            }
          }
          y = c.callback, y !== null && (l.flags |= 64, S && (l.flags |= 8192), S = u.callbacks, S === null ? u.callbacks = [y] : S.push(y));
        } else
          S = {
            lane: y,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, b === null ? (h = b = S, f = T) : b = b.next = S, i |= y;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          S = c, c = S.next, S.next = null, u.lastBaseUpdate = S, u.shared.pending = null;
        }
      } while (!0);
      b === null && (f = T), u.baseState = f, u.firstBaseUpdate = h, u.lastBaseUpdate = b, n === null && (u.shared.lanes = 0), ha |= i, l.lanes = i, l.memoizedState = T;
    }
  }
  function js(l, t) {
    if (typeof l != "function")
      throw Error(v(191, l));
    l.call(t);
  }
  function Rs(l, t) {
    var a = l.callbacks;
    if (a !== null)
      for (l.callbacks = null, l = 0; l < a.length; l++)
        js(a[l], t);
  }
  var me = s(null), Iu = s(0);
  function Hs(l, t) {
    l = kt, O(Iu, l), O(me, t), kt = l | t.baseLanes;
  }
  function Qi() {
    O(Iu, kt), O(me, me.current);
  }
  function Xi() {
    kt = Iu.current, E(me), E(Iu);
  }
  var ft = s(null), zt = null;
  function oa(l) {
    var t = l.alternate;
    O(zl, zl.current & 1), O(ft, l), zt === null && (t === null || me.current !== null || t.memoizedState !== null) && (zt = l);
  }
  function Zi(l) {
    O(zl, zl.current), O(ft, l), zt === null && (zt = l);
  }
  function Cs(l) {
    l.tag === 22 ? (O(zl, zl.current), O(ft, l), zt === null && (zt = l)) : da();
  }
  function da() {
    O(zl, zl.current), O(ft, ft.current);
  }
  function st(l) {
    E(ft), zt === l && (zt = null), E(zl);
  }
  var zl = s(0);
  function Pu(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || $c(a) || Wc(a)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Zt = 0, X = null, il = null, Al = null, ln = !1, re = !1, Qa = !1, tn = 0, Ie = 0, he = null, Lm = 0;
  function Sl() {
    throw Error(v(321));
  }
  function Li(l, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < l.length; a++)
      if (!it(l[a], t[a])) return !1;
    return !0;
  }
  function Vi(l, t, a, e, u, n) {
    return Zt = n, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, p.H = l === null || l.memoizedState === null ? po : nc, Qa = !1, n = a(e, u), Qa = !1, re && (n = Bs(
      t,
      a,
      e,
      u
    )), qs(l), n;
  }
  function qs(l) {
    p.H = tu;
    var t = il !== null && il.next !== null;
    if (Zt = 0, Al = il = X = null, ln = !1, Ie = 0, he = null, t) throw Error(v(300));
    l === null || xl || (l = l.dependencies, l !== null && Ku(l) && (xl = !0));
  }
  function Bs(l, t, a, e) {
    X = l;
    var u = 0;
    do {
      if (re && (he = null), Ie = 0, re = !1, 25 <= u) throw Error(v(301));
      if (u += 1, Al = il = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      p.H = bo, n = t(a, e);
    } while (re);
    return n;
  }
  function Vm() {
    var l = p.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Pe(t) : t, l = l.useState()[0], (il !== null ? il.memoizedState : null) !== l && (X.flags |= 1024), t;
  }
  function Ki() {
    var l = tn !== 0;
    return tn = 0, l;
  }
  function Ji(l, t, a) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~a;
  }
  function wi(l) {
    if (ln) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      ln = !1;
    }
    Zt = 0, Al = il = X = null, re = !1, Ie = tn = 0, he = null;
  }
  function Vl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Al === null ? X.memoizedState = Al = l : Al = Al.next = l, Al;
  }
  function El() {
    if (il === null) {
      var l = X.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = il.next;
    var t = Al === null ? X.memoizedState : Al.next;
    if (t !== null)
      Al = t, il = l;
    else {
      if (l === null)
        throw X.alternate === null ? Error(v(467)) : Error(v(310));
      il = l, l = {
        memoizedState: il.memoizedState,
        baseState: il.baseState,
        baseQueue: il.baseQueue,
        queue: il.queue,
        next: null
      }, Al === null ? X.memoizedState = Al = l : Al = Al.next = l;
    }
    return Al;
  }
  function an() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Pe(l) {
    var t = Ie;
    return Ie += 1, he === null && (he = []), l = Os(he, l, t), t = X, (Al === null ? t.memoizedState : Al.next) === null && (t = t.alternate, p.H = t === null || t.memoizedState === null ? po : nc), l;
  }
  function en(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Pe(l);
      if (l.$$typeof === Ml) return ql(l);
    }
    throw Error(v(438, String(l)));
  }
  function $i(l) {
    var t = null, a = X.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var e = X.alternate;
      e !== null && (e = e.updateQueue, e !== null && (e = e.memoCache, e != null && (t = {
        data: e.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = an(), X.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(l), e = 0; e < l; e++)
        a[e] = Ht;
    return t.index++, a;
  }
  function Lt(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function un(l) {
    var t = El();
    return Wi(t, il, l);
  }
  function Wi(l, t, a) {
    var e = l.queue;
    if (e === null) throw Error(v(311));
    e.lastRenderedReducer = a;
    var u = l.baseQueue, n = e.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, e.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, f = null, h = t, b = !1;
      do {
        var T = h.lane & -536870913;
        if (T !== h.lane ? (W & T) === T : (Zt & T) === T) {
          var y = h.revertLane;
          if (y === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }), T === fe && (b = !0);
          else if ((Zt & y) === y) {
            h = h.next, y === fe && (b = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: h.revertLane,
              gesture: null,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }, f === null ? (c = f = T, i = n) : f = f.next = T, X.lanes |= y, ha |= y;
          T = h.action, Qa && a(n, T), n = h.hasEagerState ? h.eagerState : a(n, T);
        } else
          y = {
            lane: T,
            revertLane: h.revertLane,
            gesture: h.gesture,
            action: h.action,
            hasEagerState: h.hasEagerState,
            eagerState: h.eagerState,
            next: null
          }, f === null ? (c = f = y, i = n) : f = f.next = y, X.lanes |= T, ha |= T;
        h = h.next;
      } while (h !== null && h !== t);
      if (f === null ? i = n : f.next = c, !it(n, l.memoizedState) && (xl = !0, b && (a = se, a !== null)))
        throw a;
      l.memoizedState = n, l.baseState = i, l.baseQueue = f, e.lastRenderedState = n;
    }
    return u === null && (e.lanes = 0), [l.memoizedState, e.dispatch];
  }
  function ki(l) {
    var t = El(), a = t.queue;
    if (a === null) throw Error(v(311));
    a.lastRenderedReducer = l;
    var e = a.dispatch, u = a.pending, n = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      it(n, t.memoizedState) || (xl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), a.lastRenderedState = n;
    }
    return [n, e];
  }
  function Ys(l, t, a) {
    var e = X, u = El(), n = F;
    if (n) {
      if (a === void 0) throw Error(v(407));
      a = a();
    } else a = t();
    var i = !it(
      (il || u).memoizedState,
      a
    );
    if (i && (u.memoizedState = a, xl = !0), u = u.queue, Pi(Xs.bind(null, e, u, l), [
      l
    ]), u.getSnapshot !== t || i || Al !== null && Al.memoizedState.tag & 1) {
      if (e.flags |= 2048, ve(
        9,
        { destroy: void 0 },
        Qs.bind(
          null,
          e,
          u,
          a,
          t
        ),
        null
      ), ol === null) throw Error(v(349));
      n || (Zt & 127) !== 0 || Gs(e, t, a);
    }
    return a;
  }
  function Gs(l, t, a) {
    l.flags |= 16384, l = { getSnapshot: t, value: a }, t = X.updateQueue, t === null ? (t = an(), X.updateQueue = t, t.stores = [l]) : (a = t.stores, a === null ? t.stores = [l] : a.push(l));
  }
  function Qs(l, t, a, e) {
    t.value = a, t.getSnapshot = e, Zs(t) && Ls(l);
  }
  function Xs(l, t, a) {
    return a(function() {
      Zs(t) && Ls(l);
    });
  }
  function Zs(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var a = t();
      return !it(l, a);
    } catch {
      return !0;
    }
  }
  function Ls(l) {
    var t = Na(l, 2);
    t !== null && Fl(t, l, 2);
  }
  function Fi(l) {
    var t = Vl();
    if (typeof l == "function") {
      var a = l;
      if (l = a(), Qa) {
        la(!0);
        try {
          a();
        } finally {
          la(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Lt,
      lastRenderedState: l
    }, t;
  }
  function Vs(l, t, a, e) {
    return l.baseState = a, Wi(
      l,
      il,
      typeof e == "function" ? e : Lt
    );
  }
  function Km(l, t, a, e, u) {
    if (fn(l)) throw Error(v(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      p.T !== null ? a(!0) : n.isTransition = !1, e(n), a = t.pending, a === null ? (n.next = t.pending = n, Ks(t, n)) : (n.next = a.next, t.pending = a.next = n);
    }
  }
  function Ks(l, t) {
    var a = t.action, e = t.payload, u = l.state;
    if (t.isTransition) {
      var n = p.T, i = {};
      p.T = i;
      try {
        var c = a(u, e), f = p.S;
        f !== null && f(i, c), Js(l, t, c);
      } catch (h) {
        Ii(l, t, h);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), p.T = n;
      }
    } else
      try {
        n = a(u, e), Js(l, t, n);
      } catch (h) {
        Ii(l, t, h);
      }
  }
  function Js(l, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(e) {
        ws(l, t, e);
      },
      function(e) {
        return Ii(l, t, e);
      }
    ) : ws(l, t, a);
  }
  function ws(l, t, a) {
    t.status = "fulfilled", t.value = a, $s(t), l.state = a, t = l.pending, t !== null && (a = t.next, a === t ? l.pending = null : (a = a.next, t.next = a, Ks(l, a)));
  }
  function Ii(l, t, a) {
    var e = l.pending;
    if (l.pending = null, e !== null) {
      e = e.next;
      do
        t.status = "rejected", t.reason = a, $s(t), t = t.next;
      while (t !== e);
    }
    l.action = null;
  }
  function $s(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function Ws(l, t) {
    return t;
  }
  function ks(l, t) {
    if (F) {
      var a = ol.formState;
      if (a !== null) {
        l: {
          var e = X;
          if (F) {
            if (ml) {
              t: {
                for (var u = ml, n = bt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Et(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                ml = Et(
                  u.nextSibling
                ), e = u.data === "F!";
                break l;
              }
            }
            na(e);
          }
          e = !1;
        }
        e && (t = a[0]);
      }
    }
    return a = Vl(), a.memoizedState = a.baseState = t, e = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ws,
      lastRenderedState: t
    }, a.queue = e, a = yo.bind(
      null,
      X,
      e
    ), e.dispatch = a, e = Fi(!1), n = uc.bind(
      null,
      X,
      !1,
      e.queue
    ), e = Vl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, e.queue = u, a = Km.bind(
      null,
      X,
      u,
      n,
      a
    ), u.dispatch = a, e.memoizedState = l, [t, a, !1];
  }
  function Fs(l) {
    var t = El();
    return Is(t, il, l);
  }
  function Is(l, t, a) {
    if (t = Wi(
      l,
      t,
      Ws
    )[0], l = un(Lt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var e = Pe(t);
      } catch (i) {
        throw i === oe ? $u : i;
      }
    else e = t;
    t = El();
    var u = t.queue, n = u.dispatch;
    return a !== t.memoizedState && (X.flags |= 2048, ve(
      9,
      { destroy: void 0 },
      Jm.bind(null, u, a),
      null
    )), [e, n, l];
  }
  function Jm(l, t) {
    l.action = t;
  }
  function Ps(l) {
    var t = El(), a = il;
    if (a !== null)
      return Is(t, a, l);
    El(), t = t.memoizedState, a = El();
    var e = a.queue.dispatch;
    return a.memoizedState = l, [t, e, !1];
  }
  function ve(l, t, a, e) {
    return l = { tag: l, create: a, deps: e, inst: t, next: null }, t = X.updateQueue, t === null && (t = an(), X.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = l.next = l : (e = a.next, a.next = l, l.next = e, t.lastEffect = l), l;
  }
  function lo() {
    return El().memoizedState;
  }
  function nn(l, t, a, e) {
    var u = Vl();
    X.flags |= l, u.memoizedState = ve(
      1 | t,
      { destroy: void 0 },
      a,
      e === void 0 ? null : e
    );
  }
  function cn(l, t, a, e) {
    var u = El();
    e = e === void 0 ? null : e;
    var n = u.memoizedState.inst;
    il !== null && e !== null && Li(e, il.memoizedState.deps) ? u.memoizedState = ve(t, n, a, e) : (X.flags |= l, u.memoizedState = ve(
      1 | t,
      n,
      a,
      e
    ));
  }
  function to(l, t) {
    nn(8390656, 8, l, t);
  }
  function Pi(l, t) {
    cn(2048, 8, l, t);
  }
  function wm(l) {
    X.flags |= 4;
    var t = X.updateQueue;
    if (t === null)
      t = an(), X.updateQueue = t, t.events = [l];
    else {
      var a = t.events;
      a === null ? t.events = [l] : a.push(l);
    }
  }
  function ao(l) {
    var t = El().memoizedState;
    return wm({ ref: t, nextImpl: l }), function() {
      if ((al & 2) !== 0) throw Error(v(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function eo(l, t) {
    return cn(4, 2, l, t);
  }
  function uo(l, t) {
    return cn(4, 4, l, t);
  }
  function no(l, t) {
    if (typeof t == "function") {
      l = l();
      var a = t(l);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function io(l, t, a) {
    a = a != null ? a.concat([l]) : null, cn(4, 4, no.bind(null, t, l), a);
  }
  function lc() {
  }
  function co(l, t) {
    var a = El();
    t = t === void 0 ? null : t;
    var e = a.memoizedState;
    return t !== null && Li(t, e[1]) ? e[0] : (a.memoizedState = [l, t], l);
  }
  function fo(l, t) {
    var a = El();
    t = t === void 0 ? null : t;
    var e = a.memoizedState;
    if (t !== null && Li(t, e[1]))
      return e[0];
    if (e = l(), Qa) {
      la(!0);
      try {
        l();
      } finally {
        la(!1);
      }
    }
    return a.memoizedState = [e, t], e;
  }
  function tc(l, t, a) {
    return a === void 0 || (Zt & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = a, l = od(), X.lanes |= l, ha |= l, a);
  }
  function so(l, t, a, e) {
    return it(a, t) ? a : me.current !== null ? (l = tc(l, a, e), it(l, t) || (xl = !0), l) : (Zt & 42) === 0 || (Zt & 1073741824) !== 0 && (W & 261930) === 0 ? (xl = !0, l.memoizedState = a) : (l = od(), X.lanes |= l, ha |= l, t);
  }
  function oo(l, t, a, e, u) {
    var n = m.p;
    m.p = n !== 0 && 8 > n ? n : 8;
    var i = p.T, c = {};
    p.T = c, uc(l, !1, t, a);
    try {
      var f = u(), h = p.S;
      if (h !== null && h(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var b = Zm(
          f,
          e
        );
        lu(
          l,
          t,
          b,
          mt(l)
        );
      } else
        lu(
          l,
          t,
          e,
          mt(l)
        );
    } catch (T) {
      lu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        mt()
      );
    } finally {
      m.p = n, i !== null && c.types !== null && (i.types = c.types), p.T = i;
    }
  }
  function $m() {
  }
  function ac(l, t, a, e) {
    if (l.tag !== 5) throw Error(v(476));
    var u = mo(l).queue;
    oo(
      l,
      u,
      t,
      U,
      a === null ? $m : function() {
        return ro(l), a(e);
      }
    );
  }
  function mo(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: U,
      baseState: U,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Lt,
        lastRenderedState: U
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Lt,
        lastRenderedState: a
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function ro(l) {
    var t = mo(l);
    t.next === null && (t = l.alternate.memoizedState), lu(
      l,
      t.next.queue,
      {},
      mt()
    );
  }
  function ec() {
    return ql(gu);
  }
  function ho() {
    return El().memoizedState;
  }
  function vo() {
    return El().memoizedState;
  }
  function Wm(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = mt();
          l = fa(a);
          var e = sa(t, l, a);
          e !== null && (Fl(e, t, a), We(e, t, a)), t = { cache: ji() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function km(l, t, a) {
    var e = mt();
    a = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fn(l) ? go(t, a) : (a = zi(l, t, a, e), a !== null && (Fl(a, l, e), So(a, t, e)));
  }
  function yo(l, t, a) {
    var e = mt();
    lu(l, t, a, e);
  }
  function lu(l, t, a, e) {
    var u = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (fn(l)) go(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, a);
          if (u.hasEagerState = !0, u.eagerState = c, it(c, i))
            return Xu(l, t, u, 0), ol === null && Qu(), !1;
        } catch {
        }
      if (a = zi(l, t, u, e), a !== null)
        return Fl(a, l, e), So(a, t, e), !0;
    }
    return !1;
  }
  function uc(l, t, a, e) {
    if (e = {
      lane: 2,
      revertLane: qc(),
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fn(l)) {
      if (t) throw Error(v(479));
    } else
      t = zi(
        l,
        a,
        e,
        2
      ), t !== null && Fl(t, l, 2);
  }
  function fn(l) {
    var t = l.alternate;
    return l === X || t !== null && t === X;
  }
  function go(l, t) {
    re = ln = !0;
    var a = l.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), l.pending = t;
  }
  function So(l, t, a) {
    if ((a & 4194048) !== 0) {
      var e = t.lanes;
      e &= l.pendingLanes, a |= e, t.lanes = a, Ef(l, a);
    }
  }
  var tu = {
    readContext: ql,
    use: en,
    useCallback: Sl,
    useContext: Sl,
    useEffect: Sl,
    useImperativeHandle: Sl,
    useLayoutEffect: Sl,
    useInsertionEffect: Sl,
    useMemo: Sl,
    useReducer: Sl,
    useRef: Sl,
    useState: Sl,
    useDebugValue: Sl,
    useDeferredValue: Sl,
    useTransition: Sl,
    useSyncExternalStore: Sl,
    useId: Sl,
    useHostTransitionStatus: Sl,
    useFormState: Sl,
    useActionState: Sl,
    useOptimistic: Sl,
    useMemoCache: Sl,
    useCacheRefresh: Sl
  };
  tu.useEffectEvent = Sl;
  var po = {
    readContext: ql,
    use: en,
    useCallback: function(l, t) {
      return Vl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: ql,
    useEffect: to,
    useImperativeHandle: function(l, t, a) {
      a = a != null ? a.concat([l]) : null, nn(
        4194308,
        4,
        no.bind(null, t, l),
        a
      );
    },
    useLayoutEffect: function(l, t) {
      return nn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      nn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var a = Vl();
      t = t === void 0 ? null : t;
      var e = l();
      if (Qa) {
        la(!0);
        try {
          l();
        } finally {
          la(!1);
        }
      }
      return a.memoizedState = [e, t], e;
    },
    useReducer: function(l, t, a) {
      var e = Vl();
      if (a !== void 0) {
        var u = a(t);
        if (Qa) {
          la(!0);
          try {
            a(t);
          } finally {
            la(!1);
          }
        }
      } else u = t;
      return e.memoizedState = e.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, e.queue = l, l = l.dispatch = km.bind(
        null,
        X,
        l
      ), [e.memoizedState, l];
    },
    useRef: function(l) {
      var t = Vl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Fi(l);
      var t = l.queue, a = yo.bind(null, X, t);
      return t.dispatch = a, [l.memoizedState, a];
    },
    useDebugValue: lc,
    useDeferredValue: function(l, t) {
      var a = Vl();
      return tc(a, l, t);
    },
    useTransition: function() {
      var l = Fi(!1);
      return l = oo.bind(
        null,
        X,
        l.queue,
        !0,
        !1
      ), Vl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, a) {
      var e = X, u = Vl();
      if (F) {
        if (a === void 0)
          throw Error(v(407));
        a = a();
      } else {
        if (a = t(), ol === null)
          throw Error(v(349));
        (W & 127) !== 0 || Gs(e, t, a);
      }
      u.memoizedState = a;
      var n = { value: a, getSnapshot: t };
      return u.queue = n, to(Xs.bind(null, e, n, l), [
        l
      ]), e.flags |= 2048, ve(
        9,
        { destroy: void 0 },
        Qs.bind(
          null,
          e,
          n,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var l = Vl(), t = ol.identifierPrefix;
      if (F) {
        var a = Dt, e = Ut;
        a = (e & ~(1 << 32 - nt(e) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = tn++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Lm++, t = "_" + t + "r_" + a.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: ec,
    useFormState: ks,
    useActionState: ks,
    useOptimistic: function(l) {
      var t = Vl();
      t.memoizedState = t.baseState = l;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = uc.bind(
        null,
        X,
        !0,
        a
      ), a.dispatch = t, [l, t];
    },
    useMemoCache: $i,
    useCacheRefresh: function() {
      return Vl().memoizedState = Wm.bind(
        null,
        X
      );
    },
    useEffectEvent: function(l) {
      var t = Vl(), a = { impl: l };
      return t.memoizedState = a, function() {
        if ((al & 2) !== 0)
          throw Error(v(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, nc = {
    readContext: ql,
    use: en,
    useCallback: co,
    useContext: ql,
    useEffect: Pi,
    useImperativeHandle: io,
    useInsertionEffect: eo,
    useLayoutEffect: uo,
    useMemo: fo,
    useReducer: un,
    useRef: lo,
    useState: function() {
      return un(Lt);
    },
    useDebugValue: lc,
    useDeferredValue: function(l, t) {
      var a = El();
      return so(
        a,
        il.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = un(Lt)[0], t = El().memoizedState;
      return [
        typeof l == "boolean" ? l : Pe(l),
        t
      ];
    },
    useSyncExternalStore: Ys,
    useId: ho,
    useHostTransitionStatus: ec,
    useFormState: Fs,
    useActionState: Fs,
    useOptimistic: function(l, t) {
      var a = El();
      return Vs(a, il, l, t);
    },
    useMemoCache: $i,
    useCacheRefresh: vo
  };
  nc.useEffectEvent = ao;
  var bo = {
    readContext: ql,
    use: en,
    useCallback: co,
    useContext: ql,
    useEffect: Pi,
    useImperativeHandle: io,
    useInsertionEffect: eo,
    useLayoutEffect: uo,
    useMemo: fo,
    useReducer: ki,
    useRef: lo,
    useState: function() {
      return ki(Lt);
    },
    useDebugValue: lc,
    useDeferredValue: function(l, t) {
      var a = El();
      return il === null ? tc(a, l, t) : so(
        a,
        il.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = ki(Lt)[0], t = El().memoizedState;
      return [
        typeof l == "boolean" ? l : Pe(l),
        t
      ];
    },
    useSyncExternalStore: Ys,
    useId: ho,
    useHostTransitionStatus: ec,
    useFormState: Ps,
    useActionState: Ps,
    useOptimistic: function(l, t) {
      var a = El();
      return il !== null ? Vs(a, il, l, t) : (a.baseState = l, [l, a.queue.dispatch]);
    },
    useMemoCache: $i,
    useCacheRefresh: vo
  };
  bo.useEffectEvent = ao;
  function ic(l, t, a, e) {
    t = l.memoizedState, a = a(e, t), a = a == null ? t : C({}, t, a), l.memoizedState = a, l.lanes === 0 && (l.updateQueue.baseState = a);
  }
  var cc = {
    enqueueSetState: function(l, t, a) {
      l = l._reactInternals;
      var e = mt(), u = fa(e);
      u.payload = t, a != null && (u.callback = a), t = sa(l, u, e), t !== null && (Fl(t, l, e), We(t, l, e));
    },
    enqueueReplaceState: function(l, t, a) {
      l = l._reactInternals;
      var e = mt(), u = fa(e);
      u.tag = 1, u.payload = t, a != null && (u.callback = a), t = sa(l, u, e), t !== null && (Fl(t, l, e), We(t, l, e));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var a = mt(), e = fa(a);
      e.tag = 2, t != null && (e.callback = t), t = sa(l, e, a), t !== null && (Fl(t, l, a), We(t, l, a));
    }
  };
  function zo(l, t, a, e, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(e, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Xe(a, e) || !Xe(u, n) : !0;
  }
  function Eo(l, t, a, e) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, e), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, e), t.state !== l && cc.enqueueReplaceState(t, t.state, null);
  }
  function Xa(l, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var e in t)
        e !== "ref" && (a[e] = t[e]);
    }
    if (l = l.defaultProps) {
      a === t && (a = C({}, a));
      for (var u in l)
        a[u] === void 0 && (a[u] = l[u]);
    }
    return a;
  }
  function To(l) {
    Gu(l);
  }
  function Ao(l) {
    console.error(l);
  }
  function xo(l) {
    Gu(l);
  }
  function sn(l, t) {
    try {
      var a = l.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function _o(l, t, a) {
    try {
      var e = l.onCaughtError;
      e(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function fc(l, t, a) {
    return a = fa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      sn(l, t);
    }, a;
  }
  function Oo(l) {
    return l = fa(l), l.tag = 3, l;
  }
  function Mo(l, t, a, e) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = e.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        _o(t, a, e);
      };
    }
    var i = a.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      _o(t, a, e), typeof u != "function" && (va === null ? va = /* @__PURE__ */ new Set([this]) : va.add(this));
      var c = e.stack;
      this.componentDidCatch(e.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Fm(l, t, a, e, u) {
    if (a.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
      if (t = a.alternate, t !== null && ce(
        t,
        a,
        u,
        !0
      ), a = ft.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return zt === null ? zn() : a.alternate === null && pl === 0 && (pl = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, e === Wu ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([e]) : t.add(e), Rc(l, e, u)), !1;
          case 22:
            return a.flags |= 65536, e === Wu ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([e])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([e]) : a.add(e)), Rc(l, e, u)), !1;
        }
        throw Error(v(435, a.tag));
      }
      return Rc(l, e, u), zn(), !1;
    }
    if (F)
      return t = ft.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, e !== Oi && (l = Error(v(422), { cause: e }), Ve(gt(l, a)))) : (e !== Oi && (t = Error(v(423), {
        cause: e
      }), Ve(
        gt(t, a)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, e = gt(e, a), u = fc(
        l.stateNode,
        e,
        u
      ), Yi(l, u), pl !== 4 && (pl = 2)), !1;
    var n = Error(v(520), { cause: e });
    if (n = gt(n, a), su === null ? su = [n] : su.push(n), pl !== 4 && (pl = 2), t === null) return !0;
    e = gt(e, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, l = u & -u, a.lanes |= l, l = fc(a.stateNode, e, l), Yi(a, l), !1;
        case 1:
          if (t = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (va === null || !va.has(n))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = Oo(u), Mo(
              u,
              l,
              a,
              e
            ), Yi(a, u), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var sc = Error(v(461)), xl = !1;
  function Bl(l, t, a, e) {
    t.child = l === null ? Ns(t, null, a, e) : Ga(
      t,
      l.child,
      a,
      e
    );
  }
  function Uo(l, t, a, e, u) {
    a = a.render;
    var n = t.ref;
    if ("ref" in e) {
      var i = {};
      for (var c in e)
        c !== "ref" && (i[c] = e[c]);
    } else i = e;
    return Ca(t), e = Vi(
      l,
      t,
      a,
      i,
      n,
      u
    ), c = Ki(), l !== null && !xl ? (Ji(l, t, u), Vt(l, t, u)) : (F && c && xi(t), t.flags |= 1, Bl(l, t, e, u), t.child);
  }
  function Do(l, t, a, e, u) {
    if (l === null) {
      var n = a.type;
      return typeof n == "function" && !Ei(n) && n.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = n, No(
        l,
        t,
        n,
        e,
        u
      )) : (l = Lu(
        a.type,
        null,
        e,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !gc(l, u)) {
      var i = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Xe, a(i, e) && l.ref === t.ref)
        return Vt(l, t, u);
    }
    return t.flags |= 1, l = Yt(n, e), l.ref = t.ref, l.return = t, t.child = l;
  }
  function No(l, t, a, e, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Xe(n, e) && l.ref === t.ref)
        if (xl = !1, t.pendingProps = e = n, gc(l, u))
          (l.flags & 131072) !== 0 && (xl = !0);
        else
          return t.lanes = l.lanes, Vt(l, t, u);
    }
    return oc(
      l,
      t,
      a,
      e,
      u
    );
  }
  function jo(l, t, a, e) {
    var u = e.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, l !== null) {
          for (e = t.child = l.child, u = 0; e !== null; )
            u = u | e.lanes | e.childLanes, e = e.sibling;
          e = u & ~n;
        } else e = 0, t.child = null;
        return Ro(
          l,
          t,
          n,
          a,
          e
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && wu(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Hs(t, n) : Qi(), Cs(t);
      else
        return e = t.lanes = 536870912, Ro(
          l,
          t,
          n !== null ? n.baseLanes | a : a,
          a,
          e
        );
    } else
      n !== null ? (wu(t, n.cachePool), Hs(t, n), da(), t.memoizedState = null) : (l !== null && wu(t, null), Qi(), da());
    return Bl(l, t, u, a), t.child;
  }
  function au(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ro(l, t, a, e, u) {
    var n = Hi();
    return n = n === null ? null : { parent: Tl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, l !== null && wu(t, null), Qi(), Cs(t), l !== null && ce(l, t, e, !0), t.childLanes = u, null;
  }
  function on(l, t) {
    return t = mn(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Ho(l, t, a) {
    return Ga(t, l.child, null, a), l = on(t, t.pendingProps), l.flags |= 2, st(t), t.memoizedState = null, l;
  }
  function Im(l, t, a) {
    var e = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (F) {
        if (e.mode === "hidden")
          return l = on(t, e), t.lanes = 536870912, au(null, l);
        if (Zi(t), (l = ml) ? (l = Jd(
          l,
          bt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ea !== null ? { id: Ut, overflow: Dt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = ys(l), a.return = t, t.child = a, Cl = t, ml = null)) : l = null, l === null) throw na(t);
        return t.lanes = 536870912, null;
      }
      return on(t, e);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Zi(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Ho(
            l,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(v(558));
      else if (xl || ce(l, t, a, !1), u = (a & l.childLanes) !== 0, xl || u) {
        if (e = ol, e !== null && (i = Tf(e, a), i !== 0 && i !== n.retryLane))
          throw n.retryLane = i, Na(l, i), Fl(e, l, i), sc;
        zn(), t = Ho(
          l,
          t,
          a
        );
      } else
        l = n.treeContext, ml = Et(i.nextSibling), Cl = t, F = !0, ua = null, bt = !1, l !== null && ps(t, l), t = on(t, e), t.flags |= 4096;
      return t;
    }
    return l = Yt(l.child, {
      mode: e.mode,
      children: e.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function dn(l, t) {
    var a = t.ref;
    if (a === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(v(284));
      (l === null || l.ref !== a) && (t.flags |= 4194816);
    }
  }
  function oc(l, t, a, e, u) {
    return Ca(t), a = Vi(
      l,
      t,
      a,
      e,
      void 0,
      u
    ), e = Ki(), l !== null && !xl ? (Ji(l, t, u), Vt(l, t, u)) : (F && e && xi(t), t.flags |= 1, Bl(l, t, a, u), t.child);
  }
  function Co(l, t, a, e, u, n) {
    return Ca(t), t.updateQueue = null, a = Bs(
      t,
      e,
      a,
      u
    ), qs(l), e = Ki(), l !== null && !xl ? (Ji(l, t, n), Vt(l, t, n)) : (F && e && xi(t), t.flags |= 1, Bl(l, t, a, n), t.child);
  }
  function qo(l, t, a, e, u) {
    if (Ca(t), t.stateNode === null) {
      var n = ee, i = a.contextType;
      typeof i == "object" && i !== null && (n = ql(i)), n = new a(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = cc, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, qi(t), i = a.contextType, n.context = typeof i == "object" && i !== null ? ql(i) : ee, n.state = t.memoizedState, i = a.getDerivedStateFromProps, typeof i == "function" && (ic(
        t,
        a,
        i,
        e
      ), n.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && cc.enqueueReplaceState(n, n.state, null), Fe(t, e, n, u), ke(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, f = Xa(a, c);
      n.props = f;
      var h = n.context, b = a.contextType;
      i = ee, typeof b == "object" && b !== null && (i = ql(b));
      var T = a.getDerivedStateFromProps;
      b = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, b || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || h !== i) && Eo(
        t,
        n,
        e,
        i
      ), ca = !1;
      var y = t.memoizedState;
      n.state = y, Fe(t, e, n, u), ke(), h = t.memoizedState, c || y !== h || ca ? (typeof T == "function" && (ic(
        t,
        a,
        T,
        e
      ), h = t.memoizedState), (f = ca || zo(
        t,
        a,
        f,
        e,
        y,
        h,
        i
      )) ? (b || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = h), n.props = e, n.state = h, n.context = i, e = f) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1);
    } else {
      n = t.stateNode, Bi(l, t), i = t.memoizedProps, b = Xa(a, i), n.props = b, T = t.pendingProps, y = n.context, h = a.contextType, f = ee, typeof h == "object" && h !== null && (f = ql(h)), c = a.getDerivedStateFromProps, (h = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== T || y !== f) && Eo(
        t,
        n,
        e,
        f
      ), ca = !1, y = t.memoizedState, n.state = y, Fe(t, e, n, u), ke();
      var S = t.memoizedState;
      i !== T || y !== S || ca || l !== null && l.dependencies !== null && Ku(l.dependencies) ? (typeof c == "function" && (ic(
        t,
        a,
        c,
        e
      ), S = t.memoizedState), (b = ca || zo(
        t,
        a,
        b,
        e,
        y,
        S,
        f
      ) || l !== null && l.dependencies !== null && Ku(l.dependencies)) ? (h || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, S, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        S,
        f
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = S), n.props = e, n.state = S, n.context = f, e = b) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && y === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && y === l.memoizedState || (t.flags |= 1024), e = !1);
    }
    return n = e, dn(l, t), e = (t.flags & 128) !== 0, n || e ? (n = t.stateNode, a = e && typeof a.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && e ? (t.child = Ga(
      t,
      l.child,
      null,
      u
    ), t.child = Ga(
      t,
      null,
      a,
      u
    )) : Bl(l, t, a, u), t.memoizedState = n.state, l = t.child) : l = Vt(
      l,
      t,
      u
    ), l;
  }
  function Bo(l, t, a, e) {
    return Ra(), t.flags |= 256, Bl(l, t, a, e), t.child;
  }
  var dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function mc(l) {
    return { baseLanes: l, cachePool: xs() };
  }
  function rc(l, t, a) {
    return l = l !== null ? l.childLanes & ~a : 0, t && (l |= dt), l;
  }
  function Yo(l, t, a) {
    var e = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (zl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (F) {
        if (u ? oa(t) : da(), (l = ml) ? (l = Jd(
          l,
          bt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ea !== null ? { id: Ut, overflow: Dt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = ys(l), a.return = t, t.child = a, Cl = t, ml = null)) : l = null, l === null) throw na(t);
        return Wc(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = e.children;
      return e = e.fallback, u ? (da(), u = t.mode, c = mn(
        { mode: "hidden", children: c },
        u
      ), e = ja(
        e,
        u,
        a,
        null
      ), c.return = t, e.return = t, c.sibling = e, t.child = c, e = t.child, e.memoizedState = mc(a), e.childLanes = rc(
        l,
        i,
        a
      ), t.memoizedState = dc, au(null, e)) : (oa(t), hc(t, c));
    }
    var f = l.memoizedState;
    if (f !== null && (c = f.dehydrated, c !== null)) {
      if (n)
        t.flags & 256 ? (oa(t), t.flags &= -257, t = vc(
          l,
          t,
          a
        )) : t.memoizedState !== null ? (da(), t.child = l.child, t.flags |= 128, t = null) : (da(), c = e.fallback, u = t.mode, e = mn(
          { mode: "visible", children: e.children },
          u
        ), c = ja(
          c,
          u,
          a,
          null
        ), c.flags |= 2, e.return = t, c.return = t, e.sibling = c, t.child = e, Ga(
          t,
          l.child,
          null,
          a
        ), e = t.child, e.memoizedState = mc(a), e.childLanes = rc(
          l,
          i,
          a
        ), t.memoizedState = dc, t = au(null, e));
      else if (oa(t), Wc(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var h = i.dgst;
        i = h, e = Error(v(419)), e.stack = "", e.digest = i, Ve({ value: e, source: null, stack: null }), t = vc(
          l,
          t,
          a
        );
      } else if (xl || ce(l, t, a, !1), i = (a & l.childLanes) !== 0, xl || i) {
        if (i = ol, i !== null && (e = Tf(i, a), e !== 0 && e !== f.retryLane))
          throw f.retryLane = e, Na(l, e), Fl(i, l, e), sc;
        $c(c) || zn(), t = vc(
          l,
          t,
          a
        );
      } else
        $c(c) ? (t.flags |= 192, t.child = l.child, t = null) : (l = f.treeContext, ml = Et(
          c.nextSibling
        ), Cl = t, F = !0, ua = null, bt = !1, l !== null && ps(t, l), t = hc(
          t,
          e.children
        ), t.flags |= 4096);
      return t;
    }
    return u ? (da(), c = e.fallback, u = t.mode, f = l.child, h = f.sibling, e = Yt(f, {
      mode: "hidden",
      children: e.children
    }), e.subtreeFlags = f.subtreeFlags & 65011712, h !== null ? c = Yt(
      h,
      c
    ) : (c = ja(
      c,
      u,
      a,
      null
    ), c.flags |= 2), c.return = t, e.return = t, e.sibling = c, t.child = e, au(null, e), e = t.child, c = l.child.memoizedState, c === null ? c = mc(a) : (u = c.cachePool, u !== null ? (f = Tl._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = xs(), c = {
      baseLanes: c.baseLanes | a,
      cachePool: u
    }), e.memoizedState = c, e.childLanes = rc(
      l,
      i,
      a
    ), t.memoizedState = dc, au(l.child, e)) : (oa(t), a = l.child, l = a.sibling, a = Yt(a, {
      mode: "visible",
      children: e.children
    }), a.return = t, a.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = a, t.memoizedState = null, a);
  }
  function hc(l, t) {
    return t = mn(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function mn(l, t) {
    return l = ct(22, l, null, t), l.lanes = 0, l;
  }
  function vc(l, t, a) {
    return Ga(t, l.child, null, a), l = hc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Go(l, t, a) {
    l.lanes |= t;
    var e = l.alternate;
    e !== null && (e.lanes |= t), Di(l.return, t, a);
  }
  function yc(l, t, a, e, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: e,
      tail: a,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = e, i.tail = a, i.tailMode = u, i.treeForkCount = n);
  }
  function Qo(l, t, a) {
    var e = t.pendingProps, u = e.revealOrder, n = e.tail;
    e = e.children;
    var i = zl.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, O(zl, i), Bl(l, t, e, a), e = F ? Le : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && Go(l, a, t);
        else if (l.tag === 19)
          Go(l, a, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "forwards":
        for (a = t.child, u = null; a !== null; )
          l = a.alternate, l !== null && Pu(l) === null && (u = a), a = a.sibling;
        a = u, a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), yc(
          t,
          !1,
          u,
          a,
          n,
          e
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && Pu(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = a, a = u, u = l;
        }
        yc(
          t,
          !0,
          a,
          null,
          n,
          e
        );
        break;
      case "together":
        yc(
          t,
          !1,
          null,
          null,
          void 0,
          e
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Vt(l, t, a) {
    if (l !== null && (t.dependencies = l.dependencies), ha |= t.lanes, (a & t.childLanes) === 0)
      if (l !== null) {
        if (ce(
          l,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(v(153));
    if (t.child !== null) {
      for (l = t.child, a = Yt(l, l.pendingProps), t.child = a, a.return = t; l.sibling !== null; )
        l = l.sibling, a = a.sibling = Yt(l, l.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function gc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Ku(l)));
  }
  function Pm(l, t, a) {
    switch (t.tag) {
      case 3:
        Ll(t, t.stateNode.containerInfo), ia(t, Tl, l.memoizedState.cache), Ra();
        break;
      case 27:
      case 5:
        Me(t);
        break;
      case 4:
        Ll(t, t.stateNode.containerInfo);
        break;
      case 10:
        ia(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Zi(t), null;
        break;
      case 13:
        var e = t.memoizedState;
        if (e !== null)
          return e.dehydrated !== null ? (oa(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Yo(l, t, a) : (oa(t), l = Vt(
            l,
            t,
            a
          ), l !== null ? l.sibling : null);
        oa(t);
        break;
      case 19:
        var u = (l.flags & 128) !== 0;
        if (e = (a & t.childLanes) !== 0, e || (ce(
          l,
          t,
          a,
          !1
        ), e = (a & t.childLanes) !== 0), u) {
          if (e)
            return Qo(
              l,
              t,
              a
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), O(zl, zl.current), e) break;
        return null;
      case 22:
        return t.lanes = 0, jo(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        ia(t, Tl, l.memoizedState.cache);
    }
    return Vt(l, t, a);
  }
  function Xo(l, t, a) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        xl = !0;
      else {
        if (!gc(l, a) && (t.flags & 128) === 0)
          return xl = !1, Pm(
            l,
            t,
            a
          );
        xl = (l.flags & 131072) !== 0;
      }
    else
      xl = !1, F && (t.flags & 1048576) !== 0 && Ss(t, Le, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var e = t.pendingProps;
          if (l = Ba(t.elementType), t.type = l, typeof l == "function")
            Ei(l) ? (e = Xa(l, e), t.tag = 1, t = qo(
              null,
              t,
              l,
              e,
              a
            )) : (t.tag = 0, t = oc(
              null,
              t,
              l,
              e,
              a
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === Ql) {
                t.tag = 11, t = Uo(
                  null,
                  t,
                  l,
                  e,
                  a
                );
                break l;
              } else if (u === V) {
                t.tag = 14, t = Do(
                  null,
                  t,
                  l,
                  e,
                  a
                );
                break l;
              }
            }
            throw t = xt(l) || l, Error(v(306, t, ""));
          }
        }
        return t;
      case 0:
        return oc(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return e = t.type, u = Xa(
          e,
          t.pendingProps
        ), qo(
          l,
          t,
          e,
          u,
          a
        );
      case 3:
        l: {
          if (Ll(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(v(387));
          e = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Bi(l, t), Fe(t, e, null, a);
          var i = t.memoizedState;
          if (e = i.cache, ia(t, Tl, e), e !== n.cache && Ni(
            t,
            [Tl],
            a,
            !0
          ), ke(), e = i.element, n.isDehydrated)
            if (n = {
              element: e,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Bo(
                l,
                t,
                e,
                a
              );
              break l;
            } else if (e !== u) {
              u = gt(
                Error(v(424)),
                t
              ), Ve(u), t = Bo(
                l,
                t,
                e,
                a
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, ml = Et(l.firstChild), Cl = t, F = !0, ua = null, bt = !0, a = Ns(
                t,
                null,
                e,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (Ra(), e === u) {
              t = Vt(
                l,
                t,
                a
              );
              break l;
            }
            Bl(l, t, e, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return dn(l, t), l === null ? (a = Id(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : F || (a = t.type, l = t.pendingProps, e = Mn(
          K.current
        ).createElement(a), e[Hl] = t, e[Kl] = l, Yl(e, a, l), Dl(e), t.stateNode = e) : t.memoizedState = Id(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Me(t), l === null && F && (e = t.stateNode = Wd(
          t.type,
          t.pendingProps,
          K.current
        ), Cl = t, bt = !0, u = ml, pa(t.type) ? (kc = u, ml = Et(e.firstChild)) : ml = u), Bl(
          l,
          t,
          t.pendingProps.children,
          a
        ), dn(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && F && ((u = e = ml) && (e = Ur(
          e,
          t.type,
          t.pendingProps,
          bt
        ), e !== null ? (t.stateNode = e, Cl = t, ml = Et(e.firstChild), bt = !1, u = !0) : u = !1), u || na(t)), Me(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, e = n.children, Kc(u, n) ? e = null : i !== null && Kc(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Vi(
          l,
          t,
          Vm,
          null,
          null,
          a
        ), gu._currentValue = u), dn(l, t), Bl(l, t, e, a), t.child;
      case 6:
        return l === null && F && ((l = a = ml) && (a = Dr(
          a,
          t.pendingProps,
          bt
        ), a !== null ? (t.stateNode = a, Cl = t, ml = null, l = !0) : l = !1), l || na(t)), null;
      case 13:
        return Yo(l, t, a);
      case 4:
        return Ll(
          t,
          t.stateNode.containerInfo
        ), e = t.pendingProps, l === null ? t.child = Ga(
          t,
          null,
          e,
          a
        ) : Bl(l, t, e, a), t.child;
      case 11:
        return Uo(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return Bl(
          l,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return Bl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Bl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return e = t.pendingProps, ia(t, t.type, e.value), Bl(l, t, e.children, a), t.child;
      case 9:
        return u = t.type._context, e = t.pendingProps.children, Ca(t), u = ql(u), e = e(u), t.flags |= 1, Bl(l, t, e, a), t.child;
      case 14:
        return Do(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return No(
          l,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Qo(l, t, a);
      case 31:
        return Im(l, t, a);
      case 22:
        return jo(
          l,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return Ca(t), e = ql(Tl), l === null ? (u = Hi(), u === null && (u = ol, n = ji(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= a), u = n), t.memoizedState = { parent: e, cache: u }, qi(t), ia(t, Tl, u)) : ((l.lanes & a) !== 0 && (Bi(l, t), Fe(t, null, null, a), ke()), u = l.memoizedState, n = t.memoizedState, u.parent !== e ? (u = { parent: e, cache: e }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), ia(t, Tl, e)) : (e = n.cache, ia(t, Tl, e), e !== u.cache && Ni(
          t,
          [Tl],
          a,
          !0
        ))), Bl(
          l,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(v(156, t.tag));
  }
  function Kt(l) {
    l.flags |= 4;
  }
  function Sc(l, t, a, e, u) {
    if ((t = (l.mode & 32) !== 0) && (t = !1), t) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (hd()) l.flags |= 8192;
        else
          throw Ya = Wu, Ci;
    } else l.flags &= -16777217;
  }
  function Zo(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !e0(t))
      if (hd()) l.flags |= 8192;
      else
        throw Ya = Wu, Ci;
  }
  function rn(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? bf() : 536870912, l.lanes |= t, pe |= t);
  }
  function eu(l, t) {
    if (!F)
      switch (l.tailMode) {
        case "hidden":
          t = l.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? l.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = l.tail;
          for (var e = null; a !== null; )
            a.alternate !== null && (e = a), a = a.sibling;
          e === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : e.sibling = null;
      }
  }
  function rl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, a = 0, e = 0;
    if (t)
      for (var u = l.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags & 65011712, e |= u.flags & 65011712, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags, e |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= e, l.childLanes = a, t;
  }
  function lr(l, t, a) {
    var e = t.pendingProps;
    switch (_i(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return rl(t), null;
      case 1:
        return rl(t), null;
      case 3:
        return a = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), Xt(Tl), bl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (l === null || l.child === null) && (ie(t) ? Kt(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Mi())), rl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (Kt(t), n !== null ? (rl(t), Zo(t, n)) : (rl(t), Sc(
          t,
          u,
          null,
          e,
          a
        ))) : n ? n !== l.memoizedState ? (Kt(t), rl(t), Zo(t, n)) : (rl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && Kt(t), rl(t), Sc(
          t,
          u,
          l,
          e,
          a
        )), null;
      case 27:
        if (Tu(t), a = K.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && Kt(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(v(166));
            return rl(t), null;
          }
          l = N.current, ie(t) ? bs(t) : (l = Wd(u, e, a), t.stateNode = l, Kt(t));
        }
        return rl(t), null;
      case 5:
        if (Tu(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && Kt(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(v(166));
            return rl(t), null;
          }
          if (n = N.current, ie(t))
            bs(t);
          else {
            var i = Mn(
              K.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof e.is == "string" ? i.createElement("select", {
                      is: e.is
                    }) : i.createElement("select"), e.multiple ? n.multiple = !0 : e.size && (n.size = e.size);
                    break;
                  default:
                    n = typeof e.is == "string" ? i.createElement(u, { is: e.is }) : i.createElement(u);
                }
            }
            n[Hl] = t, n[Kl] = e;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (Yl(n, u, e), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!e.autoFocus;
                break l;
              case "img":
                e = !0;
                break l;
              default:
                e = !1;
            }
            e && Kt(t);
          }
        }
        return rl(t), Sc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== e && Kt(t);
        else {
          if (typeof e != "string" && t.stateNode === null)
            throw Error(v(166));
          if (l = K.current, ie(t)) {
            if (l = t.stateNode, a = t.memoizedProps, e = null, u = Cl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  e = u.memoizedProps;
              }
            l[Hl] = t, l = !!(l.nodeValue === a || e !== null && e.suppressHydrationWarning === !0 || Yd(l.nodeValue, a)), l || na(t, !0);
          } else
            l = Mn(l).createTextNode(
              e
            ), l[Hl] = t, t.stateNode = l;
        }
        return rl(t), null;
      case 31:
        if (a = t.memoizedState, l === null || l.memoizedState !== null) {
          if (e = ie(t), a !== null) {
            if (l === null) {
              if (!e) throw Error(v(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(v(557));
              l[Hl] = t;
            } else
              Ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            rl(t), l = !1;
          } else
            a = Mi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), l = !0;
          if (!l)
            return t.flags & 256 ? (st(t), t) : (st(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(v(558));
        }
        return rl(t), null;
      case 13:
        if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = ie(t), e !== null && e.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(v(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(v(317));
              u[Hl] = t;
            } else
              Ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            rl(t), u = !1;
          } else
            u = Mi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (st(t), t) : (st(t), null);
        }
        return st(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = e !== null, l = l !== null && l.memoizedState !== null, a && (e = t.child, u = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (u = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== u && (e.flags |= 2048)), a !== l && a && (t.child.flags |= 8192), rn(t, t.updateQueue), rl(t), null);
      case 4:
        return bl(), l === null && Qc(t.stateNode.containerInfo), rl(t), null;
      case 10:
        return Xt(t.type), rl(t), null;
      case 19:
        if (E(zl), e = t.memoizedState, e === null) return rl(t), null;
        if (u = (t.flags & 128) !== 0, n = e.rendering, n === null)
          if (u) eu(e, !1);
          else {
            if (pl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Pu(l), n !== null) {
                  for (t.flags |= 128, eu(e, !1), l = n.updateQueue, t.updateQueue = l, rn(t, l), t.subtreeFlags = 0, l = a, a = t.child; a !== null; )
                    vs(a, l), a = a.sibling;
                  return O(
                    zl,
                    zl.current & 1 | 2
                  ), F && Gt(t, e.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            e.tail !== null && et() > Sn && (t.flags |= 128, u = !0, eu(e, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Pu(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, rn(t, l), eu(e, !0), e.tail === null && e.tailMode === "hidden" && !n.alternate && !F)
                return rl(t), null;
            } else
              2 * et() - e.renderingStartTime > Sn && a !== 536870912 && (t.flags |= 128, u = !0, eu(e, !1), t.lanes = 4194304);
          e.isBackwards ? (n.sibling = t.child, t.child = n) : (l = e.last, l !== null ? l.sibling = n : t.child = n, e.last = n);
        }
        return e.tail !== null ? (l = e.tail, e.rendering = l, e.tail = l.sibling, e.renderingStartTime = et(), l.sibling = null, a = zl.current, O(
          zl,
          u ? a & 1 | 2 : a & 1
        ), F && Gt(t, e.treeForkCount), l) : (rl(t), null);
      case 22:
      case 23:
        return st(t), Xi(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (rl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : rl(t), a = t.updateQueue, a !== null && rn(t, a.retryQueue), a = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (t.flags |= 2048), l !== null && E(qa), null;
      case 24:
        return a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Xt(Tl), rl(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(v(156, t.tag));
  }
  function tr(l, t) {
    switch (_i(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return Xt(Tl), bl(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Tu(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (st(t), t.alternate === null)
            throw Error(v(340));
          Ra();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (st(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(v(340));
          Ra();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return E(zl), null;
      case 4:
        return bl(), null;
      case 10:
        return Xt(t.type), null;
      case 22:
      case 23:
        return st(t), Xi(), l !== null && E(qa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return Xt(Tl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Lo(l, t) {
    switch (_i(t), t.tag) {
      case 3:
        Xt(Tl), bl();
        break;
      case 26:
      case 27:
      case 5:
        Tu(t);
        break;
      case 4:
        bl();
        break;
      case 31:
        t.memoizedState !== null && st(t);
        break;
      case 13:
        st(t);
        break;
      case 19:
        E(zl);
        break;
      case 10:
        Xt(t.type);
        break;
      case 22:
      case 23:
        st(t), Xi(), l !== null && E(qa);
        break;
      case 24:
        Xt(Tl);
    }
  }
  function uu(l, t) {
    try {
      var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var u = e.next;
        a = u;
        do {
          if ((a.tag & l) === l) {
            e = void 0;
            var n = a.create, i = a.inst;
            e = n(), i.destroy = e;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (c) {
      nl(t, t.return, c);
    }
  }
  function ma(l, t, a) {
    try {
      var e = t.updateQueue, u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        e = n;
        do {
          if ((e.tag & l) === l) {
            var i = e.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var f = a, h = c;
              try {
                h();
              } catch (b) {
                nl(
                  u,
                  f,
                  b
                );
              }
            }
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (b) {
      nl(t, t.return, b);
    }
  }
  function Vo(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var a = l.stateNode;
      try {
        Rs(t, a);
      } catch (e) {
        nl(l, l.return, e);
      }
    }
  }
  function Ko(l, t, a) {
    a.props = Xa(
      l.type,
      l.memoizedProps
    ), a.state = l.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (e) {
      nl(l, t, e);
    }
  }
  function nu(l, t) {
    try {
      var a = l.ref;
      if (a !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var e = l.stateNode;
            break;
          case 30:
            e = l.stateNode;
            break;
          default:
            e = l.stateNode;
        }
        typeof a == "function" ? l.refCleanup = a(e) : a.current = e;
      }
    } catch (u) {
      nl(l, t, u);
    }
  }
  function Nt(l, t) {
    var a = l.ref, e = l.refCleanup;
    if (a !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (u) {
          nl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          nl(l, t, u);
        }
      else a.current = null;
  }
  function Jo(l) {
    var t = l.type, a = l.memoizedProps, e = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          break l;
        case "img":
          a.src ? e.src = a.src : a.srcSet && (e.srcset = a.srcSet);
      }
    } catch (u) {
      nl(l, l.return, u);
    }
  }
  function pc(l, t, a) {
    try {
      var e = l.stateNode;
      Tr(e, l.type, a, t), e[Kl] = t;
    } catch (u) {
      nl(l, l.return, u);
    }
  }
  function wo(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && pa(l.type) || l.tag === 4;
  }
  function bc(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || wo(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && pa(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function zc(l, t, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      l = l.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(l, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(l), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = qt));
    else if (e !== 4 && (e === 27 && pa(l.type) && (a = l.stateNode, t = null), l = l.child, l !== null))
      for (zc(l, t, a), l = l.sibling; l !== null; )
        zc(l, t, a), l = l.sibling;
  }
  function hn(l, t, a) {
    var e = l.tag;
    if (e === 5 || e === 6)
      l = l.stateNode, t ? a.insertBefore(l, t) : a.appendChild(l);
    else if (e !== 4 && (e === 27 && pa(l.type) && (a = l.stateNode), l = l.child, l !== null))
      for (hn(l, t, a), l = l.sibling; l !== null; )
        hn(l, t, a), l = l.sibling;
  }
  function $o(l) {
    var t = l.stateNode, a = l.memoizedProps;
    try {
      for (var e = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Yl(t, e, a), t[Hl] = l, t[Kl] = a;
    } catch (n) {
      nl(l, l.return, n);
    }
  }
  var Jt = !1, _l = !1, Ec = !1, Wo = typeof WeakSet == "function" ? WeakSet : Set, Nl = null;
  function ar(l, t) {
    if (l = l.containerInfo, Lc = Cn, l = is(l), vi(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var u = e.anchorOffset, n = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, n.nodeType;
            } catch {
              a = null;
              break l;
            }
            var i = 0, c = -1, f = -1, h = 0, b = 0, T = l, y = null;
            t: for (; ; ) {
              for (var S; T !== a || u !== 0 && T.nodeType !== 3 || (c = i + u), T !== n || e !== 0 && T.nodeType !== 3 || (f = i + e), T.nodeType === 3 && (i += T.nodeValue.length), (S = T.firstChild) !== null; )
                y = T, T = S;
              for (; ; ) {
                if (T === l) break t;
                if (y === a && ++h === u && (c = i), y === n && ++b === e && (f = i), (S = T.nextSibling) !== null) break;
                T = y, y = T.parentNode;
              }
              T = S;
            }
            a = c === -1 || f === -1 ? null : { start: c, end: f };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Vc = { focusedElem: l, selectionRange: a }, Cn = !1, Nl = t; Nl !== null; )
      if (t = Nl, l = t.child, (t.subtreeFlags & 1028) !== 0 && l !== null)
        l.return = t, Nl = l;
      else
        for (; Nl !== null; ) {
          switch (t = Nl, n = t.alternate, l = t.flags, t.tag) {
            case 0:
              if ((l & 4) !== 0 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
                for (a = 0; a < l.length; a++)
                  u = l[a], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && n !== null) {
                l = void 0, a = t, u = n.memoizedProps, n = n.memoizedState, e = a.stateNode;
                try {
                  var D = Xa(
                    a.type,
                    u
                  );
                  l = e.getSnapshotBeforeUpdate(
                    D,
                    n
                  ), e.__reactInternalSnapshotBeforeUpdate = l;
                } catch (q) {
                  nl(
                    a,
                    a.return,
                    q
                  );
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
                  wc(l);
                else if (a === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      wc(l);
                      break;
                    default:
                      l.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((l & 1024) !== 0) throw Error(v(163));
          }
          if (l = t.sibling, l !== null) {
            l.return = t.return, Nl = l;
            break;
          }
          Nl = t.return;
        }
  }
  function ko(l, t, a) {
    var e = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        $t(l, a), e & 4 && uu(5, a);
        break;
      case 1:
        if ($t(l, a), e & 4)
          if (l = a.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              nl(a, a.return, i);
            }
          else {
            var u = Xa(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              nl(
                a,
                a.return,
                i
              );
            }
          }
        e & 64 && Vo(a), e & 512 && nu(a, a.return);
        break;
      case 3:
        if ($t(l, a), e & 64 && (l = a.updateQueue, l !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Rs(l, t);
          } catch (i) {
            nl(a, a.return, i);
          }
        }
        break;
      case 27:
        t === null && e & 4 && $o(a);
      case 26:
      case 5:
        $t(l, a), t === null && e & 4 && Jo(a), e & 512 && nu(a, a.return);
        break;
      case 12:
        $t(l, a);
        break;
      case 31:
        $t(l, a), e & 4 && Po(l, a);
        break;
      case 13:
        $t(l, a), e & 4 && ld(l, a), e & 64 && (l = a.memoizedState, l !== null && (l = l.dehydrated, l !== null && (a = dr.bind(
          null,
          a
        ), Nr(l, a))));
        break;
      case 22:
        if (e = a.memoizedState !== null || Jt, !e) {
          t = t !== null && t.memoizedState !== null || _l, u = Jt;
          var n = _l;
          Jt = e, (_l = t) && !n ? Wt(
            l,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : $t(l, a), Jt = u, _l = n;
        }
        break;
      case 30:
        break;
      default:
        $t(l, a);
    }
  }
  function Fo(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Fo(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && In(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var hl = null, wl = !1;
  function wt(l, t, a) {
    for (a = a.child; a !== null; )
      Io(l, t, a), a = a.sibling;
  }
  function Io(l, t, a) {
    if (ut && typeof ut.onCommitFiberUnmount == "function")
      try {
        ut.onCommitFiberUnmount(Ue, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        _l || Nt(a, t), wt(
          l,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        _l || Nt(a, t);
        var e = hl, u = wl;
        pa(a.type) && (hl = a.stateNode, wl = !1), wt(
          l,
          t,
          a
        ), hu(a.stateNode), hl = e, wl = u;
        break;
      case 5:
        _l || Nt(a, t);
      case 6:
        if (e = hl, u = wl, hl = null, wt(
          l,
          t,
          a
        ), hl = e, wl = u, hl !== null)
          if (wl)
            try {
              (hl.nodeType === 9 ? hl.body : hl.nodeName === "HTML" ? hl.ownerDocument.body : hl).removeChild(a.stateNode);
            } catch (n) {
              nl(
                a,
                t,
                n
              );
            }
          else
            try {
              hl.removeChild(a.stateNode);
            } catch (n) {
              nl(
                a,
                t,
                n
              );
            }
        break;
      case 18:
        hl !== null && (wl ? (l = hl, Vd(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          a.stateNode
        ), Oe(l)) : Vd(hl, a.stateNode));
        break;
      case 4:
        e = hl, u = wl, hl = a.stateNode.containerInfo, wl = !0, wt(
          l,
          t,
          a
        ), hl = e, wl = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ma(2, a, t), _l || ma(4, a, t), wt(
          l,
          t,
          a
        );
        break;
      case 1:
        _l || (Nt(a, t), e = a.stateNode, typeof e.componentWillUnmount == "function" && Ko(
          a,
          t,
          e
        )), wt(
          l,
          t,
          a
        );
        break;
      case 21:
        wt(
          l,
          t,
          a
        );
        break;
      case 22:
        _l = (e = _l) || a.memoizedState !== null, wt(
          l,
          t,
          a
        ), _l = e;
        break;
      default:
        wt(
          l,
          t,
          a
        );
    }
  }
  function Po(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        Oe(l);
      } catch (a) {
        nl(t, t.return, a);
      }
    }
  }
  function ld(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        Oe(l);
      } catch (a) {
        nl(t, t.return, a);
      }
  }
  function er(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Wo()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Wo()), t;
      default:
        throw Error(v(435, l.tag));
    }
  }
  function vn(l, t) {
    var a = er(l);
    t.forEach(function(e) {
      if (!a.has(e)) {
        a.add(e);
        var u = mr.bind(null, l, e);
        e.then(u, u);
      }
    });
  }
  function $l(l, t) {
    var a = t.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = a[e], n = l, i = t, c = i;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (pa(c.type)) {
                hl = c.stateNode, wl = !1;
                break l;
              }
              break;
            case 5:
              hl = c.stateNode, wl = !1;
              break l;
            case 3:
            case 4:
              hl = c.stateNode.containerInfo, wl = !0;
              break l;
          }
          c = c.return;
        }
        if (hl === null) throw Error(v(160));
        Io(n, i, u), hl = null, wl = !1, n = u.alternate, n !== null && (n.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        td(t, l), t = t.sibling;
  }
  var Ot = null;
  function td(l, t) {
    var a = l.alternate, e = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        $l(t, l), Wl(l), e & 4 && (ma(3, l, l.return), uu(3, l), ma(5, l, l.return));
        break;
      case 1:
        $l(t, l), Wl(l), e & 512 && (_l || a === null || Nt(a, a.return)), e & 64 && Jt && (l = l.updateQueue, l !== null && (e = l.callbacks, e !== null && (a = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        var u = Ot;
        if ($l(t, l), Wl(l), e & 512 && (_l || a === null || Nt(a, a.return)), e & 4) {
          var n = a !== null ? a.memoizedState : null;
          if (e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null) {
                l: {
                  e = l.type, a = l.memoizedProps, u = u.ownerDocument || u;
                  t: switch (e) {
                    case "title":
                      n = u.getElementsByTagName("title")[0], (!n || n[je] || n[Hl] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                        n,
                        u.querySelector("head > title")
                      )), Yl(n, e, a), n[Hl] = l, Dl(n), e = n;
                      break l;
                    case "link":
                      var i = t0(
                        "link",
                        "href",
                        u
                      ).get(e + (a.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      n = u.createElement(e), Yl(n, e, a), u.head.appendChild(n);
                      break;
                    case "meta":
                      if (i = t0(
                        "meta",
                        "content",
                        u
                      ).get(e + (a.content || ""))) {
                        for (c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      n = u.createElement(e), Yl(n, e, a), u.head.appendChild(n);
                      break;
                    default:
                      throw Error(v(468, e));
                  }
                  n[Hl] = l, Dl(n), e = n;
                }
                l.stateNode = e;
              } else
                a0(
                  u,
                  l.type,
                  l.stateNode
                );
            else
              l.stateNode = l0(
                u,
                e,
                l.memoizedProps
              );
          else
            n !== e ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, e === null ? a0(
              u,
              l.type,
              l.stateNode
            ) : l0(
              u,
              e,
              l.memoizedProps
            )) : e === null && l.stateNode !== null && pc(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        $l(t, l), Wl(l), e & 512 && (_l || a === null || Nt(a, a.return)), a !== null && e & 4 && pc(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if ($l(t, l), Wl(l), e & 512 && (_l || a === null || Nt(a, a.return)), l.flags & 32) {
          u = l.stateNode;
          try {
            ka(u, "");
          } catch (D) {
            nl(l, l.return, D);
          }
        }
        e & 4 && l.stateNode != null && (u = l.memoizedProps, pc(
          l,
          u,
          a !== null ? a.memoizedProps : u
        )), e & 1024 && (Ec = !0);
        break;
      case 6:
        if ($l(t, l), Wl(l), e & 4) {
          if (l.stateNode === null)
            throw Error(v(162));
          e = l.memoizedProps, a = l.stateNode;
          try {
            a.nodeValue = e;
          } catch (D) {
            nl(l, l.return, D);
          }
        }
        break;
      case 3:
        if (Nn = null, u = Ot, Ot = Un(t.containerInfo), $l(t, l), Ot = u, Wl(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Oe(t.containerInfo);
          } catch (D) {
            nl(l, l.return, D);
          }
        Ec && (Ec = !1, ad(l));
        break;
      case 4:
        e = Ot, Ot = Un(
          l.stateNode.containerInfo
        ), $l(t, l), Wl(l), Ot = e;
        break;
      case 12:
        $l(t, l), Wl(l);
        break;
      case 31:
        $l(t, l), Wl(l), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, vn(l, e)));
        break;
      case 13:
        $l(t, l), Wl(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (gn = et()), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, vn(l, e)));
        break;
      case 22:
        u = l.memoizedState !== null;
        var f = a !== null && a.memoizedState !== null, h = Jt, b = _l;
        if (Jt = h || u, _l = b || f, $l(t, l), _l = b, Jt = h, Wl(l), e & 8192)
          l: for (t = l.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (a === null || f || Jt || _l || Za(l)), a = null, t = l; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                f = a = t;
                try {
                  if (n = f.stateNode, u)
                    i = n.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = f.stateNode;
                    var T = f.memoizedProps.style, y = T != null && T.hasOwnProperty("display") ? T.display : null;
                    c.style.display = y == null || typeof y == "boolean" ? "" : ("" + y).trim();
                  }
                } catch (D) {
                  nl(f, f.return, D);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                f = t;
                try {
                  f.stateNode.nodeValue = u ? "" : f.memoizedProps;
                } catch (D) {
                  nl(f, f.return, D);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                f = t;
                try {
                  var S = f.stateNode;
                  u ? Kd(S, !0) : Kd(f.stateNode, !1);
                } catch (D) {
                  nl(f, f.return, D);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === l) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === l) break l;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === l) break l;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        e & 4 && (e = l.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, vn(l, a))));
        break;
      case 19:
        $l(t, l), Wl(l), e & 4 && (e = l.updateQueue, e !== null && (l.updateQueue = null, vn(l, e)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        $l(t, l), Wl(l);
    }
  }
  function Wl(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var a, e = l.return; e !== null; ) {
          if (wo(e)) {
            a = e;
            break;
          }
          e = e.return;
        }
        if (a == null) throw Error(v(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode, n = bc(l);
            hn(l, n, u);
            break;
          case 5:
            var i = a.stateNode;
            a.flags & 32 && (ka(i, ""), a.flags &= -33);
            var c = bc(l);
            hn(l, c, i);
            break;
          case 3:
          case 4:
            var f = a.stateNode.containerInfo, h = bc(l);
            zc(
              l,
              h,
              f
            );
            break;
          default:
            throw Error(v(161));
        }
      } catch (b) {
        nl(l, l.return, b);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function ad(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        ad(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), l = l.sibling;
      }
  }
  function $t(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ko(l, t.alternate, t), t = t.sibling;
  }
  function Za(l) {
    for (l = l.child; l !== null; ) {
      var t = l;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ma(4, t, t.return), Za(t);
          break;
        case 1:
          Nt(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Ko(
            t,
            t.return,
            a
          ), Za(t);
          break;
        case 27:
          hu(t.stateNode);
        case 26:
        case 5:
          Nt(t, t.return), Za(t);
          break;
        case 22:
          t.memoizedState === null && Za(t);
          break;
        case 30:
          Za(t);
          break;
        default:
          Za(t);
      }
      l = l.sibling;
    }
  }
  function Wt(l, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var e = t.alternate, u = l, n = t, i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Wt(
            u,
            n,
            a
          ), uu(4, n);
          break;
        case 1:
          if (Wt(
            u,
            n,
            a
          ), e = n, u = e.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (h) {
              nl(e, e.return, h);
            }
          if (e = n, u = e.updateQueue, u !== null) {
            var c = e.stateNode;
            try {
              var f = u.shared.hiddenCallbacks;
              if (f !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < f.length; u++)
                  js(f[u], c);
            } catch (h) {
              nl(e, e.return, h);
            }
          }
          a && i & 64 && Vo(n), nu(n, n.return);
          break;
        case 27:
          $o(n);
        case 26:
        case 5:
          Wt(
            u,
            n,
            a
          ), a && e === null && i & 4 && Jo(n), nu(n, n.return);
          break;
        case 12:
          Wt(
            u,
            n,
            a
          );
          break;
        case 31:
          Wt(
            u,
            n,
            a
          ), a && i & 4 && Po(u, n);
          break;
        case 13:
          Wt(
            u,
            n,
            a
          ), a && i & 4 && ld(u, n);
          break;
        case 22:
          n.memoizedState === null && Wt(
            u,
            n,
            a
          ), nu(n, n.return);
          break;
        case 30:
          break;
        default:
          Wt(
            u,
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Tc(l, t) {
    var a = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (l != null && l.refCount++, a != null && Ke(a));
  }
  function Ac(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ke(l));
  }
  function Mt(l, t, a, e) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        ed(
          l,
          t,
          a,
          e
        ), t = t.sibling;
  }
  function ed(l, t, a, e) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mt(
          l,
          t,
          a,
          e
        ), u & 2048 && uu(9, t);
        break;
      case 1:
        Mt(
          l,
          t,
          a,
          e
        );
        break;
      case 3:
        Mt(
          l,
          t,
          a,
          e
        ), u & 2048 && (l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ke(l)));
        break;
      case 12:
        if (u & 2048) {
          Mt(
            l,
            t,
            a,
            e
          ), l = t.stateNode;
          try {
            var n = t.memoizedProps, i = n.id, c = n.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              l.passiveEffectDuration,
              -0
            );
          } catch (f) {
            nl(t, t.return, f);
          }
        } else
          Mt(
            l,
            t,
            a,
            e
          );
        break;
      case 31:
        Mt(
          l,
          t,
          a,
          e
        );
        break;
      case 13:
        Mt(
          l,
          t,
          a,
          e
        );
        break;
      case 23:
        break;
      case 22:
        n = t.stateNode, i = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? Mt(
          l,
          t,
          a,
          e
        ) : iu(l, t) : n._visibility & 2 ? Mt(
          l,
          t,
          a,
          e
        ) : (n._visibility |= 2, ye(
          l,
          t,
          a,
          e,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && Tc(i, t);
        break;
      case 24:
        Mt(
          l,
          t,
          a,
          e
        ), u & 2048 && Ac(t.alternate, t);
        break;
      default:
        Mt(
          l,
          t,
          a,
          e
        );
    }
  }
  function ye(l, t, a, e, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = a, f = e, h = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          ye(
            n,
            i,
            c,
            f,
            u
          ), uu(8, i);
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          i.memoizedState !== null ? b._visibility & 2 ? ye(
            n,
            i,
            c,
            f,
            u
          ) : iu(
            n,
            i
          ) : (b._visibility |= 2, ye(
            n,
            i,
            c,
            f,
            u
          )), u && h & 2048 && Tc(
            i.alternate,
            i
          );
          break;
        case 24:
          ye(
            n,
            i,
            c,
            f,
            u
          ), u && h & 2048 && Ac(i.alternate, i);
          break;
        default:
          ye(
            n,
            i,
            c,
            f,
            u
          );
      }
      t = t.sibling;
    }
  }
  function iu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = l, e = t, u = e.flags;
        switch (e.tag) {
          case 22:
            iu(a, e), u & 2048 && Tc(
              e.alternate,
              e
            );
            break;
          case 24:
            iu(a, e), u & 2048 && Ac(e.alternate, e);
            break;
          default:
            iu(a, e);
        }
        t = t.sibling;
      }
  }
  var cu = 8192;
  function ge(l, t, a) {
    if (l.subtreeFlags & cu)
      for (l = l.child; l !== null; )
        ud(
          l,
          t,
          a
        ), l = l.sibling;
  }
  function ud(l, t, a) {
    switch (l.tag) {
      case 26:
        ge(
          l,
          t,
          a
        ), l.flags & cu && l.memoizedState !== null && Lr(
          a,
          Ot,
          l.memoizedState,
          l.memoizedProps
        );
        break;
      case 5:
        ge(
          l,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var e = Ot;
        Ot = Un(l.stateNode.containerInfo), ge(
          l,
          t,
          a
        ), Ot = e;
        break;
      case 22:
        l.memoizedState === null && (e = l.alternate, e !== null && e.memoizedState !== null ? (e = cu, cu = 16777216, ge(
          l,
          t,
          a
        ), cu = e) : ge(
          l,
          t,
          a
        ));
        break;
      default:
        ge(
          l,
          t,
          a
        );
    }
  }
  function nd(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function fu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var e = t[a];
          Nl = e, cd(
            e,
            l
          );
        }
      nd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        id(l), l = l.sibling;
  }
  function id(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        fu(l), l.flags & 2048 && ma(9, l, l.return);
        break;
      case 3:
        fu(l);
        break;
      case 12:
        fu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yn(l)) : fu(l);
        break;
      default:
        fu(l);
    }
  }
  function yn(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var e = t[a];
          Nl = e, cd(
            e,
            l
          );
        }
      nd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          ma(8, t, t.return), yn(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, yn(t));
          break;
        default:
          yn(t);
      }
      l = l.sibling;
    }
  }
  function cd(l, t) {
    for (; Nl !== null; ) {
      var a = Nl;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          ma(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var e = a.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          Ke(a.memoizedState.cache);
      }
      if (e = a.child, e !== null) e.return = a, Nl = e;
      else
        l: for (a = l; Nl !== null; ) {
          e = Nl;
          var u = e.sibling, n = e.return;
          if (Fo(e), e === a) {
            Nl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Nl = u;
            break l;
          }
          Nl = n;
        }
    }
  }
  var ur = {
    getCacheForType: function(l) {
      var t = ql(Tl), a = t.data.get(l);
      return a === void 0 && (a = l(), t.data.set(l, a)), a;
    },
    cacheSignal: function() {
      return ql(Tl).controller.signal;
    }
  }, nr = typeof WeakMap == "function" ? WeakMap : Map, al = 0, ol = null, J = null, W = 0, ul = 0, ot = null, ra = !1, Se = !1, xc = !1, kt = 0, pl = 0, ha = 0, La = 0, _c = 0, dt = 0, pe = 0, su = null, kl = null, Oc = !1, gn = 0, fd = 0, Sn = 1 / 0, pn = null, va = null, Ul = 0, ya = null, be = null, Ft = 0, Mc = 0, Uc = null, sd = null, ou = 0, Dc = null;
  function mt() {
    return (al & 2) !== 0 && W !== 0 ? W & -W : p.T !== null ? qc() : Af();
  }
  function od() {
    if (dt === 0)
      if ((W & 536870912) === 0 || F) {
        var l = _u;
        _u <<= 1, (_u & 3932160) === 0 && (_u = 262144), dt = l;
      } else dt = 536870912;
    return l = ft.current, l !== null && (l.flags |= 32), dt;
  }
  function Fl(l, t, a) {
    (l === ol && (ul === 2 || ul === 9) || l.cancelPendingCommit !== null) && (ze(l, 0), ga(
      l,
      W,
      dt,
      !1
    )), Ne(l, a), ((al & 2) === 0 || l !== ol) && (l === ol && ((al & 2) === 0 && (La |= a), pl === 4 && ga(
      l,
      W,
      dt,
      !1
    )), jt(l));
  }
  function dd(l, t, a) {
    if ((al & 6) !== 0) throw Error(v(327));
    var e = !a && (t & 127) === 0 && (t & l.expiredLanes) === 0 || De(l, t), u = e ? fr(l, t) : jc(l, t, !0), n = e;
    do {
      if (u === 0) {
        Se && !e && ga(l, t, 0, !1);
        break;
      } else {
        if (a = l.current.alternate, n && !ir(a)) {
          u = jc(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = su;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (ze(c, i).flags |= 256), i = jc(
                c,
                i,
                !1
              ), i !== 2) {
                if (xc && !f) {
                  c.errorRecoveryDisabledLanes |= n, La |= n, u = 4;
                  break l;
                }
                n = kl, kl = u, n !== null && (kl === null ? kl = n : kl.push.apply(
                  kl,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          ze(l, 0), ga(l, t, 0, !0);
          break;
        }
        l: {
          switch (e = l, n = u, n) {
            case 0:
            case 1:
              throw Error(v(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              ga(
                e,
                t,
                dt,
                !ra
              );
              break l;
            case 2:
              kl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(v(329));
          }
          if ((t & 62914560) === t && (u = gn + 300 - et(), 10 < u)) {
            if (ga(
              e,
              t,
              dt,
              !ra
            ), Mu(e, 0, !0) !== 0) break l;
            Ft = t, e.timeoutHandle = Zd(
              md.bind(
                null,
                e,
                a,
                kl,
                pn,
                Oc,
                t,
                dt,
                La,
                pe,
                ra,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          md(
            e,
            a,
            kl,
            pn,
            Oc,
            t,
            dt,
            La,
            pe,
            ra,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    jt(l);
  }
  function md(l, t, a, e, u, n, i, c, f, h, b, T, y, S) {
    if (l.timeoutHandle = -1, T = t.subtreeFlags, T & 8192 || (T & 16785408) === 16785408) {
      T = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: qt
      }, ud(
        t,
        n,
        T
      );
      var D = (n & 62914560) === n ? gn - et() : (n & 4194048) === n ? fd - et() : 0;
      if (D = Vr(
        T,
        D
      ), D !== null) {
        Ft = n, l.cancelPendingCommit = D(
          bd.bind(
            null,
            l,
            t,
            n,
            a,
            e,
            u,
            i,
            c,
            f,
            b,
            T,
            null,
            y,
            S
          )
        ), ga(l, n, i, !h);
        return;
      }
    }
    bd(
      l,
      t,
      n,
      a,
      e,
      u,
      i,
      c,
      f
    );
  }
  function ir(l) {
    for (var t = l; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var e = 0; e < a.length; e++) {
          var u = a[e], n = u.getSnapshot;
          u = u.value;
          try {
            if (!it(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ga(l, t, a, e) {
    t &= ~_c, t &= ~La, l.suspendedLanes |= t, l.pingedLanes &= ~t, e && (l.warmLanes |= t), e = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - nt(u), i = 1 << n;
      e[n] = -1, u &= ~i;
    }
    a !== 0 && zf(l, a, t);
  }
  function bn() {
    return (al & 6) === 0 ? (du(0), !1) : !0;
  }
  function Nc() {
    if (J !== null) {
      if (ul === 0)
        var l = J.return;
      else
        l = J, Qt = Ha = null, wi(l), de = null, we = 0, l = J;
      for (; l !== null; )
        Lo(l.alternate, l), l = l.return;
      J = null;
    }
  }
  function ze(l, t) {
    var a = l.timeoutHandle;
    a !== -1 && (l.timeoutHandle = -1, _r(a)), a = l.cancelPendingCommit, a !== null && (l.cancelPendingCommit = null, a()), Ft = 0, Nc(), ol = l, J = a = Yt(l.current, null), W = t, ul = 0, ot = null, ra = !1, Se = De(l, t), xc = !1, pe = dt = _c = La = ha = pl = 0, kl = su = null, Oc = !1, (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var u = 31 - nt(e), n = 1 << u;
        t |= l[u], e &= ~n;
      }
    return kt = t, Qu(), a;
  }
  function rd(l, t) {
    X = null, p.H = tu, t === oe || t === $u ? (t = Ms(), ul = 3) : t === Ci ? (t = Ms(), ul = 4) : ul = t === sc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ot = t, J === null && (pl = 1, sn(
      l,
      gt(t, l.current)
    ));
  }
  function hd() {
    var l = ft.current;
    return l === null ? !0 : (W & 4194048) === W ? zt === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === zt : !1;
  }
  function vd() {
    var l = p.H;
    return p.H = tu, l === null ? tu : l;
  }
  function yd() {
    var l = p.A;
    return p.A = ur, l;
  }
  function zn() {
    pl = 4, ra || (W & 4194048) !== W && ft.current !== null || (Se = !0), (ha & 134217727) === 0 && (La & 134217727) === 0 || ol === null || ga(
      ol,
      W,
      dt,
      !1
    );
  }
  function jc(l, t, a) {
    var e = al;
    al |= 2;
    var u = vd(), n = yd();
    (ol !== l || W !== t) && (pn = null, ze(l, t)), t = !1;
    var i = pl;
    l: do
      try {
        if (ul !== 0 && J !== null) {
          var c = J, f = ot;
          switch (ul) {
            case 8:
              Nc(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              ft.current === null && (t = !0);
              var h = ul;
              if (ul = 0, ot = null, Ee(l, c, f, h), a && Se) {
                i = 0;
                break l;
              }
              break;
            default:
              h = ul, ul = 0, ot = null, Ee(l, c, f, h);
          }
        }
        cr(), i = pl;
        break;
      } catch (b) {
        rd(l, b);
      }
    while (!0);
    return t && l.shellSuspendCounter++, Qt = Ha = null, al = e, p.H = u, p.A = n, J === null && (ol = null, W = 0, Qu()), i;
  }
  function cr() {
    for (; J !== null; ) gd(J);
  }
  function fr(l, t) {
    var a = al;
    al |= 2;
    var e = vd(), u = yd();
    ol !== l || W !== t ? (pn = null, Sn = et() + 500, ze(l, t)) : Se = De(
      l,
      t
    );
    l: do
      try {
        if (ul !== 0 && J !== null) {
          t = J;
          var n = ot;
          t: switch (ul) {
            case 1:
              ul = 0, ot = null, Ee(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (_s(n)) {
                ul = 0, ot = null, Sd(t);
                break;
              }
              t = function() {
                ul !== 2 && ul !== 9 || ol !== l || (ul = 7), jt(l);
              }, n.then(t, t);
              break l;
            case 3:
              ul = 7;
              break l;
            case 4:
              ul = 5;
              break l;
            case 7:
              _s(n) ? (ul = 0, ot = null, Sd(t)) : (ul = 0, ot = null, Ee(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (J.tag) {
                case 26:
                  i = J.memoizedState;
                case 5:
                case 27:
                  var c = J;
                  if (i ? e0(i) : c.stateNode.complete) {
                    ul = 0, ot = null;
                    var f = c.sibling;
                    if (f !== null) J = f;
                    else {
                      var h = c.return;
                      h !== null ? (J = h, En(h)) : J = null;
                    }
                    break t;
                  }
              }
              ul = 0, ot = null, Ee(l, t, n, 5);
              break;
            case 6:
              ul = 0, ot = null, Ee(l, t, n, 6);
              break;
            case 8:
              Nc(), pl = 6;
              break l;
            default:
              throw Error(v(462));
          }
        }
        sr();
        break;
      } catch (b) {
        rd(l, b);
      }
    while (!0);
    return Qt = Ha = null, p.H = e, p.A = u, al = a, J !== null ? 0 : (ol = null, W = 0, Qu(), pl);
  }
  function sr() {
    for (; J !== null && !j0(); )
      gd(J);
  }
  function gd(l) {
    var t = Xo(l.alternate, l, kt);
    l.memoizedProps = l.pendingProps, t === null ? En(l) : J = t;
  }
  function Sd(l) {
    var t = l, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Co(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          W
        );
        break;
      case 11:
        t = Co(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          W
        );
        break;
      case 5:
        wi(t);
      default:
        Lo(a, t), t = J = vs(t, kt), t = Xo(a, t, kt);
    }
    l.memoizedProps = l.pendingProps, t === null ? En(l) : J = t;
  }
  function Ee(l, t, a, e) {
    Qt = Ha = null, wi(t), de = null, we = 0;
    var u = t.return;
    try {
      if (Fm(
        l,
        u,
        t,
        a,
        W
      )) {
        pl = 1, sn(
          l,
          gt(a, l.current)
        ), J = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw J = u, n;
      pl = 1, sn(
        l,
        gt(a, l.current)
      ), J = null;
      return;
    }
    t.flags & 32768 ? (F || e === 1 ? l = !0 : Se || (W & 536870912) !== 0 ? l = !1 : (ra = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = ft.current, e !== null && e.tag === 13 && (e.flags |= 16384))), pd(t, l)) : En(t);
  }
  function En(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        pd(
          t,
          ra
        );
        return;
      }
      l = t.return;
      var a = lr(
        t.alternate,
        t,
        kt
      );
      if (a !== null) {
        J = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        J = t;
        return;
      }
      J = t = l;
    } while (t !== null);
    pl === 0 && (pl = 5);
  }
  function pd(l, t) {
    do {
      var a = tr(l.alternate, l);
      if (a !== null) {
        a.flags &= 32767, J = a;
        return;
      }
      if (a = l.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (l = l.sibling, l !== null)) {
        J = l;
        return;
      }
      J = l = a;
    } while (l !== null);
    pl = 6, J = null;
  }
  function bd(l, t, a, e, u, n, i, c, f) {
    l.cancelPendingCommit = null;
    do
      Tn();
    while (Ul !== 0);
    if ((al & 6) !== 0) throw Error(v(327));
    if (t !== null) {
      if (t === l.current) throw Error(v(177));
      if (n = t.lanes | t.childLanes, n |= bi, Z0(
        l,
        a,
        n,
        i,
        c,
        f
      ), l === ol && (J = ol = null, W = 0), be = t, ya = l, Ft = a, Mc = n, Uc = u, sd = e, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, rr(Au, function() {
        return xd(), null;
      })) : (l.callbackNode = null, l.callbackPriority = 0), e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
        e = p.T, p.T = null, u = m.p, m.p = 2, i = al, al |= 4;
        try {
          ar(l, t, a);
        } finally {
          al = i, m.p = u, p.T = e;
        }
      }
      Ul = 1, zd(), Ed(), Td();
    }
  }
  function zd() {
    if (Ul === 1) {
      Ul = 0;
      var l = ya, t = be, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = p.T, p.T = null;
        var e = m.p;
        m.p = 2;
        var u = al;
        al |= 4;
        try {
          td(t, l);
          var n = Vc, i = is(l.containerInfo), c = n.focusedElem, f = n.selectionRange;
          if (i !== c && c && c.ownerDocument && ns(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && vi(c)) {
              var h = f.start, b = f.end;
              if (b === void 0 && (b = h), "selectionStart" in c)
                c.selectionStart = h, c.selectionEnd = Math.min(
                  b,
                  c.value.length
                );
              else {
                var T = c.ownerDocument || document, y = T && T.defaultView || window;
                if (y.getSelection) {
                  var S = y.getSelection(), D = c.textContent.length, q = Math.min(f.start, D), fl = f.end === void 0 ? q : Math.min(f.end, D);
                  !S.extend && q > fl && (i = fl, fl = q, q = i);
                  var d = us(
                    c,
                    q
                  ), o = us(
                    c,
                    fl
                  );
                  if (d && o && (S.rangeCount !== 1 || S.anchorNode !== d.node || S.anchorOffset !== d.offset || S.focusNode !== o.node || S.focusOffset !== o.offset)) {
                    var r = T.createRange();
                    r.setStart(d.node, d.offset), S.removeAllRanges(), q > fl ? (S.addRange(r), S.extend(o.node, o.offset)) : (r.setEnd(o.node, o.offset), S.addRange(r));
                  }
                }
              }
            }
            for (T = [], S = c; S = S.parentNode; )
              S.nodeType === 1 && T.push({
                element: S,
                left: S.scrollLeft,
                top: S.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < T.length; c++) {
              var z = T[c];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          Cn = !!Lc, Vc = Lc = null;
        } finally {
          al = u, m.p = e, p.T = a;
        }
      }
      l.current = t, Ul = 2;
    }
  }
  function Ed() {
    if (Ul === 2) {
      Ul = 0;
      var l = ya, t = be, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = p.T, p.T = null;
        var e = m.p;
        m.p = 2;
        var u = al;
        al |= 4;
        try {
          ko(l, t.alternate, t);
        } finally {
          al = u, m.p = e, p.T = a;
        }
      }
      Ul = 3;
    }
  }
  function Td() {
    if (Ul === 4 || Ul === 3) {
      Ul = 0, R0();
      var l = ya, t = be, a = Ft, e = sd;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Ul = 5 : (Ul = 0, be = ya = null, Ad(l, l.pendingLanes));
      var u = l.pendingLanes;
      if (u === 0 && (va = null), kn(a), t = t.stateNode, ut && typeof ut.onCommitFiberRoot == "function")
        try {
          ut.onCommitFiberRoot(
            Ue,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        t = p.T, u = m.p, m.p = 2, p.T = null;
        try {
          for (var n = l.onRecoverableError, i = 0; i < e.length; i++) {
            var c = e[i];
            n(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          p.T = t, m.p = u;
        }
      }
      (Ft & 3) !== 0 && Tn(), jt(l), u = l.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? l === Dc ? ou++ : (ou = 0, Dc = l) : ou = 0, du(0);
    }
  }
  function Ad(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ke(t)));
  }
  function Tn() {
    return zd(), Ed(), Td(), xd();
  }
  function xd() {
    if (Ul !== 5) return !1;
    var l = ya, t = Mc;
    Mc = 0;
    var a = kn(Ft), e = p.T, u = m.p;
    try {
      m.p = 32 > a ? 32 : a, p.T = null, a = Uc, Uc = null;
      var n = ya, i = Ft;
      if (Ul = 0, be = ya = null, Ft = 0, (al & 6) !== 0) throw Error(v(331));
      var c = al;
      if (al |= 4, id(n.current), ed(
        n,
        n.current,
        i,
        a
      ), al = c, du(0, !1), ut && typeof ut.onPostCommitFiberRoot == "function")
        try {
          ut.onPostCommitFiberRoot(Ue, n);
        } catch {
        }
      return !0;
    } finally {
      m.p = u, p.T = e, Ad(l, t);
    }
  }
  function _d(l, t, a) {
    t = gt(a, t), t = fc(l.stateNode, t, 2), l = sa(l, t, 2), l !== null && (Ne(l, 2), jt(l));
  }
  function nl(l, t, a) {
    if (l.tag === 3)
      _d(l, l, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          _d(
            t,
            l,
            a
          );
          break;
        } else if (t.tag === 1) {
          var e = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (va === null || !va.has(e))) {
            l = gt(a, l), a = Oo(2), e = sa(t, a, 2), e !== null && (Mo(
              a,
              e,
              t,
              l
            ), Ne(e, 2), jt(e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Rc(l, t, a) {
    var e = l.pingCache;
    if (e === null) {
      e = l.pingCache = new nr();
      var u = /* @__PURE__ */ new Set();
      e.set(t, u);
    } else
      u = e.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), e.set(t, u));
    u.has(a) || (xc = !0, u.add(a), l = or.bind(null, l, t, a), t.then(l, l));
  }
  function or(l, t, a) {
    var e = l.pingCache;
    e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & a, l.warmLanes &= ~a, ol === l && (W & a) === a && (pl === 4 || pl === 3 && (W & 62914560) === W && 300 > et() - gn ? (al & 2) === 0 && ze(l, 0) : _c |= a, pe === W && (pe = 0)), jt(l);
  }
  function Od(l, t) {
    t === 0 && (t = bf()), l = Na(l, t), l !== null && (Ne(l, t), jt(l));
  }
  function dr(l) {
    var t = l.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Od(l, a);
  }
  function mr(l, t) {
    var a = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var e = l.stateNode, u = l.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        e = l.stateNode;
        break;
      case 22:
        e = l.stateNode._retryCache;
        break;
      default:
        throw Error(v(314));
    }
    e !== null && e.delete(t), Od(l, a);
  }
  function rr(l, t) {
    return Jn(l, t);
  }
  var An = null, Te = null, Hc = !1, xn = !1, Cc = !1, Sa = 0;
  function jt(l) {
    l !== Te && l.next === null && (Te === null ? An = Te = l : Te = Te.next = l), xn = !0, Hc || (Hc = !0, vr());
  }
  function du(l, t) {
    if (!Cc && xn) {
      Cc = !0;
      do
        for (var a = !1, e = An; e !== null; ) {
          if (l !== 0) {
            var u = e.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = e.suspendedLanes, c = e.pingedLanes;
              n = (1 << 31 - nt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, Nd(e, n));
          } else
            n = W, n = Mu(
              e,
              e === ol ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || De(e, n) || (a = !0, Nd(e, n));
          e = e.next;
        }
      while (a);
      Cc = !1;
    }
  }
  function hr() {
    Md();
  }
  function Md() {
    xn = Hc = !1;
    var l = 0;
    Sa !== 0 && xr() && (l = Sa);
    for (var t = et(), a = null, e = An; e !== null; ) {
      var u = e.next, n = Ud(e, t);
      n === 0 ? (e.next = null, a === null ? An = u : a.next = u, u === null && (Te = a)) : (a = e, (l !== 0 || (n & 3) !== 0) && (xn = !0)), e = u;
    }
    Ul !== 0 && Ul !== 5 || du(l), Sa !== 0 && (Sa = 0);
  }
  function Ud(l, t) {
    for (var a = l.suspendedLanes, e = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - nt(n), c = 1 << i, f = u[i];
      f === -1 ? ((c & a) === 0 || (c & e) !== 0) && (u[i] = X0(c, t)) : f <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = ol, a = W, a = Mu(
      l,
      l === t ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e = l.callbackNode, a === 0 || l === t && (ul === 2 || ul === 9) || l.cancelPendingCommit !== null)
      return e !== null && e !== null && wn(e), l.callbackNode = null, l.callbackPriority = 0;
    if ((a & 3) === 0 || De(l, a)) {
      if (t = a & -a, t === l.callbackPriority) return t;
      switch (e !== null && wn(e), kn(a)) {
        case 2:
        case 8:
          a = Sf;
          break;
        case 32:
          a = Au;
          break;
        case 268435456:
          a = pf;
          break;
        default:
          a = Au;
      }
      return e = Dd.bind(null, l), a = Jn(a, e), l.callbackPriority = t, l.callbackNode = a, t;
    }
    return e !== null && e !== null && wn(e), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Dd(l, t) {
    if (Ul !== 0 && Ul !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var a = l.callbackNode;
    if (Tn() && l.callbackNode !== a)
      return null;
    var e = W;
    return e = Mu(
      l,
      l === ol ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e === 0 ? null : (dd(l, e, t), Ud(l, et()), l.callbackNode != null && l.callbackNode === a ? Dd.bind(null, l) : null);
  }
  function Nd(l, t) {
    if (Tn()) return null;
    dd(l, t, !0);
  }
  function vr() {
    Or(function() {
      (al & 6) !== 0 ? Jn(
        gf,
        hr
      ) : Md();
    });
  }
  function qc() {
    if (Sa === 0) {
      var l = fe;
      l === 0 && (l = xu, xu <<= 1, (xu & 261888) === 0 && (xu = 256)), Sa = l;
    }
    return Sa;
  }
  function jd(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : ju("" + l);
  }
  function Rd(l, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, l.id && a.setAttribute("form", l.id), t.parentNode.insertBefore(a, t), l = new FormData(l), a.parentNode.removeChild(a), l;
  }
  function yr(l, t, a, e, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var n = jd(
        (u[Kl] || null).action
      ), i = e.submitter;
      i && (t = (t = i[Kl] || null) ? jd(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new qu(
        "action",
        "action",
        null,
        e,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (e.defaultPrevented) {
                if (Sa !== 0) {
                  var f = i ? Rd(u, i) : new FormData(u);
                  ac(
                    a,
                    {
                      pending: !0,
                      data: f,
                      method: u.method,
                      action: n
                    },
                    null,
                    f
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), f = i ? Rd(u, i) : new FormData(u), ac(
                  a,
                  {
                    pending: !0,
                    data: f,
                    method: u.method,
                    action: n
                  },
                  n,
                  f
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Bc = 0; Bc < pi.length; Bc++) {
    var Yc = pi[Bc], gr = Yc.toLowerCase(), Sr = Yc[0].toUpperCase() + Yc.slice(1);
    _t(
      gr,
      "on" + Sr
    );
  }
  _t(ss, "onAnimationEnd"), _t(os, "onAnimationIteration"), _t(ds, "onAnimationStart"), _t("dblclick", "onDoubleClick"), _t("focusin", "onFocus"), _t("focusout", "onBlur"), _t(Hm, "onTransitionRun"), _t(Cm, "onTransitionStart"), _t(qm, "onTransitionCancel"), _t(ms, "onTransitionEnd"), $a("onMouseEnter", ["mouseout", "mouseover"]), $a("onMouseLeave", ["mouseout", "mouseover"]), $a("onPointerEnter", ["pointerout", "pointerover"]), $a("onPointerLeave", ["pointerout", "pointerover"]), Oa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Oa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Oa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Oa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Oa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Oa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var mu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), pr = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mu)
  );
  function Hd(l, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < l.length; a++) {
      var e = l[a], u = e.event;
      e = e.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = e.length - 1; 0 <= i; i--) {
            var c = e[i], f = c.instance, h = c.currentTarget;
            if (c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = h;
            try {
              n(u);
            } catch (b) {
              Gu(b);
            }
            u.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < e.length; i++) {
            if (c = e[i], f = c.instance, h = c.currentTarget, c = c.listener, f !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = h;
            try {
              n(u);
            } catch (b) {
              Gu(b);
            }
            u.currentTarget = null, n = f;
          }
      }
    }
  }
  function w(l, t) {
    var a = t[Fn];
    a === void 0 && (a = t[Fn] = /* @__PURE__ */ new Set());
    var e = l + "__bubble";
    a.has(e) || (Cd(t, l, 2, !1), a.add(e));
  }
  function Gc(l, t, a) {
    var e = 0;
    t && (e |= 4), Cd(
      a,
      l,
      e,
      t
    );
  }
  var _n = "_reactListening" + Math.random().toString(36).slice(2);
  function Qc(l) {
    if (!l[_n]) {
      l[_n] = !0, Of.forEach(function(a) {
        a !== "selectionchange" && (pr.has(a) || Gc(a, !1, l), Gc(a, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[_n] || (t[_n] = !0, Gc("selectionchange", !1, t));
    }
  }
  function Cd(l, t, a, e) {
    switch (o0(t)) {
      case 2:
        var u = wr;
        break;
      case 8:
        u = $r;
        break;
      default:
        u = tf;
    }
    a = u.bind(
      null,
      t,
      a,
      l
    ), u = void 0, !ii || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), e ? u !== void 0 ? l.addEventListener(t, a, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, a, !0) : u !== void 0 ? l.addEventListener(t, a, {
      passive: u
    }) : l.addEventListener(t, a, !1);
  }
  function Xc(l, t, a, e, u) {
    var n = e;
    if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
      l: for (; ; ) {
        if (e === null) return;
        var i = e.tag;
        if (i === 3 || i === 4) {
          var c = e.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = e.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = Ka(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              e = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        e = e.return;
      }
    Gf(function() {
      var h = n, b = ui(a), T = [];
      l: {
        var y = rs.get(l);
        if (y !== void 0) {
          var S = qu, D = l;
          switch (l) {
            case "keypress":
              if (Hu(a) === 0) break l;
            case "keydown":
            case "keyup":
              S = mm;
              break;
            case "focusin":
              D = "focus", S = oi;
              break;
            case "focusout":
              D = "blur", S = oi;
              break;
            case "beforeblur":
            case "afterblur":
              S = oi;
              break;
            case "click":
              if (a.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              S = Zf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = lm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = vm;
              break;
            case ss:
            case os:
            case ds:
              S = em;
              break;
            case ms:
              S = gm;
              break;
            case "scroll":
            case "scrollend":
              S = I0;
              break;
            case "wheel":
              S = pm;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = nm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = Vf;
              break;
            case "toggle":
            case "beforetoggle":
              S = zm;
          }
          var q = (t & 4) !== 0, fl = !q && (l === "scroll" || l === "scrollend"), d = q ? y !== null ? y + "Capture" : null : y;
          q = [];
          for (var o = h, r; o !== null; ) {
            var z = o;
            if (r = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || r === null || d === null || (z = He(o, d), z != null && q.push(
              ru(o, z, r)
            )), fl) break;
            o = o.return;
          }
          0 < q.length && (y = new S(
            y,
            D,
            null,
            a,
            b
          ), T.push({ event: y, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (y = l === "mouseover" || l === "pointerover", S = l === "mouseout" || l === "pointerout", y && a !== ei && (D = a.relatedTarget || a.fromElement) && (Ka(D) || D[Va]))
            break l;
          if ((S || y) && (y = b.window === b ? b : (y = b.ownerDocument) ? y.defaultView || y.parentWindow : window, S ? (D = a.relatedTarget || a.toElement, S = h, D = D ? Ka(D) : null, D !== null && (fl = I(D), q = D.tag, D !== fl || q !== 5 && q !== 27 && q !== 6) && (D = null)) : (S = null, D = h), S !== D)) {
            if (q = Zf, z = "onMouseLeave", d = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (q = Vf, z = "onPointerLeave", d = "onPointerEnter", o = "pointer"), fl = S == null ? y : Re(S), r = D == null ? y : Re(D), y = new q(
              z,
              o + "leave",
              S,
              a,
              b
            ), y.target = fl, y.relatedTarget = r, z = null, Ka(b) === h && (q = new q(
              d,
              o + "enter",
              D,
              a,
              b
            ), q.target = r, q.relatedTarget = fl, z = q), fl = z, S && D)
              t: {
                for (q = br, d = S, o = D, r = 0, z = d; z; z = q(z))
                  r++;
                z = 0;
                for (var H = o; H; H = q(H))
                  z++;
                for (; 0 < r - z; )
                  d = q(d), r--;
                for (; 0 < z - r; )
                  o = q(o), z--;
                for (; r--; ) {
                  if (d === o || o !== null && d === o.alternate) {
                    q = d;
                    break t;
                  }
                  d = q(d), o = q(o);
                }
                q = null;
              }
            else q = null;
            S !== null && qd(
              T,
              y,
              S,
              q,
              !1
            ), D !== null && fl !== null && qd(
              T,
              fl,
              D,
              q,
              !0
            );
          }
        }
        l: {
          if (y = h ? Re(h) : window, S = y.nodeName && y.nodeName.toLowerCase(), S === "select" || S === "input" && y.type === "file")
            var ll = If;
          else if (kf(y))
            if (Pf)
              ll = Nm;
            else {
              ll = Um;
              var j = Mm;
            }
          else
            S = y.nodeName, !S || S.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? h && ai(h.elementType) && (ll = If) : ll = Dm;
          if (ll && (ll = ll(l, h))) {
            Ff(
              T,
              ll,
              a,
              b
            );
            break l;
          }
          j && j(l, y, h), l === "focusout" && h && y.type === "number" && h.memoizedProps.value != null && ti(y, "number", y.value);
        }
        switch (j = h ? Re(h) : window, l) {
          case "focusin":
            (kf(j) || j.contentEditable === "true") && (le = j, yi = h, Ze = null);
            break;
          case "focusout":
            Ze = yi = le = null;
            break;
          case "mousedown":
            gi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gi = !1, cs(T, a, b);
            break;
          case "selectionchange":
            if (Rm) break;
          case "keydown":
          case "keyup":
            cs(T, a, b);
        }
        var L;
        if (mi)
          l: {
            switch (l) {
              case "compositionstart":
                var k = "onCompositionStart";
                break l;
              case "compositionend":
                k = "onCompositionEnd";
                break l;
              case "compositionupdate":
                k = "onCompositionUpdate";
                break l;
            }
            k = void 0;
          }
        else
          Pa ? $f(l, a) && (k = "onCompositionEnd") : l === "keydown" && a.keyCode === 229 && (k = "onCompositionStart");
        k && (Kf && a.locale !== "ko" && (Pa || k !== "onCompositionStart" ? k === "onCompositionEnd" && Pa && (L = Qf()) : (aa = b, ci = "value" in aa ? aa.value : aa.textContent, Pa = !0)), j = On(h, k), 0 < j.length && (k = new Lf(
          k,
          l,
          null,
          a,
          b
        ), T.push({ event: k, listeners: j }), L ? k.data = L : (L = Wf(a), L !== null && (k.data = L)))), (L = Tm ? Am(l, a) : xm(l, a)) && (k = On(h, "onBeforeInput"), 0 < k.length && (j = new Lf(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          b
        ), T.push({
          event: j,
          listeners: k
        }), j.data = L)), yr(
          T,
          l,
          h,
          a,
          b
        );
      }
      Hd(T, t);
    });
  }
  function ru(l, t, a) {
    return {
      instance: l,
      listener: t,
      currentTarget: a
    };
  }
  function On(l, t) {
    for (var a = t + "Capture", e = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = He(l, a), u != null && e.unshift(
        ru(l, u, n)
      ), u = He(l, t), u != null && e.push(
        ru(l, u, n)
      )), l.tag === 3) return e;
      l = l.return;
    }
    return [];
  }
  function br(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function qd(l, t, a, e, u) {
    for (var n = t._reactName, i = []; a !== null && a !== e; ) {
      var c = a, f = c.alternate, h = c.stateNode;
      if (c = c.tag, f !== null && f === e) break;
      c !== 5 && c !== 26 && c !== 27 || h === null || (f = h, u ? (h = He(a, n), h != null && i.unshift(
        ru(a, h, f)
      )) : u || (h = He(a, n), h != null && i.push(
        ru(a, h, f)
      ))), a = a.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var zr = /\r\n?/g, Er = /\u0000|\uFFFD/g;
  function Bd(l) {
    return (typeof l == "string" ? l : "" + l).replace(zr, `
`).replace(Er, "");
  }
  function Yd(l, t) {
    return t = Bd(t), Bd(l) === t;
  }
  function cl(l, t, a, e, u, n) {
    switch (a) {
      case "children":
        typeof e == "string" ? t === "body" || t === "textarea" && e === "" || ka(l, e) : (typeof e == "number" || typeof e == "bigint") && t !== "body" && ka(l, "" + e);
        break;
      case "className":
        Du(l, "class", e);
        break;
      case "tabIndex":
        Du(l, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Du(l, a, e);
        break;
      case "style":
        Bf(l, e, n);
        break;
      case "data":
        if (t !== "object") {
          Du(l, "data", e);
          break;
        }
      case "src":
      case "href":
        if (e === "" && (t !== "a" || a !== "href")) {
          l.removeAttribute(a);
          break;
        }
        if (e == null || typeof e == "function" || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(a);
          break;
        }
        e = ju("" + e), l.setAttribute(a, e);
        break;
      case "action":
      case "formAction":
        if (typeof e == "function") {
          l.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (t !== "input" && cl(l, t, "name", u.name, u, null), cl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), cl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), cl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (cl(l, t, "encType", u.encType, u, null), cl(l, t, "method", u.method, u, null), cl(l, t, "target", u.target, u, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(a);
          break;
        }
        e = ju("" + e), l.setAttribute(a, e);
        break;
      case "onClick":
        e != null && (l.onclick = qt);
        break;
      case "onScroll":
        e != null && w("scroll", l);
        break;
      case "onScrollEnd":
        e != null && w("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(v(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(v(60));
            l.innerHTML = a;
          }
        }
        break;
      case "multiple":
        l.multiple = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "muted":
        l.muted = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (e == null || typeof e == "function" || typeof e == "boolean" || typeof e == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        a = ju("" + e), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, "" + e) : l.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        e && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, "") : l.removeAttribute(a);
        break;
      case "capture":
      case "download":
        e === !0 ? l.setAttribute(a, "") : e !== !1 && e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(a, e) : l.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        e != null && typeof e != "function" && typeof e != "symbol" && !isNaN(e) && 1 <= e ? l.setAttribute(a, e) : l.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e) ? l.removeAttribute(a) : l.setAttribute(a, e);
        break;
      case "popover":
        w("beforetoggle", l), w("toggle", l), Uu(l, "popover", e);
        break;
      case "xlinkActuate":
        Ct(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          e
        );
        break;
      case "xlinkArcrole":
        Ct(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          e
        );
        break;
      case "xlinkRole":
        Ct(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          e
        );
        break;
      case "xlinkShow":
        Ct(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          e
        );
        break;
      case "xlinkTitle":
        Ct(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          e
        );
        break;
      case "xlinkType":
        Ct(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          e
        );
        break;
      case "xmlBase":
        Ct(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          e
        );
        break;
      case "xmlLang":
        Ct(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          e
        );
        break;
      case "xmlSpace":
        Ct(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          e
        );
        break;
      case "is":
        Uu(l, "is", e);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = k0.get(a) || a, Uu(l, a, e));
    }
  }
  function Zc(l, t, a, e, u, n) {
    switch (a) {
      case "style":
        Bf(l, e, n);
        break;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(v(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(v(60));
            l.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof e == "string" ? ka(l, e) : (typeof e == "number" || typeof e == "bigint") && ka(l, "" + e);
        break;
      case "onScroll":
        e != null && w("scroll", l);
        break;
      case "onScrollEnd":
        e != null && w("scrollend", l);
        break;
      case "onClick":
        e != null && (l.onclick = qt);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Mf.hasOwnProperty(a))
          l: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), t = a.slice(2, u ? a.length - 7 : void 0), n = l[Kl] || null, n = n != null ? n[a] : null, typeof n == "function" && l.removeEventListener(t, n, u), typeof e == "function")) {
              typeof n != "function" && n !== null && (a in l ? l[a] = null : l.hasAttribute(a) && l.removeAttribute(a)), l.addEventListener(t, e, u);
              break l;
            }
            a in l ? l[a] = e : e === !0 ? l.setAttribute(a, "") : Uu(l, a, e);
          }
    }
  }
  function Yl(l, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        w("error", l), w("load", l);
        var e = !1, u = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var i = a[n];
            if (i != null)
              switch (n) {
                case "src":
                  e = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(v(137, t));
                default:
                  cl(l, t, n, i, a, null);
              }
          }
        u && cl(l, t, "srcSet", a.srcSet, a, null), e && cl(l, t, "src", a.src, a, null);
        return;
      case "input":
        w("invalid", l);
        var c = n = i = u = null, f = null, h = null;
        for (e in a)
          if (a.hasOwnProperty(e)) {
            var b = a[e];
            if (b != null)
              switch (e) {
                case "name":
                  u = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  f = b;
                  break;
                case "defaultChecked":
                  h = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  c = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(v(137, t));
                  break;
                default:
                  cl(l, t, e, b, a, null);
              }
          }
        Rf(
          l,
          n,
          c,
          f,
          h,
          i,
          u,
          !1
        );
        return;
      case "select":
        w("invalid", l), e = i = n = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (c = a[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                e = c;
              default:
                cl(l, t, u, c, a, null);
            }
        t = n, a = i, l.multiple = !!e, t != null ? Wa(l, !!e, t, !1) : a != null && Wa(l, !!e, a, !0);
        return;
      case "textarea":
        w("invalid", l), n = u = e = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (c = a[i], c != null))
            switch (i) {
              case "value":
                e = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(v(91));
                break;
              default:
                cl(l, t, i, c, a, null);
            }
        Cf(l, e, u, n);
        return;
      case "option":
        for (f in a)
          a.hasOwnProperty(f) && (e = a[f], e != null) && (f === "selected" ? l.selected = e && typeof e != "function" && typeof e != "symbol" : cl(l, t, f, e, a, null));
        return;
      case "dialog":
        w("beforetoggle", l), w("toggle", l), w("cancel", l), w("close", l);
        break;
      case "iframe":
      case "object":
        w("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < mu.length; e++)
          w(mu[e], l);
        break;
      case "image":
        w("error", l), w("load", l);
        break;
      case "details":
        w("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        w("error", l), w("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (h in a)
          if (a.hasOwnProperty(h) && (e = a[h], e != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(v(137, t));
              default:
                cl(l, t, h, e, a, null);
            }
        return;
      default:
        if (ai(t)) {
          for (b in a)
            a.hasOwnProperty(b) && (e = a[b], e !== void 0 && Zc(
              l,
              t,
              b,
              e,
              a,
              void 0
            ));
          return;
        }
    }
    for (c in a)
      a.hasOwnProperty(c) && (e = a[c], e != null && cl(l, t, c, e, a, null));
  }
  function Tr(l, t, a, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, i = null, c = null, f = null, h = null, b = null;
        for (S in a) {
          var T = a[S];
          if (a.hasOwnProperty(S) && T != null)
            switch (S) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = T;
              default:
                e.hasOwnProperty(S) || cl(l, t, S, null, e, T);
            }
        }
        for (var y in e) {
          var S = e[y];
          if (T = a[y], e.hasOwnProperty(y) && (S != null || T != null))
            switch (y) {
              case "type":
                n = S;
                break;
              case "name":
                u = S;
                break;
              case "checked":
                h = S;
                break;
              case "defaultChecked":
                b = S;
                break;
              case "value":
                i = S;
                break;
              case "defaultValue":
                c = S;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(v(137, t));
                break;
              default:
                S !== T && cl(
                  l,
                  t,
                  y,
                  S,
                  e,
                  T
                );
            }
        }
        li(
          l,
          i,
          c,
          f,
          h,
          b,
          n,
          u
        );
        return;
      case "select":
        S = i = c = y = null;
        for (n in a)
          if (f = a[n], a.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                S = f;
              default:
                e.hasOwnProperty(n) || cl(
                  l,
                  t,
                  n,
                  null,
                  e,
                  f
                );
            }
        for (u in e)
          if (n = e[u], f = a[u], e.hasOwnProperty(u) && (n != null || f != null))
            switch (u) {
              case "value":
                y = n;
                break;
              case "defaultValue":
                c = n;
                break;
              case "multiple":
                i = n;
              default:
                n !== f && cl(
                  l,
                  t,
                  u,
                  n,
                  e,
                  f
                );
            }
        t = c, a = i, e = S, y != null ? Wa(l, !!a, y, !1) : !!e != !!a && (t != null ? Wa(l, !!a, t, !0) : Wa(l, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        S = y = null;
        for (c in a)
          if (u = a[c], a.hasOwnProperty(c) && u != null && !e.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                cl(l, t, c, null, e, u);
            }
        for (i in e)
          if (u = e[i], n = a[i], e.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                y = u;
                break;
              case "defaultValue":
                S = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(v(91));
                break;
              default:
                u !== n && cl(l, t, i, u, e, n);
            }
        Hf(l, y, S);
        return;
      case "option":
        for (var D in a)
          y = a[D], a.hasOwnProperty(D) && y != null && !e.hasOwnProperty(D) && (D === "selected" ? l.selected = !1 : cl(
            l,
            t,
            D,
            null,
            e,
            y
          ));
        for (f in e)
          y = e[f], S = a[f], e.hasOwnProperty(f) && y !== S && (y != null || S != null) && (f === "selected" ? l.selected = y && typeof y != "function" && typeof y != "symbol" : cl(
            l,
            t,
            f,
            y,
            e,
            S
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var q in a)
          y = a[q], a.hasOwnProperty(q) && y != null && !e.hasOwnProperty(q) && cl(l, t, q, null, e, y);
        for (h in e)
          if (y = e[h], S = a[h], e.hasOwnProperty(h) && y !== S && (y != null || S != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(v(137, t));
                break;
              default:
                cl(
                  l,
                  t,
                  h,
                  y,
                  e,
                  S
                );
            }
        return;
      default:
        if (ai(t)) {
          for (var fl in a)
            y = a[fl], a.hasOwnProperty(fl) && y !== void 0 && !e.hasOwnProperty(fl) && Zc(
              l,
              t,
              fl,
              void 0,
              e,
              y
            );
          for (b in e)
            y = e[b], S = a[b], !e.hasOwnProperty(b) || y === S || y === void 0 && S === void 0 || Zc(
              l,
              t,
              b,
              y,
              e,
              S
            );
          return;
        }
    }
    for (var d in a)
      y = a[d], a.hasOwnProperty(d) && y != null && !e.hasOwnProperty(d) && cl(l, t, d, null, e, y);
    for (T in e)
      y = e[T], S = a[T], !e.hasOwnProperty(T) || y === S || y == null && S == null || cl(l, t, T, y, e, S);
  }
  function Gd(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Ar() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, a = performance.getEntriesByType("resource"), e = 0; e < a.length; e++) {
        var u = a[e], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && Gd(i)) {
          for (i = 0, c = u.responseEnd, e += 1; e < a.length; e++) {
            var f = a[e], h = f.startTime;
            if (h > c) break;
            var b = f.transferSize, T = f.initiatorType;
            b && Gd(T) && (f = f.responseEnd, i += b * (f < c ? 1 : (c - h) / (f - h)));
          }
          if (--e, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Lc = null, Vc = null;
  function Mn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function Qd(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Xd(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function Kc(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Jc = null;
  function xr() {
    var l = window.event;
    return l && l.type === "popstate" ? l === Jc ? !1 : (Jc = l, !0) : (Jc = null, !1);
  }
  var Zd = typeof setTimeout == "function" ? setTimeout : void 0, _r = typeof clearTimeout == "function" ? clearTimeout : void 0, Ld = typeof Promise == "function" ? Promise : void 0, Or = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ld < "u" ? function(l) {
    return Ld.resolve(null).then(l).catch(Mr);
  } : Zd;
  function Mr(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function pa(l) {
    return l === "head";
  }
  function Vd(l, t) {
    var a = t, e = 0;
    do {
      var u = a.nextSibling;
      if (l.removeChild(a), u && u.nodeType === 8)
        if (a = u.data, a === "/$" || a === "/&") {
          if (e === 0) {
            l.removeChild(u), Oe(t);
            return;
          }
          e--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          e++;
        else if (a === "html")
          hu(l.ownerDocument.documentElement);
        else if (a === "head") {
          a = l.ownerDocument.head, hu(a);
          for (var n = a.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[je] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = i;
          }
        } else
          a === "body" && hu(l.ownerDocument.body);
      a = u;
    } while (a);
    Oe(t);
  }
  function Kd(l, t) {
    var a = l;
    l = 0;
    do {
      var e = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), e && e.nodeType === 8)
        if (a = e.data, a === "/$") {
          if (l === 0) break;
          l--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || l++;
      a = e;
    } while (a);
  }
  function wc(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wc(a), In(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(a);
    }
  }
  function Ur(l, t, a, e) {
    for (; l.nodeType === 1; ) {
      var u = a;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (e) {
        if (!l[je])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Et(l.nextSibling), l === null) break;
    }
    return null;
  }
  function Dr(l, t, a) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !a || (l = Et(l.nextSibling), l === null)) return null;
    return l;
  }
  function Jd(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Et(l.nextSibling), l === null)) return null;
    return l;
  }
  function $c(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function Wc(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Nr(l, t) {
    var a = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var e = function() {
        t(), a.removeEventListener("DOMContentLoaded", e);
      };
      a.addEventListener("DOMContentLoaded", e), l._reactRetry = e;
    }
  }
  function Et(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var kc = null;
  function wd(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return Et(l.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function $d(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var a = l.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return l;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Wd(l, t, a) {
    switch (t = Mn(a), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(v(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(v(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(v(454));
        return l;
      default:
        throw Error(v(451));
    }
  }
  function hu(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    In(l);
  }
  var Tt = /* @__PURE__ */ new Map(), kd = /* @__PURE__ */ new Set();
  function Un(l) {
    return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument;
  }
  var It = m.d;
  m.d = {
    f: jr,
    r: Rr,
    D: Hr,
    C: Cr,
    L: qr,
    m: Br,
    X: Gr,
    S: Yr,
    M: Qr
  };
  function jr() {
    var l = It.f(), t = bn();
    return l || t;
  }
  function Rr(l) {
    var t = Ja(l);
    t !== null && t.tag === 5 && t.type === "form" ? ro(t) : It.r(l);
  }
  var Ae = typeof document > "u" ? null : document;
  function Fd(l, t, a) {
    var e = Ae;
    if (e && typeof t == "string" && t) {
      var u = vt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), kd.has(u) || (kd.add(u), l = { rel: l, crossOrigin: a, href: t }, e.querySelector(u) === null && (t = e.createElement("link"), Yl(t, "link", l), Dl(t), e.head.appendChild(t)));
    }
  }
  function Hr(l) {
    It.D(l), Fd("dns-prefetch", l, null);
  }
  function Cr(l, t) {
    It.C(l, t), Fd("preconnect", l, t);
  }
  function qr(l, t, a) {
    It.L(l, t, a);
    var e = Ae;
    if (e && l && t) {
      var u = 'link[rel="preload"][as="' + vt(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + vt(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + vt(
        a.imageSizes
      ) + '"]')) : u += '[href="' + vt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = xe(l);
          break;
        case "script":
          n = _e(l);
      }
      Tt.has(n) || (l = C(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : l,
          as: t
        },
        a
      ), Tt.set(n, l), e.querySelector(u) !== null || t === "style" && e.querySelector(vu(n)) || t === "script" && e.querySelector(yu(n)) || (t = e.createElement("link"), Yl(t, "link", l), Dl(t), e.head.appendChild(t)));
    }
  }
  function Br(l, t) {
    It.m(l, t);
    var a = Ae;
    if (a && l) {
      var e = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + vt(e) + '"][href="' + vt(l) + '"]', n = u;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = _e(l);
      }
      if (!Tt.has(n) && (l = C({ rel: "modulepreload", href: l }, t), Tt.set(n, l), a.querySelector(u) === null)) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(yu(n)))
              return;
        }
        e = a.createElement("link"), Yl(e, "link", l), Dl(e), a.head.appendChild(e);
      }
    }
  }
  function Yr(l, t, a) {
    It.S(l, t, a);
    var e = Ae;
    if (e && l) {
      var u = wa(e).hoistableStyles, n = xe(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = e.querySelector(
          vu(n)
        ))
          c.loading = 5;
        else {
          l = C(
            { rel: "stylesheet", href: l, "data-precedence": t },
            a
          ), (a = Tt.get(n)) && Fc(l, a);
          var f = i = e.createElement("link");
          Dl(f), Yl(f, "link", l), f._p = new Promise(function(h, b) {
            f.onload = h, f.onerror = b;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Dn(i, t, e);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function Gr(l, t) {
    It.X(l, t);
    var a = Ae;
    if (a && l) {
      var e = wa(a).hoistableScripts, u = _e(l), n = e.get(u);
      n || (n = a.querySelector(yu(u)), n || (l = C({ src: l, async: !0 }, t), (t = Tt.get(u)) && Ic(l, t), n = a.createElement("script"), Dl(n), Yl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function Qr(l, t) {
    It.M(l, t);
    var a = Ae;
    if (a && l) {
      var e = wa(a).hoistableScripts, u = _e(l), n = e.get(u);
      n || (n = a.querySelector(yu(u)), n || (l = C({ src: l, async: !0, type: "module" }, t), (t = Tt.get(u)) && Ic(l, t), n = a.createElement("script"), Dl(n), Yl(n, "link", l), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function Id(l, t, a, e) {
    var u = (u = K.current) ? Un(u) : null;
    if (!u) throw Error(v(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = xe(a.href), a = wa(
          u
        ).hoistableStyles, e = a.get(t), e || (e = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, e)), e) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          l = xe(a.href);
          var n = wa(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            vu(l)
          )) && !n._p && (i.instance = n, i.state.loading = 5), Tt.has(l) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Tt.set(l, a), n || Xr(
            u,
            l,
            a,
            i.state
          ))), t && e === null)
            throw Error(v(528, ""));
          return i;
        }
        if (t && e !== null)
          throw Error(v(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = _e(a), a = wa(
          u
        ).hoistableScripts, e = a.get(t), e || (e = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, e)), e) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(v(444, l));
    }
  }
  function xe(l) {
    return 'href="' + vt(l) + '"';
  }
  function vu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Pd(l) {
    return C({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Xr(l, t, a, e) {
    l.querySelector('link[rel="preload"][as="style"][' + t + "]") ? e.loading = 1 : (t = l.createElement("link"), e.preload = t, t.addEventListener("load", function() {
      return e.loading |= 1;
    }), t.addEventListener("error", function() {
      return e.loading |= 2;
    }), Yl(t, "link", a), Dl(t), l.head.appendChild(t));
  }
  function _e(l) {
    return '[src="' + vt(l) + '"]';
  }
  function yu(l) {
    return "script[async]" + l;
  }
  function l0(l, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var e = l.querySelector(
            'style[data-href~="' + vt(a.href) + '"]'
          );
          if (e)
            return t.instance = e, Dl(e), e;
          var u = C({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return e = (l.ownerDocument || l).createElement(
            "style"
          ), Dl(e), Yl(e, "style", u), Dn(e, a.precedence, l), t.instance = e;
        case "stylesheet":
          u = xe(a.href);
          var n = l.querySelector(
            vu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Dl(n), n;
          e = Pd(a), (u = Tt.get(u)) && Fc(e, u), n = (l.ownerDocument || l).createElement("link"), Dl(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), Yl(n, "link", e), t.state.loading |= 4, Dn(n, a.precedence, l), t.instance = n;
        case "script":
          return n = _e(a.src), (u = l.querySelector(
            yu(n)
          )) ? (t.instance = u, Dl(u), u) : (e = a, (u = Tt.get(n)) && (e = C({}, a), Ic(e, u)), l = l.ownerDocument || l, u = l.createElement("script"), Dl(u), Yl(u, "link", e), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(v(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (e = t.instance, t.state.loading |= 4, Dn(e, a.precedence, l));
    return t.instance;
  }
  function Dn(l, t, a) {
    for (var e = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = e.length ? e[e.length - 1] : null, n = u, i = 0; i < e.length; i++) {
      var c = e[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(l, t.firstChild));
  }
  function Fc(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function Ic(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Nn = null;
  function t0(l, t, a) {
    if (Nn === null) {
      var e = /* @__PURE__ */ new Map(), u = Nn = /* @__PURE__ */ new Map();
      u.set(a, e);
    } else
      u = Nn, e = u.get(a), e || (e = /* @__PURE__ */ new Map(), u.set(a, e));
    if (e.has(l)) return e;
    for (e.set(l, null), a = a.getElementsByTagName(l), u = 0; u < a.length; u++) {
      var n = a[u];
      if (!(n[je] || n[Hl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = e.get(i);
        c ? c.push(n) : e.set(i, [n]);
      }
    }
    return e;
  }
  function a0(l, t, a) {
    l = l.ownerDocument || l, l.head.insertBefore(
      a,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Zr(l, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function e0(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Lr(l, t, a, e) {
    if (a.type === "stylesheet" && (typeof e.media != "string" || matchMedia(e.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var u = xe(e.href), n = t.querySelector(
          vu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = jn.bind(l), t.then(l, l)), a.state.loading |= 4, a.instance = n, Dl(n);
          return;
        }
        n = t.ownerDocument || t, e = Pd(e), (u = Tt.get(u)) && Fc(e, u), n = n.createElement("link"), Dl(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), Yl(n, "link", e), a.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (l.count++, a = jn.bind(l), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Pc = 0;
  function Vr(l, t) {
    return l.stylesheets && l.count === 0 && Hn(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(a) {
      var e = setTimeout(function() {
        if (l.stylesheets && Hn(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Pc === 0 && (Pc = 62500 * Ar());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Hn(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Pc ? 50 : 800) + t
      );
      return l.unsuspend = a, function() {
        l.unsuspend = null, clearTimeout(e), clearTimeout(u);
      };
    } : null;
  }
  function jn() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Hn(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        this.unsuspend = null, l();
      }
    }
  }
  var Rn = null;
  function Hn(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Rn = /* @__PURE__ */ new Map(), t.forEach(Kr, l), Rn = null, jn.call(l));
  }
  function Kr(l, t) {
    if (!(t.state.loading & 4)) {
      var a = Rn.get(l);
      if (a) var e = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Rn.set(l, a);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (a.set(i.dataset.precedence, i), e = i);
        }
        e && a.set(null, e);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = a.get(i) || e, n === e && a.set(null, u), a.set(i, u), this.count++, e = jn.bind(this), u.addEventListener("load", e), u.addEventListener("error", e), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var gu = {
    $$typeof: Ml,
    Provider: null,
    Consumer: null,
    _currentValue: U,
    _currentValue2: U,
    _threadCount: 0
  };
  function Jr(l, t, a, e, u, n, i, c, f) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $n(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $n(0), this.hiddenUpdates = $n(null), this.identifierPrefix = e, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function u0(l, t, a, e, u, n, i, c, f, h, b, T) {
    return l = new Jr(
      l,
      t,
      a,
      i,
      f,
      h,
      b,
      T,
      c
    ), t = 1, n === !0 && (t |= 24), n = ct(3, null, null, t), l.current = n, n.stateNode = l, t = ji(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: e,
      isDehydrated: a,
      cache: t
    }, qi(n), l;
  }
  function n0(l) {
    return l ? (l = ee, l) : ee;
  }
  function i0(l, t, a, e, u, n) {
    u = n0(u), e.context === null ? e.context = u : e.pendingContext = u, e = fa(t), e.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (e.callback = n), a = sa(l, e, t), a !== null && (Fl(a, l, t), We(a, l, t));
  }
  function c0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var a = l.retryLane;
      l.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function lf(l, t) {
    c0(l, t), (l = l.alternate) && c0(l, t);
  }
  function f0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Na(l, 67108864);
      t !== null && Fl(t, l, 67108864), lf(l, 67108864);
    }
  }
  function s0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = mt();
      t = Wn(t);
      var a = Na(l, t);
      a !== null && Fl(a, l, t), lf(l, t);
    }
  }
  var Cn = !0;
  function wr(l, t, a, e) {
    var u = p.T;
    p.T = null;
    var n = m.p;
    try {
      m.p = 2, tf(l, t, a, e);
    } finally {
      m.p = n, p.T = u;
    }
  }
  function $r(l, t, a, e) {
    var u = p.T;
    p.T = null;
    var n = m.p;
    try {
      m.p = 8, tf(l, t, a, e);
    } finally {
      m.p = n, p.T = u;
    }
  }
  function tf(l, t, a, e) {
    if (Cn) {
      var u = af(e);
      if (u === null)
        Xc(
          l,
          t,
          e,
          qn,
          a
        ), d0(l, e);
      else if (kr(
        u,
        l,
        t,
        a,
        e
      ))
        e.stopPropagation();
      else if (d0(l, e), t & 4 && -1 < Wr.indexOf(l)) {
        for (; u !== null; ) {
          var n = Ja(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = _a(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - nt(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    jt(n), (al & 6) === 0 && (Sn = et() + 500, du(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Na(n, 2), c !== null && Fl(c, n, 2), bn(), lf(n, 2);
            }
          if (n = af(e), n === null && Xc(
            l,
            t,
            e,
            qn,
            a
          ), n === u) break;
          u = n;
        }
        u !== null && e.stopPropagation();
      } else
        Xc(
          l,
          t,
          e,
          null,
          a
        );
    }
  }
  function af(l) {
    return l = ui(l), ef(l);
  }
  var qn = null;
  function ef(l) {
    if (qn = null, l = Ka(l), l !== null) {
      var t = I(l);
      if (t === null) l = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (l = vl(t), l !== null) return l;
          l = null;
        } else if (a === 31) {
          if (l = M(t), l !== null) return l;
          l = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return qn = l, null;
  }
  function o0(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (H0()) {
          case gf:
            return 2;
          case Sf:
            return 8;
          case Au:
          case C0:
            return 32;
          case pf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var uf = !1, ba = null, za = null, Ea = null, Su = /* @__PURE__ */ new Map(), pu = /* @__PURE__ */ new Map(), Ta = [], Wr = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function d0(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        ba = null;
        break;
      case "dragenter":
      case "dragleave":
        za = null;
        break;
      case "mouseover":
      case "mouseout":
        Ea = null;
        break;
      case "pointerover":
      case "pointerout":
        Su.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pu.delete(t.pointerId);
    }
  }
  function bu(l, t, a, e, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: e,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = Ja(t), t !== null && f0(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function kr(l, t, a, e, u) {
    switch (t) {
      case "focusin":
        return ba = bu(
          ba,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "dragenter":
        return za = bu(
          za,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "mouseover":
        return Ea = bu(
          Ea,
          l,
          t,
          a,
          e,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return Su.set(
          n,
          bu(
            Su.get(n) || null,
            l,
            t,
            a,
            e,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, pu.set(
          n,
          bu(
            pu.get(n) || null,
            l,
            t,
            a,
            e,
            u
          )
        ), !0;
    }
    return !1;
  }
  function m0(l) {
    var t = Ka(l.target);
    if (t !== null) {
      var a = I(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = vl(a), t !== null) {
            l.blockedOn = t, xf(l.priority, function() {
              s0(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = M(a), t !== null) {
            l.blockedOn = t, xf(l.priority, function() {
              s0(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Bn(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var a = af(l.nativeEvent);
      if (a === null) {
        a = l.nativeEvent;
        var e = new a.constructor(
          a.type,
          a
        );
        ei = e, a.target.dispatchEvent(e), ei = null;
      } else
        return t = Ja(a), t !== null && f0(t), l.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function r0(l, t, a) {
    Bn(l) && a.delete(t);
  }
  function Fr() {
    uf = !1, ba !== null && Bn(ba) && (ba = null), za !== null && Bn(za) && (za = null), Ea !== null && Bn(Ea) && (Ea = null), Su.forEach(r0), pu.forEach(r0);
  }
  function Yn(l, t) {
    l.blockedOn === t && (l.blockedOn = null, uf || (uf = !0, x.unstable_scheduleCallback(
      x.unstable_NormalPriority,
      Fr
    )));
  }
  var Gn = null;
  function h0(l) {
    Gn !== l && (Gn = l, x.unstable_scheduleCallback(
      x.unstable_NormalPriority,
      function() {
        Gn === l && (Gn = null);
        for (var t = 0; t < l.length; t += 3) {
          var a = l[t], e = l[t + 1], u = l[t + 2];
          if (typeof e != "function") {
            if (ef(e || a) === null)
              continue;
            break;
          }
          var n = Ja(a);
          n !== null && (l.splice(t, 3), t -= 3, ac(
            n,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: e
            },
            e,
            u
          ));
        }
      }
    ));
  }
  function Oe(l) {
    function t(f) {
      return Yn(f, l);
    }
    ba !== null && Yn(ba, l), za !== null && Yn(za, l), Ea !== null && Yn(Ea, l), Su.forEach(t), pu.forEach(t);
    for (var a = 0; a < Ta.length; a++) {
      var e = Ta[a];
      e.blockedOn === l && (e.blockedOn = null);
    }
    for (; 0 < Ta.length && (a = Ta[0], a.blockedOn === null); )
      m0(a), a.blockedOn === null && Ta.shift();
    if (a = (l.ownerDocument || l).$$reactFormReplay, a != null)
      for (e = 0; e < a.length; e += 3) {
        var u = a[e], n = a[e + 1], i = u[Kl] || null;
        if (typeof n == "function")
          i || h0(a);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[Kl] || null)
              c = i.formAction;
            else if (ef(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? a[e + 1] = c : (a.splice(e, 3), e -= 3), h0(a);
        }
      }
  }
  function v0() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), e || setTimeout(a, 20);
    }
    function a() {
      if (!e && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var e = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        e = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function nf(l) {
    this._internalRoot = l;
  }
  Qn.prototype.render = nf.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(v(409));
    var a = t.current, e = mt();
    i0(a, e, l, t, null, null);
  }, Qn.prototype.unmount = nf.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      i0(l.current, 2, null, l, null, null), bn(), t[Va] = null;
    }
  };
  function Qn(l) {
    this._internalRoot = l;
  }
  Qn.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Af();
      l = { blockedOn: null, target: l, priority: t };
      for (var a = 0; a < Ta.length && t !== 0 && t < Ta[a].priority; a++) ;
      Ta.splice(a, 0, l), a === 0 && m0(l);
    }
  };
  var y0 = G.version;
  if (y0 !== "19.2.3")
    throw Error(
      v(
        527,
        y0,
        "19.2.3"
      )
    );
  m.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(v(188)) : (l = Object.keys(l).join(","), Error(v(268, l)));
    return l = A(t), l = l !== null ? $(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Ir = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: p,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Xn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Xn.isDisabled && Xn.supportsFiber)
      try {
        Ue = Xn.inject(
          Ir
        ), ut = Xn;
      } catch {
      }
  }
  return Eu.createRoot = function(l, t) {
    if (!P(l)) throw Error(v(299));
    var a = !1, e = "", u = To, n = Ao, i = xo;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (e = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = u0(
      l,
      1,
      !1,
      null,
      null,
      a,
      e,
      null,
      u,
      n,
      i,
      v0
    ), l[Va] = t.current, Qc(l), new nf(t);
  }, Eu.hydrateRoot = function(l, t, a) {
    if (!P(l)) throw Error(v(299));
    var e = !1, u = "", n = To, i = Ao, c = xo, f = null;
    return a != null && (a.unstable_strictMode === !0 && (e = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (i = a.onCaughtError), a.onRecoverableError !== void 0 && (c = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), t = u0(
      l,
      1,
      !0,
      t,
      a ?? null,
      e,
      u,
      f,
      n,
      i,
      c,
      v0
    ), t.context = n0(null), a = t.current, e = mt(), e = Wn(e), u = fa(e), u.callback = null, sa(a, u, e), a = e, t.current.lanes = a, Ne(t, a), jt(t), l[Va] = t.current, Qc(l), new Qn(t);
  }, Eu.version = "19.2.3", Eu;
}
var _0;
function fh() {
  if (_0) return ff.exports;
  _0 = 1;
  function x() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x);
      } catch (G) {
        console.error(G);
      }
  }
  return x(), ff.exports = ch(), ff.exports;
}
var sh = fh(), Il = hf();
class oh extends Error {
  constructor(G, R) {
    super(R.replaceAll("_", " ")), this.status = G, this.code = R;
  }
  status;
  code;
}
class O0 {
  constructor(G) {
    this.config = G;
    const R = new URL(G.baseUrl);
    if (R.protocol !== "https:" && R.hostname !== "localhost" && R.hostname !== "127.0.0.1")
      throw new Error("HTTPS_REQUIRED");
  }
  config;
  async request(G, R, v = R === void 0 ? "GET" : "POST") {
    const P = this.config.device?.(), I = await fetch(
      `${this.config.baseUrl.replace(/\/$/, "")}${G}`,
      {
        method: v,
        headers: {
          authorization: `Bearer ${await this.config.accessToken()}`,
          "x-tenant-id": this.config.tenantId(),
          "content-type": "application/json",
          ...P ? { "x-device-id": P.id, "x-device-token": P.token } : {}
        },
        body: R === void 0 ? void 0 : JSON.stringify(R),
        signal: AbortSignal.timeout(2e4)
      }
    ), vl = await I.json();
    if (!I.ok) throw new oh(I.status, vl.code ?? "REQUEST_FAILED");
    return vl;
  }
}
let Rt, Pt;
async function dh(x = "/config.json") {
  const G = await fetch(x);
  if (!G.ok) throw new Error("Deployment configuration is missing.");
  const R = await G.json();
  if (!R.apiUrl || !R.clientId || !R.authDomain)
    throw new Error("Deployment configuration is missing.");
  return Pt = R, R;
}
function M0(x) {
  return btoa(String.fromCharCode(...x)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
async function mh() {
  const x = M0(crypto.getRandomValues(new Uint8Array(32))), G = crypto.randomUUID();
  sessionStorage.setItem("reimage.pkce", JSON.stringify({ verifier: x, state: G }));
  const R = M0(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(x))
    )
  ), v = new URL("/oauth2/authorize", Pt.authDomain);
  v.search = new URLSearchParams({
    client_id: Pt.clientId,
    response_type: "code",
    scope: "openid email profile",
    redirect_uri: `${location.origin}${location.pathname}`,
    state: G,
    code_challenge: R,
    code_challenge_method: "S256"
  }).toString(), location.assign(v);
}
async function rh() {
  const x = new URLSearchParams(location.search), G = x.get("code");
  if (!G) return !1;
  const R = sessionStorage.getItem("reimage.pkce");
  if (sessionStorage.removeItem("reimage.pkce"), history.replaceState({}, "", location.pathname), !R) throw new Error("Sign-in session expired");
  const { state: v, verifier: P } = JSON.parse(R);
  if (v !== x.get("state")) throw new Error("Invalid sign-in state");
  return await D0({
    grant_type: "authorization_code",
    code: G,
    redirect_uri: `${location.origin}${location.pathname}`,
    code_verifier: P
  }), !0;
}
async function D0(x) {
  const G = await fetch(`${Pt.authDomain}/oauth2/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ ...x, client_id: Pt.clientId })
  });
  if (!G.ok) throw new Error("Sign in required");
  const R = await G.json();
  Rt = {
    ...R,
    refresh_token: R.refresh_token ?? Rt?.refresh_token,
    expires_at: Date.now() + R.expires_in * 1e3
  };
}
let rf;
async function U0() {
  if (!Rt) throw new Error("Sign in required");
  if (Rt.expires_at < Date.now() + 3e4) {
    if (!Rt.refresh_token) throw new Error("Sign in required");
    rf ??= D0({
      grant_type: "refresh_token",
      refresh_token: Rt.refresh_token
    }).finally(() => {
      rf = void 0;
    }), await rf;
  }
  return Rt.access_token;
}
async function hh() {
  Rt?.refresh_token && await fetch(`${Pt.authDomain}/oauth2/revoke`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: Pt.clientId,
      token: Rt.refresh_token
    })
  }), Rt = void 0, location.assign(
    `${Pt.authDomain}/logout?client_id=${encodeURIComponent(Pt.clientId)}&logout_uri=${encodeURIComponent(`${location.origin}${location.pathname}`)}`
  );
}
const vh = () => ({
  id: "",
  name: "",
  active: !0,
  posUrl: "",
  allowedOrigins: [],
  country: "US",
  currency: "usd",
  locations: [],
  adapter: { kind: "https" },
  version: 0
});
function yh({ portalApi: x }) {
  const [G, R] = Il.useState(), [v, P] = Il.useState(!!x), [I, vl] = Il.useState([]), [M, _] = Il.useState(), [A, $] = Il.useState("Overview"), [C, sl] = Il.useState(""), [yl, jl] = Il.useState(!1), [Ol, Pl] = Il.useState([]), [Gl, At] = Il.useState([]), [Ml, Ql] = Il.useState([]), [lt, Rl] = Il.useState(""), [V, Xl] = Il.useState("cashier"), [tt, Ht] = Il.useState(), gl = x ?? (G ? new O0({
    baseUrl: G.apiUrl,
    accessToken: U0,
    tenantId: () => M?.id ?? ""
  }) : void 0), dl = async (m) => {
    jl(!0), sl("");
    try {
      await m();
    } catch (U) {
      sl(U instanceof Error ? U.message : "Request failed");
    } finally {
      jl(!1);
    }
  };
  async function rt(m = gl) {
    m && vl(await m.request("/v1/admin/tenants"));
  }
  Il.useEffect(() => {
    dl(async () => {
      if (x) {
        await rt(x);
        return;
      }
      const m = await dh();
      R(m), await rh() && (P(!0), await rt(
        new O0({
          baseUrl: m.apiUrl,
          accessToken: U0,
          tenantId: () => ""
        })
      ));
    });
  }, []);
  async function xt(m) {
    Pl([]), At([]), Ql([]), _(m), $("Overview"), Ht(void 0), Pl(await gl.request(`/v1/admin/tenants/${m.id}/devices`)), At(await gl.request(`/v1/admin/tenants/${m.id}/payments`));
  }
  async function at() {
    if (!M) return;
    const {
      stripeAccountId: m,
      currency: U,
      country: Z,
      version: B,
      ...s
    } = M, E = await gl.request("/v1/admin/tenants", s);
    _(E), await rt();
  }
  function p(m, U, Z, B = "text", s = !0) {
    return /* @__PURE__ */ g.jsxs("label", { children: [
      m,
      /* @__PURE__ */ g.jsx(
        "input",
        {
          type: B,
          value: U,
          onChange: (E) => Z(E.target.value),
          required: s
        }
      )
    ] });
  }
  return /* @__PURE__ */ g.jsxs("div", { className: "shell", children: [
    /* @__PURE__ */ g.jsxs("aside", { children: [
      /* @__PURE__ */ g.jsxs("div", { className: "logo", children: [
        "RE IMAGE",
        /* @__PURE__ */ g.jsx("span", { children: "TERMINAL OPERATIONS" })
      ] }),
      /* @__PURE__ */ g.jsx("p", { className: "section-label", children: "WORKSPACE" }),
      /* @__PURE__ */ g.jsxs(
        "button",
        {
          className: "nav active",
          onClick: () => {
            _(void 0), $("Overview");
          },
          children: [
            "Restaurants ",
            /* @__PURE__ */ g.jsx("span", { children: I.length })
          ]
        }
      ),
      /* @__PURE__ */ g.jsxs("div", { className: "sidebar-bottom", children: [
        /* @__PURE__ */ g.jsx("span", { className: "status-dot" }),
        " Platform administration",
        /* @__PURE__ */ g.jsx("p", { children: "One app. Every counter." }),
        v && !x && /* @__PURE__ */ g.jsx("button", { className: "text-button", onClick: () => {
          hh();
        }, children: "Sign out" })
      ] })
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "workspace", children: [
      /* @__PURE__ */ g.jsxs("header", { children: [
        /* @__PURE__ */ g.jsx("span", { children: "RE IMAGE Business Solutions" }),
        /* @__PURE__ */ g.jsx("span", { className: "environment", children: "PAYMENT OPERATIONS" })
      ] }),
      /* @__PURE__ */ g.jsxs("main", { children: [
        x && M && /* @__PURE__ */ g.jsx(
          "button",
          {
            onClick: () => {
              _(void 0), $("Overview");
            },
            children: "All businesses"
          }
        ),
        /* @__PURE__ */ g.jsxs("div", { className: "page-heading", children: [
          /* @__PURE__ */ g.jsxs("div", { children: [
            /* @__PURE__ */ g.jsx("p", { className: "section-label", children: M ? "RESTAURANT CONFIGURATION" : "YOUR MERCHANT NETWORK" }),
            /* @__PURE__ */ g.jsx("h1", { children: M?.name || "Businesses" }),
            /* @__PURE__ */ g.jsx("p", { children: M ? "Manage the website, people, and payment devices for this restaurant." : "Connect your clients’ websites to in-person payments." })
          ] }),
          v && /* @__PURE__ */ g.jsx(
            "button",
            {
              className: "primary",
              disabled: yl,
              onClick: () => {
                _(vh()), $("Settings");
              },
              children: "+ Add business"
            }
          )
        ] }),
        C && /* @__PURE__ */ g.jsx("div", { className: "error", role: "alert", children: C }),
        v ? M ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsx("div", { className: "tabs", children: [
            "Overview",
            "Settings",
            "People",
            "Devices",
            "Payments",
            "Audit"
          ].map((m) => /* @__PURE__ */ g.jsx(
            "button",
            {
              className: A === m ? "selected" : "",
              onClick: () => {
                $(m), (m === "Audit" || m === "People") && dl(
                  async () => Ql(
                    await gl.request(
                      `/v1/admin/tenants/${M.id}/${m === "Audit" ? "audit" : "members"}`
                    )
                  )
                );
              },
              children: m
            },
            m
          )) }),
          A === "Overview" && /* @__PURE__ */ g.jsxs("div", { className: "grid", children: [
            /* @__PURE__ */ g.jsxs("section", { className: "panel pad", children: [
              /* @__PURE__ */ g.jsx("p", { className: "section-label", children: "PAYMENT ACCOUNT" }),
              /* @__PURE__ */ g.jsx("h2", { children: "Stripe Connect" }),
              /* @__PURE__ */ g.jsx("p", { children: M.stripeAccountId ?? "No connected account yet." }),
              /* @__PURE__ */ g.jsx(
                "button",
                {
                  className: "primary",
                  disabled: yl,
                  onClick: () => {
                    dl(async () => {
                      const m = await gl.request(
                        `/v1/admin/tenants/${M.id}/connect`,
                        {}
                      );
                      window.location.assign(m.url);
                    });
                  },
                  children: "Open secure onboarding ↗"
                }
              ),
              /* @__PURE__ */ g.jsx(
                "button",
                {
                  disabled: yl,
                  onClick: () => {
                    dl(
                      async () => Ht(
                        await gl.request(
                          `/v1/admin/tenants/${M.id}/connect`
                        )
                      )
                    );
                  },
                  children: "Check eligibility"
                }
              ),
              tt && /* @__PURE__ */ g.jsx("p", { children: tt.connected ? "Ready for card-present payments" : "Onboarding or verification is still required." })
            ] }),
            /* @__PURE__ */ g.jsxs("section", { className: "panel pad", children: [
              /* @__PURE__ */ g.jsx("p", { className: "section-label", children: "CHECKOUT CONNECTION" }),
              /* @__PURE__ */ g.jsxs("h2", { children: [
                M.locations.length,
                " locations"
              ] }),
              /* @__PURE__ */ g.jsxs("p", { children: [
                Ol.filter((m) => m.active).length,
                " approved devices ·",
                " ",
                M.locations.reduce(
                  (m, U) => m + U.readerSerials.length,
                  0
                ),
                " ",
                "assigned readers"
              ] }),
              /* @__PURE__ */ g.jsx("p", { className: "muted", children: "Reader serials and Stripe location references are configured in Settings." }),
              /* @__PURE__ */ g.jsx("a", { href: M.posUrl, target: "_blank", rel: "noreferrer", children: "Open POS website ↗" })
            ] })
          ] }),
          A === "Settings" && /* @__PURE__ */ g.jsxs(
            "form",
            {
              className: "panel pad form",
              onSubmit: (m) => {
                m.preventDefault(), dl(at);
              },
              children: [
                /* @__PURE__ */ g.jsx("h2", { children: "Restaurant & website" }),
                /* @__PURE__ */ g.jsxs("div", { className: "grid", children: [
                  p(
                    "Business ID",
                    M.id,
                    (m) => _({ ...M, id: m })
                  ),
                  p(
                    "Display name",
                    M.name,
                    (m) => _({ ...M, name: m })
                  ),
                  p(
                    "POS website URL",
                    M.posUrl,
                    (m) => _({ ...M, posUrl: m })
                  ),
                  p(
                    "Approved origins (comma separated)",
                    M.allowedOrigins.join(", "),
                    (m) => _({
                      ...M,
                      allowedOrigins: m.split(",").map((U) => U.trim())
                    })
                  )
                ] }),
                /* @__PURE__ */ g.jsxs("label", { className: "check", children: [
                  /* @__PURE__ */ g.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: M.active,
                      onChange: (m) => _({ ...M, active: m.target.checked })
                    }
                  ),
                  " ",
                  "Service active"
                ] }),
                /* @__PURE__ */ g.jsx("h2", { children: "Order integration" }),
                /* @__PURE__ */ g.jsxs("label", { children: [
                  "Order source",
                  /* @__PURE__ */ g.jsxs(
                    "select",
                    {
                      value: M.adapter.kind,
                      onChange: (m) => _({
                        ...M,
                        adapter: {
                          kind: m.target.value
                        }
                      }),
                      children: [
                        /* @__PURE__ */ g.jsx("option", { value: "https", children: "Restaurant server integration" }),
                        /* @__PURE__ */ g.jsx("option", { value: "reference", children: "Reference demo (test mode only)" })
                      ]
                    }
                  )
                ] }),
                M.adapter.kind === "https" && /* @__PURE__ */ g.jsxs("div", { className: "grid", children: [
                  p(
                    "Restaurant integration URL",
                    M.adapter.baseUrl ?? "",
                    (m) => _({
                      ...M,
                      adapter: { ...M.adapter, baseUrl: m }
                    })
                  ),
                  p(
                    "Signing secret ARN",
                    M.adapter.secretArn ?? "",
                    (m) => _({
                      ...M,
                      adapter: { ...M.adapter, secretArn: m }
                    })
                  )
                ] }),
                /* @__PURE__ */ g.jsx("h2", { children: "Locations & assigned readers" }),
                M.locations.map((m, U) => /* @__PURE__ */ g.jsxs("div", { className: "location", children: [
                  p(
                    "Location ID",
                    m.id,
                    (Z) => _({
                      ...M,
                      locations: M.locations.map(
                        (B, s) => s === U ? { ...B, id: Z } : B
                      )
                    })
                  ),
                  p(
                    "Location name",
                    m.name,
                    (Z) => _({
                      ...M,
                      locations: M.locations.map(
                        (B, s) => s === U ? { ...B, name: Z } : B
                      )
                    })
                  ),
                  p(
                    "Stripe Terminal location ID",
                    m.stripeLocationId,
                    (Z) => _({
                      ...M,
                      locations: M.locations.map(
                        (B, s) => s === U ? { ...B, stripeLocationId: Z } : B
                      )
                    }),
                    "text",
                    !1
                  ),
                  p(
                    "Square seller location ID",
                    m.squareLocationId ?? "",
                    (Z) => _({
                      ...M,
                      locations: M.locations.map(
                        (B, s) => s === U ? {
                          ...B,
                          squareLocationId: Z.trim() || void 0
                        } : B
                      )
                    }),
                    "text",
                    !1
                  ),
                  p(
                    "M2 serial numbers (comma separated)",
                    m.readerSerials.join(", "),
                    (Z) => _({
                      ...M,
                      locations: M.locations.map(
                        (B, s) => s === U ? {
                          ...B,
                          readerSerials: Z.split(",").map((E) => E.trim()).filter(Boolean)
                        } : B
                      )
                    }),
                    "text",
                    !1
                  )
                ] }, U)),
                /* @__PURE__ */ g.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => _({
                      ...M,
                      locations: [
                        ...M.locations,
                        {
                          id: "",
                          name: "",
                          stripeLocationId: "",
                          readerSerials: []
                        }
                      ]
                    }),
                    children: "+ Add location"
                  }
                ),
                /* @__PURE__ */ g.jsx("button", { className: "primary", disabled: yl, children: "Save business" })
              ]
            }
          ),
          A === "People" && /* @__PURE__ */ g.jsxs("section", { className: "panel pad", children: [
            /* @__PURE__ */ g.jsx("h2", { children: "Employee access" }),
            /* @__PURE__ */ g.jsxs(
              "form",
              {
                className: "inline-form",
                onSubmit: (m) => {
                  m.preventDefault(), dl(async () => {
                    await gl.request(
                      `/v1/admin/tenants/${M.id}/members`,
                      {
                        email: lt,
                        role: V,
                        locationIds: M.locations.map((U) => U.id),
                        active: !0
                      }
                    ), Ql(
                      await gl.request(
                        `/v1/admin/tenants/${M.id}/members`
                      )
                    ), Rl("");
                  });
                },
                children: [
                  p("Employee email", lt, Rl, "email"),
                  /* @__PURE__ */ g.jsxs("label", { children: [
                    "Role",
                    /* @__PURE__ */ g.jsxs(
                      "select",
                      {
                        value: V,
                        onChange: (m) => Xl(m.target.value),
                        children: [
                          /* @__PURE__ */ g.jsx("option", { children: "cashier" }),
                          /* @__PURE__ */ g.jsx("option", { children: "manager" }),
                          /* @__PURE__ */ g.jsx("option", { children: "owner" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ g.jsx("button", { disabled: yl, className: "primary", children: "Invite employee" })
                ]
              }
            ),
            /* @__PURE__ */ g.jsx("p", { className: "muted", children: "Invitations grant access to this restaurant’s configured locations. Use the membership API for narrower assignments or revocation." }),
            /* @__PURE__ */ g.jsx("pre", { children: JSON.stringify(Ml, null, 2) })
          ] }),
          A === "Devices" && /* @__PURE__ */ g.jsxs("section", { className: "panel pad", children: [
            /* @__PURE__ */ g.jsx("h2", { children: "Registered terminals" }),
            Ol.length ? Ol.map((m) => /* @__PURE__ */ g.jsxs("div", { className: "device", children: [
              /* @__PURE__ */ g.jsxs("div", { children: [
                /* @__PURE__ */ g.jsx("strong", { children: m.name }),
                /* @__PURE__ */ g.jsxs("small", { children: [
                  m.id,
                  " · ",
                  m.locationId
                ] }),
                /* @__PURE__ */ g.jsxs("small", { children: [
                  "Reader ",
                  m.readerSerial ?? "not connected",
                  " · app",
                  " ",
                  m.appVersion
                ] })
              ] }),
              /* @__PURE__ */ g.jsx(
                "button",
                {
                  disabled: yl,
                  onClick: () => {
                    dl(async () => {
                      await gl.request(
                        `/v1/admin/tenants/${M.id}/devices`,
                        { id: m.id, active: !m.active }
                      ), Pl(
                        await gl.request(
                          `/v1/admin/tenants/${M.id}/devices`
                        )
                      );
                    });
                  },
                  children: m.active ? "Revoke device" : "Approve device"
                }
              )
            ] }, m.id)) : /* @__PURE__ */ g.jsx("p", { children: "No devices registered. Sign in on the mobile app and request device approval." })
          ] }),
          A === "Payments" && /* @__PURE__ */ g.jsxs("section", { className: "panel pad", children: [
            /* @__PURE__ */ g.jsx("h2", { children: "Payment requests" }),
            /* @__PURE__ */ g.jsxs("table", { children: [
              /* @__PURE__ */ g.jsx("thead", { children: /* @__PURE__ */ g.jsxs("tr", { children: [
                /* @__PURE__ */ g.jsx("th", { children: "Order" }),
                /* @__PURE__ */ g.jsx("th", { children: "Amount" }),
                /* @__PURE__ */ g.jsx("th", { children: "Status" }),
                /* @__PURE__ */ g.jsx("th", { children: "Order sync" })
              ] }) }),
              /* @__PURE__ */ g.jsx("tbody", { children: Gl.map((m) => /* @__PURE__ */ g.jsxs("tr", { children: [
                /* @__PURE__ */ g.jsx("td", { children: m.orderId }),
                /* @__PURE__ */ g.jsxs("td", { children: [
                  (m.amount / 100).toFixed(2),
                  " ",
                  m.currency.toUpperCase()
                ] }),
                /* @__PURE__ */ g.jsx("td", { children: m.state }),
                /* @__PURE__ */ g.jsx("td", { children: m.orderSynced ? "Complete" : "Pending" })
              ] }, m.id)) })
            ] }),
            !Gl.length && /* @__PURE__ */ g.jsx("p", { children: "No payment requests yet." })
          ] }),
          A === "Audit" && /* @__PURE__ */ g.jsxs("section", { className: "panel pad", children: [
            /* @__PURE__ */ g.jsx("h2", { children: "Administrative audit trail" }),
            /* @__PURE__ */ g.jsx("pre", { children: JSON.stringify(Ml, null, 2) })
          ] })
        ] }) : /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsxs("div", { className: "metrics", children: [
            /* @__PURE__ */ g.jsxs("div", { children: [
              /* @__PURE__ */ g.jsx("span", { children: "Restaurants" }),
              /* @__PURE__ */ g.jsx("strong", { children: I.length.toString().padStart(2, "0") })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { children: [
              /* @__PURE__ */ g.jsx("span", { children: "Service active" }),
              /* @__PURE__ */ g.jsx("strong", { children: I.filter((m) => m.active).length.toString().padStart(2, "0") })
            ] }),
            /* @__PURE__ */ g.jsxs("div", { children: [
              /* @__PURE__ */ g.jsx("span", { children: "Stripe configured" }),
              /* @__PURE__ */ g.jsx("strong", { children: I.filter((m) => m.stripeAccountId).length.toString().padStart(2, "0") })
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs("section", { className: "panel", children: [
            /* @__PURE__ */ g.jsxs("div", { className: "panel-title", children: [
              /* @__PURE__ */ g.jsx("h2", { children: "Restaurant directory" }),
              /* @__PURE__ */ g.jsx("button", { onClick: () => {
                dl(() => rt());
              }, children: "Refresh" })
            ] }),
            I.length ? /* @__PURE__ */ g.jsxs("table", { children: [
              /* @__PURE__ */ g.jsx("thead", { children: /* @__PURE__ */ g.jsxs("tr", { children: [
                /* @__PURE__ */ g.jsx("th", { children: "Restaurant" }),
                /* @__PURE__ */ g.jsx("th", { children: "Website" }),
                /* @__PURE__ */ g.jsx("th", { children: "Service" }),
                /* @__PURE__ */ g.jsx("th", { children: "Stripe" }),
                /* @__PURE__ */ g.jsx("th", {})
              ] }) }),
              /* @__PURE__ */ g.jsx("tbody", { children: I.map((m) => /* @__PURE__ */ g.jsxs("tr", { children: [
                /* @__PURE__ */ g.jsxs("td", { children: [
                  /* @__PURE__ */ g.jsx("strong", { children: m.name }),
                  /* @__PURE__ */ g.jsx("small", { children: m.id })
                ] }),
                /* @__PURE__ */ g.jsx("td", { children: new URL(m.posUrl).hostname }),
                /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx("span", { className: `tag ${m.active ? "green" : ""}`, children: m.active ? "Active" : "Suspended" }) }),
                /* @__PURE__ */ g.jsx("td", { children: m.stripeAccountId ? "Configured" : "Setup required" }),
                /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx(
                  "button",
                  {
                    disabled: yl,
                    onClick: () => {
                      dl(() => xt(m));
                    },
                    children: "Manage →"
                  }
                ) })
              ] }, m.id)) })
            ] }) : /* @__PURE__ */ g.jsxs("div", { className: "empty", children: [
              /* @__PURE__ */ g.jsx("h3", { children: "Your first restaurant starts here." }),
              /* @__PURE__ */ g.jsx("p", { children: "Add its website, connect Stripe, and approve a terminal." })
            ] })
          ] })
        ] }) : /* @__PURE__ */ g.jsxs("section", { className: "welcome", children: [
          /* @__PURE__ */ g.jsxs("div", { className: "monogram", children: [
            "R",
            /* @__PURE__ */ g.jsx("span", { children: " / " }),
            "I"
          ] }),
          /* @__PURE__ */ g.jsx("p", { className: "section-label", children: "AUTHORIZED ADMINISTRATORS" }),
          /* @__PURE__ */ g.jsxs("h2", { children: [
            "Every restaurant.",
            /* @__PURE__ */ g.jsx("br", {}),
            "One reliable connection."
          ] }),
          /* @__PURE__ */ g.jsx("p", { children: "Sign in to onboard merchants, assign readers, and monitor payment requests." }),
          /* @__PURE__ */ g.jsx(
            "button",
            {
              className: "primary",
              disabled: !G || yl,
              onClick: () => {
                dl(mh);
              },
              children: "Administrator sign in ↗"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ g.jsxs("footer", { children: [
        "RE IMAGE TERMINAL",
        " ",
        /* @__PURE__ */ g.jsx("span", { children: "Secure merchant operations · Website-first checkout" })
      ] })
    ] })
  ] });
}
const gh = ":root{font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#193c32;background:#f6f6f1;font-synthesis:none}*{box-sizing:border-box}body{margin:0}button,input,select{font:inherit}button{cursor:pointer;border:1px solid #c9d4c8;background:#fffef8;color:#234d3a;padding:10px 15px;border-radius:4px;font-size:12px}button:disabled{opacity:.5;cursor:not-allowed}.shell{display:flex;min-height:100vh}aside{width:232px;flex-shrink:0;background:#13392f;color:#ecf0e7;padding:36px 24px;display:flex;flex-direction:column}.logo{font-size:27px;font-weight:850;letter-spacing:-1px;margin-bottom:65px}.logo span{display:block;font-size:9px;font-weight:500;letter-spacing:1.6px;margin-top:8px}.section-label{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#6a7d6c}aside .section-label{color:#9bb4a6}.nav{border:0;background:#254e3f;color:#f1f5ea;width:100%;text-align:left;padding:15px;display:flex;justify-content:space-between}.nav span{color:#bdd298}.sidebar-bottom{margin-top:auto;font-size:11px;color:#b4c6b8;padding-top:40px}.sidebar-bottom p{font-size:12px;margin-top:10px;color:#789b86}.status-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#b8ce8f;margin-right:7px}.text-button{background:none;border:0;color:#d4e2d2;padding:0;margin-top:15px}.workspace{flex:1;min-width:0}header{padding:24px 40px;border-bottom:1px solid #dce2d7;display:flex;justify-content:space-between;font-size:12px;color:#6d7d6d}.environment{font-size:9px;letter-spacing:1.5px}main{padding:38px 40px;min-height:calc(100vh - 130px)}.page-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:34px;gap:24px}h1{font-size:38px;letter-spacing:-1.5px;font-weight:600;margin:12px 0}p{font-size:13px;line-height:1.65}.page-heading p{color:#6b7c6c}.primary{background:#173f31;color:#fff;border-color:#173f31;padding:13px 18px;font-weight:600}.metrics{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #d3dece;border-bottom:1px solid #d3dece;margin-bottom:35px}.metrics>div{padding:25px 24px;border-right:1px solid #d3dece}.metrics>div:first-child{padding-left:0}.metrics>div:last-child{border:0}.metrics span{display:block;font-size:11px;color:#71806d}.metrics strong{display:block;font-size:38px;font-weight:400;margin-top:10px}.panel{background:#fffef9;border:1px solid #dbe1d3;border-radius:5px}.panel-title{padding:24px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e3e7dc}h2{font-size:19px;letter-spacing:-.4px;margin:0 0 14px;font-weight:600}.panel-title h2{margin:0}.empty{padding:60px 25px;color:#788c73;text-align:center}.empty h3{font-family:Georgia,serif;font-weight:400;font-size:27px;color:#34523b}table{border-collapse:collapse;width:100%;font-size:12px;text-align:left}th{font-size:10px;letter-spacing:.7px;color:#7f8c76;font-weight:500;padding:16px 22px;border-bottom:1px solid #e3e7dc}td{padding:20px 22px;border-bottom:1px solid #edf0e6}small{display:block;font-size:10px;color:#7d8b75;margin-top:6px}.tag{font-size:10px;padding:5px 8px;background:#e9e6de;color:#776f5c;border-radius:3px}.tag.green{color:#3d6341;background:#e6eee0}.pad{padding:28px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}.grid .panel>button{margin:8px 8px 0 0}.tabs{display:flex;gap:25px;border-bottom:1px solid #cdd8c6;margin-bottom:25px;overflow:auto}.tabs button{border:0;background:none;padding:12px 0;border-radius:0;color:#839078}.tabs .selected{color:#234d35;border-bottom:2px solid #234d35}.form{display:grid;gap:20px;max-width:1000px}.form h2{margin-top:18px;margin-bottom:0}label{display:grid;gap:9px;font-size:11px;color:#667d61}input,select{border:1px solid #cdd8c5;border-radius:3px;background:#fffefb;padding:12px;min-width:0;width:100%;color:#26472f}input:focus,select:focus{outline:2px solid #a2bd91;outline-offset:2px}.check{display:flex;align-items:center}.check input{width:auto}.location{display:grid;grid-template-columns:1fr 1fr;gap:15px;padding:20px;background:#f0f3e9}.inline-form{display:flex;gap:15px;align-items:end}.inline-form label:first-child{flex:1}.muted{color:#7b8973}.device{display:flex;justify-content:space-between;border-bottom:1px solid #e3e8d9;padding:20px 0;gap:20px;font-size:14px}.error{background:#fae8df;border:1px solid #e8c3ac;color:#8b3f23;padding:16px;margin-bottom:25px;font-size:13px}pre{font-size:11px;overflow:auto;background:#f2f4ec;padding:20px;color:#566d4b;max-height:500px}a{color:#365b37}.welcome{border-top:1px solid #d1dcc9;padding:55px 0;max-width:850px}.monogram{font-family:Georgia,serif;font-size:60px;margin-bottom:35px}.monogram span{color:#a0b28d}.welcome h2{font-family:Georgia,serif;font-size:44px;line-height:1.1;font-weight:400}.welcome p{max-width:420px;color:#75866b}.welcome button{margin-top:18px}footer{padding:20px 40px;border-top:1px solid #dce2d7;font-size:9px;letter-spacing:1px;color:#839078;display:flex;justify-content:space-between}@media(max-width:1000px){aside{width:185px;padding:28px 18px}.logo{font-size:23px}main{padding:30px 24px}header,footer{padding:22px 24px}.grid{grid-template-columns:1fr}td,th{padding:14px 10px}}@media(max-width:700px){.shell{display:block}aside{width:100%;padding:18px 22px;flex-direction:row;align-items:center;justify-content:space-between}.logo{margin:0}.sidebar-bottom,aside .section-label,.nav{display:none}.page-heading{align-items:start}h1{font-size:30px}.page-heading .primary{font-size:10px;padding:10px}.metrics strong{font-size:30px}main{padding:24px 16px}.inline-form{display:grid}.location{grid-template-columns:1fr}footer span{display:none}.panel{overflow:auto}.tabs{gap:18px}.welcome h2{font-size:36px}}";
function Sh(x, G) {
  const R = x.attachShadow({ mode: "open" }), v = document.createElement("style");
  v.textContent = gh + `
    :host { display:block; font: 15px system-ui; color:#193c32; }
    .shell { min-height:0; display:block; } .shell>aside, .workspace>header, .workspace>footer { display:none; }
    .workspace main { padding:1rem; } .workspace {width:100%;min-width:0} .tabs {overflow-x:auto}
  `;
  const P = document.createElement("div");
  R.append(v, P);
  const I = sh.createRoot(P);
  return I.render(/* @__PURE__ */ g.jsx(yh, { portalApi: { request: G } })), () => I.unmount();
}
export {
  Sh as mountTerminalManagement
};
