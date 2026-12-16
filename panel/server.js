// @bun
var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __exportCjs = (target, getters, setters) => {
  for (var name in getters)
    __defProp(target, name, {
      get: getters[name],
      set: setters[name],
      enumerable: true,
      configurable: true
    });
};
var __require = import.meta.require;

// node_modules/ms/index.js
var require_ms = __commonJS(function(exports, module) {
  var s = 1000;
  var m = s * 60;
  var h = m * 60;
  var d = h * 24;
  var w = d * 7;
  var y = d * 365.25;
  module.exports = function(val, options) {
    options = options || {};
    var type = typeof val;
    if (type === "string" && val.length > 0) {
      return parse(val);
    } else if (type === "number" && isFinite(val)) {
      return options.long ? fmtLong(val) : fmtShort(val);
    }
    throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(val));
  };
  function parse(str) {
    str = String(str);
    if (str.length > 100) {
      return;
    }
    var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(str);
    if (!match) {
      return;
    }
    var n = parseFloat(match[1]);
    var type = (match[2] || "ms").toLowerCase();
    switch (type) {
      case "years":
      case "year":
      case "yrs":
      case "yr":
      case "y":
        return n * y;
      case "weeks":
      case "week":
      case "w":
        return n * w;
      case "days":
      case "day":
      case "d":
        return n * d;
      case "hours":
      case "hour":
      case "hrs":
      case "hr":
      case "h":
        return n * h;
      case "minutes":
      case "minute":
      case "mins":
      case "min":
      case "m":
        return n * m;
      case "seconds":
      case "second":
      case "secs":
      case "sec":
      case "s":
        return n * s;
      case "milliseconds":
      case "millisecond":
      case "msecs":
      case "msec":
      case "ms":
        return n;
      default:
        return;
    }
  }
  function fmtShort(ms) {
    var msAbs = Math.abs(ms);
    if (msAbs >= d) {
      return Math.round(ms / d) + "d";
    }
    if (msAbs >= h) {
      return Math.round(ms / h) + "h";
    }
    if (msAbs >= m) {
      return Math.round(ms / m) + "m";
    }
    if (msAbs >= s) {
      return Math.round(ms / s) + "s";
    }
    return ms + "ms";
  }
  function fmtLong(ms) {
    var msAbs = Math.abs(ms);
    if (msAbs >= d) {
      return plural(ms, msAbs, d, "day");
    }
    if (msAbs >= h) {
      return plural(ms, msAbs, h, "hour");
    }
    if (msAbs >= m) {
      return plural(ms, msAbs, m, "minute");
    }
    if (msAbs >= s) {
      return plural(ms, msAbs, s, "second");
    }
    return ms + " ms";
  }
  function plural(ms, msAbs, n, name) {
    var isPlural = msAbs >= n * 1.5;
    return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
  }
});

// node_modules/debug/src/common.js
var require_common = __commonJS(function(exports, module) {
  function setup(env) {
    createDebug.debug = createDebug;
    createDebug.default = createDebug;
    createDebug.coerce = coerce;
    createDebug.disable = disable;
    createDebug.enable = enable;
    createDebug.enabled = enabled;
    createDebug.humanize = require_ms();
    createDebug.destroy = destroy;
    Object.keys(env).forEach((key) => {
      createDebug[key] = env[key];
    });
    createDebug.names = [];
    createDebug.skips = [];
    createDebug.formatters = {};
    function selectColor(namespace) {
      let hash = 0;
      for (let i = 0;i < namespace.length; i++) {
        hash = (hash << 5) - hash + namespace.charCodeAt(i);
        hash |= 0;
      }
      return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
    }
    createDebug.selectColor = selectColor;
    function createDebug(namespace) {
      let prevTime;
      let enableOverride = null;
      let namespacesCache;
      let enabledCache;
      function debug(...args) {
        if (!debug.enabled) {
          return;
        }
        const self = debug;
        const curr = Number(new Date);
        const ms = curr - (prevTime || curr);
        self.diff = ms;
        self.prev = prevTime;
        self.curr = curr;
        prevTime = curr;
        args[0] = createDebug.coerce(args[0]);
        if (typeof args[0] !== "string") {
          args.unshift("%O");
        }
        let index = 0;
        args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format) => {
          if (match === "%%") {
            return "%";
          }
          index++;
          const formatter = createDebug.formatters[format];
          if (typeof formatter === "function") {
            const val = args[index];
            match = formatter.call(self, val);
            args.splice(index, 1);
            index--;
          }
          return match;
        });
        createDebug.formatArgs.call(self, args);
        const logFn = self.log || createDebug.log;
        logFn.apply(self, args);
      }
      debug.namespace = namespace;
      debug.useColors = createDebug.useColors();
      debug.color = createDebug.selectColor(namespace);
      debug.extend = extend;
      debug.destroy = createDebug.destroy;
      Object.defineProperty(debug, "enabled", {
        enumerable: true,
        configurable: false,
        get: () => {
          if (enableOverride !== null) {
            return enableOverride;
          }
          if (namespacesCache !== createDebug.namespaces) {
            namespacesCache = createDebug.namespaces;
            enabledCache = createDebug.enabled(namespace);
          }
          return enabledCache;
        },
        set: (v) => {
          enableOverride = v;
        }
      });
      if (typeof createDebug.init === "function") {
        createDebug.init(debug);
      }
      return debug;
    }
    function extend(namespace, delimiter) {
      const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
      newDebug.log = this.log;
      return newDebug;
    }
    function enable(namespaces) {
      createDebug.save(namespaces);
      createDebug.namespaces = namespaces;
      createDebug.names = [];
      createDebug.skips = [];
      const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const ns of split) {
        if (ns[0] === "-") {
          createDebug.skips.push(ns.slice(1));
        } else {
          createDebug.names.push(ns);
        }
      }
    }
    function matchesTemplate(search, template) {
      let searchIndex = 0;
      let templateIndex = 0;
      let starIndex = -1;
      let matchIndex = 0;
      while (searchIndex < search.length) {
        if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
          if (template[templateIndex] === "*") {
            starIndex = templateIndex;
            matchIndex = searchIndex;
            templateIndex++;
          } else {
            searchIndex++;
            templateIndex++;
          }
        } else if (starIndex !== -1) {
          templateIndex = starIndex + 1;
          matchIndex++;
          searchIndex = matchIndex;
        } else {
          return false;
        }
      }
      while (templateIndex < template.length && template[templateIndex] === "*") {
        templateIndex++;
      }
      return templateIndex === template.length;
    }
    function disable() {
      const namespaces = [
        ...createDebug.names,
        ...createDebug.skips.map((namespace) => "-" + namespace)
      ].join(",");
      createDebug.enable("");
      return namespaces;
    }
    function enabled(name) {
      for (const skip of createDebug.skips) {
        if (matchesTemplate(name, skip)) {
          return false;
        }
      }
      for (const ns of createDebug.names) {
        if (matchesTemplate(name, ns)) {
          return true;
        }
      }
      return false;
    }
    function coerce(val) {
      if (val instanceof Error) {
        return val.stack || val.message;
      }
      return val;
    }
    function destroy() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    createDebug.enable(createDebug.load());
    return createDebug;
  }
  module.exports = setup;
});

// node_modules/debug/src/browser.js
var require_browser = __commonJS(function(exports, module) {
  exports.formatArgs = formatArgs;
  exports.save = save;
  exports.load = load;
  exports.useColors = useColors;
  exports.storage = localstorage();
  exports.destroy = (() => {
    let warned = false;
    return () => {
      if (!warned) {
        warned = true;
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
    };
  })();
  exports.colors = [
    "#0000CC",
    "#0000FF",
    "#0033CC",
    "#0033FF",
    "#0066CC",
    "#0066FF",
    "#0099CC",
    "#0099FF",
    "#00CC00",
    "#00CC33",
    "#00CC66",
    "#00CC99",
    "#00CCCC",
    "#00CCFF",
    "#3300CC",
    "#3300FF",
    "#3333CC",
    "#3333FF",
    "#3366CC",
    "#3366FF",
    "#3399CC",
    "#3399FF",
    "#33CC00",
    "#33CC33",
    "#33CC66",
    "#33CC99",
    "#33CCCC",
    "#33CCFF",
    "#6600CC",
    "#6600FF",
    "#6633CC",
    "#6633FF",
    "#66CC00",
    "#66CC33",
    "#9900CC",
    "#9900FF",
    "#9933CC",
    "#9933FF",
    "#99CC00",
    "#99CC33",
    "#CC0000",
    "#CC0033",
    "#CC0066",
    "#CC0099",
    "#CC00CC",
    "#CC00FF",
    "#CC3300",
    "#CC3333",
    "#CC3366",
    "#CC3399",
    "#CC33CC",
    "#CC33FF",
    "#CC6600",
    "#CC6633",
    "#CC9900",
    "#CC9933",
    "#CCCC00",
    "#CCCC33",
    "#FF0000",
    "#FF0033",
    "#FF0066",
    "#FF0099",
    "#FF00CC",
    "#FF00FF",
    "#FF3300",
    "#FF3333",
    "#FF3366",
    "#FF3399",
    "#FF33CC",
    "#FF33FF",
    "#FF6600",
    "#FF6633",
    "#FF9900",
    "#FF9933",
    "#FFCC00",
    "#FFCC33"
  ];
  function useColors() {
    if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
      return true;
    }
    if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
      return false;
    }
    let m;
    return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
  }
  function formatArgs(args) {
    args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
    if (!this.useColors) {
      return;
    }
    const c = "color: " + this.color;
    args.splice(1, 0, c, "color: inherit");
    let index = 0;
    let lastC = 0;
    args[0].replace(/%[a-zA-Z%]/g, (match) => {
      if (match === "%%") {
        return;
      }
      index++;
      if (match === "%c") {
        lastC = index;
      }
    });
    args.splice(lastC, 0, c);
  }
  exports.log = console.debug || console.log || (() => {});
  function save(namespaces) {
    try {
      if (namespaces) {
        exports.storage.setItem("debug", namespaces);
      } else {
        exports.storage.removeItem("debug");
      }
    } catch (error) {}
  }
  function load() {
    let r;
    try {
      r = exports.storage.getItem("debug") || exports.storage.getItem("DEBUG");
    } catch (error) {}
    if (!r && typeof process !== "undefined" && "env" in process) {
      r = process.env.DEBUG;
    }
    return r;
  }
  function localstorage() {
    try {
      return localStorage;
    } catch (error) {}
  }
  module.exports = require_common()(exports);
  var { formatters } = module.exports;
  formatters.j = function(v) {
    try {
      return JSON.stringify(v);
    } catch (error) {
      return "[UnexpectedJSONParseError]: " + error.message;
    }
  };
});

// node_modules/debug/src/node.js
var require_node = __commonJS(function(exports, module) {
  var tty = __require("tty");
  var util = __require("util");
  exports.init = init;
  exports.log = log;
  exports.formatArgs = formatArgs;
  exports.save = save;
  exports.load = load;
  exports.useColors = useColors;
  exports.destroy = util.deprecate(() => {}, "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
  exports.colors = [6, 2, 3, 4, 5, 1];
  try {
    const supportsColor = (()=>{throw new Error("Cannot require module "+"supports-color");})();
    if (supportsColor && (supportsColor.stderr || supportsColor).level >= 2) {
      exports.colors = [
        20,
        21,
        26,
        27,
        32,
        33,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        56,
        57,
        62,
        63,
        68,
        69,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        92,
        93,
        98,
        99,
        112,
        113,
        128,
        129,
        134,
        135,
        148,
        149,
        160,
        161,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        171,
        172,
        173,
        178,
        179,
        184,
        185,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        203,
        204,
        205,
        206,
        207,
        208,
        209,
        214,
        215,
        220,
        221
      ];
    }
  } catch (error) {}
  exports.inspectOpts = Object.keys(process.env).filter((key) => {
    return /^debug_/i.test(key);
  }).reduce((obj, key) => {
    const prop = key.substring(6).toLowerCase().replace(/_([a-z])/g, (_, k) => {
      return k.toUpperCase();
    });
    let val = process.env[key];
    if (/^(yes|on|true|enabled)$/i.test(val)) {
      val = true;
    } else if (/^(no|off|false|disabled)$/i.test(val)) {
      val = false;
    } else if (val === "null") {
      val = null;
    } else {
      val = Number(val);
    }
    obj[prop] = val;
    return obj;
  }, {});
  function useColors() {
    return "colors" in exports.inspectOpts ? Boolean(exports.inspectOpts.colors) : tty.isatty(process.stderr.fd);
  }
  function formatArgs(args) {
    const { namespace: name, useColors } = this;
    if (useColors) {
      const c = this.color;
      const colorCode = "\x1B[3" + (c < 8 ? c : "8;5;" + c);
      const prefix = `  ${colorCode};1m${name} \x1B[0m`;
      args[0] = prefix + args[0].split(`
`).join(`
` + prefix);
      args.push(colorCode + "m+" + module.exports.humanize(this.diff) + "\x1B[0m");
    } else {
      args[0] = getDate() + name + " " + args[0];
    }
  }
  function getDate() {
    if (exports.inspectOpts.hideDate) {
      return "";
    }
    return new Date().toISOString() + " ";
  }
  function log(...args) {
    return process.stderr.write(util.formatWithOptions(exports.inspectOpts, ...args) + `
`);
  }
  function save(namespaces) {
    if (namespaces) {
      process.env.DEBUG = namespaces;
    } else {
      delete process.env.DEBUG;
    }
  }
  function load() {
    return process.env.DEBUG;
  }
  function init(debug) {
    debug.inspectOpts = {};
    const keys = Object.keys(exports.inspectOpts);
    for (let i = 0;i < keys.length; i++) {
      debug.inspectOpts[keys[i]] = exports.inspectOpts[keys[i]];
    }
  }
  module.exports = require_common()(exports);
  var { formatters } = module.exports;
  formatters.o = function(v) {
    this.inspectOpts.colors = this.useColors;
    return util.inspect(v, this.inspectOpts).split(`
`).map((str) => str.trim()).join(" ");
  };
  formatters.O = function(v) {
    this.inspectOpts.colors = this.useColors;
    return util.inspect(v, this.inspectOpts);
  };
});

// node_modules/debug/src/index.js
var require_src = __commonJS(function(exports, module) {
  if (typeof process === "undefined" || process.type === "renderer" || false || process.__nwjs) {
    module.exports = require_browser();
  } else {
    module.exports = require_node();
  }
});

// node_modules/bn.js/lib/bn.js
var require_bn = __commonJS(function(exports, module) {
  (function(module2, exports2) {
    function assert(val, msg) {
      if (!val)
        throw new Error(msg || "Assertion failed");
    }
    function inherits(ctor, superCtor) {
      ctor.super_ = superCtor;
      var TempCtor = function() {};
      TempCtor.prototype = superCtor.prototype;
      ctor.prototype = new TempCtor;
      ctor.prototype.constructor = ctor;
    }
    function BN(number, base, endian) {
      if (BN.isBN(number)) {
        return number;
      }
      this.negative = 0;
      this.words = null;
      this.length = 0;
      this.red = null;
      if (number !== null) {
        if (base === "le" || base === "be") {
          endian = base;
          base = 10;
        }
        this._init(number || 0, base || 10, endian || "be");
      }
    }
    if (typeof module2 === "object") {
      module2.exports = BN;
    } else {
      exports2.BN = BN;
    }
    BN.BN = BN;
    BN.wordSize = 26;
    var Buffer2;
    try {
      if (typeof window !== "undefined" && typeof window.Buffer !== "undefined") {
        Buffer2 = window.Buffer;
      } else {
        Buffer2 = __require("buffer").Buffer;
      }
    } catch (e) {}
    BN.isBN = function isBN(num) {
      if (num instanceof BN) {
        return true;
      }
      return num !== null && typeof num === "object" && num.constructor.wordSize === BN.wordSize && Array.isArray(num.words);
    };
    BN.max = function max(left, right) {
      if (left.cmp(right) > 0)
        return left;
      return right;
    };
    BN.min = function min(left, right) {
      if (left.cmp(right) < 0)
        return left;
      return right;
    };
    BN.prototype._init = function init(number, base, endian) {
      if (typeof number === "number") {
        return this._initNumber(number, base, endian);
      }
      if (typeof number === "object") {
        return this._initArray(number, base, endian);
      }
      if (base === "hex") {
        base = 16;
      }
      assert(base === (base | 0) && base >= 2 && base <= 36);
      number = number.toString().replace(/\s+/g, "");
      var start = 0;
      if (number[0] === "-") {
        start++;
        this.negative = 1;
      }
      if (start < number.length) {
        if (base === 16) {
          this._parseHex(number, start, endian);
        } else {
          this._parseBase(number, base, start);
          if (endian === "le") {
            this._initArray(this.toArray(), base, endian);
          }
        }
      }
    };
    BN.prototype._initNumber = function _initNumber(number, base, endian) {
      if (number < 0) {
        this.negative = 1;
        number = -number;
      }
      if (number < 67108864) {
        this.words = [number & 67108863];
        this.length = 1;
      } else if (number < 4503599627370496) {
        this.words = [
          number & 67108863,
          number / 67108864 & 67108863
        ];
        this.length = 2;
      } else {
        assert(number < 9007199254740992);
        this.words = [
          number & 67108863,
          number / 67108864 & 67108863,
          1
        ];
        this.length = 3;
      }
      if (endian !== "le")
        return;
      this._initArray(this.toArray(), base, endian);
    };
    BN.prototype._initArray = function _initArray(number, base, endian) {
      assert(typeof number.length === "number");
      if (number.length <= 0) {
        this.words = [0];
        this.length = 1;
        return this;
      }
      this.length = Math.ceil(number.length / 3);
      this.words = new Array(this.length);
      for (var i = 0;i < this.length; i++) {
        this.words[i] = 0;
      }
      var j, w;
      var off = 0;
      if (endian === "be") {
        for (i = number.length - 1, j = 0;i >= 0; i -= 3) {
          w = number[i] | number[i - 1] << 8 | number[i - 2] << 16;
          this.words[j] |= w << off & 67108863;
          this.words[j + 1] = w >>> 26 - off & 67108863;
          off += 24;
          if (off >= 26) {
            off -= 26;
            j++;
          }
        }
      } else if (endian === "le") {
        for (i = 0, j = 0;i < number.length; i += 3) {
          w = number[i] | number[i + 1] << 8 | number[i + 2] << 16;
          this.words[j] |= w << off & 67108863;
          this.words[j + 1] = w >>> 26 - off & 67108863;
          off += 24;
          if (off >= 26) {
            off -= 26;
            j++;
          }
        }
      }
      return this.strip();
    };
    function parseHex4Bits(string, index) {
      var c = string.charCodeAt(index);
      if (c >= 65 && c <= 70) {
        return c - 55;
      } else if (c >= 97 && c <= 102) {
        return c - 87;
      } else {
        return c - 48 & 15;
      }
    }
    function parseHexByte(string, lowerBound, index) {
      var r = parseHex4Bits(string, index);
      if (index - 1 >= lowerBound) {
        r |= parseHex4Bits(string, index - 1) << 4;
      }
      return r;
    }
    BN.prototype._parseHex = function _parseHex(number, start, endian) {
      this.length = Math.ceil((number.length - start) / 6);
      this.words = new Array(this.length);
      for (var i = 0;i < this.length; i++) {
        this.words[i] = 0;
      }
      var off = 0;
      var j = 0;
      var w;
      if (endian === "be") {
        for (i = number.length - 1;i >= start; i -= 2) {
          w = parseHexByte(number, start, i) << off;
          this.words[j] |= w & 67108863;
          if (off >= 18) {
            off -= 18;
            j += 1;
            this.words[j] |= w >>> 26;
          } else {
            off += 8;
          }
        }
      } else {
        var parseLength = number.length - start;
        for (i = parseLength % 2 === 0 ? start + 1 : start;i < number.length; i += 2) {
          w = parseHexByte(number, start, i) << off;
          this.words[j] |= w & 67108863;
          if (off >= 18) {
            off -= 18;
            j += 1;
            this.words[j] |= w >>> 26;
          } else {
            off += 8;
          }
        }
      }
      this.strip();
    };
    function parseBase(str, start, end, mul) {
      var r = 0;
      var len = Math.min(str.length, end);
      for (var i = start;i < len; i++) {
        var c = str.charCodeAt(i) - 48;
        r *= mul;
        if (c >= 49) {
          r += c - 49 + 10;
        } else if (c >= 17) {
          r += c - 17 + 10;
        } else {
          r += c;
        }
      }
      return r;
    }
    BN.prototype._parseBase = function _parseBase(number, base, start) {
      this.words = [0];
      this.length = 1;
      for (var limbLen = 0, limbPow = 1;limbPow <= 67108863; limbPow *= base) {
        limbLen++;
      }
      limbLen--;
      limbPow = limbPow / base | 0;
      var total = number.length - start;
      var mod = total % limbLen;
      var end = Math.min(total, total - mod) + start;
      var word = 0;
      for (var i = start;i < end; i += limbLen) {
        word = parseBase(number, i, i + limbLen, base);
        this.imuln(limbPow);
        if (this.words[0] + word < 67108864) {
          this.words[0] += word;
        } else {
          this._iaddn(word);
        }
      }
      if (mod !== 0) {
        var pow = 1;
        word = parseBase(number, i, number.length, base);
        for (i = 0;i < mod; i++) {
          pow *= base;
        }
        this.imuln(pow);
        if (this.words[0] + word < 67108864) {
          this.words[0] += word;
        } else {
          this._iaddn(word);
        }
      }
      this.strip();
    };
    BN.prototype.copy = function copy(dest) {
      dest.words = new Array(this.length);
      for (var i = 0;i < this.length; i++) {
        dest.words[i] = this.words[i];
      }
      dest.length = this.length;
      dest.negative = this.negative;
      dest.red = this.red;
    };
    BN.prototype.clone = function clone() {
      var r = new BN(null);
      this.copy(r);
      return r;
    };
    BN.prototype._expand = function _expand(size) {
      while (this.length < size) {
        this.words[this.length++] = 0;
      }
      return this;
    };
    BN.prototype.strip = function strip() {
      while (this.length > 1 && this.words[this.length - 1] === 0) {
        this.length--;
      }
      return this._normSign();
    };
    BN.prototype._normSign = function _normSign() {
      if (this.length === 1 && this.words[0] === 0) {
        this.negative = 0;
      }
      return this;
    };
    BN.prototype.inspect = function inspect() {
      return (this.red ? "<BN-R: " : "<BN: ") + this.toString(16) + ">";
    };
    var zeros = [
      "",
      "0",
      "00",
      "000",
      "0000",
      "00000",
      "000000",
      "0000000",
      "00000000",
      "000000000",
      "0000000000",
      "00000000000",
      "000000000000",
      "0000000000000",
      "00000000000000",
      "000000000000000",
      "0000000000000000",
      "00000000000000000",
      "000000000000000000",
      "0000000000000000000",
      "00000000000000000000",
      "000000000000000000000",
      "0000000000000000000000",
      "00000000000000000000000",
      "000000000000000000000000",
      "0000000000000000000000000"
    ];
    var groupSizes = [
      0,
      0,
      25,
      16,
      12,
      11,
      10,
      9,
      8,
      8,
      7,
      7,
      7,
      7,
      6,
      6,
      6,
      6,
      6,
      6,
      6,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5,
      5
    ];
    var groupBases = [
      0,
      0,
      33554432,
      43046721,
      16777216,
      48828125,
      60466176,
      40353607,
      16777216,
      43046721,
      1e7,
      19487171,
      35831808,
      62748517,
      7529536,
      11390625,
      16777216,
      24137569,
      34012224,
      47045881,
      64000000,
      4084101,
      5153632,
      6436343,
      7962624,
      9765625,
      11881376,
      14348907,
      17210368,
      20511149,
      24300000,
      28629151,
      33554432,
      39135393,
      45435424,
      52521875,
      60466176
    ];
    BN.prototype.toString = function toString(base, padding) {
      base = base || 10;
      padding = padding | 0 || 1;
      var out;
      if (base === 16 || base === "hex") {
        out = "";
        var off = 0;
        var carry = 0;
        for (var i = 0;i < this.length; i++) {
          var w = this.words[i];
          var word = ((w << off | carry) & 16777215).toString(16);
          carry = w >>> 24 - off & 16777215;
          off += 2;
          if (off >= 26) {
            off -= 26;
            i--;
          }
          if (carry !== 0 || i !== this.length - 1) {
            out = zeros[6 - word.length] + word + out;
          } else {
            out = word + out;
          }
        }
        if (carry !== 0) {
          out = carry.toString(16) + out;
        }
        while (out.length % padding !== 0) {
          out = "0" + out;
        }
        if (this.negative !== 0) {
          out = "-" + out;
        }
        return out;
      }
      if (base === (base | 0) && base >= 2 && base <= 36) {
        var groupSize = groupSizes[base];
        var groupBase = groupBases[base];
        out = "";
        var c = this.clone();
        c.negative = 0;
        while (!c.isZero()) {
          var r = c.modn(groupBase).toString(base);
          c = c.idivn(groupBase);
          if (!c.isZero()) {
            out = zeros[groupSize - r.length] + r + out;
          } else {
            out = r + out;
          }
        }
        if (this.isZero()) {
          out = "0" + out;
        }
        while (out.length % padding !== 0) {
          out = "0" + out;
        }
        if (this.negative !== 0) {
          out = "-" + out;
        }
        return out;
      }
      assert(false, "Base should be between 2 and 36");
    };
    BN.prototype.toNumber = function toNumber() {
      var ret = this.words[0];
      if (this.length === 2) {
        ret += this.words[1] * 67108864;
      } else if (this.length === 3 && this.words[2] === 1) {
        ret += 4503599627370496 + this.words[1] * 67108864;
      } else if (this.length > 2) {
        assert(false, "Number can only safely store up to 53 bits");
      }
      return this.negative !== 0 ? -ret : ret;
    };
    BN.prototype.toJSON = function toJSON() {
      return this.toString(16);
    };
    BN.prototype.toBuffer = function toBuffer(endian, length) {
      assert(typeof Buffer2 !== "undefined");
      return this.toArrayLike(Buffer2, endian, length);
    };
    BN.prototype.toArray = function toArray(endian, length) {
      return this.toArrayLike(Array, endian, length);
    };
    BN.prototype.toArrayLike = function toArrayLike(ArrayType, endian, length) {
      var byteLength = this.byteLength();
      var reqLength = length || Math.max(1, byteLength);
      assert(byteLength <= reqLength, "byte array longer than desired length");
      assert(reqLength > 0, "Requested array length <= 0");
      this.strip();
      var littleEndian = endian === "le";
      var res = new ArrayType(reqLength);
      var b, i;
      var q = this.clone();
      if (!littleEndian) {
        for (i = 0;i < reqLength - byteLength; i++) {
          res[i] = 0;
        }
        for (i = 0;!q.isZero(); i++) {
          b = q.andln(255);
          q.iushrn(8);
          res[reqLength - i - 1] = b;
        }
      } else {
        for (i = 0;!q.isZero(); i++) {
          b = q.andln(255);
          q.iushrn(8);
          res[i] = b;
        }
        for (;i < reqLength; i++) {
          res[i] = 0;
        }
      }
      return res;
    };
    if (Math.clz32) {
      BN.prototype._countBits = function _countBits(w) {
        return 32 - Math.clz32(w);
      };
    } else {
      BN.prototype._countBits = function _countBits(w) {
        var t = w;
        var r = 0;
        if (t >= 4096) {
          r += 13;
          t >>>= 13;
        }
        if (t >= 64) {
          r += 7;
          t >>>= 7;
        }
        if (t >= 8) {
          r += 4;
          t >>>= 4;
        }
        if (t >= 2) {
          r += 2;
          t >>>= 2;
        }
        return r + t;
      };
    }
    BN.prototype._zeroBits = function _zeroBits(w) {
      if (w === 0)
        return 26;
      var t = w;
      var r = 0;
      if ((t & 8191) === 0) {
        r += 13;
        t >>>= 13;
      }
      if ((t & 127) === 0) {
        r += 7;
        t >>>= 7;
      }
      if ((t & 15) === 0) {
        r += 4;
        t >>>= 4;
      }
      if ((t & 3) === 0) {
        r += 2;
        t >>>= 2;
      }
      if ((t & 1) === 0) {
        r++;
      }
      return r;
    };
    BN.prototype.bitLength = function bitLength() {
      var w = this.words[this.length - 1];
      var hi = this._countBits(w);
      return (this.length - 1) * 26 + hi;
    };
    function toBitArray(num) {
      var w = new Array(num.bitLength());
      for (var bit = 0;bit < w.length; bit++) {
        var off = bit / 26 | 0;
        var wbit = bit % 26;
        w[bit] = (num.words[off] & 1 << wbit) >>> wbit;
      }
      return w;
    }
    BN.prototype.zeroBits = function zeroBits() {
      if (this.isZero())
        return 0;
      var r = 0;
      for (var i = 0;i < this.length; i++) {
        var b = this._zeroBits(this.words[i]);
        r += b;
        if (b !== 26)
          break;
      }
      return r;
    };
    BN.prototype.byteLength = function byteLength() {
      return Math.ceil(this.bitLength() / 8);
    };
    BN.prototype.toTwos = function toTwos(width) {
      if (this.negative !== 0) {
        return this.abs().inotn(width).iaddn(1);
      }
      return this.clone();
    };
    BN.prototype.fromTwos = function fromTwos(width) {
      if (this.testn(width - 1)) {
        return this.notn(width).iaddn(1).ineg();
      }
      return this.clone();
    };
    BN.prototype.isNeg = function isNeg() {
      return this.negative !== 0;
    };
    BN.prototype.neg = function neg() {
      return this.clone().ineg();
    };
    BN.prototype.ineg = function ineg() {
      if (!this.isZero()) {
        this.negative ^= 1;
      }
      return this;
    };
    BN.prototype.iuor = function iuor(num) {
      while (this.length < num.length) {
        this.words[this.length++] = 0;
      }
      for (var i = 0;i < num.length; i++) {
        this.words[i] = this.words[i] | num.words[i];
      }
      return this.strip();
    };
    BN.prototype.ior = function ior(num) {
      assert((this.negative | num.negative) === 0);
      return this.iuor(num);
    };
    BN.prototype.or = function or(num) {
      if (this.length > num.length)
        return this.clone().ior(num);
      return num.clone().ior(this);
    };
    BN.prototype.uor = function uor(num) {
      if (this.length > num.length)
        return this.clone().iuor(num);
      return num.clone().iuor(this);
    };
    BN.prototype.iuand = function iuand(num) {
      var b;
      if (this.length > num.length) {
        b = num;
      } else {
        b = this;
      }
      for (var i = 0;i < b.length; i++) {
        this.words[i] = this.words[i] & num.words[i];
      }
      this.length = b.length;
      return this.strip();
    };
    BN.prototype.iand = function iand(num) {
      assert((this.negative | num.negative) === 0);
      return this.iuand(num);
    };
    BN.prototype.and = function and(num) {
      if (this.length > num.length)
        return this.clone().iand(num);
      return num.clone().iand(this);
    };
    BN.prototype.uand = function uand(num) {
      if (this.length > num.length)
        return this.clone().iuand(num);
      return num.clone().iuand(this);
    };
    BN.prototype.iuxor = function iuxor(num) {
      var a;
      var b;
      if (this.length > num.length) {
        a = this;
        b = num;
      } else {
        a = num;
        b = this;
      }
      for (var i = 0;i < b.length; i++) {
        this.words[i] = a.words[i] ^ b.words[i];
      }
      if (this !== a) {
        for (;i < a.length; i++) {
          this.words[i] = a.words[i];
        }
      }
      this.length = a.length;
      return this.strip();
    };
    BN.prototype.ixor = function ixor(num) {
      assert((this.negative | num.negative) === 0);
      return this.iuxor(num);
    };
    BN.prototype.xor = function xor(num) {
      if (this.length > num.length)
        return this.clone().ixor(num);
      return num.clone().ixor(this);
    };
    BN.prototype.uxor = function uxor(num) {
      if (this.length > num.length)
        return this.clone().iuxor(num);
      return num.clone().iuxor(this);
    };
    BN.prototype.inotn = function inotn(width) {
      assert(typeof width === "number" && width >= 0);
      var bytesNeeded = Math.ceil(width / 26) | 0;
      var bitsLeft = width % 26;
      this._expand(bytesNeeded);
      if (bitsLeft > 0) {
        bytesNeeded--;
      }
      for (var i = 0;i < bytesNeeded; i++) {
        this.words[i] = ~this.words[i] & 67108863;
      }
      if (bitsLeft > 0) {
        this.words[i] = ~this.words[i] & 67108863 >> 26 - bitsLeft;
        i++;
      }
      for (;i < this.length; i++) {
        this.words[i] = 0;
      }
      return this.strip();
    };
    BN.prototype.notn = function notn(width) {
      return this.clone().inotn(width);
    };
    BN.prototype.setn = function setn(bit, val) {
      assert(typeof bit === "number" && bit >= 0);
      var off = bit / 26 | 0;
      var wbit = bit % 26;
      this._expand(off + 1);
      if (val) {
        this.words[off] = this.words[off] | 1 << wbit;
      } else {
        this.words[off] = this.words[off] & ~(1 << wbit);
      }
      return this.strip();
    };
    BN.prototype.iadd = function iadd(num) {
      var r;
      if (this.negative !== 0 && num.negative === 0) {
        this.negative = 0;
        r = this.isub(num);
        this.negative ^= 1;
        return this._normSign();
      } else if (this.negative === 0 && num.negative !== 0) {
        num.negative = 0;
        r = this.isub(num);
        num.negative = 1;
        return r._normSign();
      }
      var a, b;
      if (this.length > num.length) {
        a = this;
        b = num;
      } else {
        a = num;
        b = this;
      }
      var carry = 0;
      for (var i = 0;i < b.length; i++) {
        r = (a.words[i] | 0) + (b.words[i] | 0) + carry;
        this.words[i] = r & 67108863;
        carry = r >>> 26;
      }
      for (;carry !== 0 && i < a.length; i++) {
        r = (a.words[i] | 0) + carry;
        this.words[i] = r & 67108863;
        carry = r >>> 26;
      }
      this.length = a.length;
      if (carry !== 0) {
        this.words[this.length] = carry;
        this.length++;
      } else if (a !== this) {
        for (;i < a.length; i++) {
          this.words[i] = a.words[i];
        }
      }
      return this;
    };
    BN.prototype.add = function add(num) {
      var res;
      if (num.negative !== 0 && this.negative === 0) {
        num.negative = 0;
        res = this.sub(num);
        num.negative ^= 1;
        return res;
      } else if (num.negative === 0 && this.negative !== 0) {
        this.negative = 0;
        res = num.sub(this);
        this.negative = 1;
        return res;
      }
      if (this.length > num.length)
        return this.clone().iadd(num);
      return num.clone().iadd(this);
    };
    BN.prototype.isub = function isub(num) {
      if (num.negative !== 0) {
        num.negative = 0;
        var r = this.iadd(num);
        num.negative = 1;
        return r._normSign();
      } else if (this.negative !== 0) {
        this.negative = 0;
        this.iadd(num);
        this.negative = 1;
        return this._normSign();
      }
      var cmp = this.cmp(num);
      if (cmp === 0) {
        this.negative = 0;
        this.length = 1;
        this.words[0] = 0;
        return this;
      }
      var a, b;
      if (cmp > 0) {
        a = this;
        b = num;
      } else {
        a = num;
        b = this;
      }
      var carry = 0;
      for (var i = 0;i < b.length; i++) {
        r = (a.words[i] | 0) - (b.words[i] | 0) + carry;
        carry = r >> 26;
        this.words[i] = r & 67108863;
      }
      for (;carry !== 0 && i < a.length; i++) {
        r = (a.words[i] | 0) + carry;
        carry = r >> 26;
        this.words[i] = r & 67108863;
      }
      if (carry === 0 && i < a.length && a !== this) {
        for (;i < a.length; i++) {
          this.words[i] = a.words[i];
        }
      }
      this.length = Math.max(this.length, i);
      if (a !== this) {
        this.negative = 1;
      }
      return this.strip();
    };
    BN.prototype.sub = function sub(num) {
      return this.clone().isub(num);
    };
    function smallMulTo(self, num, out) {
      out.negative = num.negative ^ self.negative;
      var len = self.length + num.length | 0;
      out.length = len;
      len = len - 1 | 0;
      var a = self.words[0] | 0;
      var b = num.words[0] | 0;
      var r = a * b;
      var lo = r & 67108863;
      var carry = r / 67108864 | 0;
      out.words[0] = lo;
      for (var k = 1;k < len; k++) {
        var ncarry = carry >>> 26;
        var rword = carry & 67108863;
        var maxJ = Math.min(k, num.length - 1);
        for (var j = Math.max(0, k - self.length + 1);j <= maxJ; j++) {
          var i = k - j | 0;
          a = self.words[i] | 0;
          b = num.words[j] | 0;
          r = a * b + rword;
          ncarry += r / 67108864 | 0;
          rword = r & 67108863;
        }
        out.words[k] = rword | 0;
        carry = ncarry | 0;
      }
      if (carry !== 0) {
        out.words[k] = carry | 0;
      } else {
        out.length--;
      }
      return out.strip();
    }
    var comb10MulTo = function comb10MulTo(self, num, out) {
      var a = self.words;
      var b = num.words;
      var o = out.words;
      var c = 0;
      var lo;
      var mid;
      var hi;
      var a0 = a[0] | 0;
      var al0 = a0 & 8191;
      var ah0 = a0 >>> 13;
      var a1 = a[1] | 0;
      var al1 = a1 & 8191;
      var ah1 = a1 >>> 13;
      var a2 = a[2] | 0;
      var al2 = a2 & 8191;
      var ah2 = a2 >>> 13;
      var a3 = a[3] | 0;
      var al3 = a3 & 8191;
      var ah3 = a3 >>> 13;
      var a4 = a[4] | 0;
      var al4 = a4 & 8191;
      var ah4 = a4 >>> 13;
      var a5 = a[5] | 0;
      var al5 = a5 & 8191;
      var ah5 = a5 >>> 13;
      var a6 = a[6] | 0;
      var al6 = a6 & 8191;
      var ah6 = a6 >>> 13;
      var a7 = a[7] | 0;
      var al7 = a7 & 8191;
      var ah7 = a7 >>> 13;
      var a8 = a[8] | 0;
      var al8 = a8 & 8191;
      var ah8 = a8 >>> 13;
      var a9 = a[9] | 0;
      var al9 = a9 & 8191;
      var ah9 = a9 >>> 13;
      var b0 = b[0] | 0;
      var bl0 = b0 & 8191;
      var bh0 = b0 >>> 13;
      var b1 = b[1] | 0;
      var bl1 = b1 & 8191;
      var bh1 = b1 >>> 13;
      var b2 = b[2] | 0;
      var bl2 = b2 & 8191;
      var bh2 = b2 >>> 13;
      var b3 = b[3] | 0;
      var bl3 = b3 & 8191;
      var bh3 = b3 >>> 13;
      var b4 = b[4] | 0;
      var bl4 = b4 & 8191;
      var bh4 = b4 >>> 13;
      var b5 = b[5] | 0;
      var bl5 = b5 & 8191;
      var bh5 = b5 >>> 13;
      var b6 = b[6] | 0;
      var bl6 = b6 & 8191;
      var bh6 = b6 >>> 13;
      var b7 = b[7] | 0;
      var bl7 = b7 & 8191;
      var bh7 = b7 >>> 13;
      var b8 = b[8] | 0;
      var bl8 = b8 & 8191;
      var bh8 = b8 >>> 13;
      var b9 = b[9] | 0;
      var bl9 = b9 & 8191;
      var bh9 = b9 >>> 13;
      out.negative = self.negative ^ num.negative;
      out.length = 19;
      lo = Math.imul(al0, bl0);
      mid = Math.imul(al0, bh0);
      mid = mid + Math.imul(ah0, bl0) | 0;
      hi = Math.imul(ah0, bh0);
      var w0 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w0 >>> 26) | 0;
      w0 &= 67108863;
      lo = Math.imul(al1, bl0);
      mid = Math.imul(al1, bh0);
      mid = mid + Math.imul(ah1, bl0) | 0;
      hi = Math.imul(ah1, bh0);
      lo = lo + Math.imul(al0, bl1) | 0;
      mid = mid + Math.imul(al0, bh1) | 0;
      mid = mid + Math.imul(ah0, bl1) | 0;
      hi = hi + Math.imul(ah0, bh1) | 0;
      var w1 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w1 >>> 26) | 0;
      w1 &= 67108863;
      lo = Math.imul(al2, bl0);
      mid = Math.imul(al2, bh0);
      mid = mid + Math.imul(ah2, bl0) | 0;
      hi = Math.imul(ah2, bh0);
      lo = lo + Math.imul(al1, bl1) | 0;
      mid = mid + Math.imul(al1, bh1) | 0;
      mid = mid + Math.imul(ah1, bl1) | 0;
      hi = hi + Math.imul(ah1, bh1) | 0;
      lo = lo + Math.imul(al0, bl2) | 0;
      mid = mid + Math.imul(al0, bh2) | 0;
      mid = mid + Math.imul(ah0, bl2) | 0;
      hi = hi + Math.imul(ah0, bh2) | 0;
      var w2 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w2 >>> 26) | 0;
      w2 &= 67108863;
      lo = Math.imul(al3, bl0);
      mid = Math.imul(al3, bh0);
      mid = mid + Math.imul(ah3, bl0) | 0;
      hi = Math.imul(ah3, bh0);
      lo = lo + Math.imul(al2, bl1) | 0;
      mid = mid + Math.imul(al2, bh1) | 0;
      mid = mid + Math.imul(ah2, bl1) | 0;
      hi = hi + Math.imul(ah2, bh1) | 0;
      lo = lo + Math.imul(al1, bl2) | 0;
      mid = mid + Math.imul(al1, bh2) | 0;
      mid = mid + Math.imul(ah1, bl2) | 0;
      hi = hi + Math.imul(ah1, bh2) | 0;
      lo = lo + Math.imul(al0, bl3) | 0;
      mid = mid + Math.imul(al0, bh3) | 0;
      mid = mid + Math.imul(ah0, bl3) | 0;
      hi = hi + Math.imul(ah0, bh3) | 0;
      var w3 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w3 >>> 26) | 0;
      w3 &= 67108863;
      lo = Math.imul(al4, bl0);
      mid = Math.imul(al4, bh0);
      mid = mid + Math.imul(ah4, bl0) | 0;
      hi = Math.imul(ah4, bh0);
      lo = lo + Math.imul(al3, bl1) | 0;
      mid = mid + Math.imul(al3, bh1) | 0;
      mid = mid + Math.imul(ah3, bl1) | 0;
      hi = hi + Math.imul(ah3, bh1) | 0;
      lo = lo + Math.imul(al2, bl2) | 0;
      mid = mid + Math.imul(al2, bh2) | 0;
      mid = mid + Math.imul(ah2, bl2) | 0;
      hi = hi + Math.imul(ah2, bh2) | 0;
      lo = lo + Math.imul(al1, bl3) | 0;
      mid = mid + Math.imul(al1, bh3) | 0;
      mid = mid + Math.imul(ah1, bl3) | 0;
      hi = hi + Math.imul(ah1, bh3) | 0;
      lo = lo + Math.imul(al0, bl4) | 0;
      mid = mid + Math.imul(al0, bh4) | 0;
      mid = mid + Math.imul(ah0, bl4) | 0;
      hi = hi + Math.imul(ah0, bh4) | 0;
      var w4 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w4 >>> 26) | 0;
      w4 &= 67108863;
      lo = Math.imul(al5, bl0);
      mid = Math.imul(al5, bh0);
      mid = mid + Math.imul(ah5, bl0) | 0;
      hi = Math.imul(ah5, bh0);
      lo = lo + Math.imul(al4, bl1) | 0;
      mid = mid + Math.imul(al4, bh1) | 0;
      mid = mid + Math.imul(ah4, bl1) | 0;
      hi = hi + Math.imul(ah4, bh1) | 0;
      lo = lo + Math.imul(al3, bl2) | 0;
      mid = mid + Math.imul(al3, bh2) | 0;
      mid = mid + Math.imul(ah3, bl2) | 0;
      hi = hi + Math.imul(ah3, bh2) | 0;
      lo = lo + Math.imul(al2, bl3) | 0;
      mid = mid + Math.imul(al2, bh3) | 0;
      mid = mid + Math.imul(ah2, bl3) | 0;
      hi = hi + Math.imul(ah2, bh3) | 0;
      lo = lo + Math.imul(al1, bl4) | 0;
      mid = mid + Math.imul(al1, bh4) | 0;
      mid = mid + Math.imul(ah1, bl4) | 0;
      hi = hi + Math.imul(ah1, bh4) | 0;
      lo = lo + Math.imul(al0, bl5) | 0;
      mid = mid + Math.imul(al0, bh5) | 0;
      mid = mid + Math.imul(ah0, bl5) | 0;
      hi = hi + Math.imul(ah0, bh5) | 0;
      var w5 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w5 >>> 26) | 0;
      w5 &= 67108863;
      lo = Math.imul(al6, bl0);
      mid = Math.imul(al6, bh0);
      mid = mid + Math.imul(ah6, bl0) | 0;
      hi = Math.imul(ah6, bh0);
      lo = lo + Math.imul(al5, bl1) | 0;
      mid = mid + Math.imul(al5, bh1) | 0;
      mid = mid + Math.imul(ah5, bl1) | 0;
      hi = hi + Math.imul(ah5, bh1) | 0;
      lo = lo + Math.imul(al4, bl2) | 0;
      mid = mid + Math.imul(al4, bh2) | 0;
      mid = mid + Math.imul(ah4, bl2) | 0;
      hi = hi + Math.imul(ah4, bh2) | 0;
      lo = lo + Math.imul(al3, bl3) | 0;
      mid = mid + Math.imul(al3, bh3) | 0;
      mid = mid + Math.imul(ah3, bl3) | 0;
      hi = hi + Math.imul(ah3, bh3) | 0;
      lo = lo + Math.imul(al2, bl4) | 0;
      mid = mid + Math.imul(al2, bh4) | 0;
      mid = mid + Math.imul(ah2, bl4) | 0;
      hi = hi + Math.imul(ah2, bh4) | 0;
      lo = lo + Math.imul(al1, bl5) | 0;
      mid = mid + Math.imul(al1, bh5) | 0;
      mid = mid + Math.imul(ah1, bl5) | 0;
      hi = hi + Math.imul(ah1, bh5) | 0;
      lo = lo + Math.imul(al0, bl6) | 0;
      mid = mid + Math.imul(al0, bh6) | 0;
      mid = mid + Math.imul(ah0, bl6) | 0;
      hi = hi + Math.imul(ah0, bh6) | 0;
      var w6 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w6 >>> 26) | 0;
      w6 &= 67108863;
      lo = Math.imul(al7, bl0);
      mid = Math.imul(al7, bh0);
      mid = mid + Math.imul(ah7, bl0) | 0;
      hi = Math.imul(ah7, bh0);
      lo = lo + Math.imul(al6, bl1) | 0;
      mid = mid + Math.imul(al6, bh1) | 0;
      mid = mid + Math.imul(ah6, bl1) | 0;
      hi = hi + Math.imul(ah6, bh1) | 0;
      lo = lo + Math.imul(al5, bl2) | 0;
      mid = mid + Math.imul(al5, bh2) | 0;
      mid = mid + Math.imul(ah5, bl2) | 0;
      hi = hi + Math.imul(ah5, bh2) | 0;
      lo = lo + Math.imul(al4, bl3) | 0;
      mid = mid + Math.imul(al4, bh3) | 0;
      mid = mid + Math.imul(ah4, bl3) | 0;
      hi = hi + Math.imul(ah4, bh3) | 0;
      lo = lo + Math.imul(al3, bl4) | 0;
      mid = mid + Math.imul(al3, bh4) | 0;
      mid = mid + Math.imul(ah3, bl4) | 0;
      hi = hi + Math.imul(ah3, bh4) | 0;
      lo = lo + Math.imul(al2, bl5) | 0;
      mid = mid + Math.imul(al2, bh5) | 0;
      mid = mid + Math.imul(ah2, bl5) | 0;
      hi = hi + Math.imul(ah2, bh5) | 0;
      lo = lo + Math.imul(al1, bl6) | 0;
      mid = mid + Math.imul(al1, bh6) | 0;
      mid = mid + Math.imul(ah1, bl6) | 0;
      hi = hi + Math.imul(ah1, bh6) | 0;
      lo = lo + Math.imul(al0, bl7) | 0;
      mid = mid + Math.imul(al0, bh7) | 0;
      mid = mid + Math.imul(ah0, bl7) | 0;
      hi = hi + Math.imul(ah0, bh7) | 0;
      var w7 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w7 >>> 26) | 0;
      w7 &= 67108863;
      lo = Math.imul(al8, bl0);
      mid = Math.imul(al8, bh0);
      mid = mid + Math.imul(ah8, bl0) | 0;
      hi = Math.imul(ah8, bh0);
      lo = lo + Math.imul(al7, bl1) | 0;
      mid = mid + Math.imul(al7, bh1) | 0;
      mid = mid + Math.imul(ah7, bl1) | 0;
      hi = hi + Math.imul(ah7, bh1) | 0;
      lo = lo + Math.imul(al6, bl2) | 0;
      mid = mid + Math.imul(al6, bh2) | 0;
      mid = mid + Math.imul(ah6, bl2) | 0;
      hi = hi + Math.imul(ah6, bh2) | 0;
      lo = lo + Math.imul(al5, bl3) | 0;
      mid = mid + Math.imul(al5, bh3) | 0;
      mid = mid + Math.imul(ah5, bl3) | 0;
      hi = hi + Math.imul(ah5, bh3) | 0;
      lo = lo + Math.imul(al4, bl4) | 0;
      mid = mid + Math.imul(al4, bh4) | 0;
      mid = mid + Math.imul(ah4, bl4) | 0;
      hi = hi + Math.imul(ah4, bh4) | 0;
      lo = lo + Math.imul(al3, bl5) | 0;
      mid = mid + Math.imul(al3, bh5) | 0;
      mid = mid + Math.imul(ah3, bl5) | 0;
      hi = hi + Math.imul(ah3, bh5) | 0;
      lo = lo + Math.imul(al2, bl6) | 0;
      mid = mid + Math.imul(al2, bh6) | 0;
      mid = mid + Math.imul(ah2, bl6) | 0;
      hi = hi + Math.imul(ah2, bh6) | 0;
      lo = lo + Math.imul(al1, bl7) | 0;
      mid = mid + Math.imul(al1, bh7) | 0;
      mid = mid + Math.imul(ah1, bl7) | 0;
      hi = hi + Math.imul(ah1, bh7) | 0;
      lo = lo + Math.imul(al0, bl8) | 0;
      mid = mid + Math.imul(al0, bh8) | 0;
      mid = mid + Math.imul(ah0, bl8) | 0;
      hi = hi + Math.imul(ah0, bh8) | 0;
      var w8 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w8 >>> 26) | 0;
      w8 &= 67108863;
      lo = Math.imul(al9, bl0);
      mid = Math.imul(al9, bh0);
      mid = mid + Math.imul(ah9, bl0) | 0;
      hi = Math.imul(ah9, bh0);
      lo = lo + Math.imul(al8, bl1) | 0;
      mid = mid + Math.imul(al8, bh1) | 0;
      mid = mid + Math.imul(ah8, bl1) | 0;
      hi = hi + Math.imul(ah8, bh1) | 0;
      lo = lo + Math.imul(al7, bl2) | 0;
      mid = mid + Math.imul(al7, bh2) | 0;
      mid = mid + Math.imul(ah7, bl2) | 0;
      hi = hi + Math.imul(ah7, bh2) | 0;
      lo = lo + Math.imul(al6, bl3) | 0;
      mid = mid + Math.imul(al6, bh3) | 0;
      mid = mid + Math.imul(ah6, bl3) | 0;
      hi = hi + Math.imul(ah6, bh3) | 0;
      lo = lo + Math.imul(al5, bl4) | 0;
      mid = mid + Math.imul(al5, bh4) | 0;
      mid = mid + Math.imul(ah5, bl4) | 0;
      hi = hi + Math.imul(ah5, bh4) | 0;
      lo = lo + Math.imul(al4, bl5) | 0;
      mid = mid + Math.imul(al4, bh5) | 0;
      mid = mid + Math.imul(ah4, bl5) | 0;
      hi = hi + Math.imul(ah4, bh5) | 0;
      lo = lo + Math.imul(al3, bl6) | 0;
      mid = mid + Math.imul(al3, bh6) | 0;
      mid = mid + Math.imul(ah3, bl6) | 0;
      hi = hi + Math.imul(ah3, bh6) | 0;
      lo = lo + Math.imul(al2, bl7) | 0;
      mid = mid + Math.imul(al2, bh7) | 0;
      mid = mid + Math.imul(ah2, bl7) | 0;
      hi = hi + Math.imul(ah2, bh7) | 0;
      lo = lo + Math.imul(al1, bl8) | 0;
      mid = mid + Math.imul(al1, bh8) | 0;
      mid = mid + Math.imul(ah1, bl8) | 0;
      hi = hi + Math.imul(ah1, bh8) | 0;
      lo = lo + Math.imul(al0, bl9) | 0;
      mid = mid + Math.imul(al0, bh9) | 0;
      mid = mid + Math.imul(ah0, bl9) | 0;
      hi = hi + Math.imul(ah0, bh9) | 0;
      var w9 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w9 >>> 26) | 0;
      w9 &= 67108863;
      lo = Math.imul(al9, bl1);
      mid = Math.imul(al9, bh1);
      mid = mid + Math.imul(ah9, bl1) | 0;
      hi = Math.imul(ah9, bh1);
      lo = lo + Math.imul(al8, bl2) | 0;
      mid = mid + Math.imul(al8, bh2) | 0;
      mid = mid + Math.imul(ah8, bl2) | 0;
      hi = hi + Math.imul(ah8, bh2) | 0;
      lo = lo + Math.imul(al7, bl3) | 0;
      mid = mid + Math.imul(al7, bh3) | 0;
      mid = mid + Math.imul(ah7, bl3) | 0;
      hi = hi + Math.imul(ah7, bh3) | 0;
      lo = lo + Math.imul(al6, bl4) | 0;
      mid = mid + Math.imul(al6, bh4) | 0;
      mid = mid + Math.imul(ah6, bl4) | 0;
      hi = hi + Math.imul(ah6, bh4) | 0;
      lo = lo + Math.imul(al5, bl5) | 0;
      mid = mid + Math.imul(al5, bh5) | 0;
      mid = mid + Math.imul(ah5, bl5) | 0;
      hi = hi + Math.imul(ah5, bh5) | 0;
      lo = lo + Math.imul(al4, bl6) | 0;
      mid = mid + Math.imul(al4, bh6) | 0;
      mid = mid + Math.imul(ah4, bl6) | 0;
      hi = hi + Math.imul(ah4, bh6) | 0;
      lo = lo + Math.imul(al3, bl7) | 0;
      mid = mid + Math.imul(al3, bh7) | 0;
      mid = mid + Math.imul(ah3, bl7) | 0;
      hi = hi + Math.imul(ah3, bh7) | 0;
      lo = lo + Math.imul(al2, bl8) | 0;
      mid = mid + Math.imul(al2, bh8) | 0;
      mid = mid + Math.imul(ah2, bl8) | 0;
      hi = hi + Math.imul(ah2, bh8) | 0;
      lo = lo + Math.imul(al1, bl9) | 0;
      mid = mid + Math.imul(al1, bh9) | 0;
      mid = mid + Math.imul(ah1, bl9) | 0;
      hi = hi + Math.imul(ah1, bh9) | 0;
      var w10 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w10 >>> 26) | 0;
      w10 &= 67108863;
      lo = Math.imul(al9, bl2);
      mid = Math.imul(al9, bh2);
      mid = mid + Math.imul(ah9, bl2) | 0;
      hi = Math.imul(ah9, bh2);
      lo = lo + Math.imul(al8, bl3) | 0;
      mid = mid + Math.imul(al8, bh3) | 0;
      mid = mid + Math.imul(ah8, bl3) | 0;
      hi = hi + Math.imul(ah8, bh3) | 0;
      lo = lo + Math.imul(al7, bl4) | 0;
      mid = mid + Math.imul(al7, bh4) | 0;
      mid = mid + Math.imul(ah7, bl4) | 0;
      hi = hi + Math.imul(ah7, bh4) | 0;
      lo = lo + Math.imul(al6, bl5) | 0;
      mid = mid + Math.imul(al6, bh5) | 0;
      mid = mid + Math.imul(ah6, bl5) | 0;
      hi = hi + Math.imul(ah6, bh5) | 0;
      lo = lo + Math.imul(al5, bl6) | 0;
      mid = mid + Math.imul(al5, bh6) | 0;
      mid = mid + Math.imul(ah5, bl6) | 0;
      hi = hi + Math.imul(ah5, bh6) | 0;
      lo = lo + Math.imul(al4, bl7) | 0;
      mid = mid + Math.imul(al4, bh7) | 0;
      mid = mid + Math.imul(ah4, bl7) | 0;
      hi = hi + Math.imul(ah4, bh7) | 0;
      lo = lo + Math.imul(al3, bl8) | 0;
      mid = mid + Math.imul(al3, bh8) | 0;
      mid = mid + Math.imul(ah3, bl8) | 0;
      hi = hi + Math.imul(ah3, bh8) | 0;
      lo = lo + Math.imul(al2, bl9) | 0;
      mid = mid + Math.imul(al2, bh9) | 0;
      mid = mid + Math.imul(ah2, bl9) | 0;
      hi = hi + Math.imul(ah2, bh9) | 0;
      var w11 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w11 >>> 26) | 0;
      w11 &= 67108863;
      lo = Math.imul(al9, bl3);
      mid = Math.imul(al9, bh3);
      mid = mid + Math.imul(ah9, bl3) | 0;
      hi = Math.imul(ah9, bh3);
      lo = lo + Math.imul(al8, bl4) | 0;
      mid = mid + Math.imul(al8, bh4) | 0;
      mid = mid + Math.imul(ah8, bl4) | 0;
      hi = hi + Math.imul(ah8, bh4) | 0;
      lo = lo + Math.imul(al7, bl5) | 0;
      mid = mid + Math.imul(al7, bh5) | 0;
      mid = mid + Math.imul(ah7, bl5) | 0;
      hi = hi + Math.imul(ah7, bh5) | 0;
      lo = lo + Math.imul(al6, bl6) | 0;
      mid = mid + Math.imul(al6, bh6) | 0;
      mid = mid + Math.imul(ah6, bl6) | 0;
      hi = hi + Math.imul(ah6, bh6) | 0;
      lo = lo + Math.imul(al5, bl7) | 0;
      mid = mid + Math.imul(al5, bh7) | 0;
      mid = mid + Math.imul(ah5, bl7) | 0;
      hi = hi + Math.imul(ah5, bh7) | 0;
      lo = lo + Math.imul(al4, bl8) | 0;
      mid = mid + Math.imul(al4, bh8) | 0;
      mid = mid + Math.imul(ah4, bl8) | 0;
      hi = hi + Math.imul(ah4, bh8) | 0;
      lo = lo + Math.imul(al3, bl9) | 0;
      mid = mid + Math.imul(al3, bh9) | 0;
      mid = mid + Math.imul(ah3, bl9) | 0;
      hi = hi + Math.imul(ah3, bh9) | 0;
      var w12 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w12 >>> 26) | 0;
      w12 &= 67108863;
      lo = Math.imul(al9, bl4);
      mid = Math.imul(al9, bh4);
      mid = mid + Math.imul(ah9, bl4) | 0;
      hi = Math.imul(ah9, bh4);
      lo = lo + Math.imul(al8, bl5) | 0;
      mid = mid + Math.imul(al8, bh5) | 0;
      mid = mid + Math.imul(ah8, bl5) | 0;
      hi = hi + Math.imul(ah8, bh5) | 0;
      lo = lo + Math.imul(al7, bl6) | 0;
      mid = mid + Math.imul(al7, bh6) | 0;
      mid = mid + Math.imul(ah7, bl6) | 0;
      hi = hi + Math.imul(ah7, bh6) | 0;
      lo = lo + Math.imul(al6, bl7) | 0;
      mid = mid + Math.imul(al6, bh7) | 0;
      mid = mid + Math.imul(ah6, bl7) | 0;
      hi = hi + Math.imul(ah6, bh7) | 0;
      lo = lo + Math.imul(al5, bl8) | 0;
      mid = mid + Math.imul(al5, bh8) | 0;
      mid = mid + Math.imul(ah5, bl8) | 0;
      hi = hi + Math.imul(ah5, bh8) | 0;
      lo = lo + Math.imul(al4, bl9) | 0;
      mid = mid + Math.imul(al4, bh9) | 0;
      mid = mid + Math.imul(ah4, bl9) | 0;
      hi = hi + Math.imul(ah4, bh9) | 0;
      var w13 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w13 >>> 26) | 0;
      w13 &= 67108863;
      lo = Math.imul(al9, bl5);
      mid = Math.imul(al9, bh5);
      mid = mid + Math.imul(ah9, bl5) | 0;
      hi = Math.imul(ah9, bh5);
      lo = lo + Math.imul(al8, bl6) | 0;
      mid = mid + Math.imul(al8, bh6) | 0;
      mid = mid + Math.imul(ah8, bl6) | 0;
      hi = hi + Math.imul(ah8, bh6) | 0;
      lo = lo + Math.imul(al7, bl7) | 0;
      mid = mid + Math.imul(al7, bh7) | 0;
      mid = mid + Math.imul(ah7, bl7) | 0;
      hi = hi + Math.imul(ah7, bh7) | 0;
      lo = lo + Math.imul(al6, bl8) | 0;
      mid = mid + Math.imul(al6, bh8) | 0;
      mid = mid + Math.imul(ah6, bl8) | 0;
      hi = hi + Math.imul(ah6, bh8) | 0;
      lo = lo + Math.imul(al5, bl9) | 0;
      mid = mid + Math.imul(al5, bh9) | 0;
      mid = mid + Math.imul(ah5, bl9) | 0;
      hi = hi + Math.imul(ah5, bh9) | 0;
      var w14 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w14 >>> 26) | 0;
      w14 &= 67108863;
      lo = Math.imul(al9, bl6);
      mid = Math.imul(al9, bh6);
      mid = mid + Math.imul(ah9, bl6) | 0;
      hi = Math.imul(ah9, bh6);
      lo = lo + Math.imul(al8, bl7) | 0;
      mid = mid + Math.imul(al8, bh7) | 0;
      mid = mid + Math.imul(ah8, bl7) | 0;
      hi = hi + Math.imul(ah8, bh7) | 0;
      lo = lo + Math.imul(al7, bl8) | 0;
      mid = mid + Math.imul(al7, bh8) | 0;
      mid = mid + Math.imul(ah7, bl8) | 0;
      hi = hi + Math.imul(ah7, bh8) | 0;
      lo = lo + Math.imul(al6, bl9) | 0;
      mid = mid + Math.imul(al6, bh9) | 0;
      mid = mid + Math.imul(ah6, bl9) | 0;
      hi = hi + Math.imul(ah6, bh9) | 0;
      var w15 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w15 >>> 26) | 0;
      w15 &= 67108863;
      lo = Math.imul(al9, bl7);
      mid = Math.imul(al9, bh7);
      mid = mid + Math.imul(ah9, bl7) | 0;
      hi = Math.imul(ah9, bh7);
      lo = lo + Math.imul(al8, bl8) | 0;
      mid = mid + Math.imul(al8, bh8) | 0;
      mid = mid + Math.imul(ah8, bl8) | 0;
      hi = hi + Math.imul(ah8, bh8) | 0;
      lo = lo + Math.imul(al7, bl9) | 0;
      mid = mid + Math.imul(al7, bh9) | 0;
      mid = mid + Math.imul(ah7, bl9) | 0;
      hi = hi + Math.imul(ah7, bh9) | 0;
      var w16 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w16 >>> 26) | 0;
      w16 &= 67108863;
      lo = Math.imul(al9, bl8);
      mid = Math.imul(al9, bh8);
      mid = mid + Math.imul(ah9, bl8) | 0;
      hi = Math.imul(ah9, bh8);
      lo = lo + Math.imul(al8, bl9) | 0;
      mid = mid + Math.imul(al8, bh9) | 0;
      mid = mid + Math.imul(ah8, bl9) | 0;
      hi = hi + Math.imul(ah8, bh9) | 0;
      var w17 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w17 >>> 26) | 0;
      w17 &= 67108863;
      lo = Math.imul(al9, bl9);
      mid = Math.imul(al9, bh9);
      mid = mid + Math.imul(ah9, bl9) | 0;
      hi = Math.imul(ah9, bh9);
      var w18 = (c + lo | 0) + ((mid & 8191) << 13) | 0;
      c = (hi + (mid >>> 13) | 0) + (w18 >>> 26) | 0;
      w18 &= 67108863;
      o[0] = w0;
      o[1] = w1;
      o[2] = w2;
      o[3] = w3;
      o[4] = w4;
      o[5] = w5;
      o[6] = w6;
      o[7] = w7;
      o[8] = w8;
      o[9] = w9;
      o[10] = w10;
      o[11] = w11;
      o[12] = w12;
      o[13] = w13;
      o[14] = w14;
      o[15] = w15;
      o[16] = w16;
      o[17] = w17;
      o[18] = w18;
      if (c !== 0) {
        o[19] = c;
        out.length++;
      }
      return out;
    };
    if (!Math.imul) {
      comb10MulTo = smallMulTo;
    }
    function bigMulTo(self, num, out) {
      out.negative = num.negative ^ self.negative;
      out.length = self.length + num.length;
      var carry = 0;
      var hncarry = 0;
      for (var k = 0;k < out.length - 1; k++) {
        var ncarry = hncarry;
        hncarry = 0;
        var rword = carry & 67108863;
        var maxJ = Math.min(k, num.length - 1);
        for (var j = Math.max(0, k - self.length + 1);j <= maxJ; j++) {
          var i = k - j;
          var a = self.words[i] | 0;
          var b = num.words[j] | 0;
          var r = a * b;
          var lo = r & 67108863;
          ncarry = ncarry + (r / 67108864 | 0) | 0;
          lo = lo + rword | 0;
          rword = lo & 67108863;
          ncarry = ncarry + (lo >>> 26) | 0;
          hncarry += ncarry >>> 26;
          ncarry &= 67108863;
        }
        out.words[k] = rword;
        carry = ncarry;
        ncarry = hncarry;
      }
      if (carry !== 0) {
        out.words[k] = carry;
      } else {
        out.length--;
      }
      return out.strip();
    }
    function jumboMulTo(self, num, out) {
      var fftm = new FFTM;
      return fftm.mulp(self, num, out);
    }
    BN.prototype.mulTo = function mulTo(num, out) {
      var res;
      var len = this.length + num.length;
      if (this.length === 10 && num.length === 10) {
        res = comb10MulTo(this, num, out);
      } else if (len < 63) {
        res = smallMulTo(this, num, out);
      } else if (len < 1024) {
        res = bigMulTo(this, num, out);
      } else {
        res = jumboMulTo(this, num, out);
      }
      return res;
    };
    function FFTM(x, y) {
      this.x = x;
      this.y = y;
    }
    FFTM.prototype.makeRBT = function makeRBT(N) {
      var t = new Array(N);
      var l = BN.prototype._countBits(N) - 1;
      for (var i = 0;i < N; i++) {
        t[i] = this.revBin(i, l, N);
      }
      return t;
    };
    FFTM.prototype.revBin = function revBin(x, l, N) {
      if (x === 0 || x === N - 1)
        return x;
      var rb = 0;
      for (var i = 0;i < l; i++) {
        rb |= (x & 1) << l - i - 1;
        x >>= 1;
      }
      return rb;
    };
    FFTM.prototype.permute = function permute(rbt, rws, iws, rtws, itws, N) {
      for (var i = 0;i < N; i++) {
        rtws[i] = rws[rbt[i]];
        itws[i] = iws[rbt[i]];
      }
    };
    FFTM.prototype.transform = function transform(rws, iws, rtws, itws, N, rbt) {
      this.permute(rbt, rws, iws, rtws, itws, N);
      for (var s = 1;s < N; s <<= 1) {
        var l = s << 1;
        var rtwdf = Math.cos(2 * Math.PI / l);
        var itwdf = Math.sin(2 * Math.PI / l);
        for (var p = 0;p < N; p += l) {
          var rtwdf_ = rtwdf;
          var itwdf_ = itwdf;
          for (var j = 0;j < s; j++) {
            var re = rtws[p + j];
            var ie = itws[p + j];
            var ro = rtws[p + j + s];
            var io = itws[p + j + s];
            var rx = rtwdf_ * ro - itwdf_ * io;
            io = rtwdf_ * io + itwdf_ * ro;
            ro = rx;
            rtws[p + j] = re + ro;
            itws[p + j] = ie + io;
            rtws[p + j + s] = re - ro;
            itws[p + j + s] = ie - io;
            if (j !== l) {
              rx = rtwdf * rtwdf_ - itwdf * itwdf_;
              itwdf_ = rtwdf * itwdf_ + itwdf * rtwdf_;
              rtwdf_ = rx;
            }
          }
        }
      }
    };
    FFTM.prototype.guessLen13b = function guessLen13b(n, m) {
      var N = Math.max(m, n) | 1;
      var odd = N & 1;
      var i = 0;
      for (N = N / 2 | 0;N; N = N >>> 1) {
        i++;
      }
      return 1 << i + 1 + odd;
    };
    FFTM.prototype.conjugate = function conjugate(rws, iws, N) {
      if (N <= 1)
        return;
      for (var i = 0;i < N / 2; i++) {
        var t = rws[i];
        rws[i] = rws[N - i - 1];
        rws[N - i - 1] = t;
        t = iws[i];
        iws[i] = -iws[N - i - 1];
        iws[N - i - 1] = -t;
      }
    };
    FFTM.prototype.normalize13b = function normalize13b(ws, N) {
      var carry = 0;
      for (var i = 0;i < N / 2; i++) {
        var w = Math.round(ws[2 * i + 1] / N) * 8192 + Math.round(ws[2 * i] / N) + carry;
        ws[i] = w & 67108863;
        if (w < 67108864) {
          carry = 0;
        } else {
          carry = w / 67108864 | 0;
        }
      }
      return ws;
    };
    FFTM.prototype.convert13b = function convert13b(ws, len, rws, N) {
      var carry = 0;
      for (var i = 0;i < len; i++) {
        carry = carry + (ws[i] | 0);
        rws[2 * i] = carry & 8191;
        carry = carry >>> 13;
        rws[2 * i + 1] = carry & 8191;
        carry = carry >>> 13;
      }
      for (i = 2 * len;i < N; ++i) {
        rws[i] = 0;
      }
      assert(carry === 0);
      assert((carry & ~8191) === 0);
    };
    FFTM.prototype.stub = function stub(N) {
      var ph = new Array(N);
      for (var i = 0;i < N; i++) {
        ph[i] = 0;
      }
      return ph;
    };
    FFTM.prototype.mulp = function mulp(x, y, out) {
      var N = 2 * this.guessLen13b(x.length, y.length);
      var rbt = this.makeRBT(N);
      var _ = this.stub(N);
      var rws = new Array(N);
      var rwst = new Array(N);
      var iwst = new Array(N);
      var nrws = new Array(N);
      var nrwst = new Array(N);
      var niwst = new Array(N);
      var rmws = out.words;
      rmws.length = N;
      this.convert13b(x.words, x.length, rws, N);
      this.convert13b(y.words, y.length, nrws, N);
      this.transform(rws, _, rwst, iwst, N, rbt);
      this.transform(nrws, _, nrwst, niwst, N, rbt);
      for (var i = 0;i < N; i++) {
        var rx = rwst[i] * nrwst[i] - iwst[i] * niwst[i];
        iwst[i] = rwst[i] * niwst[i] + iwst[i] * nrwst[i];
        rwst[i] = rx;
      }
      this.conjugate(rwst, iwst, N);
      this.transform(rwst, iwst, rmws, _, N, rbt);
      this.conjugate(rmws, _, N);
      this.normalize13b(rmws, N);
      out.negative = x.negative ^ y.negative;
      out.length = x.length + y.length;
      return out.strip();
    };
    BN.prototype.mul = function mul(num) {
      var out = new BN(null);
      out.words = new Array(this.length + num.length);
      return this.mulTo(num, out);
    };
    BN.prototype.mulf = function mulf(num) {
      var out = new BN(null);
      out.words = new Array(this.length + num.length);
      return jumboMulTo(this, num, out);
    };
    BN.prototype.imul = function imul(num) {
      return this.clone().mulTo(num, this);
    };
    BN.prototype.imuln = function imuln(num) {
      assert(typeof num === "number");
      assert(num < 67108864);
      var carry = 0;
      for (var i = 0;i < this.length; i++) {
        var w = (this.words[i] | 0) * num;
        var lo = (w & 67108863) + (carry & 67108863);
        carry >>= 26;
        carry += w / 67108864 | 0;
        carry += lo >>> 26;
        this.words[i] = lo & 67108863;
      }
      if (carry !== 0) {
        this.words[i] = carry;
        this.length++;
      }
      if (num === 0) {
        this.length = 1;
        this._normSign();
      }
      return this;
    };
    BN.prototype.muln = function muln(num) {
      return this.clone().imuln(num);
    };
    BN.prototype.sqr = function sqr() {
      return this.mul(this);
    };
    BN.prototype.isqr = function isqr() {
      return this.imul(this.clone());
    };
    BN.prototype.pow = function pow(num) {
      var w = toBitArray(num);
      if (w.length === 0)
        return new BN(1);
      var res = this;
      for (var i = 0;i < w.length; i++, res = res.sqr()) {
        if (w[i] !== 0)
          break;
      }
      if (++i < w.length) {
        for (var q = res.sqr();i < w.length; i++, q = q.sqr()) {
          if (w[i] === 0)
            continue;
          res = res.mul(q);
        }
      }
      return res;
    };
    BN.prototype.iushln = function iushln(bits) {
      assert(typeof bits === "number" && bits >= 0);
      var r = bits % 26;
      var s = (bits - r) / 26;
      var carryMask = 67108863 >>> 26 - r << 26 - r;
      var i;
      if (r !== 0) {
        var carry = 0;
        for (i = 0;i < this.length; i++) {
          var newCarry = this.words[i] & carryMask;
          var c = (this.words[i] | 0) - newCarry << r;
          this.words[i] = c | carry;
          carry = newCarry >>> 26 - r;
        }
        if (carry) {
          this.words[i] = carry;
          this.length++;
        }
      }
      if (s !== 0) {
        for (i = this.length - 1;i >= 0; i--) {
          this.words[i + s] = this.words[i];
        }
        for (i = 0;i < s; i++) {
          this.words[i] = 0;
        }
        this.length += s;
      }
      return this.strip();
    };
    BN.prototype.ishln = function ishln(bits) {
      assert(this.negative === 0);
      return this.iushln(bits);
    };
    BN.prototype.iushrn = function iushrn(bits, hint, extended) {
      assert(typeof bits === "number" && bits >= 0);
      var h;
      if (hint) {
        h = (hint - hint % 26) / 26;
      } else {
        h = 0;
      }
      var r = bits % 26;
      var s = Math.min((bits - r) / 26, this.length);
      var mask = 67108863 ^ 67108863 >>> r << r;
      var maskedWords = extended;
      h -= s;
      h = Math.max(0, h);
      if (maskedWords) {
        for (var i = 0;i < s; i++) {
          maskedWords.words[i] = this.words[i];
        }
        maskedWords.length = s;
      }
      if (s === 0) {} else if (this.length > s) {
        this.length -= s;
        for (i = 0;i < this.length; i++) {
          this.words[i] = this.words[i + s];
        }
      } else {
        this.words[0] = 0;
        this.length = 1;
      }
      var carry = 0;
      for (i = this.length - 1;i >= 0 && (carry !== 0 || i >= h); i--) {
        var word = this.words[i] | 0;
        this.words[i] = carry << 26 - r | word >>> r;
        carry = word & mask;
      }
      if (maskedWords && carry !== 0) {
        maskedWords.words[maskedWords.length++] = carry;
      }
      if (this.length === 0) {
        this.words[0] = 0;
        this.length = 1;
      }
      return this.strip();
    };
    BN.prototype.ishrn = function ishrn(bits, hint, extended) {
      assert(this.negative === 0);
      return this.iushrn(bits, hint, extended);
    };
    BN.prototype.shln = function shln(bits) {
      return this.clone().ishln(bits);
    };
    BN.prototype.ushln = function ushln(bits) {
      return this.clone().iushln(bits);
    };
    BN.prototype.shrn = function shrn(bits) {
      return this.clone().ishrn(bits);
    };
    BN.prototype.ushrn = function ushrn(bits) {
      return this.clone().iushrn(bits);
    };
    BN.prototype.testn = function testn(bit) {
      assert(typeof bit === "number" && bit >= 0);
      var r = bit % 26;
      var s = (bit - r) / 26;
      var q = 1 << r;
      if (this.length <= s)
        return false;
      var w = this.words[s];
      return !!(w & q);
    };
    BN.prototype.imaskn = function imaskn(bits) {
      assert(typeof bits === "number" && bits >= 0);
      var r = bits % 26;
      var s = (bits - r) / 26;
      assert(this.negative === 0, "imaskn works only with positive numbers");
      if (this.length <= s) {
        return this;
      }
      if (r !== 0) {
        s++;
      }
      this.length = Math.min(s, this.length);
      if (r !== 0) {
        var mask = 67108863 ^ 67108863 >>> r << r;
        this.words[this.length - 1] &= mask;
      }
      if (this.length === 0) {
        this.words[0] = 0;
        this.length = 1;
      }
      return this.strip();
    };
    BN.prototype.maskn = function maskn(bits) {
      return this.clone().imaskn(bits);
    };
    BN.prototype.iaddn = function iaddn(num) {
      assert(typeof num === "number");
      assert(num < 67108864);
      if (num < 0)
        return this.isubn(-num);
      if (this.negative !== 0) {
        if (this.length === 1 && (this.words[0] | 0) < num) {
          this.words[0] = num - (this.words[0] | 0);
          this.negative = 0;
          return this;
        }
        this.negative = 0;
        this.isubn(num);
        this.negative = 1;
        return this;
      }
      return this._iaddn(num);
    };
    BN.prototype._iaddn = function _iaddn(num) {
      this.words[0] += num;
      for (var i = 0;i < this.length && this.words[i] >= 67108864; i++) {
        this.words[i] -= 67108864;
        if (i === this.length - 1) {
          this.words[i + 1] = 1;
        } else {
          this.words[i + 1]++;
        }
      }
      this.length = Math.max(this.length, i + 1);
      return this;
    };
    BN.prototype.isubn = function isubn(num) {
      assert(typeof num === "number");
      assert(num < 67108864);
      if (num < 0)
        return this.iaddn(-num);
      if (this.negative !== 0) {
        this.negative = 0;
        this.iaddn(num);
        this.negative = 1;
        return this;
      }
      this.words[0] -= num;
      if (this.length === 1 && this.words[0] < 0) {
        this.words[0] = -this.words[0];
        this.negative = 1;
      } else {
        for (var i = 0;i < this.length && this.words[i] < 0; i++) {
          this.words[i] += 67108864;
          this.words[i + 1] -= 1;
        }
      }
      return this.strip();
    };
    BN.prototype.addn = function addn(num) {
      return this.clone().iaddn(num);
    };
    BN.prototype.subn = function subn(num) {
      return this.clone().isubn(num);
    };
    BN.prototype.iabs = function iabs() {
      this.negative = 0;
      return this;
    };
    BN.prototype.abs = function abs() {
      return this.clone().iabs();
    };
    BN.prototype._ishlnsubmul = function _ishlnsubmul(num, mul, shift) {
      var len = num.length + shift;
      var i;
      this._expand(len);
      var w;
      var carry = 0;
      for (i = 0;i < num.length; i++) {
        w = (this.words[i + shift] | 0) + carry;
        var right = (num.words[i] | 0) * mul;
        w -= right & 67108863;
        carry = (w >> 26) - (right / 67108864 | 0);
        this.words[i + shift] = w & 67108863;
      }
      for (;i < this.length - shift; i++) {
        w = (this.words[i + shift] | 0) + carry;
        carry = w >> 26;
        this.words[i + shift] = w & 67108863;
      }
      if (carry === 0)
        return this.strip();
      assert(carry === -1);
      carry = 0;
      for (i = 0;i < this.length; i++) {
        w = -(this.words[i] | 0) + carry;
        carry = w >> 26;
        this.words[i] = w & 67108863;
      }
      this.negative = 1;
      return this.strip();
    };
    BN.prototype._wordDiv = function _wordDiv(num, mode) {
      var shift = this.length - num.length;
      var a = this.clone();
      var b = num;
      var bhi = b.words[b.length - 1] | 0;
      var bhiBits = this._countBits(bhi);
      shift = 26 - bhiBits;
      if (shift !== 0) {
        b = b.ushln(shift);
        a.iushln(shift);
        bhi = b.words[b.length - 1] | 0;
      }
      var m = a.length - b.length;
      var q;
      if (mode !== "mod") {
        q = new BN(null);
        q.length = m + 1;
        q.words = new Array(q.length);
        for (var i = 0;i < q.length; i++) {
          q.words[i] = 0;
        }
      }
      var diff = a.clone()._ishlnsubmul(b, 1, m);
      if (diff.negative === 0) {
        a = diff;
        if (q) {
          q.words[m] = 1;
        }
      }
      for (var j = m - 1;j >= 0; j--) {
        var qj = (a.words[b.length + j] | 0) * 67108864 + (a.words[b.length + j - 1] | 0);
        qj = Math.min(qj / bhi | 0, 67108863);
        a._ishlnsubmul(b, qj, j);
        while (a.negative !== 0) {
          qj--;
          a.negative = 0;
          a._ishlnsubmul(b, 1, j);
          if (!a.isZero()) {
            a.negative ^= 1;
          }
        }
        if (q) {
          q.words[j] = qj;
        }
      }
      if (q) {
        q.strip();
      }
      a.strip();
      if (mode !== "div" && shift !== 0) {
        a.iushrn(shift);
      }
      return {
        div: q || null,
        mod: a
      };
    };
    BN.prototype.divmod = function divmod(num, mode, positive) {
      assert(!num.isZero());
      if (this.isZero()) {
        return {
          div: new BN(0),
          mod: new BN(0)
        };
      }
      var div, mod, res;
      if (this.negative !== 0 && num.negative === 0) {
        res = this.neg().divmod(num, mode);
        if (mode !== "mod") {
          div = res.div.neg();
        }
        if (mode !== "div") {
          mod = res.mod.neg();
          if (positive && mod.negative !== 0) {
            mod.iadd(num);
          }
        }
        return {
          div,
          mod
        };
      }
      if (this.negative === 0 && num.negative !== 0) {
        res = this.divmod(num.neg(), mode);
        if (mode !== "mod") {
          div = res.div.neg();
        }
        return {
          div,
          mod: res.mod
        };
      }
      if ((this.negative & num.negative) !== 0) {
        res = this.neg().divmod(num.neg(), mode);
        if (mode !== "div") {
          mod = res.mod.neg();
          if (positive && mod.negative !== 0) {
            mod.isub(num);
          }
        }
        return {
          div: res.div,
          mod
        };
      }
      if (num.length > this.length || this.cmp(num) < 0) {
        return {
          div: new BN(0),
          mod: this
        };
      }
      if (num.length === 1) {
        if (mode === "div") {
          return {
            div: this.divn(num.words[0]),
            mod: null
          };
        }
        if (mode === "mod") {
          return {
            div: null,
            mod: new BN(this.modn(num.words[0]))
          };
        }
        return {
          div: this.divn(num.words[0]),
          mod: new BN(this.modn(num.words[0]))
        };
      }
      return this._wordDiv(num, mode);
    };
    BN.prototype.div = function div(num) {
      return this.divmod(num, "div", false).div;
    };
    BN.prototype.mod = function mod(num) {
      return this.divmod(num, "mod", false).mod;
    };
    BN.prototype.umod = function umod(num) {
      return this.divmod(num, "mod", true).mod;
    };
    BN.prototype.divRound = function divRound(num) {
      var dm = this.divmod(num);
      if (dm.mod.isZero())
        return dm.div;
      var mod = dm.mod.abs();
      var half = num.abs().iushrn(1);
      var r2 = num.words[0] & 1;
      var cmp = mod.cmp(half);
      if (cmp < 0 || r2 === 1 && cmp === 0)
        return dm.div;
      var up = new BN(1);
      up.negative = this.negative ^ num.negative;
      return dm.div.iadd(up);
    };
    BN.prototype.modn = function modn(num) {
      assert(num <= 67108863);
      var p = (1 << 26) % num;
      var acc = 0;
      for (var i = this.length - 1;i >= 0; i--) {
        acc = (p * acc + (this.words[i] | 0)) % num;
      }
      return acc;
    };
    BN.prototype.idivn = function idivn(num) {
      assert(num <= 67108863);
      var carry = 0;
      for (var i = this.length - 1;i >= 0; i--) {
        var w = (this.words[i] | 0) + carry * 67108864;
        this.words[i] = w / num | 0;
        carry = w % num;
      }
      return this.strip();
    };
    BN.prototype.divn = function divn(num) {
      return this.clone().idivn(num);
    };
    BN.prototype.egcd = function egcd(p) {
      assert(p.negative === 0);
      assert(!p.isZero());
      var x = this;
      var y = p.clone();
      if (x.negative !== 0) {
        x = x.umod(p);
      } else {
        x = x.clone();
      }
      var A = new BN(1);
      var B = new BN(0);
      var C = new BN(0);
      var D = new BN(1);
      var g = 0;
      while (x.isEven() && y.isEven()) {
        x.iushrn(1);
        y.iushrn(1);
        ++g;
      }
      var yp = y.clone();
      var xp = x.clone();
      while (!x.isZero()) {
        for (var i = 0, im = 1;(x.words[0] & im) === 0 && i < 26; ++i, im <<= 1)
          ;
        if (i > 0) {
          x.iushrn(i);
          while (i-- > 0) {
            if (A.isOdd() || B.isOdd()) {
              A.iadd(yp);
              B.isub(xp);
            }
            A.iushrn(1);
            B.iushrn(1);
          }
        }
        for (var j = 0, jm = 1;(y.words[0] & jm) === 0 && j < 26; ++j, jm <<= 1)
          ;
        if (j > 0) {
          y.iushrn(j);
          while (j-- > 0) {
            if (C.isOdd() || D.isOdd()) {
              C.iadd(yp);
              D.isub(xp);
            }
            C.iushrn(1);
            D.iushrn(1);
          }
        }
        if (x.cmp(y) >= 0) {
          x.isub(y);
          A.isub(C);
          B.isub(D);
        } else {
          y.isub(x);
          C.isub(A);
          D.isub(B);
        }
      }
      return {
        a: C,
        b: D,
        gcd: y.iushln(g)
      };
    };
    BN.prototype._invmp = function _invmp(p) {
      assert(p.negative === 0);
      assert(!p.isZero());
      var a = this;
      var b = p.clone();
      if (a.negative !== 0) {
        a = a.umod(p);
      } else {
        a = a.clone();
      }
      var x1 = new BN(1);
      var x2 = new BN(0);
      var delta = b.clone();
      while (a.cmpn(1) > 0 && b.cmpn(1) > 0) {
        for (var i = 0, im = 1;(a.words[0] & im) === 0 && i < 26; ++i, im <<= 1)
          ;
        if (i > 0) {
          a.iushrn(i);
          while (i-- > 0) {
            if (x1.isOdd()) {
              x1.iadd(delta);
            }
            x1.iushrn(1);
          }
        }
        for (var j = 0, jm = 1;(b.words[0] & jm) === 0 && j < 26; ++j, jm <<= 1)
          ;
        if (j > 0) {
          b.iushrn(j);
          while (j-- > 0) {
            if (x2.isOdd()) {
              x2.iadd(delta);
            }
            x2.iushrn(1);
          }
        }
        if (a.cmp(b) >= 0) {
          a.isub(b);
          x1.isub(x2);
        } else {
          b.isub(a);
          x2.isub(x1);
        }
      }
      var res;
      if (a.cmpn(1) === 0) {
        res = x1;
      } else {
        res = x2;
      }
      if (res.cmpn(0) < 0) {
        res.iadd(p);
      }
      return res;
    };
    BN.prototype.gcd = function gcd(num) {
      if (this.isZero())
        return num.abs();
      if (num.isZero())
        return this.abs();
      var a = this.clone();
      var b = num.clone();
      a.negative = 0;
      b.negative = 0;
      for (var shift = 0;a.isEven() && b.isEven(); shift++) {
        a.iushrn(1);
        b.iushrn(1);
      }
      do {
        while (a.isEven()) {
          a.iushrn(1);
        }
        while (b.isEven()) {
          b.iushrn(1);
        }
        var r = a.cmp(b);
        if (r < 0) {
          var t = a;
          a = b;
          b = t;
        } else if (r === 0 || b.cmpn(1) === 0) {
          break;
        }
        a.isub(b);
      } while (true);
      return b.iushln(shift);
    };
    BN.prototype.invm = function invm(num) {
      return this.egcd(num).a.umod(num);
    };
    BN.prototype.isEven = function isEven() {
      return (this.words[0] & 1) === 0;
    };
    BN.prototype.isOdd = function isOdd() {
      return (this.words[0] & 1) === 1;
    };
    BN.prototype.andln = function andln(num) {
      return this.words[0] & num;
    };
    BN.prototype.bincn = function bincn(bit) {
      assert(typeof bit === "number");
      var r = bit % 26;
      var s = (bit - r) / 26;
      var q = 1 << r;
      if (this.length <= s) {
        this._expand(s + 1);
        this.words[s] |= q;
        return this;
      }
      var carry = q;
      for (var i = s;carry !== 0 && i < this.length; i++) {
        var w = this.words[i] | 0;
        w += carry;
        carry = w >>> 26;
        w &= 67108863;
        this.words[i] = w;
      }
      if (carry !== 0) {
        this.words[i] = carry;
        this.length++;
      }
      return this;
    };
    BN.prototype.isZero = function isZero() {
      return this.length === 1 && this.words[0] === 0;
    };
    BN.prototype.cmpn = function cmpn(num) {
      var negative = num < 0;
      if (this.negative !== 0 && !negative)
        return -1;
      if (this.negative === 0 && negative)
        return 1;
      this.strip();
      var res;
      if (this.length > 1) {
        res = 1;
      } else {
        if (negative) {
          num = -num;
        }
        assert(num <= 67108863, "Number is too big");
        var w = this.words[0] | 0;
        res = w === num ? 0 : w < num ? -1 : 1;
      }
      if (this.negative !== 0)
        return -res | 0;
      return res;
    };
    BN.prototype.cmp = function cmp(num) {
      if (this.negative !== 0 && num.negative === 0)
        return -1;
      if (this.negative === 0 && num.negative !== 0)
        return 1;
      var res = this.ucmp(num);
      if (this.negative !== 0)
        return -res | 0;
      return res;
    };
    BN.prototype.ucmp = function ucmp(num) {
      if (this.length > num.length)
        return 1;
      if (this.length < num.length)
        return -1;
      var res = 0;
      for (var i = this.length - 1;i >= 0; i--) {
        var a = this.words[i] | 0;
        var b = num.words[i] | 0;
        if (a === b)
          continue;
        if (a < b) {
          res = -1;
        } else if (a > b) {
          res = 1;
        }
        break;
      }
      return res;
    };
    BN.prototype.gtn = function gtn(num) {
      return this.cmpn(num) === 1;
    };
    BN.prototype.gt = function gt(num) {
      return this.cmp(num) === 1;
    };
    BN.prototype.gten = function gten(num) {
      return this.cmpn(num) >= 0;
    };
    BN.prototype.gte = function gte(num) {
      return this.cmp(num) >= 0;
    };
    BN.prototype.ltn = function ltn(num) {
      return this.cmpn(num) === -1;
    };
    BN.prototype.lt = function lt(num) {
      return this.cmp(num) === -1;
    };
    BN.prototype.lten = function lten(num) {
      return this.cmpn(num) <= 0;
    };
    BN.prototype.lte = function lte(num) {
      return this.cmp(num) <= 0;
    };
    BN.prototype.eqn = function eqn(num) {
      return this.cmpn(num) === 0;
    };
    BN.prototype.eq = function eq(num) {
      return this.cmp(num) === 0;
    };
    BN.red = function red(num) {
      return new Red(num);
    };
    BN.prototype.toRed = function toRed(ctx) {
      assert(!this.red, "Already a number in reduction context");
      assert(this.negative === 0, "red works only with positives");
      return ctx.convertTo(this)._forceRed(ctx);
    };
    BN.prototype.fromRed = function fromRed() {
      assert(this.red, "fromRed works only with numbers in reduction context");
      return this.red.convertFrom(this);
    };
    BN.prototype._forceRed = function _forceRed(ctx) {
      this.red = ctx;
      return this;
    };
    BN.prototype.forceRed = function forceRed(ctx) {
      assert(!this.red, "Already a number in reduction context");
      return this._forceRed(ctx);
    };
    BN.prototype.redAdd = function redAdd(num) {
      assert(this.red, "redAdd works only with red numbers");
      return this.red.add(this, num);
    };
    BN.prototype.redIAdd = function redIAdd(num) {
      assert(this.red, "redIAdd works only with red numbers");
      return this.red.iadd(this, num);
    };
    BN.prototype.redSub = function redSub(num) {
      assert(this.red, "redSub works only with red numbers");
      return this.red.sub(this, num);
    };
    BN.prototype.redISub = function redISub(num) {
      assert(this.red, "redISub works only with red numbers");
      return this.red.isub(this, num);
    };
    BN.prototype.redShl = function redShl(num) {
      assert(this.red, "redShl works only with red numbers");
      return this.red.shl(this, num);
    };
    BN.prototype.redMul = function redMul(num) {
      assert(this.red, "redMul works only with red numbers");
      this.red._verify2(this, num);
      return this.red.mul(this, num);
    };
    BN.prototype.redIMul = function redIMul(num) {
      assert(this.red, "redMul works only with red numbers");
      this.red._verify2(this, num);
      return this.red.imul(this, num);
    };
    BN.prototype.redSqr = function redSqr() {
      assert(this.red, "redSqr works only with red numbers");
      this.red._verify1(this);
      return this.red.sqr(this);
    };
    BN.prototype.redISqr = function redISqr() {
      assert(this.red, "redISqr works only with red numbers");
      this.red._verify1(this);
      return this.red.isqr(this);
    };
    BN.prototype.redSqrt = function redSqrt() {
      assert(this.red, "redSqrt works only with red numbers");
      this.red._verify1(this);
      return this.red.sqrt(this);
    };
    BN.prototype.redInvm = function redInvm() {
      assert(this.red, "redInvm works only with red numbers");
      this.red._verify1(this);
      return this.red.invm(this);
    };
    BN.prototype.redNeg = function redNeg() {
      assert(this.red, "redNeg works only with red numbers");
      this.red._verify1(this);
      return this.red.neg(this);
    };
    BN.prototype.redPow = function redPow(num) {
      assert(this.red && !num.red, "redPow(normalNum)");
      this.red._verify1(this);
      return this.red.pow(this, num);
    };
    var primes = {
      k256: null,
      p224: null,
      p192: null,
      p25519: null
    };
    function MPrime(name, p) {
      this.name = name;
      this.p = new BN(p, 16);
      this.n = this.p.bitLength();
      this.k = new BN(1).iushln(this.n).isub(this.p);
      this.tmp = this._tmp();
    }
    MPrime.prototype._tmp = function _tmp() {
      var tmp = new BN(null);
      tmp.words = new Array(Math.ceil(this.n / 13));
      return tmp;
    };
    MPrime.prototype.ireduce = function ireduce(num) {
      var r = num;
      var rlen;
      do {
        this.split(r, this.tmp);
        r = this.imulK(r);
        r = r.iadd(this.tmp);
        rlen = r.bitLength();
      } while (rlen > this.n);
      var cmp = rlen < this.n ? -1 : r.ucmp(this.p);
      if (cmp === 0) {
        r.words[0] = 0;
        r.length = 1;
      } else if (cmp > 0) {
        r.isub(this.p);
      } else {
        if (r.strip !== undefined) {
          r.strip();
        } else {
          r._strip();
        }
      }
      return r;
    };
    MPrime.prototype.split = function split(input, out) {
      input.iushrn(this.n, 0, out);
    };
    MPrime.prototype.imulK = function imulK(num) {
      return num.imul(this.k);
    };
    function K256() {
      MPrime.call(this, "k256", "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f");
    }
    inherits(K256, MPrime);
    K256.prototype.split = function split(input, output) {
      var mask = 4194303;
      var outLen = Math.min(input.length, 9);
      for (var i = 0;i < outLen; i++) {
        output.words[i] = input.words[i];
      }
      output.length = outLen;
      if (input.length <= 9) {
        input.words[0] = 0;
        input.length = 1;
        return;
      }
      var prev = input.words[9];
      output.words[output.length++] = prev & mask;
      for (i = 10;i < input.length; i++) {
        var next = input.words[i] | 0;
        input.words[i - 10] = (next & mask) << 4 | prev >>> 22;
        prev = next;
      }
      prev >>>= 22;
      input.words[i - 10] = prev;
      if (prev === 0 && input.length > 10) {
        input.length -= 10;
      } else {
        input.length -= 9;
      }
    };
    K256.prototype.imulK = function imulK(num) {
      num.words[num.length] = 0;
      num.words[num.length + 1] = 0;
      num.length += 2;
      var lo = 0;
      for (var i = 0;i < num.length; i++) {
        var w = num.words[i] | 0;
        lo += w * 977;
        num.words[i] = lo & 67108863;
        lo = w * 64 + (lo / 67108864 | 0);
      }
      if (num.words[num.length - 1] === 0) {
        num.length--;
        if (num.words[num.length - 1] === 0) {
          num.length--;
        }
      }
      return num;
    };
    function P224() {
      MPrime.call(this, "p224", "ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001");
    }
    inherits(P224, MPrime);
    function P192() {
      MPrime.call(this, "p192", "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff");
    }
    inherits(P192, MPrime);
    function P25519() {
      MPrime.call(this, "25519", "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed");
    }
    inherits(P25519, MPrime);
    P25519.prototype.imulK = function imulK(num) {
      var carry = 0;
      for (var i = 0;i < num.length; i++) {
        var hi = (num.words[i] | 0) * 19 + carry;
        var lo = hi & 67108863;
        hi >>>= 26;
        num.words[i] = lo;
        carry = hi;
      }
      if (carry !== 0) {
        num.words[num.length++] = carry;
      }
      return num;
    };
    BN._prime = function prime(name) {
      if (primes[name])
        return primes[name];
      var prime;
      if (name === "k256") {
        prime = new K256;
      } else if (name === "p224") {
        prime = new P224;
      } else if (name === "p192") {
        prime = new P192;
      } else if (name === "p25519") {
        prime = new P25519;
      } else {
        throw new Error("Unknown prime " + name);
      }
      primes[name] = prime;
      return prime;
    };
    function Red(m) {
      if (typeof m === "string") {
        var prime = BN._prime(m);
        this.m = prime.p;
        this.prime = prime;
      } else {
        assert(m.gtn(1), "modulus must be greater than 1");
        this.m = m;
        this.prime = null;
      }
    }
    Red.prototype._verify1 = function _verify1(a) {
      assert(a.negative === 0, "red works only with positives");
      assert(a.red, "red works only with red numbers");
    };
    Red.prototype._verify2 = function _verify2(a, b) {
      assert((a.negative | b.negative) === 0, "red works only with positives");
      assert(a.red && a.red === b.red, "red works only with red numbers");
    };
    Red.prototype.imod = function imod(a) {
      if (this.prime)
        return this.prime.ireduce(a)._forceRed(this);
      return a.umod(this.m)._forceRed(this);
    };
    Red.prototype.neg = function neg(a) {
      if (a.isZero()) {
        return a.clone();
      }
      return this.m.sub(a)._forceRed(this);
    };
    Red.prototype.add = function add(a, b) {
      this._verify2(a, b);
      var res = a.add(b);
      if (res.cmp(this.m) >= 0) {
        res.isub(this.m);
      }
      return res._forceRed(this);
    };
    Red.prototype.iadd = function iadd(a, b) {
      this._verify2(a, b);
      var res = a.iadd(b);
      if (res.cmp(this.m) >= 0) {
        res.isub(this.m);
      }
      return res;
    };
    Red.prototype.sub = function sub(a, b) {
      this._verify2(a, b);
      var res = a.sub(b);
      if (res.cmpn(0) < 0) {
        res.iadd(this.m);
      }
      return res._forceRed(this);
    };
    Red.prototype.isub = function isub(a, b) {
      this._verify2(a, b);
      var res = a.isub(b);
      if (res.cmpn(0) < 0) {
        res.iadd(this.m);
      }
      return res;
    };
    Red.prototype.shl = function shl(a, num) {
      this._verify1(a);
      return this.imod(a.ushln(num));
    };
    Red.prototype.imul = function imul(a, b) {
      this._verify2(a, b);
      return this.imod(a.imul(b));
    };
    Red.prototype.mul = function mul(a, b) {
      this._verify2(a, b);
      return this.imod(a.mul(b));
    };
    Red.prototype.isqr = function isqr(a) {
      return this.imul(a, a.clone());
    };
    Red.prototype.sqr = function sqr(a) {
      return this.mul(a, a);
    };
    Red.prototype.sqrt = function sqrt(a) {
      if (a.isZero())
        return a.clone();
      var mod3 = this.m.andln(3);
      assert(mod3 % 2 === 1);
      if (mod3 === 3) {
        var pow = this.m.add(new BN(1)).iushrn(2);
        return this.pow(a, pow);
      }
      var q = this.m.subn(1);
      var s = 0;
      while (!q.isZero() && q.andln(1) === 0) {
        s++;
        q.iushrn(1);
      }
      assert(!q.isZero());
      var one = new BN(1).toRed(this);
      var nOne = one.redNeg();
      var lpow = this.m.subn(1).iushrn(1);
      var z = this.m.bitLength();
      z = new BN(2 * z * z).toRed(this);
      while (this.pow(z, lpow).cmp(nOne) !== 0) {
        z.redIAdd(nOne);
      }
      var c = this.pow(z, q);
      var r = this.pow(a, q.addn(1).iushrn(1));
      var t = this.pow(a, q);
      var m = s;
      while (t.cmp(one) !== 0) {
        var tmp = t;
        for (var i = 0;tmp.cmp(one) !== 0; i++) {
          tmp = tmp.redSqr();
        }
        assert(i < m);
        var b = this.pow(c, new BN(1).iushln(m - i - 1));
        r = r.redMul(b);
        c = b.redSqr();
        t = t.redMul(c);
        m = i;
      }
      return r;
    };
    Red.prototype.invm = function invm(a) {
      var inv = a._invmp(this.m);
      if (inv.negative !== 0) {
        inv.negative = 0;
        return this.imod(inv).redNeg();
      } else {
        return this.imod(inv);
      }
    };
    Red.prototype.pow = function pow(a, num) {
      if (num.isZero())
        return new BN(1).toRed(this);
      if (num.cmpn(1) === 0)
        return a.clone();
      var windowSize = 4;
      var wnd = new Array(1 << windowSize);
      wnd[0] = new BN(1).toRed(this);
      wnd[1] = a;
      for (var i = 2;i < wnd.length; i++) {
        wnd[i] = this.mul(wnd[i - 1], a);
      }
      var res = wnd[0];
      var current = 0;
      var currentLen = 0;
      var start = num.bitLength() % 26;
      if (start === 0) {
        start = 26;
      }
      for (i = num.length - 1;i >= 0; i--) {
        var word = num.words[i];
        for (var j = start - 1;j >= 0; j--) {
          var bit = word >> j & 1;
          if (res !== wnd[0]) {
            res = this.sqr(res);
          }
          if (bit === 0 && current === 0) {
            currentLen = 0;
            continue;
          }
          current <<= 1;
          current |= bit;
          currentLen++;
          if (currentLen !== windowSize && (i !== 0 || j !== 0))
            continue;
          res = this.mul(res, wnd[current]);
          currentLen = 0;
          current = 0;
        }
        start = 26;
      }
      return res;
    };
    Red.prototype.convertTo = function convertTo(num) {
      var r = num.umod(this.m);
      return r === num ? r.clone() : r;
    };
    Red.prototype.convertFrom = function convertFrom(num) {
      var res = num.clone();
      res.red = null;
      return res;
    };
    BN.mont = function mont(num) {
      return new Mont(num);
    };
    function Mont(m) {
      Red.call(this, m);
      this.shift = this.m.bitLength();
      if (this.shift % 26 !== 0) {
        this.shift += 26 - this.shift % 26;
      }
      this.r = new BN(1).iushln(this.shift);
      this.r2 = this.imod(this.r.sqr());
      this.rinv = this.r._invmp(this.m);
      this.minv = this.rinv.mul(this.r).isubn(1).div(this.m);
      this.minv = this.minv.umod(this.r);
      this.minv = this.r.sub(this.minv);
    }
    inherits(Mont, Red);
    Mont.prototype.convertTo = function convertTo(num) {
      return this.imod(num.ushln(this.shift));
    };
    Mont.prototype.convertFrom = function convertFrom(num) {
      var r = this.imod(num.mul(this.rinv));
      r.red = null;
      return r;
    };
    Mont.prototype.imul = function imul(a, b) {
      if (a.isZero() || b.isZero()) {
        a.words[0] = 0;
        a.length = 1;
        return a;
      }
      var t = a.imul(b);
      var c = t.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
      var u = t.isub(c).iushrn(this.shift);
      var res = u;
      if (u.cmp(this.m) >= 0) {
        res = u.isub(this.m);
      } else if (u.cmpn(0) < 0) {
        res = u.iadd(this.m);
      }
      return res._forceRed(this);
    };
    Mont.prototype.mul = function mul(a, b) {
      if (a.isZero() || b.isZero())
        return new BN(0)._forceRed(this);
      var t = a.mul(b);
      var c = t.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
      var u = t.isub(c).iushrn(this.shift);
      var res = u;
      if (u.cmp(this.m) >= 0) {
        res = u.isub(this.m);
      } else if (u.cmpn(0) < 0) {
        res = u.iadd(this.m);
      }
      return res._forceRed(this);
    };
    Mont.prototype.invm = function invm(a) {
      var res = this.imod(a._invmp(this.m).mul(this.r2));
      return res._forceRed(this);
    };
  })(typeof module === "undefined" || module, exports);
});

// node_modules/inherits/inherits_browser.js
var require_inherits_browser = __commonJS(function(exports, module) {
  if (typeof Object.create === "function") {
    module.exports = function inherits(ctor, superCtor) {
      if (superCtor) {
        ctor.super_ = superCtor;
        ctor.prototype = Object.create(superCtor.prototype, {
          constructor: {
            value: ctor,
            enumerable: false,
            writable: true,
            configurable: true
          }
        });
      }
    };
  } else {
    module.exports = function inherits(ctor, superCtor) {
      if (superCtor) {
        ctor.super_ = superCtor;
        var TempCtor = function() {};
        TempCtor.prototype = superCtor.prototype;
        ctor.prototype = new TempCtor;
        ctor.prototype.constructor = ctor;
      }
    };
  }
});

// node_modules/inherits/inherits.js
var require_inherits = __commonJS(function(exports, module) {
  try {
    util = __require("util");
    if (typeof util.inherits !== "function")
      throw "";
    module.exports = util.inherits;
  } catch (e) {
    module.exports = require_inherits_browser();
  }
  var util;
});

// node_modules/safer-buffer/safer.js
var require_safer = __commonJS(function(exports, module) {
  var buffer = __require("buffer");
  var Buffer2 = buffer.Buffer;
  var safer = {};
  var key;
  for (key in buffer) {
    if (!buffer.hasOwnProperty(key))
      continue;
    if (key === "SlowBuffer" || key === "Buffer")
      continue;
    safer[key] = buffer[key];
  }
  var Safer = safer.Buffer = {};
  for (key in Buffer2) {
    if (!Buffer2.hasOwnProperty(key))
      continue;
    if (key === "allocUnsafe" || key === "allocUnsafeSlow")
      continue;
    Safer[key] = Buffer2[key];
  }
  safer.Buffer.prototype = Buffer2.prototype;
  if (!Safer.from || Safer.from === Uint8Array.from) {
    Safer.from = function(value, encodingOrOffset, length) {
      if (typeof value === "number") {
        throw new TypeError('The "value" argument must not be of type number. Received type ' + typeof value);
      }
      if (value && typeof value.length === "undefined") {
        throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value);
      }
      return Buffer2(value, encodingOrOffset, length);
    };
  }
  if (!Safer.alloc) {
    Safer.alloc = function(size, fill, encoding) {
      if (typeof size !== "number") {
        throw new TypeError('The "size" argument must be of type number. Received type ' + typeof size);
      }
      if (size < 0 || size >= 2 * (1 << 30)) {
        throw new RangeError('The value "' + size + '" is invalid for option "size"');
      }
      var buf = Buffer2(size);
      if (!fill || fill.length === 0) {
        buf.fill(0);
      } else if (typeof encoding === "string") {
        buf.fill(fill, encoding);
      } else {
        buf.fill(fill);
      }
      return buf;
    };
  }
  if (!safer.kStringMaxLength) {
    try {
      safer.kStringMaxLength = process.binding("buffer").kStringMaxLength;
    } catch (e) {}
  }
  if (!safer.constants) {
    safer.constants = {
      MAX_LENGTH: safer.kMaxLength
    };
    if (safer.kStringMaxLength) {
      safer.constants.MAX_STRING_LENGTH = safer.kStringMaxLength;
    }
  }
  module.exports = safer;
});

// node_modules/asn1.js/lib/asn1/base/reporter.js
var require_reporter = __commonJS(function(exports) {
  var inherits = require_inherits();
  function Reporter(options) {
    this._reporterState = {
      obj: null,
      path: [],
      options: options || {},
      errors: []
    };
  }
  exports.Reporter = Reporter;
  Reporter.prototype.isError = function isError(obj) {
    return obj instanceof ReporterError;
  };
  Reporter.prototype.save = function save() {
    const state = this._reporterState;
    return { obj: state.obj, pathLen: state.path.length };
  };
  Reporter.prototype.restore = function restore(data) {
    const state = this._reporterState;
    state.obj = data.obj;
    state.path = state.path.slice(0, data.pathLen);
  };
  Reporter.prototype.enterKey = function enterKey(key) {
    return this._reporterState.path.push(key);
  };
  Reporter.prototype.exitKey = function exitKey(index) {
    const state = this._reporterState;
    state.path = state.path.slice(0, index - 1);
  };
  Reporter.prototype.leaveKey = function leaveKey(index, key, value) {
    const state = this._reporterState;
    this.exitKey(index);
    if (state.obj !== null)
      state.obj[key] = value;
  };
  Reporter.prototype.path = function path() {
    return this._reporterState.path.join("/");
  };
  Reporter.prototype.enterObject = function enterObject() {
    const state = this._reporterState;
    const prev = state.obj;
    state.obj = {};
    return prev;
  };
  Reporter.prototype.leaveObject = function leaveObject(prev) {
    const state = this._reporterState;
    const now = state.obj;
    state.obj = prev;
    return now;
  };
  Reporter.prototype.error = function error(msg) {
    let err;
    const state = this._reporterState;
    const inherited = msg instanceof ReporterError;
    if (inherited) {
      err = msg;
    } else {
      err = new ReporterError(state.path.map(function(elem) {
        return "[" + JSON.stringify(elem) + "]";
      }).join(""), msg.message || msg, msg.stack);
    }
    if (!state.options.partial)
      throw err;
    if (!inherited)
      state.errors.push(err);
    return err;
  };
  Reporter.prototype.wrapResult = function wrapResult(result) {
    const state = this._reporterState;
    if (!state.options.partial)
      return result;
    return {
      result: this.isError(result) ? null : result,
      errors: state.errors
    };
  };
  function ReporterError(path, msg) {
    this.path = path;
    this.rethrow(msg);
  }
  inherits(ReporterError, Error);
  ReporterError.prototype.rethrow = function rethrow(msg) {
    this.message = msg + " at: " + (this.path || "(shallow)");
    if (Error.captureStackTrace)
      Error.captureStackTrace(this, ReporterError);
    if (!this.stack) {
      try {
        throw new Error(this.message);
      } catch (e) {
        this.stack = e.stack;
      }
    }
    return this;
  };
});

// node_modules/asn1.js/lib/asn1/base/buffer.js
var require_buffer = __commonJS(function(exports) {
  var inherits = require_inherits();
  var Reporter = require_reporter().Reporter;
  var Buffer2 = require_safer().Buffer;
  function DecoderBuffer(base, options) {
    Reporter.call(this, options);
    if (!Buffer2.isBuffer(base)) {
      this.error("Input not Buffer");
      return;
    }
    this.base = base;
    this.offset = 0;
    this.length = base.length;
  }
  inherits(DecoderBuffer, Reporter);
  exports.DecoderBuffer = DecoderBuffer;
  DecoderBuffer.isDecoderBuffer = function isDecoderBuffer(data) {
    if (data instanceof DecoderBuffer) {
      return true;
    }
    const isCompatible = typeof data === "object" && Buffer2.isBuffer(data.base) && data.constructor.name === "DecoderBuffer" && typeof data.offset === "number" && typeof data.length === "number" && typeof data.save === "function" && typeof data.restore === "function" && typeof data.isEmpty === "function" && typeof data.readUInt8 === "function" && typeof data.skip === "function" && typeof data.raw === "function";
    return isCompatible;
  };
  DecoderBuffer.prototype.save = function save() {
    return { offset: this.offset, reporter: Reporter.prototype.save.call(this) };
  };
  DecoderBuffer.prototype.restore = function restore(save) {
    const res = new DecoderBuffer(this.base);
    res.offset = save.offset;
    res.length = this.offset;
    this.offset = save.offset;
    Reporter.prototype.restore.call(this, save.reporter);
    return res;
  };
  DecoderBuffer.prototype.isEmpty = function isEmpty() {
    return this.offset === this.length;
  };
  DecoderBuffer.prototype.readUInt8 = function readUInt8(fail) {
    if (this.offset + 1 <= this.length)
      return this.base.readUInt8(this.offset++, true);
    else
      return this.error(fail || "DecoderBuffer overrun");
  };
  DecoderBuffer.prototype.skip = function skip(bytes, fail) {
    if (!(this.offset + bytes <= this.length))
      return this.error(fail || "DecoderBuffer overrun");
    const res = new DecoderBuffer(this.base);
    res._reporterState = this._reporterState;
    res.offset = this.offset;
    res.length = this.offset + bytes;
    this.offset += bytes;
    return res;
  };
  DecoderBuffer.prototype.raw = function raw(save) {
    return this.base.slice(save ? save.offset : this.offset, this.length);
  };
  function EncoderBuffer(value, reporter) {
    if (Array.isArray(value)) {
      this.length = 0;
      this.value = value.map(function(item) {
        if (!EncoderBuffer.isEncoderBuffer(item))
          item = new EncoderBuffer(item, reporter);
        this.length += item.length;
        return item;
      }, this);
    } else if (typeof value === "number") {
      if (!(0 <= value && value <= 255))
        return reporter.error("non-byte EncoderBuffer value");
      this.value = value;
      this.length = 1;
    } else if (typeof value === "string") {
      this.value = value;
      this.length = Buffer2.byteLength(value);
    } else if (Buffer2.isBuffer(value)) {
      this.value = value;
      this.length = value.length;
    } else {
      return reporter.error("Unsupported type: " + typeof value);
    }
  }
  exports.EncoderBuffer = EncoderBuffer;
  EncoderBuffer.isEncoderBuffer = function isEncoderBuffer(data) {
    if (data instanceof EncoderBuffer) {
      return true;
    }
    const isCompatible = typeof data === "object" && data.constructor.name === "EncoderBuffer" && typeof data.length === "number" && typeof data.join === "function";
    return isCompatible;
  };
  EncoderBuffer.prototype.join = function join(out, offset) {
    if (!out)
      out = Buffer2.alloc(this.length);
    if (!offset)
      offset = 0;
    if (this.length === 0)
      return out;
    if (Array.isArray(this.value)) {
      this.value.forEach(function(item) {
        item.join(out, offset);
        offset += item.length;
      });
    } else {
      if (typeof this.value === "number")
        out[offset] = this.value;
      else if (typeof this.value === "string")
        out.write(this.value, offset);
      else if (Buffer2.isBuffer(this.value))
        this.value.copy(out, offset);
      offset += this.length;
    }
    return out;
  };
});

// node_modules/minimalistic-assert/index.js
var require_minimalistic_assert = __commonJS(function(exports, module) {
  module.exports = assert;
  function assert(val, msg) {
    if (!val)
      throw new Error(msg || "Assertion failed");
  }
  assert.equal = function assertEqual(l, r, msg) {
    if (l != r)
      throw new Error(msg || "Assertion failed: " + l + " != " + r);
  };
});

// node_modules/asn1.js/lib/asn1/base/node.js
var require_node2 = __commonJS(function(exports, module) {
  var Reporter = require_reporter().Reporter;
  var EncoderBuffer = require_buffer().EncoderBuffer;
  var DecoderBuffer = require_buffer().DecoderBuffer;
  var assert = require_minimalistic_assert();
  var tags = [
    "seq",
    "seqof",
    "set",
    "setof",
    "objid",
    "bool",
    "gentime",
    "utctime",
    "null_",
    "enum",
    "int",
    "objDesc",
    "bitstr",
    "bmpstr",
    "charstr",
    "genstr",
    "graphstr",
    "ia5str",
    "iso646str",
    "numstr",
    "octstr",
    "printstr",
    "t61str",
    "unistr",
    "utf8str",
    "videostr"
  ];
  var methods = [
    "key",
    "obj",
    "use",
    "optional",
    "explicit",
    "implicit",
    "def",
    "choice",
    "any",
    "contains"
  ].concat(tags);
  var overrided = [
    "_peekTag",
    "_decodeTag",
    "_use",
    "_decodeStr",
    "_decodeObjid",
    "_decodeTime",
    "_decodeNull",
    "_decodeInt",
    "_decodeBool",
    "_decodeList",
    "_encodeComposite",
    "_encodeStr",
    "_encodeObjid",
    "_encodeTime",
    "_encodeNull",
    "_encodeInt",
    "_encodeBool"
  ];
  function Node(enc, parent, name) {
    const state = {};
    this._baseState = state;
    state.name = name;
    state.enc = enc;
    state.parent = parent || null;
    state.children = null;
    state.tag = null;
    state.args = null;
    state.reverseArgs = null;
    state.choice = null;
    state.optional = false;
    state.any = false;
    state.obj = false;
    state.use = null;
    state.useDecoder = null;
    state.key = null;
    state["default"] = null;
    state.explicit = null;
    state.implicit = null;
    state.contains = null;
    if (!state.parent) {
      state.children = [];
      this._wrap();
    }
  }
  module.exports = Node;
  var stateProps = [
    "enc",
    "parent",
    "children",
    "tag",
    "args",
    "reverseArgs",
    "choice",
    "optional",
    "any",
    "obj",
    "use",
    "alteredUse",
    "key",
    "default",
    "explicit",
    "implicit",
    "contains"
  ];
  Node.prototype.clone = function clone() {
    const state = this._baseState;
    const cstate = {};
    stateProps.forEach(function(prop) {
      cstate[prop] = state[prop];
    });
    const res = new this.constructor(cstate.parent);
    res._baseState = cstate;
    return res;
  };
  Node.prototype._wrap = function wrap() {
    const state = this._baseState;
    methods.forEach(function(method) {
      this[method] = function _wrappedMethod() {
        const clone = new this.constructor(this);
        state.children.push(clone);
        return clone[method].apply(clone, arguments);
      };
    }, this);
  };
  Node.prototype._init = function init(body) {
    const state = this._baseState;
    assert(state.parent === null);
    body.call(this);
    state.children = state.children.filter(function(child) {
      return child._baseState.parent === this;
    }, this);
    assert.equal(state.children.length, 1, "Root node can have only one child");
  };
  Node.prototype._useArgs = function useArgs(args) {
    const state = this._baseState;
    const children = args.filter(function(arg) {
      return arg instanceof this.constructor;
    }, this);
    args = args.filter(function(arg) {
      return !(arg instanceof this.constructor);
    }, this);
    if (children.length !== 0) {
      assert(state.children === null);
      state.children = children;
      children.forEach(function(child) {
        child._baseState.parent = this;
      }, this);
    }
    if (args.length !== 0) {
      assert(state.args === null);
      state.args = args;
      state.reverseArgs = args.map(function(arg) {
        if (typeof arg !== "object" || arg.constructor !== Object)
          return arg;
        const res = {};
        Object.keys(arg).forEach(function(key) {
          if (key == (key | 0))
            key |= 0;
          const value = arg[key];
          res[value] = key;
        });
        return res;
      });
    }
  };
  overrided.forEach(function(method) {
    Node.prototype[method] = function _overrided() {
      const state = this._baseState;
      throw new Error(method + " not implemented for encoding: " + state.enc);
    };
  });
  tags.forEach(function(tag) {
    Node.prototype[tag] = function _tagMethod() {
      const state = this._baseState;
      const args = Array.prototype.slice.call(arguments);
      assert(state.tag === null);
      state.tag = tag;
      this._useArgs(args);
      return this;
    };
  });
  Node.prototype.use = function use(item) {
    assert(item);
    const state = this._baseState;
    assert(state.use === null);
    state.use = item;
    return this;
  };
  Node.prototype.optional = function optional() {
    const state = this._baseState;
    state.optional = true;
    return this;
  };
  Node.prototype.def = function def(val) {
    const state = this._baseState;
    assert(state["default"] === null);
    state["default"] = val;
    state.optional = true;
    return this;
  };
  Node.prototype.explicit = function explicit(num) {
    const state = this._baseState;
    assert(state.explicit === null && state.implicit === null);
    state.explicit = num;
    return this;
  };
  Node.prototype.implicit = function implicit(num) {
    const state = this._baseState;
    assert(state.explicit === null && state.implicit === null);
    state.implicit = num;
    return this;
  };
  Node.prototype.obj = function obj() {
    const state = this._baseState;
    const args = Array.prototype.slice.call(arguments);
    state.obj = true;
    if (args.length !== 0)
      this._useArgs(args);
    return this;
  };
  Node.prototype.key = function key(newKey) {
    const state = this._baseState;
    assert(state.key === null);
    state.key = newKey;
    return this;
  };
  Node.prototype.any = function any() {
    const state = this._baseState;
    state.any = true;
    return this;
  };
  Node.prototype.choice = function choice(obj) {
    const state = this._baseState;
    assert(state.choice === null);
    state.choice = obj;
    this._useArgs(Object.keys(obj).map(function(key) {
      return obj[key];
    }));
    return this;
  };
  Node.prototype.contains = function contains(item) {
    const state = this._baseState;
    assert(state.use === null);
    state.contains = item;
    return this;
  };
  Node.prototype._decode = function decode(input, options) {
    const state = this._baseState;
    if (state.parent === null)
      return input.wrapResult(state.children[0]._decode(input, options));
    let result = state["default"];
    let present = true;
    let prevKey = null;
    if (state.key !== null)
      prevKey = input.enterKey(state.key);
    if (state.optional) {
      let tag = null;
      if (state.explicit !== null)
        tag = state.explicit;
      else if (state.implicit !== null)
        tag = state.implicit;
      else if (state.tag !== null)
        tag = state.tag;
      if (tag === null && !state.any) {
        const save = input.save();
        try {
          if (state.choice === null)
            this._decodeGeneric(state.tag, input, options);
          else
            this._decodeChoice(input, options);
          present = true;
        } catch (e) {
          present = false;
        }
        input.restore(save);
      } else {
        present = this._peekTag(input, tag, state.any);
        if (input.isError(present))
          return present;
      }
    }
    let prevObj;
    if (state.obj && present)
      prevObj = input.enterObject();
    if (present) {
      if (state.explicit !== null) {
        const explicit = this._decodeTag(input, state.explicit);
        if (input.isError(explicit))
          return explicit;
        input = explicit;
      }
      const start = input.offset;
      if (state.use === null && state.choice === null) {
        let save;
        if (state.any)
          save = input.save();
        const body = this._decodeTag(input, state.implicit !== null ? state.implicit : state.tag, state.any);
        if (input.isError(body))
          return body;
        if (state.any)
          result = input.raw(save);
        else
          input = body;
      }
      if (options && options.track && state.tag !== null)
        options.track(input.path(), start, input.length, "tagged");
      if (options && options.track && state.tag !== null)
        options.track(input.path(), input.offset, input.length, "content");
      if (state.any) {} else if (state.choice === null) {
        result = this._decodeGeneric(state.tag, input, options);
      } else {
        result = this._decodeChoice(input, options);
      }
      if (input.isError(result))
        return result;
      if (!state.any && state.choice === null && state.children !== null) {
        state.children.forEach(function decodeChildren(child) {
          child._decode(input, options);
        });
      }
      if (state.contains && (state.tag === "octstr" || state.tag === "bitstr")) {
        const data = new DecoderBuffer(result);
        result = this._getUse(state.contains, input._reporterState.obj)._decode(data, options);
      }
    }
    if (state.obj && present)
      result = input.leaveObject(prevObj);
    if (state.key !== null && (result !== null || present === true))
      input.leaveKey(prevKey, state.key, result);
    else if (prevKey !== null)
      input.exitKey(prevKey);
    return result;
  };
  Node.prototype._decodeGeneric = function decodeGeneric(tag, input, options) {
    const state = this._baseState;
    if (tag === "seq" || tag === "set")
      return null;
    if (tag === "seqof" || tag === "setof")
      return this._decodeList(input, tag, state.args[0], options);
    else if (/str$/.test(tag))
      return this._decodeStr(input, tag, options);
    else if (tag === "objid" && state.args)
      return this._decodeObjid(input, state.args[0], state.args[1], options);
    else if (tag === "objid")
      return this._decodeObjid(input, null, null, options);
    else if (tag === "gentime" || tag === "utctime")
      return this._decodeTime(input, tag, options);
    else if (tag === "null_")
      return this._decodeNull(input, options);
    else if (tag === "bool")
      return this._decodeBool(input, options);
    else if (tag === "objDesc")
      return this._decodeStr(input, tag, options);
    else if (tag === "int" || tag === "enum")
      return this._decodeInt(input, state.args && state.args[0], options);
    if (state.use !== null) {
      return this._getUse(state.use, input._reporterState.obj)._decode(input, options);
    } else {
      return input.error("unknown tag: " + tag);
    }
  };
  Node.prototype._getUse = function _getUse(entity, obj) {
    const state = this._baseState;
    state.useDecoder = this._use(entity, obj);
    assert(state.useDecoder._baseState.parent === null);
    state.useDecoder = state.useDecoder._baseState.children[0];
    if (state.implicit !== state.useDecoder._baseState.implicit) {
      state.useDecoder = state.useDecoder.clone();
      state.useDecoder._baseState.implicit = state.implicit;
    }
    return state.useDecoder;
  };
  Node.prototype._decodeChoice = function decodeChoice(input, options) {
    const state = this._baseState;
    let result = null;
    let match = false;
    Object.keys(state.choice).some(function(key) {
      const save = input.save();
      const node = state.choice[key];
      try {
        const value = node._decode(input, options);
        if (input.isError(value))
          return false;
        result = { type: key, value };
        match = true;
      } catch (e) {
        input.restore(save);
        return false;
      }
      return true;
    }, this);
    if (!match)
      return input.error("Choice not matched");
    return result;
  };
  Node.prototype._createEncoderBuffer = function createEncoderBuffer(data) {
    return new EncoderBuffer(data, this.reporter);
  };
  Node.prototype._encode = function encode(data, reporter, parent) {
    const state = this._baseState;
    if (state["default"] !== null && state["default"] === data)
      return;
    const result = this._encodeValue(data, reporter, parent);
    if (result === undefined)
      return;
    if (this._skipDefault(result, reporter, parent))
      return;
    return result;
  };
  Node.prototype._encodeValue = function encode(data, reporter, parent) {
    const state = this._baseState;
    if (state.parent === null)
      return state.children[0]._encode(data, reporter || new Reporter);
    let result = null;
    this.reporter = reporter;
    if (state.optional && data === undefined) {
      if (state["default"] !== null)
        data = state["default"];
      else
        return;
    }
    let content = null;
    let primitive = false;
    if (state.any) {
      result = this._createEncoderBuffer(data);
    } else if (state.choice) {
      result = this._encodeChoice(data, reporter);
    } else if (state.contains) {
      content = this._getUse(state.contains, parent)._encode(data, reporter);
      primitive = true;
    } else if (state.children) {
      content = state.children.map(function(child) {
        if (child._baseState.tag === "null_")
          return child._encode(null, reporter, data);
        if (child._baseState.key === null)
          return reporter.error("Child should have a key");
        const prevKey = reporter.enterKey(child._baseState.key);
        if (typeof data !== "object")
          return reporter.error("Child expected, but input is not object");
        const res = child._encode(data[child._baseState.key], reporter, data);
        reporter.leaveKey(prevKey);
        return res;
      }, this).filter(function(child) {
        return child;
      });
      content = this._createEncoderBuffer(content);
    } else {
      if (state.tag === "seqof" || state.tag === "setof") {
        if (!(state.args && state.args.length === 1))
          return reporter.error("Too many args for : " + state.tag);
        if (!Array.isArray(data))
          return reporter.error("seqof/setof, but data is not Array");
        const child = this.clone();
        child._baseState.implicit = null;
        content = this._createEncoderBuffer(data.map(function(item) {
          const state = this._baseState;
          return this._getUse(state.args[0], data)._encode(item, reporter);
        }, child));
      } else if (state.use !== null) {
        result = this._getUse(state.use, parent)._encode(data, reporter);
      } else {
        content = this._encodePrimitive(state.tag, data);
        primitive = true;
      }
    }
    if (!state.any && state.choice === null) {
      const tag = state.implicit !== null ? state.implicit : state.tag;
      const cls = state.implicit === null ? "universal" : "context";
      if (tag === null) {
        if (state.use === null)
          reporter.error("Tag could be omitted only for .use()");
      } else {
        if (state.use === null)
          result = this._encodeComposite(tag, primitive, cls, content);
      }
    }
    if (state.explicit !== null)
      result = this._encodeComposite(state.explicit, false, "context", result);
    return result;
  };
  Node.prototype._encodeChoice = function encodeChoice(data, reporter) {
    const state = this._baseState;
    const node = state.choice[data.type];
    if (!node) {
      assert(false, data.type + " not found in " + JSON.stringify(Object.keys(state.choice)));
    }
    return node._encode(data.value, reporter);
  };
  Node.prototype._encodePrimitive = function encodePrimitive(tag, data) {
    const state = this._baseState;
    if (/str$/.test(tag))
      return this._encodeStr(data, tag);
    else if (tag === "objid" && state.args)
      return this._encodeObjid(data, state.reverseArgs[0], state.args[1]);
    else if (tag === "objid")
      return this._encodeObjid(data, null, null);
    else if (tag === "gentime" || tag === "utctime")
      return this._encodeTime(data, tag);
    else if (tag === "null_")
      return this._encodeNull();
    else if (tag === "int" || tag === "enum")
      return this._encodeInt(data, state.args && state.reverseArgs[0]);
    else if (tag === "bool")
      return this._encodeBool(data);
    else if (tag === "objDesc")
      return this._encodeStr(data, tag);
    else
      throw new Error("Unsupported tag: " + tag);
  };
  Node.prototype._isNumstr = function isNumstr(str) {
    return /^[0-9 ]*$/.test(str);
  };
  Node.prototype._isPrintstr = function isPrintstr(str) {
    return /^[A-Za-z0-9 '()+,-./:=?]*$/.test(str);
  };
});

// node_modules/asn1.js/lib/asn1/constants/der.js
var require_der = __commonJS(function(exports) {
  function reverse(map) {
    const res = {};
    Object.keys(map).forEach(function(key) {
      if ((key | 0) == key)
        key = key | 0;
      const value = map[key];
      res[value] = key;
    });
    return res;
  }
  exports.tagClass = {
    0: "universal",
    1: "application",
    2: "context",
    3: "private"
  };
  exports.tagClassByName = reverse(exports.tagClass);
  exports.tag = {
    0: "end",
    1: "bool",
    2: "int",
    3: "bitstr",
    4: "octstr",
    5: "null_",
    6: "objid",
    7: "objDesc",
    8: "external",
    9: "real",
    10: "enum",
    11: "embed",
    12: "utf8str",
    13: "relativeOid",
    16: "seq",
    17: "set",
    18: "numstr",
    19: "printstr",
    20: "t61str",
    21: "videostr",
    22: "ia5str",
    23: "utctime",
    24: "gentime",
    25: "graphstr",
    26: "iso646str",
    27: "genstr",
    28: "unistr",
    29: "charstr",
    30: "bmpstr"
  };
  exports.tagByName = reverse(exports.tag);
});

// node_modules/asn1.js/lib/asn1/encoders/der.js
var require_der2 = __commonJS(function(exports, module) {
  var inherits = require_inherits();
  var Buffer2 = require_safer().Buffer;
  var Node = require_node2();
  var der = require_der();
  function DEREncoder(entity) {
    this.enc = "der";
    this.name = entity.name;
    this.entity = entity;
    this.tree = new DERNode;
    this.tree._init(entity.body);
  }
  module.exports = DEREncoder;
  DEREncoder.prototype.encode = function encode(data, reporter) {
    return this.tree._encode(data, reporter).join();
  };
  function DERNode(parent) {
    Node.call(this, "der", parent);
  }
  inherits(DERNode, Node);
  DERNode.prototype._encodeComposite = function encodeComposite(tag, primitive, cls, content) {
    const encodedTag = encodeTag(tag, primitive, cls, this.reporter);
    if (content.length < 128) {
      const header = Buffer2.alloc(2);
      header[0] = encodedTag;
      header[1] = content.length;
      return this._createEncoderBuffer([header, content]);
    }
    let lenOctets = 1;
    for (let i = content.length;i >= 256; i >>= 8)
      lenOctets++;
    const header = Buffer2.alloc(1 + 1 + lenOctets);
    header[0] = encodedTag;
    header[1] = 128 | lenOctets;
    for (let i = 1 + lenOctets, j = content.length;j > 0; i--, j >>= 8)
      header[i] = j & 255;
    return this._createEncoderBuffer([header, content]);
  };
  DERNode.prototype._encodeStr = function encodeStr(str, tag) {
    if (tag === "bitstr") {
      return this._createEncoderBuffer([str.unused | 0, str.data]);
    } else if (tag === "bmpstr") {
      const buf = Buffer2.alloc(str.length * 2);
      for (let i = 0;i < str.length; i++) {
        buf.writeUInt16BE(str.charCodeAt(i), i * 2);
      }
      return this._createEncoderBuffer(buf);
    } else if (tag === "numstr") {
      if (!this._isNumstr(str)) {
        return this.reporter.error("Encoding of string type: numstr supports " + "only digits and space");
      }
      return this._createEncoderBuffer(str);
    } else if (tag === "printstr") {
      if (!this._isPrintstr(str)) {
        return this.reporter.error("Encoding of string type: printstr supports " + "only latin upper and lower case letters, " + "digits, space, apostrophe, left and rigth " + "parenthesis, plus sign, comma, hyphen, " + "dot, slash, colon, equal sign, " + "question mark");
      }
      return this._createEncoderBuffer(str);
    } else if (/str$/.test(tag)) {
      return this._createEncoderBuffer(str);
    } else if (tag === "objDesc") {
      return this._createEncoderBuffer(str);
    } else {
      return this.reporter.error("Encoding of string type: " + tag + " unsupported");
    }
  };
  DERNode.prototype._encodeObjid = function encodeObjid(id, values, relative) {
    if (typeof id === "string") {
      if (!values)
        return this.reporter.error("string objid given, but no values map found");
      if (!values.hasOwnProperty(id))
        return this.reporter.error("objid not found in values map");
      id = values[id].split(/[\s.]+/g);
      for (let i = 0;i < id.length; i++)
        id[i] |= 0;
    } else if (Array.isArray(id)) {
      id = id.slice();
      for (let i = 0;i < id.length; i++)
        id[i] |= 0;
    }
    if (!Array.isArray(id)) {
      return this.reporter.error("objid() should be either array or string, " + "got: " + JSON.stringify(id));
    }
    if (!relative) {
      if (id[1] >= 40)
        return this.reporter.error("Second objid identifier OOB");
      id.splice(0, 2, id[0] * 40 + id[1]);
    }
    let size = 0;
    for (let i = 0;i < id.length; i++) {
      let ident = id[i];
      for (size++;ident >= 128; ident >>= 7)
        size++;
    }
    const objid = Buffer2.alloc(size);
    let offset = objid.length - 1;
    for (let i = id.length - 1;i >= 0; i--) {
      let ident = id[i];
      objid[offset--] = ident & 127;
      while ((ident >>= 7) > 0)
        objid[offset--] = 128 | ident & 127;
    }
    return this._createEncoderBuffer(objid);
  };
  function two(num) {
    if (num < 10)
      return "0" + num;
    else
      return num;
  }
  DERNode.prototype._encodeTime = function encodeTime(time, tag) {
    let str;
    const date = new Date(time);
    if (tag === "gentime") {
      str = [
        two(date.getUTCFullYear()),
        two(date.getUTCMonth() + 1),
        two(date.getUTCDate()),
        two(date.getUTCHours()),
        two(date.getUTCMinutes()),
        two(date.getUTCSeconds()),
        "Z"
      ].join("");
    } else if (tag === "utctime") {
      str = [
        two(date.getUTCFullYear() % 100),
        two(date.getUTCMonth() + 1),
        two(date.getUTCDate()),
        two(date.getUTCHours()),
        two(date.getUTCMinutes()),
        two(date.getUTCSeconds()),
        "Z"
      ].join("");
    } else {
      this.reporter.error("Encoding " + tag + " time is not supported yet");
    }
    return this._encodeStr(str, "octstr");
  };
  DERNode.prototype._encodeNull = function encodeNull() {
    return this._createEncoderBuffer("");
  };
  DERNode.prototype._encodeInt = function encodeInt(num, values) {
    if (typeof num === "string") {
      if (!values)
        return this.reporter.error("String int or enum given, but no values map");
      if (!values.hasOwnProperty(num)) {
        return this.reporter.error("Values map doesn't contain: " + JSON.stringify(num));
      }
      num = values[num];
    }
    if (typeof num !== "number" && !Buffer2.isBuffer(num)) {
      const numArray = num.toArray();
      if (!num.sign && numArray[0] & 128) {
        numArray.unshift(0);
      }
      num = Buffer2.from(numArray);
    }
    if (Buffer2.isBuffer(num)) {
      let size = num.length;
      if (num.length === 0)
        size++;
      const out = Buffer2.alloc(size);
      num.copy(out);
      if (num.length === 0)
        out[0] = 0;
      return this._createEncoderBuffer(out);
    }
    if (num < 128)
      return this._createEncoderBuffer(num);
    if (num < 256)
      return this._createEncoderBuffer([0, num]);
    let size = 1;
    for (let i = num;i >= 256; i >>= 8)
      size++;
    const out = new Array(size);
    for (let i = out.length - 1;i >= 0; i--) {
      out[i] = num & 255;
      num >>= 8;
    }
    if (out[0] & 128) {
      out.unshift(0);
    }
    return this._createEncoderBuffer(Buffer2.from(out));
  };
  DERNode.prototype._encodeBool = function encodeBool(value) {
    return this._createEncoderBuffer(value ? 255 : 0);
  };
  DERNode.prototype._use = function use(entity, obj) {
    if (typeof entity === "function")
      entity = entity(obj);
    return entity._getEncoder("der").tree;
  };
  DERNode.prototype._skipDefault = function skipDefault(dataBuffer, reporter, parent) {
    const state = this._baseState;
    let i;
    if (state["default"] === null)
      return false;
    const data = dataBuffer.join();
    if (state.defaultBuffer === undefined)
      state.defaultBuffer = this._encodeValue(state["default"], reporter, parent).join();
    if (data.length !== state.defaultBuffer.length)
      return false;
    for (i = 0;i < data.length; i++)
      if (data[i] !== state.defaultBuffer[i])
        return false;
    return true;
  };
  function encodeTag(tag, primitive, cls, reporter) {
    let res;
    if (tag === "seqof")
      tag = "seq";
    else if (tag === "setof")
      tag = "set";
    if (der.tagByName.hasOwnProperty(tag))
      res = der.tagByName[tag];
    else if (typeof tag === "number" && (tag | 0) === tag)
      res = tag;
    else
      return reporter.error("Unknown tag: " + tag);
    if (res >= 31)
      return reporter.error("Multi-octet tag encoding unsupported");
    if (!primitive)
      res |= 32;
    res |= der.tagClassByName[cls || "universal"] << 6;
    return res;
  }
});

// node_modules/asn1.js/lib/asn1/encoders/pem.js
var require_pem = __commonJS(function(exports, module) {
  var inherits = require_inherits();
  var DEREncoder = require_der2();
  function PEMEncoder(entity) {
    DEREncoder.call(this, entity);
    this.enc = "pem";
  }
  inherits(PEMEncoder, DEREncoder);
  module.exports = PEMEncoder;
  PEMEncoder.prototype.encode = function encode(data, options) {
    const buf = DEREncoder.prototype.encode.call(this, data);
    const p = buf.toString("base64");
    const out = ["-----BEGIN " + options.label + "-----"];
    for (let i = 0;i < p.length; i += 64)
      out.push(p.slice(i, i + 64));
    out.push("-----END " + options.label + "-----");
    return out.join(`
`);
  };
});

// node_modules/asn1.js/lib/asn1/encoders/index.js
var require_encoders = __commonJS(function(exports) {
  var encoders = exports;
  encoders.der = require_der2();
  encoders.pem = require_pem();
});

// node_modules/asn1.js/lib/asn1/decoders/der.js
var require_der3 = __commonJS(function(exports, module) {
  var inherits = require_inherits();
  var bignum = require_bn();
  var DecoderBuffer = require_buffer().DecoderBuffer;
  var Node = require_node2();
  var der = require_der();
  function DERDecoder(entity) {
    this.enc = "der";
    this.name = entity.name;
    this.entity = entity;
    this.tree = new DERNode;
    this.tree._init(entity.body);
  }
  module.exports = DERDecoder;
  DERDecoder.prototype.decode = function decode(data, options) {
    if (!DecoderBuffer.isDecoderBuffer(data)) {
      data = new DecoderBuffer(data, options);
    }
    return this.tree._decode(data, options);
  };
  function DERNode(parent) {
    Node.call(this, "der", parent);
  }
  inherits(DERNode, Node);
  DERNode.prototype._peekTag = function peekTag(buffer, tag, any) {
    if (buffer.isEmpty())
      return false;
    const state = buffer.save();
    const decodedTag = derDecodeTag(buffer, 'Failed to peek tag: "' + tag + '"');
    if (buffer.isError(decodedTag))
      return decodedTag;
    buffer.restore(state);
    return decodedTag.tag === tag || decodedTag.tagStr === tag || decodedTag.tagStr + "of" === tag || any;
  };
  DERNode.prototype._decodeTag = function decodeTag(buffer, tag, any) {
    const decodedTag = derDecodeTag(buffer, 'Failed to decode tag of "' + tag + '"');
    if (buffer.isError(decodedTag))
      return decodedTag;
    let len = derDecodeLen(buffer, decodedTag.primitive, 'Failed to get length of "' + tag + '"');
    if (buffer.isError(len))
      return len;
    if (!any && decodedTag.tag !== tag && decodedTag.tagStr !== tag && decodedTag.tagStr + "of" !== tag) {
      return buffer.error('Failed to match tag: "' + tag + '"');
    }
    if (decodedTag.primitive || len !== null)
      return buffer.skip(len, 'Failed to match body of: "' + tag + '"');
    const state = buffer.save();
    const res = this._skipUntilEnd(buffer, 'Failed to skip indefinite length body: "' + this.tag + '"');
    if (buffer.isError(res))
      return res;
    len = buffer.offset - state.offset;
    buffer.restore(state);
    return buffer.skip(len, 'Failed to match body of: "' + tag + '"');
  };
  DERNode.prototype._skipUntilEnd = function skipUntilEnd(buffer, fail) {
    for (;; ) {
      const tag = derDecodeTag(buffer, fail);
      if (buffer.isError(tag))
        return tag;
      const len = derDecodeLen(buffer, tag.primitive, fail);
      if (buffer.isError(len))
        return len;
      let res;
      if (tag.primitive || len !== null)
        res = buffer.skip(len);
      else
        res = this._skipUntilEnd(buffer, fail);
      if (buffer.isError(res))
        return res;
      if (tag.tagStr === "end")
        break;
    }
  };
  DERNode.prototype._decodeList = function decodeList(buffer, tag, decoder, options) {
    const result = [];
    while (!buffer.isEmpty()) {
      const possibleEnd = this._peekTag(buffer, "end");
      if (buffer.isError(possibleEnd))
        return possibleEnd;
      const res = decoder.decode(buffer, "der", options);
      if (buffer.isError(res) && possibleEnd)
        break;
      result.push(res);
    }
    return result;
  };
  DERNode.prototype._decodeStr = function decodeStr(buffer, tag) {
    if (tag === "bitstr") {
      const unused = buffer.readUInt8();
      if (buffer.isError(unused))
        return unused;
      return { unused, data: buffer.raw() };
    } else if (tag === "bmpstr") {
      const raw = buffer.raw();
      if (raw.length % 2 === 1)
        return buffer.error("Decoding of string type: bmpstr length mismatch");
      let str = "";
      for (let i = 0;i < raw.length / 2; i++) {
        str += String.fromCharCode(raw.readUInt16BE(i * 2));
      }
      return str;
    } else if (tag === "numstr") {
      const numstr = buffer.raw().toString("ascii");
      if (!this._isNumstr(numstr)) {
        return buffer.error("Decoding of string type: " + "numstr unsupported characters");
      }
      return numstr;
    } else if (tag === "octstr") {
      return buffer.raw();
    } else if (tag === "objDesc") {
      return buffer.raw();
    } else if (tag === "printstr") {
      const printstr = buffer.raw().toString("ascii");
      if (!this._isPrintstr(printstr)) {
        return buffer.error("Decoding of string type: " + "printstr unsupported characters");
      }
      return printstr;
    } else if (/str$/.test(tag)) {
      return buffer.raw().toString();
    } else {
      return buffer.error("Decoding of string type: " + tag + " unsupported");
    }
  };
  DERNode.prototype._decodeObjid = function decodeObjid(buffer, values, relative) {
    let result;
    const identifiers = [];
    let ident = 0;
    let subident = 0;
    while (!buffer.isEmpty()) {
      subident = buffer.readUInt8();
      ident <<= 7;
      ident |= subident & 127;
      if ((subident & 128) === 0) {
        identifiers.push(ident);
        ident = 0;
      }
    }
    if (subident & 128)
      identifiers.push(ident);
    const first = identifiers[0] / 40 | 0;
    const second = identifiers[0] % 40;
    if (relative)
      result = identifiers;
    else
      result = [first, second].concat(identifiers.slice(1));
    if (values) {
      let tmp = values[result.join(" ")];
      if (tmp === undefined)
        tmp = values[result.join(".")];
      if (tmp !== undefined)
        result = tmp;
    }
    return result;
  };
  DERNode.prototype._decodeTime = function decodeTime(buffer, tag) {
    const str = buffer.raw().toString();
    let year;
    let mon;
    let day;
    let hour;
    let min;
    let sec;
    if (tag === "gentime") {
      year = str.slice(0, 4) | 0;
      mon = str.slice(4, 6) | 0;
      day = str.slice(6, 8) | 0;
      hour = str.slice(8, 10) | 0;
      min = str.slice(10, 12) | 0;
      sec = str.slice(12, 14) | 0;
    } else if (tag === "utctime") {
      year = str.slice(0, 2) | 0;
      mon = str.slice(2, 4) | 0;
      day = str.slice(4, 6) | 0;
      hour = str.slice(6, 8) | 0;
      min = str.slice(8, 10) | 0;
      sec = str.slice(10, 12) | 0;
      if (year < 70)
        year = 2000 + year;
      else
        year = 1900 + year;
    } else {
      return buffer.error("Decoding " + tag + " time is not supported yet");
    }
    return Date.UTC(year, mon - 1, day, hour, min, sec, 0);
  };
  DERNode.prototype._decodeNull = function decodeNull() {
    return null;
  };
  DERNode.prototype._decodeBool = function decodeBool(buffer) {
    const res = buffer.readUInt8();
    if (buffer.isError(res))
      return res;
    else
      return res !== 0;
  };
  DERNode.prototype._decodeInt = function decodeInt(buffer, values) {
    const raw = buffer.raw();
    let res = new bignum(raw);
    if (values)
      res = values[res.toString(10)] || res;
    return res;
  };
  DERNode.prototype._use = function use(entity, obj) {
    if (typeof entity === "function")
      entity = entity(obj);
    return entity._getDecoder("der").tree;
  };
  function derDecodeTag(buf, fail) {
    let tag2 = buf.readUInt8(fail);
    if (buf.isError(tag2))
      return tag2;
    const cls = der.tagClass[tag2 >> 6];
    const primitive = (tag2 & 32) === 0;
    if ((tag2 & 31) === 31) {
      let oct = tag2;
      tag2 = 0;
      while ((oct & 128) === 128) {
        oct = buf.readUInt8(fail);
        if (buf.isError(oct))
          return oct;
        tag2 <<= 7;
        tag2 |= oct & 127;
      }
    } else {
      tag2 &= 31;
    }
    const tagStr = der.tag[tag2];
    return {
      cls,
      primitive,
      tag: tag2,
      tagStr
    };
  }
  function derDecodeLen(buf, primitive, fail) {
    let len = buf.readUInt8(fail);
    if (buf.isError(len))
      return len;
    if (!primitive && len === 128)
      return null;
    if ((len & 128) === 0) {
      return len;
    }
    const num = len & 127;
    if (num > 4)
      return buf.error("length octect is too long");
    len = 0;
    for (let i = 0;i < num; i++) {
      len <<= 8;
      const j = buf.readUInt8(fail);
      if (buf.isError(j))
        return j;
      len |= j;
    }
    return len;
  }
});

// node_modules/asn1.js/lib/asn1/decoders/pem.js
var require_pem2 = __commonJS(function(exports, module) {
  var inherits = require_inherits();
  var Buffer2 = require_safer().Buffer;
  var DERDecoder = require_der3();
  function PEMDecoder(entity) {
    DERDecoder.call(this, entity);
    this.enc = "pem";
  }
  inherits(PEMDecoder, DERDecoder);
  module.exports = PEMDecoder;
  PEMDecoder.prototype.decode = function decode(data, options) {
    const lines = data.toString().split(/[\r\n]+/g);
    const label = options.label.toUpperCase();
    const re = /^-----(BEGIN|END) ([^-]+)-----$/;
    let start = -1;
    let end = -1;
    for (let i = 0;i < lines.length; i++) {
      const match = lines[i].match(re);
      if (match === null)
        continue;
      if (match[2] !== label)
        continue;
      if (start === -1) {
        if (match[1] !== "BEGIN")
          break;
        start = i;
      } else {
        if (match[1] !== "END")
          break;
        end = i;
        break;
      }
    }
    if (start === -1 || end === -1)
      throw new Error("PEM section not found for: " + label);
    const base64 = lines.slice(start + 1, end).join("");
    base64.replace(/[^a-z0-9+/=]+/gi, "");
    const input = Buffer2.from(base64, "base64");
    return DERDecoder.prototype.decode.call(this, input, options);
  };
});

// node_modules/asn1.js/lib/asn1/decoders/index.js
var require_decoders = __commonJS(function(exports) {
  var decoders = exports;
  decoders.der = require_der3();
  decoders.pem = require_pem2();
});

// node_modules/asn1.js/lib/asn1/api.js
var require_api = __commonJS(function(exports) {
  var encoders = require_encoders();
  var decoders = require_decoders();
  var inherits = require_inherits();
  var api = exports;
  api.define = function define(name, body) {
    return new Entity(name, body);
  };
  function Entity(name, body) {
    this.name = name;
    this.body = body;
    this.decoders = {};
    this.encoders = {};
  }
  Entity.prototype._createNamed = function createNamed(Base) {
    const name = this.name;
    function Generated(entity) {
      this._initNamed(entity, name);
    }
    inherits(Generated, Base);
    Generated.prototype._initNamed = function _initNamed(entity, name) {
      Base.call(this, entity, name);
    };
    return new Generated(this);
  };
  Entity.prototype._getDecoder = function _getDecoder(enc) {
    enc = enc || "der";
    if (!this.decoders.hasOwnProperty(enc))
      this.decoders[enc] = this._createNamed(decoders[enc]);
    return this.decoders[enc];
  };
  Entity.prototype.decode = function decode(data, enc, options) {
    return this._getDecoder(enc).decode(data, options);
  };
  Entity.prototype._getEncoder = function _getEncoder(enc) {
    enc = enc || "der";
    if (!this.encoders.hasOwnProperty(enc))
      this.encoders[enc] = this._createNamed(encoders[enc]);
    return this.encoders[enc];
  };
  Entity.prototype.encode = function encode(data, enc, reporter) {
    return this._getEncoder(enc).encode(data, reporter);
  };
});

// node_modules/asn1.js/lib/asn1/base/index.js
var require_base = __commonJS(function(exports) {
  var base = exports;
  base.Reporter = require_reporter().Reporter;
  base.DecoderBuffer = require_buffer().DecoderBuffer;
  base.EncoderBuffer = require_buffer().EncoderBuffer;
  base.Node = require_node2();
});

// node_modules/asn1.js/lib/asn1/constants/index.js
var require_constants = __commonJS(function(exports) {
  var constants = exports;
  constants._reverse = function reverse(map) {
    const res = {};
    Object.keys(map).forEach(function(key) {
      if ((key | 0) == key)
        key = key | 0;
      const value = map[key];
      res[value] = key;
    });
    return res;
  };
  constants.der = require_der();
});

// node_modules/asn1.js/lib/asn1.js
var require_asn1 = __commonJS(function(exports) {
  var asn1 = exports;
  asn1.bignum = require_bn();
  asn1.define = require_api().define;
  asn1.base = require_base();
  asn1.constants = require_constants();
  asn1.decoders = require_decoders();
  asn1.encoders = require_encoders();
});

// node_modules/safe-buffer/index.js
var require_safe_buffer = __commonJS(function(exports, module) {
  /*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
  var buffer = __require("buffer");
  var Buffer2 = buffer.Buffer;
  function copyProps(src, dst) {
    for (var key in src) {
      dst[key] = src[key];
    }
  }
  if (Buffer2.from && Buffer2.alloc && Buffer2.allocUnsafe && Buffer2.allocUnsafeSlow) {
    module.exports = buffer;
  } else {
    copyProps(buffer, exports);
    exports.Buffer = SafeBuffer;
  }
  function SafeBuffer(arg, encodingOrOffset, length) {
    return Buffer2(arg, encodingOrOffset, length);
  }
  SafeBuffer.prototype = Object.create(Buffer2.prototype);
  copyProps(Buffer2, SafeBuffer);
  SafeBuffer.from = function(arg, encodingOrOffset, length) {
    if (typeof arg === "number") {
      throw new TypeError("Argument must not be a number");
    }
    return Buffer2(arg, encodingOrOffset, length);
  };
  SafeBuffer.alloc = function(size, fill, encoding) {
    if (typeof size !== "number") {
      throw new TypeError("Argument must be a number");
    }
    var buf = Buffer2(size);
    if (fill !== undefined) {
      if (typeof encoding === "string") {
        buf.fill(fill, encoding);
      } else {
        buf.fill(fill);
      }
    } else {
      buf.fill(0);
    }
    return buf;
  };
  SafeBuffer.allocUnsafe = function(size) {
    if (typeof size !== "number") {
      throw new TypeError("Argument must be a number");
    }
    return Buffer2(size);
  };
  SafeBuffer.allocUnsafeSlow = function(size) {
    if (typeof size !== "number") {
      throw new TypeError("Argument must be a number");
    }
    return buffer.SlowBuffer(size);
  };
});

// node_modules/jws/lib/data-stream.js
var require_data_stream = __commonJS(function(exports, module) {
  var Buffer2 = require_safe_buffer().Buffer;
  var Stream = __require("stream");
  var util = __require("util");
  function DataStream(data) {
    this.buffer = null;
    this.writable = true;
    this.readable = true;
    if (!data) {
      this.buffer = Buffer2.alloc(0);
      return this;
    }
    if (typeof data.pipe === "function") {
      this.buffer = Buffer2.alloc(0);
      data.pipe(this);
      return this;
    }
    if (data.length || typeof data === "object") {
      this.buffer = data;
      this.writable = false;
      process.nextTick(function() {
        this.emit("end", data);
        this.readable = false;
        this.emit("close");
      }.bind(this));
      return this;
    }
    throw new TypeError("Unexpected data type (" + typeof data + ")");
  }
  util.inherits(DataStream, Stream);
  DataStream.prototype.write = function write(data) {
    this.buffer = Buffer2.concat([this.buffer, Buffer2.from(data)]);
    this.emit("data", data);
  };
  DataStream.prototype.end = function end(data) {
    if (data)
      this.write(data);
    this.emit("end", data);
    this.emit("close");
    this.writable = false;
    this.readable = false;
  };
  module.exports = DataStream;
});

// node_modules/ecdsa-sig-formatter/src/param-bytes-for-alg.js
var require_param_bytes_for_alg = __commonJS(function(exports, module) {
  function getParamSize(keySize) {
    var result = (keySize / 8 | 0) + (keySize % 8 === 0 ? 0 : 1);
    return result;
  }
  var paramBytesForAlg = {
    ES256: getParamSize(256),
    ES384: getParamSize(384),
    ES512: getParamSize(521)
  };
  function getParamBytesForAlg(alg) {
    var paramBytes = paramBytesForAlg[alg];
    if (paramBytes) {
      return paramBytes;
    }
    throw new Error('Unknown algorithm "' + alg + '"');
  }
  module.exports = getParamBytesForAlg;
});

// node_modules/ecdsa-sig-formatter/src/ecdsa-sig-formatter.js
var require_ecdsa_sig_formatter = __commonJS(function(exports, module) {
  var Buffer2 = require_safe_buffer().Buffer;
  var getParamBytesForAlg = require_param_bytes_for_alg();
  var MAX_OCTET = 128;
  var CLASS_UNIVERSAL = 0;
  var PRIMITIVE_BIT = 32;
  var TAG_SEQ = 16;
  var TAG_INT = 2;
  var ENCODED_TAG_SEQ = TAG_SEQ | PRIMITIVE_BIT | CLASS_UNIVERSAL << 6;
  var ENCODED_TAG_INT = TAG_INT | CLASS_UNIVERSAL << 6;
  function base64Url(base64) {
    return base64.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function signatureAsBuffer(signature) {
    if (Buffer2.isBuffer(signature)) {
      return signature;
    } else if (typeof signature === "string") {
      return Buffer2.from(signature, "base64");
    }
    throw new TypeError("ECDSA signature must be a Base64 string or a Buffer");
  }
  function derToJose(signature, alg) {
    signature = signatureAsBuffer(signature);
    var paramBytes = getParamBytesForAlg(alg);
    var maxEncodedParamLength = paramBytes + 1;
    var inputLength = signature.length;
    var offset = 0;
    if (signature[offset++] !== ENCODED_TAG_SEQ) {
      throw new Error('Could not find expected "seq"');
    }
    var seqLength = signature[offset++];
    if (seqLength === (MAX_OCTET | 1)) {
      seqLength = signature[offset++];
    }
    if (inputLength - offset < seqLength) {
      throw new Error('"seq" specified length of "' + seqLength + '", only "' + (inputLength - offset) + '" remaining');
    }
    if (signature[offset++] !== ENCODED_TAG_INT) {
      throw new Error('Could not find expected "int" for "r"');
    }
    var rLength = signature[offset++];
    if (inputLength - offset - 2 < rLength) {
      throw new Error('"r" specified length of "' + rLength + '", only "' + (inputLength - offset - 2) + '" available');
    }
    if (maxEncodedParamLength < rLength) {
      throw new Error('"r" specified length of "' + rLength + '", max of "' + maxEncodedParamLength + '" is acceptable');
    }
    var rOffset = offset;
    offset += rLength;
    if (signature[offset++] !== ENCODED_TAG_INT) {
      throw new Error('Could not find expected "int" for "s"');
    }
    var sLength = signature[offset++];
    if (inputLength - offset !== sLength) {
      throw new Error('"s" specified length of "' + sLength + '", expected "' + (inputLength - offset) + '"');
    }
    if (maxEncodedParamLength < sLength) {
      throw new Error('"s" specified length of "' + sLength + '", max of "' + maxEncodedParamLength + '" is acceptable');
    }
    var sOffset = offset;
    offset += sLength;
    if (offset !== inputLength) {
      throw new Error('Expected to consume entire buffer, but "' + (inputLength - offset) + '" bytes remain');
    }
    var rPadding = paramBytes - rLength, sPadding = paramBytes - sLength;
    var dst = Buffer2.allocUnsafe(rPadding + rLength + sPadding + sLength);
    for (offset = 0;offset < rPadding; ++offset) {
      dst[offset] = 0;
    }
    signature.copy(dst, offset, rOffset + Math.max(-rPadding, 0), rOffset + rLength);
    offset = paramBytes;
    for (var o = offset;offset < o + sPadding; ++offset) {
      dst[offset] = 0;
    }
    signature.copy(dst, offset, sOffset + Math.max(-sPadding, 0), sOffset + sLength);
    dst = dst.toString("base64");
    dst = base64Url(dst);
    return dst;
  }
  function countPadding(buf, start, stop) {
    var padding = 0;
    while (start + padding < stop && buf[start + padding] === 0) {
      ++padding;
    }
    var needsSign = buf[start + padding] >= MAX_OCTET;
    if (needsSign) {
      --padding;
    }
    return padding;
  }
  function joseToDer(signature, alg) {
    signature = signatureAsBuffer(signature);
    var paramBytes = getParamBytesForAlg(alg);
    var signatureBytes = signature.length;
    if (signatureBytes !== paramBytes * 2) {
      throw new TypeError('"' + alg + '" signatures must be "' + paramBytes * 2 + '" bytes, saw "' + signatureBytes + '"');
    }
    var rPadding = countPadding(signature, 0, paramBytes);
    var sPadding = countPadding(signature, paramBytes, signature.length);
    var rLength = paramBytes - rPadding;
    var sLength = paramBytes - sPadding;
    var rsBytes = 1 + 1 + rLength + 1 + 1 + sLength;
    var shortLength = rsBytes < MAX_OCTET;
    var dst = Buffer2.allocUnsafe((shortLength ? 2 : 3) + rsBytes);
    var offset = 0;
    dst[offset++] = ENCODED_TAG_SEQ;
    if (shortLength) {
      dst[offset++] = rsBytes;
    } else {
      dst[offset++] = MAX_OCTET | 1;
      dst[offset++] = rsBytes & 255;
    }
    dst[offset++] = ENCODED_TAG_INT;
    dst[offset++] = rLength;
    if (rPadding < 0) {
      dst[offset++] = 0;
      offset += signature.copy(dst, offset, 0, paramBytes);
    } else {
      offset += signature.copy(dst, offset, rPadding, paramBytes);
    }
    dst[offset++] = ENCODED_TAG_INT;
    dst[offset++] = sLength;
    if (sPadding < 0) {
      dst[offset++] = 0;
      signature.copy(dst, offset, paramBytes);
    } else {
      signature.copy(dst, offset, paramBytes + sPadding);
    }
    return dst;
  }
  module.exports = {
    derToJose,
    joseToDer
  };
});

// node_modules/buffer-equal-constant-time/index.js
var require_buffer_equal_constant_time = __commonJS(function(exports, module) {
  var Buffer2 = __require("buffer").Buffer;
  var SlowBuffer = __require("buffer").SlowBuffer;
  module.exports = bufferEq;
  function bufferEq(a, b) {
    if (!Buffer2.isBuffer(a) || !Buffer2.isBuffer(b)) {
      return false;
    }
    if (a.length !== b.length) {
      return false;
    }
    var c = 0;
    for (var i = 0;i < a.length; i++) {
      c |= a[i] ^ b[i];
    }
    return c === 0;
  }
  bufferEq.install = function() {
    Buffer2.prototype.equal = SlowBuffer.prototype.equal = function equal(that) {
      return bufferEq(this, that);
    };
  };
  var origBufEqual = Buffer2.prototype.equal;
  var origSlowBufEqual = SlowBuffer.prototype.equal;
  bufferEq.restore = function() {
    Buffer2.prototype.equal = origBufEqual;
    SlowBuffer.prototype.equal = origSlowBufEqual;
  };
});

// node_modules/jwa/index.js
var require_jwa = __commonJS(function(exports, module) {
  var Buffer2 = require_safe_buffer().Buffer;
  var crypto2 = __require("crypto");
  var formatEcdsa = require_ecdsa_sig_formatter();
  var util = __require("util");
  var MSG_INVALID_ALGORITHM = `"%s" is not a valid algorithm.
  Supported algorithms are:
  "HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512" and "none".`;
  var MSG_INVALID_SECRET = "secret must be a string or buffer";
  var MSG_INVALID_VERIFIER_KEY = "key must be a string or a buffer";
  var MSG_INVALID_SIGNER_KEY = "key must be a string, a buffer or an object";
  var supportsKeyObjects = typeof crypto2.createPublicKey === "function";
  if (supportsKeyObjects) {
    MSG_INVALID_VERIFIER_KEY += " or a KeyObject";
    MSG_INVALID_SECRET += "or a KeyObject";
  }
  function checkIsPublicKey(key) {
    if (Buffer2.isBuffer(key)) {
      return;
    }
    if (typeof key === "string") {
      return;
    }
    if (!supportsKeyObjects) {
      throw typeError(MSG_INVALID_VERIFIER_KEY);
    }
    if (typeof key !== "object") {
      throw typeError(MSG_INVALID_VERIFIER_KEY);
    }
    if (typeof key.type !== "string") {
      throw typeError(MSG_INVALID_VERIFIER_KEY);
    }
    if (typeof key.asymmetricKeyType !== "string") {
      throw typeError(MSG_INVALID_VERIFIER_KEY);
    }
    if (typeof key.export !== "function") {
      throw typeError(MSG_INVALID_VERIFIER_KEY);
    }
  }
  function checkIsPrivateKey(key) {
    if (Buffer2.isBuffer(key)) {
      return;
    }
    if (typeof key === "string") {
      return;
    }
    if (typeof key === "object") {
      return;
    }
    throw typeError(MSG_INVALID_SIGNER_KEY);
  }
  function checkIsSecretKey(key) {
    if (Buffer2.isBuffer(key)) {
      return;
    }
    if (typeof key === "string") {
      return key;
    }
    if (!supportsKeyObjects) {
      throw typeError(MSG_INVALID_SECRET);
    }
    if (typeof key !== "object") {
      throw typeError(MSG_INVALID_SECRET);
    }
    if (key.type !== "secret") {
      throw typeError(MSG_INVALID_SECRET);
    }
    if (typeof key.export !== "function") {
      throw typeError(MSG_INVALID_SECRET);
    }
  }
  function fromBase64(base64) {
    return base64.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function toBase64(base64url) {
    base64url = base64url.toString();
    var padding = 4 - base64url.length % 4;
    if (padding !== 4) {
      for (var i = 0;i < padding; ++i) {
        base64url += "=";
      }
    }
    return base64url.replace(/\-/g, "+").replace(/_/g, "/");
  }
  function typeError(template) {
    var args = [].slice.call(arguments, 1);
    var errMsg = util.format.bind(util, template).apply(null, args);
    return new TypeError(errMsg);
  }
  function bufferOrString(obj) {
    return Buffer2.isBuffer(obj) || typeof obj === "string";
  }
  function normalizeInput(thing) {
    if (!bufferOrString(thing))
      thing = JSON.stringify(thing);
    return thing;
  }
  function createHmacSigner(bits) {
    return function sign(thing, secret) {
      checkIsSecretKey(secret);
      thing = normalizeInput(thing);
      var hmac = crypto2.createHmac("sha" + bits, secret);
      var sig = (hmac.update(thing), hmac.digest("base64"));
      return fromBase64(sig);
    };
  }
  var bufferEqual;
  var timingSafeEqual = "timingSafeEqual" in crypto2 ? function timingSafeEqual(a, b) {
    if (a.byteLength !== b.byteLength) {
      return false;
    }
    return crypto2.timingSafeEqual(a, b);
  } : function timingSafeEqual(a, b) {
    if (!bufferEqual) {
      bufferEqual = require_buffer_equal_constant_time();
    }
    return bufferEqual(a, b);
  };
  function createHmacVerifier(bits) {
    return function verify(thing, signature, secret) {
      var computedSig = createHmacSigner(bits)(thing, secret);
      return timingSafeEqual(Buffer2.from(signature), Buffer2.from(computedSig));
    };
  }
  function createKeySigner(bits) {
    return function sign(thing, privateKey) {
      checkIsPrivateKey(privateKey);
      thing = normalizeInput(thing);
      var signer = crypto2.createSign("RSA-SHA" + bits);
      var sig = (signer.update(thing), signer.sign(privateKey, "base64"));
      return fromBase64(sig);
    };
  }
  function createKeyVerifier(bits) {
    return function verify(thing, signature, publicKey) {
      checkIsPublicKey(publicKey);
      thing = normalizeInput(thing);
      signature = toBase64(signature);
      var verifier = crypto2.createVerify("RSA-SHA" + bits);
      verifier.update(thing);
      return verifier.verify(publicKey, signature, "base64");
    };
  }
  function createPSSKeySigner(bits) {
    return function sign(thing, privateKey) {
      checkIsPrivateKey(privateKey);
      thing = normalizeInput(thing);
      var signer = crypto2.createSign("RSA-SHA" + bits);
      var sig = (signer.update(thing), signer.sign({
        key: privateKey,
        padding: crypto2.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: crypto2.constants.RSA_PSS_SALTLEN_DIGEST
      }, "base64"));
      return fromBase64(sig);
    };
  }
  function createPSSKeyVerifier(bits) {
    return function verify(thing, signature, publicKey) {
      checkIsPublicKey(publicKey);
      thing = normalizeInput(thing);
      signature = toBase64(signature);
      var verifier = crypto2.createVerify("RSA-SHA" + bits);
      verifier.update(thing);
      return verifier.verify({
        key: publicKey,
        padding: crypto2.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: crypto2.constants.RSA_PSS_SALTLEN_DIGEST
      }, signature, "base64");
    };
  }
  function createECDSASigner(bits) {
    var inner = createKeySigner(bits);
    return function sign() {
      var signature = inner.apply(null, arguments);
      signature = formatEcdsa.derToJose(signature, "ES" + bits);
      return signature;
    };
  }
  function createECDSAVerifer(bits) {
    var inner = createKeyVerifier(bits);
    return function verify(thing, signature, publicKey) {
      signature = formatEcdsa.joseToDer(signature, "ES" + bits).toString("base64");
      var result = inner(thing, signature, publicKey);
      return result;
    };
  }
  function createNoneSigner() {
    return function sign() {
      return "";
    };
  }
  function createNoneVerifier() {
    return function verify(thing, signature) {
      return signature === "";
    };
  }
  module.exports = function jwa(algorithm) {
    var signerFactories = {
      hs: createHmacSigner,
      rs: createKeySigner,
      ps: createPSSKeySigner,
      es: createECDSASigner,
      none: createNoneSigner
    };
    var verifierFactories = {
      hs: createHmacVerifier,
      rs: createKeyVerifier,
      ps: createPSSKeyVerifier,
      es: createECDSAVerifer,
      none: createNoneVerifier
    };
    var match = algorithm.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/);
    if (!match)
      throw typeError(MSG_INVALID_ALGORITHM, algorithm);
    var algo = (match[1] || match[3]).toLowerCase();
    var bits = match[2];
    return {
      sign: signerFactories[algo](bits),
      verify: verifierFactories[algo](bits)
    };
  };
});

// node_modules/jws/lib/tostring.js
var require_tostring = __commonJS(function(exports, module) {
  var Buffer2 = __require("buffer").Buffer;
  module.exports = function toString(obj) {
    if (typeof obj === "string")
      return obj;
    if (typeof obj === "number" || Buffer2.isBuffer(obj))
      return obj.toString();
    return JSON.stringify(obj);
  };
});

// node_modules/jws/lib/sign-stream.js
var require_sign_stream = __commonJS(function(exports, module) {
  var Buffer2 = require_safe_buffer().Buffer;
  var DataStream = require_data_stream();
  var jwa = require_jwa();
  var Stream = __require("stream");
  var toString = require_tostring();
  var util = __require("util");
  function base64url(string, encoding) {
    return Buffer2.from(string, encoding).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function jwsSecuredInput(header, payload, encoding) {
    encoding = encoding || "utf8";
    var encodedHeader = base64url(toString(header), "binary");
    var encodedPayload = base64url(toString(payload), encoding);
    return util.format("%s.%s", encodedHeader, encodedPayload);
  }
  function jwsSign(opts) {
    var header = opts.header;
    var payload = opts.payload;
    var secretOrKey = opts.secret || opts.privateKey;
    var encoding = opts.encoding;
    var algo = jwa(header.alg);
    var securedInput = jwsSecuredInput(header, payload, encoding);
    var signature = algo.sign(securedInput, secretOrKey);
    return util.format("%s.%s", securedInput, signature);
  }
  function SignStream(opts) {
    var secret = opts.secret;
    secret = secret == null ? opts.privateKey : secret;
    secret = secret == null ? opts.key : secret;
    if (/^hs/i.test(opts.header.alg) === true && secret == null) {
      throw new TypeError("secret must be a string or buffer or a KeyObject");
    }
    var secretStream = new DataStream(secret);
    this.readable = true;
    this.header = opts.header;
    this.encoding = opts.encoding;
    this.secret = this.privateKey = this.key = secretStream;
    this.payload = new DataStream(opts.payload);
    this.secret.once("close", function() {
      if (!this.payload.writable && this.readable)
        this.sign();
    }.bind(this));
    this.payload.once("close", function() {
      if (!this.secret.writable && this.readable)
        this.sign();
    }.bind(this));
  }
  util.inherits(SignStream, Stream);
  SignStream.prototype.sign = function sign() {
    try {
      var signature = jwsSign({
        header: this.header,
        payload: this.payload.buffer,
        secret: this.secret.buffer,
        encoding: this.encoding
      });
      this.emit("done", signature);
      this.emit("data", signature);
      this.emit("end");
      this.readable = false;
      return signature;
    } catch (e) {
      this.readable = false;
      this.emit("error", e);
      this.emit("close");
    }
  };
  SignStream.sign = jwsSign;
  module.exports = SignStream;
});

// node_modules/jws/lib/verify-stream.js
var require_verify_stream = __commonJS(function(exports, module) {
  var Buffer2 = require_safe_buffer().Buffer;
  var DataStream = require_data_stream();
  var jwa = require_jwa();
  var Stream = __require("stream");
  var toString = require_tostring();
  var util = __require("util");
  var JWS_REGEX = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;
  function isObject(thing) {
    return Object.prototype.toString.call(thing) === "[object Object]";
  }
  function safeJsonParse(thing) {
    if (isObject(thing))
      return thing;
    try {
      return JSON.parse(thing);
    } catch (e) {
      return;
    }
  }
  function headerFromJWS(jwsSig) {
    var encodedHeader = jwsSig.split(".", 1)[0];
    return safeJsonParse(Buffer2.from(encodedHeader, "base64").toString("binary"));
  }
  function securedInputFromJWS(jwsSig) {
    return jwsSig.split(".", 2).join(".");
  }
  function signatureFromJWS(jwsSig) {
    return jwsSig.split(".")[2];
  }
  function payloadFromJWS(jwsSig, encoding) {
    encoding = encoding || "utf8";
    var payload = jwsSig.split(".")[1];
    return Buffer2.from(payload, "base64").toString(encoding);
  }
  function isValidJws(string) {
    return JWS_REGEX.test(string) && !!headerFromJWS(string);
  }
  function jwsVerify(jwsSig, algorithm, secretOrKey) {
    if (!algorithm) {
      var err = new Error("Missing algorithm parameter for jws.verify");
      err.code = "MISSING_ALGORITHM";
      throw err;
    }
    jwsSig = toString(jwsSig);
    var signature = signatureFromJWS(jwsSig);
    var securedInput = securedInputFromJWS(jwsSig);
    var algo = jwa(algorithm);
    return algo.verify(securedInput, signature, secretOrKey);
  }
  function jwsDecode(jwsSig, opts) {
    opts = opts || {};
    jwsSig = toString(jwsSig);
    if (!isValidJws(jwsSig))
      return null;
    var header = headerFromJWS(jwsSig);
    if (!header)
      return null;
    var payload = payloadFromJWS(jwsSig);
    if (header.typ === "JWT" || opts.json)
      payload = JSON.parse(payload, opts.encoding);
    return {
      header,
      payload,
      signature: signatureFromJWS(jwsSig)
    };
  }
  function VerifyStream(opts) {
    opts = opts || {};
    var secretOrKey = opts.secret;
    secretOrKey = secretOrKey == null ? opts.publicKey : secretOrKey;
    secretOrKey = secretOrKey == null ? opts.key : secretOrKey;
    if (/^hs/i.test(opts.algorithm) === true && secretOrKey == null) {
      throw new TypeError("secret must be a string or buffer or a KeyObject");
    }
    var secretStream = new DataStream(secretOrKey);
    this.readable = true;
    this.algorithm = opts.algorithm;
    this.encoding = opts.encoding;
    this.secret = this.publicKey = this.key = secretStream;
    this.signature = new DataStream(opts.signature);
    this.secret.once("close", function() {
      if (!this.signature.writable && this.readable)
        this.verify();
    }.bind(this));
    this.signature.once("close", function() {
      if (!this.secret.writable && this.readable)
        this.verify();
    }.bind(this));
  }
  util.inherits(VerifyStream, Stream);
  VerifyStream.prototype.verify = function verify() {
    try {
      var valid = jwsVerify(this.signature.buffer, this.algorithm, this.key.buffer);
      var obj = jwsDecode(this.signature.buffer, this.encoding);
      this.emit("done", valid, obj);
      this.emit("data", valid);
      this.emit("end");
      this.readable = false;
      return valid;
    } catch (e) {
      this.readable = false;
      this.emit("error", e);
      this.emit("close");
    }
  };
  VerifyStream.decode = jwsDecode;
  VerifyStream.isValid = isValidJws;
  VerifyStream.verify = jwsVerify;
  module.exports = VerifyStream;
});

// node_modules/http_ece/ece.js
var require_ece = __commonJS(function(exports, module) {
  var crypto2 = __require("crypto");
  var AES_GCM = "aes-128-gcm";
  var PAD_SIZE = { aes128gcm: 1, aesgcm: 2 };
  var TAG_LENGTH = 16;
  var KEY_LENGTH = 16;
  var NONCE_LENGTH = 12;
  var SHA_256_LENGTH = 32;
  var MODE_ENCRYPT = "encrypt";
  var MODE_DECRYPT = "decrypt";
  var keylog;
  if (process.env.ECE_KEYLOG === "1") {
    keylog = function(m, k) {
      console.warn(m + " [" + k.length + "]: " + k.toString("base64url"));
      return k;
    };
  } else {
    keylog = function(m, k) {
      return k;
    };
  }
  function decode(b) {
    if (typeof b === "string") {
      return Buffer.from(b, "base64url");
    }
    return b;
  }
  function HMAC_hash(key, input) {
    var hmac = crypto2.createHmac("sha256", key);
    hmac.update(input);
    return hmac.digest();
  }
  function HKDF_extract(salt, ikm) {
    keylog("salt", salt);
    keylog("ikm", ikm);
    return keylog("extract", HMAC_hash(salt, ikm));
  }
  function HKDF_expand(prk, info, l) {
    keylog("prk", prk);
    keylog("info", info);
    var output = Buffer.alloc(0);
    var T = Buffer.alloc(0);
    info = Buffer.from(info, "ascii");
    var counter = 0;
    var cbuf = Buffer.alloc(1);
    while (output.length < l) {
      cbuf.writeUIntBE(++counter, 0, 1);
      T = HMAC_hash(prk, Buffer.concat([T, info, cbuf]));
      output = Buffer.concat([output, T]);
    }
    return keylog("expand", output.slice(0, l));
  }
  function HKDF(salt, ikm, info, len) {
    return HKDF_expand(HKDF_extract(salt, ikm), info, len);
  }
  function info(base, context) {
    var result = Buffer.concat([
      Buffer.from("Content-Encoding: " + base + "\x00", "ascii"),
      context
    ]);
    keylog("info " + base, result);
    return result;
  }
  function lengthPrefix(buffer) {
    var b = Buffer.concat([Buffer.alloc(2), buffer]);
    b.writeUIntBE(buffer.length, 0, 2);
    return b;
  }
  function extractDH(header, mode) {
    var key = header.privateKey;
    var senderPubKey, receiverPubKey;
    if (mode === MODE_ENCRYPT) {
      senderPubKey = key.getPublicKey();
      receiverPubKey = header.dh;
    } else if (mode === MODE_DECRYPT) {
      senderPubKey = header.dh;
      receiverPubKey = key.getPublicKey();
    } else {
      throw new Error("Unknown mode only " + MODE_ENCRYPT + " and " + MODE_DECRYPT + " supported");
    }
    return {
      secret: key.computeSecret(header.dh),
      context: Buffer.concat([
        Buffer.from(header.keylabel, "ascii"),
        Buffer.from([0]),
        lengthPrefix(receiverPubKey),
        lengthPrefix(senderPubKey)
      ])
    };
  }
  function extractSecretAndContext(header, mode) {
    var result = { secret: null, context: Buffer.alloc(0) };
    if (header.key) {
      result.secret = header.key;
      if (result.secret.length !== KEY_LENGTH) {
        throw new Error("An explicit key must be " + KEY_LENGTH + " bytes");
      }
    } else if (header.dh) {
      result = extractDH(header, mode);
    } else if (typeof header.keyid !== undefined) {
      result.secret = header.keymap[header.keyid];
    }
    if (!result.secret) {
      throw new Error("Unable to determine key");
    }
    keylog("secret", result.secret);
    keylog("context", result.context);
    if (header.authSecret) {
      result.secret = HKDF(header.authSecret, result.secret, info("auth", Buffer.alloc(0)), SHA_256_LENGTH);
      keylog("authsecret", result.secret);
    }
    return result;
  }
  function webpushSecret(header, mode) {
    if (!header.authSecret) {
      throw new Error("No authentication secret for webpush");
    }
    keylog("authsecret", header.authSecret);
    var remotePubKey, senderPubKey, receiverPubKey;
    if (mode === MODE_ENCRYPT) {
      senderPubKey = header.privateKey.getPublicKey();
      remotePubKey = receiverPubKey = header.dh;
    } else if (mode === MODE_DECRYPT) {
      remotePubKey = senderPubKey = header.keyid;
      receiverPubKey = header.privateKey.getPublicKey();
    } else {
      throw new Error("Unknown mode only " + MODE_ENCRYPT + " and " + MODE_DECRYPT + " supported");
    }
    keylog("remote pubkey", remotePubKey);
    keylog("sender pubkey", senderPubKey);
    keylog("receiver pubkey", receiverPubKey);
    return keylog("secret dh", HKDF(header.authSecret, header.privateKey.computeSecret(remotePubKey), Buffer.concat([
      Buffer.from("WebPush: info\x00"),
      receiverPubKey,
      senderPubKey
    ]), SHA_256_LENGTH));
  }
  function extractSecret(header, mode, keyLookupCallback) {
    if (keyLookupCallback) {
      if (!isFunction(keyLookupCallback)) {
        throw new Error("Callback is not a function");
      }
    }
    if (header.key) {
      if (header.key.length !== KEY_LENGTH) {
        throw new Error("An explicit key must be " + KEY_LENGTH + " bytes");
      }
      return keylog("secret key", header.key);
    }
    if (!header.privateKey) {
      if (!keyLookupCallback) {
        var key = header.keymap && header.keymap[header.keyid];
      } else {
        var key = keyLookupCallback(header.keyid);
      }
      if (!key) {
        throw new Error('No saved key (keyid: "' + header.keyid + '")');
      }
      return key;
    }
    return webpushSecret(header, mode);
  }
  function deriveKeyAndNonce(header, mode, lookupKeyCallback) {
    if (!header.salt) {
      throw new Error("must include a salt parameter for " + header.version);
    }
    var keyInfo;
    var nonceInfo;
    var secret;
    if (header.version === "aesgcm") {
      var s = extractSecretAndContext(header, mode, lookupKeyCallback);
      keyInfo = info("aesgcm", s.context);
      nonceInfo = info("nonce", s.context);
      secret = s.secret;
    } else if (header.version === "aes128gcm") {
      keyInfo = Buffer.from("Content-Encoding: aes128gcm\x00");
      nonceInfo = Buffer.from("Content-Encoding: nonce\x00");
      secret = extractSecret(header, mode, lookupKeyCallback);
    } else {
      throw new Error("Unable to set context for mode " + header.version);
    }
    var prk = HKDF_extract(header.salt, secret);
    var result = {
      key: HKDF_expand(prk, keyInfo, KEY_LENGTH),
      nonce: HKDF_expand(prk, nonceInfo, NONCE_LENGTH)
    };
    keylog("key", result.key);
    keylog("nonce base", result.nonce);
    return result;
  }
  function parseParams(params) {
    var header = {};
    header.version = params.version || "aes128gcm";
    header.rs = parseInt(params.rs, 10);
    if (isNaN(header.rs)) {
      header.rs = 4096;
    }
    var overhead = PAD_SIZE[header.version];
    if (header.version === "aes128gcm") {
      overhead += TAG_LENGTH;
    }
    if (header.rs <= overhead) {
      throw new Error("The rs parameter has to be greater than " + overhead);
    }
    if (params.salt) {
      header.salt = decode(params.salt);
      if (header.salt.length !== KEY_LENGTH) {
        throw new Error("The salt parameter must be " + KEY_LENGTH + " bytes");
      }
    }
    header.keyid = params.keyid;
    if (params.key) {
      header.key = decode(params.key);
    } else {
      header.privateKey = params.privateKey;
      if (!header.privateKey) {
        header.keymap = params.keymap;
      }
      if (header.version !== "aes128gcm") {
        header.keylabel = params.keylabel || "P-256";
      }
      if (params.dh) {
        header.dh = decode(params.dh);
      }
    }
    if (params.authSecret) {
      header.authSecret = decode(params.authSecret);
    }
    return header;
  }
  function generateNonce(base, counter) {
    var nonce = Buffer.from(base);
    var m = nonce.readUIntBE(nonce.length - 6, 6);
    var x = ((m ^ counter) & 16777215) + ((m / 16777216 ^ counter / 16777216) & 16777215) * 16777216;
    nonce.writeUIntBE(x, nonce.length - 6, 6);
    keylog("nonce" + counter, nonce);
    return nonce;
  }
  function readHeader(buffer, header) {
    var idsz = buffer.readUIntBE(20, 1);
    header.salt = buffer.slice(0, KEY_LENGTH);
    header.rs = buffer.readUIntBE(KEY_LENGTH, 4);
    header.keyid = buffer.slice(21, 21 + idsz);
    return 21 + idsz;
  }
  function unpadLegacy(data, version) {
    var padSize = PAD_SIZE[version];
    var pad = data.readUIntBE(0, padSize);
    if (pad + padSize > data.length) {
      throw new Error("padding exceeds block size");
    }
    keylog("padding", data.slice(0, padSize + pad));
    var padCheck = Buffer.alloc(pad);
    padCheck.fill(0);
    if (padCheck.compare(data.slice(padSize, padSize + pad)) !== 0) {
      throw new Error("invalid padding");
    }
    return data.slice(padSize + pad);
  }
  function unpad(data, last) {
    var i = data.length - 1;
    while (i >= 0) {
      if (data[i]) {
        if (last) {
          if (data[i] !== 2) {
            throw new Error("last record needs to start padding with a 2");
          }
        } else {
          if (data[i] !== 1) {
            throw new Error("last record needs to start padding with a 2");
          }
        }
        return data.slice(0, i);
      }
      --i;
    }
    throw new Error("all zero plaintext");
  }
  function decryptRecord(key, counter, buffer, header, last) {
    keylog("decrypt", buffer);
    var nonce = generateNonce(key.nonce, counter);
    var gcm = crypto2.createDecipheriv(AES_GCM, key.key, nonce);
    gcm.setAuthTag(buffer.slice(buffer.length - TAG_LENGTH));
    var data = gcm.update(buffer.slice(0, buffer.length - TAG_LENGTH));
    data = Buffer.concat([data, gcm.final()]);
    keylog("decrypted", data);
    if (header.version !== "aes128gcm") {
      return unpadLegacy(data, header.version);
    }
    return unpad(data, last);
  }
  function decrypt(buffer, params, keyLookupCallback) {
    var header = parseParams(params);
    if (header.version === "aes128gcm") {
      var headerLength = readHeader(buffer, header);
      buffer = buffer.slice(headerLength);
    }
    var key = deriveKeyAndNonce(header, MODE_DECRYPT, keyLookupCallback);
    var start = 0;
    var result = Buffer.alloc(0);
    var chunkSize = header.rs;
    if (header.version !== "aes128gcm") {
      chunkSize += TAG_LENGTH;
    }
    for (var i = 0;start < buffer.length; ++i) {
      var end = start + chunkSize;
      if (header.version !== "aes128gcm" && end === buffer.length) {
        throw new Error("Truncated payload");
      }
      end = Math.min(end, buffer.length);
      if (end - start <= TAG_LENGTH) {
        throw new Error("Invalid block: too small at " + i);
      }
      var block = decryptRecord(key, i, buffer.slice(start, end), header, end >= buffer.length);
      result = Buffer.concat([result, block]);
      start = end;
    }
    return result;
  }
  function encryptRecord(key, counter, buffer, pad, header, last) {
    keylog("encrypt", buffer);
    pad = pad || 0;
    var nonce = generateNonce(key.nonce, counter);
    var gcm = crypto2.createCipheriv(AES_GCM, key.key, nonce);
    var ciphertext = [];
    var padSize = PAD_SIZE[header.version];
    var padding = Buffer.alloc(pad + padSize);
    padding.fill(0);
    if (header.version !== "aes128gcm") {
      padding.writeUIntBE(pad, 0, padSize);
      keylog("padding", padding);
      ciphertext.push(gcm.update(padding));
      ciphertext.push(gcm.update(buffer));
      if (!last && padding.length + buffer.length < header.rs) {
        throw new Error("Unable to pad to record size");
      }
    } else {
      ciphertext.push(gcm.update(buffer));
      padding.writeUIntBE(last ? 2 : 1, 0, 1);
      keylog("padding", padding);
      ciphertext.push(gcm.update(padding));
    }
    gcm.final();
    var tag = gcm.getAuthTag();
    if (tag.length !== TAG_LENGTH) {
      throw new Error("invalid tag generated");
    }
    ciphertext.push(tag);
    return keylog("encrypted", Buffer.concat(ciphertext));
  }
  function writeHeader(header) {
    var ints = Buffer.alloc(5);
    var keyid = Buffer.from(header.keyid || []);
    if (keyid.length > 255) {
      throw new Error("keyid is too large");
    }
    ints.writeUIntBE(header.rs, 0, 4);
    ints.writeUIntBE(keyid.length, 4, 1);
    return Buffer.concat([header.salt, ints, keyid]);
  }
  function encrypt(buffer, params, keyLookupCallback) {
    if (!Buffer.isBuffer(buffer)) {
      throw new Error("buffer argument must be a Buffer");
    }
    var header = parseParams(params);
    if (!header.salt) {
      header.salt = crypto2.randomBytes(KEY_LENGTH);
    }
    var result;
    if (header.version === "aes128gcm") {
      if (header.privateKey && !header.keyid) {
        header.keyid = header.privateKey.getPublicKey();
      }
      result = writeHeader(header);
    } else {
      result = Buffer.alloc(0);
    }
    var key = deriveKeyAndNonce(header, MODE_ENCRYPT, keyLookupCallback);
    var start = 0;
    var padSize = PAD_SIZE[header.version];
    var overhead = padSize;
    if (header.version === "aes128gcm") {
      overhead += TAG_LENGTH;
    }
    var pad = isNaN(parseInt(params.pad, 10)) ? 0 : parseInt(params.pad, 10);
    var counter = 0;
    var last = false;
    while (!last) {
      var recordPad = Math.min(header.rs - overhead - 1, pad);
      if (header.version !== "aes128gcm") {
        recordPad = Math.min((1 << padSize * 8) - 1, recordPad);
      }
      if (pad > 0 && recordPad === 0) {
        ++recordPad;
      }
      pad -= recordPad;
      var end = start + header.rs - overhead - recordPad;
      if (header.version !== "aes128gcm") {
        last = end > buffer.length;
      } else {
        last = end >= buffer.length;
      }
      last = last && pad <= 0;
      var block = encryptRecord(key, counter, buffer.slice(start, end), recordPad, header, last);
      result = Buffer.concat([result, block]);
      start = end;
      ++counter;
    }
    return result;
  }
  function isFunction(object) {
    return typeof object === "function";
  }
  module.exports = {
    decrypt,
    encrypt
  };
});

// node_modules/jws/index.js
var exports_jws = {};
__exportCjs(exports_jws, {
  ALGORITHMS: () => $ALGORITHMS,
  sign: () => $sign,
  verify: () => $verify,
  decode: () => $decode,
  isValid: () => $isValid,
  createSign: () => $createSign,
  createVerify: () => $createVerify
}, {
  ALGORITHMS: (value) => $ALGORITHMS = value,
  sign: (value) => $sign = value,
  verify: (value) => $verify = value,
  decode: (value) => $decode = value,
  isValid: (value) => $isValid = value,
  createSign: (value) => $createSign = value,
  createVerify: (value) => $createVerify = value
});

// server/standalone.ts
import { Database as Database2 } from "bun:sqlite";

// node_modules/drizzle-orm/bun-sqlite/driver.js
import { Database } from "bun:sqlite";

// node_modules/drizzle-orm/entity.js
var entityKind = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind = Symbol.for("drizzle:hasOwnEntityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

// node_modules/drizzle-orm/logger.js
class ConsoleLogWriter {
  static [entityKind] = "ConsoleLogWriter";
  write(message) {
    console.log(message);
  }
}

class DefaultLogger {
  static [entityKind] = "DefaultLogger";
  writer;
  constructor(config) {
    this.writer = config?.writer ?? new ConsoleLogWriter;
  }
  logQuery(query, params) {
    const stringifiedParams = params.map((p) => {
      try {
        return JSON.stringify(p);
      } catch {
        return String(p);
      }
    });
    const paramsStr = stringifiedParams.length ? ` -- params: [${stringifiedParams.join(", ")}]` : "";
    this.writer.write(`Query: ${query}${paramsStr}`);
  }
}

class NoopLogger {
  static [entityKind] = "NoopLogger";
  logQuery() {}
}

// node_modules/drizzle-orm/table.utils.js
var TableName = Symbol.for("drizzle:Name");

// node_modules/drizzle-orm/table.js
var Schema = Symbol.for("drizzle:Schema");
var Columns = Symbol.for("drizzle:Columns");
var ExtraConfigColumns = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = Symbol.for("drizzle:OriginalName");
var BaseName = Symbol.for("drizzle:BaseName");
var IsAlias = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = Symbol.for("drizzle:IsDrizzleTable");

class Table {
  static [entityKind] = "Table";
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  [TableName];
  [OriginalName];
  [Schema];
  [Columns];
  [ExtraConfigColumns];
  [BaseName];
  [IsAlias] = false;
  [IsDrizzleTable] = true;
  [ExtraConfigBuilder] = undefined;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
}
function getTableName(table) {
  return table[TableName];
}
function getTableUniqueName(table) {
  return `${table[Schema] ?? "public"}.${table[TableName]}`;
}

// node_modules/drizzle-orm/column.js
class Column {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

// node_modules/drizzle-orm/tracing-utils.js
function iife(fn, ...args) {
  return fn(...args);
}

// node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}

// node_modules/drizzle-orm/subquery.js
class Subquery {
  static [entityKind] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}

class WithSubquery extends Subquery {
  static [entityKind] = "WithSubquery";
}

// node_modules/drizzle-orm/version.js
var version = "0.45.2";

// node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version);
    }
    return iife((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel, rawTracer);
  }
};

// node_modules/drizzle-orm/view-common.js
var ViewBaseConfig = Symbol.for("drizzle:ViewBaseConfig");

// node_modules/drizzle-orm/sql/sql.js
function isSQLWrapper(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk {
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
}

class SQL {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table.Symbol.Name] : schemaName + "." + chunk[Table.Symbol.Name]);
      }
    }
  }
  static [entityKind] = "SQL";
  decoder = noopDecoder;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is(chunk, SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === undefined ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, SQL.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name {
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder = {
  mapFromDriverValue: (value) => value
};
var noopEncoder = {
  mapToDriverValue: (value) => value
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};

class Param {
  constructor(value, encoder = noopEncoder) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL([new StringChunk(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param(value, encoder);
  }
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));

class Placeholder {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
}
function fillPlaceholders(params, values) {
  return params.map((p) => {
    if (is(p, Placeholder)) {
      if (!(p.name in values)) {
        throw new Error(`No value for placeholder "${p.name}" was provided`);
      }
      return values[p.name];
    }
    if (is(p, Param) && is(p.value, Placeholder)) {
      if (!(p.value.name in values)) {
        throw new Error(`No value for placeholder "${p.value.name}" was provided`);
      }
      return p.encoder.mapToDriverValue(values[p.value.name]);
    }
    return p;
  });
}
var IsDrizzleView = Symbol.for("drizzle:IsDrizzleView");

class View {
  static [entityKind] = "View";
  [ViewBaseConfig];
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
}
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// node_modules/drizzle-orm/utils.js
function mapResultRow(columns, row, joinsNotNullableMap) {
  const nullifyMap = {};
  const result = columns.reduce((result2, { path, field }, columnIndex) => {
    let decoder;
    if (is(field, Column)) {
      decoder = field;
    } else if (is(field, SQL)) {
      decoder = field.decoder;
    } else if (is(field, Subquery)) {
      decoder = field._.sql.decoder;
    } else {
      decoder = field.sql.decoder;
    }
    let node = result2;
    for (const [pathChunkIndex, pathChunk] of path.entries()) {
      if (pathChunkIndex < path.length - 1) {
        if (!(pathChunk in node)) {
          node[pathChunk] = {};
        }
        node = node[pathChunk];
      } else {
        const rawValue = row[columnIndex];
        const value = node[pathChunk] = rawValue === null ? null : decoder.mapFromDriverValue(rawValue);
        if (joinsNotNullableMap && is(field, Column) && path.length === 2) {
          const objectName = path[0];
          if (!(objectName in nullifyMap)) {
            nullifyMap[objectName] = value === null ? getTableName(field.table) : false;
          } else if (typeof nullifyMap[objectName] === "string" && nullifyMap[objectName] !== getTableName(field.table)) {
            nullifyMap[objectName] = false;
          }
        }
      }
    }
    return result2;
  }, {});
  if (joinsNotNullableMap && Object.keys(nullifyMap).length > 0) {
    for (const [objectName, tableName] of Object.entries(nullifyMap)) {
      if (typeof tableName === "string" && !joinsNotNullableMap[tableName]) {
        result[objectName] = null;
      }
    }
  }
  return result;
}
function orderSelectedFields(fields, pathPrefix) {
  return Object.entries(fields).reduce((result, [name, field]) => {
    if (typeof name !== "string") {
      return result;
    }
    const newPath = pathPrefix ? [...pathPrefix, name] : [name];
    if (is(field, Column) || is(field, SQL) || is(field, SQL.Aliased) || is(field, Subquery)) {
      result.push({ path: newPath, field });
    } else if (is(field, Table)) {
      result.push(...orderSelectedFields(field[Table.Symbol.Columns], newPath));
    } else {
      result.push(...orderSelectedFields(field, newPath));
    }
    return result;
  }, []);
}
function haveSameKeys(left, right) {
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  if (leftKeys.length !== rightKeys.length) {
    return false;
  }
  for (const [index, key] of leftKeys.entries()) {
    if (key !== rightKeys[index]) {
      return false;
    }
  }
  return true;
}
function mapUpdateSet(table, values) {
  const entries = Object.entries(values).filter(([, value]) => value !== undefined).map(([key, value]) => {
    if (is(value, SQL) || is(value, Column)) {
      return [key, value];
    } else {
      return [key, new Param(value, table[Table.Symbol.Columns][key])];
    }
  });
  if (entries.length === 0) {
    throw new Error("No values to set");
  }
  return Object.fromEntries(entries);
}
function applyMixins(baseClass, extendedClasses) {
  for (const extendedClass of extendedClasses) {
    for (const name of Object.getOwnPropertyNames(extendedClass.prototype)) {
      if (name === "constructor")
        continue;
      Object.defineProperty(baseClass.prototype, name, Object.getOwnPropertyDescriptor(extendedClass.prototype, name) || /* @__PURE__ */ Object.create(null));
    }
  }
}
function getTableColumns(table) {
  return table[Table.Symbol.Columns];
}
function getTableLikeName(table) {
  return is(table, Subquery) ? table._.alias : is(table, View) ? table[ViewBaseConfig].name : is(table, SQL) ? undefined : table[Table.Symbol.IsAlias] ? table[Table.Symbol.Name] : table[Table.Symbol.BaseName];
}
function isConfig(data) {
  if (typeof data !== "object" || data === null)
    return false;
  if (data.constructor.name !== "Object")
    return false;
  if ("logger" in data) {
    const type = typeof data["logger"];
    if (type !== "boolean" && (type !== "object" || typeof data["logger"]["logQuery"] !== "function") && type !== "undefined")
      return false;
    return true;
  }
  if ("schema" in data) {
    const type = typeof data["schema"];
    if (type !== "object" && type !== "undefined")
      return false;
    return true;
  }
  if ("casing" in data) {
    const type = typeof data["casing"];
    if (type !== "string" && type !== "undefined")
      return false;
    return true;
  }
  if ("mode" in data) {
    if (data["mode"] !== "default" || data["mode"] !== "planetscale" || data["mode"] !== undefined)
      return false;
    return true;
  }
  if ("connection" in data) {
    const type = typeof data["connection"];
    if (type !== "string" && type !== "object" && type !== "undefined")
      return false;
    return true;
  }
  if ("client" in data) {
    const type = typeof data["client"];
    if (type !== "object" && type !== "function" && type !== "undefined")
      return false;
    return true;
  }
  if (Object.keys(data).length === 0)
    return true;
  return false;
}
var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder;

// node_modules/drizzle-orm/pg-core/table.js
var InlineForeignKeys = Symbol.for("drizzle:PgInlineForeignKeys");
var EnableRLS = Symbol.for("drizzle:EnableRLS");

class PgTable extends Table {
  static [entityKind] = "PgTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys,
    EnableRLS
  });
  [InlineForeignKeys] = [];
  [EnableRLS] = false;
  [Table.Symbol.ExtraConfigBuilder] = undefined;
  [Table.Symbol.ExtraConfigColumns] = {};
}

// node_modules/drizzle-orm/pg-core/primary-keys.js
class PrimaryKeyBuilder {
  static [entityKind] = "PgPrimaryKeyBuilder";
  columns;
  name;
  constructor(columns, name) {
    this.columns = columns;
    this.name = name;
  }
  build(table) {
    return new PrimaryKey(table, this.columns, this.name);
  }
}

class PrimaryKey {
  constructor(table, columns, name) {
    this.table = table;
    this.columns = columns;
    this.name = name;
  }
  static [entityKind] = "PgPrimaryKey";
  columns;
  name;
  getName() {
    return this.name ?? `${this.table[PgTable.Symbol.Name]}_${this.columns.map((column) => column.name).join("_")}_pk`;
  }
}

// node_modules/drizzle-orm/sql/expressions/conditions.js
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
var eq = (left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
};
var ne = (left, right) => {
  return sql`${left} <> ${bindIfParam(right, left)}`;
};
function and(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" and ")),
    new StringChunk(")")
  ]);
}
function or(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" or ")),
    new StringChunk(")")
  ]);
}
function not(condition) {
  return sql`not ${condition}`;
}
var gt = (left, right) => {
  return sql`${left} > ${bindIfParam(right, left)}`;
};
var gte = (left, right) => {
  return sql`${left} >= ${bindIfParam(right, left)}`;
};
var lt = (left, right) => {
  return sql`${left} < ${bindIfParam(right, left)}`;
};
var lte = (left, right) => {
  return sql`${left} <= ${bindIfParam(right, left)}`;
};
function inArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`false`;
    }
    return sql`${column} in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} in ${bindIfParam(values, column)}`;
}
function notInArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`true`;
    }
    return sql`${column} not in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} not in ${bindIfParam(values, column)}`;
}
function isNull(value) {
  return sql`${value} is null`;
}
function isNotNull(value) {
  return sql`${value} is not null`;
}
function exists(subquery) {
  return sql`exists ${subquery}`;
}
function notExists(subquery) {
  return sql`not exists ${subquery}`;
}
function between(column, min, max) {
  return sql`${column} between ${bindIfParam(min, column)} and ${bindIfParam(max, column)}`;
}
function notBetween(column, min, max) {
  return sql`${column} not between ${bindIfParam(min, column)} and ${bindIfParam(max, column)}`;
}
function like(column, value) {
  return sql`${column} like ${value}`;
}
function notLike(column, value) {
  return sql`${column} not like ${value}`;
}
function ilike(column, value) {
  return sql`${column} ilike ${value}`;
}
function notIlike(column, value) {
  return sql`${column} not ilike ${value}`;
}

// node_modules/drizzle-orm/sql/expressions/select.js
function asc(column) {
  return sql`${column} asc`;
}
function desc(column) {
  return sql`${column} desc`;
}

// node_modules/drizzle-orm/relations.js
class Relation {
  constructor(sourceTable, referencedTable, relationName) {
    this.sourceTable = sourceTable;
    this.referencedTable = referencedTable;
    this.relationName = relationName;
    this.referencedTableName = referencedTable[Table.Symbol.Name];
  }
  static [entityKind] = "Relation";
  referencedTableName;
  fieldName;
}

class Relations {
  constructor(table, config) {
    this.table = table;
    this.config = config;
  }
  static [entityKind] = "Relations";
}

class One extends Relation {
  constructor(sourceTable, referencedTable, config, isNullable) {
    super(sourceTable, referencedTable, config?.relationName);
    this.config = config;
    this.isNullable = isNullable;
  }
  static [entityKind] = "One";
  withFieldName(fieldName) {
    const relation = new One(this.sourceTable, this.referencedTable, this.config, this.isNullable);
    relation.fieldName = fieldName;
    return relation;
  }
}

class Many extends Relation {
  constructor(sourceTable, referencedTable, config) {
    super(sourceTable, referencedTable, config?.relationName);
    this.config = config;
  }
  static [entityKind] = "Many";
  withFieldName(fieldName) {
    const relation = new Many(this.sourceTable, this.referencedTable, this.config);
    relation.fieldName = fieldName;
    return relation;
  }
}
function getOperators() {
  return {
    and,
    between,
    eq,
    exists,
    gt,
    gte,
    ilike,
    inArray,
    isNull,
    isNotNull,
    like,
    lt,
    lte,
    ne,
    not,
    notBetween,
    notExists,
    notLike,
    notIlike,
    notInArray,
    or,
    sql
  };
}
function getOrderByOperators() {
  return {
    sql,
    asc,
    desc
  };
}
function extractTablesRelationalConfig(schema, configHelpers) {
  if (Object.keys(schema).length === 1 && "default" in schema && !is(schema["default"], Table)) {
    schema = schema["default"];
  }
  const tableNamesMap = {};
  const relationsBuffer = {};
  const tablesConfig = {};
  for (const [key, value] of Object.entries(schema)) {
    if (is(value, Table)) {
      const dbName = getTableUniqueName(value);
      const bufferedRelations = relationsBuffer[dbName];
      tableNamesMap[dbName] = key;
      tablesConfig[key] = {
        tsName: key,
        dbName: value[Table.Symbol.Name],
        schema: value[Table.Symbol.Schema],
        columns: value[Table.Symbol.Columns],
        relations: bufferedRelations?.relations ?? {},
        primaryKey: bufferedRelations?.primaryKey ?? []
      };
      for (const column of Object.values(value[Table.Symbol.Columns])) {
        if (column.primary) {
          tablesConfig[key].primaryKey.push(column);
        }
      }
      const extraConfig = value[Table.Symbol.ExtraConfigBuilder]?.(value[Table.Symbol.ExtraConfigColumns]);
      if (extraConfig) {
        for (const configEntry of Object.values(extraConfig)) {
          if (is(configEntry, PrimaryKeyBuilder)) {
            tablesConfig[key].primaryKey.push(...configEntry.columns);
          }
        }
      }
    } else if (is(value, Relations)) {
      const dbName = getTableUniqueName(value.table);
      const tableName = tableNamesMap[dbName];
      const relations2 = value.config(configHelpers(value.table));
      let primaryKey;
      for (const [relationName, relation] of Object.entries(relations2)) {
        if (tableName) {
          const tableConfig = tablesConfig[tableName];
          tableConfig.relations[relationName] = relation;
          if (primaryKey) {
            tableConfig.primaryKey.push(...primaryKey);
          }
        } else {
          if (!(dbName in relationsBuffer)) {
            relationsBuffer[dbName] = {
              relations: {},
              primaryKey
            };
          }
          relationsBuffer[dbName].relations[relationName] = relation;
        }
      }
    }
  }
  return { tables: tablesConfig, tableNamesMap };
}
function createOne(sourceTable) {
  return function one(table, config) {
    return new One(sourceTable, table, config, config?.fields.reduce((res, f) => res && f.notNull, true) ?? false);
  };
}
function createMany(sourceTable) {
  return function many(referencedTable, config) {
    return new Many(sourceTable, referencedTable, config);
  };
}
function normalizeRelation(schema, tableNamesMap, relation) {
  if (is(relation, One) && relation.config) {
    return {
      fields: relation.config.fields,
      references: relation.config.references
    };
  }
  const referencedTableTsName = tableNamesMap[getTableUniqueName(relation.referencedTable)];
  if (!referencedTableTsName) {
    throw new Error(`Table "${relation.referencedTable[Table.Symbol.Name]}" not found in schema`);
  }
  const referencedTableConfig = schema[referencedTableTsName];
  if (!referencedTableConfig) {
    throw new Error(`Table "${referencedTableTsName}" not found in schema`);
  }
  const sourceTable = relation.sourceTable;
  const sourceTableTsName = tableNamesMap[getTableUniqueName(sourceTable)];
  if (!sourceTableTsName) {
    throw new Error(`Table "${sourceTable[Table.Symbol.Name]}" not found in schema`);
  }
  const reverseRelations = [];
  for (const referencedTableRelation of Object.values(referencedTableConfig.relations)) {
    if (relation.relationName && relation !== referencedTableRelation && referencedTableRelation.relationName === relation.relationName || !relation.relationName && referencedTableRelation.referencedTable === relation.sourceTable) {
      reverseRelations.push(referencedTableRelation);
    }
  }
  if (reverseRelations.length > 1) {
    throw relation.relationName ? new Error(`There are multiple relations with name "${relation.relationName}" in table "${referencedTableTsName}"`) : new Error(`There are multiple relations between "${referencedTableTsName}" and "${relation.sourceTable[Table.Symbol.Name]}". Please specify relation name`);
  }
  if (reverseRelations[0] && is(reverseRelations[0], One) && reverseRelations[0].config) {
    return {
      fields: reverseRelations[0].config.references,
      references: reverseRelations[0].config.fields
    };
  }
  throw new Error(`There is not enough information to infer relation "${sourceTableTsName}.${relation.fieldName}"`);
}
function createTableRelationsHelpers(sourceTable) {
  return {
    one: createOne(sourceTable),
    many: createMany(sourceTable)
  };
}
function mapRelationalRow(tablesConfig, tableConfig, row, buildQueryResultSelection, mapColumnValue = (value) => value) {
  const result = {};
  for (const [
    selectionItemIndex,
    selectionItem
  ] of buildQueryResultSelection.entries()) {
    if (selectionItem.isJson) {
      const relation = tableConfig.relations[selectionItem.tsKey];
      const rawSubRows = row[selectionItemIndex];
      const subRows = typeof rawSubRows === "string" ? JSON.parse(rawSubRows) : rawSubRows;
      result[selectionItem.tsKey] = is(relation, One) ? subRows && mapRelationalRow(tablesConfig, tablesConfig[selectionItem.relationTableTsKey], subRows, selectionItem.selection, mapColumnValue) : subRows.map((subRow) => mapRelationalRow(tablesConfig, tablesConfig[selectionItem.relationTableTsKey], subRow, selectionItem.selection, mapColumnValue));
    } else {
      const value = mapColumnValue(row[selectionItemIndex]);
      const field = selectionItem.field;
      let decoder;
      if (is(field, Column)) {
        decoder = field;
      } else if (is(field, SQL)) {
        decoder = field.decoder;
      } else {
        decoder = field.sql.decoder;
      }
      result[selectionItem.tsKey] = value === null ? null : decoder.mapFromDriverValue(value);
    }
  }
  return result;
}

// node_modules/drizzle-orm/alias.js
class ColumnAliasProxyHandler {
  constructor(table) {
    this.table = table;
  }
  static [entityKind] = "ColumnAliasProxyHandler";
  get(columnObj, prop) {
    if (prop === "table") {
      return this.table;
    }
    return columnObj[prop];
  }
}

class TableAliasProxyHandler {
  constructor(alias, replaceOriginalName) {
    this.alias = alias;
    this.replaceOriginalName = replaceOriginalName;
  }
  static [entityKind] = "TableAliasProxyHandler";
  get(target, prop) {
    if (prop === Table.Symbol.IsAlias) {
      return true;
    }
    if (prop === Table.Symbol.Name) {
      return this.alias;
    }
    if (this.replaceOriginalName && prop === Table.Symbol.OriginalName) {
      return this.alias;
    }
    if (prop === ViewBaseConfig) {
      return {
        ...target[ViewBaseConfig],
        name: this.alias,
        isAlias: true
      };
    }
    if (prop === Table.Symbol.Columns) {
      const columns = target[Table.Symbol.Columns];
      if (!columns) {
        return columns;
      }
      const proxiedColumns = {};
      Object.keys(columns).map((key) => {
        proxiedColumns[key] = new Proxy(columns[key], new ColumnAliasProxyHandler(new Proxy(target, this)));
      });
      return proxiedColumns;
    }
    const value = target[prop];
    if (is(value, Column)) {
      return new Proxy(value, new ColumnAliasProxyHandler(new Proxy(target, this)));
    }
    return value;
  }
}
function aliasedTable(table, tableAlias) {
  return new Proxy(table, new TableAliasProxyHandler(tableAlias, false));
}
function aliasedTableColumn(column, tableAlias) {
  return new Proxy(column, new ColumnAliasProxyHandler(new Proxy(column.table, new TableAliasProxyHandler(tableAlias, false))));
}
function mapColumnsInAliasedSQLToAlias(query, alias) {
  return new SQL.Aliased(mapColumnsInSQLToAlias(query.sql, alias), query.fieldAlias);
}
function mapColumnsInSQLToAlias(query, alias) {
  return sql.join(query.queryChunks.map((c) => {
    if (is(c, Column)) {
      return aliasedTableColumn(c, alias);
    }
    if (is(c, SQL)) {
      return mapColumnsInSQLToAlias(c, alias);
    }
    if (is(c, SQL.Aliased)) {
      return mapColumnsInAliasedSQLToAlias(c, alias);
    }
    return c;
  }));
}

// node_modules/drizzle-orm/selection-proxy.js
class SelectionProxyHandler {
  static [entityKind] = "SelectionProxyHandler";
  config;
  constructor(config) {
    this.config = { ...config };
  }
  get(subquery, prop) {
    if (prop === "_") {
      return {
        ...subquery["_"],
        selectedFields: new Proxy(subquery._.selectedFields, this)
      };
    }
    if (prop === ViewBaseConfig) {
      return {
        ...subquery[ViewBaseConfig],
        selectedFields: new Proxy(subquery[ViewBaseConfig].selectedFields, this)
      };
    }
    if (typeof prop === "symbol") {
      return subquery[prop];
    }
    const columns = is(subquery, Subquery) ? subquery._.selectedFields : is(subquery, View) ? subquery[ViewBaseConfig].selectedFields : subquery;
    const value = columns[prop];
    if (is(value, SQL.Aliased)) {
      if (this.config.sqlAliasedBehavior === "sql" && !value.isSelectionField) {
        return value.sql;
      }
      const newValue = value.clone();
      newValue.isSelectionField = true;
      return newValue;
    }
    if (is(value, SQL)) {
      if (this.config.sqlBehavior === "sql") {
        return value;
      }
      throw new Error(`You tried to reference "${prop}" field from a subquery, which is a raw SQL field, but it doesn't have an alias declared. Please add an alias to the field using ".as('alias')" method.`);
    }
    if (is(value, Column)) {
      if (this.config.alias) {
        return new Proxy(value, new ColumnAliasProxyHandler(new Proxy(value.table, new TableAliasProxyHandler(this.config.alias, this.config.replaceOriginalName ?? false))));
      }
      return value;
    }
    if (typeof value !== "object" || value === null) {
      return value;
    }
    return new Proxy(value, new SelectionProxyHandler(this.config));
  }
}

// node_modules/drizzle-orm/query-promise.js
class QueryPromise {
  static [entityKind] = "QueryPromise";
  [Symbol.toStringTag] = "QueryPromise";
  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
  finally(onFinally) {
    return this.then((value) => {
      onFinally?.();
      return value;
    }, (reason) => {
      onFinally?.();
      throw reason;
    });
  }
  then(onFulfilled, onRejected) {
    return this.execute().then(onFulfilled, onRejected);
  }
}

// node_modules/drizzle-orm/sqlite-core/unique-constraint.js
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}

// node_modules/drizzle-orm/sqlite-core/columns/common.js
class SQLiteColumn extends Column {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
}

// node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys2 = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable extends Table {
  static [entityKind] = "SQLiteTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys: InlineForeignKeys2
  });
  [Table.Symbol.Columns];
  [InlineForeignKeys2] = [];
  [Table.Symbol.ExtraConfigBuilder] = undefined;
}

// node_modules/drizzle-orm/sqlite-core/utils.js
function extractUsedTable(table) {
  if (is(table, SQLiteTable)) {
    return [`${table[Table.Symbol.BaseName]}`];
  }
  if (is(table, Subquery)) {
    return table._.usedTables ?? [];
  }
  if (is(table, SQL)) {
    return table.usedTables ?? [];
  }
  return [];
}

// node_modules/drizzle-orm/sqlite-core/query-builders/delete.js
class SQLiteDeleteBase extends QueryPromise {
  constructor(table, session, dialect, withList) {
    super();
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.config = { table, withList };
  }
  static [entityKind] = "SQLiteDelete";
  config;
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  getSQL() {
    return this.dialect.buildDeleteQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "delete",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute(placeholderValues) {
    return this._prepare().execute(placeholderValues);
  }
  $dynamic() {
    return this;
  }
}

// node_modules/drizzle-orm/casing.js
function toSnakeCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.map((word) => word.toLowerCase()).join("_");
}
function toCamelCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.reduce((acc, word, i) => {
    const formattedWord = i === 0 ? word.toLowerCase() : `${word[0].toUpperCase()}${word.slice(1)}`;
    return acc + formattedWord;
  }, "");
}
function noopCase(input) {
  return input;
}

class CasingCache {
  static [entityKind] = "CasingCache";
  cache = {};
  cachedTables = {};
  convert;
  constructor(casing) {
    this.convert = casing === "snake_case" ? toSnakeCase : casing === "camelCase" ? toCamelCase : noopCase;
  }
  getColumnCasing(column) {
    if (!column.keyAsName)
      return column.name;
    const schema = column.table[Table.Symbol.Schema] ?? "public";
    const tableName = column.table[Table.Symbol.OriginalName];
    const key = `${schema}.${tableName}.${column.name}`;
    if (!this.cache[key]) {
      this.cacheTable(column.table);
    }
    return this.cache[key];
  }
  cacheTable(table) {
    const schema = table[Table.Symbol.Schema] ?? "public";
    const tableName = table[Table.Symbol.OriginalName];
    const tableKey = `${schema}.${tableName}`;
    if (!this.cachedTables[tableKey]) {
      for (const column of Object.values(table[Table.Symbol.Columns])) {
        const columnKey = `${tableKey}.${column.name}`;
        this.cache[columnKey] = this.convert(column.name);
      }
      this.cachedTables[tableKey] = true;
    }
  }
  clearCache() {
    this.cache = {};
    this.cachedTables = {};
  }
}

// node_modules/drizzle-orm/errors.js
class DrizzleError extends Error {
  static [entityKind] = "DrizzleError";
  constructor({ message, cause }) {
    super(message);
    this.name = "DrizzleError";
    this.cause = cause;
  }
}

class DrizzleQueryError extends Error {
  constructor(query, params, cause) {
    super(`Failed query: ${query}
params: ${params}`);
    this.query = query;
    this.params = params;
    this.cause = cause;
    Error.captureStackTrace(this, DrizzleQueryError);
    if (cause)
      this.cause = cause;
  }
}

class TransactionRollbackError extends DrizzleError {
  static [entityKind] = "TransactionRollbackError";
  constructor() {
    super({ message: "Rollback" });
  }
}

// node_modules/drizzle-orm/sqlite-core/view-base.js
class SQLiteViewBase extends View {
  static [entityKind] = "SQLiteViewBase";
}

// node_modules/drizzle-orm/sqlite-core/dialect.js
class SQLiteDialect {
  static [entityKind] = "SQLiteDialect";
  casing;
  constructor(config) {
    this.casing = new CasingCache(config?.casing);
  }
  escapeName(name) {
    return `"${name.replace(/"/g, '""')}"`;
  }
  escapeParam(_num) {
    return "?";
  }
  escapeString(str) {
    return `'${str.replace(/'/g, "''")}'`;
  }
  buildWithCTE(queries) {
    if (!queries?.length)
      return;
    const withSqlChunks = [sql`with `];
    for (const [i, w] of queries.entries()) {
      withSqlChunks.push(sql`${sql.identifier(w._.alias)} as (${w._.sql})`);
      if (i < queries.length - 1) {
        withSqlChunks.push(sql`, `);
      }
    }
    withSqlChunks.push(sql` `);
    return sql.join(withSqlChunks);
  }
  buildDeleteQuery({
    table,
    where,
    returning,
    withList,
    limit,
    orderBy
  }) {
    const withSql = this.buildWithCTE(withList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const whereSql = where ? sql` where ${where}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}delete from ${table}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  buildUpdateSet(table, set) {
    const tableColumns = table[Table.Symbol.Columns];
    const columnNames = Object.keys(tableColumns).filter((colName) => set[colName] !== undefined || tableColumns[colName]?.onUpdateFn !== undefined);
    const setSize = columnNames.length;
    return sql.join(columnNames.flatMap((colName, i) => {
      const col = tableColumns[colName];
      const onUpdateFnResult = col.onUpdateFn?.();
      const value = set[colName] ?? (is(onUpdateFnResult, SQL) ? onUpdateFnResult : sql.param(onUpdateFnResult, col));
      const res = sql`${sql.identifier(this.casing.getColumnCasing(col))} = ${value}`;
      if (i < setSize - 1) {
        return [res, sql.raw(", ")];
      }
      return [res];
    }));
  }
  buildUpdateQuery({
    table,
    set,
    where,
    returning,
    withList,
    joins,
    from,
    limit,
    orderBy
  }) {
    const withSql = this.buildWithCTE(withList);
    const setSql = this.buildUpdateSet(table, set);
    const fromSql = from && sql.join([sql.raw(" from "), this.buildFromTable(from)]);
    const joinsSql = this.buildJoins(joins);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const whereSql = where ? sql` where ${where}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}update ${table} set ${setSql}${fromSql}${joinsSql}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  buildSelection(fields, { isSingleTable = false } = {}) {
    const columnsLen = fields.length;
    const chunks = fields.flatMap(({ field }, i) => {
      const chunk = [];
      if (is(field, SQL.Aliased) && field.isSelectionField) {
        chunk.push(sql.identifier(field.fieldAlias));
      } else if (is(field, SQL.Aliased) || is(field, SQL)) {
        const query = is(field, SQL.Aliased) ? field.sql : field;
        if (isSingleTable) {
          chunk.push(new SQL(query.queryChunks.map((c) => {
            if (is(c, Column)) {
              return sql.identifier(this.casing.getColumnCasing(c));
            }
            return c;
          })));
        } else {
          chunk.push(query);
        }
        if (is(field, SQL.Aliased)) {
          chunk.push(sql` as ${sql.identifier(field.fieldAlias)}`);
        }
      } else if (is(field, Column)) {
        const tableName = field.table[Table.Symbol.Name];
        if (field.columnType === "SQLiteNumericBigInt") {
          if (isSingleTable) {
            chunk.push(sql`cast(${sql.identifier(this.casing.getColumnCasing(field))} as text)`);
          } else {
            chunk.push(sql`cast(${sql.identifier(tableName)}.${sql.identifier(this.casing.getColumnCasing(field))} as text)`);
          }
        } else {
          if (isSingleTable) {
            chunk.push(sql.identifier(this.casing.getColumnCasing(field)));
          } else {
            chunk.push(sql`${sql.identifier(tableName)}.${sql.identifier(this.casing.getColumnCasing(field))}`);
          }
        }
      } else if (is(field, Subquery)) {
        const entries = Object.entries(field._.selectedFields);
        if (entries.length === 1) {
          const entry = entries[0][1];
          const fieldDecoder = is(entry, SQL) ? entry.decoder : is(entry, Column) ? { mapFromDriverValue: (v) => entry.mapFromDriverValue(v) } : entry.sql.decoder;
          if (fieldDecoder)
            field._.sql.decoder = fieldDecoder;
        }
        chunk.push(field);
      }
      if (i < columnsLen - 1) {
        chunk.push(sql`, `);
      }
      return chunk;
    });
    return sql.join(chunks);
  }
  buildJoins(joins) {
    if (!joins || joins.length === 0) {
      return;
    }
    const joinsArray = [];
    if (joins) {
      for (const [index, joinMeta] of joins.entries()) {
        if (index === 0) {
          joinsArray.push(sql` `);
        }
        const table = joinMeta.table;
        const onSql = joinMeta.on ? sql` on ${joinMeta.on}` : undefined;
        if (is(table, SQLiteTable)) {
          const tableName = table[SQLiteTable.Symbol.Name];
          const tableSchema = table[SQLiteTable.Symbol.Schema];
          const origTableName = table[SQLiteTable.Symbol.OriginalName];
          const alias = tableName === origTableName ? undefined : joinMeta.alias;
          joinsArray.push(sql`${sql.raw(joinMeta.joinType)} join ${tableSchema ? sql`${sql.identifier(tableSchema)}.` : undefined}${sql.identifier(origTableName)}${alias && sql` ${sql.identifier(alias)}`}${onSql}`);
        } else {
          joinsArray.push(sql`${sql.raw(joinMeta.joinType)} join ${table}${onSql}`);
        }
        if (index < joins.length - 1) {
          joinsArray.push(sql` `);
        }
      }
    }
    return sql.join(joinsArray);
  }
  buildLimit(limit) {
    return typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : undefined;
  }
  buildOrderBy(orderBy) {
    const orderByList = [];
    if (orderBy) {
      for (const [index, orderByValue] of orderBy.entries()) {
        orderByList.push(orderByValue);
        if (index < orderBy.length - 1) {
          orderByList.push(sql`, `);
        }
      }
    }
    return orderByList.length > 0 ? sql` order by ${sql.join(orderByList)}` : undefined;
  }
  buildFromTable(table) {
    if (is(table, Table) && table[Table.Symbol.IsAlias]) {
      return sql`${sql`${sql.identifier(table[Table.Symbol.Schema] ?? "")}.`.if(table[Table.Symbol.Schema])}${sql.identifier(table[Table.Symbol.OriginalName])} ${sql.identifier(table[Table.Symbol.Name])}`;
    }
    return table;
  }
  buildSelectQuery({
    withList,
    fields,
    fieldsFlat,
    where,
    having,
    table,
    joins,
    orderBy,
    groupBy,
    limit,
    offset,
    distinct,
    setOperators
  }) {
    const fieldsList = fieldsFlat ?? orderSelectedFields(fields);
    for (const f of fieldsList) {
      if (is(f.field, Column) && getTableName(f.field.table) !== (is(table, Subquery) ? table._.alias : is(table, SQLiteViewBase) ? table[ViewBaseConfig].name : is(table, SQL) ? undefined : getTableName(table)) && !((table2) => joins?.some(({ alias }) => alias === (table2[Table.Symbol.IsAlias] ? getTableName(table2) : table2[Table.Symbol.BaseName])))(f.field.table)) {
        const tableName = getTableName(f.field.table);
        throw new Error(`Your "${f.path.join("->")}" field references a column "${tableName}"."${f.field.name}", but the table "${tableName}" is not part of the query! Did you forget to join it?`);
      }
    }
    const isSingleTable = !joins || joins.length === 0;
    const withSql = this.buildWithCTE(withList);
    const distinctSql = distinct ? sql` distinct` : undefined;
    const selection = this.buildSelection(fieldsList, { isSingleTable });
    const tableSql = this.buildFromTable(table);
    const joinsSql = this.buildJoins(joins);
    const whereSql = where ? sql` where ${where}` : undefined;
    const havingSql = having ? sql` having ${having}` : undefined;
    const groupByList = [];
    if (groupBy) {
      for (const [index, groupByValue] of groupBy.entries()) {
        groupByList.push(groupByValue);
        if (index < groupBy.length - 1) {
          groupByList.push(sql`, `);
        }
      }
    }
    const groupBySql = groupByList.length > 0 ? sql` group by ${sql.join(groupByList)}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    const offsetSql = offset ? sql` offset ${offset}` : undefined;
    const finalQuery = sql`${withSql}select${distinctSql} ${selection} from ${tableSql}${joinsSql}${whereSql}${groupBySql}${havingSql}${orderBySql}${limitSql}${offsetSql}`;
    if (setOperators.length > 0) {
      return this.buildSetOperations(finalQuery, setOperators);
    }
    return finalQuery;
  }
  buildSetOperations(leftSelect, setOperators) {
    const [setOperator, ...rest] = setOperators;
    if (!setOperator) {
      throw new Error("Cannot pass undefined values to any set operator");
    }
    if (rest.length === 0) {
      return this.buildSetOperationQuery({ leftSelect, setOperator });
    }
    return this.buildSetOperations(this.buildSetOperationQuery({ leftSelect, setOperator }), rest);
  }
  buildSetOperationQuery({
    leftSelect,
    setOperator: { type, isAll, rightSelect, limit, orderBy, offset }
  }) {
    const leftChunk = sql`${leftSelect.getSQL()} `;
    const rightChunk = sql`${rightSelect.getSQL()}`;
    let orderBySql;
    if (orderBy && orderBy.length > 0) {
      const orderByValues = [];
      for (const singleOrderBy of orderBy) {
        if (is(singleOrderBy, SQLiteColumn)) {
          orderByValues.push(sql.identifier(singleOrderBy.name));
        } else if (is(singleOrderBy, SQL)) {
          for (let i = 0;i < singleOrderBy.queryChunks.length; i++) {
            const chunk = singleOrderBy.queryChunks[i];
            if (is(chunk, SQLiteColumn)) {
              singleOrderBy.queryChunks[i] = sql.identifier(this.casing.getColumnCasing(chunk));
            }
          }
          orderByValues.push(sql`${singleOrderBy}`);
        } else {
          orderByValues.push(sql`${singleOrderBy}`);
        }
      }
      orderBySql = sql` order by ${sql.join(orderByValues, sql`, `)}`;
    }
    const limitSql = typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : undefined;
    const operatorChunk = sql.raw(`${type} ${isAll ? "all " : ""}`);
    const offsetSql = offset ? sql` offset ${offset}` : undefined;
    return sql`${leftChunk}${operatorChunk}${rightChunk}${orderBySql}${limitSql}${offsetSql}`;
  }
  buildInsertQuery({
    table,
    values: valuesOrSelect,
    onConflict,
    returning,
    withList,
    select
  }) {
    const valuesSqlList = [];
    const columns = table[Table.Symbol.Columns];
    const colEntries = Object.entries(columns).filter(([_, col]) => !col.shouldDisableInsert());
    const insertOrder = colEntries.map(([, column]) => sql.identifier(this.casing.getColumnCasing(column)));
    if (select) {
      const select2 = valuesOrSelect;
      if (is(select2, SQL)) {
        valuesSqlList.push(select2);
      } else {
        valuesSqlList.push(select2.getSQL());
      }
    } else {
      const values = valuesOrSelect;
      valuesSqlList.push(sql.raw("values "));
      for (const [valueIndex, value] of values.entries()) {
        const valueList = [];
        for (const [fieldName, col] of colEntries) {
          const colValue = value[fieldName];
          if (colValue === undefined || is(colValue, Param) && colValue.value === undefined) {
            let defaultValue;
            if (col.default !== null && col.default !== undefined) {
              defaultValue = is(col.default, SQL) ? col.default : sql.param(col.default, col);
            } else if (col.defaultFn !== undefined) {
              const defaultFnResult = col.defaultFn();
              defaultValue = is(defaultFnResult, SQL) ? defaultFnResult : sql.param(defaultFnResult, col);
            } else if (!col.default && col.onUpdateFn !== undefined) {
              const onUpdateFnResult = col.onUpdateFn();
              defaultValue = is(onUpdateFnResult, SQL) ? onUpdateFnResult : sql.param(onUpdateFnResult, col);
            } else {
              defaultValue = sql`null`;
            }
            valueList.push(defaultValue);
          } else {
            valueList.push(colValue);
          }
        }
        valuesSqlList.push(valueList);
        if (valueIndex < values.length - 1) {
          valuesSqlList.push(sql`, `);
        }
      }
    }
    const withSql = this.buildWithCTE(withList);
    const valuesSql = sql.join(valuesSqlList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const onConflictSql = onConflict?.length ? sql.join(onConflict) : undefined;
    return sql`${withSql}insert into ${table} ${insertOrder} ${valuesSql}${onConflictSql}${returningSql}`;
  }
  sqlToQuery(sql2, invokeSource) {
    return sql2.toQuery({
      casing: this.casing,
      escapeName: this.escapeName,
      escapeParam: this.escapeParam,
      escapeString: this.escapeString,
      invokeSource
    });
  }
  buildRelationalQuery({
    fullSchema,
    schema,
    tableNamesMap,
    table,
    tableConfig,
    queryConfig: config,
    tableAlias,
    nestedQueryRelation,
    joinOn
  }) {
    let selection = [];
    let limit, offset, orderBy = [], where;
    const joins = [];
    if (config === true) {
      const selectionEntries = Object.entries(tableConfig.columns);
      selection = selectionEntries.map(([key, value]) => ({
        dbKey: value.name,
        tsKey: key,
        field: aliasedTableColumn(value, tableAlias),
        relationTableTsKey: undefined,
        isJson: false,
        selection: []
      }));
    } else {
      const aliasedColumns = Object.fromEntries(Object.entries(tableConfig.columns).map(([key, value]) => [
        key,
        aliasedTableColumn(value, tableAlias)
      ]));
      if (config.where) {
        const whereSql = typeof config.where === "function" ? config.where(aliasedColumns, getOperators()) : config.where;
        where = whereSql && mapColumnsInSQLToAlias(whereSql, tableAlias);
      }
      const fieldsSelection = [];
      let selectedColumns = [];
      if (config.columns) {
        let isIncludeMode = false;
        for (const [field, value] of Object.entries(config.columns)) {
          if (value === undefined) {
            continue;
          }
          if (field in tableConfig.columns) {
            if (!isIncludeMode && value === true) {
              isIncludeMode = true;
            }
            selectedColumns.push(field);
          }
        }
        if (selectedColumns.length > 0) {
          selectedColumns = isIncludeMode ? selectedColumns.filter((c) => config.columns?.[c] === true) : Object.keys(tableConfig.columns).filter((key) => !selectedColumns.includes(key));
        }
      } else {
        selectedColumns = Object.keys(tableConfig.columns);
      }
      for (const field of selectedColumns) {
        const column = tableConfig.columns[field];
        fieldsSelection.push({ tsKey: field, value: column });
      }
      let selectedRelations = [];
      if (config.with) {
        selectedRelations = Object.entries(config.with).filter((entry) => !!entry[1]).map(([tsKey, queryConfig]) => ({
          tsKey,
          queryConfig,
          relation: tableConfig.relations[tsKey]
        }));
      }
      let extras;
      if (config.extras) {
        extras = typeof config.extras === "function" ? config.extras(aliasedColumns, { sql }) : config.extras;
        for (const [tsKey, value] of Object.entries(extras)) {
          fieldsSelection.push({
            tsKey,
            value: mapColumnsInAliasedSQLToAlias(value, tableAlias)
          });
        }
      }
      for (const { tsKey, value } of fieldsSelection) {
        selection.push({
          dbKey: is(value, SQL.Aliased) ? value.fieldAlias : tableConfig.columns[tsKey].name,
          tsKey,
          field: is(value, Column) ? aliasedTableColumn(value, tableAlias) : value,
          relationTableTsKey: undefined,
          isJson: false,
          selection: []
        });
      }
      let orderByOrig = typeof config.orderBy === "function" ? config.orderBy(aliasedColumns, getOrderByOperators()) : config.orderBy ?? [];
      if (!Array.isArray(orderByOrig)) {
        orderByOrig = [orderByOrig];
      }
      orderBy = orderByOrig.map((orderByValue) => {
        if (is(orderByValue, Column)) {
          return aliasedTableColumn(orderByValue, tableAlias);
        }
        return mapColumnsInSQLToAlias(orderByValue, tableAlias);
      });
      limit = config.limit;
      offset = config.offset;
      for (const {
        tsKey: selectedRelationTsKey,
        queryConfig: selectedRelationConfigValue,
        relation
      } of selectedRelations) {
        const normalizedRelation = normalizeRelation(schema, tableNamesMap, relation);
        const relationTableName = getTableUniqueName(relation.referencedTable);
        const relationTableTsName = tableNamesMap[relationTableName];
        const relationTableAlias = `${tableAlias}_${selectedRelationTsKey}`;
        const joinOn2 = and(...normalizedRelation.fields.map((field2, i) => eq(aliasedTableColumn(normalizedRelation.references[i], relationTableAlias), aliasedTableColumn(field2, tableAlias))));
        const builtRelation = this.buildRelationalQuery({
          fullSchema,
          schema,
          tableNamesMap,
          table: fullSchema[relationTableTsName],
          tableConfig: schema[relationTableTsName],
          queryConfig: is(relation, One) ? selectedRelationConfigValue === true ? { limit: 1 } : { ...selectedRelationConfigValue, limit: 1 } : selectedRelationConfigValue,
          tableAlias: relationTableAlias,
          joinOn: joinOn2,
          nestedQueryRelation: relation
        });
        const field = sql`(${builtRelation.sql})`.as(selectedRelationTsKey);
        selection.push({
          dbKey: selectedRelationTsKey,
          tsKey: selectedRelationTsKey,
          field,
          relationTableTsKey: relationTableTsName,
          isJson: true,
          selection: builtRelation.selection
        });
      }
    }
    if (selection.length === 0) {
      throw new DrizzleError({
        message: `No fields selected for table "${tableConfig.tsName}" ("${tableAlias}"). You need to have at least one item in "columns", "with" or "extras". If you need to select all columns, omit the "columns" key or set it to undefined.`
      });
    }
    let result;
    where = and(joinOn, where);
    if (nestedQueryRelation) {
      let field = sql`json_array(${sql.join(selection.map(({ field: field2 }) => is(field2, SQLiteColumn) ? sql.identifier(this.casing.getColumnCasing(field2)) : is(field2, SQL.Aliased) ? field2.sql : field2), sql`, `)})`;
      if (is(nestedQueryRelation, Many)) {
        field = sql`coalesce(json_group_array(${field}), json_array())`;
      }
      const nestedSelection = [
        {
          dbKey: "data",
          tsKey: "data",
          field: field.as("data"),
          isJson: true,
          relationTableTsKey: tableConfig.tsName,
          selection
        }
      ];
      const needsSubquery = limit !== undefined || offset !== undefined || orderBy.length > 0;
      if (needsSubquery) {
        result = this.buildSelectQuery({
          table: aliasedTable(table, tableAlias),
          fields: {},
          fieldsFlat: [
            {
              path: [],
              field: sql.raw("*")
            }
          ],
          where,
          limit,
          offset,
          orderBy,
          setOperators: []
        });
        where = undefined;
        limit = undefined;
        offset = undefined;
        orderBy = undefined;
      } else {
        result = aliasedTable(table, tableAlias);
      }
      result = this.buildSelectQuery({
        table: is(result, SQLiteTable) ? result : new Subquery(result, {}, tableAlias),
        fields: {},
        fieldsFlat: nestedSelection.map(({ field: field2 }) => ({
          path: [],
          field: is(field2, Column) ? aliasedTableColumn(field2, tableAlias) : field2
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    } else {
      result = this.buildSelectQuery({
        table: aliasedTable(table, tableAlias),
        fields: {},
        fieldsFlat: selection.map(({ field }) => ({
          path: [],
          field: is(field, Column) ? aliasedTableColumn(field, tableAlias) : field
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    }
    return {
      tableTsKey: tableConfig.tsName,
      sql: result,
      selection
    };
  }
}

class SQLiteSyncDialect extends SQLiteDialect {
  static [entityKind] = "SQLiteSyncDialect";
  migrate(migrations, session, config) {
    const migrationsTable = config === undefined ? "__drizzle_migrations" : typeof config === "string" ? "__drizzle_migrations" : config.migrationsTable ?? "__drizzle_migrations";
    const migrationTableCreate = sql`
			CREATE TABLE IF NOT EXISTS ${sql.identifier(migrationsTable)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
    session.run(migrationTableCreate);
    const dbMigrations = session.values(sql`SELECT id, hash, created_at FROM ${sql.identifier(migrationsTable)} ORDER BY created_at DESC LIMIT 1`);
    const lastDbMigration = dbMigrations[0] ?? undefined;
    session.run(sql`BEGIN`);
    try {
      for (const migration of migrations) {
        if (!lastDbMigration || Number(lastDbMigration[2]) < migration.folderMillis) {
          for (const stmt of migration.sql) {
            session.run(sql.raw(stmt));
          }
          session.run(sql`INSERT INTO ${sql.identifier(migrationsTable)} ("hash", "created_at") VALUES(${migration.hash}, ${migration.folderMillis})`);
        }
      }
      session.run(sql`COMMIT`);
    } catch (e) {
      session.run(sql`ROLLBACK`);
      throw e;
    }
  }
}

// node_modules/drizzle-orm/query-builders/query-builder.js
class TypedQueryBuilder {
  static [entityKind] = "TypedQueryBuilder";
  getSelectedFields() {
    return this._.selectedFields;
  }
}

// node_modules/drizzle-orm/sqlite-core/query-builders/select.js
class SQLiteSelectBuilder {
  static [entityKind] = "SQLiteSelectBuilder";
  fields;
  session;
  dialect;
  withList;
  distinct;
  constructor(config) {
    this.fields = config.fields;
    this.session = config.session;
    this.dialect = config.dialect;
    this.withList = config.withList;
    this.distinct = config.distinct;
  }
  from(source) {
    const isPartialSelect = !!this.fields;
    let fields;
    if (this.fields) {
      fields = this.fields;
    } else if (is(source, Subquery)) {
      fields = Object.fromEntries(Object.keys(source._.selectedFields).map((key) => [key, source[key]]));
    } else if (is(source, SQLiteViewBase)) {
      fields = source[ViewBaseConfig].selectedFields;
    } else if (is(source, SQL)) {
      fields = {};
    } else {
      fields = getTableColumns(source);
    }
    return new SQLiteSelectBase({
      table: source,
      fields,
      isPartialSelect,
      session: this.session,
      dialect: this.dialect,
      withList: this.withList,
      distinct: this.distinct
    });
  }
}

class SQLiteSelectQueryBuilderBase extends TypedQueryBuilder {
  static [entityKind] = "SQLiteSelectQueryBuilder";
  _;
  config;
  joinsNotNullableMap;
  tableName;
  isPartialSelect;
  session;
  dialect;
  cacheConfig = undefined;
  usedTables = /* @__PURE__ */ new Set;
  constructor({ table, fields, isPartialSelect, session, dialect, withList, distinct }) {
    super();
    this.config = {
      withList,
      table,
      fields: { ...fields },
      distinct,
      setOperators: []
    };
    this.isPartialSelect = isPartialSelect;
    this.session = session;
    this.dialect = dialect;
    this._ = {
      selectedFields: fields,
      config: this.config
    };
    this.tableName = getTableLikeName(table);
    this.joinsNotNullableMap = typeof this.tableName === "string" ? { [this.tableName]: true } : {};
    for (const item of extractUsedTable(table))
      this.usedTables.add(item);
  }
  getUsedTables() {
    return [...this.usedTables];
  }
  createJoin(joinType) {
    return (table, on) => {
      const baseTableName = this.tableName;
      const tableName = getTableLikeName(table);
      for (const item of extractUsedTable(table))
        this.usedTables.add(item);
      if (typeof tableName === "string" && this.config.joins?.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (!this.isPartialSelect) {
        if (Object.keys(this.joinsNotNullableMap).length === 1 && typeof baseTableName === "string") {
          this.config.fields = {
            [baseTableName]: this.config.fields
          };
        }
        if (typeof tableName === "string" && !is(table, SQL)) {
          const selection = is(table, Subquery) ? table._.selectedFields : is(table, View) ? table[ViewBaseConfig].selectedFields : table[Table.Symbol.Columns];
          this.config.fields[tableName] = selection;
        }
      }
      if (typeof on === "function") {
        on = on(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
      }
      if (!this.config.joins) {
        this.config.joins = [];
      }
      this.config.joins.push({ on, table, joinType, alias: tableName });
      if (typeof tableName === "string") {
        switch (joinType) {
          case "left": {
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
          case "right": {
            this.joinsNotNullableMap = Object.fromEntries(Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false]));
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "cross":
          case "inner": {
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "full": {
            this.joinsNotNullableMap = Object.fromEntries(Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false]));
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
        }
      }
      return this;
    };
  }
  leftJoin = this.createJoin("left");
  rightJoin = this.createJoin("right");
  innerJoin = this.createJoin("inner");
  fullJoin = this.createJoin("full");
  crossJoin = this.createJoin("cross");
  createSetOperator(type, isAll) {
    return (rightSelection) => {
      const rightSelect = typeof rightSelection === "function" ? rightSelection(getSQLiteSetOperators()) : rightSelection;
      if (!haveSameKeys(this.getSelectedFields(), rightSelect.getSelectedFields())) {
        throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
      }
      this.config.setOperators.push({ type, isAll, rightSelect });
      return this;
    };
  }
  union = this.createSetOperator("union", false);
  unionAll = this.createSetOperator("union", true);
  intersect = this.createSetOperator("intersect", false);
  except = this.createSetOperator("except", false);
  addSetOperators(setOperators) {
    this.config.setOperators.push(...setOperators);
    return this;
  }
  where(where) {
    if (typeof where === "function") {
      where = where(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
    }
    this.config.where = where;
    return this;
  }
  having(having) {
    if (typeof having === "function") {
      having = having(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
    }
    this.config.having = having;
    return this;
  }
  groupBy(...columns) {
    if (typeof columns[0] === "function") {
      const groupBy = columns[0](new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      this.config.groupBy = Array.isArray(groupBy) ? groupBy : [groupBy];
    } else {
      this.config.groupBy = columns;
    }
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    } else {
      const orderByArray = columns;
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    }
    return this;
  }
  limit(limit) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).limit = limit;
    } else {
      this.config.limit = limit;
    }
    return this;
  }
  offset(offset) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).offset = offset;
    } else {
      this.config.offset = offset;
    }
    return this;
  }
  getSQL() {
    return this.dialect.buildSelectQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  as(alias) {
    const usedTables = [];
    usedTables.push(...extractUsedTable(this.config.table));
    if (this.config.joins) {
      for (const it of this.config.joins)
        usedTables.push(...extractUsedTable(it.table));
    }
    return new Proxy(new Subquery(this.getSQL(), this.config.fields, alias, false, [...new Set(usedTables)]), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
  }
  getSelectedFields() {
    return new Proxy(this.config.fields, new SelectionProxyHandler({ alias: this.tableName, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
  }
  $dynamic() {
    return this;
  }
}

class SQLiteSelectBase extends SQLiteSelectQueryBuilderBase {
  static [entityKind] = "SQLiteSelect";
  _prepare(isOneTimeQuery = true) {
    if (!this.session) {
      throw new Error("Cannot execute a query on a query builder. Please use a database instance instead.");
    }
    const fieldsList = orderSelectedFields(this.config.fields);
    const query = this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), fieldsList, "all", true, undefined, {
      type: "select",
      tables: [...this.usedTables]
    }, this.cacheConfig);
    query.joinsNotNullableMap = this.joinsNotNullableMap;
    return query;
  }
  $withCache(config) {
    this.cacheConfig = config === undefined ? { config: {}, enable: true, autoInvalidate: true } : config === false ? { enable: false } : { enable: true, autoInvalidate: true, ...config };
    return this;
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.all();
  }
}
applyMixins(SQLiteSelectBase, [QueryPromise]);
function createSetOperator(type, isAll) {
  return (leftSelect, rightSelect, ...restSelects) => {
    const setOperators = [rightSelect, ...restSelects].map((select) => ({
      type,
      isAll,
      rightSelect: select
    }));
    for (const setOperator of setOperators) {
      if (!haveSameKeys(leftSelect.getSelectedFields(), setOperator.rightSelect.getSelectedFields())) {
        throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
      }
    }
    return leftSelect.addSetOperators(setOperators);
  };
}
var getSQLiteSetOperators = () => ({
  union,
  unionAll,
  intersect,
  except
});
var union = createSetOperator("union", false);
var unionAll = createSetOperator("union", true);
var intersect = createSetOperator("intersect", false);
var except = createSetOperator("except", false);

// node_modules/drizzle-orm/sqlite-core/query-builders/query-builder.js
class QueryBuilder {
  static [entityKind] = "SQLiteQueryBuilder";
  dialect;
  dialectConfig;
  constructor(dialect) {
    this.dialect = is(dialect, SQLiteDialect) ? dialect : undefined;
    this.dialectConfig = is(dialect, SQLiteDialect) ? undefined : dialect;
  }
  $with = (alias, selection) => {
    const queryBuilder = this;
    const as = (qb) => {
      if (typeof qb === "function") {
        qb = qb(queryBuilder);
      }
      return new Proxy(new WithSubquery(qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
    };
    return { as };
  };
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: undefined,
        dialect: self.getDialect(),
        withList: queries
      });
    }
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: undefined,
        dialect: self.getDialect(),
        withList: queries,
        distinct: true
      });
    }
    return { select, selectDistinct };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? undefined, session: undefined, dialect: this.getDialect() });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? undefined,
      session: undefined,
      dialect: this.getDialect(),
      distinct: true
    });
  }
  getDialect() {
    if (!this.dialect) {
      this.dialect = new SQLiteSyncDialect(this.dialectConfig);
    }
    return this.dialect;
  }
}

// node_modules/drizzle-orm/sqlite-core/query-builders/insert.js
class SQLiteInsertBuilder {
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteInsertBuilder";
  values(values) {
    values = Array.isArray(values) ? values : [values];
    if (values.length === 0) {
      throw new Error("values() must be called with at least one value");
    }
    const mappedValues = values.map((entry) => {
      const result = {};
      const cols = this.table[Table.Symbol.Columns];
      for (const colKey of Object.keys(entry)) {
        const colValue = entry[colKey];
        result[colKey] = is(colValue, SQL) ? colValue : new Param(colValue, cols[colKey]);
      }
      return result;
    });
    return new SQLiteInsertBase(this.table, mappedValues, this.session, this.dialect, this.withList);
  }
  select(selectQuery) {
    const select = typeof selectQuery === "function" ? selectQuery(new QueryBuilder) : selectQuery;
    if (!is(select, SQL) && !haveSameKeys(this.table[Columns], select._.selectedFields)) {
      throw new Error("Insert select error: selected fields are not the same or are in a different order compared to the table definition");
    }
    return new SQLiteInsertBase(this.table, select, this.session, this.dialect, this.withList, true);
  }
}

class SQLiteInsertBase extends QueryPromise {
  constructor(table, values, session, dialect, withList, select) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { table, values, withList, select };
  }
  static [entityKind] = "SQLiteInsert";
  config;
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  onConflictDoNothing(config = {}) {
    if (!this.config.onConflict)
      this.config.onConflict = [];
    if (config.target === undefined) {
      this.config.onConflict.push(sql` on conflict do nothing`);
    } else {
      const targetSql = Array.isArray(config.target) ? sql`${config.target}` : sql`${[config.target]}`;
      const whereSql = config.where ? sql` where ${config.where}` : sql``;
      this.config.onConflict.push(sql` on conflict ${targetSql} do nothing${whereSql}`);
    }
    return this;
  }
  onConflictDoUpdate(config) {
    if (config.where && (config.targetWhere || config.setWhere)) {
      throw new Error('You cannot use both "where" and "targetWhere"/"setWhere" at the same time - "where" is deprecated, use "targetWhere" or "setWhere" instead.');
    }
    if (!this.config.onConflict)
      this.config.onConflict = [];
    const whereSql = config.where ? sql` where ${config.where}` : undefined;
    const targetWhereSql = config.targetWhere ? sql` where ${config.targetWhere}` : undefined;
    const setWhereSql = config.setWhere ? sql` where ${config.setWhere}` : undefined;
    const targetSql = Array.isArray(config.target) ? sql`${config.target}` : sql`${[config.target]}`;
    const setSql = this.dialect.buildUpdateSet(this.config.table, mapUpdateSet(this.config.table, config.set));
    this.config.onConflict.push(sql` on conflict ${targetSql}${targetWhereSql} do update set ${setSql}${whereSql}${setWhereSql}`);
    return this;
  }
  getSQL() {
    return this.dialect.buildInsertQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "insert",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
}

// node_modules/drizzle-orm/sqlite-core/query-builders/update.js
class SQLiteUpdateBuilder {
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteUpdateBuilder";
  set(values) {
    return new SQLiteUpdateBase(this.table, mapUpdateSet(this.table, values), this.session, this.dialect, this.withList);
  }
}

class SQLiteUpdateBase extends QueryPromise {
  constructor(table, set, session, dialect, withList) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { set, table, withList, joins: [] };
  }
  static [entityKind] = "SQLiteUpdate";
  config;
  from(source) {
    this.config.from = source;
    return this;
  }
  createJoin(joinType) {
    return (table, on) => {
      const tableName = getTableLikeName(table);
      if (typeof tableName === "string" && this.config.joins.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (typeof on === "function") {
        const from = this.config.from ? is(table, SQLiteTable) ? table[Table.Symbol.Columns] : is(table, Subquery) ? table._.selectedFields : is(table, SQLiteViewBase) ? table[ViewBaseConfig].selectedFields : undefined : undefined;
        on = on(new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })), from && new Proxy(from, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
      }
      this.config.joins.push({ on, table, joinType, alias: tableName });
      return this;
    };
  }
  leftJoin = this.createJoin("left");
  rightJoin = this.createJoin("right");
  innerJoin = this.createJoin("inner");
  fullJoin = this.createJoin("full");
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  getSQL() {
    return this.dialect.buildUpdateQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "insert",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
}

// node_modules/drizzle-orm/sqlite-core/query-builders/count.js
class SQLiteCountBuilder extends SQL {
  constructor(params) {
    super(SQLiteCountBuilder.buildEmbeddedCount(params.source, params.filters).queryChunks);
    this.params = params;
    this.session = params.session;
    this.sql = SQLiteCountBuilder.buildCount(params.source, params.filters);
  }
  sql;
  static [entityKind] = "SQLiteCountBuilderAsync";
  [Symbol.toStringTag] = "SQLiteCountBuilderAsync";
  session;
  static buildEmbeddedCount(source, filters) {
    return sql`(select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters})`;
  }
  static buildCount(source, filters) {
    return sql`select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters}`;
  }
  then(onfulfilled, onrejected) {
    return Promise.resolve(this.session.count(this.sql)).then(onfulfilled, onrejected);
  }
  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
  finally(onFinally) {
    return this.then((value) => {
      onFinally?.();
      return value;
    }, (reason) => {
      onFinally?.();
      throw reason;
    });
  }
}

// node_modules/drizzle-orm/sqlite-core/query-builders/query.js
class RelationalQueryBuilder {
  constructor(mode, fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session) {
    this.mode = mode;
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
  }
  static [entityKind] = "SQLiteAsyncRelationalQueryBuilder";
  findMany(config) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? config : {}, "many") : new SQLiteRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? config : {}, "many");
  }
  findFirst(config) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? { ...config, limit: 1 } : { limit: 1 }, "first") : new SQLiteRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? { ...config, limit: 1 } : { limit: 1 }, "first");
  }
}

class SQLiteRelationalQuery extends QueryPromise {
  constructor(fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session, config, mode) {
    super();
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
    this.config = config;
    this.mode = mode;
  }
  static [entityKind] = "SQLiteAsyncRelationalQuery";
  mode;
  getSQL() {
    return this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    }).sql;
  }
  _prepare(isOneTimeQuery = false) {
    const { query, builtQuery } = this._toSQL();
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](builtQuery, undefined, this.mode === "first" ? "get" : "all", true, (rawRows, mapColumnValue) => {
      const rows = rawRows.map((row) => mapRelationalRow(this.schema, this.tableConfig, row, query.selection, mapColumnValue));
      if (this.mode === "first") {
        return rows[0];
      }
      return rows;
    });
  }
  prepare() {
    return this._prepare(false);
  }
  _toSQL() {
    const query = this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    });
    const builtQuery = this.dialect.sqlToQuery(query.sql);
    return { query, builtQuery };
  }
  toSQL() {
    return this._toSQL().builtQuery;
  }
  executeRaw() {
    if (this.mode === "first") {
      return this._prepare(false).get();
    }
    return this._prepare(false).all();
  }
  async execute() {
    return this.executeRaw();
  }
}

class SQLiteSyncRelationalQuery extends SQLiteRelationalQuery {
  static [entityKind] = "SQLiteSyncRelationalQuery";
  sync() {
    return this.executeRaw();
  }
}

// node_modules/drizzle-orm/sqlite-core/query-builders/raw.js
class SQLiteRaw extends QueryPromise {
  constructor(execute, getSQL, action, dialect, mapBatchResult) {
    super();
    this.execute = execute;
    this.getSQL = getSQL;
    this.dialect = dialect;
    this.mapBatchResult = mapBatchResult;
    this.config = { action };
  }
  static [entityKind] = "SQLiteRaw";
  config;
  getQuery() {
    return { ...this.dialect.sqlToQuery(this.getSQL()), method: this.config.action };
  }
  mapResult(result, isFromBatch) {
    return isFromBatch ? this.mapBatchResult(result) : result;
  }
  _prepare() {
    return this;
  }
  isResponseInArrayMode() {
    return false;
  }
}

// node_modules/drizzle-orm/sqlite-core/db.js
class BaseSQLiteDatabase {
  constructor(resultKind, dialect, session, schema) {
    this.resultKind = resultKind;
    this.dialect = dialect;
    this.session = session;
    this._ = schema ? {
      schema: schema.schema,
      fullSchema: schema.fullSchema,
      tableNamesMap: schema.tableNamesMap
    } : {
      schema: undefined,
      fullSchema: {},
      tableNamesMap: {}
    };
    this.query = {};
    const query = this.query;
    if (this._.schema) {
      for (const [tableName, columns] of Object.entries(this._.schema)) {
        query[tableName] = new RelationalQueryBuilder(resultKind, schema.fullSchema, this._.schema, this._.tableNamesMap, schema.fullSchema[tableName], columns, dialect, session);
      }
    }
    this.$cache = { invalidate: async (_params) => {} };
  }
  static [entityKind] = "BaseSQLiteDatabase";
  query;
  $with = (alias, selection) => {
    const self = this;
    const as = (qb) => {
      if (typeof qb === "function") {
        qb = qb(new QueryBuilder(self.dialect));
      }
      return new Proxy(new WithSubquery(qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
    };
    return { as };
  };
  $count(source, filters) {
    return new SQLiteCountBuilder({ source, filters, session: this.session });
  }
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: self.session,
        dialect: self.dialect,
        withList: queries
      });
    }
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: self.session,
        dialect: self.dialect,
        withList: queries,
        distinct: true
      });
    }
    function update(table) {
      return new SQLiteUpdateBuilder(table, self.session, self.dialect, queries);
    }
    function insert(into) {
      return new SQLiteInsertBuilder(into, self.session, self.dialect, queries);
    }
    function delete_(from) {
      return new SQLiteDeleteBase(from, self.session, self.dialect, queries);
    }
    return { select, selectDistinct, update, insert, delete: delete_ };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? undefined, session: this.session, dialect: this.dialect });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? undefined,
      session: this.session,
      dialect: this.dialect,
      distinct: true
    });
  }
  update(table) {
    return new SQLiteUpdateBuilder(table, this.session, this.dialect);
  }
  $cache;
  insert(into) {
    return new SQLiteInsertBuilder(into, this.session, this.dialect);
  }
  delete(from) {
    return new SQLiteDeleteBase(from, this.session, this.dialect);
  }
  run(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.run(sequel), () => sequel, "run", this.dialect, this.session.extractRawRunValueFromBatchResult.bind(this.session));
    }
    return this.session.run(sequel);
  }
  all(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.all(sequel), () => sequel, "all", this.dialect, this.session.extractRawAllValueFromBatchResult.bind(this.session));
    }
    return this.session.all(sequel);
  }
  get(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.get(sequel), () => sequel, "get", this.dialect, this.session.extractRawGetValueFromBatchResult.bind(this.session));
    }
    return this.session.get(sequel);
  }
  values(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.values(sequel), () => sequel, "values", this.dialect, this.session.extractRawValuesValueFromBatchResult.bind(this.session));
    }
    return this.session.values(sequel);
  }
  transaction(transaction, config) {
    return this.session.transaction(transaction, config);
  }
}

// node_modules/drizzle-orm/cache/core/cache.js
class Cache {
  static [entityKind] = "Cache";
}

class NoopCache extends Cache {
  strategy() {
    return "all";
  }
  static [entityKind] = "NoopCache";
  async get(_key) {
    return;
  }
  async put(_hashedQuery, _response, _tables, _config) {}
  async onMutate(_params) {}
}
async function hashQuery(sql, params) {
  const dataToHash = `${sql}-${JSON.stringify(params)}`;
  const encoder = new TextEncoder;
  const data = encoder.encode(dataToHash);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = [...new Uint8Array(hashBuffer)];
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hashHex;
}

// node_modules/drizzle-orm/sqlite-core/session.js
class ExecuteResultSync extends QueryPromise {
  constructor(resultCb) {
    super();
    this.resultCb = resultCb;
  }
  static [entityKind] = "ExecuteResultSync";
  async execute() {
    return this.resultCb();
  }
  sync() {
    return this.resultCb();
  }
}

class SQLitePreparedQuery {
  constructor(mode, executeMethod, query, cache, queryMetadata, cacheConfig) {
    this.mode = mode;
    this.executeMethod = executeMethod;
    this.query = query;
    this.cache = cache;
    this.queryMetadata = queryMetadata;
    this.cacheConfig = cacheConfig;
    if (cache && cache.strategy() === "all" && cacheConfig === undefined) {
      this.cacheConfig = { enable: true, autoInvalidate: true };
    }
    if (!this.cacheConfig?.enable) {
      this.cacheConfig = undefined;
    }
  }
  static [entityKind] = "PreparedQuery";
  joinsNotNullableMap;
  async queryWithCache(queryString, params, query) {
    if (this.cache === undefined || is(this.cache, NoopCache) || this.queryMetadata === undefined) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (this.cacheConfig && !this.cacheConfig.enable) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if ((this.queryMetadata.type === "insert" || this.queryMetadata.type === "update" || this.queryMetadata.type === "delete") && this.queryMetadata.tables.length > 0) {
      try {
        const [res] = await Promise.all([
          query(),
          this.cache.onMutate({ tables: this.queryMetadata.tables })
        ]);
        return res;
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (!this.cacheConfig) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (this.queryMetadata.type === "select") {
      const fromCache = await this.cache.get(this.cacheConfig.tag ?? await hashQuery(queryString, params), this.queryMetadata.tables, this.cacheConfig.tag !== undefined, this.cacheConfig.autoInvalidate);
      if (fromCache === undefined) {
        let result;
        try {
          result = await query();
        } catch (e) {
          throw new DrizzleQueryError(queryString, params, e);
        }
        await this.cache.put(this.cacheConfig.tag ?? await hashQuery(queryString, params), result, this.cacheConfig.autoInvalidate ? this.queryMetadata.tables : [], this.cacheConfig.tag !== undefined, this.cacheConfig.config);
        return result;
      }
      return fromCache;
    }
    try {
      return await query();
    } catch (e) {
      throw new DrizzleQueryError(queryString, params, e);
    }
  }
  getQuery() {
    return this.query;
  }
  mapRunResult(result, _isFromBatch) {
    return result;
  }
  mapAllResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  mapGetResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  execute(placeholderValues) {
    if (this.mode === "async") {
      return this[this.executeMethod](placeholderValues);
    }
    return new ExecuteResultSync(() => this[this.executeMethod](placeholderValues));
  }
  mapResult(response, isFromBatch) {
    switch (this.executeMethod) {
      case "run": {
        return this.mapRunResult(response, isFromBatch);
      }
      case "all": {
        return this.mapAllResult(response, isFromBatch);
      }
      case "get": {
        return this.mapGetResult(response, isFromBatch);
      }
    }
  }
}

class SQLiteSession {
  constructor(dialect) {
    this.dialect = dialect;
  }
  static [entityKind] = "SQLiteSession";
  prepareOneTimeQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig) {
    return this.prepareQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig);
  }
  run(query) {
    const staticQuery = this.dialect.sqlToQuery(query);
    try {
      return this.prepareOneTimeQuery(staticQuery, undefined, "run", false).run();
    } catch (err) {
      throw new DrizzleError({ cause: err, message: `Failed to run the query '${staticQuery.sql}'` });
    }
  }
  extractRawRunValueFromBatchResult(result) {
    return result;
  }
  all(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).all();
  }
  extractRawAllValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  get(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).get();
  }
  extractRawGetValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  values(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).values();
  }
  async count(sql) {
    const result = await this.values(sql);
    return result[0][0];
  }
  extractRawValuesValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
}

class SQLiteTransaction extends BaseSQLiteDatabase {
  constructor(resultType, dialect, session, schema, nestedIndex = 0) {
    super(resultType, dialect, session, schema);
    this.schema = schema;
    this.nestedIndex = nestedIndex;
  }
  static [entityKind] = "SQLiteTransaction";
  rollback() {
    throw new TransactionRollbackError;
  }
}

// node_modules/drizzle-orm/bun-sqlite/session.js
class SQLiteBunSession extends SQLiteSession {
  constructor(client, dialect, schema, options = {}) {
    super(dialect);
    this.client = client;
    this.schema = schema;
    this.logger = options.logger ?? new NoopLogger;
  }
  static [entityKind] = "SQLiteBunSession";
  logger;
  exec(query) {
    this.client.exec(query);
  }
  prepareQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper) {
    const stmt = this.client.prepare(query.sql);
    return new PreparedQuery(stmt, query, this.logger, fields, executeMethod, isResponseInArrayMode, customResultMapper);
  }
  transaction(transaction, config = {}) {
    const tx = new SQLiteBunTransaction("sync", this.dialect, this, this.schema);
    let result;
    const nativeTx = this.client.transaction(() => {
      result = transaction(tx);
    });
    nativeTx[config.behavior ?? "deferred"]();
    return result;
  }
}

class SQLiteBunTransaction extends SQLiteTransaction {
  static [entityKind] = "SQLiteBunTransaction";
  transaction(transaction) {
    const savepointName = `sp${this.nestedIndex}`;
    const tx = new SQLiteBunTransaction("sync", this.dialect, this.session, this.schema, this.nestedIndex + 1);
    this.session.run(sql.raw(`savepoint ${savepointName}`));
    try {
      const result = transaction(tx);
      this.session.run(sql.raw(`release savepoint ${savepointName}`));
      return result;
    } catch (err) {
      this.session.run(sql.raw(`rollback to savepoint ${savepointName}`));
      throw err;
    }
  }
}

class PreparedQuery extends SQLitePreparedQuery {
  constructor(stmt, query, logger, fields, executeMethod, _isResponseInArrayMode, customResultMapper) {
    super("sync", executeMethod, query);
    this.stmt = stmt;
    this.logger = logger;
    this.fields = fields;
    this._isResponseInArrayMode = _isResponseInArrayMode;
    this.customResultMapper = customResultMapper;
  }
  static [entityKind] = "SQLiteBunPreparedQuery";
  run(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    return this.stmt.run(...params);
  }
  all(placeholderValues) {
    const { fields, query, logger, joinsNotNullableMap, stmt, customResultMapper } = this;
    if (!fields && !customResultMapper) {
      const params = fillPlaceholders(query.params, placeholderValues ?? {});
      logger.logQuery(query.sql, params);
      return stmt.all(...params);
    }
    const rows = this.values(placeholderValues);
    if (customResultMapper) {
      return customResultMapper(rows);
    }
    return rows.map((row) => mapResultRow(fields, row, joinsNotNullableMap));
  }
  get(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    const row = this.stmt.values(...params)[0];
    if (!row) {
      return;
    }
    const { fields, joinsNotNullableMap, customResultMapper } = this;
    if (!fields && !customResultMapper) {
      return row;
    }
    if (customResultMapper) {
      return customResultMapper([row]);
    }
    return mapResultRow(fields, row, joinsNotNullableMap);
  }
  values(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    return this.stmt.values(...params);
  }
  isResponseInArrayMode() {
    return this._isResponseInArrayMode;
  }
}

// node_modules/drizzle-orm/bun-sqlite/driver.js
class BunSQLiteDatabase extends BaseSQLiteDatabase {
  static [entityKind] = "BunSQLiteDatabase";
}
function construct(client, config = {}) {
  const dialect = new SQLiteSyncDialect({ casing: config.casing });
  let logger;
  if (config.logger === true) {
    logger = new DefaultLogger;
  } else if (config.logger !== false) {
    logger = config.logger;
  }
  let schema;
  if (config.schema) {
    const tablesConfig = extractTablesRelationalConfig(config.schema, createTableRelationsHelpers);
    schema = {
      fullSchema: config.schema,
      schema: tablesConfig.tables,
      tableNamesMap: tablesConfig.tableNamesMap
    };
  }
  const session = new SQLiteBunSession(client, dialect, schema, { logger });
  const db = new BunSQLiteDatabase("sync", dialect, session, schema);
  db.$client = client;
  return db;
}
function drizzle(...params) {
  if (params[0] === undefined || typeof params[0] === "string") {
    const instance = params[0] === undefined ? new Database : new Database(params[0]);
    return construct(instance, params[1]);
  }
  if (isConfig(params[0])) {
    const { connection, client, ...drizzleConfig } = params[0];
    if (client)
      return construct(client, drizzleConfig);
    if (typeof connection === "object") {
      const { source, ...opts } = connection;
      const options = Object.values(opts).filter((v) => v !== undefined).length ? opts : undefined;
      const instance2 = new Database(source, options);
      return construct(instance2, drizzleConfig);
    }
    const instance = new Database(connection);
    return construct(instance, drizzleConfig);
  }
  return construct(params[0], params[1]);
}
((drizzle2) => {
  function mock(config) {
    return construct({}, config);
  }
  drizzle2.mock = mock;
})(drizzle || (drizzle = {}));

// server/standalone.ts
import { join, resolve, extname } from "path";

// node_modules/web-push/src/web-push-lib.js
import https from "https";

// node_modules/https-proxy-agent/dist/index.js
var import_debug2 = __toESM(require_src(), 1);
import * as net2 from "net";
import * as tls from "tls";
import assert from "assert";

// node_modules/agent-base/dist/index.js
import * as net from "net";
import * as http from "http";
import { Agent as HttpsAgent } from "https";
var INTERNAL = Symbol("AgentBaseInternalState");

class Agent2 extends http.Agent {
  constructor(opts) {
    super(opts);
    this[INTERNAL] = {};
  }
  isSecureEndpoint(options) {
    if (options) {
      if (typeof options.secureEndpoint === "boolean") {
        return options.secureEndpoint;
      }
      if (typeof options.protocol === "string") {
        return options.protocol === "https:";
      }
    }
    const { stack } = new Error;
    if (typeof stack !== "string")
      return false;
    return stack.split(`
`).some((l) => l.indexOf("(https.js:") !== -1 || l.indexOf("node:https:") !== -1);
  }
  incrementSockets(name) {
    if (this.maxSockets === Infinity && this.maxTotalSockets === Infinity) {
      return null;
    }
    if (!this.sockets[name]) {
      this.sockets[name] = [];
    }
    const fakeSocket = new net.Socket({ writable: false });
    this.sockets[name].push(fakeSocket);
    this.totalSocketCount++;
    return fakeSocket;
  }
  decrementSockets(name, socket) {
    if (!this.sockets[name] || socket === null) {
      return;
    }
    const sockets = this.sockets[name];
    const index = sockets.indexOf(socket);
    if (index !== -1) {
      sockets.splice(index, 1);
      this.totalSocketCount--;
      if (sockets.length === 0) {
        delete this.sockets[name];
      }
    }
  }
  getName(options) {
    const secureEndpoint = this.isSecureEndpoint(options);
    if (secureEndpoint) {
      return HttpsAgent.prototype.getName.call(this, options);
    }
    return super.getName(options);
  }
  createSocket(req, options, cb) {
    const connectOpts = {
      ...options,
      secureEndpoint: this.isSecureEndpoint(options)
    };
    const name = this.getName(connectOpts);
    const fakeSocket = this.incrementSockets(name);
    Promise.resolve().then(() => this.connect(req, connectOpts)).then((socket) => {
      this.decrementSockets(name, fakeSocket);
      if (typeof socket.addRequest === "function") {
        try {
          return socket.addRequest(req, connectOpts);
        } catch (err) {
          return cb(err);
        }
      }
      this[INTERNAL].currentSocket = socket;
      super.createSocket(req, options, cb);
    }, (err) => {
      this.decrementSockets(name, fakeSocket);
      cb(err);
    });
  }
  createConnection() {
    const socket = this[INTERNAL].currentSocket;
    this[INTERNAL].currentSocket = undefined;
    if (!socket) {
      throw new Error("No socket was returned in the `connect()` function");
    }
    return socket;
  }
  get defaultPort() {
    return this[INTERNAL].defaultPort ?? (this.protocol === "https:" ? 443 : 80);
  }
  set defaultPort(v) {
    if (this[INTERNAL]) {
      this[INTERNAL].defaultPort = v;
    }
  }
  get protocol() {
    return this[INTERNAL].protocol ?? (this.isSecureEndpoint() ? "https:" : "http:");
  }
  set protocol(v) {
    if (this[INTERNAL]) {
      this[INTERNAL].protocol = v;
    }
  }
}

// node_modules/https-proxy-agent/dist/index.js
import { URL as URL2 } from "url";

// node_modules/https-proxy-agent/dist/parse-proxy-response.js
var import_debug = __toESM(require_src(), 1);
var debug = import_debug.default("https-proxy-agent:parse-proxy-response");
function parseProxyResponse(socket) {
  return new Promise((resolve, reject) => {
    let buffersLength = 0;
    const buffers = [];
    function read() {
      const b = socket.read();
      if (b)
        ondata(b);
      else
        socket.once("readable", read);
    }
    function cleanup() {
      socket.removeListener("end", onend);
      socket.removeListener("error", onerror);
      socket.removeListener("readable", read);
    }
    function onend() {
      cleanup();
      debug("onend");
      reject(new Error("Proxy connection ended before receiving CONNECT response"));
    }
    function onerror(err) {
      cleanup();
      debug("onerror %o", err);
      reject(err);
    }
    function ondata(b) {
      buffers.push(b);
      buffersLength += b.length;
      const buffered = Buffer.concat(buffers, buffersLength);
      const endOfHeaders = buffered.indexOf(`\r
\r
`);
      if (endOfHeaders === -1) {
        debug("have not received end of HTTP headers yet...");
        read();
        return;
      }
      const headerParts = buffered.slice(0, endOfHeaders).toString("ascii").split(`\r
`);
      const firstLine = headerParts.shift();
      if (!firstLine) {
        socket.destroy();
        return reject(new Error("No header received from proxy CONNECT response"));
      }
      const firstLineParts = firstLine.split(" ");
      const statusCode = +firstLineParts[1];
      const statusText = firstLineParts.slice(2).join(" ");
      const headers = {};
      for (const header of headerParts) {
        if (!header)
          continue;
        const firstColon = header.indexOf(":");
        if (firstColon === -1) {
          socket.destroy();
          return reject(new Error(`Invalid header from proxy CONNECT response: "${header}"`));
        }
        const key = header.slice(0, firstColon).toLowerCase();
        const value = header.slice(firstColon + 1).trimStart();
        const current = headers[key];
        if (typeof current === "string") {
          headers[key] = [current, value];
        } else if (Array.isArray(current)) {
          current.push(value);
        } else {
          headers[key] = value;
        }
      }
      debug("got proxy server response: %o %o", firstLine, headers);
      cleanup();
      resolve({
        connect: {
          statusCode,
          statusText,
          headers
        },
        buffered
      });
    }
    socket.on("error", onerror);
    socket.on("end", onend);
    read();
  });
}

// node_modules/proxy-agent-negotiate/dist/index.js
function createNegotiateAuth() {
  return async ({ response, scheme }) => {
    if (scheme.toLowerCase() !== "negotiate") {
      throw new Error(`Expected Negotiate scheme but got "${scheme}"`);
    }
    let kerberos;
    try {
      kerberos = await import("kerberos");
    } catch {
      throw new Error('The "kerberos" package is required for Negotiate proxy authentication. Install it with: npm install kerberos');
    }
    const proxyAuthenticate = response.headers["proxy-authenticate"] || "";
    const challengeHeader = Array.isArray(proxyAuthenticate) ? proxyAuthenticate[0] : proxyAuthenticate;
    const serverToken = typeof challengeHeader === "string" && challengeHeader.includes(" ") ? challengeHeader.split(" ").slice(1).join(" ") : undefined;
    const client = await kerberos.initializeClient("HTTP@proxy", {
      mechOID: kerberos.GSS_MECH_OID_SPNEGO
    });
    const token = await client.step(serverToken || "");
    if (!token) {
      throw new Error("Kerberos client.step() returned no token");
    }
    return {
      headers: {
        "Proxy-Authorization": `Negotiate ${token}`
      }
    };
  };
}

// node_modules/https-proxy-agent/dist/index.js
var debug2 = import_debug2.default("https-proxy-agent");
var setServernameFromNonIpHost = (options) => {
  if (options.servername === undefined && options.host && !net2.isIP(options.host)) {
    return {
      ...options,
      servername: options.host
    };
  }
  return options;
};

class HttpsProxyAgent extends Agent2 {
  constructor(proxy, opts) {
    super(opts);
    this.options = { path: undefined };
    this.proxy = typeof proxy === "string" ? new URL2(proxy) : proxy;
    this.proxyHeaders = opts?.headers ?? {};
    debug2("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
    if (opts?.negotiate) {
      this.onProxyAuth = createNegotiateAuth();
    } else if (opts?.onProxyAuth) {
      this.onProxyAuth = opts.onProxyAuth;
    }
    const host = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, "");
    const port = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
    this.connectOpts = {
      ALPNProtocols: ["http/1.1"],
      ...opts ? omit(opts, "headers", "onProxyAuth", "negotiate") : null,
      host,
      port
    };
  }
  async connect(req, opts) {
    const { proxy } = this;
    if (!opts.host) {
      throw new TypeError('No "host" provided');
    }
    let socket;
    if (proxy.protocol === "https:") {
      debug2("Creating `tls.Socket`: %o", this.connectOpts);
      socket = tls.connect(setServernameFromNonIpHost(this.connectOpts));
    } else {
      debug2("Creating `net.Socket`: %o", this.connectOpts);
      socket = net2.connect(this.connectOpts);
    }
    const headers = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : { ...this.proxyHeaders };
    const host = net2.isIPv6(opts.host) ? `[${opts.host}]` : opts.host;
    let payload = `CONNECT ${host}:${opts.port} HTTP/1.1\r
`;
    if (proxy.username || proxy.password) {
      const auth = `${decodeURIComponent(proxy.username)}:${decodeURIComponent(proxy.password)}`;
      headers["Proxy-Authorization"] = `Basic ${Buffer.from(auth).toString("base64")}`;
    }
    headers.Host = `${host}:${opts.port}`;
    if (!headers["Proxy-Connection"]) {
      headers["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
    }
    for (const name of Object.keys(headers)) {
      payload += `${name}: ${headers[name]}\r
`;
    }
    const proxyResponsePromise = parseProxyResponse(socket);
    socket.write(`${payload}\r
`);
    const { connect: connect3, buffered } = await proxyResponsePromise;
    req.emit("proxyConnect", connect3);
    this.emit("proxyConnect", connect3, req);
    req.emit("proxy", { proxy: this.proxy.href, socket });
    if (connect3.statusCode === 200) {
      req.once("socket", resume);
      if (opts.secureEndpoint) {
        debug2("Upgrading socket connection to TLS");
        return tls.connect({
          ...omit(setServernameFromNonIpHost(opts), "host", "path", "port"),
          socket
        });
      }
      return socket;
    }
    if (connect3.statusCode === 407 && this.onProxyAuth) {
      debug2("Got 407 response, invoking onProxyAuth callback");
      socket.destroy();
      const proxyAuthenticate = connect3.headers["proxy-authenticate"] || "";
      const scheme = Array.isArray(proxyAuthenticate) ? proxyAuthenticate[0].split(/\s/)[0] : proxyAuthenticate.split(/\s/)[0];
      const authResponse = await this.onProxyAuth({
        response: connect3,
        scheme
      });
      return this._connectWithAuth(req, opts, authResponse.headers);
    }
    socket.destroy();
    const fakeSocket = new net2.Socket({ writable: false });
    fakeSocket.readable = true;
    req.once("socket", (s) => {
      debug2("Replaying proxy buffer for failed request");
      assert(s.listenerCount("data") > 0);
      s.push(buffered);
      s.push(null);
    });
    return fakeSocket;
  }
  async _connectWithAuth(req, opts, authHeaders) {
    const { proxy } = this;
    let socket;
    if (proxy.protocol === "https:") {
      socket = tls.connect(setServernameFromNonIpHost(this.connectOpts));
    } else {
      socket = net2.connect(this.connectOpts);
    }
    const headers = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : { ...this.proxyHeaders };
    const host = net2.isIPv6(opts.host) ? `[${opts.host}]` : opts.host;
    let payload = `CONNECT ${host}:${opts.port} HTTP/1.1\r
`;
    if (proxy.username || proxy.password) {
      const auth = `${decodeURIComponent(proxy.username)}:${decodeURIComponent(proxy.password)}`;
      headers["Proxy-Authorization"] = `Basic ${Buffer.from(auth).toString("base64")}`;
    }
    Object.assign(headers, authHeaders);
    headers.Host = `${host}:${opts.port}`;
    if (!headers["Proxy-Connection"]) {
      headers["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
    }
    for (const name of Object.keys(headers)) {
      payload += `${name}: ${headers[name]}\r
`;
    }
    const proxyResponsePromise = parseProxyResponse(socket);
    socket.write(`${payload}\r
`);
    const { connect: connect3 } = await proxyResponsePromise;
    req.emit("proxyConnect", connect3);
    this.emit("proxyConnect", connect3, req);
    if (connect3.statusCode === 200) {
      req.once("socket", resume);
      if (opts.secureEndpoint) {
        debug2("Upgrading socket connection to TLS");
        return tls.connect({
          ...omit(setServernameFromNonIpHost(opts), "host", "path", "port"),
          socket
        });
      }
      return socket;
    }
    socket.destroy();
    throw new Error(`Proxy authentication failed with status ${connect3.statusCode} after retry`);
  }
}
HttpsProxyAgent.protocols = ["http", "https"];
function resume(socket) {
  setImmediate(() => {
    socket.resume();
  });
}
function omit(obj, ...keys) {
  const ret = {};
  let key;
  for (key in obj) {
    if (!keys.includes(key)) {
      ret[key] = obj[key];
    }
  }
  return ret;
}

// node_modules/web-push/src/web-push-error.js
class WebPushError extends Error {
  constructor(message, statusCode, headers, body, endpoint) {
    super(message);
    this.name = "WebPushError";
    this.statusCode = statusCode;
    this.headers = headers;
    this.body = body;
    this.endpoint = endpoint;
  }
}

// node_modules/web-push/src/vapid-helper.js
var import_asn1 = __toESM(require_asn1(), 1);
import { URL as URL3 } from "url";

// node_modules/jws/index.js
var SignStream = require_sign_stream();
var VerifyStream = require_verify_stream();
var ALGORITHMS = [
  "HS256",
  "HS384",
  "HS512",
  "RS256",
  "RS384",
  "RS512",
  "PS256",
  "PS384",
  "PS512",
  "ES256",
  "ES384",
  "ES512"
];
var $ALGORITHMS = ALGORITHMS;
var $sign = SignStream.sign;
var $verify = VerifyStream.verify;
var $decode = VerifyStream.decode;
var $isValid = VerifyStream.isValid;
var $createSign = function createSign(opts) {
  return new SignStream(opts);
};
var $createVerify = function createVerify(opts) {
  return new VerifyStream(opts);
};

// node_modules/web-push/src/web-push-constants.js
var supportedContentEncodings = {
  AES_GCM: "aesgcm",
  AES_128_GCM: "aes128gcm"
};
var supportedUrgency = {
  VERY_LOW: "very-low",
  LOW: "low",
  NORMAL: "normal",
  HIGH: "high"
};

// node_modules/web-push/src/urlsafe-base64-helper.js
function validate(base64) {
  return /^[A-Za-z0-9\-_]+$/.test(base64);
}

// node_modules/web-push/src/vapid-helper.js
var DEFAULT_EXPIRATION_SECONDS = 12 * 60 * 60;
var MAX_EXPIRATION_SECONDS = 24 * 60 * 60;
var ECPrivateKeyASN = import_asn1.default.define("ECPrivateKey", function() {
  this.seq().obj(this.key("version").int(), this.key("privateKey").octstr(), this.key("parameters").explicit(0).objid().optional(), this.key("publicKey").explicit(1).bitstr().optional());
});
function toPEM(key) {
  return ECPrivateKeyASN.encode({
    version: 1,
    privateKey: key,
    parameters: [1, 2, 840, 10045, 3, 1, 7]
  }, "pem", {
    label: "EC PRIVATE KEY"
  });
}
function validateSubject(subject) {
  if (!subject) {
    throw new Error("No subject set in vapidDetails.subject.");
  }
  if (typeof subject !== "string" || subject.length === 0) {
    throw new Error("The subject value must be a string containing an https: URL or " + "mailto: address. " + subject);
  }
  let subjectParseResult;
  try {
    subjectParseResult = new URL3(subject);
  } catch (err) {
    throw new Error("Vapid subject is not a valid URL. " + subject, {
      cause: err
    });
  }
  if (!["https:", "mailto:"].includes(subjectParseResult.protocol)) {
    throw new Error("Vapid subject is not an https: or mailto: URL. " + subject);
  }
  if (subjectParseResult.hostname === "localhost") {
    console.warn("Vapid subject points to a localhost web URI, which is unsupported by " + "Apple's push notification server and will result in a BadJwtToken error when " + "sending notifications.");
  }
}
function validatePublicKey(publicKey) {
  if (!publicKey) {
    throw new Error("No key set vapidDetails.publicKey");
  }
  if (typeof publicKey !== "string") {
    throw new Error("Vapid public key is must be a URL safe Base 64 " + "encoded string.");
  }
  if (!validate(publicKey)) {
    throw new Error('Vapid public key must be a URL safe Base 64 (without "=")');
  }
  publicKey = Buffer.from(publicKey, "base64url");
  if (publicKey.length !== 65) {
    throw new Error("Vapid public key should be 65 bytes long when decoded.");
  }
}
function validatePrivateKey(privateKey) {
  if (!privateKey) {
    throw new Error("No key set in vapidDetails.privateKey");
  }
  if (typeof privateKey !== "string") {
    throw new Error("Vapid private key must be a URL safe Base 64 " + "encoded string.");
  }
  if (!validate(privateKey)) {
    throw new Error('Vapid private key must be a URL safe Base 64 (without "=")');
  }
  privateKey = Buffer.from(privateKey, "base64url");
  if (privateKey.length !== 32) {
    throw new Error("Vapid private key should be 32 bytes long when decoded.");
  }
}
function getFutureExpirationTimestamp(numSeconds) {
  const futureExp = new Date;
  futureExp.setSeconds(futureExp.getSeconds() + numSeconds);
  return Math.floor(futureExp.getTime() / 1000);
}
function validateExpiration(expiration) {
  if (!Number.isInteger(expiration)) {
    throw new Error("`expiration` value must be a number");
  }
  if (expiration < 0) {
    throw new Error("`expiration` must be a positive integer");
  }
  const maxExpirationTimestamp = getFutureExpirationTimestamp(MAX_EXPIRATION_SECONDS);
  if (expiration >= maxExpirationTimestamp) {
    throw new Error("`expiration` value is greater than maximum of 24 hours");
  }
}
function getVapidHeaders(audience, subject, publicKey, privateKey, contentEncoding, expiration) {
  if (!audience) {
    throw new Error("No audience could be generated for VAPID.");
  }
  if (typeof audience !== "string" || audience.length === 0) {
    throw new Error("The audience value must be a string containing the " + "origin of a push service. " + audience);
  }
  try {
    new URL3(audience);
  } catch (err) {
    throw new Error("VAPID audience is not a url. " + audience, {
      cause: err
    });
  }
  validateSubject(subject);
  validatePublicKey(publicKey);
  validatePrivateKey(privateKey);
  privateKey = Buffer.from(privateKey, "base64url");
  if (expiration) {
    validateExpiration(expiration);
  } else {
    expiration = getFutureExpirationTimestamp(DEFAULT_EXPIRATION_SECONDS);
  }
  const header = {
    typ: "JWT",
    alg: "ES256"
  };
  const jwtPayload = {
    aud: audience,
    exp: expiration,
    sub: subject
  };
  const jwt = exports_jws.sign({
    header,
    payload: jwtPayload,
    privateKey: toPEM(privateKey)
  });
  if (contentEncoding === supportedContentEncodings.AES_128_GCM) {
    return {
      Authorization: "vapid t=" + jwt + ", k=" + publicKey
    };
  }
  if (contentEncoding === supportedContentEncodings.AES_GCM) {
    return {
      Authorization: "WebPush " + jwt,
      "Crypto-Key": "p256ecdsa=" + publicKey
    };
  }
  throw new Error("Unsupported encoding type specified.");
}

// node_modules/web-push/src/encryption-helper.js
var import_http_ece = __toESM(require_ece(), 1);
import crypto2 from "crypto";
function encrypt(userPublicKey, userAuth, payload, contentEncoding) {
  if (!userPublicKey) {
    throw new Error("No user public key provided for encryption.");
  }
  if (typeof userPublicKey !== "string") {
    throw new Error("The subscription p256dh value must be a string.");
  }
  if (Buffer.from(userPublicKey, "base64url").length !== 65) {
    throw new Error("The subscription p256dh value should be 65 bytes long.");
  }
  if (!userAuth) {
    throw new Error("No user auth provided for encryption.");
  }
  if (typeof userAuth !== "string") {
    throw new Error("The subscription auth key must be a string.");
  }
  if (Buffer.from(userAuth, "base64url").length < 16) {
    throw new Error("The subscription auth key should be at least 16 " + "bytes long");
  }
  if (typeof payload !== "string" && !Buffer.isBuffer(payload)) {
    throw new Error("Payload must be either a string or a Node Buffer.");
  }
  if (typeof payload === "string" || payload instanceof String) {
    payload = Buffer.from(payload);
  }
  const localCurve = crypto2.createECDH("prime256v1");
  const localPublicKey = localCurve.generateKeys();
  const salt = crypto2.randomBytes(16).toString("base64url");
  const cipherText = import_http_ece.default.encrypt(payload, {
    version: contentEncoding,
    dh: userPublicKey,
    privateKey: localCurve,
    salt,
    authSecret: userAuth
  });
  return {
    localPublicKey,
    salt,
    cipherText
  };
}

// node_modules/web-push/src/web-push-lib.js
var DEFAULT_TTL = 2419200;
var gcmAPIKey = "";
var vapidDetails;

class WebPushLib {
  setGCMAPIKey(apiKey) {
    if (apiKey === null) {
      gcmAPIKey = null;
      return;
    }
    if (typeof apiKey === "undefined" || typeof apiKey !== "string" || apiKey.length === 0) {
      throw new Error("The GCM API Key should be a non-empty string or null.");
    }
    gcmAPIKey = apiKey;
  }
  setVapidDetails(subject, publicKey, privateKey) {
    if (arguments.length === 1 && arguments[0] === null) {
      vapidDetails = null;
      return;
    }
    validateSubject(subject);
    validatePublicKey(publicKey);
    validatePrivateKey(privateKey);
    vapidDetails = {
      subject,
      publicKey,
      privateKey
    };
  }
  generateRequestDetails(subscription, payload, options) {
    if (!subscription || !subscription.endpoint) {
      throw new Error("You must pass in a subscription with at least " + "an endpoint.");
    }
    if (typeof subscription.endpoint !== "string" || subscription.endpoint.length === 0) {
      throw new Error("The subscription endpoint must be a string with " + "a valid URL.");
    }
    if (payload) {
      if (typeof subscription !== "object" || !subscription.keys || !subscription.keys.p256dh || !subscription.keys.auth) {
        throw new Error("To send a message with a payload, the " + "subscription must have 'auth' and 'p256dh' keys.");
      }
    }
    let currentGCMAPIKey = gcmAPIKey;
    let currentVapidDetails = vapidDetails;
    let timeToLive = DEFAULT_TTL;
    let extraHeaders = {};
    let contentEncoding = supportedContentEncodings.AES_128_GCM;
    let urgency = supportedUrgency.NORMAL;
    let topic;
    let proxy;
    let agent;
    let timeout;
    if (options) {
      const validOptionKeys = [
        "headers",
        "gcmAPIKey",
        "vapidDetails",
        "TTL",
        "contentEncoding",
        "urgency",
        "topic",
        "proxy",
        "agent",
        "timeout"
      ];
      const optionKeys = Object.keys(options);
      for (let i = 0;i < optionKeys.length; i += 1) {
        const optionKey = optionKeys[i];
        if (!validOptionKeys.includes(optionKey)) {
          throw new Error("'" + optionKey + "' is an invalid option. " + "The valid options are ['" + validOptionKeys.join("', '") + "'].");
        }
      }
      if (options.headers) {
        extraHeaders = options.headers;
        let duplicates = Object.keys(extraHeaders).filter(function(header) {
          return typeof options[header] !== "undefined";
        });
        if (duplicates.length > 0) {
          throw new Error("Duplicated headers defined [" + duplicates.join(",") + "]. Please either define the header in the" + "top level options OR in the 'headers' key.");
        }
      }
      if (options.gcmAPIKey) {
        currentGCMAPIKey = options.gcmAPIKey;
      }
      if (options.vapidDetails !== undefined) {
        currentVapidDetails = options.vapidDetails;
      }
      if (options.TTL !== undefined) {
        timeToLive = Number(options.TTL);
        if (timeToLive < 0) {
          throw new Error("TTL should be a number and should be at least 0");
        }
      }
      if (options.contentEncoding) {
        if (options.contentEncoding === supportedContentEncodings.AES_128_GCM || options.contentEncoding === supportedContentEncodings.AES_GCM) {
          contentEncoding = options.contentEncoding;
        } else {
          throw new Error("Unsupported content encoding specified.");
        }
      }
      if (options.urgency) {
        if (options.urgency === supportedUrgency.VERY_LOW || options.urgency === supportedUrgency.LOW || options.urgency === supportedUrgency.NORMAL || options.urgency === supportedUrgency.HIGH) {
          urgency = options.urgency;
        } else {
          throw new Error("Unsupported urgency specified.");
        }
      }
      if (options.topic) {
        if (!validate(options.topic)) {
          throw new Error("Unsupported characters set use the URL or filename-safe Base64 characters set");
        }
        if (options.topic.length > 32) {
          throw new Error("use maximum of 32 characters from the URL or filename-safe Base64 characters set");
        }
        topic = options.topic;
      }
      if (options.proxy) {
        if (typeof options.proxy === "string" || typeof options.proxy.host === "string") {
          proxy = options.proxy;
        } else {
          console.warn("Attempt to use proxy option, but invalid type it should be a string or proxy options object.");
        }
      }
      if (options.agent) {
        if (options.agent instanceof https.Agent) {
          if (proxy) {
            console.warn("Agent option will be ignored because proxy option is defined.");
          }
          agent = options.agent;
        } else {
          console.warn("Wrong type for the agent option, it should be an instance of https.Agent.");
        }
      }
      if (typeof options.timeout === "number") {
        timeout = options.timeout;
      }
    }
    if (typeof timeToLive === "undefined") {
      timeToLive = DEFAULT_TTL;
    }
    const requestDetails = {
      method: "POST",
      headers: {
        TTL: timeToLive
      }
    };
    Object.keys(extraHeaders).forEach(function(header) {
      requestDetails.headers[header] = extraHeaders[header];
    });
    let requestPayload = null;
    if (payload) {
      const encrypted = encrypt(subscription.keys.p256dh, subscription.keys.auth, payload, contentEncoding);
      requestDetails.headers["Content-Length"] = encrypted.cipherText.length;
      requestDetails.headers["Content-Type"] = "application/octet-stream";
      if (contentEncoding === supportedContentEncodings.AES_128_GCM) {
        requestDetails.headers["Content-Encoding"] = supportedContentEncodings.AES_128_GCM;
      } else if (contentEncoding === supportedContentEncodings.AES_GCM) {
        requestDetails.headers["Content-Encoding"] = supportedContentEncodings.AES_GCM;
        requestDetails.headers.Encryption = "salt=" + encrypted.salt;
        requestDetails.headers["Crypto-Key"] = "dh=" + encrypted.localPublicKey.toString("base64url");
      }
      requestPayload = encrypted.cipherText;
    } else {
      requestDetails.headers["Content-Length"] = 0;
    }
    const isGCM = subscription.endpoint.startsWith("https://android.googleapis.com/gcm/send");
    const isFCM = subscription.endpoint.startsWith("https://fcm.googleapis.com/fcm/send");
    if (isGCM) {
      if (!currentGCMAPIKey) {
        console.warn("Attempt to send push notification to GCM endpoint, " + "but no GCM key is defined. Please use setGCMApiKey() or add " + "'gcmAPIKey' as an option.");
      } else {
        requestDetails.headers.Authorization = "key=" + currentGCMAPIKey;
      }
    } else if (currentVapidDetails) {
      const parsedUrl = new URL(subscription.endpoint);
      const audience = parsedUrl.protocol + "//" + parsedUrl.host;
      const vapidHeaders = getVapidHeaders(audience, currentVapidDetails.subject, currentVapidDetails.publicKey, currentVapidDetails.privateKey, contentEncoding);
      requestDetails.headers.Authorization = vapidHeaders.Authorization;
      if (contentEncoding === supportedContentEncodings.AES_GCM) {
        if (requestDetails.headers["Crypto-Key"]) {
          requestDetails.headers["Crypto-Key"] += ";" + vapidHeaders["Crypto-Key"];
        } else {
          requestDetails.headers["Crypto-Key"] = vapidHeaders["Crypto-Key"];
        }
      }
    } else if (isFCM && currentGCMAPIKey) {
      requestDetails.headers.Authorization = "key=" + currentGCMAPIKey;
    }
    requestDetails.headers.Urgency = urgency;
    if (topic) {
      requestDetails.headers.Topic = topic;
    }
    requestDetails.body = requestPayload;
    requestDetails.endpoint = subscription.endpoint;
    if (proxy) {
      requestDetails.proxy = proxy;
    }
    if (agent) {
      requestDetails.agent = agent;
    }
    if (timeout) {
      requestDetails.timeout = timeout;
    }
    return requestDetails;
  }
  sendNotification(subscription, payload, options) {
    let requestDetails;
    try {
      requestDetails = this.generateRequestDetails(subscription, payload, options);
    } catch (err) {
      return Promise.reject(err);
    }
    return new Promise(function(resolve, reject) {
      const httpsOptions = {};
      const urlParts = new URL(requestDetails.endpoint);
      httpsOptions.hostname = urlParts.hostname;
      httpsOptions.port = urlParts.port;
      httpsOptions.path = urlParts.pathname + urlParts.search;
      httpsOptions.headers = requestDetails.headers;
      httpsOptions.method = requestDetails.method;
      if (requestDetails.timeout) {
        httpsOptions.timeout = requestDetails.timeout;
      }
      if (requestDetails.agent) {
        httpsOptions.agent = requestDetails.agent;
      }
      if (requestDetails.proxy) {
        httpsOptions.agent = new HttpsProxyAgent(requestDetails.proxy);
      }
      const pushRequest = https.request(httpsOptions, function(pushResponse) {
        let responseText = "";
        pushResponse.on("data", function(chunk) {
          responseText += chunk;
        });
        pushResponse.on("end", function() {
          if (pushResponse.statusCode < 200 || pushResponse.statusCode > 299) {
            reject(new WebPushError("Received unexpected response code", pushResponse.statusCode, pushResponse.headers, responseText, requestDetails.endpoint));
          } else {
            resolve({
              statusCode: pushResponse.statusCode,
              body: responseText,
              headers: pushResponse.headers
            });
          }
        });
      });
      if (requestDetails.timeout) {
        pushRequest.on("timeout", function() {
          pushRequest.destroy(new Error("Socket timeout"));
        });
      }
      pushRequest.on("error", function(e) {
        reject(e);
      });
      if (requestDetails.body) {
        pushRequest.write(requestDetails.body);
      }
      pushRequest.end();
    });
  }
}

// node_modules/web-push/src/index.js
var webPush = new WebPushLib;
var setGCMAPIKey = webPush.setGCMAPIKey;
var setVapidDetails = webPush.setVapidDetails;
var generateRequestDetails = webPush.generateRequestDetails;
var sendNotification = webPush.sendNotification.bind(webPush);

// server/dist/actions.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit2(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}
var version2 = {
  major: 4,
  minor: 4,
  patch: 3
};
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version2;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  if (def.values.length === 0) {
    throw new Error("Cannot create literal schema with no valid values");
  }
  const values = new Set(def.values);
  inst._zod.values = values;
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazy(inst._zod, "pattern", () => inst._zod.innerType?._zod?.pattern);
  defineLazy(inst._zod, "propValues", () => inst._zod.innerType?._zod?.propValues);
  defineLazy(inst._zod, "optin", () => inst._zod.innerType?._zod?.optin ?? undefined);
  defineLazy(inst._zod, "optout", () => inst._zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _null2(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process2(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process2(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, _params) => {
  const def = schema._zod.def;
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      }
    } else if (typeof val === "bigint") {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      } else {
        vals.push(Number(val));
      }
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process2(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process2(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process2(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process2(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process2(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process2(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process2(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process2(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  process2(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union2([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit2(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union2(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
function json(params) {
  const jsonSchema = lazy(() => {
    return union2([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
var ACTION_BRAND = "@hatch/space-sdk/action/v1";
var LEGACY_ACTION_BRAND = Symbol.for("@hatch/space-sdk/action");
function createDefineAction() {
  return function defineAction(spec) {
    return {
      __brand: ACTION_BRAND,
      request: spec.request,
      response: spec.response,
      ...spec.description !== undefined ? { description: spec.description } : {},
      ...spec.privileged !== undefined ? { privileged: spec.privileged } : {},
      handler: spec.handler
    };
  };
}
var entityKind2 = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind2 = Symbol.for("drizzle:hasOwnEntityKind");
function is2(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind2)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind2 in cls && cls[entityKind2] === type[entityKind2]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

class Column2 {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind2] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

class ColumnBuilder {
  static [entityKind2] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: undefined,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: undefined,
      uniqueType: undefined,
      dataType,
      columnType,
      generated: undefined
    };
  }
  $type() {
    return this;
  }
  notNull() {
    this.config.notNull = true;
    return this;
  }
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
}
var TableName2 = Symbol.for("drizzle:Name");
function iife2(fn, ...args) {
  return fn(...args);
}
var isPgEnumSym2 = Symbol.for("drizzle:isPgEnum");
function isPgEnum2(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym2 in obj && obj[isPgEnumSym2] === true;
}

class Subquery2 {
  static [entityKind2] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}
var version22 = "0.45.2";
var otel2;
var rawTracer2;
var tracer2 = {
  startActiveSpan(name, fn) {
    if (!otel2) {
      return fn();
    }
    if (!rawTracer2) {
      rawTracer2 = otel2.trace.getTracer("drizzle-orm", version22);
    }
    return iife2((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel2, rawTracer2);
  }
};
var ViewBaseConfig2 = Symbol.for("drizzle:ViewBaseConfig");
var Schema2 = Symbol.for("drizzle:Schema");
var Columns2 = Symbol.for("drizzle:Columns");
var ExtraConfigColumns2 = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName2 = Symbol.for("drizzle:OriginalName");
var BaseName2 = Symbol.for("drizzle:BaseName");
var IsAlias2 = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder2 = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable2 = Symbol.for("drizzle:IsDrizzleTable");

class Table2 {
  static [entityKind2] = "Table";
  static Symbol = {
    Name: TableName2,
    Schema: Schema2,
    OriginalName: OriginalName2,
    Columns: Columns2,
    ExtraConfigColumns: ExtraConfigColumns2,
    BaseName: BaseName2,
    IsAlias: IsAlias2,
    ExtraConfigBuilder: ExtraConfigBuilder2
  };
  [TableName2];
  [OriginalName2];
  [Schema2];
  [Columns2];
  [ExtraConfigColumns2];
  [BaseName2];
  [IsAlias2] = false;
  [IsDrizzleTable2] = true;
  [ExtraConfigBuilder2] = undefined;
  constructor(name, schema, baseName) {
    this[TableName2] = this[OriginalName2] = name;
    this[Schema2] = schema;
    this[BaseName2] = baseName;
  }
}
function isSQLWrapper2(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries2(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk2 {
  static [entityKind2] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL2([this]);
  }
}

class SQL2 {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is2(chunk, Table2)) {
        const schemaName = chunk[Table2.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table2.Symbol.Name] : schemaName + "." + chunk[Table2.Symbol.Name]);
      }
    }
  }
  static [entityKind2] = "SQL";
  decoder = noopDecoder2;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer2.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries2(chunks.map((chunk) => {
      if (is2(chunk, StringChunk2)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is2(chunk, Name2)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk2("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk2(", "));
          }
        }
        result.push(new StringChunk2(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is2(chunk, SQL2)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is2(chunk, Table2)) {
        const schemaName = chunk[Table2.Symbol.Schema];
        const tableName = chunk[Table2.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias2] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is2(chunk, Column2)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table2.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias2] || schemaName === undefined ? escapeName(chunk.table[Table2.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table2.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is2(chunk, View2)) {
        const schemaName = chunk[ViewBaseConfig2].schema;
        const viewName = chunk[ViewBaseConfig2].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig2].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is2(chunk, Param2)) {
        if (is2(chunk.value, Placeholder2)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is2(mappedValue, SQL2)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is2(chunk, Placeholder2)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is2(chunk, SQL2.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is2(chunk, Subquery2)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk2("("),
          chunk._.sql,
          new StringChunk2(") "),
          new Name2(chunk._.alias)
        ], config);
      }
      if (isPgEnum2(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper2(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk2("("),
          chunk.getSQL(),
          new StringChunk2(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL2.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name2 {
  constructor(value) {
    this.value = value;
  }
  static [entityKind2] = "Name";
  brand;
  getSQL() {
    return new SQL2([this]);
  }
}
function isDriverValueEncoder2(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder2 = {
  mapFromDriverValue: (value) => value
};
var noopEncoder2 = {
  mapToDriverValue: (value) => value
};
var noopMapper2 = {
  ...noopDecoder2,
  ...noopEncoder2
};

class Param2 {
  constructor(value, encoder = noopEncoder2) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind2] = "Param";
  brand;
  getSQL() {
    return new SQL2([this]);
  }
}
function sql2(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk2(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk2(strings[paramIndex + 1]));
  }
  return new SQL2(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL2([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL2(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL2([new StringChunk2(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL2(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name2(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder2(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param2(value, encoder);
  }
  sql2.param = param2;
})(sql2 || (sql2 = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind2] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL2 || (SQL2 = {}));

class Placeholder2 {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind2] = "Placeholder";
  getSQL() {
    return new SQL2([this]);
  }
}
var IsDrizzleView2 = Symbol.for("drizzle:IsDrizzleView");

class View2 {
  static [entityKind2] = "View";
  [ViewBaseConfig2];
  [IsDrizzleView2] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig2] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL2([this]);
  }
}
Column2.prototype.getSQL = function() {
  return new SQL2([this]);
};
Table2.prototype.getSQL = function() {
  return new SQL2([this]);
};
Subquery2.prototype.getSQL = function() {
  return new SQL2([this]);
};
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
var textDecoder2 = typeof TextDecoder === "undefined" ? null : new TextDecoder;
function bindIfParam2(value, column) {
  if (isDriverValueEncoder2(column) && !isSQLWrapper2(value) && !is2(value, Param2) && !is2(value, Placeholder2) && !is2(value, Column2) && !is2(value, Table2) && !is2(value, View2)) {
    return new Param2(value, column);
  }
  return value;
}
var eq2 = (left, right) => {
  return sql2`${left} = ${bindIfParam2(right, left)}`;
};
function and2(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL2(conditions);
  }
  return new SQL2([
    new StringChunk2("("),
    sql2.join(conditions, new StringChunk2(" and ")),
    new StringChunk2(")")
  ]);
}
function or2(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL2(conditions);
  }
  return new SQL2([
    new StringChunk2("("),
    sql2.join(conditions, new StringChunk2(" or ")),
    new StringChunk2(")")
  ]);
}
function like2(column, value) {
  return sql2`${column} like ${value}`;
}
function asc2(column) {
  return sql2`${column} asc`;
}
function desc2(column) {
  return sql2`${column} desc`;
}
var SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE = "saved_product_lists_owner_only";
var SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND = "@hatch/space-sdk/SavedProductListsUnavailableError/v1";

class SavedProductListsUnavailableError extends Error {
  __brand = SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  code = SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE;
  constructor(message = "Live saved products are available only to the Space owner", options) {
    super(message, options);
    this.name = "SavedProductListsUnavailableError";
  }
  static is(value) {
    if (value instanceof SavedProductListsUnavailableError)
      return true;
    return typeof value === "object" && value !== null && value.__brand === SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  }
}
var CHECKED_FIELDS = ["name", "price", "sale_price", "currency"];
function sameSave(a, b) {
  return a.product.citation_id !== undefined && a.product.citation_id === b.product.citation_id && a.product.url === b.product.url && a.savedAt !== null && a.savedAt === b.savedAt;
}
function mergeSavedProductListsCache(previous, next) {
  if (!previous)
    return next;
  return {
    lists: next.lists.map((list) => {
      const earlier = previous.lists.find((candidate) => candidate.list === list.list);
      if (!earlier)
        return list;
      return {
        ...list,
        items: list.items.map((item) => {
          if (item.product.type !== "catalog" || item.price !== "saved" && item.price !== "refreshing") {
            return item;
          }
          const checked = earlier.items.find((candidate) => (candidate.price === "current" || candidate.price === "cached") && sameSave(candidate, item));
          if (!checked)
            return item;
          const product = { ...item.product };
          for (const field of CHECKED_FIELDS) {
            if (checked.product[field] === undefined)
              delete product[field];
            else
              product[field] = checked.product[field];
          }
          return { ...item, product, price: "cached" };
        })
      };
    })
  };
}
var MAX_LISTS = 20;
var MAX_LIST_NAME_BYTES = 256;
var CACHE_TABLE = "hatch_saved_products";
var IMAGE_KEY = /^saved-products\/[0-9a-f]{64}\.img$/;
var IMAGE_CONTENT_TYPES = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
var MAX_COMMIT_ATTEMPTS = 5;
var displayMessage = string2().refine((message) => message.trim().length > 0);
var savedProductsMessagesSchema = object({
  currentPrice: displayMessage,
  lastCheckedPrice: displayMessage,
  savedPrice: displayMessage,
  snapshotNotice: displayMessage,
  unavailableNotice: displayMessage,
  ownerSharedCopyNotice: displayMessage
});
var ENGLISH_MESSAGES = {
  currentPrice: "Current price",
  lastCheckedPrice: "Last checked price",
  savedPrice: "Saved price",
  snapshotNotice: "These are the saved products from the owner's last visit; prices may have changed since.",
  unavailableNotice: "Saved products aren't available in this copy.",
  ownerSharedCopyNotice: "This is your shared copy. Open the original Space in Muse to see live saved products."
};
var SAVED_PRODUCTS_REQUEST_SCHEMA = object({}).strict();
var PRODUCT_SCHEMA = object({
  type: _enum(["catalog", "marketplace", "browser"]),
  url: string2(),
  name: string2(),
  image_url: string2().nullable().optional(),
  citation_id: string2().optional(),
  product_id: string2().optional(),
  provider: string2().optional(),
  retailer_name: string2().optional(),
  brand: string2().optional(),
  price: string2().optional(),
  sale_price: string2().optional(),
  currency: string2().optional()
}).catchall(json());
var SAVED_PRODUCTS_RESPONSE_SCHEMA = object({
  lists: array(object({
    list: string2(),
    missing: boolean2(),
    items: array(object({
      product: PRODUCT_SCHEMA,
      image: string2().nullable(),
      priceLabel: string2().nullable()
    }))
  })),
  snapshotAt: string2().nullable(),
  notice: string2().nullable()
});
function savedProductsActionFor() {
  const defineAction = createDefineAction();
  return function savedProductsAction(options) {
    const configured = options?.messages;
    const messages = configured === "en" ? ENGLISH_MESSAGES : authoredMessages(configured);
    const selection = selectionOf(options);
    return defineAction({
      request: SAVED_PRODUCTS_REQUEST_SCHEMA,
      response: SAVED_PRODUCTS_RESPONSE_SCHEMA,
      description: "Returns the owner's saved product lists for this page: live for the owner, and the owner's last saved copy for anyone else.",
      handler: (ctx) => readSavedProducts(ctx, selection, messages)
    });
  };
}
function authoredMessages(configured) {
  const result = savedProductsMessagesSchema.safeParse(configured);
  if (!result.success) {
    throw new TypeError(`savedProductsAction requires messages: "en" for an English Space or all six display messages in the Space's language`);
  }
  return result.data;
}
function selectionOf(options) {
  if (options.lists === undefined)
    return { key: "declared", lists: [] };
  const lists = [...options.lists];
  if (lists.length === 0 || lists.length > MAX_LISTS) {
    throw new TypeError("savedProductsAction takes 1 to 20 list names");
  }
  const encoder = new TextEncoder;
  for (const name of lists) {
    if (typeof name !== "string" || name.length === 0 || encoder.encode(name).length > MAX_LIST_NAME_BYTES) {
      throw new TypeError("savedProductsAction takes list names of 1 to 256 UTF-8 bytes");
    }
  }
  if (new Set(lists).size !== lists.length) {
    throw new TypeError("savedProductsAction takes unique list names");
  }
  return { key: `lists:${JSON.stringify(lists)}`, lists };
}
async function readSavedProducts(ctx, selection, messages) {
  const startedMs = Date.now();
  let live;
  try {
    live = await ctx.tool.saved_product_lists(selection.lists);
  } catch (error) {
    if (!SavedProductListsUnavailableError.is(error))
      throw error;
    return savedCopy(ctx, selection, messages);
  }
  const lists = await commitLiveRead(ctx, selection, live, startedMs);
  return {
    lists: await publicLists(ctx, lists, { live: true, messages }),
    snapshotAt: null,
    notice: null
  };
}
async function savedCopy(ctx, selection, messages) {
  const ownerCopy = ctx.viewer?.source === "cloudflare" && ctx.viewer.isOwner === true;
  const unavailable = { lists: [], snapshotAt: null, notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.unavailableNotice };
  const declared = ctx.savedProductLists;
  const names = selection.lists.length === 0 ? declared : selection.lists;
  if (declared === undefined || names === undefined || names.some((name) => !declared.includes(name))) {
    return unavailable;
  }
  const db = ctx.db();
  const row = await cacheTableExists(db) ? await readRow(db, selection) : null;
  if (row === null)
    return unavailable;
  const saved = new Map(row.lists.lists.map((list) => [list.list, list]));
  const lists = names.flatMap((name) => saved.get(name) ?? []);
  if (lists.length === 0)
    return unavailable;
  return {
    lists: await publicLists(ctx, { lists }, { live: false, messages }),
    snapshotAt: row.readAt,
    notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.snapshotNotice
  };
}
async function commitLiveRead(ctx, selection, live, startedMs) {
  const db = ctx.db();
  await db.run(sql2`CREATE TABLE IF NOT EXISTS hatch_saved_products (
      selection TEXT PRIMARY KEY NOT NULL,
      revision INTEGER NOT NULL,
      started_ms INTEGER NOT NULL,
      read_at TEXT NOT NULL,
      fingerprint TEXT NOT NULL,
      lists TEXT NOT NULL
    )`);
  const readAt = new Date().toISOString();
  const fresh = withoutPhotoUrls(live);
  for (let attempt = 0;attempt < MAX_COMMIT_ATTEMPTS; attempt += 1) {
    const row = await readRow(db, selection);
    if (row !== null && row.startedMs > startedMs)
      return row.lists;
    const merged = mergeSavedProductListsCache(row?.lists, fresh);
    const fingerprint = await fingerprintOf(merged);
    const body = JSON.stringify(merged);
    const committed = row === null ? await db.all(sql2`INSERT INTO hatch_saved_products (selection, revision, started_ms, read_at, fingerprint, lists)
              VALUES (${selection.key}, 1, ${startedMs}, ${readAt}, ${fingerprint}, ${body})
              ON CONFLICT(selection) DO NOTHING RETURNING revision`) : await db.all(sql2`UPDATE hatch_saved_products
              SET revision = revision + 1, started_ms = ${startedMs}, read_at = ${readAt},
                fingerprint = ${fingerprint}, lists = ${body}
              WHERE selection = ${selection.key} AND revision = ${row.revision} RETURNING revision`);
    if (committed.length === 0)
      continue;
    if (row?.fingerprint !== fingerprint)
      ctx.invalidateQueries();
    return merged;
  }
  throw new Error("the saved products cache kept changing during this read; try again");
}
async function cacheTableExists(db) {
  const rows = await db.all(sql2`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ${CACHE_TABLE}`);
  return rows.length > 0;
}
var STORED_ITEM = object({
  product: PRODUCT_SCHEMA,
  image: _null3(),
  imageKey: string2().regex(IMAGE_KEY).nullable(),
  imageVersion: string2().min(1).nullable(),
  savedAt: string2().nullable(),
  price: _enum(["current", "saved", "refreshing", "cached"])
});
var STORED_LISTS = object({
  lists: array(object({ list: string2(), missing: boolean2(), items: array(STORED_ITEM) }))
});
var STORED_ROW = object({
  revision: number2().int(),
  started_ms: number2().int(),
  read_at: string2(),
  fingerprint: string2(),
  lists: string2()
});
async function readRow(db, selection) {
  const rows = await db.all(sql2`SELECT revision, started_ms, read_at, fingerprint, lists FROM hatch_saved_products
      WHERE selection = ${selection.key}`);
  if (rows.length === 0)
    return null;
  const row = STORED_ROW.safeParse(rows[0]);
  let lists;
  try {
    lists = row.success ? JSON.parse(row.data.lists) : undefined;
  } catch {
    lists = undefined;
  }
  const parsed = STORED_LISTS.safeParse(lists);
  if (!row.success || !parsed.success) {
    throw new Error("the saved products cache in this Space's database is unreadable");
  }
  return {
    revision: row.data.revision,
    startedMs: row.data.started_ms,
    readAt: row.data.read_at,
    fingerprint: row.data.fingerprint,
    lists: parsed.data
  };
}
function withoutPhotoUrls(lists) {
  return {
    lists: lists.lists.map((list) => ({
      ...list,
      items: list.items.map((item) => ({ ...item, image: null }))
    }))
  };
}
async function fingerprintOf(lists) {
  const shown = lists.lists.map((list) => ({
    list: list.list,
    missing: list.missing,
    items: list.items.map((item) => {
      const { image_url: _expiring, ...product } = item.product;
      return {
        product,
        imageKey: item.imageKey,
        imageVersion: item.imageVersion,
        savedAt: item.savedAt,
        price: item.price === "current" || item.price === "cached" ? "checked" : "saved"
      };
    })
  }));
  const bytes = new TextEncoder().encode(canonicalJson(shown));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function canonicalJson(value) {
  if (Array.isArray(value))
    return `[${value.map(canonicalJson).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).filter(([, field]) => field !== undefined).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    return `{${entries.map(([key, field]) => `${JSON.stringify(key)}:${canonicalJson(field)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}
async function publicLists(ctx, lists, { live, messages }) {
  const photos = new Map;
  const photo = (item) => {
    const { imageKey: key, imageVersion: version } = item;
    if (key === null || version === null)
      return Promise.resolve(null);
    const cacheKey = `${key}
${version}`;
    let url = photos.get(cacheKey);
    if (url === undefined) {
      url = live ? versionedUrl(ctx, key, version) : storedPhotoUrl(ctx, key);
      photos.set(cacheKey, url);
    }
    return url;
  };
  return Promise.all(lists.lists.map(async (list) => ({
    list: list.list,
    missing: list.missing,
    items: await Promise.all(list.items.map(async (item) => ({
      product: item.product,
      image: await photo(item),
      priceLabel: priceLabel(item, live, messages)
    })))
  })));
}
async function storedPhotoUrl(ctx, key) {
  const stored = await ctx.blobs.head(key);
  if (stored === null || stored.key !== key || !IMAGE_CONTENT_TYPES.has(stored.contentType) || stored.size <= 0 || stored.etag.length === 0) {
    return null;
  }
  return versionedUrl(ctx, key, stored.etag);
}
async function versionedUrl(ctx, key, version) {
  const url = await ctx.blobs.getUrl(key);
  const hash = url.indexOf("#");
  const [base, fragment] = hash === -1 ? [url, ""] : [url.slice(0, hash), url.slice(hash)];
  return `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}${fragment}`;
}
function priceLabel(item, live, messages) {
  const { price, sale_price: sale } = item.product;
  if (!price && !sale)
    return null;
  switch (item.price) {
    case "current":
      return live ? messages.currentPrice : messages.lastCheckedPrice;
    case "cached":
      return messages.lastCheckedPrice;
    case "saved":
    case "refreshing":
      return messages.savedPrice;
  }
}
var defineAction = createDefineAction();
var savedProductsAction = savedProductsActionFor();

class ForeignKeyBuilder {
  static [entityKind2] = "SQLiteForeignKeyBuilder";
  reference;
  _onUpdate;
  _onDelete;
  constructor(config, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  build(table) {
    return new ForeignKey(table, this);
  }
}

class ForeignKey {
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind2] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName2],
      ...columnNames,
      foreignColumns[0].table[TableName2],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
}
function uniqueKeyName2(table, columns) {
  return `${table[TableName2]}_${columns.join("_")}_unique`;
}

class SQLiteColumnBuilder extends ColumnBuilder {
  static [entityKind2] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref, actions = {}) {
    this.foreignKeyConfigs.push({ ref, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config) {
    this.config.generated = {
      as,
      type: "always",
      mode: config?.mode ?? "virtual"
    };
    return this;
  }
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref, actions }) => {
      return ((ref2, actions2) => {
        const builder = new ForeignKeyBuilder(() => {
          const foreignColumn = ref2();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref, actions);
    });
  }
}

class SQLiteColumn2 extends Column2 {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName2(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind2] = "SQLiteColumn";
}

class SQLiteBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
}

class SQLiteBigInt extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return BigInt(buf.toString("utf8"));
    }
    return BigInt(textDecoder2.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
}

class SQLiteBlobJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  build(table) {
    return new SQLiteBlobJson(table, this.config);
  }
}

class SQLiteBlobJson extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return JSON.parse(buf.toString("utf8"));
    }
    return JSON.parse(textDecoder2.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
}

class SQLiteBlobBufferBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
}

class SQLiteBlobBuffer extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteBlobBuffer";
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return value;
    }
    return Buffer.from(value);
  }
  getSQLType() {
    return "blob";
  }
}
function blob(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}

class SQLiteCustomColumnBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  build(table) {
    return new SQLiteCustomColumn(table, this.config);
  }
}

class SQLiteCustomColumn extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config) {
    super(table, config);
    this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
    this.mapTo = config.customTypeParams.toDriver;
    this.mapFrom = config.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
}
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(name, config, customTypeParams);
  };
}

class SQLiteBaseIntegerBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config) {
    if (config?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
}

class SQLiteBaseInteger extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
}

class SQLiteIntegerBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind2] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(table, this.config);
  }
}

class SQLiteInteger extends SQLiteBaseInteger {
  static [entityKind2] = "SQLiteInteger";
}

class SQLiteTimestampBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind2] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  defaultNow() {
    return this.default(sql2`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(table, this.config);
  }
}

class SQLiteTimestamp extends SQLiteBaseInteger {
  static [entityKind2] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1000);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1000);
    }
    return unix;
  }
}

class SQLiteBooleanBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind2] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(table, this.config);
  }
}

class SQLiteBoolean extends SQLiteBaseInteger {
  static [entityKind2] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
}
function integer2(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "timestamp" || config?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config.mode);
  }
  if (config?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config.mode);
  }
  return new SQLiteIntegerBuilder(name);
}

class SQLiteNumericBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  build(table) {
    return new SQLiteNumeric(table, this.config);
  }
}

class SQLiteNumeric extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteNumeric";
  mapFromDriverValue(value) {
    if (typeof value === "string")
      return value;
    return String(value);
  }
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericNumberBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteNumericNumberBuilder";
  constructor(name) {
    super(name, "number", "SQLiteNumericNumber");
  }
  build(table) {
    return new SQLiteNumericNumber(table, this.config);
  }
}

class SQLiteNumericNumber extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteNumericNumber";
  mapFromDriverValue(value) {
    if (typeof value === "number")
      return value;
    return Number(value);
  }
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteNumericBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteNumericBigInt");
  }
  build(table) {
    return new SQLiteNumericBigInt(table, this.config);
  }
}

class SQLiteNumericBigInt extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteNumericBigInt";
  mapFromDriverValue = BigInt;
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}
function numeric(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  const mode = config?.mode;
  return mode === "number" ? new SQLiteNumericNumberBuilder(name) : mode === "bigint" ? new SQLiteNumericBigIntBuilder(name) : new SQLiteNumericBuilder(name);
}

class SQLiteRealBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  build(table) {
    return new SQLiteReal(table, this.config);
  }
}

class SQLiteReal extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
}
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}

class SQLiteTextBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteTextBuilder";
  constructor(name, config) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config.enum;
    this.config.length = config.length;
  }
  build(table) {
    return new SQLiteText(table, this.config);
  }
}

class SQLiteText extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config) {
    super(table, config);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
}

class SQLiteTextJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind2] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  build(table) {
    return new SQLiteTextJson(table, this.config);
  }
}

class SQLiteTextJson extends SQLiteColumn2 {
  static [entityKind2] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
}
function text(a, b = {}) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config);
}
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer: integer2,
    numeric,
    real,
    text
  };
}
var InlineForeignKeys3 = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable2 extends Table2 {
  static [entityKind2] = "SQLiteTable";
  static Symbol = Object.assign({}, Table2.Symbol, {
    InlineForeignKeys: InlineForeignKeys3
  });
  [Table2.Symbol.Columns];
  [InlineForeignKeys3] = [];
  [Table2.Symbol.ExtraConfigBuilder] = undefined;
}
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable2(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
    const colBuilder = colBuilderBase;
    colBuilder.setName(name2);
    const column = colBuilder.build(rawTable);
    rawTable[InlineForeignKeys3].push(...colBuilder.buildForeignKeys(column, rawTable));
    return [name2, column];
  }));
  const table = Object.assign(rawTable, builtColumns);
  table[Table2.Symbol.Columns] = builtColumns;
  table[Table2.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable2.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
var sqliteTable = (name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
};
var createdAt = integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date);
var users = sqliteTable("users", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id").notNull().unique(),
  username: text("username").notNull(),
  country: text("country").notNull().default(""),
  language: text("language").notNull().default(""),
  gender: text("gender").notNull().default(""),
  age: integer2("age").notNull().default(0),
  coins: integer2("coins").notNull().default(0),
  diamonds: integer2("diamonds").notNull().default(0),
  vipUntil: text("vip_until"),
  isHost: integer2("is_host", { mode: "boolean" }).notNull().default(false),
  isBanned: integer2("is_banned", { mode: "boolean" }).notNull().default(false),
  isVerified: integer2("is_verified", { mode: "boolean" }).notNull().default(false),
  isOnline: integer2("is_online", { mode: "boolean" }).notNull().default(false),
  createdAt
});
var hosts = sqliteTable("hosts", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  hostId: text("host_id").notNull().unique(),
  userId: text("user_id").notNull().default(""),
  name: text("name").notNull(),
  country: text("country").notNull().default(""),
  language: text("language").notNull().default(""),
  photoKey: text("photo_key"),
  status: text("status", {
    enum: ["pending", "approved", "rejected", "suspended"]
  }).notNull().default("pending"),
  rateTier: text("rate_tier").notNull().default("tier2"),
  isOnline: integer2("is_online", { mode: "boolean" }).notNull().default(false),
  viewers: integer2("viewers").notNull().default(0),
  totalMinutes: integer2("total_minutes").notNull().default(0),
  totalCalls: integer2("total_calls").notNull().default(0),
  totalGifts: integer2("total_gifts").notNull().default(0),
  earningsDiamonds: integer2("earnings_diamonds").notNull().default(0),
  earningsCoins: integer2("earnings_coins").notNull().default(0),
  commissionPct: integer2("commission_pct").notNull().default(30),
  createdAt
});
var coinPacks = sqliteTable("coin_packs", {
  id: text("id").primaryKey(),
  coins: integer2("coins").notNull(),
  bonus: integer2("bonus").notNull().default(0),
  priceUsd: text("price_usd").notNull(),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer2("sort_order").notNull().default(0)
});
var gifts = sqliteTable("gifts", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  emoji: text("emoji").notNull().default(""),
  priceCoins: integer2("price_coins").notNull(),
  category: text("category").notNull().default("Classic"),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var callRates = sqliteTable("call_rates", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  coinsPerMinute: integer2("coins_per_minute").notNull(),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var withdrawals = sqliteTable("withdrawals", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  hostId: text("host_id").notNull(),
  hostName: text("host_name").notNull(),
  amountDiamonds: integer2("amount_diamonds").notNull(),
  amountUsd: text("amount_usd").notNull(),
  method: text("method").notNull(),
  account: text("account").notNull(),
  status: text("status", {
    enum: ["Pending", "Approved", "Rejected", "Paid"]
  }).notNull().default("Pending"),
  paymentReference: text("payment_reference"),
  rejectionReason: text("rejection_reason"),
  createdAt
});
var vipPackages = sqliteTable("vip_packages", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  days: integer2("days").notNull(),
  priceUsd: text("price_usd").notNull(),
  priceCoins: integer2("price_coins").notNull().default(0),
  badgeColor: text("badge_color").notNull().default(""),
  privileges: text("privileges").notNull().default(""),
  perks: text("perks").notNull().default(""),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var vipPrivileges = sqliteTable("vip_privileges", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  icon: text("icon").notNull().default(""),
  sortOrder: integer2("sort_order").notNull().default(0),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var frames = sqliteTable("frames", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  kind: text("kind", { enum: ["animated", "static"] }).notNull().default("animated"),
  color: text("color").notNull().default(""),
  minVipLevel: integer2("min_vip_level").notNull().default(0),
  note: text("note").notNull().default(""),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var vehicles = sqliteTable("vehicles", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  emoji: text("emoji").notNull().default(""),
  minVipLevel: integer2("min_vip_level").notNull().default(0),
  note: text("note").notNull().default(""),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var banners = sqliteTable("banners", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  placement: text("placement").notNull().default("home_top"),
  linkTarget: text("link_target").notNull().default("none"),
  bgColor: text("bg_color").notNull().default(""),
  sortOrder: integer2("sort_order").notNull().default(0),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var spinPrizes = sqliteTable("spin_prizes", {
  id: text("id").primaryKey(),
  label: text("label").notNull(),
  coins: integer2("coins").notNull(),
  weight: integer2("weight").notNull().default(1),
  color: text("color").notNull().default(""),
  sortOrder: integer2("sort_order").notNull().default(0),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var levelThresholds = sqliteTable("level_thresholds", {
  level: integer2("level").primaryKey(),
  points: integer2("points").notNull().default(0)
});
var exchangeOptions = sqliteTable("exchange_options", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  diamonds: integer2("diamonds").notNull(),
  beans: integer2("beans").notNull(),
  sortOrder: integer2("sort_order").notNull().default(0),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var withdrawOptions = sqliteTable("withdraw_options", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  usd: text("usd").notNull(),
  beans: integer2("beans").notNull(),
  sortOrder: integer2("sort_order").notNull().default(0),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true)
});
var agents = sqliteTable("agents", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  agentId: text("agent_id").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone").notNull().default(""),
  passwordHash: text("password_hash").notNull().default(""),
  status: text("status", { enum: ["pending", "approved", "suspended"] }).notNull().default("pending"),
  walletCoins: integer2("wallet_coins").notNull().default(0),
  rateCoinsPerUsd: integer2("rate_coins_per_usd").notNull().default(100),
  commissionPct: integer2("commission_pct").notNull().default(5),
  totalBoughtCoins: integer2("total_bought_coins").notNull().default(0),
  totalSoldCoins: integer2("total_sold_coins").notNull().default(0),
  createdAt
});
var agentTransactions = sqliteTable("agent_transactions", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  agentId: text("agent_id").notNull(),
  agentName: text("agent_name").notNull(),
  kind: text("kind", { enum: ["topup", "recharge"] }).notNull(),
  userId: text("user_id"),
  username: text("username"),
  coins: integer2("coins").notNull(),
  paidUsd: text("paid_usd").notNull().default("0"),
  method: text("method").notNull().default(""),
  commissionUsd: text("commission_usd").notNull().default("0"),
  createdAt
});
var tasks = sqliteTable("tasks", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  rewardCoins: integer2("reward_coins").notNull().default(0),
  targetCount: integer2("target_count").notNull().default(1),
  targetUnit: text("target_unit").notNull().default("times"),
  audience: text("audience", { enum: ["users", "hosts", "all"] }).notNull().default("all"),
  isActive: integer2("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt
});
var settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull()
});
var adminLog = sqliteTable("admin_log", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  action: text("action").notNull(),
  detail: text("detail").notNull(),
  createdAt
});
var sessions = sqliteTable("sessions", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  kind: text("kind", { enum: ["live", "call"] }).notNull(),
  hostId: text("host_id").notNull(),
  hostName: text("host_name").notNull(),
  photoKey: text("photo_key"),
  guestName: text("guest_name"),
  viewers: integer2("viewers").notNull().default(0),
  minutesIn: integer2("minutes_in").notNull().default(0),
  ratePerMinute: integer2("rate_per_minute").notNull().default(0),
  giftsCoins: integer2("gifts_coins").notNull().default(0)
});
var moduleRecords = sqliteTable("module_records", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  module: text("module").notNull(),
  section: text("section").notNull().default("main"),
  title: text("title").notNull(),
  detail: text("detail").notNull().default(""),
  status: text("status").notNull().default(""),
  userRef: text("user_ref").notNull().default(""),
  amount: integer2("amount").notNull().default(0),
  expiresAt: text("expires_at"),
  meta: text("meta").notNull().default("{}"),
  createdAt
});
var dailyMetrics = sqliteTable("daily_metrics", {
  day: text("day").primaryKey(),
  newUsers: integer2("new_users").notNull().default(0),
  calls: integer2("calls").notNull().default(0),
  minutes: integer2("minutes").notNull().default(0),
  rechargeUsd: text("recharge_usd").notNull().default("0"),
  giftCoins: integer2("gift_coins").notNull().default(0),
  hostEarningsDiamonds: integer2("host_earnings_diamonds").notNull().default(0),
  withdrawalsUsd: text("withdrawals_usd").notNull().default("0")
});
async function log(db, action, detail) {
  await db.insert(adminLog).values({ action, detail });
}
var SB_URL = "https://wpqtynqtbmcwsoscnyih.supabase.co";
var SB_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwcXR5bnF0Ym1jd3Nvc2NueWloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ5MjEwNDAsImV4cCI6MjExMDQ5NzA0MH0.vSyqlzP-YHpsHBATJy9onbdAEMW-clKzNyLXW28DG9E";
var SB_TABLES = [
  "call_rates",
  "coin_packs",
  "diamond_packs",
  "gifts",
  "vip_packages",
  "hosts",
  "withdrawals",
  "profiles",
  "calls",
  "transactions",
  "tasks",
  "moments",
  "frames",
  "spin_prizes",
  "level_thresholds",
  "app_settings",
  "app_config",
  "agents",
  "agent_transactions",
  "user_devices",
  "bans",
  "user_tags",
  "reports",
  "security_events",
  "live_checks",
  "agency_applications",
  "seller_applications",
  "premium_items",
  "user_items",
  "premium_item_events",
  "events",
  "event_participants",
  "event_reward_claims",
  "pk_battles",
  "referrals",
  "referral_reward_claims",
  "moment_comments",
  "moment_likes",
  "moment_saves",
  "user_blocks",
  "room_moderators",
  "room_mutes",
  "room_kicks",
  "room_blocks",
  "friend_requests",
  "profile_visits",
  "follows",
  "reward_claims",
  "support_tickets",
  "support_messages",
  "support_attachments",
  "support_agents",
  "support_faqs",
  "support_events",
  "privacy_settings",
  "account_security_events",
  "user_locale_settings",
  "coin_transfer_permissions",
  "coin_transfers",
  "agencies",
  "agency_hosts",
  "agency_commission_ledger",
  "agency_transfer_requests",
  "agency_withdrawals",
  "agency_logs",
  "app_version_reports"
];
var SB_EDITABLE_TABLES = [
  "call_rates",
  "coin_packs",
  "diamond_packs",
  "gifts",
  "vip_packages",
  "hosts",
  "profiles",
  "withdrawals",
  "tasks",
  "moments",
  "frames",
  "app_settings",
  "user_devices",
  "bans",
  "user_tags",
  "agents",
  "agent_transactions",
  "agency_applications",
  "seller_applications",
  "premium_items",
  "events",
  "pk_battles",
  "referrals",
  "moment_comments",
  "user_blocks",
  "room_moderators",
  "room_mutes",
  "room_kicks",
  "support_agents",
  "support_faqs"
];
var T = (nullable = false) => ({ type: "text", nullable });
var N = (nullable = false) => ({ type: "number", nullable });
var B = (nullable = false) => ({ type: "boolean", nullable });
var SB_EDITABLE_COLUMNS = {
  call_rates: { id: T(), name: T(), coins_per_minute: N(), is_active: B() },
  coin_packs: { id: T(), coins: N(), bonus: N(), price_usd: N(), is_active: B() },
  diamond_packs: { id: T(), diamonds: N(), bonus: N(), price_usd: N(), is_active: B() },
  gifts: { id: T(), name: T(), emoji: T(true), price_coins: N(), category: T(), is_active: B() },
  vip_packages: { id: T(), name: T(), days: N(), price_usd: N(), price_coins: N(), badge_color: T(), privileges: T(), is_active: B() },
  hosts: { id: T(), host_id: T(), status: T(), rate_tier: T(), total_minutes: N(), total_gifts: N(), earnings_diamonds: N(), is_online: B(), presence_status: T(true), live_title: T(true), live_category: T(true), live_mode: T(true), allow_guests: B(), allow_gifts: B(), live_chat_disabled: B() },
  profiles: { id: T(), user_id: T(), username: T(true), country: T(true), language: T(true), gender: T(true), age: N(true), coins: N(), diamonds: N(), is_banned: B(), vip_level: T(true), frame_id: T(true), level_points: N() },
  withdrawals: { id: T(), amount_diamonds: N(), method: T(), account: T(), status: T(), payment_reference: T(true), rejection_reason: T(true) },
  tasks: { id: T(), title: T(), description: T(), reward_coins: N(), target_count: N(), target_unit: T(), audience: T(), is_active: B(), period: T(), action_type: T(true), sort_order: N() },
  moments: { id: T(), host_id: T(true), host_name: T(true), caption: T(true), video_url: T(true), likes: N(), is_active: B(), moderation_status: T(), is_featured: B(), privacy: T() },
  frames: { id: T(), name: T(), kind: T(), color: T(), min_vip_level: N(), file_name: T(), is_active: B() },
  app_settings: { key: T(), value: T() },
  user_devices: { id: T(), profile_id: T(), device_id: T(), first_seen: T(), last_seen: T() },
  bans: { id: T(), ban_type: T(), value: T(), reason: T(), active: B(), created_by: T() },
  user_tags: { id: T(), profile_id: T(), tag: T(), category: T(), sent_by: T(), active: B() },
  agents: { id: T(), agent_id: T(), name: T(), phone: T(), status: T(), wallet_coins: N(), rate_coins_per_usd: N(), commission_pct: N() },
  agent_transactions: { id: T(), agent_id: T(), agent_name: T(true), kind: T(), user_id: T(true), username: T(true), coins: N(), paid_usd: N(), method: T(), commission_usd: N() },
  agency_applications: { id: T(), status: T() },
  seller_applications: { id: T(), status: T() },
  premium_items: { id: T(), name: T(), item_type: T(), price_coins: N(), duration_days: N(true), emoji: T(true), image_url: T(true), animation_url: T(true), vip_level: T(true), frame_id: T(true), min_vip_level: N(), is_exclusive: B(), is_active: B(), sort_order: N(), sale_starts_at: T(true), sale_ends_at: T(true) },
  events: { id: T(), title: T(), subtitle: T(true), description: T(true), event_type: T(true), audience: T(), banner_url: T(true), icon: T(true), badge_label: T(true), eligibility: T(true), rules: T(true), ranking_metric: T(true), participation_reward_coins: N(), starts_at: T(), ends_at: T(), is_active: B(), sort_order: N() },
  pk_battles: { id: T(), status: T(), duration_minutes: N(), score_a: N(), score_b: N() },
  referrals: { id: T(), status: T(), reject_reason: T(true) },
  moment_comments: { id: T(), body: T(), moderation_status: T() },
  user_blocks: { id: T(), blocker_id: T(), blocked_id: T(), blocked_name: T(true) },
  room_moderators: { id: T(), host_id: T(), moderator_id: T(), moderator_name: T(true), moderator_display_id: T(true) },
  room_mutes: { id: T(), host_id: T(), user_id: T(), user_name: T(true), expires_at: T() },
  room_kicks: { id: T(), host_id: T(), user_id: T(), user_name: T(true), expires_at: T() },
  support_agents: { id: T(true), profile_id: T(true), display_name: T(), role: T(), shift_label: T(true), shift_start: T(true), shift_end: T(true), duty: T(true), is_active: B(), is_online: B(), sort_order: N() },
  support_faqs: { id: T(true), category: T(), question: T(), answer: T(), sort_order: N(), is_active: B() }
};
function validateEditableRow(table, row) {
  const cols = SB_EDITABLE_COLUMNS[table];
  for (const [key, value] of Object.entries(row)) {
    const col = cols[key];
    if (!col)
      throw new Error(`\u201C${key}\u201D is not a column the table editor manages on ${table}. Reload the page and try again.`);
    if (value === null) {
      if (!col.nullable)
        throw new Error(`\u201C${key}\u201D on ${table} cannot be left blank \u2014 the app expects a value there. Fill it in and save again.`);
      continue;
    }
    if (col.type === "number" && (typeof value !== "number" || !Number.isFinite(value)))
      throw new Error(`\u201C${key}\u201D on ${table} must be a number.`);
    if (col.type === "boolean" && typeof value !== "boolean")
      throw new Error(`\u201C${key}\u201D on ${table} must be Yes or No.`);
    if (col.type === "text" && typeof value !== "string")
      throw new Error(`\u201C${key}\u201D on ${table} must be text.`);
  }
}
var APP_CONFIG_KEYS = [
  "theme",
  "features",
  "home_hero",
  "login_style",
  "notice",
  "gender_views",
  "rewards",
  "app_pages",
  "referral",
  "moments",
  "social",
  "beauty_effects",
  "premium_store",
  "events",
  "call_pricing",
  "support_center",
  "privacy_security",
  "language_region",
  "host_salary",
  "low_balance",
  "coin_transfer",
  "agency_center",
  "app_update"
];
var coinTransferCategorySchema = object({
  enabled: boolean2().optional(),
  min_coins: number2().int().min(0).max(10000000000).optional(),
  max_coins: number2().int().min(0).max(10000000000).optional(),
  daily_limit: number2().int().min(0).max(100000000000).optional(),
  monthly_limit: number2().int().min(0).max(1000000000000).optional(),
  commission_percent: number2().min(0).max(100).optional()
});
var appConfigValueSchemas = {
  theme: object({
    primary: string2().max(40).optional(),
    gold: string2().max(40).optional(),
    background: string2().max(40).optional(),
    card: string2().max(40).optional()
  }),
  features: object({
    lucky_spin: boolean2().optional(),
    my_tasks: boolean2().optional(),
    chat_price: boolean2().optional(),
    vip: boolean2().optional(),
    host_dashboard: boolean2().optional()
  }),
  home_hero: object({
    title: string2().max(200).optional(),
    subtitle: string2().max(300).optional()
  }),
  login_style: object({
    style: string2().trim().min(1).max(40)
  }),
  notice: object({
    text: string2().max(500)
  }),
  gender_views: object({
    female: _enum(["host", "caller"]),
    male: _enum(["host", "caller"])
  }),
  rewards: object({
    free_spins_per_day: number2().int().min(0).max(1000).optional(),
    checkin_rewards: array(number2().int().min(0).max(1e8)).length(7).optional(),
    daily_completion_bonus: number2().int().min(0).max(1e8).optional(),
    weekly_completion_bonus: number2().int().min(0).max(1e8).optional(),
    weekly_reset: object({
      day: number2().int().min(0).max(6),
      hour: number2().int().min(0).max(23),
      minute: number2().int().min(0).max(59),
      utc_offset: number2().min(-12).max(14)
    }).optional()
  }),
  referral: object({
    enabled: boolean2().optional(),
    per_valid_user_coins: number2().int().min(0).max(1e8).optional(),
    milestones: array(object({
      valid_users: number2().int().min(1).max(1e6),
      coins: number2().int().min(0).max(1e8),
      label: string2().max(200).optional()
    })).max(50).optional(),
    valid_condition: object({
      min_account_age_days: number2().int().min(0).max(3650).optional(),
      require_profile_complete: boolean2().optional(),
      require_avatar: boolean2().optional(),
      activity: _enum(["none", "checkin", "gift", "call", "follow", "recharge", "host"]).optional(),
      activity_count: number2().int().min(0).max(1e6).optional()
    }).optional(),
    attribution_window_days: number2().int().min(0).max(3650).optional(),
    max_binds_per_day: number2().int().min(0).max(1e6).optional(),
    max_valid_rewards_per_day: number2().int().min(0).max(1e6).optional(),
    max_valid_rewards_total: number2().int().min(0).max(1e9).optional(),
    ranking_period: _enum(["weekly", "monthly", "all_time"]).optional(),
    link_base_url: string2().max(500).optional(),
    rules: array(string2().max(500)).max(50).optional()
  }),
  moments: object({
    enabled: boolean2().optional(),
    max_caption_chars: number2().int().min(0).max(1e5).optional(),
    max_comment_chars: number2().int().min(0).max(1e5).optional(),
    max_media_count: number2().int().min(0).max(100).optional(),
    max_video_seconds: number2().int().min(0).max(86400).optional(),
    max_file_mb: number2().min(0).max(1e4).optional(),
    max_posts_per_day: number2().int().min(0).max(1e4).optional(),
    hot_window_days: number2().int().min(0).max(3650).optional(),
    allow_photo: boolean2().optional(),
    allow_video: boolean2().optional(),
    allow_text: boolean2().optional(),
    allow_story: boolean2().optional(),
    banned_words: array(string2().max(100)).max(1000).optional(),
    rules: array(string2().max(500)).max(50).optional()
  }),
  social: object({
    follow_limit: number2().int().min(0).max(1e6).optional(),
    friend_limit: number2().int().min(0).max(1e6).optional(),
    visitor_history_days: number2().int().min(0).max(3650).optional(),
    visitors_enabled: boolean2().optional(),
    friend_requests_enabled: boolean2().optional()
  }),
  beauty_effects: object({
    enabled: boolean2().optional(),
    surfaces: object({
      call: boolean2().optional(),
      live: boolean2().optional(),
      create_post: boolean2().optional()
    }).optional(),
    beauty_tools: array(record(string2(), unknown())).max(200).optional(),
    filters: array(record(string2(), unknown())).max(200).optional(),
    effects: array(record(string2(), unknown())).max(500).optional(),
    stickers: array(record(string2(), unknown())).max(500).optional(),
    hidden_ids: array(string2().max(100)).max(1000).optional(),
    vip_only_ids: array(string2().max(100)).max(1000).optional(),
    order: array(string2().max(100)).max(1000).optional()
  }),
  premium_store: object({
    enabled: boolean2().optional()
  }),
  events: object({
    events: array(object({
      id: string2().min(1).max(100),
      title: string2().min(1).max(300),
      subtitle: string2().max(500).optional(),
      description: string2().max(5000).optional(),
      event_type: string2().max(100).optional(),
      audience: _enum(["host", "user", "all"]).optional(),
      banner_url: string2().max(1000).optional(),
      icon: string2().max(40).optional(),
      badge_label: string2().max(100).optional(),
      eligibility: string2().max(2000).optional(),
      rules: string2().max(1e4).optional(),
      ranking_metric: _enum(["gifts_sent", "gifts_received", "host_earnings", "recharge_coins", "call_coins"]).optional(),
      ranking_rewards: array(object({
        rank: number2().int().min(1).max(1e4),
        coins: number2().int().min(0).max(1e8),
        label: string2().max(200).optional()
      })).max(100).optional(),
      participation_reward_coins: number2().int().min(0).max(1e8).optional(),
      starts_at: string2().max(60),
      ends_at: string2().max(60),
      is_active: boolean2().optional(),
      sort_order: number2().int().min(-1e4).max(1e4).optional()
    })).max(100)
  }),
  call_pricing: object({
    enabled: boolean2().optional(),
    video_min_coins: number2().int().min(0).max(1e6).optional(),
    video_max_coins: number2().int().min(0).max(1e6).optional(),
    voice_min_coins: number2().int().min(0).max(1e6).optional(),
    voice_max_coins: number2().int().min(0).max(1e6).optional(),
    min_duration_options_seconds: array(number2().int().min(0).max(86400)).max(50).optional(),
    free_trial_max_seconds: number2().int().min(0).max(3600).optional(),
    free_trial_options_seconds: array(number2().int().min(0).max(3600)).max(50).optional(),
    free_trial_new_users_only: boolean2().optional(),
    host_share_percent: number2().min(0).max(100).optional(),
    company_share_percent: number2().min(0).max(100).optional(),
    coin_to_diamond_rate: number2().min(0).max(1e4).optional(),
    billing_tick_max_gap_seconds: number2().int().min(1).max(3600).optional()
  }),
  support_center: object({
    enabled: boolean2().optional(),
    support_hours_label: string2().max(100).optional(),
    timezone_label: string2().max(100).optional(),
    open_hour: number2().int().min(0).max(23).optional(),
    close_hour: number2().int().min(1).max(24).optional(),
    max_files: number2().int().min(0).max(10).optional(),
    max_file_mb: number2().int().min(1).max(100).optional(),
    description_max_chars: number2().int().min(50).max(5000).optional(),
    first_response_target_minutes: number2().int().min(1).max(10080).optional(),
    resolve_target_hours: number2().int().min(1).max(720).optional(),
    complex_resolve_hours: number2().int().min(1).max(720).optional(),
    auto_reply: string2().max(1000).optional(),
    issue_types: array(object({
      id: string2().min(1).max(60),
      label: string2().min(1).max(120),
      icon: string2().max(20).optional(),
      category: string2().max(60).optional()
    })).max(30).optional(),
    shifts: array(object({
      agent: string2().max(60),
      shift: string2().max(80),
      duty: string2().max(60)
    })).max(30).optional(),
    rules: array(string2().max(500)).max(50).optional()
  }),
  privacy_security: object({
    enabled: boolean2().optional(),
    allow_2fa: boolean2().optional(),
    new_device_alerts_default: boolean2().optional(),
    allow_deactivate: boolean2().optional()
  }),
  language_region: object({
    enabled: boolean2().optional(),
    default_language: string2().max(20).optional(),
    auto_translate_enabled: boolean2().optional(),
    allow_custom_regions: boolean2().optional(),
    languages: array(object({
      code: string2().min(2).max(10),
      label: string2().min(1).max(60),
      native: string2().max(60).optional(),
      flag: string2().max(20).optional()
    })).max(50).optional(),
    regions: array(object({
      code: string2().min(1).max(80),
      name: string2().min(1).max(80),
      flag: string2().max(20).optional()
    })).max(100).optional()
  }),
  host_salary: looseObject({}),
  low_balance: looseObject({}),
  coin_transfer: object({
    enabled: boolean2().optional(),
    allow_host_earnings: boolean2().optional(),
    timezone: string2().max(60).optional(),
    pin_min_length: number2().int().min(4).max(8).optional(),
    pin_max_length: number2().int().min(4).max(8).optional(),
    pin_max_attempts: number2().int().min(1).max(20).optional(),
    pin_lock_minutes: number2().int().min(1).max(1440).optional(),
    note_max_chars: number2().int().min(0).max(500).optional(),
    quick_amounts: array(number2().int().min(1).max(10000000000)).max(12).optional(),
    rules: array(string2().max(500)).max(50).optional(),
    categories: object({
      user: coinTransferCategorySchema.optional(),
      host: coinTransferCategorySchema.optional(),
      seller: coinTransferCategorySchema.optional(),
      agency: coinTransferCategorySchema.optional(),
      admin: coinTransferCategorySchema.optional()
    }).optional()
  }),
  agency_center: object({
    enabled: boolean2().optional(),
    invite_link_base: string2().max(300).optional(),
    join_approval: _enum(["agency", "admin", "auto"]).optional(),
    allow_manual_add: boolean2().optional(),
    allow_remove_host: boolean2().optional(),
    allow_set_target: boolean2().optional(),
    eligible_kinds: array(string2().max(60)).max(20).optional(),
    diamond_usd_rate: number2().min(0).max(1000).optional(),
    levels: array(object({
      level: string2().min(1).max(10),
      min_usd: number2().min(0).max(1e7).optional(),
      max_usd: number2().min(0).max(1e7).nullable().optional(),
      commission_percent: number2().min(0).max(100)
    })).max(20).optional(),
    withdraw: object({
      min_diamonds: number2().int().min(0).max(10000000000).optional(),
      max_diamonds: number2().int().min(0).max(10000000000).optional(),
      methods: array(string2().max(60)).max(20).optional()
    }).optional(),
    rules: array(string2().max(500)).max(50).optional()
  }),
  app_update: object({
    enabled: boolean2().optional(),
    latest_version: string2().max(30).optional(),
    latest_version_code: number2().int().min(0).max(1e6).optional(),
    min_supported_version: string2().max(30).optional(),
    update_type: _enum(["optional", "force"]).optional(),
    title: string2().max(120).optional(),
    whats_new: array(string2().max(300)).max(30).optional(),
    release_notes: string2().max(2000).optional(),
    store_url_android: string2().max(500).optional(),
    store_url_ios: string2().max(500).optional(),
    notification_enabled: boolean2().optional(),
    notification_text: string2().max(300).optional(),
    starts_at: string2().max(60).nullable().optional(),
    ends_at: string2().max(60).nullable().optional(),
    target_regions: array(string2().max(80)).max(100).optional(),
    target_user_types: array(_enum(["user", "host", "seller", "agency", "admin"])).max(10).optional()
  }),
  app_pages: object({
    pages: record(string2().max(80), object({
      hidden: boolean2().optional(),
      title: string2().max(200).optional(),
      order: array(string2().max(80)).max(200).optional(),
      items: record(string2().max(80), object({
        hidden: boolean2().optional(),
        label: string2().max(200).optional(),
        badge: string2().max(80).optional()
      })).optional(),
      custom: array(object({
        id: string2().max(80),
        icon: string2().max(40),
        label: string2().max(200),
        badge: string2().max(80)
      })).max(200).optional(),
      removed: array(string2().max(80)).max(200).optional()
    })),
    customPages: array(object({
      id: string2().max(80),
      name: string2().max(200),
      icon: string2().max(40)
    })).max(100)
  })
};
function sbHeaders(token = SB_ANON_KEY) {
  return { apikey: SB_ANON_KEY, Authorization: `Bearer ${token}` };
}
var SB_FETCH_TIMEOUT_MS = 12000;
function sbFetch(url, init = {}) {
  return fetch(url, {
    ...init,
    signal: AbortSignal.timeout(SB_FETCH_TIMEOUT_MS)
  });
}
function sbIsExpired(status, body) {
  return status === 401 && (body?.code === "PGRST303" || /expired/i.test(body?.message ?? ""));
}
function sbFriendlyMessage(status, body) {
  if (sbIsExpired(status, body))
    return "Your Supabase session has ended. Sign in again on the Users page, then try again.";
  const code = body?.code ?? "";
  const msg = body?.message ?? "";
  if (code === "23505" || /duplicate key|unique constraint/i.test(msg))
    return "That value is already in use \u2014 change it and save again.";
  if (code === "23502" || /not-null/i.test(msg))
    return "A required field was left blank \u2014 fill in every field and save again.";
  if (code === "23503" || /foreign key/i.test(msg))
    return "That refers to a record that no longer exists \u2014 reload the page and try again.";
  if (code === "42501" || status === 401 || status === 403 || /permission denied|row-level security/i.test(msg))
    return "Permission denied \u2014 sign in with your admin account; if it still fails, run the setup SQL on the Supabase Live page.";
  if (status === 404 || code === "PGRST205")
    return "That table is not connected yet \u2014 run the setup SQL on the Supabase Live page first.";
  if (code === "PGRST204" || /could not find the .* column|column .* does not exist/i.test(msg))
    return "That field is not part of the app's data yet \u2014 run the setup SQL on the Supabase Live page, then try again.";
  return "Supabase could not complete that \u2014 reload the page and try again.";
}
function sbWriteFailure(what, status, body) {
  if (body?.code === "P0001" && body.message)
    return new Error(`${what}: ${body.message}`);
  return new Error(sbFriendlyMessage(status, body));
}
var SB_OWNER_ID = "f87f56f4-f1d6-48c7-be25-52043142cd67";
var SESSION_ENDED_MESSAGE = "Your Supabase session has ended. Sign in again on the Users page, then try again.";
async function requireSbOwner(accessToken) {
  let res;
  try {
    res = await sbFetch(`${SB_URL}/auth/v1/user`, {
      headers: sbHeaders(accessToken)
    });
  } catch {
    throw new Error(SESSION_ENDED_MESSAGE);
  }
  if (!res.ok)
    throw new Error(SESSION_ENDED_MESSAGE);
  const user = await res.json().catch(() => null);
  if (!user || user.id !== SB_OWNER_ID)
    throw new Error(SESSION_ENDED_MESSAGE);
}
async function sbGet(path, token) {
  const res = await sbFetch(`${SB_URL}/rest/v1/${path}`, {
    headers: sbHeaders(token)
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const err = new Error(body?.message ?? `HTTP ${res.status}`);
    err.status = res.status;
    err.code = body?.code;
    err.expired = sbIsExpired(res.status, body);
    throw err;
  }
  const data = await res.json().catch(() => null);
  return Array.isArray(data) ? data : [];
}
async function sbGetCounted(path, token) {
  const res = await sbFetch(`${SB_URL}/rest/v1/${path}`, {
    headers: { ...sbHeaders(token), Prefer: "count=exact" }
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const err = new Error(body?.message ?? `HTTP ${res.status}`);
    err.status = res.status;
    err.code = body?.code;
    err.expired = sbIsExpired(res.status, body);
    throw err;
  }
  const range = res.headers.get("content-range") ?? "";
  const totalPart = range.split("/")[1];
  const total = totalPart && /^\d+$/.test(totalPart) ? Number(totalPart) : null;
  const data = await res.json().catch(() => null);
  return {
    rows: Array.isArray(data) ? data : [],
    total
  };
}
async function sbCount(path, token) {
  const sep = path.includes("?") ? "&" : "?";
  const { total } = await sbGetCounted(`${path}${sep}limit=0`, token);
  return total;
}
async function sbGetAll(path, token) {
  const PAGE = 1000;
  const sep = path.includes("?") ? "&" : "?";
  const out = [];
  for (let page = 0;page < 50; page++) {
    const rows = await sbGet(`${path}${sep}limit=${PAGE}&offset=${page * PAGE}`, token);
    out.push(...rows);
    if (rows.length < PAGE)
      break;
  }
  return out;
}
async function sbGetByIds(table, select, column, ids, token) {
  const unique = [...new Set(ids.filter(Boolean))];
  const out = [];
  for (let i = 0;i < unique.length; i += 100) {
    const chunk = unique.slice(i, i + 100);
    const list = chunk.map((id) => `"${id.replace(/"/g, "")}"`).join(",");
    const rows = await sbGet(`${table}?select=${select}&${column}=in.(${encodeURIComponent(list)})`, token);
    out.push(...rows);
  }
  return out;
}
async function sbPatch(path, token, body) {
  const res = await sbFetch(`${SB_URL}/rest/v1/${path}`, {
    method: "PATCH",
    headers: {
      ...sbHeaders(token),
      "Content-Type": "application/json",
      Prefer: "return=representation"
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const b = await res.json().catch(() => null);
    throw sbWriteFailure("Supabase rejected the change", res.status, b);
  }
  const data = await res.json().catch(() => null);
  return Array.isArray(data) ? data : [];
}
async function sbPost(path, token, body, extraHeaders = {}) {
  const res = await sbFetch(`${SB_URL}/rest/v1/${path}`, {
    method: "POST",
    headers: {
      ...sbHeaders(token),
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...extraHeaders
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const b = await res.json().catch(() => null);
    throw sbWriteFailure("Supabase rejected the insert", res.status, b);
  }
  const data = await res.json().catch(() => null);
  return Array.isArray(data) ? data : [];
}
async function sbDelete(path, token) {
  const res = await sbFetch(`${SB_URL}/rest/v1/${path}`, {
    method: "DELETE",
    headers: { ...sbHeaders(token), Prefer: "return=representation" }
  });
  if (!res.ok) {
    const b = await res.json().catch(() => null);
    throw sbWriteFailure("Supabase rejected the delete", res.status, b);
  }
  const data = await res.json().catch(() => null);
  return Array.isArray(data) ? data : [];
}
async function sbRpc(fn, token, args) {
  const res = await sbFetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: {
      ...sbHeaders(token),
      "Content-Type": "application/json"
    },
    body: JSON.stringify(args)
  });
  if (!res.ok) {
    const b = await res.json().catch(() => null);
    throw sbWriteFailure("Supabase rejected the change", res.status, b);
  }
  const data = await res.json().catch(() => null);
  if (Array.isArray(data))
    return data;
  if (data && typeof data === "object")
    return [data];
  return [];
}
var sbStr = (v) => typeof v === "string" ? v : "";
var sbNum = (v) => typeof v === "number" ? v : 0;
var sbBool = (v, fallback) => typeof v === "boolean" ? v : fallback;
var sbStrOrNull = (v) => typeof v === "string" ? v : null;
function sbReadError(e, what) {
  const err = e;
  if (err && err.expired)
    return new Error(SESSION_ENDED_MESSAGE);
  return new Error(`${what} \u2014 ${sbFriendlyMessage(err?.status ?? 0, { code: err?.code, message: err?.message })}`);
}
async function sbAdjustProfileFieldAtomic(token, profileId, field, delta) {
  for (let attempt = 0;attempt < 5; attempt++) {
    let rows;
    try {
      rows = await sbGet(`profiles?id=eq.${encodeURIComponent(profileId)}&select=id,username,user_id,coins,diamonds`, token);
    } catch (e) {
      throw sbReadError(e, "Could not read the profile in Supabase");
    }
    const profile = rows[0];
    if (!profile)
      throw new Error("That profile was not found in Supabase \u2014 reload the list and try again.");
    const current = sbNum(profile[field]);
    const next = Math.max(0, current + delta);
    const applied = next - current;
    if (applied === 0)
      return { profile, previous: current, next: current, applied: 0 };
    const updated = await sbPatch(`profiles?id=eq.${encodeURIComponent(profileId)}&${field}=eq.${current}`, token, { [field]: next });
    if (updated.length > 0)
      return { profile, previous: current, next, applied };
  }
  throw new Error("This user's balance kept changing while the update ran \u2014 nothing was saved. Wait a moment and try again.");
}
async function sbZeroProfileAtomic(token, profileId) {
  for (let attempt = 0;attempt < 5; attempt++) {
    let rows;
    try {
      rows = await sbGet(`profiles?id=eq.${encodeURIComponent(profileId)}&select=id,username,user_id,coins,diamonds`, token);
    } catch (e) {
      throw sbReadError(e, "Could not read the profile in Supabase");
    }
    const profile = rows[0];
    if (!profile)
      throw new Error("That profile was not found in Supabase \u2014 reload the list and try again.");
    const coins = sbNum(profile.coins);
    const diamonds = sbNum(profile.diamonds);
    if (coins === 0 && diamonds === 0)
      return { profile, coinsRemoved: 0, diamondsRemoved: 0 };
    const updated = await sbPatch(`profiles?id=eq.${encodeURIComponent(profileId)}&coins=eq.${coins}&diamonds=eq.${diamonds}`, token, { coins: 0, diamonds: 0 });
    if (updated.length > 0)
      return { profile, coinsRemoved: coins, diamondsRemoved: diamonds };
  }
  throw new Error("This user's balance kept changing while the reset ran \u2014 nothing was saved. Wait a moment and try again.");
}
async function sbWriteBalanceHistory(token, row, changedWhat) {
  try {
    const recorded = await sbPost("transactions", token, row);
    if (recorded.length === 0)
      throw new Error("empty representation");
  } catch {
    throw new Error(`${changedWhat} was saved, but its history row could not be written to the transactions table \u2014 check transactions in Supabase before changing balances again, or the Income/Expense pages will be wrong.`);
  }
}
function sbReadState(e, hasToken, tableLabel) {
  const err = e;
  if (err.expired)
    return { state: "expired", message: "Session expired" };
  if (err.status === 404 || err.code === "PGRST205")
    return {
      state: "missing",
      message: `The ${tableLabel} table is not connected yet \u2014 it does not exist in the app's Supabase project.`
    };
  if (err.status === 401 || err.status === 403)
    return {
      state: "denied",
      message: hasToken ? `Permission denied for ${tableLabel} \u2014 check the table's access policies in Supabase.` : "This data is private in Supabase \u2014 sign in with your admin account to see it."
    };
  return {
    state: "error",
    message: sbFriendlyMessage(err.status ?? 0, { code: err.code, message: err.message })
  };
}
var okResponse = object({ ok: literal(true) });
var uploadAnimResponse = object({
  ok: literal(true),
  url: string2(),
  path: string2()
});
var topUpAgentResponse = object({
  ok: literal(true),
  walletCoins: number2()
});
var withdrawalRow = object({
  id: string2(),
  hostId: string2(),
  hostName: string2(),
  amountDiamonds: number2(),
  method: string2(),
  account: string2(),
  status: _enum(["Pending", "Approved", "Rejected", "Paid"]),
  paymentReference: string2().nullable(),
  rejectionReason: string2().nullable(),
  createdAt: string2()
});
async function sbLiveWithdrawals(token) {
  const rows = await sbGetAll("withdrawals?select=*&order=created_at.desc", token);
  const hostRows = await sbGetByIds("hosts", "id,host_id,profile_id", "id", rows.map((w) => sbStr(w.host_id)), token).catch(() => []);
  const profileRows = await sbGetByIds("profiles", "id,username", "id", hostRows.map((h) => sbStr(h.profile_id)), token).catch(() => []);
  const profileById = new Map(profileRows.map((p) => [sbStr(p.id), p]));
  const hostByRowId = new Map(hostRows.map((h) => [sbStr(h.id), h]));
  return rows.map((w) => {
    const hostUuid = sbStr(w.host_id);
    const hostRow = hostByRowId.get(hostUuid);
    const profile = hostRow && typeof hostRow.profile_id === "string" ? profileById.get(hostRow.profile_id) : undefined;
    const hostId = sbStr(hostRow?.host_id) || hostUuid;
    const hostName = sbStr(profile?.username) || sbStr(hostRow?.host_id) || (hostUuid ? hostUuid.slice(0, 8) : "Host");
    const status = sbStr(w.status);
    return {
      id: sbStr(w.id),
      hostId,
      hostName,
      amountDiamonds: sbNum(w.amount_diamonds),
      method: sbStr(w.method),
      account: sbStr(w.account),
      status: ["Pending", "Approved", "Rejected", "Paid"].includes(status) ? status : "Pending",
      paymentReference: sbStrOrNull(w.payment_reference),
      rejectionReason: sbStrOrNull(w.rejection_reason),
      createdAt: sbStr(w.created_at)
    };
  });
}
var AGORA_APP_ID = "ac11cdc3f22b4f86bb2fceab3820b8d7";
var LIVE_CHECK_WINDOW_MINUTES = 10;
var liveCheckView = object({
  id: string2(),
  hostId: string2(),
  reportId: string2(),
  status: string2(),
  requestedAt: string2(),
  deadlineAt: string2(),
  decidedAt: string2(),
  note: string2(),
  hostName: string2(),
  hostUserId: string2(),
  hostAvatarUrl: string2(),
  hostIsOnline: boolean2(),
  hostVerificationStatus: string2()
});
var liveCheckHostView = object({
  rowId: string2(),
  hostId: string2(),
  profileId: string2(),
  name: string2(),
  userId: string2(),
  avatarUrl: string2(),
  country: string2(),
  status: string2(),
  verificationStatus: string2(),
  isOnline: boolean2()
});
var sessionRow = object({
  id: number2(),
  kind: _enum(["live", "call"]),
  hostId: string2(),
  hostName: string2(),
  photoKey: string2().nullable(),
  guestName: string2().nullable(),
  viewers: number2(),
  minutesIn: number2(),
  ratePerMinute: number2(),
  giftsCoins: number2()
});
var VERIFICATION_LINK_BASE = "https://verify.gotomyapp.com/v";
var verificationLinkRow = object({
  id: string2(),
  token: string2(),
  hostUserId: string2(),
  hostName: string2(),
  status: string2(),
  videoUrl: string2(),
  expiresAt: string2(),
  createdAt: string2(),
  recordedAt: string2(),
  durationSeconds: number2().nullable(),
  startRequested: boolean2(),
  lastSeen: string2(),
  hostConnected: boolean2(),
  pushEnabled: boolean2(),
  link: string2()
});
var createdVerificationLinkResponse = object({
  ok: literal(true),
  link: verificationLinkRow
});
var notifyHostResponse = object({
  ok: boolean2(),
  sent: number2(),
  error: string2()
});
function mapVerificationLink(r) {
  const token = sbStr(r.token);
  const status = sbStr(r.status) || "pending";
  const lastSeen = sbStr(r.last_seen);
  const lastSeenMs = lastSeen ? new Date(lastSeen).getTime() : NaN;
  return {
    id: sbStr(r.id),
    token,
    hostUserId: sbStr(r.host_user_id),
    hostName: sbStr(r.host_name),
    status,
    videoUrl: sbStr(r.video_url),
    expiresAt: sbStr(r.expires_at),
    createdAt: sbStr(r.created_at),
    recordedAt: sbStr(r.recorded_at),
    durationSeconds: typeof r.duration_seconds === "number" && Number.isFinite(r.duration_seconds) ? r.duration_seconds : typeof r.duration_seconds === "string" && r.duration_seconds.trim() !== "" && Number.isFinite(Number(r.duration_seconds)) ? Number(r.duration_seconds) : null,
    startRequested: sbBool(r.start_requested, false),
    lastSeen,
    hostConnected: status === "pending" && Number.isFinite(lastSeenMs) && Date.now() - lastSeenMs <= 30000,
    pushEnabled: sbBool(r.push_enabled, false),
    link: token ? `${VERIFICATION_LINK_BASE}/${token}` : ""
  };
}
function newVerificationToken() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let hex = "";
  for (const b of bytes)
    hex += b.toString(16).padStart(2, "0");
  return hex;
}
function verificationExpiryFromNow() {
  return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
}
var VERIFICATION_ASSETS_BUCKET = "verification-assets";
var VERIFICATION_ASSETS_PUBLIC_PREFIX = `${SB_URL}/storage/v1/object/public/${VERIFICATION_ASSETS_BUCKET}/`;
var VERIFICATION_PRESET_THEME_IDS = ["default", "dark", "mint"];
var verificationThemeColorsDoc = object({
  pageBg: string2(),
  cardBg: string2(),
  titleColor: string2(),
  textColor: string2(),
  buttonBg: string2(),
  buttonText: string2()
});
var verificationCustomThemeDoc = object({
  id: string2(),
  name: string2(),
  colors: verificationThemeColorsDoc
});
var verificationStepDoc = object({
  text: string2(),
  imageUrl: string2()
});
var verificationPageContentDoc = object({
  title: string2(),
  greeting: string2(),
  intro: string2(),
  headerImageUrl: string2(),
  stepsHeading: string2(),
  steps: array(verificationStepDoc),
  buttonLabel: string2(),
  footerNote: string2(),
  loadingText: string2(),
  recordingTitle: string2(),
  recordingSubtitle: string2(),
  doneTitle: string2(),
  doneSubtitle: string2(),
  invalidTitle: string2(),
  invalidSubtitle: string2(),
  tryAgainLabel: string2(),
  expiredTitle: string2(),
  expiredSubtitle: string2(),
  revokedTitle: string2(),
  revokedSubtitle: string2(),
  alreadyRecordedTitle: string2(),
  alreadyRecordedSubtitle: string2(),
  closedTitle: string2(),
  closedSubtitle: string2(),
  cameraDeniedText: string2(),
  cameraNotFoundText: string2(),
  cameraUnsupportedText: string2(),
  uploadFailedText: string2(),
  uploadFailedOfflineText: string2(),
  waitingTitle: string2(),
  waitingMessage: string2(),
  startNotificationTitle: string2(),
  startNotificationText: string2(),
  permissionDeniedTitle: string2(),
  permissionDeniedText: string2(),
  pushReminderTitle: string2(),
  pushReminderText: string2(),
  themeId: string2(),
  customThemes: array(verificationCustomThemeDoc)
});
var VERIFICATION_PAGE_CONTENT_DEFAULTS = {
  title: "Livo Host Verification",
  greeting: "Hello, {name}.",
  intro: "Livo needs to check that you are the person behind this host account.",
  headerImageUrl: "",
  stepsHeading: "What will happen:",
  steps: [
    { text: "The owner will start your verification from the panel.", imageUrl: "" },
    {
      text: "Your browser will ask for camera permission \u2014 tap **Allow**.",
      imageUrl: ""
    },
    {
      text: "Your phone's front camera will record a **10-second video**. Please look at the camera and say your name and your Livo ID.",
      imageUrl: ""
    },
    {
      text: "The video is sent to Livo for verification. That is all \u2014 the video is used only for host verification.",
      imageUrl: ""
    }
  ],
  buttonLabel: "Start verification",
  footerNote: "Your camera's green light will be on while recording.",
  loadingText: "Checking your verification link\u2026",
  recordingTitle: "Recording your verification video\u2026",
  recordingSubtitle: "Please look at the camera.",
  doneTitle: "Done \u2014 video sent for verification.",
  doneSubtitle: "Thank you! You can close this page now.",
  invalidTitle: "This verification link is no longer valid.",
  invalidSubtitle: "It may have expired, already been used, or been cancelled. Please ask Livo for a new link.",
  tryAgainLabel: "Try again",
  expiredTitle: "This verification link has expired.",
  expiredSubtitle: "The link is only valid for 7 days. Please ask Livo for a new link.",
  revokedTitle: "This verification link was cancelled.",
  revokedSubtitle: "Please ask Livo for a new link.",
  alreadyRecordedTitle: "This verification link was already used.",
  alreadyRecordedSubtitle: "The verification video was already sent. Please ask Livo if you need a new link.",
  closedTitle: "This verification link is closed.",
  closedSubtitle: "This host was already verified or rejected. Please ask Livo for a new link.",
  cameraDeniedText: "Camera access was not allowed. Please tap Try again and allow camera access so we can record your verification video.",
  cameraNotFoundText: "No camera was found on this device. Please try a phone with a front camera.",
  cameraUnsupportedText: "This browser cannot access the camera. Please open this link in Chrome or Safari on your phone.",
  uploadFailedText: "The video could not be sent. Please tap Try again.",
  uploadFailedOfflineText: "The video could not be sent. Please check your connection and tap Try again.",
  waitingTitle: "You're ready",
  waitingMessage: "You can leave this page open in the background. When the owner starts your verification, recording will begin.",
  startNotificationTitle: "Verification starting",
  startNotificationText: "Please allow camera access to record your 10-second verification video.",
  permissionDeniedTitle: "Camera permission needed",
  permissionDeniedText: "Livo needs your camera to record the verification video. Tap Try again to allow the camera, or reopen the link.",
  pushReminderTitle: "Verification waiting",
  pushReminderText: "Tap to open your verification page and allow the camera.",
  themeId: "default",
  customThemes: []
};
var verificationPageContentText = string2().max(500);
var verificationImageUrlInput = string2().max(500).refine((v) => v === "" || v.startsWith(VERIFICATION_ASSETS_PUBLIC_PREFIX), "Step and header images must be uploaded through this panel");
var verificationHexColor = string2().regex(/^#[0-9a-fA-F]{6}$/, "Colors must be hex values like #10b981");
var verificationThemeColorsInput = object({
  pageBg: verificationHexColor,
  cardBg: verificationHexColor,
  titleColor: verificationHexColor,
  textColor: verificationHexColor,
  buttonBg: verificationHexColor,
  buttonText: verificationHexColor
}).strict();
var verificationCustomThemeInput = object({
  id: string2().min(1).max(40),
  name: string2().trim().min(1, "A theme name cannot be blank").max(40),
  colors: verificationThemeColorsInput
});
var verificationPageContentInput = object({
  title: verificationPageContentText,
  greeting: verificationPageContentText,
  intro: verificationPageContentText,
  headerImageUrl: verificationImageUrlInput,
  stepsHeading: verificationPageContentText,
  steps: array(object({
    text: string2().trim().min(1, "A step cannot be blank").max(500),
    imageUrl: verificationImageUrlInput
  })).min(1).max(10),
  buttonLabel: verificationPageContentText,
  footerNote: verificationPageContentText,
  loadingText: verificationPageContentText,
  recordingTitle: verificationPageContentText,
  recordingSubtitle: verificationPageContentText,
  doneTitle: verificationPageContentText,
  doneSubtitle: verificationPageContentText,
  invalidTitle: verificationPageContentText,
  invalidSubtitle: verificationPageContentText,
  tryAgainLabel: verificationPageContentText,
  expiredTitle: verificationPageContentText,
  expiredSubtitle: verificationPageContentText,
  revokedTitle: verificationPageContentText,
  revokedSubtitle: verificationPageContentText,
  alreadyRecordedTitle: verificationPageContentText,
  alreadyRecordedSubtitle: verificationPageContentText,
  closedTitle: verificationPageContentText,
  closedSubtitle: verificationPageContentText,
  cameraDeniedText: verificationPageContentText,
  cameraNotFoundText: verificationPageContentText,
  cameraUnsupportedText: verificationPageContentText,
  uploadFailedText: verificationPageContentText,
  uploadFailedOfflineText: verificationPageContentText,
  waitingTitle: verificationPageContentText,
  waitingMessage: verificationPageContentText,
  startNotificationTitle: verificationPageContentText,
  startNotificationText: verificationPageContentText,
  permissionDeniedTitle: verificationPageContentText,
  permissionDeniedText: verificationPageContentText,
  pushReminderTitle: verificationPageContentText,
  pushReminderText: verificationPageContentText,
  themeId: string2().min(1).max(40),
  customThemes: array(verificationCustomThemeInput).max(10)
});
function verificationPageContentFrom(raw) {
  const d = VERIFICATION_PAGE_CONTENT_DEFAULTS;
  if (!raw || typeof raw !== "object")
    return d;
  const r = raw;
  const str = (v, fallback) => typeof v === "string" ? v : fallback;
  const imageUrl = (v) => typeof v === "string" && v.startsWith(VERIFICATION_ASSETS_PUBLIC_PREFIX) ? v : "";
  const hex = (v, fallback) => typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v) ? v : fallback;
  const stepsRaw = r.steps;
  const steps = Array.isArray(stepsRaw) && stepsRaw.length > 0 ? stepsRaw.map((s) => {
    if (typeof s === "string")
      return { text: s, imageUrl: "" };
    if (s && typeof s === "object") {
      const so = s;
      return typeof so.text === "string" ? { text: so.text, imageUrl: imageUrl(so.imageUrl) } : null;
    }
    return null;
  }).filter((s) => s !== null) : [];
  const customThemes = (Array.isArray(r.customThemes) ? r.customThemes : []).map((t) => {
    if (!t || typeof t !== "object")
      return null;
    const to = t;
    const colors = to.colors && typeof to.colors === "object" ? to.colors : {};
    if (typeof to.id !== "string" || typeof to.name !== "string")
      return null;
    return {
      id: to.id,
      name: to.name,
      colors: {
        pageBg: hex(colors.pageBg, "#f2fbf5"),
        cardBg: hex(colors.cardBg, "#ffffff"),
        titleColor: hex(colors.titleColor, "#0a7a4d"),
        textColor: hex(colors.textColor, "#10231a"),
        buttonBg: hex(colors.buttonBg, "#10b981"),
        buttonText: hex(colors.buttonText, "#ffffff")
      }
    };
  }).filter((t) => t !== null).slice(0, 10);
  const themeIdRaw = str(r.themeId, d.themeId);
  const themeId = VERIFICATION_PRESET_THEME_IDS.includes(themeIdRaw) || customThemes.some((t) => t.id === themeIdRaw) ? themeIdRaw : d.themeId;
  return {
    title: str(r.title, d.title),
    greeting: str(r.greeting, d.greeting),
    intro: str(r.intro, d.intro),
    headerImageUrl: imageUrl(r.headerImageUrl),
    stepsHeading: str(r.stepsHeading, d.stepsHeading),
    steps: steps.length > 0 ? steps : d.steps,
    buttonLabel: str(r.buttonLabel, d.buttonLabel),
    footerNote: str(r.footerNote, d.footerNote),
    loadingText: str(r.loadingText, d.loadingText),
    recordingTitle: str(r.recordingTitle, d.recordingTitle),
    recordingSubtitle: str(r.recordingSubtitle, d.recordingSubtitle),
    doneTitle: str(r.doneTitle, d.doneTitle),
    doneSubtitle: str(r.doneSubtitle, d.doneSubtitle),
    invalidTitle: str(r.invalidTitle, d.invalidTitle),
    invalidSubtitle: str(r.invalidSubtitle, d.invalidSubtitle),
    tryAgainLabel: str(r.tryAgainLabel, d.tryAgainLabel),
    expiredTitle: str(r.expiredTitle, d.expiredTitle),
    expiredSubtitle: str(r.expiredSubtitle, d.expiredSubtitle),
    revokedTitle: str(r.revokedTitle, d.revokedTitle),
    revokedSubtitle: str(r.revokedSubtitle, d.revokedSubtitle),
    alreadyRecordedTitle: str(r.alreadyRecordedTitle, d.alreadyRecordedTitle),
    alreadyRecordedSubtitle: str(r.alreadyRecordedSubtitle, d.alreadyRecordedSubtitle),
    closedTitle: str(r.closedTitle, d.closedTitle),
    closedSubtitle: str(r.closedSubtitle, d.closedSubtitle),
    cameraDeniedText: str(r.cameraDeniedText, d.cameraDeniedText),
    cameraNotFoundText: str(r.cameraNotFoundText, d.cameraNotFoundText),
    cameraUnsupportedText: str(r.cameraUnsupportedText, d.cameraUnsupportedText),
    uploadFailedText: str(r.uploadFailedText, d.uploadFailedText),
    uploadFailedOfflineText: str(r.uploadFailedOfflineText, d.uploadFailedOfflineText),
    waitingTitle: str(r.waitingTitle, d.waitingTitle),
    waitingMessage: str(r.waitingMessage, d.waitingMessage),
    startNotificationTitle: str(r.startNotificationTitle, d.startNotificationTitle),
    startNotificationText: str(r.startNotificationText, d.startNotificationText),
    permissionDeniedTitle: str(r.permissionDeniedTitle, d.permissionDeniedTitle),
    permissionDeniedText: str(r.permissionDeniedText, d.permissionDeniedText),
    pushReminderTitle: str(r.pushReminderTitle, d.pushReminderTitle),
    pushReminderText: str(r.pushReminderText, d.pushReminderText),
    themeId,
    customThemes
  };
}
function verificationImageUrlsOf(doc) {
  const urls = new Set;
  if (doc.headerImageUrl)
    urls.add(doc.headerImageUrl);
  for (const s of doc.steps)
    if (s.imageUrl)
      urls.add(s.imageUrl);
  return [...urls];
}
async function deleteVerificationAssetUrls(urls, token) {
  const paths = urls.filter((u) => u.startsWith(VERIFICATION_ASSETS_PUBLIC_PREFIX)).map((u) => u.slice(VERIFICATION_ASSETS_PUBLIC_PREFIX.length)).filter(Boolean);
  if (paths.length === 0)
    return [];
  try {
    const res = await fetch(`${SB_URL}/storage/v1/object/${VERIFICATION_ASSETS_BUCKET}`, {
      method: "DELETE",
      headers: {
        apikey: SB_ANON_KEY,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prefixes: paths }),
      signal: AbortSignal.timeout(SB_FETCH_TIMEOUT_MS)
    });
    return res.ok ? [] : urls;
  } catch {
    return urls;
  }
}
async function readStoredVerificationPageContent(token) {
  const rows = await sbGet("verification_page_content?id=eq.default&select=content", token);
  const row = rows[0];
  return row ? verificationPageContentFrom(row.content) : VERIFICATION_PAGE_CONTENT_DEFAULTS;
}
var verificationPageContentResponse = object({
  state: _enum(["ok", "denied", "missing", "expired", "error"]),
  message: string2(),
  content: verificationPageContentDoc
});
var verificationPageContentResetResponse = object({
  ok: literal(true),
  content: verificationPageContentDoc
});
var Actions = {
  listWithdrawals: defineAction({
    description: "Lists the app's real withdrawal requests from the live Supabase withdrawals table, optionally filtered by status, with each host's name resolved from their profile.",
    request: object({
      accessToken: string2().max(4096).default(""),
      status: _enum(["Pending", "Approved", "Rejected", "Paid", "all"]).default("all"),
      limit: number2().int().positive().max(200).default(100)
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      total: number2(),
      withdrawals: array(withdrawalRow)
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbLiveWithdrawals(token);
        const filtered = args.status === "all" ? rows : rows.filter((w) => w.status === args.status);
        return {
          state: "ok",
          message: "",
          total: filtered.length,
          withdrawals: filtered.slice(0, args.limit)
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "withdrawals"), total: 0, withdrawals: [] };
      }
    }
  }),
  setWithdrawalStatus: defineAction({
    description: "Approves, rejects or marks a withdrawal Paid through the Supabase resolve_withdrawal RPC, which deducts the host's diamonds atomically when the status becomes Paid. Paid requires a payment reference and Rejected requires a reason \u2014 both enforced here on the server and again inside the RPC. Owner-only.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(80),
      status: _enum(["Approved", "Rejected", "Paid", "Pending"]),
      paymentReference: string2().trim().max(120).default(""),
      rejectionReason: string2().trim().max(300).default("")
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      if (args.status === "Paid" && !args.paymentReference)
        throw new Error("Enter the payment reference (transaction ID) \u2014 a withdrawal cannot be marked Paid without it.");
      if (args.status === "Rejected" && !args.rejectionReason)
        throw new Error("Enter a rejection reason \u2014 the host needs to know why the withdrawal was rejected.");
      const resolved = await sbRpc("resolve_withdrawal", args.accessToken, {
        p_withdrawal_id: args.id,
        p_status: args.status,
        p_reference: args.status === "Paid" ? args.paymentReference : null,
        p_reason: args.status === "Rejected" ? args.rejectionReason : null
      });
      let row = resolved[0] ?? {};
      if (resolved.length === 0) {
        const fetched = await sbGet(`withdrawals?id=eq.${encodeURIComponent(args.id)}&select=*`, args.accessToken).catch(() => []);
        row = fetched[0] ?? {};
      }
      const db = ctx.db();
      await log(db, `Withdrawal ${args.status.toLowerCase()} (live app)`, `${args.id}: ${sbNum(row.amount_diamonds)} diamonds via ${sbStr(row.method)}${args.status === "Paid" ? ` \u2014 ref ${args.paymentReference}` : ""}${args.status === "Rejected" ? ` \u2014 ${args.rejectionReason}` : ""}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteWithdrawal: defineAction({
    description: "Deletes one withdrawal record from the live Supabase withdrawals table. Deleting the record does not reverse any money already sent. Owner-only: the caller's Supabase token is verified as the panel owner before anything is deleted.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const deleted = await sbDelete(`withdrawals?id=eq.${encodeURIComponent(args.id)}`, args.accessToken);
      if (deleted.length === 0)
        throw new Error("Supabase did not delete any withdrawal \u2014 it may already be gone, or the delete is blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const row = deleted[0] ?? {};
      const db = ctx.db();
      await log(db, "Withdrawal deleted (live app)", `${args.id}: ${sbNum(row.amount_diamonds)} diamonds via ${sbStr(row.method)} \u2192 ${sbStr(row.account)} (status was ${sbStr(row.status)}) \u2014 record removed; money already sent is not reversed`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listVipPackages: defineAction({
    description: "Lists the app's real VIP levels from the live Supabase vip_packages table, plus the panel's local privilege catalog.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      packages: array(object({
        id: string2(),
        name: string2(),
        days: number2(),
        priceUsd: string2(),
        priceCoins: number2(),
        badgeColor: string2(),
        privileges: string2(),
        perks: string2(),
        isActive: boolean2()
      })),
      privileges: array(object({
        id: string2(),
        title: string2(),
        description: string2(),
        icon: string2(),
        sortOrder: number2(),
        isActive: boolean2()
      }))
    }),
    async handler(ctx, args) {
      const db = ctx.db();
      const privs = await db.select().from(vipPrivileges).orderBy(asc2(vipPrivileges.sortOrder));
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("vip_packages?select=*&order=price_usd.asc&limit=100", token);
        return {
          state: "ok",
          message: "",
          packages: rows.map((r) => ({
            id: sbStr(r.id),
            name: sbStr(r.name),
            days: sbNum(r.days),
            priceUsd: typeof r.price_usd === "number" ? String(r.price_usd) : sbStr(r.price_usd),
            priceCoins: sbNum(r.price_coins),
            badgeColor: sbStr(r.badge_color),
            privileges: sbStr(r.privileges),
            perks: sbStr(r.perks),
            isActive: r.is_active !== false
          })),
          privileges: privs
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "vip_packages"), packages: [], privileges: privs };
      }
    }
  }),
  upsertVipPackage: defineAction({
    description: "Creates or updates a VIP level in the app's live Supabase vip_packages table (name, days, USD price, coin price, badge color, privilege IDs, active flag).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(40),
      name: string2().trim().min(1).max(60),
      days: number2().int().positive().max(3650),
      priceUsd: string2().trim().max(20).default("0"),
      priceCoins: number2().int().min(0).max(2000000000),
      badgeColor: string2().trim().max(20).default(""),
      privileges: string2().trim().max(600).default(""),
      perks: string2().trim().max(600).default(""),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const price = Number(args.priceUsd);
      if (!Number.isFinite(price) || price < 0)
        throw new Error("Enter the USD price, e.g. 9.99.");
      const saved = await sbPost("vip_packages", args.accessToken, {
        id: args.id,
        name: args.name,
        days: args.days,
        price_usd: price,
        price_coins: args.priceCoins,
        badge_color: args.badgeColor,
        privileges: args.privileges,
        is_active: args.isActive
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the VIP level \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "VIP level saved (live app)", `${args.name} (${args.id}): ${args.days} days \u2014 $${args.priceUsd}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  upsertVipPrivilege: defineAction({
    description: "Creates or updates a VIP privilege in the panel-only privilege catalog (title, description, icon, active flag). Panel-only: stored in the panel's own database; the app does not read the catalog itself, only the privilege IDs saved on each VIP level.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(40),
      title: string2().trim().min(1).max(80),
      description: string2().trim().max(300).default(""),
      icon: string2().max(8).default(""),
      sortOrder: number2().int().min(0).max(999).default(0),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const values = {
        id: args.id,
        title: args.title,
        description: args.description,
        icon: args.icon,
        sortOrder: args.sortOrder,
        isActive: args.isActive
      };
      await db.insert(vipPrivileges).values(values).onConflictDoUpdate({ target: vipPrivileges.id, set: values });
      await log(db, "VIP privilege saved", `${args.title} (${args.id})`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteVipPrivilege: defineAction({
    description: "Deletes a VIP privilege from the panel-only catalog permanently.",
    request: object({ accessToken: string2().min(10).max(4096), id: string2().min(1).max(40) }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      await db.delete(vipPrivileges).where(eq2(vipPrivileges.id, args.id));
      await log(db, "VIP privilege deleted", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listFrames: defineAction({
    description: "Lists the app's real avatar frames from the live Supabase frames table, with their unlock VIP level.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      frames: array(object({
        id: string2(),
        name: string2(),
        kind: _enum(["animated", "static"]),
        color: string2(),
        minVipLevel: number2(),
        note: string2(),
        isActive: boolean2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("frames?select=*&order=min_vip_level.asc,name.asc&limit=200", token);
        return {
          state: "ok",
          message: "",
          frames: rows.map((r) => ({
            id: sbStr(r.id),
            name: sbStr(r.name),
            kind: r.kind === "static" ? "static" : "animated",
            color: sbStr(r.color),
            minVipLevel: sbNum(r.min_vip_level),
            note: sbStr(r.file_name),
            isActive: r.is_active !== false
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "frames"), frames: [] };
      }
    }
  }),
  upsertFrame: defineAction({
    description: "Creates or updates an avatar frame in the app's live Supabase frames table (name, animated/static, ring color, unlock VIP level, Lottie file name, active flag).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(40),
      name: string2().trim().min(1).max(80),
      kind: _enum(["animated", "static"]),
      color: string2().trim().max(20).default(""),
      minVipLevel: number2().int().min(0).max(99),
      note: string2().trim().max(300).default(""),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const saved = await sbPost("frames", args.accessToken, {
        id: args.id,
        name: args.name,
        kind: args.kind,
        color: args.color,
        min_vip_level: args.minVipLevel,
        file_name: args.note,
        is_active: args.isActive
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the frame \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Avatar frame saved (live app)", `${args.name} (${args.kind}, VIP ${args.minVipLevel}+)`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteFrame: defineAction({
    description: "Deletes one avatar frame from the app's live Supabase frames table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(40)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const res = await sbFetch(`${SB_URL}/rest/v1/frames?id=eq.${encodeURIComponent(args.id)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the frame delete", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not delete any frame \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Avatar frame deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listVehicles: defineAction({
    description: "Lists rare-vehicle entrances from the panel's own database. Panel-only \u2014 the app does not read this list (its vehicle entrance is built into the app), so edits here do not affect the app.",
    request: object({}),
    response: object({
      vehicles: array(object({
        id: string2(),
        name: string2(),
        emoji: string2(),
        minVipLevel: number2(),
        note: string2(),
        isActive: boolean2()
      }))
    }),
    async handler(ctx) {
      const db = ctx.db();
      const rows = await db.select().from(vehicles).orderBy(asc2(vehicles.minVipLevel));
      return { vehicles: rows };
    }
  }),
  upsertVehicle: defineAction({
    description: "Creates or updates a rare-vehicle entrance in the panel's own database (panel-only \u2014 does not affect the app).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(40),
      name: string2().trim().min(1).max(80),
      emoji: string2().max(8).default(""),
      minVipLevel: number2().int().min(0).max(99),
      note: string2().trim().max(300).default(""),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const values = {
        id: args.id,
        name: args.name,
        emoji: args.emoji,
        minVipLevel: args.minVipLevel,
        note: args.note,
        isActive: args.isActive
      };
      await db.insert(vehicles).values(values).onConflictDoUpdate({ target: vehicles.id, set: values });
      await log(db, "Vehicle saved", `${args.name} (VIP ${args.minVipLevel}+)`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteVehicle: defineAction({
    description: "Deletes a rare-vehicle entrance from the panel's own database permanently (panel-only).",
    request: object({ accessToken: string2().min(10).max(4096), id: string2().min(1).max(40) }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      await db.delete(vehicles).where(eq2(vehicles.id, args.id));
      await log(db, "Vehicle deleted", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listBanners: defineAction({
    description: "Lists banners from the panel's own database in display order. Panel-only \u2014 the app does not read this list, so edits here do not affect the app.",
    request: object({}),
    response: object({
      banners: array(object({
        id: number2(),
        title: string2(),
        subtitle: string2(),
        placement: string2(),
        linkTarget: string2(),
        bgColor: string2(),
        sortOrder: number2(),
        isActive: boolean2()
      }))
    }),
    async handler(ctx) {
      const db = ctx.db();
      const rows = await db.select().from(banners).orderBy(asc2(banners.sortOrder));
      return { banners: rows };
    }
  }),
  upsertBanner: defineAction({
    description: "Creates or updates a banner in the panel's own database (panel-only \u2014 does not affect the app).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: number2().int().positive().optional(),
      title: string2().trim().min(1).max(120),
      subtitle: string2().trim().max(200).default(""),
      placement: string2().trim().min(1).max(40),
      linkTarget: string2().trim().min(1).max(40),
      bgColor: string2().trim().max(20).default(""),
      sortOrder: number2().int().min(0).max(999).default(0),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const values = {
        title: args.title,
        subtitle: args.subtitle,
        placement: args.placement,
        linkTarget: args.linkTarget,
        bgColor: args.bgColor,
        sortOrder: args.sortOrder,
        isActive: args.isActive
      };
      if (args.id) {
        await db.update(banners).set(values).where(eq2(banners.id, args.id));
      } else {
        await db.insert(banners).values(values);
      }
      await log(db, args.id ? "Banner updated" : "Banner created", `${args.title} (${args.placement} \u2192 ${args.linkTarget})`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteBanner: defineAction({
    description: "Deletes a banner from the panel's own database permanently (panel-only).",
    request: object({ accessToken: string2().min(10).max(4096), id: number2().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      await db.delete(banners).where(eq2(banners.id, args.id));
      await log(db, "Banner deleted", `#${args.id}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listRewards: defineAction({
    description: "Returns the app's real Lucky Spin prizes from the live Supabase spin_prizes table, plus the free-spins-per-day and 7-day check-in rewards from the app_config rewards key.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      prizes: array(object({
        id: string2(),
        label: string2(),
        coins: number2(),
        weight: number2(),
        color: string2(),
        sortOrder: number2(),
        isActive: boolean2()
      })),
      freeSpinsPerDay: number2(),
      checkinRewards: array(number2())
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("spin_prizes?select=*&order=sort_order.asc&limit=100", token);
        let freeSpinsPerDay = 1;
        let checkinRewards = [10, 15, 20, 30, 40, 60, 100];
        try {
          const cfg = await sbGet("app_config?select=value&key=eq.rewards", token);
          const value = cfg[0]?.value;
          if (value && typeof value === "object") {
            const v = value;
            if (typeof v.free_spins_per_day === "number")
              freeSpinsPerDay = v.free_spins_per_day;
            if (Array.isArray(v.checkin_rewards) && v.checkin_rewards.length === 7 && v.checkin_rewards.every((n) => typeof n === "number")) {
              checkinRewards = v.checkin_rewards;
            }
          }
        } catch {}
        return {
          state: "ok",
          message: "",
          prizes: rows.map((r) => ({
            id: sbStr(r.id),
            label: sbStr(r.label),
            coins: sbNum(r.coins),
            weight: sbNum(r.weight),
            color: sbStr(r.color),
            sortOrder: sbNum(r.sort_order),
            isActive: r.is_active !== false
          })),
          freeSpinsPerDay,
          checkinRewards
        };
      } catch (e) {
        return {
          ...sbReadState(e, !!args.accessToken, "spin_prizes"),
          prizes: [],
          freeSpinsPerDay: 1,
          checkinRewards: [10, 15, 20, 30, 40, 60, 100]
        };
      }
    }
  }),
  upsertSpinPrize: defineAction({
    description: "Creates or updates a Lucky Spin wheel prize in the app's live Supabase spin_prizes table (label, coins, win weight, segment color, active flag).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(40),
      label: string2().trim().min(1).max(20),
      coins: number2().int().min(0).max(1e8),
      weight: number2().int().min(0).max(1e4),
      color: string2().trim().max(20).default(""),
      sortOrder: number2().int().min(0).max(999).default(0),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const saved = await sbPost("spin_prizes", args.accessToken, {
        id: args.id,
        label: args.label,
        coins: args.coins,
        weight: args.weight,
        color: args.color,
        sort_order: args.sortOrder,
        is_active: args.isActive
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the spin prize \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Spin prize saved (live app)", `${args.label}: ${args.coins} coins (weight ${args.weight})`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteSpinPrize: defineAction({
    description: "Deletes a Lucky Spin prize from the app's live Supabase spin_prizes table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(40)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const res = await sbFetch(`${SB_URL}/rest/v1/spin_prizes?id=eq.${encodeURIComponent(args.id)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the spin prize delete", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not delete any spin prize \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Spin prize deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  saveRewardsSettings: defineAction({
    description: "Saves the free spins per day and the 7 daily check-in coin rewards to the live app's app_config rewards key in Supabase.",
    request: object({
      accessToken: string2().min(10).max(4096),
      freeSpinsPerDay: number2().int().min(0).max(100),
      checkinRewards: array(number2().int().min(0).max(1e6)).length(7)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const saved = await sbPost("app_config", args.accessToken, {
        key: "rewards",
        value: {
          free_spins_per_day: args.freeSpinsPerDay,
          checkin_rewards: args.checkinRewards
        },
        updated_at: new Date().toISOString()
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the rewards settings \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Rewards settings saved (live app)", `${args.freeSpinsPerDay} free spin(s)/day; check-in ${args.checkinRewards.join("/")}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listLevels: defineAction({
    description: "Lists the app's real Wealth/Charm level thresholds (Lv0 upward) in points, from the live Supabase level_thresholds table.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      levels: array(object({ level: number2(), points: number2() }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("level_thresholds?select=*&order=level.asc&limit=300", token);
        return {
          state: "ok",
          message: "",
          levels: rows.map((r) => ({
            level: sbNum(r.level),
            points: sbNum(r.points)
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "level_thresholds"), levels: [] };
      }
    }
  }),
  saveLevelThresholds: defineAction({
    description: "Saves level threshold points for any set of levels (Lv0..Lv50) to the app's live Supabase level_thresholds table.",
    request: object({
      accessToken: string2().min(10).max(4096),
      rows: array(object({
        level: number2().int().min(0).max(200),
        points: number2().int().min(0).max(100000000000)
      })).min(1).max(300)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const saved = await sbPost("level_thresholds", args.accessToken, args.rows.map((r) => ({ level: r.level, points: r.points })), { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the level thresholds \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Level thresholds saved (live app)", `${args.rows.length} levels updated`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listMoneyOptions: defineAction({
    description: "Lists Diamonds\u2192Beans exchange options and Beans\u2192USD withdraw options from the panel's own database. Panel-only \u2014 the app uses its own built-in options and does not read this list, so edits here do not affect the app.",
    request: object({}),
    response: object({
      exchange: array(object({
        id: number2(),
        diamonds: number2(),
        beans: number2(),
        sortOrder: number2(),
        isActive: boolean2()
      })),
      withdraw: array(object({
        id: number2(),
        usd: string2(),
        beans: number2(),
        sortOrder: number2(),
        isActive: boolean2()
      }))
    }),
    async handler(ctx) {
      const db = ctx.db();
      const exchange = await db.select().from(exchangeOptions).orderBy(asc2(exchangeOptions.sortOrder));
      const withdraw = await db.select().from(withdrawOptions).orderBy(asc2(withdrawOptions.sortOrder));
      return { exchange, withdraw };
    }
  }),
  upsertExchangeOption: defineAction({
    description: "Creates or updates a Diamonds\u2192Beans exchange option in the panel's own database (panel-only \u2014 does not affect the app).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: number2().int().positive().optional(),
      diamonds: number2().int().positive().max(2000000000),
      beans: number2().int().positive().max(2000000000),
      sortOrder: number2().int().min(0).max(999).default(0),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const values = {
        diamonds: args.diamonds,
        beans: args.beans,
        sortOrder: args.sortOrder,
        isActive: args.isActive
      };
      if (args.id) {
        await db.update(exchangeOptions).set(values).where(eq2(exchangeOptions.id, args.id));
      } else {
        await db.insert(exchangeOptions).values(values);
      }
      await log(db, args.id ? "Exchange option updated" : "Exchange option created", `${args.diamonds} diamonds \u2192 ${args.beans} beans`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteExchangeOption: defineAction({
    description: "Deletes a Diamonds\u2192Beans exchange option from the panel's own database permanently (panel-only).",
    request: object({ accessToken: string2().min(10).max(4096), id: number2().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      await db.delete(exchangeOptions).where(eq2(exchangeOptions.id, args.id));
      await log(db, "Exchange option deleted", `#${args.id}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  upsertWithdrawOption: defineAction({
    description: "Creates or updates a Beans\u2192USD withdraw option in the panel's own database (panel-only \u2014 does not affect the app).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: number2().int().positive().optional(),
      usd: string2().trim().min(1).max(20),
      beans: number2().int().positive().max(2000000000),
      sortOrder: number2().int().min(0).max(999).default(0),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const values = {
        usd: args.usd,
        beans: args.beans,
        sortOrder: args.sortOrder,
        isActive: args.isActive
      };
      if (args.id) {
        await db.update(withdrawOptions).set(values).where(eq2(withdrawOptions.id, args.id));
      } else {
        await db.insert(withdrawOptions).values(values);
      }
      await log(db, args.id ? "Withdraw option updated" : "Withdraw option created", `$${args.usd} = ${args.beans} beans`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteWithdrawOption: defineAction({
    description: "Deletes a Beans\u2192USD withdraw option from the panel's own database permanently (panel-only).",
    request: object({ accessToken: string2().min(10).max(4096), id: number2().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      await db.delete(withdrawOptions).where(eq2(withdrawOptions.id, args.id));
      await log(db, "Withdraw option deleted", `#${args.id}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteVipPackage: defineAction({
    description: "Deletes one VIP package from the app's live Supabase vip_packages table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(40)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const res = await sbFetch(`${SB_URL}/rest/v1/vip_packages?id=eq.${encodeURIComponent(args.id)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the VIP package delete", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not delete any VIP package \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "VIP package deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listTasks: defineAction({
    description: "Lists the app's real tasks from the live Supabase tasks table (system tasks users and hosts complete for coins).",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      tasks: array(object({
        id: string2(),
        title: string2(),
        description: string2(),
        rewardCoins: number2(),
        targetCount: number2(),
        targetUnit: string2(),
        audience: _enum(["users", "hosts", "all"]),
        isActive: boolean2(),
        createdAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("tasks?select=*&order=created_at.desc&limit=200", token);
        return {
          state: "ok",
          message: "",
          tasks: rows.map((r) => ({
            id: sbStr(r.id),
            title: sbStr(r.title),
            description: sbStr(r.description),
            rewardCoins: sbNum(r.reward_coins),
            targetCount: sbNum(r.target_count),
            targetUnit: sbStr(r.target_unit),
            audience: (() => {
              const a = sbStr(r.audience);
              return a === "users" || a === "hosts" ? a : "all";
            })(),
            isActive: r.is_active !== false,
            createdAt: sbStr(r.created_at)
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "tasks"), tasks: [] };
      }
    }
  }),
  upsertTask: defineAction({
    description: "Creates a new task in the app's live Supabase tasks table, or updates the task with the given uuid (title, goal, coin reward, audience, active flag).",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().max(60).optional(),
      title: string2().trim().min(1).max(120),
      description: string2().trim().max(300).default(""),
      rewardCoins: number2().int().min(0).max(1e6),
      targetCount: number2().int().positive().max(1e5),
      targetUnit: string2().trim().min(1).max(30),
      audience: _enum(["users", "hosts", "all"]),
      isActive: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const body = {
        title: args.title,
        description: args.description,
        reward_coins: args.rewardCoins,
        target_count: args.targetCount,
        target_unit: args.targetUnit,
        audience: args.audience,
        is_active: args.isActive
      };
      if (args.id)
        body.id = args.id;
      const saved = await sbPost("tasks", args.accessToken, body, {
        Prefer: "resolution=merge-duplicates,return=representation"
      });
      if (saved.length === 0)
        throw new Error("Supabase did not save the task \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, args.id ? "Task updated (live app)" : "Task created (live app)", `${args.title}: ${args.targetCount} ${args.targetUnit} \u2192 ${args.rewardCoins} coins (${args.audience})`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteTask: defineAction({
    description: "Deletes one task from the app's live Supabase tasks table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(60)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const res = await sbFetch(`${SB_URL}/rest/v1/tasks?id=eq.${encodeURIComponent(args.id)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the task delete", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not delete any task \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Task deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listSessions: defineAction({
    description: "Lists rows from the panel's own demo sessions table. Panel-only \u2014 nothing populates this table from the app, so it does not show real live streams or calls.",
    request: object({}),
    response: object({ sessions: array(sessionRow) }),
    async handler(ctx) {
      const db = ctx.db();
      const rows = await db.select().from(sessions).orderBy(desc2(sessions.viewers));
      return { sessions: rows };
    }
  }),
  endSession: defineAction({
    description: "Deletes one row from the panel's own demo sessions table and logs it. Panel-only \u2014 it does not end any real stream or call in the app.",
    request: object({ accessToken: string2().min(10).max(4096), id: number2().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const [s] = await db.select().from(sessions).where(eq2(sessions.id, args.id));
      if (!s)
        throw new Error(`No live session #${args.id}`);
      await db.delete(sessions).where(eq2(sessions.id, args.id));
      if (s.kind === "live") {
        await db.update(hosts).set({ isOnline: false, viewers: 0 }).where(eq2(hosts.hostId, s.hostId));
      }
      await log(db, "Session ended by admin", `${s.hostName} (${s.kind === "live" ? "live stream" : `1-to-1 call with ${s.guestName ?? "guest"}`}) after ${s.minutesIn} min`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  warnSession: defineAction({
    description: "Logs a moderation warning against one row of the panel's own demo sessions table. Panel-only \u2014 no warning is sent to any host in the app.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: number2().int().positive(),
      message: string2().trim().min(1).max(300)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const [s] = await db.select().from(sessions).where(eq2(sessions.id, args.id));
      if (!s)
        throw new Error(`No live session #${args.id}`);
      await log(db, "Host warned", `${s.hostName}: \u201C${args.message}\u201D`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  getSettings: defineAction({
    description: "Returns all panel-local settings as key/value pairs. Panel-only \u2014 the app does not read these values. Owner session required, like every other panel-local read.",
    request: object({ accessToken: string2().min(10).max(4096) }),
    response: object({
      settings: array(object({ key: string2(), value: string2() }))
    }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const rows = await db.select().from(settings);
      return { settings: rows };
    }
  }),
  updateSettings: defineAction({
    description: "Saves panel-local setting values (app name, support contact, maintenance mode, withdrawal minimum, terms, privacy policy, announcement) to the panel's own database. Panel-only \u2014 the app does not read them, so saving here changes nothing in the app.",
    request: object({
      accessToken: string2().min(10).max(4096),
      values: record(string2().max(60), string2().max(20000))
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      for (const [key, value] of Object.entries(args.values)) {
        await db.insert(settings).values({ key, value }).onConflictDoUpdate({
          target: settings.key,
          set: { value }
        });
      }
      await log(db, "Settings updated", Object.keys(args.values).join(", "));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listAdminLog: defineAction({
    description: "Lists the admin audit log, newest first. Owner session required, like every other panel-local read.",
    request: object({
      accessToken: string2().min(10).max(4096),
      limit: number2().int().positive().max(200).default(50)
    }),
    response: object({
      entries: array(object({
        id: number2(),
        action: string2(),
        detail: string2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const rows = await db.select().from(adminLog).orderBy(desc2(adminLog.id)).limit(args.limit);
      return {
        entries: rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }))
      };
    }
  }),
  supabaseStatus: defineAction({
    description: "Probes each Supabase table the panel manages and reports whether it is readable, permission-denied, or missing.",
    request: object({}),
    response: object({
      tables: array(object({
        table: string2(),
        state: _enum(["ok", "denied", "missing", "error"]),
        message: string2()
      }))
    }),
    async handler() {
      const tables = [
        "call_rates",
        "coin_packs",
        "gifts",
        "vip_packages",
        "hosts",
        "withdrawals",
        "profiles",
        "calls",
        "transactions",
        "tasks",
        "moments",
        "frames",
        "app_settings",
        "app_config",
        "agents",
        "agent_transactions",
        "user_devices",
        "bans",
        "user_tags",
        "diamond_packs",
        "spin_prizes",
        "level_thresholds",
        "security_events",
        "reports",
        "live_checks"
      ];
      const out = [];
      for (const table of tables) {
        try {
          const res = await sbFetch(`${SB_URL}/rest/v1/${table}?select=*&limit=1`, { headers: sbHeaders() });
          if (res.ok) {
            out.push({ table, state: "ok", message: "Readable with the anon key" });
          } else {
            const body = await res.json().catch(() => null);
            if (res.status === 404 || body?.code === "PGRST205") {
              out.push({ table, state: "missing", message: "Table does not exist yet \u2014 run the setup SQL" });
            } else if (res.status === 401 || res.status === 403) {
              out.push({ table, state: "denied", message: "Permission denied \u2014 run the setup SQL" });
            } else {
              out.push({ table, state: "error", message: sbFriendlyMessage(res.status, body) });
            }
          }
        } catch {
          out.push({
            table,
            state: "error",
            message: "Could not reach Supabase \u2014 check your connection and try again."
          });
        }
      }
      return { tables: out };
    }
  }),
  supabaseSignIn: defineAction({
    description: "Signs the admin in with Supabase Auth (email + password) and returns the session tokens used for panel writes.",
    request: object({
      email: string2().trim().email().max(120),
      password: string2().min(1).max(200)
    }),
    response: object({
      ok: literal(true),
      accessToken: string2(),
      refreshToken: string2(),
      email: string2()
    }),
    async handler(_ctx, args) {
      const res = await sbFetch(`${SB_URL}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { apikey: SB_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email: args.email, password: args.password })
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.access_token) {
        throw new Error(body?.error_description ?? body?.msg ?? "Sign-in failed. Check the email and password of your Supabase admin account.");
      }
      return {
        ok: true,
        accessToken: body.access_token,
        refreshToken: body.refresh_token ?? "",
        email: body.user?.email ?? args.email
      };
    }
  }),
  supabaseRefreshSession: defineAction({
    description: "Exchanges the stored Supabase refresh token for a fresh admin session, so an expired access token renews itself without the owner signing in again.",
    request: object({
      refreshToken: string2().min(10).max(4096)
    }),
    response: object({
      ok: literal(true),
      accessToken: string2(),
      refreshToken: string2(),
      email: string2()
    }),
    async handler(_ctx, args) {
      const res = await sbFetch(`${SB_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST",
        headers: { apikey: SB_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: args.refreshToken })
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.access_token) {
        throw new Error(body?.error_description ?? body?.msg ?? "The saved session could not be renewed. Sign in again.");
      }
      return {
        ok: true,
        accessToken: body.access_token,
        refreshToken: body.refresh_token ?? args.refreshToken,
        email: body.user?.email ?? ""
      };
    }
  }),
  supabaseListTable: defineAction({
    description: "Reads rows from one Supabase table (the app's live data) for the panel's live editor.",
    request: object({
      table: _enum(SB_TABLES),
      accessToken: string2().max(4096).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "error"]),
      message: string2(),
      total: number2(),
      rows: array(record(string2(), unknown()))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const { rows, total } = await sbGetCounted(`${args.table}?select=*&limit=200`, token);
        return { state: "ok", message: "", total: total ?? rows.length, rows };
      } catch (e) {
        const err = e;
        if (err.status === 404 || err.code === "PGRST205")
          return { state: "missing", message: "Table does not exist yet \u2014 run the setup SQL on the Supabase page.", total: 0, rows: [] };
        if (err.status === 401 || err.status === 403)
          return { state: "denied", message: "Permission denied \u2014 run the setup SQL on the Supabase page.", total: 0, rows: [] };
        return {
          state: "error",
          message: sbFriendlyMessage(err.status ?? 0, { code: err.code, message: err.message }),
          total: 0,
          rows: []
        };
      }
    }
  }),
  supabaseUpsertRow: defineAction({
    description: "Creates or updates one row in a Supabase table using the signed-in admin's token, so the change appears in the app with no APK update. Owner-only, restricted to the tables the TableEditor manages, and the row is validated server-side (no unknown columns, no nulls in NOT NULL columns, numbers must be numbers).",
    request: object({
      table: _enum(SB_EDITABLE_TABLES),
      accessToken: string2().min(10).max(4096),
      row: record(string2().max(60), union2([string2().max(2000), number2(), boolean2(), _null3()]))
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      validateEditableRow(args.table, args.row);
      const res = await sbFetch(`${SB_URL}/rest/v1/${args.table}`, {
        method: "POST",
        headers: {
          ...sbHeaders(args.accessToken),
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify(args.row)
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(sbFriendlyMessage(res.status, body));
      }
      const db = ctx.db();
      await log(db, "Supabase row saved", `${args.table}: ${JSON.stringify(args.row).slice(0, 160)}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseGetAppConfig: defineAction({
    description: "Reads every row of the live app's app_config table (theme, features, home hero, login style, notice, gender views) for the App Control page.",
    request: object({
      accessToken: string2().max(4096).default("")
    }),
    response: object({
      state: _enum(["ok", "missing", "denied", "error"]),
      message: string2(),
      rows: array(object({
        key: string2(),
        value: unknown(),
        updatedAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const res = await sbFetch(`${SB_URL}/rest/v1/app_config?select=key,value,updated_at`, { headers: sbHeaders(token) });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          if (res.status === 404 || body?.code === "PGRST205")
            return { state: "missing", message: "The app_config table is not ready yet \u2014 it does not exist in the app's Supabase project.", rows: [] };
          if (sbIsExpired(res.status, body))
            return { state: "denied", message: "Your Supabase session has ended. Sign in again, then try again.", rows: [] };
          if (res.status === 401 || res.status === 403)
            return { state: "denied", message: "Permission denied \u2014 sign in with your admin account.", rows: [] };
          return { state: "error", message: sbFriendlyMessage(res.status, body), rows: [] };
        }
        const data = await res.json().catch(() => null);
        const raw = Array.isArray(data) ? data : [];
        const rows = raw.map((r) => ({
          key: sbStr(r.key),
          value: r.value ?? null,
          updatedAt: sbStr(r.updated_at)
        }));
        return { state: "ok", message: "", rows };
      } catch {
        return {
          state: "error",
          message: "Could not reach Supabase \u2014 check your connection and try again.",
          rows: []
        };
      }
    }
  }),
  supabaseSetAppConfig: defineAction({
    description: "Saves one app_config value to the live app's Supabase project using the signed-in admin's token. Owner-gated: only the panel owner's live session can write. The key must be one of the keys the app reads (theme, features, home_hero, login_style, notice, gender_views, rewards, app_pages, referral, moments, social, beauty_effects, premium_store, events, call_pricing) and the value is validated against that key's shape \u2014 an unknown key or a malformed value is rejected instead of being silently ignored by the app.",
    request: object({
      accessToken: string2().min(10).max(4096),
      key: _enum(APP_CONFIG_KEYS),
      value: unknown()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const parsed = appConfigValueSchemas[args.key].safeParse(args.value);
      if (!parsed.success)
        throw new Error(`That ${args.key} value is not in the shape the app expects \u2014 nothing was saved. (${parsed.error.issues[0]?.message ?? "invalid value"})`);
      const value = parsed.data;
      const res = await sbFetch(`${SB_URL}/rest/v1/app_config`, {
        method: "POST",
        headers: {
          ...sbHeaders(args.accessToken),
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify({
          key: args.key,
          value,
          updated_at: new Date().toISOString()
        })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the app config save", res.status, body);
      }
      const db = ctx.db();
      await log(db, "App config saved", `${args.key}: ${JSON.stringify(value).slice(0, 160)}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListGifts: defineAction({
    description: "Lists the app's real gift catalog from the live Supabase gifts table, cheapest first.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      gifts: array(object({
        id: string2(),
        name: string2(),
        emoji: string2(),
        priceCoins: number2(),
        category: string2(),
        isActive: boolean2(),
        animationUrl: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("gifts?select=*&order=price_coins.asc&limit=500", token);
        return {
          state: "ok",
          message: "",
          gifts: rows.map((r) => ({
            id: sbStr(r.id),
            name: sbStr(r.name),
            emoji: sbStr(r.emoji),
            priceCoins: sbNum(r.price_coins),
            category: sbStr(r.category) || "Classic",
            isActive: r.is_active !== false,
            animationUrl: sbStr(r.animation_url)
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "gifts"), gifts: [] };
      }
    }
  }),
  supabaseUpsertGift: defineAction({
    description: "Adds a new gift to the app's live catalog or updates an existing one (name, emoji, price in coins, category, visible flag, animation URL) in the Supabase gifts table.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(60),
      name: string2().trim().min(1).max(60),
      emoji: string2().trim().max(16).default(""),
      priceCoins: number2().int().positive().max(1e8),
      category: string2().trim().min(1).max(40).default("Classic"),
      isActive: boolean2().default(true),
      animationUrl: string2().trim().max(1000).default("")
    }),
    response: okResponse,
    async handler(ctx, args) {
      const base = {
        id: args.id,
        name: args.name,
        emoji: args.emoji,
        price_coins: args.priceCoins,
        category: args.category,
        is_active: args.isActive
      };
      const prefer = { Prefer: "resolution=merge-duplicates,return=representation" };
      let saved;
      try {
        saved = await sbPost("gifts", args.accessToken, { ...base, animation_url: args.animationUrl || null }, prefer);
      } catch (e) {
        if (!(e instanceof Error) || !/animation_url/.test(e.message))
          throw e;
        if (args.animationUrl)
          throw new Error("Gift animations are not set up yet \u2014 run the updated one-time setup SQL on the Supabase Live page once, then save the gift again.");
        saved = await sbPost("gifts", args.accessToken, base, prefer);
      }
      if (saved.length === 0)
        throw new Error("Supabase did not save the gift \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Gift saved (live app)", `${args.name} (${args.id}) \u2014 ${args.priceCoins} coins${args.animationUrl ? " \xB7 with animation" : ""}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDeleteGift: defineAction({
    description: "Deletes one gift from the app's live Supabase gifts table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(60)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const res = await sbFetch(`${SB_URL}/rest/v1/gifts?id=eq.${encodeURIComponent(args.id)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the gift delete", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not delete any gift \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Gift deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseUploadGiftAnimation: defineAction({
    description: "Uploads a gift animation file (MP4, WebM, GIF or WebP, up to 10 MB) to the app's public gift-animations storage bucket and returns its public URL for the gift's animation_url.",
    request: object({
      accessToken: string2().min(10).max(4096),
      giftId: string2().trim().min(1).max(60),
      fileName: string2().trim().min(1).max(120),
      mimeType: string2().trim().max(60),
      dataBase64: string2().min(1).max(14500000)
    }),
    response: uploadAnimResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const extByMime = {
        "video/mp4": "mp4",
        "video/webm": "webm",
        "image/gif": "gif",
        "image/webp": "webp"
      };
      const ext = extByMime[args.mimeType];
      if (!ext)
        throw new Error("That file type can't be used \u2014 pick an MP4, WebM, GIF or WebP animation.");
      const folder = args.giftId.replace(/[^a-zA-Z0-9-_]+/g, "-");
      const path = `${folder}/anim-${Date.now()}.${ext}`;
      const bytes = Buffer.from(args.dataBase64, "base64");
      if (bytes.length === 0)
        throw new Error("The animation file arrived empty \u2014 pick the file again.");
      if (bytes.length > 10 * 1024 * 1024)
        throw new Error("That animation is too big \u2014 keep it under 10 MB.");
      const res = await fetch(`${SB_URL}/storage/v1/object/gift-animations/${path}`, {
        method: "POST",
        headers: {
          apikey: SB_ANON_KEY,
          Authorization: `Bearer ${args.accessToken}`,
          "Content-Type": args.mimeType,
          "x-upsert": "true"
        },
        body: new Uint8Array(bytes),
        signal: AbortSignal.timeout(60000)
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const msg = body?.message ?? body?.error ?? `HTTP ${res.status}`;
        if (/expired/i.test(msg))
          throw new Error("Your Supabase session has ended. Sign in again on the Users page, then try again.");
        if (/bucket not found/i.test(msg))
          throw new Error("Gift animations are not set up yet \u2014 run the updated one-time setup SQL on the Supabase Live page once (it creates the gift-animations storage bucket), then upload again.");
        throw new Error(sbFriendlyMessage(res.status, body));
      }
      const db = ctx.db();
      await log(db, "Gift animation uploaded (live app)", `${args.giftId} \u2014 ${args.fileName} (${Math.round(bytes.length / 1024)} KB)`);
      ctx.invalidateQueries();
      return {
        ok: true,
        url: `${SB_URL}/storage/v1/object/public/gift-animations/${path}`,
        path
      };
    }
  }),
  supabaseRemoveGiftAnimation: defineAction({
    description: "Removes one uploaded gift animation file from the gift-animations storage bucket (best effort \u2014 clearing the gift's animation_url is what takes it out of the app).",
    request: object({
      accessToken: string2().min(10).max(4096),
      path: string2().trim().min(1).max(300)
    }),
    response: okResponse,
    async handler(ctx, args) {
      if (args.path.includes(".."))
        throw new Error("That animation path is not valid.");
      let deleteFailed = null;
      try {
        const res = await fetch(`${SB_URL}/storage/v1/object/gift-animations`, {
          method: "DELETE",
          headers: {
            apikey: SB_ANON_KEY,
            Authorization: `Bearer ${args.accessToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ prefixes: [args.path] }),
          signal: AbortSignal.timeout(SB_FETCH_TIMEOUT_MS)
        });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          deleteFailed = body?.message ?? body?.error ?? `HTTP ${res.status}`;
        }
      } catch (e) {
        deleteFailed = e instanceof Error ? e.message : "network error";
      }
      const db = ctx.db();
      await log(db, deleteFailed ? "Gift animation remove attempted \u2014 storage delete failed (live app)" : "Gift animation removed (live app)", deleteFailed ? `${args.path} \u2014 ${deleteFailed}` : args.path);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListCoinPacks: defineAction({
    description: "Lists the app's real coin packs from the live Supabase coin_packs table, in display order.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      packs: array(object({
        id: string2(),
        coins: number2(),
        bonus: number2(),
        priceUsd: string2(),
        isActive: boolean2(),
        sortOrder: number2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("coin_packs?select=*&order=sort_order.asc,coins.asc&limit=200", token);
        return {
          state: "ok",
          message: "",
          packs: rows.map((r) => ({
            id: sbStr(r.id),
            coins: sbNum(r.coins),
            bonus: sbNum(r.bonus),
            priceUsd: typeof r.price_usd === "number" ? String(r.price_usd) : sbStr(r.price_usd),
            isActive: r.is_active !== false,
            sortOrder: sbNum(r.sort_order)
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "coin_packs"), packs: [] };
      }
    }
  }),
  supabaseUpsertCoinPack: defineAction({
    description: "Adds a new coin pack to the app's live Wallet or updates an existing one (coins, bonus, USD price, visible flag, display order) in the Supabase coin_packs table.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(60),
      coins: number2().int().positive().max(1e8),
      bonus: number2().int().min(0).max(1e8).default(0),
      priceUsd: string2().trim().min(1).max(20),
      isActive: boolean2().default(true),
      sortOrder: number2().int().min(0).max(1e4).default(0)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const price = Number(args.priceUsd);
      if (!Number.isFinite(price) || price < 0)
        throw new Error("Enter the USD price, e.g. 19.99.");
      const saved = await sbPost("coin_packs", args.accessToken, {
        id: args.id,
        coins: args.coins,
        bonus: args.bonus,
        price_usd: price,
        is_active: args.isActive,
        sort_order: args.sortOrder
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the coin pack \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Coin pack saved (live app)", `${args.id} \u2014 ${args.coins} coins for $${args.priceUsd}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDeleteCoinPack: defineAction({
    description: "Deletes one coin pack from the app's live Supabase coin_packs table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(60)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const res = await sbFetch(`${SB_URL}/rest/v1/coin_packs?id=eq.${encodeURIComponent(args.id)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the coin pack delete", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not delete any coin pack \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Coin pack deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListDiamondPacks: defineAction({
    description: "Lists the app's real diamond packs from the live Supabase diamond_packs table, smallest first \u2014 the same rows the app reads for its diamond offers.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      packs: array(object({
        id: string2(),
        diamonds: number2(),
        bonus: number2(),
        priceUsd: string2(),
        isActive: boolean2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("diamond_packs?select=*&order=diamonds.asc&limit=200", token);
        return {
          state: "ok",
          message: "",
          packs: rows.map((r) => ({
            id: sbStr(r.id),
            diamonds: sbNum(r.diamonds),
            bonus: sbNum(r.bonus),
            priceUsd: typeof r.price_usd === "number" ? String(r.price_usd) : sbStr(r.price_usd),
            isActive: r.is_active !== false
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "diamond_packs"), packs: [] };
      }
    }
  }),
  supabaseUpsertDiamondPack: defineAction({
    description: "Adds a new diamond pack or updates an existing one (diamonds, bonus, USD price, visible flag) in the Supabase diamond_packs table the app reads.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(60),
      diamonds: number2().int().positive().max(1e8),
      bonus: number2().int().min(0).max(1e8).default(0),
      priceUsd: string2().trim().min(1).max(20),
      isActive: boolean2().default(true)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const price = Number(args.priceUsd);
      if (!Number.isFinite(price) || price < 0)
        throw new Error("Enter the USD price, e.g. 13.99.");
      const saved = await sbPost("diamond_packs", args.accessToken, {
        id: args.id,
        diamonds: args.diamonds,
        bonus: args.bonus,
        price_usd: price,
        is_active: args.isActive
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the diamond pack \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Diamond pack saved (live app)", `${args.id} \u2014 ${args.diamonds} diamonds for $${args.priceUsd}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDeleteDiamondPack: defineAction({
    description: "Deletes one diamond pack from the app's live Supabase diamond_packs table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(60)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const deleted = await sbDelete(`diamond_packs?id=eq.${encodeURIComponent(args.id)}`, args.accessToken);
      if (deleted.length === 0)
        throw new Error("Supabase did not delete any diamond pack \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Diamond pack deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListCallRates: defineAction({
    description: "Lists the app's real call-rate tiers from the live Supabase call_rates table, cheapest first.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      rates: array(object({
        id: string2(),
        name: string2(),
        coinsPerMinute: number2(),
        isActive: boolean2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGet("call_rates?select=*&order=coins_per_minute.asc&limit=100", token);
        return {
          state: "ok",
          message: "",
          rates: rows.map((r) => ({
            id: sbStr(r.id),
            name: sbStr(r.name),
            coinsPerMinute: sbNum(r.coins_per_minute),
            isActive: r.is_active !== false
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "call_rates"), rates: [] };
      }
    }
  }),
  supabaseUpsertCallRate: defineAction({
    description: "Adds a new call-rate tier or updates an existing one (name, coins per minute, active flag) in the Supabase call_rates table the app reads.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().trim().min(1).max(60),
      name: string2().trim().min(1).max(60),
      coinsPerMinute: number2().int().positive().max(1e7),
      isActive: boolean2().default(true)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const saved = await sbPost("call_rates", args.accessToken, {
        id: args.id,
        name: args.name,
        coins_per_minute: args.coinsPerMinute,
        is_active: args.isActive,
        updated_at: new Date().toISOString()
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the call rate \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Call rate saved (live app)", `${args.name} (${args.id}) \u2014 ${args.coinsPerMinute} coins/min`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDeleteCallRate: defineAction({
    description: "Deletes one call-rate tier from the app's live Supabase call_rates table permanently.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: string2().min(1).max(60)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const res = await sbFetch(`${SB_URL}/rest/v1/call_rates?id=eq.${encodeURIComponent(args.id)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the call rate delete", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not delete any call rate \u2014 it may already be gone, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Call rate deleted (live app)", args.id);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseChangeProfileUserId: defineAction({
    description: "Changes one live app user's ID number (profiles.user_id in Supabase) to a new number \u2014 every Livo user ID is exactly 8 digits, nothing else \u2014 after checking the number is not already taken, and cascades the new number to the user's agent recharge history (agent_transactions.user_id) so old recharge rows still join to the user.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80),
      newUserId: string2().trim().regex(/^\d{8}$/, "The new ID must be exactly 8 digits, numbers only")
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const headers = sbHeaders(args.accessToken);
      const getRows = async (path) => {
        const res = await sbFetch(`${SB_URL}/rest/v1/${path}`, { headers });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(sbFriendlyMessage(res.status, body));
        }
        const data = await res.json().catch(() => null);
        return Array.isArray(data) ? data : [];
      };
      const mine = await getRows(`profiles?id=eq.${encodeURIComponent(args.profileId)}&select=id,username,user_id`);
      const profile = mine[0];
      if (!profile)
        throw new Error("That profile was not found in Supabase \u2014 reload the list and try again.");
      const oldId = typeof profile.user_id === "string" ? profile.user_id : "";
      const username = typeof profile.username === "string" ? profile.username : "User";
      if (oldId === args.newUserId)
        throw new Error("That is already this user's ID number.");
      const clash = await getRows(`profiles?user_id=eq.${encodeURIComponent(args.newUserId)}&select=id,username`);
      const other = clash.find((r) => r.id !== args.profileId);
      if (other)
        throw new Error(`ID number ${args.newUserId} is already used by ${typeof other.username === "string" ? other.username : "another user"}. Pick a different number.`);
      const res = await sbFetch(`${SB_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(args.profileId)}`, {
        method: "PATCH",
        headers: {
          ...headers,
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({ user_id: args.newUserId })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        if (sbIsExpired(res.status, body))
          throw new Error("Your Supabase session has ended. Sign in again on the Users page, then try again.");
        if (body?.code === "23505" || /duplicate key|unique constraint/i.test(body?.message ?? ""))
          throw new Error(`ID number ${args.newUserId} is already used by another user. Pick a different number.`);
        throw new Error(sbFriendlyMessage(res.status, body));
      }
      const updated = await res.json().catch(() => null);
      if (!Array.isArray(updated) || updated.length === 0)
        throw new Error("Supabase did not update any profile \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase page and try again.");
      let cascaded = 0;
      if (oldId && oldId !== args.newUserId) {
        try {
          const moved = await sbPatch(`agent_transactions?user_id=eq.${encodeURIComponent(oldId)}`, args.accessToken, { user_id: args.newUserId });
          cascaded = moved.length;
        } catch (e) {
          const dbFail = ctx.db();
          await log(dbFail, "Supabase user ID changed \u2014 recharge history NOT updated", `${username}: ID ${oldId} \u2192 ${args.newUserId} saved on the profile, but agent_transactions still carry the old number: ${e instanceof Error ? e.message : "unknown error"}`);
          ctx.invalidateQueries();
          throw new Error(`The ID was changed to ${args.newUserId}, but the agent recharge history could not be updated to match \u2014 old recharge rows still show ${oldId}. The failure is recorded in the Activity Log; run the ID change again or fix agent_transactions on the Supabase Live page.`);
        }
      }
      const db = ctx.db();
      await log(db, "Supabase user ID changed", `${username}: ID ${oldId || "?"} \u2192 ${args.newUserId} \xB7 ${cascaded} agent recharge row${cascaded === 1 ? "" : "s"} updated to the new ID`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListProfiles: defineAction({
    description: "Lists the app's real users from the Supabase profiles table (newest first), optionally filtered by a search term matching name or user ID.",
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default(""),
      limit: number2().int().positive().max(200).default(100)
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      total: number2(),
      profiles: array(object({
        id: string2(),
        userId: string2(),
        username: string2(),
        country: string2(),
        language: string2(),
        gender: string2(),
        age: number2(),
        bio: string2(),
        avatarUrl: string2(),
        coins: number2(),
        diamonds: number2(),
        vipUntil: string2().nullable(),
        vipLevel: number2().nullable(),
        isBanned: boolean2(),
        createdAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const term = args.search.trim().replace(/[%_*,()]/g, " ");
        const searchParam = term ? `&or=(username.ilike.*${encodeURIComponent(term)}*,user_id.ilike.*${encodeURIComponent(term)}*)` : "";
        const { rows, total } = await sbGetCounted(`profiles?select=*&order=created_at.desc&limit=${args.limit}${searchParam}`, token);
        const str = (v) => typeof v === "string" ? v : "";
        const num = (v) => typeof v === "number" ? v : 0;
        const profiles = rows.filter((r) => typeof r.id === "string").map((r) => ({
          id: str(r.id),
          userId: str(r.user_id),
          username: str(r.username),
          country: str(r.country),
          language: str(r.language),
          gender: str(r.gender),
          age: num(r.age),
          bio: str(r.bio),
          avatarUrl: str(r.avatar_url),
          coins: num(r.coins),
          diamonds: num(r.diamonds),
          vipUntil: typeof r.vip_until === "string" ? r.vip_until : null,
          vipLevel: typeof r.vip_level === "number" ? r.vip_level : null,
          isBanned: r.is_banned === true,
          createdAt: str(r.created_at)
        }));
        return { state: "ok", message: "", total: total ?? profiles.length, profiles };
      } catch (e) {
        const err = e;
        if (err.status === 404 || err.code === "PGRST205")
          return { state: "missing", message: "The profiles table does not exist yet \u2014 run the setup SQL on the Supabase Live page.", total: 0, profiles: [] };
        if (err.expired)
          return { state: "expired", message: "Session expired", total: 0, profiles: [] };
        if (err.status === 401 || err.status === 403)
          return {
            state: "denied",
            message: args.accessToken ? "Permission denied for profiles \u2014 run the setup SQL on the Supabase Live page." : "User profiles are private in Supabase \u2014 sign in with your admin account to see the real users.",
            total: 0,
            profiles: []
          };
        return {
          state: "error",
          message: sbFriendlyMessage(err.status ?? 0, { code: err.code, message: err.message }),
          total: 0,
          profiles: []
        };
      }
    }
  }),
  supabaseDashboard: defineAction({
    description: "Aggregates the dashboard from the app's live Supabase tables: user/host/call totals, wallet coin balance, host earnings, 7-day purchases, gifts, calls and new users, pending host applications and withdrawals, plus the panel's recent admin log.",
    request: object({
      accessToken: string2().max(4096).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      unavailable: array(string2()),
      stats: object({
        totalUsers: number2(),
        totalCoins: number2(),
        approvedHosts: number2(),
        pendingHosts: number2(),
        onlineHosts: number2(),
        activeCalls: number2(),
        hostEarningsDiamonds: number2(),
        calls7d: number2(),
        callMinutes7d: number2(),
        giftCoins7d: number2().nullable(),
        purchasedCoins7d: number2().nullable(),
        pendingWithdrawals: number2().nullable(),
        pendingWithdrawalDiamonds: number2().nullable()
      }),
      days: array(object({
        day: string2(),
        newUsers: number2(),
        calls: number2(),
        minutes: number2()
      })),
      txDays: array(object({
        day: string2(),
        giftCoins: number2(),
        purchasedCoins: number2()
      })).nullable(),
      pendingHosts: array(object({
        rowId: string2(),
        hostId: string2(),
        name: string2(),
        country: string2(),
        language: string2(),
        createdAt: string2()
      })),
      pendingWithdrawals: array(object({
        id: string2(),
        hostName: string2(),
        amountDiamonds: number2(),
        method: string2(),
        createdAt: string2()
      })),
      recentLog: array(object({
        id: number2(),
        action: string2(),
        detail: string2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx, args) {
      const empty = {
        unavailable: [],
        stats: {
          totalUsers: 0,
          totalCoins: 0,
          approvedHosts: 0,
          pendingHosts: 0,
          onlineHosts: 0,
          activeCalls: 0,
          hostEarningsDiamonds: 0,
          calls7d: 0,
          callMinutes7d: 0,
          giftCoins7d: null,
          purchasedCoins7d: null,
          pendingWithdrawals: null,
          pendingWithdrawalDiamonds: null
        },
        days: [],
        txDays: null,
        pendingHosts: [],
        pendingWithdrawals: [],
        recentLog: []
      };
      const token = args.accessToken || SB_ANON_KEY;
      const str = (v) => typeof v === "string" ? v : "";
      const num = (v) => typeof v === "number" ? v : 0;
      let profiles;
      try {
        profiles = await sbGetAll("profiles?select=id,user_id,username,country,language,coins,diamonds,created_at&order=created_at.desc", token);
      } catch (e) {
        const err = e;
        if (err.expired)
          return { state: "expired", message: "Session expired", ...empty };
        if (err.status === 404 || err.code === "PGRST205")
          return { state: "missing", message: "The profiles table does not exist yet \u2014 run the setup SQL on the Supabase Live page.", ...empty };
        if (err.status === 401 || err.status === 403)
          return {
            state: "denied",
            message: args.accessToken ? "Permission denied for profiles \u2014 run the setup SQL on the Supabase Live page." : "User profiles are private in Supabase \u2014 sign in with your admin account to see the real numbers.",
            ...empty
          };
        return { state: "error", message: sbFriendlyMessage(err.status ?? 0, { code: err.code, message: err.message }), ...empty };
      }
      const unavailable = [];
      const optional = async (table, path) => {
        try {
          return await sbGetAll(path, token);
        } catch {
          unavailable.push(table);
          return null;
        }
      };
      const sinceIso = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
      const totalUsers = await sbCount("profiles?select=id", token).catch(() => null) ?? profiles.length;
      const [hosts2, calls, transactions, withdrawals] = await Promise.all([
        optional("hosts", "hosts?select=*&order=created_at.desc"),
        optional("calls", "calls?select=id,status,duration_seconds,created_at&order=created_at.desc"),
        optional("transactions", `transactions?select=kind,amount_coins,created_at&created_at=gte.${encodeURIComponent(sinceIso)}&order=created_at.desc`),
        optional("withdrawals", "withdrawals?select=*&status=eq.Pending&order=created_at.desc")
      ]);
      const dayKeys = [];
      for (let i = 6;i >= 0; i--) {
        dayKeys.push(new Date(Date.now() - i * 24 * 3600 * 1000).toISOString().slice(0, 10));
      }
      const dayOf = (ts) => {
        const t = new Date(ts).getTime();
        return Number.isNaN(t) ? "" : new Date(t).toISOString().slice(0, 10);
      };
      const days = dayKeys.map((day) => ({ day, newUsers: 0, calls: 0, minutes: 0 }));
      const dayIdx = new Map(dayKeys.map((d, i) => [d, i]));
      for (const p of profiles) {
        const idx = dayIdx.get(dayOf(str(p.created_at)));
        if (idx !== undefined) {
          const row = days[idx];
          if (row)
            row.newUsers += 1;
        }
      }
      const ENDED = ["completed", "ended", "ended_by_admin", "failed", "cancelled"];
      let activeCalls = 0;
      let calls7d = 0;
      let callSeconds7d = 0;
      if (calls) {
        for (const c of calls) {
          const status = str(c.status) || "completed";
          if (!ENDED.includes(status))
            activeCalls += 1;
          const idx = dayIdx.get(dayOf(str(c.created_at)));
          if (idx !== undefined) {
            const row = days[idx];
            if (row) {
              row.calls += 1;
              row.minutes += Math.round(num(c.duration_seconds) / 60);
            }
            calls7d += 1;
            callSeconds7d += num(c.duration_seconds);
          }
        }
      }
      let txDays = null;
      let giftCoins7d = null;
      let purchasedCoins7d = null;
      if (transactions) {
        txDays = dayKeys.map((day) => ({ day, giftCoins: 0, purchasedCoins: 0 }));
        giftCoins7d = 0;
        purchasedCoins7d = 0;
        for (const t of transactions) {
          const kind = str(t.kind);
          const amount = Math.abs(num(t.amount_coins));
          const idx = dayIdx.get(dayOf(str(t.created_at)));
          const row = idx !== undefined ? txDays[idx] : undefined;
          if (kind === "gift_sent") {
            giftCoins7d += amount;
            if (row)
              row.giftCoins += amount;
          } else if (kind === "purchase_coins") {
            purchasedCoins7d += amount;
            if (row)
              row.purchasedCoins += amount;
          }
        }
      }
      const profileById = new Map;
      for (const p of profiles)
        if (typeof p.id === "string")
          profileById.set(p.id, p);
      let approvedHosts = 0;
      let onlineHosts = 0;
      let hostEarningsDiamonds = 0;
      const pendingHostRows = [];
      if (hosts2) {
        for (const h of hosts2) {
          const status = str(h.status);
          if (status === "approved")
            approvedHosts += 1;
          if (h.is_online === true)
            onlineHosts += 1;
          hostEarningsDiamonds += num(h.earnings_diamonds);
          if (status === "pending") {
            const prof = typeof h.profile_id === "string" ? profileById.get(h.profile_id) : undefined;
            pendingHostRows.push({
              rowId: str(h.id),
              hostId: str(h.host_id),
              name: str(prof?.username) || str(h.host_id) || "Host",
              country: str(prof?.country),
              language: str(prof?.language),
              createdAt: str(h.created_at)
            });
          }
        }
      }
      let pendingWithdrawals = null;
      let pendingWithdrawalDiamonds = null;
      const pendingWithdrawalRows = [];
      if (withdrawals) {
        pendingWithdrawals = 0;
        pendingWithdrawalDiamonds = 0;
        const hostByRowId = new Map;
        if (hosts2) {
          for (const h of hosts2)
            if (typeof h.id === "string")
              hostByRowId.set(h.id, h);
        }
        for (const w of withdrawals) {
          if (str(w.status) !== "Pending")
            continue;
          pendingWithdrawals += 1;
          pendingWithdrawalDiamonds += num(w.amount_diamonds);
          const hostRow = typeof w.host_id === "string" ? hostByRowId.get(w.host_id) : undefined;
          const prof = hostRow && typeof hostRow.profile_id === "string" ? profileById.get(hostRow.profile_id) : undefined;
          pendingWithdrawalRows.push({
            id: str(w.id),
            hostName: str(prof?.username) || str(hostRow?.host_id) || "Host",
            amountDiamonds: num(w.amount_diamonds),
            method: str(w.method),
            createdAt: str(w.created_at)
          });
        }
      }
      const db = ctx.db();
      const recentLog = await db.select().from(adminLog).orderBy(desc2(adminLog.id)).limit(10);
      return {
        state: "ok",
        message: "",
        unavailable,
        stats: {
          totalUsers,
          totalCoins: profiles.reduce((s, p) => s + num(p.coins), 0),
          approvedHosts,
          pendingHosts: pendingHostRows.length,
          onlineHosts,
          activeCalls,
          hostEarningsDiamonds,
          calls7d,
          callMinutes7d: Math.round(callSeconds7d / 60),
          giftCoins7d,
          purchasedCoins7d,
          pendingWithdrawals,
          pendingWithdrawalDiamonds
        },
        days,
        txDays,
        pendingHosts: pendingHostRows,
        pendingWithdrawals: pendingWithdrawalRows,
        recentLog: recentLog.map((r) => ({
          id: r.id,
          action: r.action,
          detail: r.detail,
          createdAt: r.createdAt.toISOString()
        }))
      };
    }
  }),
  supabaseSetHostStatus: defineAction({
    description: 'Approves, rejects, suspends or returns to pending one host in the live Supabase hosts table. Approving is gated on video verification: a host whose verification_status is not "verified" is rejected unless the admin passes overrideUnverified, and every override is recorded in the Activity Log.',
    request: object({
      accessToken: string2().min(10).max(4096),
      hostRowId: string2().min(1).max(80),
      status: _enum(["approved", "rejected", "suspended", "pending"]),
      overrideUnverified: boolean2().default(false)
    }),
    response: okResponse,
    async handler(ctx, args) {
      let verificationStatus = "";
      if (args.status === "approved") {
        let hostRows;
        try {
          hostRows = await sbGet(`hosts?id=eq.${encodeURIComponent(args.hostRowId)}&select=id,verification_status`, args.accessToken);
        } catch (e) {
          throw sbReadError(e, "Could not check the host in Supabase");
        }
        const hostRow = hostRows[0];
        if (!hostRow)
          throw new Error("That host was not found in Supabase \u2014 reload the list and try again.");
        verificationStatus = sbStr(hostRow.verification_status) || "none";
        if (verificationStatus !== "verified" && !args.overrideUnverified)
          throw new Error(`This host is not video-verified (verification: ${verificationStatus}). Verify their video on the Hosts page first \u2014 or approve from there with the override option, which is recorded in the Activity Log.`);
      }
      const overrideNote = args.status === "approved" && verificationStatus !== "verified" ? ` \u2014 OVERRIDE: approved without video verification (verification status: ${verificationStatus})` : "";
      const res = await sbFetch(`${SB_URL}/rest/v1/hosts?id=eq.${encodeURIComponent(args.hostRowId)}`, {
        method: "PATCH",
        headers: {
          ...sbHeaders(args.accessToken),
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({ status: args.status })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the host status change", res.status, body);
      }
      const updated = await res.json().catch(() => null);
      if (!Array.isArray(updated) || updated.length === 0)
        throw new Error("Supabase did not update any host \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const row = updated[0];
      const db = ctx.db();
      await log(db, "Host status changed (Supabase)", `host ${typeof row.host_id === "string" ? row.host_id : args.hostRowId} \u2192 ${args.status}${overrideNote}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListHostsLive: defineAction({
    description: "Lists the app's real hosts from the live Supabase hosts table, joined with their profiles (name, display ID, country) and call-rate tiers. Hosts linked to seed profiles (display ID starting with host-) are excluded \u2014 only hosts of real app users are returned.",
    request: object({
      accessToken: string2().max(4096).default(""),
      status: _enum(["all", "pending", "approved", "suspended", "rejected"]).default("all")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      totalHosts: number2(),
      hosts: array(object({
        rowId: string2(),
        hostId: string2(),
        profileId: string2(),
        name: string2(),
        displayId: string2(),
        country: string2(),
        language: string2(),
        status: string2(),
        rateTier: string2(),
        ratePerMinute: number2().nullable(),
        isOnline: boolean2(),
        totalMinutes: number2(),
        totalCalls: number2().nullable(),
        totalGifts: number2(),
        earningsDiamonds: number2(),
        verificationVideoUrl: string2(),
        verificationStatus: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      let hostRows;
      try {
        const statusQs = args.status === "all" ? "" : `&status=eq.${encodeURIComponent(args.status)}`;
        const counted = await sbGetCounted(`hosts?select=*&order=created_at.desc&limit=1000${statusQs}`, token);
        hostRows = counted.rows;
        if (hostRows.length >= 1000) {
          hostRows = await sbGetAll(`hosts?select=*&order=created_at.desc${statusQs}`, token);
        }
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "hosts"), totalHosts: 0, hosts: [] };
      }
      let profileRows;
      try {
        profileRows = await sbGetByIds("profiles", "id,user_id,username,country,language", "id", hostRows.map((h) => sbStr(h.profile_id)), token);
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "profiles"), totalHosts: 0, hosts: [] };
      }
      const rateRows = await sbGet("call_rates?select=id,coins_per_minute&limit=100", token).catch(() => null);
      const rateByTier = new Map;
      if (rateRows)
        for (const r of rateRows)
          rateByTier.set(sbStr(r.id), sbNum(r.coins_per_minute));
      const callRows = await sbGetAll("calls?select=host_id&order=created_at.desc", token).catch(() => null);
      const callsByKey = new Map;
      if (callRows) {
        for (const r of callRows) {
          const k = sbStr(r.host_id);
          if (k)
            callsByKey.set(k, (callsByKey.get(k) ?? 0) + 1);
        }
      }
      const profileById = new Map(profileRows.map((p) => [sbStr(p.id), p]));
      const hosts2 = hostRows.map((h) => {
        const profileId = sbStr(h.profile_id);
        const profile = profileById.get(profileId);
        const displayId = profile ? sbStr(profile.user_id) : "";
        const hostId = sbStr(h.host_id);
        let totalCalls = null;
        if (callRows !== null) {
          totalCalls = 0;
          for (const key of new Set([hostId, profileId].filter(Boolean))) {
            totalCalls += callsByKey.get(key) ?? 0;
          }
        }
        return {
          rowId: sbStr(h.id),
          hostId,
          profileId,
          name: profile ? sbStr(profile.username) : "",
          displayId,
          country: profile ? sbStr(profile.country) : "",
          language: profile ? sbStr(profile.language) : "",
          status: sbStr(h.status) || "pending",
          rateTier: sbStr(h.rate_tier),
          ratePerMinute: rateByTier.get(sbStr(h.rate_tier)) ?? null,
          isOnline: h.is_online === true,
          totalMinutes: sbNum(h.total_minutes),
          totalCalls,
          totalGifts: sbNum(h.total_gifts),
          earningsDiamonds: sbNum(h.earnings_diamonds),
          verificationVideoUrl: sbStr(h.verification_video_url),
          verificationStatus: sbStr(h.verification_status) || "none",
          hasRealProfile: !!profile && !displayId.startsWith("host-")
        };
      }).filter((h) => h.hasRealProfile).map(({ hasRealProfile: _drop, ...h }) => h);
      return {
        state: "ok",
        message: "",
        totalHosts: hosts2.length,
        hosts: hosts2
      };
    }
  }),
  supabaseSetHostVerification: defineAction({
    description: "Marks one host's verification video as verified or rejected in the live Supabase hosts table (verification_status). Owner-only: the caller's Supabase token is verified as the panel owner before anything is written \u2014 a database trigger also allows only the owner to set these values.",
    request: object({
      accessToken: string2().min(10).max(4096),
      hostRowId: string2().trim().min(1).max(80),
      verificationStatus: _enum(["verified", "rejected"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const updated = await sbPatch(`hosts?id=eq.${encodeURIComponent(args.hostRowId)}`, args.accessToken, { verification_status: args.verificationStatus });
      if (updated.length === 0)
        throw new Error("No host was updated \u2014 it may not exist, or the write is blocked by permissions.");
      const db = ctx.db();
      await log(db, "Host video verification (live app)", `host row ${args.hostRowId} \u2192 ${args.verificationStatus}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListVerificationLinks: defineAction({
    description: "Lists link-based host verification links from the live Supabase verification_links table, newest first, with the exact total and the pending / recorded / verified counts for the stat cards. Owner session required.",
    request: object({
      accessToken: string2().max(4096).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      totalLinks: number2(),
      pendingCount: number2(),
      recordedCount: number2(),
      verifiedCount: number2(),
      links: array(verificationLinkRow)
    }),
    async handler(_ctx, args) {
      try {
        await requireSbOwner(args.accessToken);
      } catch {
        return {
          state: "expired",
          message: SESSION_ENDED_MESSAGE,
          totalLinks: 0,
          pendingCount: 0,
          recordedCount: 0,
          verifiedCount: 0,
          links: []
        };
      }
      const token = args.accessToken;
      let rows;
      let total;
      try {
        const counted = await sbGetCounted("verification_links?select=*&order=created_at.desc&limit=500", token);
        rows = counted.rows;
        total = counted.total;
      } catch (e) {
        const s = sbReadState(e, true, "verification_links");
        return {
          ...s,
          totalLinks: 0,
          pendingCount: 0,
          recordedCount: 0,
          verifiedCount: 0,
          links: []
        };
      }
      const countFor = async (status) => await sbCount(`verification_links?select=id&status=eq.${status}`, token).catch(() => null) ?? rows.filter((r) => sbStr(r.status) === status).length;
      const pendingCount = await countFor("pending");
      const recordedCount = await countFor("recorded");
      const verifiedCount = await countFor("verified");
      return {
        state: "ok",
        message: "",
        totalLinks: total ?? rows.length,
        pendingCount,
        recordedCount,
        verifiedCount,
        links: rows.map(mapVerificationLink)
      };
    }
  }),
  supabaseCreateVerificationLink: defineAction({
    description: "Generates a new verification link for one host in the live Supabase verification_links table: looks the host up by their 8-digit Livo ID (profiles.user_id, then the hosts row joined via profile_id \u2014 no host application, no link), mints an unguessable 32-hex token expiring in 7 days, and returns the created row with the full link to send the host. Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      hostUserId: string2().trim().regex(/^\d{8}$/, "The Livo ID must be exactly 8 digits, numbers only")
    }),
    response: createdVerificationLinkResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      let profile;
      let hostRows = [];
      try {
        const profiles = await sbGet(`profiles?user_id=eq.${encodeURIComponent(args.hostUserId)}&select=id,user_id,username`, args.accessToken);
        profile = profiles[0];
        if (profile) {
          hostRows = await sbGet(`hosts?profile_id=eq.${encodeURIComponent(sbStr(profile.id))}&select=id,host_id`, args.accessToken);
        }
      } catch (e) {
        throw sbReadError(e, "Could not check the app data in Supabase");
      }
      if (!profile)
        throw new Error(`No Livo user has the ID ${args.hostUserId} \u2014 check the number and try again.`);
      if (hostRows.length === 0)
        throw new Error("No host application for this Livo ID");
      const hostName = sbStr(profile.username);
      const saved = await sbPost("verification_links", args.accessToken, {
        token: newVerificationToken(),
        host_user_id: args.hostUserId,
        host_name: hostName,
        status: "pending",
        expires_at: verificationExpiryFromNow()
      });
      const row = saved[0];
      if (!row)
        throw new Error("Supabase did not create the verification link \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "Verification link created (live app)", `${hostName || "Host"} (ID ${args.hostUserId}) \u2014 link expires in 7 days`);
      ctx.invalidateQueries();
      return { ok: true, link: mapVerificationLink(row) };
    }
  }),
  supabaseUpdateVerificationLink: defineAction({
    description: "Edits one verification link in the live Supabase verification_links table: sets a new expiry date (must be in the future) and revokes or un-revokes the link (status pending / revoked). Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      linkId: string2().trim().min(1).max(80),
      expiresAt: string2().trim().min(1).max(64),
      status: _enum(["pending", "revoked"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const expiry = new Date(args.expiresAt);
      if (Number.isNaN(expiry.getTime()))
        throw new Error("That expiry date is not a valid date \u2014 pick a date and try again.");
      if (expiry.getTime() <= Date.now())
        throw new Error("The expiry date must be in the future \u2014 pick a later date.");
      const updated = await sbPatch(`verification_links?id=eq.${encodeURIComponent(args.linkId)}`, args.accessToken, { expires_at: expiry.toISOString(), status: args.status });
      if (updated.length === 0)
        throw new Error("Supabase did not update any verification link \u2014 it may already be gone, or the write is blocked by permissions.");
      const row = updated[0] ?? {};
      const db = ctx.db();
      await log(db, "Verification link edited (live app)", `${sbStr(row.host_name) || "Host"} (ID ${sbStr(row.host_user_id) || "\u2014"}) \u2014 status ${args.status}, expires ${expiry.toISOString().slice(0, 10)}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseRegenerateVerificationLink: defineAction({
    description: "Regenerates one verification link in the live Supabase verification_links table: a fresh unguessable 32-hex token (the old link stops working), status back to pending, any recorded video cleared, and a fresh 7-day expiry. Returns the updated row with the new full link. Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      linkId: string2().trim().min(1).max(80)
    }),
    response: createdVerificationLinkResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const updated = await sbPatch(`verification_links?id=eq.${encodeURIComponent(args.linkId)}`, args.accessToken, {
        token: newVerificationToken(),
        status: "pending",
        video_url: null,
        recorded_at: null,
        expires_at: verificationExpiryFromNow()
      });
      if (updated.length === 0)
        throw new Error("Supabase did not update any verification link \u2014 it may already be gone, or the write is blocked by permissions.");
      const row = updated[0];
      const db = ctx.db();
      await log(db, "Verification link regenerated (live app)", `${sbStr(row.host_name) || "Host"} (ID ${sbStr(row.host_user_id) || "\u2014"}) \u2014 new link, expires in 7 days`);
      ctx.invalidateQueries();
      return { ok: true, link: mapVerificationLink(row) };
    }
  }),
  supabaseDeleteVerificationLink: defineAction({
    description: "Deletes one verification link from the live Supabase verification_links table \u2014 a deleted link stops working immediately. Owner session required; the deletion is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      linkId: string2().trim().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const deleted = await sbDelete(`verification_links?id=eq.${encodeURIComponent(args.linkId)}`, args.accessToken);
      if (deleted.length === 0)
        throw new Error("Supabase did not delete any verification link \u2014 it may already be gone, or the delete is blocked by permissions.");
      const gone = deleted[0] ?? {};
      const db = ctx.db();
      await log(db, "Verification link deleted (live app)", `${sbStr(gone.host_name) || "Host"} (ID ${sbStr(gone.host_user_id) || "\u2014"}) \u2014 link removed, status was ${sbStr(gone.status) || "\u2014"}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseVerifyLinkVideo: defineAction({
    description: "Reviews the video a host recorded through one verification link: only a link in 'recorded' status can be judged. Sets the host's verification_status in the live Supabase hosts table (the same owner-only path as the Hosts page video verification) and then moves the link itself to verified / rejected. Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      linkId: string2().trim().min(1).max(80),
      verificationStatus: _enum(["verified", "rejected"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      let linkRows;
      try {
        linkRows = await sbGet(`verification_links?id=eq.${encodeURIComponent(args.linkId)}&select=*`, args.accessToken);
      } catch (e) {
        throw sbReadError(e, "Could not read the verification link in Supabase");
      }
      const link = linkRows[0];
      if (!link)
        throw new Error("That verification link was not found \u2014 reload the list and try again.");
      if (sbStr(link.status) !== "recorded")
        throw new Error("This link has no recorded video waiting for review \u2014 only a link the host has recorded through can be verified or rejected.");
      const hostUserId = sbStr(link.host_user_id);
      let hostRowId = "";
      try {
        const profiles = await sbGet(`profiles?user_id=eq.${encodeURIComponent(hostUserId)}&select=id`, args.accessToken);
        const profile = profiles[0];
        if (profile) {
          const hostRows = await sbGet(`hosts?profile_id=eq.${encodeURIComponent(sbStr(profile.id))}&select=id`, args.accessToken);
          hostRowId = sbStr(hostRows[0]?.id);
        }
      } catch (e) {
        throw sbReadError(e, "Could not find the host in Supabase");
      }
      if (!hostRowId)
        throw new Error("No host application for this Livo ID");
      const hostUpdated = await sbPatch(`hosts?id=eq.${encodeURIComponent(hostRowId)}`, args.accessToken, { verification_status: args.verificationStatus });
      if (hostUpdated.length === 0)
        throw new Error("No host was updated \u2014 it may not exist, or the write is blocked by permissions.");
      const linkUpdated = await sbPatch(`verification_links?id=eq.${encodeURIComponent(args.linkId)}`, args.accessToken, { status: args.verificationStatus });
      if (linkUpdated.length === 0)
        throw new Error("The host was updated, but the verification link could not be marked \u2014 reload the list and check its status.");
      const db = ctx.db();
      await log(db, "Link video verification (live app)", `${sbStr(link.host_name) || "Host"} (ID ${hostUserId}) \u2192 ${args.verificationStatus}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseStartVerification: defineAction({
    description: "Starts one pending verification link's recording from the panel: calls the owner-only request_verification_start RPC in the live Supabase project, which flags the link so the host's waiting page shows its start notification and asks the host for camera permission. Returns a readable error when the link is invalid, no longer pending, or expired. Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      token: string2().trim().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      let linkRows;
      try {
        linkRows = await sbGet(`verification_links?token=eq.${encodeURIComponent(args.token)}&select=id,host_user_id,host_name,status,expires_at`, args.accessToken);
      } catch (e) {
        throw sbReadError(e, "Could not read the verification link in Supabase");
      }
      const link = linkRows[0];
      if (!link)
        throw new Error("That verification link is no longer valid \u2014 reload the list and try again.");
      if (sbStr(link.status) !== "pending")
        throw new Error("This link is not waiting for verification anymore \u2014 only a pending link can be started.");
      const expiresAt = sbStr(link.expires_at);
      if (expiresAt && new Date(expiresAt).getTime() <= Date.now())
        throw new Error("This verification link has expired \u2014 generate a new link for the host.");
      const startError = (code) => {
        if (code === "not_pending")
          return new Error("This link is not waiting for verification anymore \u2014 only a pending link can be started.");
        if (code === "expired")
          return new Error("This verification link has expired \u2014 generate a new link for the host.");
        return new Error("That verification link is no longer valid \u2014 reload the list and try again.");
      };
      let result;
      try {
        result = await sbRpc("request_verification_start", args.accessToken, {
          p_token: args.token
        });
      } catch (e) {
        const msg = e instanceof Error ? e.message : "";
        if (/not_pending/i.test(msg))
          throw startError("not_pending");
        if (/expired/i.test(msg))
          throw startError("expired");
        if (/invalid/i.test(msg))
          throw startError("invalid");
        throw e;
      }
      const row = result[0];
      if (row && !sbBool(row.ok, false)) {
        throw startError(sbStr(row.error) || sbStr(row.reason) || "invalid");
      }
      const db = ctx.db();
      await log(db, "Verification start requested (live app)", `${sbStr(link.host_name) || "Host"} (ID ${sbStr(link.host_user_id) || "\u2014"}) \u2014 start sent to the host's page`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseNotifyHost: defineAction({
    description: "Sends a push notification to the host of one pending verification link by POSTing to the VPS push sender (panel.13-140-253-247.sslip.io/verify/notify) with the owner's access token as the only credential \u2014 the sender re-verifies ownership server-side before pushing. Push only reaches hosts who granted notification permission on the waiting page (a stored push subscription); the sender's verdict (ok + sent count, or a readable error such as no_subscriptions) is returned as-is. Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      token: string2().trim().min(1).max(80),
      kind: _enum(["start", "reminder"]).default("reminder")
    }),
    response: notifyHostResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      let linkRows;
      try {
        linkRows = await sbGet(`verification_links?token=eq.${encodeURIComponent(args.token)}&select=id,host_user_id,host_name,status`, args.accessToken);
      } catch (e) {
        throw sbReadError(e, "Could not read the verification link in Supabase");
      }
      const link = linkRows[0];
      if (!link)
        return {
          ok: false,
          sent: 0,
          error: "That verification link is no longer valid \u2014 reload the list and try again."
        };
      const notifyError = (code) => {
        switch (code) {
          case "not_owner":
            return "Only the panel owner can send a push notification.";
          case "no_subscriptions":
            return "This host has not allowed notifications \u2014 no push can reach them. The host needs to open the link and allow notifications first.";
          case "push_unavailable":
            return "Push notifications are not available on the server right now \u2014 try again later.";
          case "not_pending":
            return "This link is not waiting for verification anymore \u2014 only a pending link can be notified.";
          case "invalid":
            return "That verification link is no longer valid \u2014 reload the list and try again.";
          default:
            return "The push could not be sent \u2014 try again.";
        }
      };
      let res;
      try {
        res = await fetch("https://panel.13-140-253-247.sslip.io/verify/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token: args.token,
            accessToken: args.accessToken,
            kind: args.kind
          }),
          signal: AbortSignal.timeout(30000)
        });
      } catch {
        return {
          ok: false,
          sent: 0,
          error: "The push server could not be reached \u2014 try again in a moment."
        };
      }
      const body = await res.json().catch(() => null);
      if (!body || body.ok !== true) {
        const code = typeof body?.error === "string" ? body.error : "";
        return { ok: false, sent: 0, error: notifyError(code) };
      }
      const sent = typeof body.sent === "number" && Number.isFinite(body.sent) ? body.sent : 0;
      const db = ctx.db();
      await log(db, "Verification push sent (live app)", `${sbStr(link.host_name) || "Host"} (ID ${sbStr(link.host_user_id) || "\u2014"}) \u2014 ${args.kind} push delivered to ${sent} device${sent === 1 ? "" : "s"}`);
      ctx.invalidateQueries();
      return { ok: true, sent, error: "" };
    }
  }),
  supabaseGetVerificationPageContent: defineAction({
    description: "Reads the verification page content document (every text, image and the theme on the public host verification page) from the live Supabase verification_page_content table, row 'default'. When no row exists, returns the shipped defaults so the editor always has a document to show; older stored shapes are upgraded on read (plain-string steps become step objects, missing image/theme fields take the defaults). Owner session required.",
    request: object({
      accessToken: string2().max(4096).default("")
    }),
    response: verificationPageContentResponse,
    async handler(_ctx, args) {
      try {
        await requireSbOwner(args.accessToken);
      } catch {
        return {
          state: "expired",
          message: SESSION_ENDED_MESSAGE,
          content: VERIFICATION_PAGE_CONTENT_DEFAULTS
        };
      }
      try {
        return {
          state: "ok",
          message: "",
          content: await readStoredVerificationPageContent(args.accessToken)
        };
      } catch (e) {
        return {
          ...sbReadState(e, true, "verification_page_content"),
          content: VERIFICATION_PAGE_CONTENT_DEFAULTS
        };
      }
    }
  }),
  supabaseUploadVerificationImage: defineAction({
    description: "Uploads one image for the public verification page (header image or a step image) to the public Supabase verification-assets storage bucket with the owner's token and returns its public URL. Images only (JPG, PNG, WebP or GIF by file extension), at most 5 MB. Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      fileName: string2().trim().min(1).max(200),
      mimeType: string2().trim().min(1).max(100),
      dataBase64: string2().min(1).max(7500000),
      kind: _enum(["header", "step"])
    }),
    response: uploadAnimResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      if (!args.mimeType.startsWith("image/"))
        throw new Error("That file is not an image \u2014 pick a JPG, PNG, WebP or GIF image.");
      const ext = args.fileName.split(".").pop()?.toLowerCase() ?? "";
      if (!["jpg", "jpeg", "png", "webp", "gif"].includes(ext))
        throw new Error("That image type can't be used \u2014 pick a JPG, PNG, WebP or GIF image.");
      const bytes = Buffer.from(args.dataBase64, "base64");
      if (bytes.length === 0)
        throw new Error("The image arrived empty \u2014 pick the file again.");
      if (bytes.length > 5 * 1024 * 1024)
        throw new Error("That image is too big \u2014 keep it under 5 MB.");
      const folder = args.kind === "header" ? "header" : "steps";
      const path = `${folder}/${crypto.randomUUID()}.${ext}`;
      const res = await fetch(`${SB_URL}/storage/v1/object/${VERIFICATION_ASSETS_BUCKET}/${path}`, {
        method: "POST",
        headers: {
          apikey: SB_ANON_KEY,
          Authorization: `Bearer ${args.accessToken}`,
          "Content-Type": args.mimeType,
          "x-upsert": "false"
        },
        body: new Uint8Array(bytes),
        signal: AbortSignal.timeout(60000)
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const msg = body?.message ?? body?.error ?? `HTTP ${res.status}`;
        if (/expired/i.test(msg))
          throw new Error(SESSION_ENDED_MESSAGE);
        if (/bucket not found/i.test(msg))
          throw new Error("Verification page images are not set up yet \u2014 the verification-assets storage bucket does not exist in Supabase.");
        throw new Error(sbFriendlyMessage(res.status, body));
      }
      const db = ctx.db();
      await log(db, "Verification page image uploaded (live app)", `${args.kind} image \u2014 ${args.fileName} (${Math.round(bytes.length / 1024)} KB)`);
      ctx.invalidateQueries();
      return {
        ok: true,
        url: `${VERIFICATION_ASSETS_PUBLIC_PREFIX}${path}`,
        path
      };
    }
  }),
  supabaseSaveVerificationPageContent: defineAction({
    description: "Saves the whole verification page content document (every text, image and the theme on the public host verification page) to the live Supabase verification_page_content table, upserting the 'default' row and stamping updated_at. Texts are capped at 500 chars, steps must be 1\u201310 non-blank entries, images must be verification-assets URLs, and the theme must be a preset or one of the document's custom themes. After a successful save, images the old document referenced that the new one no longer uses are deleted from storage (best effort \u2014 a failed cleanup is logged, never fails the save). Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      content: verificationPageContentInput
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const knownThemeIds = new Set([
        ...VERIFICATION_PRESET_THEME_IDS,
        ...args.content.customThemes.map((t) => t.id)
      ]);
      if (!knownThemeIds.has(args.content.themeId))
        throw new Error("The selected theme is not one of the listed themes \u2014 pick a theme from the list and save again.");
      const previous = await readStoredVerificationPageContent(args.accessToken).catch(() => null);
      const saved = await sbPost("verification_page_content", args.accessToken, {
        id: "default",
        content: args.content,
        updated_at: new Date().toISOString()
      }, { Prefer: "resolution=merge-duplicates,return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the verification page content \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "Verification page content saved (live app)", `Title "${args.content.title}" \u2014 ${args.content.steps.length} steps, theme ${args.content.themeId}`);
      if (previous) {
        const stillUsed = new Set(verificationImageUrlsOf(args.content));
        const orphans = verificationImageUrlsOf(previous).filter((u) => !stillUsed.has(u));
        if (orphans.length > 0) {
          const failed = await deleteVerificationAssetUrls(orphans, args.accessToken);
          if (failed.length > 0)
            await log(db, "Verification page image cleanup incomplete (live app)", `Could not delete ${failed.length} replaced image file(s) from storage: ${failed.join(", ")}`).catch(() => {
              return;
            });
        }
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseResetVerificationPageContent: defineAction({
    description: "Resets the verification page content to the shipped defaults (texts, no images, classic light theme, no custom themes) by deleting the 'default' row from the live Supabase verification_page_content table, and deletes the images the stored document referenced from the verification-assets bucket (best effort \u2014 a failed cleanup is logged, never fails the reset). Returns the default document so the editor form refreshes to it. Owner session required; recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096)
    }),
    response: verificationPageContentResetResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const previous = await readStoredVerificationPageContent(args.accessToken).catch(() => null);
      await sbDelete("verification_page_content?id=eq.default", args.accessToken);
      const db = ctx.db();
      await log(db, "Verification page content reset to defaults (live app)", "Custom texts, images and themes removed \u2014 the shipped defaults apply again");
      if (previous) {
        const orphanUrls = verificationImageUrlsOf(previous);
        if (orphanUrls.length > 0) {
          const failed = await deleteVerificationAssetUrls(orphanUrls, args.accessToken);
          if (failed.length > 0)
            await log(db, "Verification page image cleanup incomplete (live app)", `Reset could not delete ${failed.length} image file(s) from storage: ${failed.join(", ")}`).catch(() => {
              return;
            });
        }
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        content: VERIFICATION_PAGE_CONTENT_DEFAULTS
      };
    }
  }),
  supabaseAddHost: defineAction({
    description: "Makes an existing app user a host: creates a row in the live Supabase hosts table for the chosen profile, with a rate tier and an initial status (pending or approved). Rejects seed profiles and users who already have a host row. A new host has no verified verification video, so creating one as approved is rejected unless the admin passes overrideUnverified; every override is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().trim().min(1).max(80),
      rateTier: _enum(["tier1", "tier2", "tier3", "tier4", "tier5"]),
      status: _enum(["pending", "approved"]),
      overrideUnverified: boolean2().default(false)
    }),
    response: okResponse,
    async handler(ctx, args) {
      let profile;
      let existing = [];
      let clash = [];
      const hostId = `u-${args.profileId.replace(/-/g, "").slice(0, 12)}`;
      try {
        const profiles = await sbGet(`profiles?id=eq.${encodeURIComponent(args.profileId)}&select=id,user_id,username`, args.accessToken);
        profile = profiles[0];
        if (profile) {
          existing = await sbGet(`hosts?profile_id=eq.${encodeURIComponent(args.profileId)}&select=id,host_id,status`, args.accessToken);
          clash = await sbGet(`hosts?host_id=eq.${encodeURIComponent(hostId)}&select=id,profile_id`, args.accessToken);
        }
      } catch (e) {
        const err = e;
        if (err.expired)
          throw new Error("Your Supabase session has ended. Sign in again on the Users page, then try again.");
        throw sbReadError(e, "Could not check the app data in Supabase");
      }
      if (!profile)
        throw new Error("That user no longer exists in the app \u2014 refresh the list and pick another user.");
      const displayId = sbStr(profile.user_id);
      if (displayId.startsWith("host-"))
        throw new Error("That is a seed profile, not a real app user \u2014 pick a real user.");
      const first = existing[0];
      if (first)
        throw new Error(`This user is already a host (status: ${sbStr(first.status) || "unknown"}) \u2014 they keep that host row.`);
      if (clash.some((r) => sbStr(r.profile_id) !== args.profileId))
        throw new Error("A host ID clash was found for this user \u2014 check the hosts table in Supabase.");
      if (args.status === "approved" && !args.overrideUnverified)
        throw new Error("A new host has no verified verification video, so they cannot start as approved. Create them as pending \u2014 or tick the override option in the Add host form; overrides are recorded in the Activity Log.");
      const saved = await sbPost("hosts", args.accessToken, {
        profile_id: args.profileId,
        host_id: hostId,
        status: args.status,
        rate_tier: args.rateTier
      });
      if (saved.length === 0)
        throw new Error("Supabase did not create the host \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Host added (live app)", `${sbStr(profile.username) || "User"} (ID ${displayId}) \u2192 ${args.status}, ${args.rateTier}${args.status === "approved" && args.overrideUnverified ? " \u2014 OVERRIDE: created approved without video verification" : ""}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseRemoveHost: defineAction({
    description: "Removes one host from the live Supabase hosts table permanently. The user's profile stays \u2014 they simply stop being a host.",
    request: object({
      accessToken: string2().min(10).max(4096),
      hostRowId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const res = await sbFetch(`${SB_URL}/rest/v1/hosts?id=eq.${encodeURIComponent(args.hostRowId)}`, {
        method: "DELETE",
        headers: { ...sbHeaders(args.accessToken), Prefer: "return=representation" }
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the host removal", res.status, body);
      }
      const deleted = await res.json().catch(() => null);
      if (!Array.isArray(deleted) || deleted.length === 0)
        throw new Error("Supabase did not remove any host \u2014 it may already be gone, or the write is blocked by permissions.");
      const row = deleted[0];
      const db = ctx.db();
      await log(db, "Host removed (live app)", `host ${sbStr(row.host_id) || args.hostRowId}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseSetHostRateTier: defineAction({
    description: "Changes one host's call-rate tier in the live Supabase hosts table (the tier's coins-per-minute price comes from the call_rates table).",
    request: object({
      accessToken: string2().min(10).max(4096),
      hostRowId: string2().min(1).max(80),
      rateTier: _enum(["tier1", "tier2", "tier3", "tier4", "tier5"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      const updated = await sbPatch(`hosts?id=eq.${encodeURIComponent(args.hostRowId)}`, args.accessToken, { rate_tier: args.rateTier });
      if (updated.length === 0)
        throw new Error("Supabase did not update any host \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Host rate changed (live app)", `host row ${args.hostRowId} \u2192 ${args.rateTier}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListAgents: defineAction({
    description: "Lists the app's real coin agents from the live Supabase agents table, with bought/sold coin totals computed from agent_transactions and the linked app user's display ID resolved from profiles.",
    request: object({
      accessToken: string2().max(4096).default(""),
      status: _enum(["all", "pending", "approved", "suspended"]).default("all")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      agents: array(object({
        id: string2(),
        agentId: string2(),
        name: string2(),
        phone: string2(),
        status: string2(),
        isListed: boolean2(),
        walletCoins: number2(),
        rateCoinsPerUsd: number2(),
        commissionPct: number2(),
        profileId: string2().nullable(),
        profileDisplayId: string2().nullable(),
        totalBoughtCoins: number2(),
        totalSoldCoins: number2(),
        createdAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      try {
        const rows = await sbGetAll("agents?select=*&order=created_at.desc", token);
        const txRows = await sbGetAll("agent_transactions?select=agent_id,kind,coins&order=created_at.desc", token);
        const bought = new Map;
        const sold = new Map;
        for (const t of txRows) {
          const id = sbStr(t.agent_id);
          if (!id)
            continue;
          if (t.kind === "topup")
            bought.set(id, (bought.get(id) ?? 0) + sbNum(t.coins));
          if (t.kind === "recharge")
            sold.set(id, (sold.get(id) ?? 0) + sbNum(t.coins));
        }
        const profileIds = [...new Set(rows.map((r) => sbStr(r.profile_id)).filter(Boolean))];
        const displayByProfile = new Map;
        if (profileIds.length > 0) {
          const profs = await sbGet(`profiles?id=in.(${profileIds.map((id) => encodeURIComponent(id)).join(",")})&select=id,user_id`, token).catch(() => null);
          if (profs)
            for (const p of profs)
              displayByProfile.set(sbStr(p.id), sbStr(p.user_id));
        }
        const agents = rows.map((r) => {
          const agentId = sbStr(r.agent_id);
          const profileId = sbStr(r.profile_id);
          return {
            id: sbStr(r.id),
            agentId,
            name: sbStr(r.name),
            phone: sbStr(r.phone),
            status: sbStr(r.status) || "pending",
            isListed: sbBool(r.is_listed, true),
            walletCoins: sbNum(r.wallet_coins),
            rateCoinsPerUsd: sbNum(r.rate_coins_per_usd),
            commissionPct: sbNum(r.commission_pct),
            profileId: profileId || null,
            profileDisplayId: profileId ? displayByProfile.get(profileId) ?? null : null,
            totalBoughtCoins: bought.get(agentId) ?? 0,
            totalSoldCoins: sold.get(agentId) ?? 0,
            createdAt: sbStr(r.created_at)
          };
        }).filter((a) => args.status === "all" || a.status === args.status);
        return { state: "ok", message: "", agents };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "agents"), agents: [] };
      }
    }
  }),
  supabaseListAgentTransactions: defineAction({
    description: "Lists coin-agent transactions (wallet sales from the owner and user recharges by agents) from the live Supabase agent_transactions table, newest first, optionally for one agent.",
    request: object({
      accessToken: string2().max(4096).default(""),
      agentId: string2().trim().max(40).default(""),
      limit: number2().int().positive().max(500).default(300)
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      total: number2(),
      transactions: array(object({
        id: string2(),
        agentId: string2(),
        agentName: string2(),
        kind: string2(),
        userId: string2().nullable(),
        username: string2().nullable(),
        coins: number2(),
        paidUsd: string2(),
        method: string2(),
        commissionUsd: string2(),
        createdAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      const money = (v) => typeof v === "number" ? String(v) : sbStr(v);
      try {
        const filter = args.agentId ? `&agent_id=eq.${encodeURIComponent(args.agentId)}` : "";
        const { rows, total } = await sbGetCounted(`agent_transactions?select=*&order=created_at.desc&limit=${args.limit}${filter}`, token);
        return {
          state: "ok",
          message: "",
          total: total ?? rows.length,
          transactions: rows.map((r) => ({
            id: sbStr(r.id),
            agentId: sbStr(r.agent_id),
            agentName: sbStr(r.agent_name),
            kind: sbStr(r.kind),
            userId: typeof r.user_id === "string" ? r.user_id : null,
            username: typeof r.username === "string" ? r.username : null,
            coins: sbNum(r.coins),
            paidUsd: money(r.paid_usd),
            method: sbStr(r.method),
            commissionUsd: money(r.commission_usd),
            createdAt: sbStr(r.created_at)
          }))
        };
      } catch (e) {
        return { ...sbReadState(e, !!args.accessToken, "agent_transactions"), total: 0, transactions: [] };
      }
    }
  }),
  supabaseLookupAgentUser: defineAction({
    description: "Finds app users to link to a coin agent: exact match on the profiles display ID (user_id) first, then a name search. Returns the auth UID, display ID and username for up to 10 real users (seed profiles excluded).",
    request: object({
      accessToken: string2().min(10).max(4096),
      query: string2().trim().min(1).max(80)
    }),
    response: object({
      users: array(object({ authUid: string2(), displayId: string2(), username: string2() }))
    }),
    async handler(_ctx, args) {
      let rows;
      try {
        rows = await sbGet(`profiles?user_id=eq.${encodeURIComponent(args.query)}&select=id,user_id,username&limit=10`, args.accessToken);
        if (rows.length === 0) {
          rows = await sbGet(`profiles?username=ilike.*${encodeURIComponent(args.query)}*&select=id,user_id,username&limit=10`, args.accessToken);
        }
      } catch (e) {
        const err = e;
        if (err.expired)
          throw new Error("Your Supabase session has ended. Sign in again, then search again.");
        throw sbReadError(e, "Could not search the app's users in Supabase");
      }
      return {
        users: rows.map((r) => ({
          authUid: sbStr(r.id),
          displayId: sbStr(r.user_id),
          username: sbStr(r.username)
        })).filter((u) => u.authUid && !u.displayId.startsWith("host-")).slice(0, 10)
      };
    }
  }),
  supabaseCreateAgent: defineAction({
    description: "Creates a coin agent in the live Supabase agents table, linked to an existing app user (profile_id). The user must exist, must not already be an agent, and the agent login ID must be free. New agents start pending; there is no portal password \u2014 the agent signs in to the app's Agent Portal with their own Livo account.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().trim().min(1).max(80),
      agentId: string2().trim().min(3).max(40),
      name: string2().trim().min(1).max(60),
      phone: string2().trim().max(30).default(""),
      rateCoinsPerUsd: number2().int().positive().max(1e7),
      commissionPct: number2().int().min(0).max(100)
    }),
    response: okResponse,
    async handler(ctx, args) {
      let profile;
      let byProfile = [];
      let byAgentId = [];
      try {
        const profiles = await sbGet(`profiles?id=eq.${encodeURIComponent(args.profileId)}&select=id,user_id,username`, args.accessToken);
        profile = profiles[0];
        if (profile) {
          byProfile = await sbGet(`agents?profile_id=eq.${encodeURIComponent(args.profileId)}&select=id,agent_id`, args.accessToken);
          byAgentId = await sbGet(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}&select=id`, args.accessToken);
        }
      } catch (e) {
        const err = e;
        if (err.expired)
          throw new Error("Your Supabase session has ended. Sign in again, then try again.");
        throw sbReadError(e, "Could not check the app data in Supabase");
      }
      if (!profile)
        throw new Error("No app user with that ID \u2014 search again and pick a real user.");
      if (sbStr(profile.user_id).startsWith("host-"))
        throw new Error("That is a seed profile, not a real app user \u2014 pick a real user.");
      if (byProfile.length > 0)
        throw new Error("That user is already an agent.");
      if (byAgentId.length > 0)
        throw new Error("Agent ID already taken \u2014 pick a different login ID.");
      const saved = await sbPost("agents", args.accessToken, {
        agent_id: args.agentId,
        name: args.name,
        phone: args.phone,
        status: "pending",
        wallet_coins: 0,
        rate_coins_per_usd: args.rateCoinsPerUsd,
        commission_pct: args.commissionPct,
        profile_id: args.profileId
      }, { Prefer: "return=representation" });
      if (saved.length === 0)
        throw new Error("Supabase did not save the agent \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "Agent created (live app)", `${args.name} (@${args.agentId}) linked to user ID ${sbStr(profile.user_id)} \u2014 rate ${args.rateCoinsPerUsd} coins/$, commission ${args.commissionPct}%`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseSetAgentStatus: defineAction({
    description: "Approves, suspends or returns to pending one coin agent in the live Supabase agents table.",
    request: object({
      accessToken: string2().min(10).max(4096),
      agentId: string2().trim().min(1).max(40),
      status: _enum(["approved", "pending", "suspended"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      const updated = await sbPatch(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}`, args.accessToken, { status: args.status });
      if (updated.length === 0)
        throw new Error(`No agent ${args.agentId} was updated \u2014 it may not exist, or the write is blocked by permissions.`);
      const db = ctx.db();
      await log(db, "Agent status changed (live app)", `@${args.agentId} \u2192 ${args.status}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseUpdateAgentTerms: defineAction({
    description: "Updates one coin agent's rate (coins per $1) and/or commission percent in the live Supabase agents table.",
    request: object({
      accessToken: string2().min(10).max(4096),
      agentId: string2().trim().min(1).max(40),
      rateCoinsPerUsd: number2().int().positive().max(1e7).optional(),
      commissionPct: number2().int().min(0).max(100).optional()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const patch = {};
      if (args.rateCoinsPerUsd !== undefined)
        patch.rate_coins_per_usd = args.rateCoinsPerUsd;
      if (args.commissionPct !== undefined)
        patch.commission_pct = args.commissionPct;
      if (Object.keys(patch).length === 0)
        throw new Error("Nothing to update \u2014 change the rate or the commission first.");
      const updated = await sbPatch(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}`, args.accessToken, patch);
      if (updated.length === 0)
        throw new Error(`No agent ${args.agentId} was updated \u2014 it may not exist, or the write is blocked by permissions.`);
      const db = ctx.db();
      await log(db, "Agent terms changed (live app)", `@${args.agentId} \u2014 ${JSON.stringify(patch)}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseUpdateAgent: defineAction({
    description: "Edits one coin agent's name, phone, rate (coins per $1) and commission percent in the live Supabase agents table. The agent login ID (agent_id) is deliberately not editable \u2014 it keys the agent's transaction history and app references, so it stays fixed; sign-in uses the linked Livo profile and is unaffected. Owner-only: the caller's Supabase token is verified as the panel owner before anything is written.",
    request: object({
      accessToken: string2().min(10).max(4096),
      agentId: string2().trim().min(1).max(40),
      name: string2().trim().min(1).max(60),
      phone: string2().trim().max(30).default(""),
      rateCoinsPerUsd: number2().int().positive().max(1e7),
      commissionPct: number2().int().min(0).max(100)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const updated = await sbPatch(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}`, args.accessToken, {
        name: args.name,
        phone: args.phone,
        rate_coins_per_usd: args.rateCoinsPerUsd,
        commission_pct: args.commissionPct
      });
      if (updated.length === 0)
        throw new Error(`No agent ${args.agentId} was updated \u2014 it may not exist, or the write is blocked by permissions.`);
      const db = ctx.db();
      await log(db, "Agent edited (live app)", `@${args.agentId} \u2014 name "${args.name}", phone "${args.phone}", rate ${args.rateCoinsPerUsd} coins/$, commission ${args.commissionPct}%`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseSetAgentListed: defineAction({
    description: "Shows or hides one coin agent in the Livo app's Wallet agent list by setting is_listed on the live Supabase agents row. Owner-only: the caller's Supabase token is verified as the panel owner before anything is written.",
    request: object({
      accessToken: string2().min(10).max(4096),
      agentId: string2().trim().min(1).max(40),
      isListed: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const updated = await sbPatch(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}`, args.accessToken, { is_listed: args.isListed });
      if (updated.length === 0)
        throw new Error(`No agent ${args.agentId} was updated \u2014 it may not exist, or the write is blocked by permissions.`);
      const db = ctx.db();
      await log(db, "Agent app-list visibility changed (live app)", `@${args.agentId} \u2192 ${args.isListed ? "listed in the app Wallet" : "hidden from the app Wallet"}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDeleteAgent: defineAction({
    description: "Deletes one coin agent row from the live Supabase agents table. The agent's linked app user profile and their agent_transactions history are left untouched. Owner-only: the caller's Supabase token is verified as the panel owner before anything is deleted.",
    request: object({
      accessToken: string2().min(10).max(4096),
      agentId: string2().trim().min(1).max(40)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const deleted = await sbDelete(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}`, args.accessToken);
      if (deleted.length === 0)
        throw new Error(`No agent ${args.agentId} was deleted \u2014 it may not exist, or the delete is blocked by permissions.`);
      const db = ctx.db();
      await log(db, "Agent deleted (live app)", `@${args.agentId} (${sbStr(deleted[0]?.name)}) \u2014 profile and transaction history kept`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseTopUpAgentWallet: defineAction({
    description: "Sells wallet coins to a coin agent: adds coins to the agent's wallet in the live Supabase agents table and records the sale as a topup row in agent_transactions.",
    request: object({
      accessToken: string2().min(10).max(4096),
      agentId: string2().trim().min(1).max(40),
      coins: number2().int().positive().max(1e8),
      paidUsd: string2().trim().max(20).default("0")
    }),
    response: topUpAgentResponse,
    async handler(ctx, args) {
      const paid = Number(args.paidUsd || "0");
      if (Number.isNaN(paid) || paid < 0)
        throw new Error("Enter the USD amount the agent paid, e.g. 100.00.");
      let current;
      let walletCoins = 0;
      for (let attempt = 0;attempt < 5 && !current; attempt++) {
        let rows;
        try {
          rows = await sbGet(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}&select=agent_id,name,wallet_coins`, args.accessToken);
        } catch (e) {
          throw sbReadError(e, "Could not read the agent in Supabase");
        }
        const agent = rows[0];
        if (!agent)
          throw new Error(`No agent ${args.agentId} exists.`);
        const before = sbNum(agent.wallet_coins);
        const updated = await sbPatch(`agents?agent_id=eq.${encodeURIComponent(args.agentId)}&wallet_coins=eq.${before}`, args.accessToken, { wallet_coins: before + args.coins });
        if (updated.length > 0) {
          current = agent;
          walletCoins = before + args.coins;
        }
      }
      if (!current)
        throw new Error("The agent's wallet kept changing while the top-up ran \u2014 nothing was saved. Wait a moment and try again.");
      try {
        const recorded = await sbPost("agent_transactions", args.accessToken, {
          agent_id: args.agentId,
          agent_name: sbStr(current.name),
          kind: "topup",
          coins: args.coins,
          paid_usd: paid,
          method: "owner-topup",
          commission_usd: 0
        }, { Prefer: "return=representation" });
        if (recorded.length === 0)
          throw new Error("empty representation");
      } catch {
        throw new Error("The wallet was topped up, but the sale could not be recorded in the history \u2014 check agent_transactions in Supabase before selling again.");
      }
      const db = ctx.db();
      await log(db, "Agent wallet topped up (live app)", `${sbStr(current.name)} (@${args.agentId}): +${args.coins} coins (paid $${paid}) \u2192 wallet ${walletCoins}`);
      ctx.invalidateQueries();
      return { ok: true, walletCoins };
    }
  }),
  supabaseUpdateProfile: defineAction({
    description: "Edits one live app user's profile details (name, country, language, gender, age, bio) in the Supabase profiles table.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80),
      username: string2().trim().min(1).max(60),
      country: string2().trim().max(60),
      language: string2().trim().max(60),
      gender: string2().trim().max(20),
      age: number2().int().min(0).max(120),
      bio: string2().trim().max(300).default("")
    }),
    response: okResponse,
    async handler(ctx, args) {
      const res = await sbFetch(`${SB_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(args.profileId)}`, {
        method: "PATCH",
        headers: {
          ...sbHeaders(args.accessToken),
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({
          username: args.username,
          country: args.country,
          language: args.language,
          gender: args.gender,
          age: args.age,
          bio: args.bio
        })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the profile edit", res.status, body);
      }
      const updated = await res.json().catch(() => null);
      if (!Array.isArray(updated) || updated.length === 0)
        throw new Error("Supabase did not update any profile \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Supabase user edited", `${args.username} (profile ${args.profileId})`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseAdjustProfileBalance: defineAction({
    description: "Adds or deducts coins or diamonds on one live app user's Supabase profile atomically (compare-and-swap, balance floored at 0), records the APPLIED change in the transactions history and the admin audit log, and fails loudly if the history row cannot be written.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80),
      field: _enum(["coins", "diamonds"]),
      delta: number2().int().min(-1e8).max(1e8),
      reason: string2().trim().max(200).default("")
    }),
    response: okResponse,
    async handler(ctx, args) {
      const { profile, previous, next, applied } = await sbAdjustProfileFieldAtomic(args.accessToken, args.profileId, args.field, args.delta);
      const username = sbStr(profile.username) || "User";
      const userId = sbStr(profile.user_id) || args.profileId;
      if (applied !== 0) {
        await sbWriteBalanceHistory(args.accessToken, {
          profile_id: args.profileId,
          kind: args.field === "coins" ? "admin_coins" : "admin_diamonds",
          amount_coins: args.field === "coins" ? applied : 0,
          amount_diamonds: args.field === "diamonds" ? applied : 0,
          reference: args.reason || "Mother Panel balance change"
        }, "The balance change");
      }
      const db = ctx.db();
      await log(db, applied >= 0 ? "Coins added (Supabase)" : "Coins deducted (Supabase)", `${username} (ID ${userId}): ${args.field} ${applied >= 0 ? "+" : ""}${applied} \u2192 balance ${next}${applied !== args.delta ? ` (requested ${args.delta >= 0 ? "+" : ""}${args.delta}; balance was ${previous})` : ""}${args.reason ? ` \u2014 ${args.reason}` : ""}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseSetProfileBanned: defineAction({
    description: "Bans or unbans one live app user by setting is_banned on their Supabase profile.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80),
      isBanned: boolean2()
    }),
    response: okResponse,
    async handler(ctx, args) {
      const res = await sbFetch(`${SB_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(args.profileId)}`, {
        method: "PATCH",
        headers: {
          ...sbHeaders(args.accessToken),
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({ is_banned: args.isBanned })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw sbWriteFailure("Supabase rejected the ban change", res.status, body);
      }
      const updated = await res.json().catch(() => null);
      if (!Array.isArray(updated) || updated.length === 0)
        throw new Error("Supabase did not update any profile \u2014 the write may be blocked by permissions. Run the setup SQL on the Supabase Live page and try again.");
      const db = ctx.db();
      await log(db, "Supabase user ban changed", `profile ${args.profileId} \u2192 ${args.isBanned ? "banned" : "unbanned"}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supportCsData: defineAction({
    description: "CS dashboard data: support tickets joined with the user's name and 8-digit ID, CS agents, FAQs and the support_center panel config. Owner session required.",
    request: object({ accessToken: string2().min(10).max(4096) }),
    response: object({
      tickets: array(record(string2(), unknown())),
      agents: array(record(string2(), unknown())),
      faqs: array(record(string2(), unknown())),
      config: record(string2(), unknown())
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const [tickets, agents, faqs, cfgRows] = await Promise.all([
        sbGet("support_tickets?select=*&order=last_message_at.desc&limit=200", args.accessToken),
        sbGet("support_agents?select=*&order=sort_order.asc,display_name.asc", args.accessToken),
        sbGet("support_faqs?select=*&order=sort_order.asc", args.accessToken),
        sbGet("app_config?select=value&key=eq.support_center", args.accessToken)
      ]);
      const ids = [...new Set(tickets.map((t) => sbStr(t.profile_id)).filter(Boolean))];
      const profiles = ids.length ? await sbGet(`profiles?id=in.(${ids.map(encodeURIComponent).join(",")})&select=id,username,user_id,avatar_url,country,gender`, args.accessToken) : [];
      const byId = new Map(profiles.map((pr) => [sbStr(pr.id), pr]));
      return {
        tickets: tickets.map((t) => ({
          ...t,
          user_name: sbStr(byId.get(sbStr(t.profile_id))?.username),
          user_display_id: sbStr(byId.get(sbStr(t.profile_id))?.user_id),
          user_avatar: sbStr(byId.get(sbStr(t.profile_id))?.avatar_url),
          user_country: sbStr(byId.get(sbStr(t.profile_id))?.country)
        })),
        agents,
        faqs,
        config: cfgRows[0]?.value ?? {}
      };
    }
  }),
  supportTicketThread: defineAction({
    description: "One support ticket thread for the CS dashboard: messages and attachments in order. Owner session required.",
    request: object({
      accessToken: string2().min(10).max(4096),
      ticketId: string2().uuid()
    }),
    response: object({
      messages: array(record(string2(), unknown())),
      attachments: array(record(string2(), unknown()))
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const [messages, attachments] = await Promise.all([
        sbGet(`support_messages?ticket_id=eq.${args.ticketId}&select=*&order=created_at.asc&limit=500`, args.accessToken),
        sbGet(`support_attachments?ticket_id=eq.${args.ticketId}&select=*&order=created_at.asc&limit=100`, args.accessToken)
      ]);
      return { messages, attachments };
    }
  }),
  supportCsReply: defineAction({
    description: "Replies to a support ticket as CS (Mother Panel). Owner-only. Writes the message, updates status/unread counts and creates the user's in-app notification in one server step.",
    request: object({
      accessToken: string2().min(10).max(4096),
      ticketId: string2().uuid(),
      body: string2().min(1).max(2000),
      agentName: string2().max(80).default("Support Team"),
      agentId: string2().uuid().nullable().default(null),
      newStatus: _enum(["open", "in_progress", "resolved", "closed"]).nullable().default(null)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      await sbRpc("panel_support_reply", args.accessToken, {
        p_ticket_id: args.ticketId,
        p_body: args.body,
        p_agent_name: args.agentName || "Support Team",
        p_agent_id: args.agentId,
        p_new_status: args.newStatus
      });
      const db = ctx.db();
      await log(db, "Support reply sent", `ticket ${args.ticketId}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supportCsSetStatus: defineAction({
    description: "Changes a support ticket status / priority / assigned agent from the Mother Panel. Owner-only; the user gets an in-app notification.",
    request: object({
      accessToken: string2().min(10).max(4096),
      ticketId: string2().uuid(),
      status: _enum(["open", "in_progress", "resolved", "closed"]),
      priority: _enum(["low", "normal", "high", "urgent"]).nullable().default(null),
      agentId: string2().uuid().nullable().default(null)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      await sbRpc("panel_support_set_status", args.accessToken, {
        p_ticket_id: args.ticketId,
        p_status: args.status,
        p_priority: args.priority,
        p_agent_id: args.agentId
      });
      const db = ctx.db();
      await log(db, "Support ticket status", `ticket ${args.ticketId} -> ${args.status}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supportAgentHeartbeat: defineAction({
    description: "Keeps a CS agent really online while the Mother Panel CS dashboard is open. The app only offers live chat while an agent heartbeat is fresh.",
    request: object({
      accessToken: string2().min(10).max(4096),
      agentId: string2().uuid()
    }),
    response: okResponse,
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      await sbRpc("panel_support_agent_heartbeat", args.accessToken, {
        p_agent_id: args.agentId
      });
      return { ok: true };
    }
  }),
  supportAttachmentUrl: defineAction({
    description: "Returns a short-lived signed URL for a private support attachment (screenshot/video) so CS can view it in the Mother Panel. Owner-only.",
    request: object({
      accessToken: string2().min(10).max(4096),
      storagePath: string2().min(1).max(500)
    }),
    response: object({ url: string2() }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const res = await sbFetch(`${SB_URL}/storage/v1/object/sign/support-uploads/${args.storagePath.split("/").map(encodeURIComponent).join("/")}`, {
        method: "POST",
        headers: { ...sbHeaders(args.accessToken), "Content-Type": "application/json" },
        body: JSON.stringify({ expiresIn: 3600 })
      });
      if (!res.ok)
        throw new Error("Could not open this attachment. It may have been removed.");
      const data = await res.json().catch(() => null);
      if (!data?.signedURL)
        throw new Error("Could not open this attachment.");
      return { url: `${SB_URL}/storage/v1${data.signedURL}` };
    }
  }),
  coinTransferPanelData: defineAction({
    description: "Coin Transfer control data: per-ID permissions joined with user name/balance, recent transfers, and the coin_transfer panel config. Owner session required.",
    request: object({ accessToken: string2().min(10).max(4096) }),
    response: object({
      permissions: array(record(string2(), unknown())),
      transfers: array(record(string2(), unknown())),
      config: record(string2(), unknown())
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const [permissions, transfers, cfgRows] = await Promise.all([
        sbGet("coin_transfer_permissions?select=*&order=updated_at.desc&limit=500", args.accessToken),
        sbGet("coin_transfers?select=*&order=created_at.desc&limit=200", args.accessToken),
        sbGet("app_config?select=value&key=eq.coin_transfer", args.accessToken)
      ]);
      const ids = [...new Set(permissions.map((r) => sbStr(r.profile_id)).filter(Boolean))];
      const profiles = ids.length ? await sbGet(`profiles?id=in.(${ids.map(encodeURIComponent).join(",")})&select=id,username,user_id,avatar_url,coins,gender,country`, args.accessToken) : [];
      const byId = new Map(profiles.map((pr) => [sbStr(pr.id), pr]));
      return {
        permissions: permissions.map((r) => ({
          ...r,
          user_name: sbStr(byId.get(sbStr(r.profile_id))?.username),
          user_balance: sbNum(byId.get(sbStr(r.profile_id))?.coins),
          user_avatar: sbStr(byId.get(sbStr(r.profile_id))?.avatar_url)
        })),
        transfers,
        config: cfgRows[0]?.value ?? {}
      };
    }
  }),
  coinTransferSetPermission: defineAction({
    description: "Grants or changes Coin Transfer permission for one 8-digit user ID from the Mother Panel, with optional per-ID limit/fee overrides (blank = category limits). Owner-only.",
    request: object({
      accessToken: string2().min(10).max(4096),
      displayId: string2().trim().min(1).max(20),
      enabled: boolean2(),
      frozen: boolean2().default(false),
      note: string2().max(300).nullable().default(null),
      minCoins: number2().int().min(0).max(10000000000).nullable().default(null),
      maxCoins: number2().int().min(0).max(10000000000).nullable().default(null),
      dailyLimit: number2().int().min(0).max(100000000000).nullable().default(null),
      monthlyLimit: number2().int().min(0).max(1000000000000).nullable().default(null),
      commissionPercent: number2().min(0).max(100).nullable().default(null)
    }),
    response: object({ ok: literal(true), result: record(string2(), unknown()) }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const rows = await sbRpc("panel_set_coin_transfer_permission", args.accessToken, {
        p_display_id: args.displayId,
        p_enabled: args.enabled,
        p_frozen: args.frozen,
        p_note: args.note,
        p_min_coins: args.minCoins,
        p_max_coins: args.maxCoins,
        p_daily_limit: args.dailyLimit,
        p_monthly_limit: args.monthlyLimit,
        p_commission_percent: args.commissionPercent
      });
      const result = rows[0] ?? {};
      if (result.ok !== true) {
        throw new Error(result.error === "user_not_found" ? `No user found with ID ${args.displayId}. Check the 8-digit ID.` : "Could not save this permission. Try again.");
      }
      const db = ctx.db();
      await log(db, "Coin transfer permission", `${args.displayId} enabled=${args.enabled} frozen=${args.frozen}`);
      ctx.invalidateQueries();
      return { ok: true, result };
    }
  }),
  coinTransferAction: defineAction({
    description: "Freezes, unfreezes or reverses one coin transfer from the Mother Panel. Reverse moves the coins back server-side and refuses if the receiver no longer holds enough. Owner-only.",
    request: object({
      accessToken: string2().min(10).max(4096),
      transferId: string2().uuid(),
      action: _enum(["freeze", "unfreeze", "reverse"]),
      reason: string2().max(300).nullable().default(null)
    }),
    response: object({ ok: literal(true), result: record(string2(), unknown()) }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const rows = await sbRpc("panel_coin_transfer_action", args.accessToken, {
        p_transfer_id: args.transferId,
        p_action: args.action,
        p_reason: args.reason
      });
      const result = rows[0] ?? {};
      if (result.ok !== true) {
        const messages = {
          transfer_not_found: "That transfer was not found \u2014 reload the list.",
          already_reversed: "This transfer was already reversed.",
          receiver_balance_too_low: "Cannot reverse: the receiver no longer holds enough coins.",
          not_freezable: "Only a successful transfer can be frozen.",
          not_frozen: "This transfer is not frozen."
        };
        throw new Error(messages[sbStr(result.error)] ?? "That action could not be completed.");
      }
      const db = ctx.db();
      await log(db, "Coin transfer action", `${sbStr(result.txn_code)} ${args.action}`);
      ctx.invalidateQueries();
      return { ok: true, result };
    }
  }),
  coinTransferResetPin: defineAction({
    description: "Resets one user's Coin Transfer Security PIN from the Mother Panel; the user sets a fresh PIN in the app. Owner-only.",
    request: object({
      accessToken: string2().min(10).max(4096),
      displayId: string2().trim().min(1).max(20)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const rows = await sbRpc("panel_reset_coin_transfer_pin", args.accessToken, {
        p_display_id: args.displayId
      });
      if ((rows[0] ?? {}).ok !== true)
        throw new Error(`No user found with ID ${args.displayId}.`);
      const db = ctx.db();
      await log(db, "Coin transfer PIN reset", args.displayId);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  agencyPanelData: defineAction({
    description: "Agency control data: agencies with owner name, agency hosts, transfer requests, withdrawals, commission ledger, logs, approved agency applications and the agency_center config. Owner session required.",
    request: object({ accessToken: string2().min(10).max(4096) }),
    response: object({
      agencies: array(record(string2(), unknown())),
      hosts: array(record(string2(), unknown())),
      transfers: array(record(string2(), unknown())),
      withdrawals: array(record(string2(), unknown())),
      ledger: array(record(string2(), unknown())),
      logs: array(record(string2(), unknown())),
      applications: array(record(string2(), unknown())),
      config: record(string2(), unknown())
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const [agencies, hosts2, transfers, withdrawals, ledger, logs, applications, cfgRows] = await Promise.all([
        sbGet("agencies?select=*&order=created_at.desc&limit=300", args.accessToken),
        sbGet("agency_hosts?select=*&order=created_at.desc&limit=500", args.accessToken),
        sbGet("agency_transfer_requests?select=*&order=created_at.desc&limit=200", args.accessToken),
        sbGet("agency_withdrawals?select=*&order=created_at.desc&limit=200", args.accessToken),
        sbGet("agency_commission_ledger?select=*&order=created_at.desc&limit=300", args.accessToken),
        sbGet("agency_logs?select=*&order=created_at.desc&limit=100", args.accessToken),
        sbGet("agency_applications?select=*&order=created_at.desc&limit=100", args.accessToken),
        sbGet("app_config?select=value&key=eq.agency_center", args.accessToken)
      ]);
      const profileIds = [...new Set([
        ...agencies.map((r) => sbStr(r.profile_id)),
        ...hosts2.map((r) => sbStr(r.host_profile_id)),
        ...transfers.map((r) => sbStr(r.host_profile_id))
      ].filter(Boolean))];
      const profiles = profileIds.length ? await sbGet(`profiles?id=in.(${profileIds.map(encodeURIComponent).join(",")})&select=id,username,user_id,avatar_url,coins,diamonds`, args.accessToken) : [];
      const byId = new Map(profiles.map((pr) => [sbStr(pr.id), pr]));
      const agencyById = new Map(agencies.map((a) => [sbStr(a.id), a]));
      const nameOf = (id) => sbStr(byId.get(sbStr(id))?.username);
      const displayOf = (id) => sbStr(byId.get(sbStr(id))?.user_id);
      return {
        agencies: agencies.map((a) => ({
          ...a,
          owner_name: nameOf(a.profile_id),
          hosts_active: hosts2.filter((h) => h.agency_id === a.id && h.status === "active").length,
          hosts_pending: hosts2.filter((h) => h.agency_id === a.id && h.status === "pending").length,
          commission_total: ledger.filter((l) => l.agency_id === a.id).reduce((sum, l) => sum + sbNum(l.commission_diamonds), 0)
        })),
        hosts: hosts2.map((h) => ({
          ...h,
          host_name: nameOf(h.host_profile_id),
          host_display_id: displayOf(h.host_profile_id),
          agency_code: sbStr(agencyById.get(sbStr(h.agency_id))?.agency_code)
        })),
        transfers: transfers.map((t) => ({
          ...t,
          host_name: nameOf(t.host_profile_id),
          host_display_id: displayOf(t.host_profile_id),
          from_agency_code: sbStr(agencyById.get(sbStr(t.from_agency_id))?.agency_code),
          to_agency_code: sbStr(agencyById.get(sbStr(t.to_agency_id))?.agency_code)
        })),
        withdrawals: withdrawals.map((w) => ({
          ...w,
          agency_code: sbStr(agencyById.get(sbStr(w.agency_id))?.agency_code)
        })),
        ledger,
        logs,
        applications,
        config: cfgRows[0]?.value ?? {}
      };
    }
  }),
  agencySetPermission: defineAction({
    description: "Grants or changes Agency Center permission for one 8-digit user ID from the Mother Panel (creates the unique Agency ID + invite code on first grant), with optional per-agency commission override and level. Owner-only.",
    request: object({
      accessToken: string2().min(10).max(4096),
      displayId: string2().trim().min(1).max(20),
      enabled: boolean2(),
      frozen: boolean2().default(false),
      name: string2().max(120).nullable().default(null),
      commissionPercent: number2().min(0).max(100).nullable().default(null),
      level: string2().max(20).nullable().default(null),
      note: string2().max(300).nullable().default(null)
    }),
    response: object({ ok: literal(true), result: record(string2(), unknown()) }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const rows = await sbRpc("panel_set_agency_permission", args.accessToken, {
        p_display_id: args.displayId,
        p_enabled: args.enabled,
        p_frozen: args.frozen,
        p_name: args.name,
        p_commission_percent: args.commissionPercent,
        p_level: args.level,
        p_note: args.note
      });
      const result = rows[0] ?? {};
      if (result.ok !== true)
        throw new Error(`No user found with ID ${args.displayId}. Check the 8-digit ID.`);
      const db = ctx.db();
      await log(db, "Agency permission", `${args.displayId} ${sbStr(result.agency_code)} enabled=${args.enabled} frozen=${args.frozen}`);
      ctx.invalidateQueries();
      return { ok: true, result };
    }
  }),
  agencyPanelAction: defineAction({
    description: "Mother Panel decisions for Agency Host Management: approve/reject a host transfer, approve/reject a commission withdrawal, set a host level, or decide a pending host join. Owner-only; transfer approval is the only way a host moves agencies.",
    request: object({
      accessToken: string2().min(10).max(4096),
      kind: _enum(["transfer", "withdrawal", "host_level", "host_join"]),
      id: string2().uuid(),
      approve: boolean2().default(true),
      level: string2().max(10).nullable().default(null),
      reference: string2().max(200).nullable().default(null),
      reason: string2().max(300).nullable().default(null)
    }),
    response: object({ ok: literal(true), result: record(string2(), unknown()) }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const calls = {
        transfer: ["panel_decide_agency_transfer", {
          p_request_id: args.id,
          p_approve: args.approve,
          p_note: args.reason
        }],
        withdrawal: ["panel_decide_agency_withdrawal", {
          p_withdrawal_id: args.id,
          p_approve: args.approve,
          p_reference: args.reference,
          p_reason: args.reason
        }],
        host_level: ["panel_set_agency_host_level", {
          p_agency_host_id: args.id,
          p_level: args.level ?? "L1"
        }],
        host_join: ["panel_decide_agency_host", {
          p_agency_host_id: args.id,
          p_approve: args.approve
        }]
      };
      const [fn, rpcArgs] = calls[args.kind];
      const rows = await sbRpc(fn, args.accessToken, rpcArgs);
      const result = rows[0] ?? {};
      if (result.ok !== true) {
        const messages = {
          request_not_found: "That transfer request is no longer pending \u2014 reload.",
          withdrawal_not_found: "That withdrawal is no longer pending \u2014 reload.",
          host_not_found: "That host row was not found \u2014 reload.",
          host_not_approved: "This user is not an approved host yet \u2014 approve the host first."
        };
        throw new Error(messages[sbStr(result.error)] ?? "That action could not be completed.");
      }
      const db = ctx.db();
      await log(db, "Agency panel action", `${args.kind} ${args.id} approve=${args.approve}`);
      ctx.invalidateQueries();
      return { ok: true, result };
    }
  }),
  appUpdatePanelData: defineAction({
    description: "App update control data: app_update panel config plus version adoption reports (who runs which version/platform). Owner session required.",
    request: object({ accessToken: string2().min(10).max(4096) }),
    response: object({
      config: record(string2(), unknown()),
      reports: array(record(string2(), unknown()))
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const [cfgRows, reports] = await Promise.all([
        sbGet("app_config?select=value&key=eq.app_update", args.accessToken),
        sbGet("app_version_reports?select=*&order=last_seen_at.desc&limit=500", args.accessToken)
      ]);
      return {
        config: cfgRows[0]?.value ?? {},
        reports
      };
    }
  }),
  supabaseDeleteRow: defineAction({
    description: "Deletes one row from a Supabase table by its key column, using the signed-in admin's token. Owner-only and restricted to the tables the TableEditor manages; the key column must be one of that table's managed columns.",
    request: object({
      table: _enum(SB_EDITABLE_TABLES),
      accessToken: string2().min(10).max(4096),
      keyColumn: string2().min(1).max(60),
      keyValue: string2().min(1).max(200)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      if (!SB_EDITABLE_COLUMNS[args.table][args.keyColumn])
        throw new Error(`\u201C${args.keyColumn}\u201D is not a column the table editor manages on ${args.table}.`);
      const res = await sbFetch(`${SB_URL}/rest/v1/${args.table}?${args.keyColumn}=eq.${encodeURIComponent(args.keyValue)}`, { method: "DELETE", headers: sbHeaders(args.accessToken) });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(sbFriendlyMessage(res.status, body));
      }
      const db = ctx.db();
      await log(db, "Supabase row deleted", `${args.table} ${args.keyColumn}=${args.keyValue}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseLiveCalls: defineAction({
    description: "Reads the Supabase calls table for live monitoring: who is on a call with whom, rate, status and duration, newest first.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({
      state: _enum(["ok", "denied", "missing", "error"]),
      message: string2(),
      calls: array(object({
        id: string2(),
        callerName: string2(),
        callerRef: string2(),
        hostName: string2(),
        hostRef: string2(),
        hostUserId: string2(),
        hostIdText: string2(),
        channel: string2(),
        kind: string2(),
        status: string2(),
        ratePerMinute: number2(),
        durationSeconds: number2(),
        startedAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      const get = async (path) => {
        const res = await sbFetch(`${SB_URL}/rest/v1/${path}`, {
          headers: sbHeaders(token)
        });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          const err = new Error(body?.message ?? `HTTP ${res.status}`);
          err.status = res.status;
          err.code = body?.code;
          throw err;
        }
        const data = await res.json().catch(() => null);
        return Array.isArray(data) ? data : [];
      };
      try {
        const rows = await get("calls?select=*&order=created_at.desc&limit=50");
        const profiles = await sbGetByIds("profiles", "id,user_id,username", "id", rows.map((r) => typeof r.caller_id === "string" ? r.caller_id : ""), token).catch(() => []);
        const hosts2 = await sbGetByIds("hosts", "id,host_id,profile_id", "id", rows.map((r) => typeof r.host_id === "string" ? r.host_id : ""), token).catch(() => []);
        const profileById = new Map;
        for (const p of profiles)
          if (typeof p.id === "string")
            profileById.set(p.id, p);
        const hostProfiles = await sbGetByIds("profiles", "id,user_id,username", "id", hosts2.map((h) => typeof h.profile_id === "string" ? h.profile_id : ""), token).catch(() => []);
        for (const p of hostProfiles)
          if (typeof p.id === "string" && !profileById.has(p.id))
            profileById.set(p.id, p);
        const hostById = new Map;
        for (const h of hosts2)
          if (typeof h.id === "string")
            hostById.set(h.id, h);
        const str = (v) => typeof v === "string" ? v : "";
        const num = (v) => typeof v === "number" ? v : 0;
        const calls = rows.map((r) => {
          const callerProfile = typeof r.caller_id === "string" ? profileById.get(r.caller_id) : undefined;
          const hostRow = typeof r.host_id === "string" ? hostById.get(r.host_id) : undefined;
          const hostProfile = hostRow && typeof hostRow.profile_id === "string" ? profileById.get(hostRow.profile_id) : undefined;
          const startedAt = str(r.created_at);
          const status = str(r.status) || "completed";
          const isLive = !["completed", "ended", "ended_by_admin", "failed", "cancelled"].includes(status);
          const elapsed = startedAt ? Math.max(0, Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000)) : 0;
          return {
            id: str(r.id),
            callerName: str(callerProfile?.username) || str(callerProfile?.user_id) || str(r.caller_id),
            callerRef: str(callerProfile?.user_id) || str(r.caller_id),
            hostName: str(hostProfile?.username) || str(hostRow?.host_id) || str(r.host_id),
            hostRef: str(hostRow?.host_id) || str(r.host_id),
            hostUserId: str(hostProfile?.user_id),
            hostIdText: str(hostRow?.host_id),
            channel: str(r.channel),
            kind: str(r.kind),
            status,
            ratePerMinute: num(r.rate_per_minute),
            durationSeconds: isLive ? elapsed : num(r.duration_seconds),
            startedAt
          };
        });
        return { state: "ok", message: "", calls };
      } catch (e) {
        const err = e;
        if (err.status === 404 || err.code === "PGRST205")
          return { state: "missing", message: "The calls table is missing.", calls: [] };
        if (err.status === 401 || err.status === 403)
          return { state: "denied", message: "The calls table is not readable yet \u2014 run the setup SQL on the Supabase page, or sign in there.", calls: [] };
        return { state: "error", message: sbFriendlyMessage(err.status ?? 0, { code: err.code, message: err.message }), calls: [] };
      }
    }
  }),
  supabaseEndCall: defineAction({
    description: "Ends a live call in the Supabase calls table (sets status to ended_by_admin) using the signed-in admin's token.",
    request: object({
      id: string2().min(1).max(60),
      accessToken: string2().min(10).max(4096)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const res = await sbFetch(`${SB_URL}/rest/v1/calls?id=eq.${encodeURIComponent(args.id)}`, {
        method: "PATCH",
        headers: {
          ...sbHeaders(args.accessToken),
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({ status: "ended_by_admin" })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(sbFriendlyMessage(res.status, body));
      }
      const db = ctx.db();
      await log(db, "Call ended by admin (Supabase)", `call ${args.id}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseCallWatchInfo: defineAction({
    description: "Confirms one 1v1 call is still live in the Supabase calls table and returns the Agora App ID and the call's channel (livo-call-<hostId>) so the panel can join it as a subscriber and watch. Owner session required.",
    request: object({
      accessToken: string2().min(10).max(4096),
      callId: string2().min(1).max(80)
    }),
    response: object({
      state: _enum(["live", "ended"]),
      appId: string2(),
      channel: string2()
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const rows = await sbGet(`calls?select=id,host_id,channel,status&id=eq.${encodeURIComponent(args.callId)}&limit=1`, args.accessToken);
      const call = rows[0];
      if (!call)
        throw new Error("That call no longer exists.");
      const status = sbStr(call.status);
      const isLive = !["completed", "ended", "ended_by_admin", "failed", "cancelled"].includes(status);
      let channel = sbStr(call.channel);
      if (!channel) {
        const hostRows = await sbGetByIds("hosts", "id,host_id", "id", [sbStr(call.host_id)], args.accessToken).catch(() => []);
        const hostIdText = sbStr(hostRows[0]?.host_id);
        if (hostIdText)
          channel = `livo-call-${hostIdText}`;
      }
      if (!channel)
        throw new Error("This call has no Agora channel recorded.");
      return {
        state: isLive ? "live" : "ended",
        appId: AGORA_APP_ID,
        channel
      };
    }
  }),
  supabaseLookupUserLive: defineAction({
    description: "Looks up one app user by their 8-digit Livo ID and reports their live status right now: on a 1v1 call (with the other party, rate and start time), live in a public live room, or offline. Owner session required.",
    request: object({
      accessToken: string2().min(10).max(4096),
      userId: string2().trim().regex(/^\d{8}$/, "Enter the 8-digit Livo ID")
    }),
    response: object({
      state: _enum(["not_found", "offline", "live_room", "on_call"]),
      name: string2(),
      userId: string2(),
      hostIdText: string2(),
      call: object({
        id: string2(),
        channel: string2(),
        otherName: string2(),
        otherUserId: string2(),
        userRole: _enum(["caller", "host"]),
        ratePerMinute: number2(),
        status: string2(),
        startedAt: string2()
      }).nullable()
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const token = args.accessToken;
      const empty = { name: "", userId: args.userId, hostIdText: "", call: null };
      const profiles = await sbGet(`profiles?select=id,user_id,username&user_id=eq.${encodeURIComponent(args.userId)}&limit=1`, token);
      const profile = profiles[0];
      if (!profile)
        return { state: "not_found", ...empty };
      const profileId = sbStr(profile.id);
      const name = sbStr(profile.username) || args.userId;
      const hostRows = await sbGet(`hosts?select=id,host_id,is_online&profile_id=eq.${encodeURIComponent(profileId)}&limit=1`, token).catch(() => []);
      const hostRow = hostRows[0];
      const hostRowId = sbStr(hostRow?.id);
      const hostIdText = sbStr(hostRow?.host_id);
      const orParts = [`caller_id.eq.${profileId}`];
      if (hostRowId)
        orParts.push(`host_id.eq.${hostRowId}`);
      const callRows = await sbGet(`calls?select=*&or=(${orParts.join(",")})&order=created_at.desc&limit=10`, token).catch(() => []);
      const liveCall = callRows.find((c) => !["completed", "ended", "ended_by_admin", "failed", "cancelled"].includes(sbStr(c.status) || "completed"));
      if (liveCall) {
        const userIsCaller = sbStr(liveCall.caller_id) === profileId;
        let otherName = "";
        let otherUserId = "";
        let callHostIdText = hostIdText;
        if (userIsCaller) {
          const otherHosts = await sbGetByIds("hosts", "id,host_id,profile_id", "id", [sbStr(liveCall.host_id)], token).catch(() => []);
          const otherHost = otherHosts[0];
          callHostIdText = sbStr(otherHost?.host_id) || callHostIdText;
          const otherProfiles = await sbGetByIds("profiles", "id,user_id,username", "id", [sbStr(otherHost?.profile_id)], token).catch(() => []);
          otherName = sbStr(otherProfiles[0]?.username) || callHostIdText;
          otherUserId = sbStr(otherProfiles[0]?.user_id);
        } else {
          const otherProfiles = await sbGetByIds("profiles", "id,user_id,username", "id", [sbStr(liveCall.caller_id)], token).catch(() => []);
          otherName = sbStr(otherProfiles[0]?.username);
          otherUserId = sbStr(otherProfiles[0]?.user_id);
        }
        const channel = sbStr(liveCall.channel) || (callHostIdText ? `livo-call-${callHostIdText}` : "");
        return {
          state: "on_call",
          name,
          userId: args.userId,
          hostIdText: callHostIdText,
          call: {
            id: sbStr(liveCall.id),
            channel,
            otherName,
            otherUserId,
            userRole: userIsCaller ? "caller" : "host",
            ratePerMinute: typeof liveCall.rate_per_minute === "number" ? liveCall.rate_per_minute : 0,
            status: sbStr(liveCall.status),
            startedAt: sbStr(liveCall.created_at)
          }
        };
      }
      if (hostRow && hostRow.is_online === true && hostIdText) {
        return {
          state: "live_room",
          name,
          userId: args.userId,
          hostIdText,
          call: null
        };
      }
      return { state: "offline", name, userId: args.userId, hostIdText, call: null };
    }
  }),
  supabaseStartWatchLog: defineAction({
    description: "Opens a watch-session audit entry in the panel log before the owner starts watching a live 1v1 call or live room: who is being watched (name + Livo ID), the kind, the channel and the start time. Returns the entry id so the end of the session can be recorded on the same row. Owner session required.",
    request: object({
      accessToken: string2().min(10).max(4096),
      kind: _enum(["call", "live"]),
      targetUserId: string2().max(40).default(""),
      targetName: string2().max(120).default(""),
      channel: string2().min(1).max(120),
      callId: string2().max(80).default("")
    }),
    response: object({ ok: literal(true), logId: number2(), startedAt: string2() }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const startedAt = new Date().toISOString();
      const detail = JSON.stringify({
        kind: args.kind,
        targetUserId: args.targetUserId,
        targetName: args.targetName,
        channel: args.channel,
        callId: args.callId,
        startedAt
      });
      const db = ctx.db();
      const inserted = await db.insert(adminLog).values({ action: "watch_session", detail }).returning({ id: adminLog.id });
      const logId = inserted[0]?.id;
      if (logId === undefined)
        throw new Error("Could not open the watch audit entry.");
      ctx.invalidateQueries();
      return { ok: true, logId, startedAt };
    }
  }),
  supabaseEndWatchLog: defineAction({
    description: "Closes a watch-session audit entry when the owner stops watching: records the end time and the session duration on the same panel log row. Owner session required.",
    request: object({
      accessToken: string2().min(10).max(4096),
      logId: number2().int().positive()
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const [row] = await db.select().from(adminLog).where(and2(eq2(adminLog.id, args.logId), eq2(adminLog.action, "watch_session")));
      if (row) {
        let detail = {};
        try {
          const parsed = JSON.parse(row.detail);
          if (parsed && typeof parsed === "object")
            detail = parsed;
        } catch {
          detail = {};
        }
        if (typeof detail.endedAt !== "string") {
          const endedAt = new Date;
          const startedMs = typeof detail.startedAt === "string" ? new Date(detail.startedAt).getTime() : NaN;
          detail.endedAt = endedAt.toISOString();
          detail.durationSeconds = Number.isFinite(startedMs) ? Math.max(0, Math.round((endedAt.getTime() - startedMs) / 1000)) : 0;
          await db.update(adminLog).set({ detail: JSON.stringify(detail) }).where(eq2(adminLog.id, args.logId));
        }
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListWatchLog: defineAction({
    description: "Lists the panel's watch-session audit entries, newest first: who was watched (name + Livo ID), 1v1 call or live room, start and end times and duration (or still watching). Owner session required.",
    request: object({
      accessToken: string2().min(10).max(4096),
      limit: number2().int().positive().max(100).default(30)
    }),
    response: object({
      entries: array(object({
        id: number2(),
        kind: string2(),
        targetName: string2(),
        targetUserId: string2(),
        channel: string2(),
        startedAt: string2(),
        endedAt: string2(),
        durationSeconds: number2(),
        watching: boolean2()
      }))
    }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const rows = await db.select().from(adminLog).where(eq2(adminLog.action, "watch_session")).orderBy(desc2(adminLog.id)).limit(args.limit);
      const entries = rows.map((r) => {
        let d = {};
        try {
          const parsed = JSON.parse(r.detail);
          if (parsed && typeof parsed === "object")
            d = parsed;
        } catch {}
        const s = (v) => typeof v === "string" ? v : "";
        const startedAt = s(d.startedAt) || r.createdAt.toISOString();
        const endedAt = s(d.endedAt);
        return {
          id: r.id,
          kind: s(d.kind) || "call",
          targetName: s(d.targetName),
          targetUserId: s(d.targetUserId),
          channel: s(d.channel),
          startedAt,
          endedAt,
          durationSeconds: typeof d.durationSeconds === "number" ? d.durationSeconds : 0,
          watching: !endedAt
        };
      });
      return { entries };
    }
  }),
  supabaseListProfilesLive: defineAction({
    description: "Lists live app users from Supabase profiles with status (active/banned/deleted) and country filters, totals, and the frame/deleted fields the User sections need.",
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default(""),
      status: _enum(["all", "active", "banned", "deleted"]).default("all"),
      country: string2().max(60).default(""),
      limit: number2().int().positive().max(500).default(200)
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      totals: object({
        total: number2(),
        active: number2(),
        banned: number2(),
        deleted: number2()
      }),
      filteredTotal: number2(),
      countries: array(string2()),
      profiles: array(object({
        id: string2(),
        userId: string2(),
        username: string2(),
        country: string2(),
        language: string2(),
        gender: string2(),
        age: number2(),
        bio: string2(),
        avatarUrl: string2(),
        coins: number2(),
        diamonds: number2(),
        vipUntil: string2().nullable(),
        vipLevel: number2().nullable(),
        isBanned: boolean2(),
        createdAt: string2(),
        deletedAt: string2().nullable(),
        frameId: string2().nullable(),
        frameExpiresAt: string2().nullable(),
        tags: string2()
      }))
    }),
    async handler(_ctx, args) {
      const empty = {
        totals: { total: 0, active: 0, banned: 0, deleted: 0 },
        filteredTotal: 0,
        countries: [],
        profiles: []
      };
      const token = args.accessToken || SB_ANON_KEY;
      const term = args.search.trim().replace(/[%_*,()]/g, " ");
      const filterParams = [];
      if (args.status === "active")
        filterParams.push("deleted_at=is.null", "is_banned=eq.false");
      if (args.status === "banned")
        filterParams.push("deleted_at=is.null", "is_banned=eq.true");
      if (args.status === "deleted")
        filterParams.push("deleted_at=not.is.null");
      if (args.country)
        filterParams.push(`country=eq.${encodeURIComponent(args.country)}`);
      if (term)
        filterParams.push(`or=(username.ilike.*${encodeURIComponent(term)}*,user_id.ilike.*${encodeURIComponent(term)}*)`);
      const filterQs = filterParams.length ? `&${filterParams.join("&")}` : "";
      let rows;
      let filteredTotal;
      try {
        const counted = await sbGetCounted(`profiles?select=*&order=created_at.desc&limit=${args.limit}${filterQs}`, token);
        rows = counted.rows;
        filteredTotal = counted.total;
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "profiles");
        return { ...s, ...empty };
      }
      const countOr = async (path, fallback) => await sbCount(path, token).catch(() => null) ?? fallback;
      const totals = {
        total: await countOr("profiles?select=id", rows.length),
        active: await countOr("profiles?select=id&deleted_at=is.null&is_banned=eq.false", 0),
        banned: await countOr("profiles?select=id&deleted_at=is.null&is_banned=eq.true", 0),
        deleted: await countOr("profiles?select=id&deleted_at=not.is.null", 0)
      };
      const countryRows = await sbGetAll("profiles?select=country&order=country.asc", token).catch(() => []);
      const countries = [
        ...new Set(countryRows.map((r) => sbStr(r.country)).filter(Boolean))
      ].sort();
      const profiles = rows.filter((r) => typeof r.id === "string").map((r) => ({
        id: sbStr(r.id),
        userId: sbStr(r.user_id),
        username: sbStr(r.username),
        country: sbStr(r.country),
        language: sbStr(r.language),
        gender: sbStr(r.gender),
        age: sbNum(r.age),
        bio: sbStr(r.bio),
        avatarUrl: sbStr(r.avatar_url),
        coins: sbNum(r.coins),
        diamonds: sbNum(r.diamonds),
        vipUntil: sbStrOrNull(r.vip_until),
        vipLevel: typeof r.vip_level === "number" ? r.vip_level : null,
        isBanned: r.is_banned === true,
        createdAt: sbStr(r.created_at),
        deletedAt: sbStrOrNull(r.deleted_at),
        frameId: sbStrOrNull(r.frame_id),
        frameExpiresAt: sbStrOrNull(r.frame_expires_at),
        tags: sbStr(r.tags)
      }));
      return {
        state: "ok",
        message: "",
        totals,
        filteredTotal: filteredTotal ?? profiles.length,
        countries,
        profiles
      };
    }
  }),
  supabaseSoftDeleteProfile: defineAction({
    description: "Soft-deletes one live app user: sets profiles.deleted_at so the account moves to Deleted Users and can be restored within 3 months. The profile row is never removed.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const updated = await sbPatch(`profiles?id=eq.${encodeURIComponent(args.profileId)}`, args.accessToken, { deleted_at: new Date().toISOString() });
      if (updated.length === 0)
        throw new Error("Supabase did not update any profile \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "User soft-deleted (Supabase)", `profile ${args.profileId} \u2192 deleted_at set (recoverable for 3 months)`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseRestoreProfile: defineAction({
    description: "Restores a soft-deleted live app user by clearing profiles.deleted_at. Rooms stay closed; the user signs in fresh in the app.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const updated = await sbPatch(`profiles?id=eq.${encodeURIComponent(args.profileId)}`, args.accessToken, { deleted_at: null });
      if (updated.length === 0)
        throw new Error("Supabase did not update any profile \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "Deleted user restored (Supabase)", `profile ${args.profileId} \u2192 deleted_at cleared`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseResetProfileBalance: defineAction({
    description: "Resets one live app user's coins and diamonds to 0 in Supabase atomically (compare-and-swap), records the amounts actually removed as a transaction row, and fails loudly if that history row cannot be written.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const { profile, coinsRemoved, diamondsRemoved } = await sbZeroProfileAtomic(args.accessToken, args.profileId);
      if (coinsRemoved !== 0 || diamondsRemoved !== 0) {
        await sbWriteBalanceHistory(args.accessToken, {
          profile_id: args.profileId,
          kind: "admin_reset",
          amount_coins: -coinsRemoved,
          amount_diamonds: -diamondsRemoved,
          reference: "Mother Panel balance reset"
        }, "The balance reset");
      }
      const db = ctx.db();
      await log(db, "User balances reset (Supabase)", `${sbStr(profile.username) || "User"} (ID ${sbStr(profile.user_id) || args.profileId}): coins ${coinsRemoved} \u2192 0, diamonds ${diamondsRemoved} \u2192 0`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDevices: defineAction({
    description: `Groups the app's real user_devices rows by device, with each account's name, display ID and first/last seen, plus the registration control and device limit stored in app_settings. Those two settings are panel-only: the app records each device but never reads them, so nothing is enforced in the app \u2014 an unset value comes back empty (registrationControl "") / 0 (deviceLimit), never an invented default.`,
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      registrationControl: string2(),
      deviceLimit: number2(),
      devices: array(object({
        deviceId: string2(),
        accountCount: number2(),
        overLimit: boolean2(),
        accounts: array(object({
          profileId: string2(),
          username: string2(),
          userId: string2(),
          firstSeen: string2(),
          lastSeen: string2()
        }))
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      let deviceRows;
      try {
        deviceRows = await sbGetAll("user_devices?select=*&order=last_seen.desc", token);
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "user_devices");
        return { ...s, registrationControl: "", deviceLimit: 0, devices: [] };
      }
      let profiles = [];
      let settingsRows = [];
      try {
        profiles = await sbGetByIds("profiles", "id,user_id,username", "id", deviceRows.map((d) => sbStr(d.profile_id)), token);
      } catch {
        profiles = [];
      }
      try {
        settingsRows = await sbGet("app_settings?select=key,value", token);
      } catch {
        settingsRows = [];
      }
      const settings2 = new Map(settingsRows.map((r) => [sbStr(r.key), sbStr(r.value)]));
      const registrationControl = settings2.get("registration_control") ?? "";
      const parsedLimit = Number(settings2.get("device_limit") ?? "");
      const deviceLimit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.floor(parsedLimit) : 0;
      const byProfile = new Map;
      for (const p of profiles)
        if (typeof p.id === "string")
          byProfile.set(p.id, p);
      const byDevice = new Map;
      for (const d of deviceRows) {
        const deviceId = sbStr(d.device_id);
        if (!deviceId)
          continue;
        const prof = typeof d.profile_id === "string" ? byProfile.get(d.profile_id) : undefined;
        const list = byDevice.get(deviceId) ?? [];
        list.push({
          profileId: sbStr(d.profile_id),
          username: sbStr(prof?.username) || "Unknown user",
          userId: sbStr(prof?.user_id),
          firstSeen: sbStr(d.first_seen),
          lastSeen: sbStr(d.last_seen)
        });
        byDevice.set(deviceId, list);
      }
      const term = args.search.trim().toLowerCase();
      const devices = [...byDevice.entries()].map(([deviceId, accounts]) => ({
        deviceId,
        accountCount: accounts.length,
        overLimit: deviceLimit > 0 && accounts.length > deviceLimit,
        accounts
      })).filter((d) => !term || d.deviceId.toLowerCase().includes(term) || d.accounts.some((a) => a.username.toLowerCase().includes(term) || a.userId.toLowerCase().includes(term))).sort((a, b) => b.accountCount - a.accountCount);
      return {
        state: "ok",
        message: "",
        registrationControl,
        deviceLimit,
        devices
      };
    }
  }),
  supabaseSaveDeviceSettings: defineAction({
    description: "Saves the registration control (on/off) and lifetime device account limit into the app's real app_settings table. Panel-only values: the app never reads them, so saving here enforces nothing in the app \u2014 the limit only flags over-limit devices on the panel's Devices page.",
    request: object({
      accessToken: string2().min(10).max(4096),
      registrationControl: _enum(["on", "off"]),
      deviceLimit: number2().int().min(1).max(50)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await sbPost("app_settings", args.accessToken, [
        { key: "registration_control", value: args.registrationControl },
        { key: "device_limit", value: String(args.deviceLimit) }
      ], { Prefer: "resolution=merge-duplicates,return=representation" });
      const db = ctx.db();
      await log(db, "Device settings saved (Supabase)", `registration_control=${args.registrationControl}, device_limit=${args.deviceLimit}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDeletedUsers: defineAction({
    description: "Lists soft-deleted live app users (profiles.deleted_at set) with the 3-calendar-month recovery deadline computed from the deletion date.",
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      users: array(object({
        id: string2(),
        userId: string2(),
        username: string2(),
        country: string2(),
        coins: number2(),
        diamonds: number2(),
        deletedAt: string2(),
        recoverableUntil: string2(),
        expired: boolean2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      let rows;
      try {
        rows = await sbGetAll("profiles?select=id,user_id,username,country,coins,diamonds,deleted_at&deleted_at=not.is.null&order=deleted_at.desc", token);
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "profiles");
        return { ...s, users: [] };
      }
      const term = args.search.trim().toLowerCase();
      const now = Date.now();
      const users = rows.filter((r) => typeof r.id === "string").map((r) => {
        const deletedAt = sbStr(r.deleted_at);
        const d = new Date(deletedAt);
        const until = new Date(d.getTime());
        until.setMonth(until.getMonth() + 3);
        return {
          id: sbStr(r.id),
          userId: sbStr(r.user_id),
          username: sbStr(r.username),
          country: sbStr(r.country),
          coins: sbNum(r.coins),
          diamonds: sbNum(r.diamonds),
          deletedAt,
          recoverableUntil: Number.isNaN(until.getTime()) ? "" : until.toISOString(),
          expired: !Number.isNaN(until.getTime()) && until.getTime() < now
        };
      }).filter((u) => !term || u.username.toLowerCase().includes(term) || u.userId.toLowerCase().includes(term));
      return { state: "ok", message: "", users };
    }
  }),
  supabaseHeadFrames: defineAction({
    description: "Lists live app users who have a head frame equipped (profiles.frame_id set), joined with the Supabase frames catalogue for names, with expiry and expiring-soon flags.",
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      holders: array(object({
        profileId: string2(),
        username: string2(),
        userId: string2(),
        frameId: string2(),
        frameName: string2(),
        expiresAt: string2().nullable(),
        expiringSoon: boolean2(),
        expired: boolean2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      let rows;
      try {
        rows = await sbGetAll("profiles?select=id,user_id,username,frame_id,frame_expires_at&frame_id=not.is.null&order=username.asc", token);
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "profiles");
        return { ...s, holders: [] };
      }
      let frameRows = [];
      try {
        frameRows = await sbGet("frames?select=id,name&limit=200", token);
      } catch {
        frameRows = [];
      }
      const frameName = new Map(frameRows.map((f) => [sbStr(f.id), sbStr(f.name)]));
      const term = args.search.trim().toLowerCase();
      const now = Date.now();
      const week = 7 * 24 * 3600 * 1000;
      const holders = rows.filter((r) => typeof r.id === "string" && sbStr(r.frame_id)).map((r) => {
        const expiresAt = sbStrOrNull(r.frame_expires_at);
        const expMs = expiresAt ? new Date(expiresAt).getTime() : NaN;
        return {
          profileId: sbStr(r.id),
          username: sbStr(r.username),
          userId: sbStr(r.user_id),
          frameId: sbStr(r.frame_id),
          frameName: frameName.get(sbStr(r.frame_id)) || sbStr(r.frame_id),
          expiresAt,
          expiringSoon: !Number.isNaN(expMs) && expMs >= now && expMs - now <= week,
          expired: !Number.isNaN(expMs) && expMs < now
        };
      }).filter((h) => !term || h.username.toLowerCase().includes(term) || h.userId.toLowerCase().includes(term) || h.frameName.toLowerCase().includes(term));
      return { state: "ok", message: "", holders };
    }
  }),
  supabaseTransactions: defineAction({
    description: "Lists the app's real transactions for User Income (positive amounts) or User Expense (negative amounts), with per-user names, kind, reference, date filters and totals.",
    request: object({
      accessToken: string2().max(4096).default(""),
      direction: _enum(["income", "expense", "all"]),
      search: string2().max(80).default(""),
      from: string2().max(10).default(""),
      to: string2().max(10).default(""),
      limit: number2().int().positive().max(500).default(200)
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      totalCoins: number2(),
      totalDiamonds: number2(),
      filteredTotal: number2(),
      rows: array(object({
        id: string2(),
        profileId: string2(),
        username: string2(),
        userId: string2(),
        kind: string2(),
        amountCoins: number2(),
        amountDiamonds: number2(),
        reference: string2(),
        createdAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      const params = ["select=*", "order=created_at.desc"];
      if (args.direction === "income")
        params.push("or=(amount_coins.gt.0,amount_diamonds.gt.0)");
      if (args.direction === "expense")
        params.push("or=(amount_coins.lt.0,amount_diamonds.lt.0)");
      if (args.from)
        params.push(`created_at=gte.${encodeURIComponent(`${args.from}T00:00:00`)}`);
      if (args.to)
        params.push(`created_at=lte.${encodeURIComponent(`${args.to}T23:59:59`)}`);
      let txRows;
      try {
        txRows = await sbGetAll(`transactions?${params.join("&")}`, token);
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "transactions");
        return { ...s, totalCoins: 0, totalDiamonds: 0, filteredTotal: 0, rows: [] };
      }
      const profiles = await sbGetByIds("profiles", "id,user_id,username", "id", txRows.map((r) => sbStr(r.profile_id)), token).catch(() => []);
      const byProfile = new Map;
      for (const p of profiles)
        if (typeof p.id === "string")
          byProfile.set(p.id, p);
      const term = args.search.trim().toLowerCase();
      const filtered = txRows.filter((r) => typeof r.id === "string").map((r) => {
        const prof = typeof r.profile_id === "string" ? byProfile.get(r.profile_id) : undefined;
        return {
          id: sbStr(r.id),
          profileId: sbStr(r.profile_id),
          username: sbStr(prof?.username) || "Unknown user",
          userId: sbStr(prof?.user_id),
          kind: sbStr(r.kind),
          amountCoins: sbNum(r.amount_coins),
          amountDiamonds: sbNum(r.amount_diamonds),
          reference: sbStr(r.reference),
          createdAt: sbStr(r.created_at)
        };
      }).filter((t) => !term || t.username.toLowerCase().includes(term) || t.userId.toLowerCase().includes(term) || t.kind.toLowerCase().includes(term) || t.reference.toLowerCase().includes(term));
      return {
        state: "ok",
        message: "",
        totalCoins: filtered.reduce((s, t) => s + t.amountCoins, 0),
        totalDiamonds: filtered.reduce((s, t) => s + t.amountDiamonds, 0),
        filteredTotal: filtered.length,
        rows: filtered.slice(0, args.limit)
      };
    }
  }),
  supabaseBalanceSummary: defineAction({
    description: "Per-user live balance summary: wallet coins/diamonds from profiles plus recharge, received and sent totals computed from the real transactions table.",
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      rows: array(object({
        profileId: string2(),
        username: string2(),
        userId: string2(),
        coins: number2(),
        diamonds: number2(),
        rechargeCoins: number2(),
        receivedCoins: number2(),
        receivedDiamonds: number2(),
        sentCoins: number2(),
        sentDiamonds: number2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      let profiles;
      try {
        profiles = await sbGetAll("profiles?select=id,user_id,username,coins,diamonds,deleted_at&deleted_at=is.null&order=username.asc", token);
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "profiles");
        return { ...s, rows: [] };
      }
      let txRows = [];
      try {
        txRows = await sbGetAll("transactions?select=profile_id,kind,amount_coins,amount_diamonds&order=created_at.desc", token);
      } catch {
        txRows = [];
      }
      const agg = new Map;
      for (const t of txRows) {
        const pid = sbStr(t.profile_id);
        if (!pid)
          continue;
        const a = agg.get(pid) ?? { rechargeCoins: 0, receivedCoins: 0, receivedDiamonds: 0, sentCoins: 0, sentDiamonds: 0 };
        const c = sbNum(t.amount_coins);
        const d = sbNum(t.amount_diamonds);
        const kind = sbStr(t.kind).toLowerCase();
        if (c > 0) {
          a.receivedCoins += c;
          if (kind.includes("purchase") || kind.includes("recharge"))
            a.rechargeCoins += c;
        }
        if (d > 0)
          a.receivedDiamonds += d;
        if (c < 0)
          a.sentCoins += -c;
        if (d < 0)
          a.sentDiamonds += -d;
        agg.set(pid, a);
      }
      const term = args.search.trim().toLowerCase();
      const rows = profiles.filter((r) => typeof r.id === "string").map((r) => {
        const a = agg.get(sbStr(r.id));
        return {
          profileId: sbStr(r.id),
          username: sbStr(r.username),
          userId: sbStr(r.user_id),
          coins: sbNum(r.coins),
          diamonds: sbNum(r.diamonds),
          rechargeCoins: a?.rechargeCoins ?? 0,
          receivedCoins: a?.receivedCoins ?? 0,
          receivedDiamonds: a?.receivedDiamonds ?? 0,
          sentCoins: a?.sentCoins ?? 0,
          sentDiamonds: a?.sentDiamonds ?? 0
        };
      }).filter((u) => !term || u.username.toLowerCase().includes(term) || u.userId.toLowerCase().includes(term));
      return { state: "ok", message: "", rows };
    }
  }),
  supabaseResetAllBalances: defineAction({
    description: "DANGER: sets every live app user's coins and diamonds to 0 in Supabase. Owner-only \u2014 the caller's token is verified as the panel owner before anything runs \u2014 and only runs when the exact confirmation text RESET ALL USER BALANCE is sent, exactly as Hapa requires. Pages through ALL profiles (no 2,000-user cap), zeroes each balance atomically, writes a transactions history row per user, and logs the outcome \u2014 including any partial failure \u2014 to the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      confirmText: string2().max(60)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      if (args.confirmText !== "RESET ALL USER BALANCE")
        throw new Error("Type the exact text RESET ALL USER BALANCE to run this.");
      const db = ctx.db();
      const PAGE = 1000;
      let offset = 0;
      let scanned = 0;
      let changed = 0;
      const failures = [];
      for (;; ) {
        let page;
        try {
          page = await sbGet(`profiles?select=id,coins,diamonds&order=id.asc&limit=${PAGE}&offset=${offset}`, args.accessToken);
        } catch (e) {
          const msg = sbReadError(e, "Could not read the profiles in Supabase").message;
          await log(db, "RESET ALL USER BALANCE (Supabase) \u2014 stopped part-way", `${changed} balances reset, ${failures.length} failed, then the profile list could not be read at offset ${offset}: ${msg}`);
          ctx.invalidateQueries();
          throw new Error(`Reset stopped part-way: ${changed} balances were reset before this error \u2014 ${msg} The partial outcome is recorded in the Activity Log.`);
        }
        for (const p of page) {
          if (typeof p.id !== "string")
            continue;
          scanned += 1;
          if (sbNum(p.coins) === 0 && sbNum(p.diamonds) === 0)
            continue;
          try {
            const { coinsRemoved, diamondsRemoved } = await sbZeroProfileAtomic(args.accessToken, p.id);
            if (coinsRemoved === 0 && diamondsRemoved === 0)
              continue;
            await sbWriteBalanceHistory(args.accessToken, {
              profile_id: p.id,
              kind: "admin_reset",
              amount_coins: -coinsRemoved,
              amount_diamonds: -diamondsRemoved,
              reference: "Mother Panel \u2014 reset all balances"
            }, `User ${p.id}'s balance reset`);
            changed += 1;
          } catch (e) {
            failures.push(`${p.id}: ${e instanceof Error ? e.message : String(e)}`);
          }
        }
        if (page.length < PAGE)
          break;
        offset += PAGE;
      }
      await log(db, failures.length > 0 ? "RESET ALL USER BALANCE (Supabase) \u2014 partial failure" : "RESET ALL USER BALANCE (Supabase)", `${changed} of ${scanned} user balances set to 0 coins and 0 diamonds${failures.length > 0 ? `; ${failures.length} FAILED \u2014 ${failures.slice(0, 10).join(" \xB7 ")}${failures.length > 10 ? ` \xB7 \u2026and ${failures.length - 10} more` : ""}` : ""}`);
      ctx.invalidateQueries();
      if (failures.length > 0)
        throw new Error(`Reset finished with problems: ${changed} balances were reset, but ${failures.length} users could not be fully reset (first: ${failures[0]}). The full outcome is in the Activity Log \u2014 run the reset again to retry the rest.`);
      return { ok: true };
    }
  }),
  supabaseBans: defineAction({
    description: "Lists bans from the app's real bans table with active counts by type (user, IP, email, device).",
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      counts: object({
        user: number2(),
        ip: number2(),
        email: number2(),
        device: number2()
      }),
      bans: array(object({
        id: string2(),
        banType: string2(),
        value: string2(),
        reason: string2(),
        active: boolean2(),
        createdAt: string2(),
        createdBy: string2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      let rows;
      try {
        rows = await sbGetAll("bans?select=*&order=created_at.desc", token);
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "bans");
        return { ...s, counts: { user: 0, ip: 0, email: 0, device: 0 }, bans: [] };
      }
      const all = rows.filter((r) => typeof r.id === "string").map((r) => ({
        id: sbStr(r.id),
        banType: sbStr(r.ban_type),
        value: sbStr(r.value),
        reason: sbStr(r.reason),
        active: r.active === true,
        createdAt: sbStr(r.created_at),
        createdBy: sbStr(r.created_by)
      }));
      const counts = {
        user: all.filter((b) => b.active && b.banType === "user").length,
        ip: all.filter((b) => b.active && b.banType === "ip").length,
        email: all.filter((b) => b.active && b.banType === "email").length,
        device: all.filter((b) => b.active && b.banType === "device").length
      };
      const term = args.search.trim().toLowerCase();
      const bans = all.filter((b) => !term || b.value.toLowerCase().includes(term) || b.reason.toLowerCase().includes(term) || b.banType.toLowerCase().includes(term));
      return { state: "ok", message: "", counts, bans };
    }
  }),
  supabaseAddBan: defineAction({
    description: "Adds a ban to the app's real bans table. For a user ban it also sets profiles.is_banned = true on that profile.",
    request: object({
      accessToken: string2().min(10).max(4096),
      banType: _enum(["user", "ip", "email", "device"]),
      value: string2().trim().min(1).max(200),
      reason: string2().trim().max(300).default(""),
      createdBy: string2().trim().max(120).default("")
    }),
    response: okResponse,
    async handler(ctx, args) {
      const inserted = await sbPost("bans", args.accessToken, {
        ban_type: args.banType,
        value: args.value,
        reason: args.reason,
        created_by: args.createdBy,
        active: true
      });
      if (inserted.length === 0)
        throw new Error("Supabase did not save the ban \u2014 the write may be blocked by permissions.");
      if (args.banType === "user") {
        await sbPatch(`profiles?id=eq.${encodeURIComponent(args.value)}`, args.accessToken, { is_banned: true });
      }
      const db = ctx.db();
      await log(db, "Ban added (Supabase)", `${args.banType} ban on ${args.value}${args.reason ? ` \u2014 ${args.reason}` : ""}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseLiftBan: defineAction({
    description: "Lifts a ban: sets the bans row inactive, and for a user ban also clears profiles.is_banned.",
    request: object({
      accessToken: string2().min(10).max(4096),
      banId: string2().min(1).max(80),
      banType: string2().max(20),
      value: string2().max(200)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const updated = await sbPatch(`bans?id=eq.${encodeURIComponent(args.banId)}`, args.accessToken, { active: false });
      if (updated.length === 0)
        throw new Error("Supabase did not update any ban \u2014 the write may be blocked by permissions.");
      if (args.banType === "user" && args.value) {
        await sbPatch(`profiles?id=eq.${encodeURIComponent(args.value)}`, args.accessToken, { is_banned: false });
      }
      const db = ctx.db();
      await log(db, "Ban lifted (Supabase)", `${args.banType} ban on ${args.value} lifted`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseUserTags: defineAction({
    description: "Lists tags sent to live app users from the real user_tags table, with the receiving user's name and display ID.",
    request: object({
      accessToken: string2().max(4096).default(""),
      search: string2().max(80).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      tags: array(object({
        id: string2(),
        profileId: string2(),
        username: string2(),
        userId: string2(),
        tag: string2(),
        category: string2(),
        sentAt: string2(),
        sentBy: string2(),
        active: boolean2()
      }))
    }),
    async handler(_ctx, args) {
      const token = args.accessToken || SB_ANON_KEY;
      let rows;
      try {
        rows = await sbGetAll("user_tags?select=*&order=sent_at.desc", token);
      } catch (e) {
        const s = sbReadState(e, !!args.accessToken, "user_tags");
        return { ...s, tags: [] };
      }
      let profiles = [];
      try {
        profiles = await sbGetByIds("profiles", "id,user_id,username", "id", rows.map((r) => sbStr(r.profile_id)), token);
      } catch {
        profiles = [];
      }
      const byProfile = new Map;
      for (const p of profiles)
        if (typeof p.id === "string")
          byProfile.set(p.id, p);
      const term = args.search.trim().toLowerCase();
      const tags = rows.filter((r) => typeof r.id === "string").map((r) => {
        const prof = typeof r.profile_id === "string" ? byProfile.get(r.profile_id) : undefined;
        return {
          id: sbStr(r.id),
          profileId: sbStr(r.profile_id),
          username: sbStr(prof?.username) || "Unknown user",
          userId: sbStr(prof?.user_id),
          tag: sbStr(r.tag),
          category: sbStr(r.category),
          sentAt: sbStr(r.sent_at),
          sentBy: sbStr(r.sent_by),
          active: r.active === true
        };
      }).filter((t) => !term || t.tag.toLowerCase().includes(term) || t.username.toLowerCase().includes(term) || t.userId.toLowerCase().includes(term));
      return { state: "ok", message: "", tags };
    }
  }),
  supabaseSendTag: defineAction({
    description: "Sends a tag to a live app user by inserting a row into the real user_tags table; the app shows the user's active tags on their profile.",
    request: object({
      accessToken: string2().min(10).max(4096),
      profileId: string2().min(1).max(80),
      tag: string2().trim().min(1).max(60),
      category: _enum(["official_staff", "skill_activity"]),
      sentBy: string2().trim().max(120).default("")
    }),
    response: okResponse,
    async handler(ctx, args) {
      const inserted = await sbPost("user_tags", args.accessToken, {
        profile_id: args.profileId,
        tag: args.tag,
        category: args.category,
        sent_by: args.sentBy,
        active: true
      });
      if (inserted.length === 0)
        throw new Error("Supabase did not save the tag \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "Tag sent (Supabase)", `"${args.tag}" (${args.category}) \u2192 profile ${args.profileId}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseRemoveTag: defineAction({
    description: "Removes a sent tag from a live app user by setting its user_tags row inactive; the app then stops showing it.",
    request: object({
      accessToken: string2().min(10).max(4096),
      tagRowId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      const updated = await sbPatch(`user_tags?id=eq.${encodeURIComponent(args.tagRowId)}`, args.accessToken, { active: false });
      if (updated.length === 0)
        throw new Error("Supabase did not update any tag \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "Tag removed (Supabase)", `user_tags row ${args.tagRowId} set inactive`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  listModuleRecords: defineAction({
    description: "Lists the real panel records of one Hapa-copied module section (Moderation, Fancy Number, Invitation, Customer Care, Family, Room Support, Rocket, \u2026), newest first, with an optional search.",
    request: object({
      module: string2().min(1).max(60),
      section: string2().min(1).max(60).default("main"),
      search: string2().max(120).default(""),
      limit: number2().int().positive().max(500).default(200)
    }),
    response: object({
      records: array(object({
        id: number2(),
        module: string2(),
        section: string2(),
        title: string2(),
        detail: string2(),
        status: string2(),
        userRef: string2(),
        amount: number2(),
        expiresAt: string2().nullable(),
        meta: string2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx, args) {
      const db = ctx.db();
      const conds = [
        eq2(moduleRecords.module, args.module),
        eq2(moduleRecords.section, args.section)
      ];
      if (args.search) {
        const pat = `%${args.search}%`;
        const searchCond = or2(like2(moduleRecords.title, pat), like2(moduleRecords.detail, pat), like2(moduleRecords.userRef, pat));
        if (searchCond)
          conds.push(searchCond);
      }
      const rows = await db.select().from(moduleRecords).where(and2(...conds)).orderBy(desc2(moduleRecords.id)).limit(args.limit);
      return {
        records: rows.map((r) => ({
          ...r,
          createdAt: r.createdAt.toISOString()
        }))
      };
    }
  }),
  upsertModuleRecord: defineAction({
    description: "Creates or updates one record in a Hapa-copied module section, with its status, linked user, amount and expiry; every save is written to the admin log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: number2().int().positive().optional(),
      module: string2().min(1).max(60),
      section: string2().min(1).max(60).default("main"),
      title: string2().trim().min(1).max(200),
      detail: string2().max(2000).default(""),
      status: string2().max(60).default(""),
      userRef: string2().max(120).default(""),
      amount: number2().int().min(0).max(2000000000).default(0),
      expiresAt: string2().max(40).nullable().default(null),
      meta: string2().max(4000).default("{}")
    }),
    response: object({ id: number2() }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const values = {
        module: args.module,
        section: args.section,
        title: args.title,
        detail: args.detail,
        status: args.status,
        userRef: args.userRef,
        amount: args.amount,
        expiresAt: args.expiresAt,
        meta: args.meta
      };
      if (args.id) {
        await db.update(moduleRecords).set(values).where(eq2(moduleRecords.id, args.id));
        await log(db, `Module record updated \xB7 ${args.module}/${args.section}`, args.title);
        ctx.invalidateQueries();
        return { id: args.id };
      }
      const [row] = await db.insert(moduleRecords).values(values).returning({ id: moduleRecords.id });
      await log(db, `Module record added \xB7 ${args.module}/${args.section}`, args.title);
      ctx.invalidateQueries();
      return { id: row?.id ?? 0 };
    }
  }),
  deleteModuleRecord: defineAction({
    description: "Deletes one record from a Hapa-copied module section and logs it.",
    request: object({ accessToken: string2().min(10).max(4096), id: number2().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const [row] = await db.select().from(moduleRecords).where(eq2(moduleRecords.id, args.id));
      await db.delete(moduleRecords).where(eq2(moduleRecords.id, args.id));
      await log(db, `Module record deleted \xB7 ${row?.module ?? "?"}/${row?.section ?? "?"}`, row?.title ?? `#${args.id}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  setModuleRecordStatus: defineAction({
    description: "Changes only the status of a module record (approve, pay, unban, restore, recycle, settle\u2026) and logs the transition.",
    request: object({
      accessToken: string2().min(10).max(4096),
      id: number2().int().positive(),
      status: string2().min(1).max(60)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const db = ctx.db();
      const [row] = await db.select().from(moduleRecords).where(eq2(moduleRecords.id, args.id));
      if (!row)
        throw new Error("That record no longer exists.");
      await db.update(moduleRecords).set({ status: args.status }).where(eq2(moduleRecords.id, args.id));
      await log(db, `Module status \xB7 ${row.module}/${row.section}`, `${row.title}: ${row.status || "\u2014"} \u2192 ${args.status}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseCallHistory: defineAction({
    description: "Lists the app's real call history from the live Supabase calls table, newest first, with caller and host names resolved from profiles. kind=video returns video calls only (voice calls bill at half the host's tier rate, the app's own rule). Owner session required.",
    request: object({
      accessToken: string2().max(4096).default(""),
      kind: _enum(["all", "video"]).default("all"),
      status: string2().max(30).default(""),
      limit: number2().int().positive().max(500).default(200)
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      statuses: array(string2()),
      totalCalls: number2(),
      totalDurationSeconds: number2(),
      totalCostCoins: number2(),
      rows: array(object({
        id: string2(),
        callerName: string2(),
        callerUserId: string2(),
        hostName: string2(),
        hostUserId: string2(),
        hostCode: string2(),
        callType: _enum(["video", "voice"]),
        durationSeconds: number2(),
        billedMinutes: number2(),
        ratePerMinute: number2(),
        costCoins: number2(),
        hostEarningsDiamonds: number2(),
        status: string2(),
        createdAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      const empty = {
        statuses: [],
        totalCalls: 0,
        totalDurationSeconds: 0,
        totalCostCoins: 0,
        rows: []
      };
      try {
        await requireSbOwner(args.accessToken);
      } catch {
        return { state: "expired", message: SESSION_ENDED_MESSAGE, ...empty };
      }
      const token = args.accessToken;
      let callRows;
      try {
        callRows = await sbGetAll("calls?select=*&order=created_at.desc", token);
      } catch (e) {
        const s = sbReadState(e, true, "calls");
        return { ...s, ...empty };
      }
      const optional = async (path) => {
        try {
          return await sbGet(path, token);
        } catch {
          return [];
        }
      };
      const hostRows = await sbGetByIds("hosts", "id,host_id,profile_id,rate_tier", "id", callRows.map((r) => typeof r.host_id === "string" ? r.host_id : ""), token).catch(() => []);
      const rateRows = await optional("call_rates?select=id,coins_per_minute&limit=100");
      const hostByRowId = new Map;
      for (const h of hostRows)
        if (typeof h.id === "string")
          hostByRowId.set(h.id, h);
      const rateByTier = new Map;
      for (const r of rateRows)
        if (typeof r.id === "string")
          rateByTier.set(r.id, sbNum(r.coins_per_minute));
      const classified = callRows.filter((r) => typeof r.id === "string").map((r) => {
        const hostRow = typeof r.host_id === "string" ? hostByRowId.get(r.host_id) : undefined;
        const tierRate = hostRow && typeof hostRow.rate_tier === "string" ? rateByTier.get(hostRow.rate_tier) : undefined;
        const ratePerMinute = sbNum(r.rate_per_minute);
        const isVoice = tierRate !== undefined && tierRate > 0 && ratePerMinute === Math.floor(tierRate / 2);
        return {
          id: sbStr(r.id),
          callerId: sbStr(r.caller_id),
          hostProfileId: hostRow ? sbStr(hostRow.profile_id) : "",
          hostCode: sbStr(hostRow?.host_id),
          callType: isVoice ? "voice" : "video",
          durationSeconds: sbNum(r.duration_seconds),
          billedMinutes: sbNum(r.billed_minutes),
          ratePerMinute,
          costCoins: sbNum(r.cost_coins),
          hostEarningsDiamonds: sbNum(r.host_earnings_diamonds),
          status: sbStr(r.status) || "completed",
          createdAt: sbStr(r.created_at)
        };
      });
      const kindFiltered = args.kind === "video" ? classified.filter((c) => c.callType === "video") : classified;
      const STATUS_ORDER = [
        "ringing",
        "accepted",
        "completed",
        "ended",
        "missed",
        "declined",
        "failed",
        "cancelled",
        "ended_by_admin"
      ];
      const present = new Set(kindFiltered.map((c) => c.status));
      const statuses = [
        ...STATUS_ORDER.filter((s) => present.has(s)),
        ...[...present].filter((s) => !STATUS_ORDER.includes(s)).sort()
      ];
      const filtered = args.status ? kindFiltered.filter((c) => c.status === args.status) : kindFiltered;
      const shown = filtered.slice(0, args.limit);
      const shownProfiles = await sbGetByIds("profiles", "id,user_id,username", "id", [...shown.map((c) => c.callerId), ...shown.map((c) => c.hostProfileId)], token).catch(() => []);
      const profileById = new Map;
      for (const p of shownProfiles)
        if (typeof p.id === "string")
          profileById.set(p.id, p);
      const rows = shown.map((c) => {
        const caller = c.callerId ? profileById.get(c.callerId) : undefined;
        const hostProfile = c.hostProfileId ? profileById.get(c.hostProfileId) : undefined;
        return {
          id: c.id,
          callerName: sbStr(caller?.username) || "Unknown user",
          callerUserId: sbStr(caller?.user_id),
          hostName: sbStr(hostProfile?.username) || c.hostCode || "Unknown host",
          hostUserId: sbStr(hostProfile?.user_id),
          hostCode: c.hostCode,
          callType: c.callType,
          durationSeconds: c.durationSeconds,
          billedMinutes: c.billedMinutes,
          ratePerMinute: c.ratePerMinute,
          costCoins: c.costCoins,
          hostEarningsDiamonds: c.hostEarningsDiamonds,
          status: c.status,
          createdAt: c.createdAt
        };
      });
      return {
        state: "ok",
        message: "",
        statuses,
        totalCalls: filtered.length,
        totalDurationSeconds: filtered.reduce((s, c) => s + c.durationSeconds, 0),
        totalCostCoins: filtered.reduce((s, c) => s + c.costCoins, 0),
        rows
      };
    }
  }),
  supabaseListReports: defineAction({
    description: "Lists user reports & complaints from the app's live Supabase reports table, newest first, with per-status counts and an optional status filter. Owner session required.",
    request: object({
      accessToken: string2().max(4096).default(""),
      status: _enum(["all", "pending", "reviewed", "resolved", "rejected"]).default("all")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      counts: object({
        pending: number2(),
        reviewed: number2(),
        resolved: number2(),
        rejected: number2()
      }),
      reports: array(object({
        id: string2(),
        reporterName: string2(),
        reporterUserId: string2(),
        reporterDisplayId: string2(),
        targetType: string2(),
        targetId: string2(),
        targetName: string2(),
        reason: string2(),
        details: string2(),
        status: string2(),
        createdAt: string2(),
        hostId: string2()
      }))
    }),
    async handler(_ctx, args) {
      const emptyCounts = { pending: 0, reviewed: 0, resolved: 0, rejected: 0 };
      try {
        await requireSbOwner(args.accessToken);
      } catch {
        return {
          state: "expired",
          message: SESSION_ENDED_MESSAGE,
          counts: emptyCounts,
          reports: []
        };
      }
      const token = args.accessToken;
      let rows;
      try {
        rows = await sbGetAll("reports?select=*&order=created_at.desc", token);
      } catch (e) {
        const s = sbReadState(e, true, "reports");
        return { ...s, counts: emptyCounts, reports: [] };
      }
      const profiles = await sbGetByIds("profiles", "id,user_id,username", "id", rows.map((r) => sbStr(r.reporter_id)), token).catch(() => []);
      const profileById = new Map;
      for (const p of profiles)
        if (typeof p.id === "string")
          profileById.set(p.id, p);
      const hostRows = await sbGetAll("hosts?select=host_id,profile_id&order=created_at.desc", token).catch(() => []);
      const hostIdByHostId = new Set;
      const hostIdByProfileId = new Map;
      for (const h of hostRows) {
        if (typeof h.host_id === "string")
          hostIdByHostId.add(h.host_id);
        if (typeof h.host_id === "string" && typeof h.profile_id === "string")
          hostIdByProfileId.set(h.profile_id, h.host_id);
      }
      const unresolvedTargets = [
        ...new Set(rows.map((r) => sbStr(r.target_id)).filter((t) => t && !hostIdByHostId.has(t) && !hostIdByProfileId.has(t)))
      ];
      const hostIdByUserId = new Map;
      if (unresolvedTargets.length > 0) {
        const byUserId = await sbGetByIds("profiles", "id,user_id", "user_id", unresolvedTargets, token).catch(() => []);
        for (const p of byUserId) {
          const hostId = hostIdByProfileId.get(sbStr(p.id));
          if (hostId)
            hostIdByUserId.set(sbStr(p.user_id), hostId);
        }
      }
      const resolveHostId = (targetId) => {
        if (!targetId)
          return "";
        if (hostIdByHostId.has(targetId))
          return targetId;
        return hostIdByProfileId.get(targetId) ?? hostIdByUserId.get(targetId) ?? "";
      };
      const all = rows.filter((r) => typeof r.id === "string").map((r) => {
        const reporter = typeof r.reporter_id === "string" ? profileById.get(r.reporter_id) : undefined;
        return {
          id: sbStr(r.id),
          reporterName: sbStr(reporter?.username),
          reporterUserId: sbStr(reporter?.user_id),
          reporterDisplayId: sbStr(r.reporter_display_id),
          targetType: sbStr(r.target_type),
          targetId: sbStr(r.target_id),
          targetName: sbStr(r.target_name),
          reason: sbStr(r.reason),
          details: sbStr(r.details),
          status: sbStr(r.status) || "pending",
          createdAt: sbStr(r.created_at),
          hostId: resolveHostId(sbStr(r.target_id))
        };
      });
      const counts = {
        pending: all.filter((r) => r.status === "pending").length,
        reviewed: all.filter((r) => r.status === "reviewed").length,
        resolved: all.filter((r) => r.status === "resolved").length,
        rejected: all.filter((r) => r.status === "rejected").length
      };
      const reports = args.status === "all" ? all : all.filter((r) => r.status === args.status);
      return { state: "ok", message: "", counts, reports };
    }
  }),
  supabaseSetReportStatus: defineAction({
    description: "Changes the status of one report in the live Supabase reports table (pending, reviewed, resolved or rejected). Owner session required; the change is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      reportId: string2().min(1).max(80),
      status: _enum(["pending", "reviewed", "resolved", "rejected"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const updated = await sbPatch(`reports?id=eq.${encodeURIComponent(args.reportId)}`, args.accessToken, { status: args.status });
      if (updated.length === 0)
        throw new Error("Supabase did not update any report \u2014 the write may be blocked by permissions.");
      const db = ctx.db();
      await log(db, "Report status changed (Supabase)", `report ${args.reportId} \u2192 ${args.status}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseDeleteReport: defineAction({
    description: "Deletes one report from the live Supabase reports table, permanently removing the complaint record. Owner session required; the deletion is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      reportId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const deleted = await sbDelete(`reports?id=eq.${encodeURIComponent(args.reportId)}`, args.accessToken);
      if (deleted.length === 0)
        throw new Error("Supabase did not delete any report \u2014 it may already be gone, or the delete is blocked by permissions.");
      const db = ctx.db();
      const gone = deleted[0];
      await log(db, "Report deleted (Supabase)", `report ${args.reportId} removed \u2014 reason: ${sbStr(gone?.reason) || "\u2014"}, target: ${sbStr(gone?.target_name) || sbStr(gone?.target_id) || "\u2014"}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListSecurityEvents: defineAction({
    description: "Lists attack / rule-breaking attempts from the app's live Supabase security_events table, newest first (max 200), joined with profiles so each event shows the actor's name and 8-digit user ID. Owner session required.",
    request: object({
      accessToken: string2().max(4096).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      totalAlerts: number2(),
      rejectedSettles: number2(),
      events: array(object({
        id: string2(),
        actorId: string2(),
        actorName: string2(),
        actorUserId: string2(),
        actorIsBanned: boolean2(),
        eventType: string2(),
        reason: string2(),
        cost: number2().nullable(),
        coins: number2().nullable(),
        ip: string2(),
        device: string2(),
        appVersion: string2(),
        createdAt: string2()
      }))
    }),
    async handler(_ctx, args) {
      try {
        await requireSbOwner(args.accessToken);
      } catch {
        return {
          state: "expired",
          message: SESSION_ENDED_MESSAGE,
          totalAlerts: 0,
          rejectedSettles: 0,
          events: []
        };
      }
      const token = args.accessToken;
      let rows;
      let totalAlerts = 0;
      let rejectedSettles = 0;
      try {
        rows = await sbGet("security_events?select=*&order=created_at.desc&limit=200", token);
        totalAlerts = await sbCount("security_events?select=id", token).catch(() => null) ?? rows.length;
        rejectedSettles = await sbCount("security_events?select=id&event_type=eq.settle_rejected", token).catch(() => null) ?? rows.filter((r) => sbStr(r.event_type) === "settle_rejected").length;
      } catch (e) {
        const s = sbReadState(e, true, "security_events");
        return { ...s, totalAlerts: 0, rejectedSettles: 0, events: [] };
      }
      const profiles = await sbGetByIds("profiles", "id,user_id,username,is_banned", "id", rows.map((r) => sbStr(r.actor_id)), token).catch(() => []);
      const profileById = new Map;
      for (const p of profiles)
        if (typeof p.id === "string")
          profileById.set(p.id, p);
      const events = rows.filter((r) => typeof r.id === "string" || typeof r.id === "number").map((r) => {
        const actorId = sbStr(r.actor_id);
        const actor = actorId ? profileById.get(actorId) : undefined;
        const detail = r.detail && typeof r.detail === "object" && !Array.isArray(r.detail) ? r.detail : {};
        const numOrNull = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
        return {
          id: String(r.id),
          actorId,
          actorName: sbStr(actor?.username),
          actorUserId: sbStr(actor?.user_id),
          actorIsBanned: actor?.is_banned === true,
          eventType: sbStr(r.event_type),
          reason: sbStr(detail.reason) || sbStr(detail.error),
          cost: numOrNull(detail.cost) ?? numOrNull(detail.cost_coins),
          coins: numOrNull(detail.coins) ?? numOrNull(detail.balance),
          ip: sbStr(r.ip),
          device: sbStr(r.device),
          appVersion: sbStr(r.app_version),
          createdAt: sbStr(r.created_at)
        };
      });
      return {
        state: "ok",
        message: "",
        totalAlerts,
        rejectedSettles,
        events
      };
    }
  }),
  supabaseBanSecurityUser: defineAction({
    description: "Bans the actor of a security event by setting is_banned = true on their live Supabase profile. Owner session required; the ban is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      actorId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const updated = await sbPatch(`profiles?id=eq.${encodeURIComponent(args.actorId)}`, args.accessToken, { is_banned: true });
      if (updated.length === 0)
        throw new Error("Supabase did not update any profile \u2014 the user may be gone, or the write is blocked by permissions.");
      const row = updated[0];
      const db = ctx.db();
      await log(db, "Security ban (Supabase)", `profile ${args.actorId} (${sbStr(row?.username) || "unknown"}, ID ${sbStr(row?.user_id) || "\u2014"}) banned from the Security Alerts page`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseUnbanSecurityUser: defineAction({
    description: "Unbans the actor of a security event by clearing is_banned on their live Supabase profile \u2014 the reverse of the Security Alerts ban, available on the same page. Owner session required; the unban is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      actorId: string2().min(1).max(80)
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const updated = await sbPatch(`profiles?id=eq.${encodeURIComponent(args.actorId)}`, args.accessToken, { is_banned: false });
      if (updated.length === 0)
        throw new Error("Supabase did not update any profile \u2014 the user may be gone, or the write is blocked by permissions.");
      const row = updated[0];
      const db = ctx.db();
      await log(db, "Security unban (Supabase)", `profile ${args.actorId} (${sbStr(row?.username) || "unknown"}, ID ${sbStr(row?.user_id) || "\u2014"}) unbanned from the Security Alerts page`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseListLiveChecks: defineAction({
    description: "Loads the live-check console from the app's live Supabase project: every live check (newest first, active ones advanced to live/expired by the clock and the host's online state) plus every host with live and verification status for requesting new checks. Owner session required.",
    request: object({
      accessToken: string2().max(4096).default("")
    }),
    response: object({
      state: _enum(["ok", "denied", "missing", "expired", "error"]),
      message: string2(),
      checks: array(liveCheckView),
      hosts: array(liveCheckHostView)
    }),
    async handler(_ctx, args) {
      const empty = { checks: [], hosts: [] };
      try {
        await requireSbOwner(args.accessToken);
      } catch {
        return { state: "expired", message: SESSION_ENDED_MESSAGE, ...empty };
      }
      const token = args.accessToken;
      let checkRows;
      let hostRows;
      try {
        checkRows = await sbGet("live_checks?select=*&order=created_at.desc&limit=200", token);
        hostRows = await sbGetAll("hosts?select=*&order=created_at.desc", token);
      } catch (e) {
        const s = sbReadState(e, true, "live_checks");
        return { ...s, ...empty };
      }
      const profiles = await sbGetByIds("profiles", "id,user_id,username,avatar_url,country", "id", hostRows.map((h) => sbStr(h.profile_id)), token).catch(() => []);
      const profileById = new Map;
      for (const p of profiles)
        if (typeof p.id === "string")
          profileById.set(p.id, p);
      const hostByHostId = new Map;
      for (const h of hostRows)
        if (typeof h.host_id === "string")
          hostByHostId.set(h.host_id, h);
      const hosts2 = hostRows.filter((h) => typeof h.id === "string").map((h) => {
        const prof = typeof h.profile_id === "string" ? profileById.get(h.profile_id) : undefined;
        return {
          rowId: sbStr(h.id),
          hostId: sbStr(h.host_id),
          profileId: sbStr(h.profile_id),
          name: sbStr(prof?.username),
          userId: sbStr(prof?.user_id),
          avatarUrl: sbStr(prof?.avatar_url),
          country: sbStr(prof?.country),
          status: sbStr(h.status) || "pending",
          verificationStatus: sbStr(h.verification_status) || "none",
          isOnline: h.is_online === true
        };
      }).sort((a, b) => {
        if (a.isOnline !== b.isOnline)
          return a.isOnline ? -1 : 1;
        return (a.name || a.hostId).localeCompare(b.name || b.hostId);
      });
      const now = Date.now();
      const flips = [];
      const checks = checkRows.filter((c) => typeof c.id === "string").map((c) => {
        let status = sbStr(c.status) || "requested";
        if (status === "requested") {
          const hostRow = hostByHostId.get(sbStr(c.host_id));
          const deadline = Date.parse(sbStr(c.deadline_at));
          if (hostRow?.is_online === true) {
            status = "live";
            flips.push(sbPatch(`live_checks?id=eq.${encodeURIComponent(sbStr(c.id))}`, token, {
              status: "live"
            }).catch(() => []));
          } else if (Number.isFinite(deadline) && deadline < now) {
            status = "expired";
            flips.push(sbPatch(`live_checks?id=eq.${encodeURIComponent(sbStr(c.id))}`, token, {
              status: "expired"
            }).catch(() => []));
          }
        }
        const hostRow = hostByHostId.get(sbStr(c.host_id));
        const prof = hostRow && typeof hostRow.profile_id === "string" ? profileById.get(hostRow.profile_id) : undefined;
        return {
          id: sbStr(c.id),
          hostId: sbStr(c.host_id),
          reportId: sbStr(c.report_id),
          status,
          requestedAt: sbStr(c.requested_at) || sbStr(c.created_at),
          deadlineAt: sbStr(c.deadline_at),
          decidedAt: sbStr(c.decided_at),
          note: sbStr(c.note),
          hostName: sbStr(prof?.username),
          hostUserId: sbStr(prof?.user_id),
          hostAvatarUrl: sbStr(prof?.avatar_url),
          hostIsOnline: hostRow?.is_online === true,
          hostVerificationStatus: sbStr(hostRow?.verification_status) || "none"
        };
      });
      if (flips.length)
        await Promise.allSettled(flips);
      const rank = (s) => s === "requested" ? 0 : s === "live" ? 1 : 2;
      checks.sort((a, b) => rank(a.status) - rank(b.status));
      return { state: "ok", message: "", checks, hosts: hosts2 };
    }
  }),
  supabaseRequestLiveCheck: defineAction({
    description: "Requests a surprise live check for one host: inserts a live_checks row (status requested, deadline 10 minutes from now), optionally linked to a report, which is then marked reviewed. One active check per host \u2014 a second request returns the existing one. Owner session required; the request is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      hostId: string2().min(1).max(80),
      reportId: string2().max(80).default("")
    }),
    response: object({
      ok: literal(true),
      alreadyActive: boolean2(),
      checkId: string2(),
      deadlineAt: string2()
    }),
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const token = args.accessToken;
      const hostRows = await sbGet(`hosts?select=id,host_id&host_id=eq.${encodeURIComponent(args.hostId)}&limit=1`, token);
      if (hostRows.length === 0)
        throw new Error("That host no longer exists.");
      const existing = await sbGet(`live_checks?select=*&host_id=eq.${encodeURIComponent(args.hostId)}&status=in.(requested,live)&order=created_at.desc&limit=1`, token);
      const active = existing[0];
      if (active && typeof active.id === "string") {
        return {
          ok: true,
          alreadyActive: true,
          checkId: sbStr(active.id),
          deadlineAt: sbStr(active.deadline_at)
        };
      }
      const deadline = new Date(Date.now() + LIVE_CHECK_WINDOW_MINUTES * 60000);
      const inserted = await sbPost("live_checks", token, {
        host_id: args.hostId,
        report_id: args.reportId ? args.reportId : null,
        status: "requested",
        deadline_at: deadline.toISOString()
      });
      const row = inserted[0];
      if (!row)
        throw new Error("Supabase did not return the new check.");
      if (args.reportId) {
        await sbPatch(`reports?id=eq.${encodeURIComponent(args.reportId)}`, token, { status: "reviewed" }).catch(() => []);
      }
      const db = ctx.db();
      await log(db, "Live check requested (Supabase)", `host ${args.hostId}${args.reportId ? ` from report ${args.reportId}` : ""}, deadline ${deadline.toISOString()}`);
      ctx.invalidateQueries();
      return {
        ok: true,
        alreadyActive: false,
        checkId: sbStr(row.id),
        deadlineAt: deadline.toISOString()
      };
    }
  }),
  supabaseMarkLiveCheck: defineAction({
    description: "Records the owner's verdict on a live check. Passed marks the check passed and resolves its linked report. Fake marks the check failed, suspends the host, sets the host's verification status to rejected and takes them offline, and resolves the linked report. Owner session required; the verdict is recorded in the Activity Log.",
    request: object({
      accessToken: string2().min(10).max(4096),
      checkId: string2().min(1).max(80),
      verdict: _enum(["passed", "fake"])
    }),
    response: okResponse,
    async handler(ctx, args) {
      await requireSbOwner(args.accessToken);
      const token = args.accessToken;
      const rows = await sbGet(`live_checks?select=*&id=eq.${encodeURIComponent(args.checkId)}&limit=1`, token);
      const check = rows[0];
      if (!check)
        throw new Error("That live check no longer exists.");
      const hostId = sbStr(check.host_id);
      const reportId = sbStr(check.report_id);
      const nowIso = new Date().toISOString();
      if (args.verdict === "passed") {
        await sbPatch(`live_checks?id=eq.${encodeURIComponent(args.checkId)}`, token, { status: "passed", decided_at: nowIso });
      } else {
        await sbPatch(`live_checks?id=eq.${encodeURIComponent(args.checkId)}`, token, { status: "failed", decided_at: nowIso });
        await sbPatch(`hosts?host_id=eq.${encodeURIComponent(hostId)}`, token, { status: "suspended", verification_status: "rejected", is_online: false });
      }
      if (reportId) {
        await sbPatch(`reports?id=eq.${encodeURIComponent(reportId)}`, token, {
          status: "resolved"
        }).catch(() => []);
      }
      const db = ctx.db();
      await log(db, args.verdict === "passed" ? "Live check passed (Supabase)" : "Live check fake \u2014 host suspended (Supabase)", `check ${args.checkId}, host ${hostId}${reportId ? `, report ${reportId}` : ""}`);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  supabaseLiveCheckWatchInfo: defineAction({
    description: "Returns the Agora App ID and the public live channel name for one host, after confirming with live Supabase data that the host is online now \u2014 used by the Live Checks page to watch the host's public live room as an anonymous audience member. Owner session required.",
    request: object({
      accessToken: string2().min(10).max(4096),
      hostId: string2().min(1).max(80)
    }),
    response: object({
      state: _enum(["live", "offline"]),
      appId: string2(),
      channel: string2()
    }),
    async handler(_ctx, args) {
      await requireSbOwner(args.accessToken);
      const rows = await sbGet(`hosts?select=host_id,is_online&host_id=eq.${encodeURIComponent(args.hostId)}&limit=1`, args.accessToken);
      const row = rows[0];
      if (!row)
        throw new Error("That host no longer exists.");
      return {
        state: row.is_online === true ? "live" : "offline",
        appId: AGORA_APP_ID,
        channel: `livo-call-${args.hostId}`
      };
    }
  }),
  seedAppConfig: defineAction({
    description: "One-time seed of the panel-local catalogs from the Livo app's own config files (the 10 VIP privileges, the rare-vehicle entrance, the starter banner, exchange/withdraw options, economy settings). Guarded by a settings marker; never overwrites panel edits. The live catalogs (VIP levels, frames, spin prizes, level thresholds) are NOT seeded here \u2014 they live in Supabase and their pages read them from there. Non-blocking by design: signed out, or with a session that cannot be verified, it skips and returns seeded:false instead of throwing, so the panel always opens.",
    request: object({ accessToken: string2().max(4096).default("") }),
    response: object({ seeded: boolean2() }),
    async handler(ctx, args) {
      const db = ctx.db();
      const [marker] = await db.select().from(settings).where(eq2(settings.key, "appConfigV1"));
      if (marker)
        return { seeded: false };
      if (args.accessToken.length < 10)
        return { seeded: false };
      try {
        await requireSbOwner(args.accessToken);
      } catch {
        return { seeded: false };
      }
      const privDefs = [
        { id: "rare_vehicle", title: "Rare Vehicle", description: "Ride a rare vehicle when you enter a live room.", icon: "\uD83D\uDE97" },
        { id: "vip_title", title: "VIP Title", description: "Showcase your exclusive VIP title across the platform.", icon: "\uD83C\uDFF7\uFE0F" },
        { id: "avatar_frame", title: "Avatar Frame", description: "Unlock a unique avatar frame for a standout profile.", icon: "\uD83D\uDDBC\uFE0F" },
        { id: "distinguished_card", title: "Distinguished Card", description: "Show a special VIP card on your profile.", icon: "\uD83D\uDCB3" },
        { id: "entrance_show", title: "Entrance Show", description: "A grand entrance effect when you join a live room.", icon: "\u2728" },
        { id: "chat_bubble", title: "Chat Bubble", description: "Send messages in a special VIP chat bubble.", icon: "\uD83D\uDCAC" },
        { id: "gift_tassel", title: "Gift Tassel", description: "Add a golden tassel effect to the gifts you send.", icon: "\uD83C\uDF80" },
        { id: "privileged_gifts", title: "Privileged Gifts", description: "Unlock VIP-only gifts to send to hosts.", icon: "\uD83C\uDF81" },
        { id: "room_priority_display", title: "Room Priority Display", description: "Your messages show first in busy live rooms.", icon: "\uD83D\uDD1D" },
        { id: "birthday_gift", title: "Birthday Gift", description: "Get a special gift from Livo on your birthday.", icon: "\uD83C\uDF82" }
      ];
      await db.insert(vipPrivileges).values(privDefs.map((p, i) => ({ ...p, sortOrder: i + 1, isActive: true })));
      await db.insert(vehicles).values([
        { id: "rare_vehicle", name: "Rare Vehicle", emoji: "\uD83D\uDE97", minVipLevel: 5, note: "Entrance animation when a King (VIP5) or higher member starts a call or enters a room.", isActive: true }
      ]);
      await db.insert(banners).values([
        { title: "\uD83C\uDFA1 Lucky Spin \u2022 Daily Reward", subtitle: "1 free spin today \u2014 win coins!", placement: "home_top", linkTarget: "rewards", bgColor: "#16a34a", sortOrder: 1, isActive: true }
      ]);
      await db.insert(exchangeOptions).values([
        { diamonds: 5500, beans: 1e4, sortOrder: 1, isActive: true },
        { diamonds: 16500, beans: 30000, sortOrder: 2, isActive: true },
        { diamonds: 55000, beans: 1e5, sortOrder: 3, isActive: true },
        { diamonds: 165000, beans: 300000, sortOrder: 4, isActive: true },
        { diamonds: 550000, beans: 1e6, sortOrder: 5, isActive: true }
      ]);
      await db.insert(withdrawOptions).values([
        { usd: "10", beans: 1e5, sortOrder: 1, isActive: true },
        { usd: "30", beans: 300000, sortOrder: 2, isActive: true },
        { usd: "50", beans: 500000, sortOrder: 3, isActive: true },
        { usd: "100", beans: 1e6, sortOrder: 4, isActive: true },
        { usd: "200", beans: 2000000, sortOrder: 5, isActive: true },
        { usd: "500", beans: 5000000, sortOrder: 6, isActive: true },
        { usd: "800", beans: 8000000, sortOrder: 7, isActive: true },
        { usd: "1600", beans: 16000000, sortOrder: 8, isActive: true }
      ]);
      const defaults = [
        ["freeSpinsPerDay", "1"],
        ["checkinRewards", "[10,15,20,30,40,60,100]"],
        ["coinToDiamondRate", "1"],
        ["platformCommissionPct", "30"],
        ["minWithdrawDiamonds", "10000"],
        ["voiceRateDivisor", "2"],
        ["withdrawMethods", "bKash, Nagad, Bank, USDT"],
        ["levelRuleMale", "The level is based on historical top-up or consumption, taking the maximum of top-up or consumption. Consumption includes gift sending, video call spending, and group packet spending."],
        ["levelRuleFemale", "The level is based on monthly received beans, taking the maximum of this month or last month."],
        ["levelLowBalanceNote", "When your balance is \u2264 2000 diamonds, Level will become Lv0."]
      ];
      const existingSettings = await db.select().from(settings);
      const have = new Set(existingSettings.map((s) => s.key));
      for (const [key, value] of defaults) {
        if (!have.has(key)) {
          await db.insert(settings).values({ key, value });
        }
      }
      await db.insert(settings).values({ key: "appConfigV1", value: "done" });
      await log(db, "App config loaded", "Panel-local privileges, vehicle, banner, money options and economy settings seeded from the app's config files (VIP levels, frames, spin prizes and level thresholds live in Supabase and are not seeded locally)");
      ctx.invalidateQueries();
      return { seeded: true };
    }
  })
};

// server/standalone.ts
var PORT = Number(process.env.PORT || "3002");
var BASE = import.meta.dir;
var PUBLIC_DIR = resolve(process.env.PANEL_PUBLIC_DIR || join(BASE, "public"));
var DB_PATH = process.env.PANEL_DB || join(BASE, "app.db");
var SB_URL2 = "https://wpqtynqtbmcwsoscnyih.supabase.co";
var SB_ANON_KEY2 = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwcXR5bnF0Ym1jd3Nvc2NueWloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ5MjEwNDAsImV4cCI6MjExMDQ5NzA0MH0.vSyqlzP-YHpsHBATJy9onbdAEMW-clKzNyLXW28DG9E";
var SB_HEADERS = {
  apikey: SB_ANON_KEY2,
  Authorization: `Bearer ${SB_ANON_KEY2}`
};
var db = drizzle(new Database2(DB_PATH, { create: false }));
function notImplemented(name) {
  throw new Error(`${name} is not available in the standalone panel`);
}
function makeCtx() {
  return {
    slug: "livo-mother-panel",
    invocationId: crypto.randomUUID(),
    spaceDir: BASE,
    db: () => db,
    viewer: undefined,
    blobs: new Proxy({}, {
      get() {
        return () => notImplemented("ctx.blobs");
      }
    }),
    invalidateQueries: () => {},
    agent: new Proxy({}, {
      get() {
        return () => notImplemented("ctx.agent");
      }
    }),
    tool: new Proxy({}, {
      get() {
        return () => notImplemented("ctx.tool");
      }
    }),
    inference: new Proxy({}, {
      get() {
        return () => notImplemented("ctx.inference");
      }
    }),
    emit: () => {}
  };
}
var JSON_HEADERS = { "content-type": "application/json" };
function json2(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}
async function handleAction(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return json2({ error: "invalid JSON body" }, 400);
  }
  const actionName = typeof body?.action === "string" ? body.action : "";
  const def = Actions[actionName];
  if (!def || typeof def.handler !== "function") {
    return json2({ error: `unknown action: ${actionName}` }, 404);
  }
  let parsed;
  try {
    parsed = def.request.parse(body?.args ?? {});
  } catch (e) {
    const issues = (e?.issues ?? []).map((i) => ({
      path: Array.isArray(i?.path) ? i.path : [],
      message: typeof i?.message === "string" ? i.message : String(i)
    }));
    return json2({ error: "invalid args: " + JSON.stringify(issues), issues }, 400);
  }
  let result;
  try {
    result = await def.handler(makeCtx(), parsed);
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error(`[actions] ${actionName} failed: ${message}`);
    return json2({ error: message }, 400);
  }
  try {
    const validated = def.response.parse(result);
    return json2({ data: validated });
  } catch (e) {
    console.error(`[actions] ${actionName} response validation failed:`, e);
    return json2({ error: "response validation failed" }, 500);
  }
}
var MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf"
};
async function serveStatic(pathname) {
  const rel = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const filePath = resolve(join(PUBLIC_DIR, rel));
  if (!filePath.startsWith(PUBLIC_DIR + "/") && filePath !== PUBLIC_DIR) {
    return new Response("not found", { status: 404 });
  }
  let file = Bun.file(filePath);
  if (!await file.exists()) {
    if (!extname(filePath)) {
      file = Bun.file(join(PUBLIC_DIR, "index.html"));
      if (await file.exists()) {
        return new Response(file, {
          headers: { "content-type": MIME[".html"] }
        });
      }
    }
    return new Response("not found", { status: 404 });
  }
  const type = MIME[extname(filePath).toLowerCase()] || "application/octet-stream";
  return new Response(file, { headers: { "content-type": type } });
}
var TOKEN_RE = /^[0-9a-f]{32}$/;
var MAX_VIDEO_BYTES = 20 * 1024 * 1024;
var VAPID_FILE = join(BASE, "vapid.json");
var vapid = null;
var vapidTried = false;
async function loadVapid() {
  if (vapid)
    return vapid;
  if (vapidTried)
    return null;
  vapidTried = true;
  try {
    const file = Bun.file(VAPID_FILE);
    if (!await file.exists()) {
      console.error("[push] vapid.json not found \u2014 push unavailable");
      return null;
    }
    const data = await file.json();
    if (typeof data?.publicKey !== "string" || typeof data?.privateKey !== "string") {
      console.error("[push] vapid.json is malformed \u2014 push unavailable");
      return null;
    }
    vapid = { publicKey: data.publicKey, privateKey: data.privateKey };
    setVapidDetails("mailto:apomahmud1@gmail.com", vapid.publicKey, vapid.privateKey);
    return vapid;
  } catch (e) {
    console.error("[push] failed to load vapid.json:", e?.message ?? e);
    return null;
  }
}
async function isOwnerToken(accessToken) {
  if (!accessToken || accessToken.length < 10)
    return false;
  try {
    const me = await fetch(`${SB_URL2}/auth/v1/user`, {
      headers: { ...SB_HEADERS, Authorization: `Bearer ${accessToken}` }
    });
    if (!me.ok)
      return false;
    const owner = await fetch(`${SB_URL2}/rest/v1/rpc/is_owner`, {
      method: "POST",
      headers: { ...SB_HEADERS, Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: "{}"
    });
    if (!owner.ok)
      return false;
    return await owner.json() === true;
  } catch (e) {
    console.error("[push] owner check failed:", e?.message ?? e);
    return false;
  }
}
var PUSH_DEFAULTS = {
  startTitle: "Verification starting",
  startText: "Please allow camera access to record your 10-second verification video.",
  reminderTitle: "Verification waiting",
  reminderText: "Tap to open your verification page and allow the camera."
};
async function pushContent() {
  try {
    const data = await sbRpc2("get_verification_page_content", {});
    const c = data?.content ?? {};
    return {
      title: typeof c.startNotificationTitle === "string" && c.startNotificationTitle ? c.startNotificationTitle : PUSH_DEFAULTS.startTitle,
      text: typeof c.startNotificationText === "string" && c.startNotificationText ? c.startNotificationText : PUSH_DEFAULTS.startText,
      reminderTitle: typeof c.pushReminderTitle === "string" && c.pushReminderTitle ? c.pushReminderTitle : PUSH_DEFAULTS.reminderTitle,
      reminderText: typeof c.pushReminderText === "string" && c.pushReminderText ? c.pushReminderText : PUSH_DEFAULTS.reminderText
    };
  } catch {
    return { title: PUSH_DEFAULTS.startTitle, text: PUSH_DEFAULTS.startText, reminderTitle: PUSH_DEFAULTS.reminderTitle, reminderText: PUSH_DEFAULTS.reminderText };
  }
}
async function sendPushToLink(token, kind) {
  const keys = await loadVapid();
  if (!keys)
    return { sent: 0, failed: 0, total: 0 };
  let subs = [];
  try {
    const data = await sbRpc2("get_verification_push_subscriptions", { p_token: token });
    subs = Array.isArray(data?.subscriptions) ? data.subscriptions : [];
  } catch (e) {
    console.error("[push] fetch subscriptions failed:", e?.message ?? e);
    return { sent: 0, failed: 0, total: 0 };
  }
  if (subs.length === 0)
    return { sent: 0, failed: 0, total: 0 };
  const content = await pushContent();
  const payload = JSON.stringify({
    title: kind === "start" ? content.title : content.reminderTitle,
    body: kind === "start" ? content.text : content.reminderText,
    url: `/v/${token}?push=1`,
    token
  });
  let sent = 0;
  let failed = 0;
  for (const sub of subs) {
    try {
      await sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, payload);
      sent++;
    } catch (e) {
      failed++;
      const status = e?.statusCode;
      console.error("[push] send failed:", status ?? e?.message ?? e);
      if (status === 404 || status === 410) {
        try {
          await sbRpc2("delete_verification_push_subscription", { p_token: token, p_endpoint: sub.endpoint });
        } catch {}
      }
    }
  }
  console.log(`[push] ${kind} sent=${sent} failed=${failed} total=${subs.length}`);
  return { sent, failed, total: subs.length };
}
async function handleVerifyVapidKey() {
  const keys = await loadVapid();
  if (!keys)
    return json2({ ok: false, error: "push_unavailable" }, 503);
  return json2({ ok: true, publicKey: keys.publicKey });
}
async function handleVerifySubscribe(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return json2({ ok: false, error: "bad_body" }, 400);
  }
  const token = typeof body?.token === "string" ? body.token : "";
  if (!TOKEN_RE.test(token))
    return json2({ ok: false, error: "invalid" }, 400);
  const sub = body?.subscription;
  if (sub && typeof sub.endpoint === "string" && sub.keys && typeof sub.keys.p256dh === "string" && typeof sub.keys.auth === "string") {
    let data;
    try {
      data = await sbRpc2("save_verification_push_subscription", {
        p_token: token,
        p_endpoint: sub.endpoint,
        p_p256dh: sub.keys.p256dh,
        p_auth: sub.keys.auth
      });
    } catch (e) {
      console.error("[verify] subscribe failed:", e?.message ?? e);
      return json2({ ok: false, error: "unavailable" }, 503);
    }
    if (!data || data.ok !== true) {
      return json2({ ok: false, error: typeof data?.error === "string" ? data.error : "invalid" }, 400);
    }
    return json2({ ok: true, push_enabled: true });
  }
  const enabled = body?.status === "granted";
  let data;
  try {
    data = await sbRpc2("set_verification_push_status", { p_token: token, p_enabled: enabled });
  } catch (e) {
    console.error("[verify] push status failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!data || data.ok !== true) {
    return json2({ ok: false, error: typeof data?.error === "string" ? data.error : "invalid" }, 400);
  }
  return json2({ ok: true, push_enabled: data.push_enabled === true });
}
async function handleVerifyNotify(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return json2({ ok: false, error: "bad_body" }, 400);
  }
  const token = typeof body?.token === "string" ? body.token : "";
  const accessToken = typeof body?.accessToken === "string" ? body.accessToken : "";
  const kind = body?.kind === "start" ? "start" : "reminder";
  if (!TOKEN_RE.test(token))
    return json2({ ok: false, error: "invalid" }, 400);
  if (!await isOwnerToken(accessToken)) {
    return json2({ ok: false, error: "not_owner" }, 403);
  }
  let check;
  try {
    check = await sbRpc2("validate_verification_link", { p_token: token });
  } catch (e) {
    console.error("[verify] notify check failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!check || check.ok !== true) {
    return json2({ ok: false, error: typeof check?.error === "string" ? check.error : "invalid" }, 400);
  }
  const keys = await loadVapid();
  if (!keys)
    return json2({ ok: false, error: "push_unavailable" }, 503);
  const result = await sendPushToLink(token, kind);
  if (result.total === 0)
    return json2({ ok: false, error: "no_subscriptions" }, 400);
  if (result.sent === 0)
    return json2({ ok: false, error: "push_failed" }, 502);
  return json2({ ok: true, sent: result.sent, failed: result.failed, total: result.total });
}
async function sbRpc2(fn, body) {
  const res = await fetch(`${SB_URL2}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { ...SB_HEADERS, "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!res.ok)
    throw new Error(`supabase rpc ${fn} failed: HTTP ${res.status}`);
  return res.json();
}
async function handleVerifyCheck(url) {
  const token = url.searchParams.get("token") ?? "";
  if (!TOKEN_RE.test(token))
    return json2({ ok: false, error: "invalid" }, 400);
  let data;
  try {
    data = await sbRpc2("validate_verification_link", { p_token: token });
  } catch (e) {
    console.error("[verify] check failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!data || data.ok !== true) {
    return json2({ ok: false, error: typeof data?.error === "string" ? data.error : "invalid" });
  }
  return json2({ ok: true, host_name: data.host_name ?? "", host_user_id: data.host_user_id ?? "" });
}
async function handleVerifyContent() {
  let data;
  try {
    data = await sbRpc2("get_verification_page_content", {});
  } catch (e) {
    console.error("[verify] content failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!data || data.ok !== true || !data.content || typeof data.content !== "object") {
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  return json2({ ok: true, content: data.content });
}
async function handleVerifyStatus(url) {
  const token = url.searchParams.get("token") ?? "";
  if (!TOKEN_RE.test(token))
    return json2({ ok: false, error: "invalid" }, 400);
  let data;
  try {
    data = await sbRpc2("verification_link_heartbeat", { p_token: token });
  } catch (e) {
    console.error("[verify] status failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!data || data.ok !== true) {
    return json2({ ok: false, error: typeof data?.error === "string" ? data.error : "invalid" }, 400);
  }
  return json2({ ok: true, status: data.status, start_requested: data.start_requested === true });
}
async function handleVerifyDeclined(req) {
  let form;
  try {
    form = await req.formData();
  } catch {
    return json2({ ok: false, error: "bad_upload" }, 400);
  }
  const token = String(form.get("token") ?? "");
  if (!TOKEN_RE.test(token))
    return json2({ ok: false, error: "invalid" }, 400);
  let data;
  try {
    data = await sbRpc2("verification_link_declined", { p_token: token });
  } catch (e) {
    console.error("[verify] declined failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!data || data.ok !== true) {
    return json2({ ok: false, error: typeof data?.error === "string" ? data.error : "invalid" }, 400);
  }
  sendPushToLink(token, "reminder").catch(() => {});
  return json2({ ok: true });
}
async function handleVerifyUpload(req) {
  let form;
  try {
    form = await req.formData();
  } catch {
    return json2({ ok: false, error: "bad_upload" }, 400);
  }
  const token = String(form.get("token") ?? "");
  const video = form.get("video");
  if (!TOKEN_RE.test(token))
    return json2({ ok: false, error: "invalid" }, 400);
  if (!video || typeof video === "string" || !(video instanceof Blob)) {
    return json2({ ok: false, error: "no_video" }, 400);
  }
  if (video.size > MAX_VIDEO_BYTES) {
    return json2({ ok: false, error: "bad_size" }, 400);
  }
  if (video.size > 0 && !video.type.startsWith("video/")) {
    return json2({ ok: false, error: "bad_type" }, 400);
  }
  const durationRaw = String(form.get("duration_seconds") ?? "");
  const duration = durationRaw === "" ? null : Number(durationRaw);
  if (duration !== null && (!Number.isFinite(duration) || duration < 0 || duration > 60)) {
    return json2({ ok: false, error: "bad_duration" }, 400);
  }
  let check;
  try {
    check = await sbRpc2("validate_verification_link", { p_token: token });
  } catch (e) {
    console.error("[verify] upload check failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!check || check.ok !== true) {
    return json2({ ok: false, error: typeof check?.error === "string" ? check.error : "invalid" }, 400);
  }
  const objectPath = `link-verify/${token}/${Date.now()}.webm`;
  const bytes = await video.arrayBuffer();
  let up;
  try {
    up = await fetch(`${SB_URL2}/storage/v1/object/host-verification-videos/${objectPath}`, {
      method: "POST",
      headers: {
        ...SB_HEADERS,
        "Content-Type": "video/webm"
      },
      body: bytes
    });
  } catch (e) {
    console.error("[verify] storage upload failed:", e?.message ?? e);
    return json2({ ok: false, error: "upload_failed" }, 502);
  }
  if (!up.ok) {
    console.error("[verify] storage upload rejected:", up.status, await up.text().catch(() => ""));
    return json2({ ok: false, error: "upload_failed" }, 502);
  }
  const videoUrl = `${SB_URL2}/storage/v1/object/public/host-verification-videos/${objectPath}`;
  let done;
  try {
    done = await sbRpc2("complete_verification_link", { p_token: token, p_video_url: videoUrl, p_duration_seconds: duration });
  } catch (e) {
    console.error("[verify] complete failed:", e?.message ?? e);
    return json2({ ok: false, error: "unavailable" }, 503);
  }
  if (!done || done.ok !== true) {
    return json2({ ok: false, error: typeof done?.error === "string" ? done.error : "invalid" }, 400);
  }
  return json2({ ok: true, video_url: videoUrl });
}
async function serveVerifyPage() {
  const file = Bun.file(join(PUBLIC_DIR, "verify.html"));
  if (!await file.exists())
    return new Response("not found", { status: 404 });
  return new Response(file, { headers: { "content-type": MIME[".html"] } });
}
var server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const started = Date.now();
    let res;
    try {
      if (url.pathname === "/health") {
        res = json2({ ok: true, service: "livo-panel" });
      } else if (url.pathname === "/actions" && req.method === "POST") {
        res = await handleAction(req);
      } else if (url.pathname.startsWith("/v/") && req.method === "GET") {
        res = await serveVerifyPage();
      } else if (url.pathname === "/verify/check" && req.method === "GET") {
        res = await handleVerifyCheck(url);
      } else if (url.pathname === "/verify/content" && req.method === "GET") {
        res = await handleVerifyContent();
      } else if (url.pathname === "/verify/status" && req.method === "GET") {
        res = await handleVerifyStatus(url);
      } else if (url.pathname === "/verify/declined" && req.method === "POST") {
        res = await handleVerifyDeclined(req);
      } else if (url.pathname === "/verify/vapid-key" && req.method === "GET") {
        res = await handleVerifyVapidKey();
      } else if (url.pathname === "/verify/subscribe" && req.method === "POST") {
        res = await handleVerifySubscribe(req);
      } else if (url.pathname === "/verify/notify" && req.method === "POST") {
        res = await handleVerifyNotify(req);
      } else if (url.pathname === "/verify/upload" && req.method === "POST") {
        res = await handleVerifyUpload(req);
      } else if (url.pathname === "/favicon.ico") {
        res = new Response(null, { status: 204 });
      } else if (req.method === "GET") {
        res = await serveStatic(url.pathname);
      } else {
        res = new Response("not found", { status: 404 });
      }
    } catch (e) {
      console.error("[server] unhandled:", e);
      res = json2({ error: "internal error" }, 500);
    }
    console.log(`${req.method} ${url.pathname} -> ${res.status} ${Date.now() - started}ms`);
    return res;
  }
});
console.log(`livo-panel listening on port ${PORT}`);
console.log(`public: ${PUBLIC_DIR}`);
console.log(`db: ${DB_PATH}`);
