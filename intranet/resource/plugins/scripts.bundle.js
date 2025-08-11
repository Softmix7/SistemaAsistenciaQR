"use strict";

var KTAvatar = function (t, e) {
    var a = this,
        n = KTUtil.get(t);
    KTUtil.get("body");
    if (n) {
        var i = {},
            o = {
                construct: function (t) {
                    return KTUtil.data(n).has("avatar") ? (a = KTUtil.data(n).get("avatar")) : (o.init(t), o.build(), KTUtil.data(n).set("avatar", a)), a;
                },
                init: function (t) {
                    (a.element = n),
                        (a.events = []),
                        (a.input = KTUtil.find(n, 'input[type="file"]')),
                        (a.holder = KTUtil.find(n, ".kt-avatar__holder")),
                        (a.cancel = KTUtil.find(n, ".kt-avatar__cancel")),
                        (a.src = KTUtil.css(a.holder, "backgroundImage")),
                        (a.options = KTUtil.deepExtend({}, i, t));
                },
                build: function () {
                    KTUtil.addEvent(a.input, "change", function (t) {
                        if ((t.preventDefault(), a.input && a.input.files && a.input.files[0])) {
                            var e = new FileReader();
                            (e.onload = function (t) {
                                KTUtil.css(a.holder, "background-image", "url(" + t.target.result + ")");
                            }),
                                e.readAsDataURL(a.input.files[0]),
                                KTUtil.addClass(a.element, "kt-avatar--changed");
                        }
                    }),
                        KTUtil.addEvent(a.cancel, "click", function (t) {
                            t.preventDefault(), KTUtil.removeClass(a.element, "kt-avatar--changed"), KTUtil.css(a.holder, "background-image", a.src), (a.input.value = "");
                        });
                },
                eventTrigger: function (t) {
                    for (var e = 0; e < a.events.length; e++) {
                        var n = a.events[e];
                        if (n.name == t) {
                            if (1 != n.one) return n.handler.call(this, a);
                            if (0 == n.fired) return (a.events[e].fired = !0), n.handler.call(this, a);
                        }
                    }
                },
                addEvent: function (t, e, n) {
                    return a.events.push({ name: t, handler: e, one: n, fired: !1 }), a;
                },
            };
        return (
            (a.setDefaults = function (t) {
                i = t;
            }),
            (a.on = function (t, e) {
                return o.addEvent(t, e);
            }),
            (a.one = function (t, e) {
                return o.addEvent(t, e, !0);
            }),
            o.construct.apply(a, [e]),
            a
        );
    }
};


"undefined" != typeof module && void 0 !== module.exports && (module.exports = KTAvatar);
var KTDialog = function (t) {
    var e,
        a = this,
        n = KTUtil.get("body"),
        i = { placement: "top center", type: "loader", width: 100, state: "default", message: "Loading..." },
        o = {
            construct: function (t) {
                return o.init(t), a;
            },
            init: function (t) {
                (a.events = []), (a.options = KTUtil.deepExtend({}, i, t)), (a.state = !1);
            },
            show: function () {
                return (
                    o.eventTrigger("show"),
                    (e = document.createElement("DIV")),
                    KTUtil.setHTML(e, a.options.message),
                    KTUtil.addClass(e, "kt-dialog kt-dialog--shown"),
                    KTUtil.addClass(e, "kt-dialog--" + a.options.state),
                    KTUtil.addClass(e, "kt-dialog--" + a.options.type),
                    "top center" == a.options.placement && KTUtil.addClass(e, "kt-dialog--top-center"),
                    n.appendChild(e),
                    (a.state = "shown"),
                    o.eventTrigger("shown"),
                    a
                );
            },
            hide: function () {
                return e && (o.eventTrigger("hide"), e.remove(), (a.state = "hidden"), o.eventTrigger("hidden")), a;
            },
            eventTrigger: function (t) {
                for (var e = 0; e < a.events.length; e++) {
                    var n = a.events[e];
                    if (n.name == t) {
                        if (1 != n.one) return n.handler.call(this, a);
                        if (0 == n.fired) return (a.events[e].fired = !0), n.handler.call(this, a);
                    }
                }
            },
            addEvent: function (t, e, n) {
                return a.events.push({ name: t, handler: e, one: n, fired: !1 }), a;
            },
        };
    return (
        (a.setDefaults = function (t) {
            i = t;
        }),
        (a.shown = function () {
            return "shown" == a.state;
        }),
        (a.hidden = function () {
            return "hidden" == a.state;
        }),
        (a.show = function () {
            return o.show();
        }),
        (a.hide = function () {
            return o.hide();
        }),
        (a.on = function (t, e) {
            return o.addEvent(t, e);
        }),
        (a.one = function (t, e) {
            return o.addEvent(t, e, !0);
        }),
        o.construct.apply(a, [t]),
        a
    );
};

"undefined" != typeof module && void 0 !== module.exports && (module.exports = KTToggle),
    Element.prototype.matches || (Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector),
    Element.prototype.closest ||
        (Element.prototype.matches || (Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector),
        (Element.prototype.closest = function (t) {
            var e = this;
            if (!document.documentElement.contains(this)) return null;
            do {
                if (e.matches(t)) return e;
                e = e.parentElement;
            } while (null !== e);
            return null;
        })),
    (function (t) {
        for (var e = 0; e < t.length; e++)
            !window[t[e]] ||
                "remove" in window[t[e]].prototype ||
                (window[t[e]].prototype.remove = function () {
                    this.parentNode.removeChild(this);
                });
    })(["Element", "CharacterData", "DocumentType"]),
    (function () {
        for (var t = 0, e = ["webkit", "moz"], a = 0; a < e.length && !window.requestAnimationFrame; ++a)
            (window.requestAnimationFrame = window[e[a] + "RequestAnimationFrame"]), (window.cancelAnimationFrame = window[e[a] + "CancelAnimationFrame"] || window[e[a] + "CancelRequestAnimationFrame"]);
        window.requestAnimationFrame ||
            (window.requestAnimationFrame = function (e) {
                var a = new Date().getTime(),
                    n = Math.max(0, 16 - (a - t)),
                    i = window.setTimeout(function () {
                        e(a + n);
                    }, n);
                return (t = a + n), i;
            }),
            window.cancelAnimationFrame ||
                (window.cancelAnimationFrame = function (t) {
                    clearTimeout(t);
                });
    })(),
    [Element.prototype, Document.prototype, DocumentFragment.prototype].forEach(function (t) {
        t.hasOwnProperty("prepend") ||
            Object.defineProperty(t, "prepend", {
                configurable: !0,
                enumerable: !0,
                writable: !0,
                value: function () {
                    var t = Array.prototype.slice.call(arguments),
                        e = document.createDocumentFragment();
                    t.forEach(function (t) {
                        var a = t instanceof Node;
                        e.appendChild(a ? t : document.createTextNode(String(t)));
                    }),
                        this.insertBefore(e, this.firstChild);
                },
            });
    }),
    (window.KTUtilElementDataStore = {}),
    (window.KTUtilElementDataStoreID = 0),
    (window.KTUtilDelegatedEventHandlers = {});
var KTUtil = (function () {
    var t = [],
        e = { sm: 544, md: 768, lg: 1024, xl: 1200 },
        a = function () {
            var e = !1;
            window.addEventListener("resize", function () {
                clearTimeout(e),
                    (e = setTimeout(function () {
                        !(function () {
                            for (var e = 0; e < t.length; e++) t[e].call();
                        })();
                    }, 250));
            });
        };
    return {
        init: function (t) {
            t && t.breakpoints && (e = t.breakpoints), a();
        },
        addResizeHandler: function (e) {
            t.push(e);
        },
        removeResizeHandler: function (e) {
            for (var a = 0; a < t.length; a++) e === t[a] && delete t[a];
        },
        runResizeHandlers: function () {
            _runResizeHandlers();
        },
        resize: function () {
            if ("function" == typeof Event) window.dispatchEvent(new Event("resize"));
            else {
                var t = window.document.createEvent("UIEvents");
                t.initUIEvent("resize", !0, !1, window, 0), window.dispatchEvent(t);
            }
        },
        getURLParam: function (t) {
            var e,
                a,
                n = window.location.search.substring(1).split("&");
            for (e = 0; e < n.length; e++) if ((a = n[e].split("="))[0] == t) return unescape(a[1]);
            return null;
        },
        isMobileDevice: function () {
            return this.getViewPort().width < this.getBreakpoint("lg");
        },
        isDesktopDevice: function () {
            return !KTUtil.isMobileDevice();
        },
        getViewPort: function () {
            var t = window,
                e = "inner";
            return "innerWidth" in window || ((e = "client"), (t = document.documentElement || document.body)), { width: t[e + "Width"], height: t[e + "Height"] };
        },
        isInResponsiveRange: function (t) {
            var e = this.getViewPort().width;
            return (
                "general" == t ||
                ("desktop" == t && e >= this.getBreakpoint("lg") + 1) ||
                ("tablet" == t && e >= this.getBreakpoint("md") + 1 && e < this.getBreakpoint("lg")) ||
                ("mobile" == t && e <= this.getBreakpoint("md")) ||
                ("desktop-and-tablet" == t && e >= this.getBreakpoint("md") + 1) ||
                ("tablet-and-mobile" == t && e <= this.getBreakpoint("lg")) ||
                ("minimal-desktop-and-below" == t && e <= this.getBreakpoint("xl"))
            );
        },
        getUniqueID: function (t) {
            return t + Math.floor(Math.random() * new Date().getTime());
        },
        getBreakpoint: function (t) {
            return e[t];
        },
        isset: function (t, e) {
            var a;
            if (-1 !== (e = e || "").indexOf("[")) throw new Error("Unsupported object path notation.");
            e = e.split(".");
            do {
                if (void 0 === t) return !1;
                if (((a = e.shift()), !t.hasOwnProperty(a))) return !1;
                t = t[a];
            } while (e.length);
            return !0;
        },
        getHighestZindex: function (t) {
            for (var e, a, n = KTUtil.get(t); n && n !== document; ) {
                if (("absolute" === (e = KTUtil.css(n, "position")) || "relative" === e || "fixed" === e) && ((a = parseInt(KTUtil.css(n, "z-index"))), !isNaN(a) && 0 !== a)) return a;
                n = n.parentNode;
            }
            return null;
        },
        hasFixedPositionedParent: function (t) {
            for (; t && t !== document; ) {
                if ("fixed" === KTUtil.css(t, "position")) return !0;
                t = t.parentNode;
            }
            return !1;
        },
        sleep: function (t) {
            for (var e = new Date().getTime(), a = 0; a < 1e7 && !(new Date().getTime() - e > t); a++);
        },
        getRandomInt: function (t, e) {
            return Math.floor(Math.random() * (e - t + 1)) + t;
        },
        isAngularVersion: function () {
            return void 0 !== window.Zone;
        },
        deepExtend: function (t) {
            t = t || {};
            for (var e = 1; e < arguments.length; e++) {
                var a = arguments[e];
                if (a) for (var n in a) a.hasOwnProperty(n) && ("object" == typeof a[n] ? (t[n] = KTUtil.deepExtend(t[n], a[n])) : (t[n] = a[n]));
            }
            return t;
        },
        extend: function (t) {
            t = t || {};
            for (var e = 1; e < arguments.length; e++) if (arguments[e]) for (var a in arguments[e]) arguments[e].hasOwnProperty(a) && (t[a] = arguments[e][a]);
            return t;
        },
        get: function (t) {
            var e;
            return t === document ? document : t && 1 === t.nodeType ? t : (e = document.getElementById(t)) ? e : (e = document.getElementsByTagName(t)).length > 0 ? e[0] : (e = document.getElementsByClassName(t)).length > 0 ? e[0] : null;
        },
        getByID: function (t) {
            return t && 1 === t.nodeType ? t : document.getElementById(t);
        },
        getByTag: function (t) {
            var e;
            return (e = document.getElementsByTagName(t)) ? e[0] : null;
        },
        getByClass: function (t) {
            var e;
            return (e = document.getElementsByClassName(t)) ? e[0] : null;
        },
        hasClasses: function (t, e) {
            if (t) {
                for (var a = e.split(" "), n = 0; n < a.length; n++) if (0 == KTUtil.hasClass(t, KTUtil.trim(a[n]))) return !1;
                return !0;
            }
        },
        hasClass: function (t, e) {
            if (t) return t.classList ? t.classList.contains(e) : new RegExp("\\b" + e + "\\b").test(t.className);
        },
        addClass: function (t, e) {
            if (t && void 0 !== e) {
                var a = e.split(" ");
                if (t.classList) for (var n = 0; n < a.length; n++) a[n] && a[n].length > 0 && t.classList.add(KTUtil.trim(a[n]));
                else if (!KTUtil.hasClass(t, e)) for (var i = 0; i < a.length; i++) t.className += " " + KTUtil.trim(a[i]);
            }
        },
        removeClass: function (t, e) {
            if (t && void 0 !== e) {
                var a = e.split(" ");
                if (t.classList) for (var n = 0; n < a.length; n++) t.classList.remove(KTUtil.trim(a[n]));
                else if (KTUtil.hasClass(t, e)) for (var i = 0; i < a.length; i++) t.className = t.className.replace(new RegExp("\\b" + KTUtil.trim(a[i]) + "\\b", "g"), "");
            }
        },
        triggerCustomEvent: function (t, e, a) {
            var n;
            window.CustomEvent ? (n = new CustomEvent(e, { detail: a })) : (n = document.createEvent("CustomEvent")).initCustomEvent(e, !0, !0, a), t.dispatchEvent(n);
        },
        triggerEvent: function (t, e) {
            var a;
            if (t.ownerDocument) a = t.ownerDocument;
            else {
                if (9 != t.nodeType) throw new Error("Invalid node passed to fireEvent: " + t.id);
                a = t;
            }
            if (t.dispatchEvent) {
                var n = "";
                switch (e) {
                    case "click":
                    case "mouseenter":
                    case "mouseleave":
                    case "mousedown":
                    case "mouseup":
                        n = "MouseEvents";
                        break;
                    case "focus":
                    case "change":
                    case "blur":
                    case "select":
                        n = "HTMLEvents";
                        break;
                    default:
                        throw "fireEvent: Couldn't find an event class for event '" + e + "'.";
                }
                var i = "change" != e;
                (o = a.createEvent(n)).initEvent(e, i, !0), (o.synthetic = !0), t.dispatchEvent(o, !0);
            } else if (t.fireEvent) {
                var o;
                ((o = a.createEventObject()).synthetic = !0), t.fireEvent("on" + e, o);
            }
        },
        index: function (t) {
            for (var e = (t = KTUtil.get(t)).parentNode.children, a = 0; a < e.length; a++) if (e[a] == t) return a;
        },
        trim: function (t) {
            return t.trim();
        },
        eventTriggered: function (t) {
            return !!t.currentTarget.dataset.triggered || ((t.currentTarget.dataset.triggered = !0), !1);
        },
        remove: function (t) {
            t && t.parentNode && t.parentNode.removeChild(t);
        },
        find: function (t, e) {
            if ((t = KTUtil.get(t))) return t.querySelector(e);
        },
        findAll: function (t, e) {
            if ((t = KTUtil.get(t))) return t.querySelectorAll(e);
        },
        insertAfter: function (t, e) {
            return e.parentNode.insertBefore(t, e.nextSibling);
        },
        parents: function (t, e) {
            Element.prototype.matches ||
                (Element.prototype.matches =
                    Element.prototype.matchesSelector ||
                    Element.prototype.mozMatchesSelector ||
                    Element.prototype.msMatchesSelector ||
                    Element.prototype.oMatchesSelector ||
                    Element.prototype.webkitMatchesSelector ||
                    function (t) {
                        for (var e = (this.document || this.ownerDocument).querySelectorAll(t), a = e.length; --a >= 0 && e.item(a) !== this; );
                        return a > -1;
                    });
            for (var a = []; t && t !== document; t = t.parentNode) e ? t.matches(e) && a.push(t) : a.push(t);
            return a;
        },
        children: function (t, e, a) {
            if (t && t.childNodes) {
                for (var n = [], i = 0, o = t.childNodes.length; i < o; ++i) 1 == t.childNodes[i].nodeType && KTUtil.matches(t.childNodes[i], e, a) && n.push(t.childNodes[i]);
                return n;
            }
        },
        child: function (t, e, a) {
            var n = KTUtil.children(t, e, a);
            return n ? n[0] : null;
        },
        matches: function (t, e, a) {
            var n = Element.prototype,
                i =
                    n.matches ||
                    n.webkitMatchesSelector ||
                    n.mozMatchesSelector ||
                    n.msMatchesSelector ||
                    function (t) {
                        return -1 !== [].indexOf.call(document.querySelectorAll(t), this);
                    };
            return !(!t || !t.tagName) && i.call(t, e);
        },
        data: function (t) {
            return (
                (t = KTUtil.get(t)),
                {
                    set: function (e, a) {
                        null != t &&
                            void 0 !== t &&
                            (void 0 === t.customDataTag && (window.KTUtilElementDataStoreID++, (t.customDataTag = window.KTUtilElementDataStoreID)),
                            void 0 === window.KTUtilElementDataStore[t.customDataTag] && (window.KTUtilElementDataStore[t.customDataTag] = {}),
                            (window.KTUtilElementDataStore[t.customDataTag][e] = a));
                    },
                    get: function (e) {
                        if (void 0 !== t) return null == t || void 0 === t.customDataTag ? null : this.has(e) ? window.KTUtilElementDataStore[t.customDataTag][e] : null;
                    },
                    has: function (e) {
                        return void 0 !== t && null != t && void 0 !== t.customDataTag && !(!window.KTUtilElementDataStore[t.customDataTag] || !window.KTUtilElementDataStore[t.customDataTag][e]);
                    },
                    remove: function (e) {
                        t && this.has(e) && delete window.KTUtilElementDataStore[t.customDataTag][e];
                    },
                }
            );
        },
        outerWidth: function (t, e) {
            var a;
            return !0 === e ? ((a = parseFloat(t.offsetWidth)), (a += parseFloat(KTUtil.css(t, "margin-left")) + parseFloat(KTUtil.css(t, "margin-right"))), parseFloat(a)) : (a = parseFloat(t.offsetWidth));
        },
        offset: function (t) {
            var e, a;
            if ((t = KTUtil.get(t))) return t.getClientRects().length ? ((e = t.getBoundingClientRect()), (a = t.ownerDocument.defaultView), { top: e.top + a.pageYOffset, left: e.left + a.pageXOffset }) : { top: 0, left: 0 };
        },
        height: function (t) {
            return KTUtil.css(t, "height");
        },
        visible: function (t) {
            return !(0 === t.offsetWidth && 0 === t.offsetHeight);
        },
        attr: function (t, e, a) {
            if (null != (t = KTUtil.get(t))) return void 0 === a ? t.getAttribute(e) : void t.setAttribute(e, a);
        },
        hasAttr: function (t, e) {
            if (null != (t = KTUtil.get(t))) return !!t.getAttribute(e);
        },
        removeAttr: function (t, e) {
            null != (t = KTUtil.get(t)) && t.removeAttribute(e);
        },
        animate: function (t, e, a, n, i, o) {
            var l = {};
            if (
                ((l.linear = function (t, e, a, n) {
                    return (a * t) / n + e;
                }),
                (i = l.linear),
                "number" == typeof t && "number" == typeof e && "number" == typeof a && "function" == typeof n)
            ) {
                "function" != typeof o && (o = function () {});
                var r =
                        window.requestAnimationFrame ||
                        function (t) {
                            window.setTimeout(t, 20);
                        },
                    s = e - t;
                n(t);
                var d = window.performance && window.performance.now ? window.performance.now() : +new Date();
                r(function l(c) {
                    var u = (c || +new Date()) - d;
                    u >= 0 && n(i(u, t, s, a)), u >= 0 && u >= a ? (n(e), o()) : r(l);
                });
            }
        },
        actualCss: function (t, e, a) {
            var n,
                i = "";
            if ((t = KTUtil.get(t)) instanceof HTMLElement != !1)
                return t.getAttribute("kt-hidden-" + e) && !1 !== a
                    ? parseFloat(t.getAttribute("kt-hidden-" + e))
                    : ((i = t.style.cssText),
                      (t.style.cssText = "position: absolute; visibility: hidden; display: block;"),
                      "width" == e ? (n = t.offsetWidth) : "height" == e && (n = t.offsetHeight),
                      (t.style.cssText = i),
                      t.setAttribute("kt-hidden-" + e, n),
                      parseFloat(n));
        },
        actualHeight: function (t, e) {
            return KTUtil.actualCss(t, "height", e);
        },
        actualWidth: function (t, e) {
            return KTUtil.actualCss(t, "width", e);
        },
        getScroll: function (t, e) {
            return (e = "scroll" + e), t == window || t == document ? self["scrollTop" == e ? "pageYOffset" : "pageXOffset"] || (browserSupportsBoxModel && document.documentElement[e]) || document.body[e] : t[e];
        },
        css: function (t, e, a) {
            if ((t = KTUtil.get(t)))
                if (void 0 !== a) t.style[e] = a;
                else {
                    var n = (t.ownerDocument || document).defaultView;
                    if (n && n.getComputedStyle) return (e = e.replace(/([A-Z])/g, "-$1").toLowerCase()), n.getComputedStyle(t, null).getPropertyValue(e);
                    if (t.currentStyle)
                        return (
                            (e = e.replace(/\-(\w)/g, function (t, e) {
                                return e.toUpperCase();
                            })),
                            (a = t.currentStyle[e]),
                            /^\d+(em|pt|%|ex)?$/i.test(a)
                                ? (function (e) {
                                      var a = t.style.left,
                                          n = t.runtimeStyle.left;
                                      return (t.runtimeStyle.left = t.currentStyle.left), (t.style.left = e || 0), (e = t.style.pixelLeft + "px"), (t.style.left = a), (t.runtimeStyle.left = n), e;
                                  })(a)
                                : a
                        );
                }
        },
        slide: function (t, e, a, n, i) {
            if (!(!t || ("up" == e && !1 === KTUtil.visible(t)) || ("down" == e && !0 === KTUtil.visible(t)))) {
                a = a || 600;
                var o = KTUtil.actualHeight(t),
                    l = !1,
                    r = !1;
                KTUtil.css(t, "padding-top") && !0 !== KTUtil.data(t).has("slide-padding-top") && KTUtil.data(t).set("slide-padding-top", KTUtil.css(t, "padding-top")),
                    KTUtil.css(t, "padding-bottom") && !0 !== KTUtil.data(t).has("slide-padding-bottom") && KTUtil.data(t).set("slide-padding-bottom", KTUtil.css(t, "padding-bottom")),
                    KTUtil.data(t).has("slide-padding-top") && (l = parseInt(KTUtil.data(t).get("slide-padding-top"))),
                    KTUtil.data(t).has("slide-padding-bottom") && (r = parseInt(KTUtil.data(t).get("slide-padding-bottom"))),
                    "up" == e
                        ? ((t.style.cssText = "display: block; overflow: hidden;"),
                          l &&
                              KTUtil.animate(
                                  0,
                                  l,
                                  a,
                                  function (e) {
                                      t.style.paddingTop = l - e + "px";
                                  },
                                  "linear"
                              ),
                          r &&
                              KTUtil.animate(
                                  0,
                                  r,
                                  a,
                                  function (e) {
                                      t.style.paddingBottom = r - e + "px";
                                  },
                                  "linear"
                              ),
                          KTUtil.animate(
                              0,
                              o,
                              a,
                              function (e) {
                                  t.style.height = o - e + "px";
                              },
                              "linear",
                              function () {
                                  n(), (t.style.height = ""), (t.style.display = "none");
                              }
                          ))
                        : "down" == e &&
                          ((t.style.cssText = "display: block; overflow: hidden;"),
                          l &&
                              KTUtil.animate(
                                  0,
                                  l,
                                  a,
                                  function (e) {
                                      t.style.paddingTop = e + "px";
                                  },
                                  "linear",
                                  function () {
                                      t.style.paddingTop = "";
                                  }
                              ),
                          r &&
                              KTUtil.animate(
                                  0,
                                  r,
                                  a,
                                  function (e) {
                                      t.style.paddingBottom = e + "px";
                                  },
                                  "linear",
                                  function () {
                                      t.style.paddingBottom = "";
                                  }
                              ),
                          KTUtil.animate(
                              0,
                              o,
                              a,
                              function (e) {
                                  t.style.height = e + "px";
                              },
                              "linear",
                              function () {
                                  n(), (t.style.height = ""), (t.style.display = ""), (t.style.overflow = "");
                              }
                          ));
            }
        },
        slideUp: function (t, e, a) {
            KTUtil.slide(t, "up", e, a);
        },
        slideDown: function (t, e, a) {
            KTUtil.slide(t, "down", e, a);
        },
        show: function (t, e) {
            void 0 !== t && (t.style.display = e || "block");
        },
        hide: function (t) {
            void 0 !== t && (t.style.display = "none");
        },
        addEvent: function (t, e, a, n) {
            null != (t = KTUtil.get(t)) && t.addEventListener(e, a);
        },
        removeEvent: function (t, e, a) {
            null !== (t = KTUtil.get(t)) && t.removeEventListener(e, a);
        },
        on: function (t, e, a, n) {
            if (e) {
                var i = KTUtil.getUniqueID("event");
                return (
                    (window.KTUtilDelegatedEventHandlers[i] = function (a) {
                        for (var i = t.querySelectorAll(e), o = a.target; o && o !== t; ) {
                            for (var l = 0, r = i.length; l < r; l++) o === i[l] && n.call(o, a);
                            o = o.parentNode;
                        }
                    }),
                    KTUtil.addEvent(t, a, window.KTUtilDelegatedEventHandlers[i]),
                    i
                );
            }
        },
        off: function (t, e, a) {
            t && window.KTUtilDelegatedEventHandlers[a] && (KTUtil.removeEvent(t, e, window.KTUtilDelegatedEventHandlers[a]), delete window.KTUtilDelegatedEventHandlers[a]);
        },
        one: function (t, e, a) {
            (t = KTUtil.get(t)).addEventListener(e, function t(e) {
                return e.target && e.target.removeEventListener && e.target.removeEventListener(e.type, t), a(e);
            });
        },
        hash: function (t) {
            var e,
                a = 0;
            if (0 === t.length) return a;
            for (e = 0; e < t.length; e++) (a = (a << 5) - a + t.charCodeAt(e)), (a |= 0);
            return a;
        },
        animateClass: function (t, e, a) {
            var n,
                i = { animation: "animationend", OAnimation: "oAnimationEnd", MozAnimation: "mozAnimationEnd", WebkitAnimation: "webkitAnimationEnd", msAnimation: "msAnimationEnd" };
            for (var o in i) void 0 !== t.style[o] && (n = i[o]);
            KTUtil.addClass(t, "animated " + e),
                KTUtil.one(t, n, function () {
                    KTUtil.removeClass(t, "animated " + e);
                }),
                a && KTUtil.one(t, n, a);
        },
        transitionEnd: function (t, e) {
            var a,
                n = { transition: "transitionend", OTransition: "oTransitionEnd", MozTransition: "mozTransitionEnd", WebkitTransition: "webkitTransitionEnd", msTransition: "msTransitionEnd" };
            for (var i in n) void 0 !== t.style[i] && (a = n[i]);
            KTUtil.one(t, a, e);
        },
        animationEnd: function (t, e) {
            var a,
                n = { animation: "animationend", OAnimation: "oAnimationEnd", MozAnimation: "mozAnimationEnd", WebkitAnimation: "webkitAnimationEnd", msAnimation: "msAnimationEnd" };
            for (var i in n) void 0 !== t.style[i] && (a = n[i]);
            KTUtil.one(t, a, e);
        },
        animateDelay: function (t, e) {
            for (var a = ["webkit-", "moz-", "ms-", "o-", ""], n = 0; n < a.length; n++) KTUtil.css(t, a[n] + "animation-delay", e);
        },
        animateDuration: function (t, e) {
            for (var a = ["webkit-", "moz-", "ms-", "o-", ""], n = 0; n < a.length; n++) KTUtil.css(t, a[n] + "animation-duration", e);
        },
        scrollTo: function (t, e, a) {
            a = a || 500;
            var n,
                i,
                o = (t = KTUtil.get(t)) ? KTUtil.offset(t).top : 0,
                l = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
            o > l ? ((n = o), (i = l)) : ((n = l), (i = o)),
                e && (i += e),
                KTUtil.animate(n, i, a, function (t) {
                    (document.documentElement.scrollTop = t), (document.body.parentNode.scrollTop = t), (document.body.scrollTop = t);
                });
        },
        scrollTop: function (t, e) {
            KTUtil.scrollTo(null, t, e);
        },
        isArray: function (t) {
            return t && Array.isArray(t);
        },
        ready: function (t) {
            (document.attachEvent ? "complete" === document.readyState : "loading" !== document.readyState) ? t() : document.addEventListener("DOMContentLoaded", t);
        },
        isEmpty: function (t) {
            for (var e in t) if (t.hasOwnProperty(e)) return !1;
            return !0;
        },
        numberString: function (t) {
            for (var e = (t += "").split("."), a = e[0], n = e.length > 1 ? "." + e[1] : "", i = /(\d+)(\d{3})/; i.test(a); ) a = a.replace(i, "$1,$2");
            return a + n;
        },
        detectIE: function () {
            var t = window.navigator.userAgent,
                e = t.indexOf("MSIE ");
            if (e > 0) return parseInt(t.substring(e + 5, t.indexOf(".", e)), 10);
            if (t.indexOf("Trident/") > 0) {
                var a = t.indexOf("rv:");
                return parseInt(t.substring(a + 3, t.indexOf(".", a)), 10);
            }
            var n = t.indexOf("Edge/");
            return n > 0 && parseInt(t.substring(n + 5, t.indexOf(".", n)), 10);
        },
        isRTL: function () {
            return "rtl" == KTUtil.attr(KTUtil.get("html"), "direction");
        },
        scrollInit: function (t, e) {
            function a() {
                var a, n;
                if (((n = e.height instanceof Function ? parseInt(e.height.call()) : parseInt(e.height)), (e.mobileNativeScroll || e.disableForMobile) && KTUtil.isInResponsiveRange("tablet-and-mobile")))
                    (a = KTUtil.data(t).get("ps"))
                        ? (e.resetHeightOnDestroy ? KTUtil.css(t, "height", "auto") : (KTUtil.css(t, "overflow", "auto"), n > 0 && KTUtil.css(t, "height", n + "px")), a.destroy(), (a = KTUtil.data(t).remove("ps")))
                        : n > 0 && (KTUtil.css(t, "overflow", "auto"), KTUtil.css(t, "height", n + "px"));
                else if ((n > 0 && KTUtil.css(t, "height", n + "px"), e.desktopNativeScroll)) KTUtil.css(t, "overflow", "auto");
                else {
                    KTUtil.css(t, "overflow", "hidden"),
                        (a = KTUtil.data(t).get("ps"))
                            ? a.update()
                            : (KTUtil.addClass(t, "kt-scroll"),
                              (a = new PerfectScrollbar(t, {
                                  wheelSpeed: 0.5,
                                  swipeEasing: !0,
                                  wheelPropagation: !1 !== e.windowScroll,
                                  minScrollbarLength: 40,
                                  maxScrollbarLength: 300,
                                  suppressScrollX: "true" != KTUtil.attr(t, "data-scroll-x"),
                              })),
                              KTUtil.data(t).set("ps", a));
                    var i = KTUtil.attr(t, "id");
                    if (!0 === e.rememberPosition && Cookies && i) {
                        if (Cookies.get(i)) {
                            var o = parseInt(Cookies.get(i));
                            o > 0 && (t.scrollTop = o);
                        }
                        t.addEventListener("ps-scroll-y", function () {
                            Cookies.set(i, t.scrollTop);
                        });
                    }
                }
            }
            t &&
                (a(),
                e.handleWindowResize &&
                    KTUtil.addResizeHandler(function () {
                        a();
                    }));
        },
        scrollUpdate: function (t) {
            var e = KTUtil.data(t).get("ps");
            e && e.update();
        },
        scrollUpdateAll: function (t) {
            for (var e = KTUtil.findAll(t, ".ps"), a = 0, n = e.length; a < n; a++) KTUtil.scrollUpdate(e[a]);
        },
        scrollDestroy: function (t) {
            var e = KTUtil.data(t).get("ps");
            e && (e.destroy(), (e = KTUtil.data(t).remove("ps")));
        },
        setHTML: function (t, e) {
            KTUtil.get(t) && (KTUtil.get(t).innerHTML = e);
        },
        getHTML: function (t) {
            if (KTUtil.get(t)) return KTUtil.get(t).innerHTML;
        },
        getDocumentHeight: function () {
            var t = document.body,
                e = document.documentElement;
            return Math.max(t.scrollHeight, t.offsetHeight, e.clientHeight, e.scrollHeight, e.offsetHeight);
        },
        getScrollTop: function () {
            return (document.scrollingElement || document.documentElement).scrollTop;
        },
    };
})();