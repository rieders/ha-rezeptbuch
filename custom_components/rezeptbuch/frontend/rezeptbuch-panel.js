// node_modules/@mdi/js/mdi.js
var e = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z", t = "M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z", n = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", r = "M7,17V1H5V5H1V7H5V17A2,2 0 0,0 7,19H17V23H19V19H23V17M17,15H19V7C19,5.89 18.1,5 17,5H9V7H17V15Z", i = "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z", a = "M8,12H16V14H8V12M10,20H6V4H13V9H18V12.1L20,10.1V8L14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H10V20M8,18H12.1L13,17.1V16H8V18M20.2,13C20.3,13 20.5,13.1 20.6,13.2L21.9,14.5C22.1,14.7 22.1,15.1 21.9,15.3L20.9,16.3L18.8,14.2L19.8,13.2C19.9,13.1 20,13 20.2,13M20.2,16.9L14.1,23H12V20.9L18.1,14.8L20.2,16.9Z", o = "M18 15V18H15V20H18V23H20V20H23V18H20V15H18M13.3 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5V13.3C20.4 13.1 19.7 13 19 13C17.9 13 16.8 13.3 15.9 13.9L14.5 12L11 16.5L8.5 13.5L5 18H13.1C13 18.3 13 18.7 13 19C13 19.7 13.1 20.4 13.3 21Z", s = "M20.7,7C21.1,6.6 21.1,6 20.7,5.6L18.4,3.3C18,2.9 17.4,2.9 17,3.3L15.2,5.1L19,8.9M3,17.2V21H6.8L17.8,9.9L14.1,6.1L3,17.2M7,2V5H10V7H7V10H5V7H2V5H5V2H7Z", c = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", l = "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z", u = "M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z", d = globalThis, f = d.ShadowRoot && (d.ShadyCSS === void 0 || d.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, p = Symbol(), m = /* @__PURE__ */ new WeakMap(), h = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== p) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (f && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = m.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && m.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, ee = (e) => new h(typeof e == "string" ? e : e + "", void 0, p), g = (e, ...t) => new h(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, p), te = (e, t) => {
	if (f) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = d.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, ne = f ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return ee(t);
})(e) : e, { is: re, defineProperty: ie, getOwnPropertyDescriptor: ae, getOwnPropertyNames: oe, getOwnPropertySymbols: se, getPrototypeOf: ce } = Object, _ = globalThis, le = _.trustedTypes, ue = le ? le.emptyScript : "", de = _.reactiveElementPolyfillSupport, v = (e, t) => e, fe = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ue : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, pe = (e, t) => !re(e, t), me = {
	attribute: !0,
	type: String,
	converter: fe,
	reflect: !1,
	useDefault: !1,
	hasChanged: pe
};
Symbol.metadata ??= Symbol("metadata"), _.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var y = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = me) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && ie(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = ae(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? me;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = ce(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...oe(e), ...se(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(ne(e));
		} else e !== void 0 && t.push(ne(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return te(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? fe : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? fe : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? pe)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[v("elementProperties")] = /* @__PURE__ */ new Map(), y[v("finalized")] = /* @__PURE__ */ new Map(), de?.({ ReactiveElement: y }), (_.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var b = globalThis, he = (e) => e, x = b.trustedTypes, ge = x ? x.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, _e = "$lit$", S = `lit$${Math.random().toFixed(9).slice(2)}$`, ve = "?" + S, ye = `<${ve}>`, C = document, w = () => C.createComment(""), T = (e) => e === null || typeof e != "object" && typeof e != "function", be = Array.isArray, xe = (e) => be(e) || typeof e?.[Symbol.iterator] == "function", E = "[ 	\n\f\r]", D = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Se = /-->/g, Ce = />/g, O = RegExp(`>|${E}(?:([^\\s"'>=/]+)(${E}*=${E}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), we = /'/g, Te = /"/g, Ee = /^(?:script|style|textarea|title)$/i, De = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), k = De(1), Oe = De(2), A = Symbol.for("lit-noChange"), j = Symbol.for("lit-nothing"), ke = /* @__PURE__ */ new WeakMap(), M = C.createTreeWalker(C, 129);
function Ae(e, t) {
	if (!be(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ge === void 0 ? t : ge.createHTML(t);
}
var je = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = D;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === D ? c[1] === "!--" ? o = Se : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = O) : (Ee.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = O) : o = Ce : o === O ? c[0] === ">" ? (o = i ?? D, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? O : c[3] === "\"" ? Te : we) : o === Te || o === we ? o = O : o === Se || o === Ce ? o = D : (o = O, i = void 0);
		let d = o === O && e[t + 1].startsWith("/>") ? " " : "";
		a += o === D ? n + ye : l >= 0 ? (r.push(s), n.slice(0, l) + _e + n.slice(l) + S + d) : n + S + (l === -2 ? t : d);
	}
	return [Ae(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, N = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = je(t, n);
		if (this.el = e.createElement(l, r), M.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = M.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(_e)) {
					let t = u[o++], n = i.getAttribute(e).split(S), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Pe : r[1] === "?" ? Fe : r[1] === "@" ? Ie : F
					}), i.removeAttribute(e);
				} else e.startsWith(S) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (Ee.test(i.tagName)) {
					let e = i.textContent.split(S), t = e.length - 1;
					if (t > 0) {
						i.textContent = x ? x.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], w()), M.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], w());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ve) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(S, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += S.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = C.createElement("template");
		return n.innerHTML = e, n;
	}
};
function P(e, t, n = e, r) {
	if (t === A) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = T(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = P(e, i._$AS(e, t.values), i, r)), t;
}
var Me = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? C).importNode(t, !0);
		M.currentNode = r;
		let i = M.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new Ne(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Le(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = M.nextNode(), a++);
		}
		return M.currentNode = C, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, Ne = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = j, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = P(this, e, t), T(e) ? e === j || e == null || e === "" ? (this._$AH !== j && this._$AR(), this._$AH = j) : e !== this._$AH && e !== A && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? xe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== j && T(this._$AH) ? this._$AA.nextSibling.data = e : this.T(C.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = N.createElement(Ae(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Me(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ke.get(e.strings);
		return t === void 0 && ke.set(e.strings, t = new N(e)), t;
	}
	k(t) {
		be(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(w()), this.O(w()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = he(e).nextSibling;
			he(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, F = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = j, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = j;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = P(this, e, t, 0), a = !T(e) || e !== this._$AH && e !== A, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = P(this, r[n + o], t, o), s === A && (s = this._$AH[o]), a ||= !T(s) || s !== this._$AH[o], s === j ? e = j : e !== j && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === j ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Pe = class extends F {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === j ? void 0 : e;
	}
}, Fe = class extends F {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== j);
	}
}, Ie = class extends F {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = P(this, e, t, 0) ?? j) === A) return;
		let n = this._$AH, r = e === j && n !== j || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== j && (n === j || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Le = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		P(this, e);
	}
}, Re = b.litHtmlPolyfillSupport;
Re?.(N, Ne), (b.litHtmlVersions ??= []).push("3.3.3");
var ze = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new Ne(t.insertBefore(w(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, I = globalThis, L = class extends y {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ze(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return A;
	}
};
L._$litElement$ = !0, L.finalized = !0, I.litElementHydrateSupport?.({ LitElement: L });
var Be = I.litElementPolyfillSupport;
Be?.({ LitElement: L }), (I.litElementVersions ??= []).push("4.2.2");
// src/api.ts
function Ve(e) {
	if (e && typeof e == "object") {
		let t = e;
		return {
			code: String(t.code ?? "unknown_error"),
			message: String(t.message ?? "")
		};
	}
	return {
		code: "unknown_error",
		message: String(e)
	};
}
var He = class {
	constructor(e) {
		this.getHass = e;
	}
	get hass() {
		return this.getHass();
	}
	async ws(e, t = {}) {
		return this.hass.callWS({
			type: `rezeptbuch/${e}`,
			...t
		});
	}
	info() {
		return this.ws("info");
	}
	list(e) {
		let t = { ...e };
		for (let e of Object.keys(t)) (t[e] === void 0 || t[e] === "") && delete t[e];
		return this.ws("recipes/list", t);
	}
	recipe(e, t, n) {
		return this.ws("recipe/get", {
			recipe_id: e,
			...t ? { version_id: t } : {},
			...n ? { servings: n } : {}
		});
	}
	diff(e, t) {
		return this.ws("recipe/diff", {
			old_version_id: e,
			new_version_id: t
		});
	}
	setDefaultVersion(e, t) {
		return this.ws("recipe/set_default_version", {
			recipe_id: e,
			version_id: t
		});
	}
	rate(e, t, n, r, i) {
		return this.ws("recipe/rate", {
			recipe_id: e,
			stars: t,
			comment: n || null,
			cooked: r,
			...i ? { version_id: i } : {}
		});
	}
	annotate(e, t) {
		return this.ws("recipe/annotate", {
			recipe_id: e,
			text: t
		});
	}
	deleteRecipe(e) {
		return this.ws("recipe/delete", { recipe_id: e });
	}
	categories() {
		return this.ws("categories");
	}
	tags() {
		return this.ws("tags");
	}
	drafts() {
		return this.ws("drafts");
	}
	draft(e) {
		return this.ws("draft/get", { draft_id: e });
	}
	updateDraft(e, t) {
		return this.ws("draft/update", {
			draft_id: e,
			...t
		});
	}
	confirmDraft(e, t = !1) {
		return this.ws("draft/confirm", {
			draft_id: e,
			allow_duplicate: t
		});
	}
	discardDraft(e) {
		return this.ws("draft/discard", { draft_id: e });
	}
	importUrl(e, t = !1) {
		return this.ws("import/url", {
			url: e,
			allow_duplicate: t
		});
	}
	addToShoppingList(e, t) {
		return this.ws("shopping/add", {
			recipe_id: e,
			...t ? { servings: t } : {}
		});
	}
	createDraft() {
		return this.ws("draft/create");
	}
	recognize(e) {
		return this.ws("draft/recognize", { draft_id: e });
	}
	setPages(e, t) {
		return this.ws("draft/pages", {
			draft_id: e,
			paths: t
		});
	}
	setDraftCover(e, t, n) {
		return this.ws("draft/set_cover", {
			draft_id: e,
			path: t,
			...n ? { crop: n } : {}
		});
	}
	setRecipeCover(e, t, n) {
		return this.ws("recipe/set_cover", {
			recipe_id: e,
			path: t,
			...n ? { crop: n } : {}
		});
	}
	async uploadDraftPhotos(e, t) {
		let n = new FormData();
		return t && n.append("draft_id", String(t)), e.forEach((e, t) => n.append("photo", e, `seite-${t + 1}.jpg`)), (await this.post("/api/rezeptbuch/draft/photo", n)).draft;
	}
	uploadImage(e, t, n) {
		let r = new FormData();
		return r.append("target", e), r.append("id", String(t)), r.append("photo", n, "bild.jpg"), this.post("/api/rezeptbuch/upload", r);
	}
	async post(e, t) {
		let n;
		if (this.hass.fetchWithAuth) n = await this.hass.fetchWithAuth(e, {
			method: "POST",
			body: t
		});
		else {
			let r = this.hass.auth?.accessToken ?? this.hass.auth?.data?.access_token ?? "";
			n = await fetch(e, {
				method: "POST",
				body: t,
				headers: { Authorization: `Bearer ${r}` }
			});
		}
		let r = await n.json().catch(() => ({}));
		if (!n.ok) throw {
			code: r.code ?? `http_${n.status}`,
			message: r.message ?? n.statusText
		};
		return r;
	}
}, R, Ue = class extends L {
	render() {
		return k`<svg viewBox="0 0 24 24" aria-hidden="true">${Oe`<path d=${this.path ?? ""}></path>`}</svg>`;
	}
};
R = Ue, R.properties = { path: { type: String } }, R.styles = g`
    :host {
      display: inline-flex;
      width: var(--rb-icon-size, 24px);
      height: var(--rb-icon-size, 24px);
      flex: none;
    }
    svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }
  `, customElements.get("rb-icon") || customElements.define("rb-icon", Ue);
// src/format.ts
function z(e, t) {
	if (!t || t <= 0) return "";
	let n = Math.floor(t / 60), r = Math.round(t % 60);
	return n ? r ? e("common.hours_minutes", {
		h: n,
		m: r
	}) : e("common.hours", { h: n }) : e("common.minutes", { n: r });
}
function We(e) {
	let t = Math.max(0, Math.ceil(e / 1e3)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = n ? String(r).padStart(2, "0") : String(r);
	return `${n ? `${n}:` : ""}${a}:${String(i).padStart(2, "0")}`;
}
function Ge(e, t, n = 1) {
	return new Intl.NumberFormat(e.startsWith("de") ? "de-DE" : "en-US", { maximumFractionDigits: n }).format(t);
}
function B(e, t) {
	if (!t) return "";
	let n = new Date(t);
	return Number.isNaN(n.getTime()) ? "" : new Intl.DateTimeFormat(e.startsWith("de") ? "de-DE" : "en-US", { dateStyle: "medium" }).format(n);
}
function Ke(e) {
	return e.split(/\n\s*\n/).map((e) => e.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
}
function qe(e) {
	return e.split("\n").map((e) => e.trim()).filter(Boolean);
}
function Je(e) {
	return [...new Set(e.split(",").map((e) => e.trim()).filter(Boolean))];
}
// src/styles.ts
var V = g`
  :host {
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, sans-serif));
    -webkit-tap-highlight-color: transparent;
  }
  * {
    box-sizing: border-box;
  }
  [hidden] {
    display: none !important;
  }
  .card {
    background: var(--card-background-color, #fff);
    border-radius: var(--ha-card-border-radius, 12px);
    box-shadow: var(--ha-card-box-shadow, 0 1px 3px rgba(0, 0, 0, 0.2));
    border: var(--ha-card-border-width, 0) solid var(--divider-color);
    padding: 16px;
  }
  h1,
  h2,
  h3 {
    margin: 0 0 8px;
    font-weight: 500;
  }
  h1 {
    font-size: 1.5rem;
  }
  h2 {
    font-size: 1.2rem;
  }
  h3 {
    font-size: 1rem;
  }
  button,
  .btn {
    font: inherit;
    min-height: 44px;
    min-width: 44px;
    padding: 0 14px;
    border-radius: 22px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color, transparent);
    color: var(--primary-text-color);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    text-decoration: none;
  }
  button.primary {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  button.danger {
    color: var(--error-color, #db4437);
    border-color: var(--error-color, #db4437);
  }
  button.icon {
    padding: 0;
    border: none;
    background: transparent;
    border-radius: 50%;
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  input,
  select,
  textarea {
    font: inherit;
    color: var(--primary-text-color);
    background: var(--secondary-background-color, var(--card-background-color));
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    min-height: 44px;
    padding: 8px 12px;
    width: 100%;
  }
  textarea {
    min-height: 160px;
    resize: vertical;
    line-height: 1.5;
  }
  label {
    display: block;
    font-size: 0.85rem;
    color: var(--secondary-text-color);
    margin: 12px 0 4px;
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .row {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
  }
  .grow {
    flex: 1 1 auto;
  }
  .warning {
    background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
    border-left: 4px solid var(--warning-color, #ffa600);
    padding: 8px 12px;
    border-radius: 6px;
  }
  .error {
    background: color-mix(in srgb, var(--error-color, #db4437) 15%, transparent);
    border-left: 4px solid var(--error-color, #db4437);
    padding: 8px 12px;
    border-radius: 6px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    min-height: 28px;
    padding: 0 10px;
    border-radius: 14px;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
    font-size: 0.85rem;
  }
  img {
    max-width: 100%;
  }
`, Ye = g`
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 10;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    padding-top: calc(12px + env(safe-area-inset-top, 0));
    padding-bottom: calc(12px + env(safe-area-inset-bottom, 0));
  }
  .dialog {
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    border-radius: var(--ha-card-border-radius, 12px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
    width: min(720px, 100%);
    max-height: 100%;
    overflow: auto;
    padding: 16px;
  }
  .dialog .actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    flex-wrap: wrap;
    margin-top: 16px;
  }
`, Xe = class extends EventTarget {
	constructor(e) {
		super(), this.env = e, this.timers = [], this.soundBlocked = !1, this.handle = null, this.audio = null, this.seq = 0;
	}
	start(e, t, n) {
		this.unlockAudio();
		let r = {
			id: `t${++this.seq}`,
			label: e,
			recipeId: t,
			durationMs: n * 1e3,
			endsAt: this.env.now() + n * 1e3,
			remainingMs: n * 1e3,
			state: "running"
		};
		return this.timers = [...this.timers, r], this.ensureTicking(), this.changed(), r;
	}
	pause(e) {
		this.update(e, (e) => e.state === "running" ? {
			...e,
			state: "paused",
			remainingMs: this.remaining(e),
			endsAt: null
		} : e), this.stopTickingIfIdle();
	}
	resume(e) {
		this.unlockAudio(), this.update(e, (e) => e.state === "paused" ? {
			...e,
			state: "running",
			endsAt: this.env.now() + e.remainingMs
		} : e), this.ensureTicking();
	}
	remove(e) {
		this.timers = this.timers.filter((t) => t.id !== e), this.stopTickingIfIdle(), this.changed();
	}
	remaining(e) {
		return e.state === "running" && e.endsAt !== null ? Math.max(0, e.endsAt - this.env.now()) : e.remainingMs;
	}
	tick() {
		let e = !1;
		this.timers = this.timers.map((t) => t.state === "running" && this.remaining(t) <= 0 ? (e = !0, {
			...t,
			state: "done",
			remainingMs: 0,
			endsAt: null
		}) : t), e && this.alarm(), this.stopTickingIfIdle(), this.changed();
	}
	alarm() {
		this.env.vibrate([
			400,
			200,
			400,
			200,
			400
		]), this.audio && this.audio.state === "running" ? (this.audio.beep(), this.soundBlocked = !1) : this.soundBlocked = !0;
	}
	unlockAudio() {
		try {
			if (this.audio ??= this.env.createAudio(), !this.audio) {
				this.soundBlocked = !0;
				return;
			}
			this.audio.state === "running" ? this.soundBlocked = !1 : this.audio.resume().then(() => {
				this.soundBlocked = this.audio?.state !== "running", this.changed();
			}).catch(() => {
				this.soundBlocked = !0, this.changed();
			});
		} catch {
			this.soundBlocked = !0;
		}
	}
	update(e, t) {
		this.timers = this.timers.map((n) => n.id === e ? t(n) : n), this.changed();
	}
	ensureTicking() {
		this.handle === null && this.timers.some((e) => e.state === "running") && (this.handle = this.env.setInterval(() => this.tick(), 500));
	}
	stopTickingIfIdle() {
		this.handle !== null && !this.timers.some((e) => e.state === "running") && (this.env.clearInterval(this.handle), this.handle = null);
	}
	changed() {
		this.dispatchEvent(new Event("change"));
	}
};
function Ze() {
	let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
	if (!e) return null;
	let t = new e();
	return {
		get state() {
			return t.state;
		},
		resume: () => t.resume(),
		beep() {
			let e = t.currentTime;
			for (let n = 0; n < 3; n++) {
				let r = t.createOscillator(), i = t.createGain();
				r.type = "sine", r.frequency.value = 880, i.gain.setValueAtTime(1e-4, e + n * .6), i.gain.exponentialRampToValueAtTime(.4, e + n * .6 + .02), i.gain.exponentialRampToValueAtTime(1e-4, e + n * .6 + .4), r.connect(i).connect(t.destination), r.start(e + n * .6), r.stop(e + n * .6 + .45);
			}
		}
	};
}
var H = new Xe({
	now: () => Date.now(),
	setInterval: (e, t) => globalThis.setInterval(e, t),
	clearInterval: (e) => globalThis.clearInterval(e),
	createAudio: Ze,
	vibrate: (e) => {
		try {
			globalThis.navigator?.vibrate?.(e);
		} catch {}
	}
}), Qe, $e = class extends L {
	constructor(...e) {
		super(...e), this.onChange = () => this.requestUpdate();
	}
	connectedCallback() {
		super.connectedCallback(), H.addEventListener("change", this.onChange), this.clock = setInterval(() => H.timers.length && this.requestUpdate(), 1e3);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), H.removeEventListener("change", this.onChange), clearInterval(this.clock);
	}
	render() {
		let e = this.t, t = H.timers;
		if (!t.length) return j;
		let r = t.some((e) => e.state === "done");
		return k`<div class="bar" role="timer" aria-live="polite">
      ${t.map((t) => k`<div class="timer ${t.state === "done" ? "done" : ""}">
          <rb-icon .path=${u}></rb-icon>
          <span class="time">${We(H.remaining(t))}</span>
          <span class="label">${t.state === "done" ? e("timer.done", { label: t.label }) : t.label}</span>
          ${t.state === "running" ? k`<button class="icon" aria-label=${e("timer.pause")} @click=${() => H.pause(t.id)}>
                <rb-icon .path=${"M14,19H18V5H14M6,19H10V5H6V19Z"}></rb-icon>
              </button>` : t.state === "paused" ? k`<button class="icon" aria-label=${e("timer.resume")} @click=${() => H.resume(t.id)}>
                  <rb-icon .path=${"M8,5.14V19.14L19,12.14L8,5.14Z"}></rb-icon>
                </button>` : j}
          <button
            class="icon"
            aria-label=${t.state === "done" ? e("timer.dismiss") : e("timer.stop")}
            @click=${() => H.remove(t.id)}
          >
            <rb-icon .path=${n}></rb-icon>
          </button>
        </div>`)}
      ${H.soundBlocked && (r || t.length) ? k`<div class="hint warning row"><rb-icon .path=${"M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z"}></rb-icon>${e("timer.no_sound")}</div>` : j}
    </div>`;
	}
};
Qe = $e, Qe.properties = { t: { attribute: !1 } }, Qe.styles = [V, g`
      :host {
        display: block;
      }
      .bar {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 8px 12px;
        background: var(--card-background-color);
        border-top: 1px solid var(--divider-color);
        box-shadow: 0 -2px 6px rgba(0, 0, 0, 0.15);
      }
      .timer {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 0 4px 0 12px;
        border-radius: 24px;
        border: 1px solid var(--divider-color);
        min-height: 48px;
      }
      .time {
        font-size: 1.3rem;
        font-variant-numeric: tabular-nums;
        font-weight: 500;
      }
      .label {
        max-width: 220px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.85rem;
      }
      .done {
        background: var(--warning-color, #ffa600);
        color: #000;
        animation: blink 1s steps(2, start) infinite;
      }
      @keyframes blink {
        to {
          opacity: 0.55;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .done {
          animation: none;
        }
      }
      .hint {
        width: 100%;
        --rb-icon-size: 18px;
      }
    `], customElements.get("rb-timer-bar") || customElements.define("rb-timer-bar", $e);
// src/i18n/de.ts
var et = {
	"app.title": "Rezeptbuch",
	"nav.recipes": "Rezepte",
	"nav.drafts": "Entwürfe",
	"nav.import": "Importieren",
	"nav.menu": "Menü",
	"common.back": "Zurück",
	"common.save": "Speichern",
	"common.cancel": "Abbrechen",
	"common.delete": "Löschen",
	"common.confirm_delete": "Wirklich löschen?",
	"common.loading": "Lädt …",
	"common.retry": "Erneut versuchen",
	"common.close": "Schließen",
	"common.minutes": "{n} Min.",
	"common.hours_minutes": "{h} Std. {m} Min.",
	"common.hours": "{h} Std.",
	"common.load_more": "Mehr laden",
	"common.error": "Fehler: {message}",
	"list.search": "Suchen …",
	"list.category": "Kategorie",
	"list.all_categories": "Alle Kategorien",
	"list.uncategorized": "Ohne Kategorie",
	"list.tag": "Tag",
	"list.all_tags": "Alle Tags",
	"list.sort": "Sortierung",
	"list.empty": "Keine Rezepte gefunden.",
	"list.count": "{n} Rezepte",
	"list.cooked": "{n}× gekocht",
	"sort.name": "Name",
	"sort.rating": "Bewertung",
	"sort.last_cooked": "Zuletzt gekocht",
	"sort.least_recently_cooked": "Lange nicht gekocht",
	"sort.new": "Neueste",
	"recipe.servings": "Portionen",
	"recipe.prep": "Vorbereitung",
	"recipe.cook": "Kochen/Backen",
	"recipe.total": "Gesamt",
	"recipe.ingredients": "Zutaten",
	"recipe.steps": "Zubereitung",
	"recipe.source": "Quelle",
	"recipe.version": "Version",
	"recipe.default": "Standard",
	"recipe.set_default": "Als Standard verwenden",
	"recipe.show_diff": "Unterschiede zum Original",
	"recipe.hide_diff": "Unterschiede ausblenden",
	"recipe.no_diff": "Keine Unterschiede zum Original.",
	"recipe.shopping": "Auf die Einkaufsliste",
	"recipe.shopping_done": "{n} Einträge auf der Einkaufsliste",
	"recipe.delete": "Rezept löschen",
	"recipe.deleted": "Rezept gelöscht",
	"recipe.notes": "Notizen",
	"recipe.add_note": "Notiz hinzufügen",
	"recipe.note_placeholder": "z. B. nächstes Mal weniger Salz",
	"recipe.ratings": "Bewertungen",
	"recipe.avg": "⌀ {stars} ({n} Bewertungen)",
	"recipe.no_ratings": "Noch keine Bewertungen.",
	"recipe.rate": "Bewerten",
	"recipe.cooked": "Heute gekocht",
	"recipe.comment": "Kommentar",
	"recipe.rated": "Bewertung gespeichert",
	"recipe.history": "Verlauf",
	"recipe.last_cooked": "Zuletzt gekocht: {date}",
	"recipe.never_cooked": "Noch nie gekocht",
	"recipe.categories": "Kategorien",
	"recipe.tags": "Tags",
	"recipe.choose_stars": "Bitte Sterne wählen oder „Heute gekocht“ ankreuzen.",
	"timer.start": "Timer {time}",
	"timer.pause": "Pause",
	"timer.resume": "Weiter",
	"timer.stop": "Beenden",
	"timer.done": "Fertig: {label}",
	"timer.no_sound": "Ton nicht möglich – bitte auf den Bildschirm achten.",
	"timer.dismiss": "OK",
	"timer.step": "Schritt {n}",
	"diff.added": "neu",
	"diff.removed": "gestrichen",
	"diff.changed": "geändert",
	"drafts.empty": "Keine offenen Entwürfe.",
	"drafts.from_url": "von URL",
	"drafts.from_photo": "vom Foto",
	"drafts.manual": "manuell",
	"drafts.open": "Prüfen",
	"draft.title": "Titel",
	"draft.description": "Beschreibung",
	"draft.servings": "Portionen",
	"draft.servings_unit": "Einheit (z. B. Portionen, Stück)",
	"draft.prep": "Vorbereitung (Min.)",
	"draft.cook": "Koch-/Backzeit (Min.)",
	"draft.total": "Gesamtzeit (Min.)",
	"draft.ingredients": "Zutaten – eine pro Zeile, Gruppen als „Name:“",
	"draft.steps": "Schritte – durch eine Leerzeile getrennt",
	"draft.categories": "Kategorien",
	"draft.tags": "Tags – durch Komma getrennt",
	"draft.image": "Rezeptbild",
	"draft.no_image": "Kein Bild",
	"draft.warnings": "Hinweise",
	"draft.similar": "Ähnliche Rezepte",
	"draft.save": "Entwurf speichern",
	"draft.saved": "Entwurf gespeichert",
	"draft.confirm": "Als Rezept übernehmen",
	"draft.discard": "Verwerfen",
	"draft.confirm_discard": "Wirklich verwerfen?",
	"draft.discarded": "Entwurf verworfen",
	"draft.duplicate": "Dieses Rezept gibt es schon.",
	"draft.save_anyway": "Trotzdem übernehmen",
	"draft.preview": "Vorschau",
	"import.title": "Rezept importieren",
	"import.tab_url": "URL",
	"import.tab_photo": "Foto",
	"import.url_label": "Adresse der Rezeptseite",
	"import.url_button": "Importieren",
	"import.working": "Wird importiert …",
	"import.duplicate": "Schon vorhanden: {title}",
	"import.open_existing": "Vorhandenes öffnen",
	"import.photo_hint": "Ein oder mehrere Fotos eines Rezepts, z. B. eine Doppelseite oder eine Karteikarte. Die Reihenfolge entspricht den Seiten.",
	"import.camera": "Foto aufnehmen",
	"import.analyze": "Mit KI auswerten",
	"import.analyzing": "KI wertet die Fotos aus …",
	"import.no_ai": "Für die Texterkennung wird eine KI-Aufgabe (AI Task) benötigt – es ist noch keine eingerichtet.",
	"import.move_up": "Nach oben",
	"import.move_down": "Nach unten",
	"import.remove": "Entfernen",
	"import.page": "Seite {n}",
	"crop.title": "Ausschnitt wählen",
	"crop.hint": "Rahmen verschieben, an den Ecken die Größe ändern.",
	"crop.free": "Frei",
	"crop.apply": "Zuschneiden",
	"draft.crop": "Zuschneiden …",
	"draft.upload_cover": "Eigenes Bild hochladen",
	"draft.dish_found": "Auf Seite {n} ist ein Foto des Gerichts zu sehen – als Titelbild zuschneiden?",
	"draft.dish_crop": "Zuschneiden",
	"draft.dish_no": "Nein danke",
	"draft.pending": "Die Fotos sind gespeichert, aber noch nicht ausgewertet.",
	"drafts.open_title": "Offene Entwürfe ({n})",
	"drafts.pending": "{n} Foto(s), noch nicht ausgewertet",
	"drafts.pending_short": "nicht ausgewertet",
	"drafts.show_all": "Alle Entwürfe",
	"drafts.untitled": "Ohne Titel",
	"import.gallery": "Aus Galerie wählen",
	"import.add_gallery": "Weitere aus Galerie",
	"import.camera_hint": "Tipp: Startet die App nach der Aufnahme neu, das Foto mit der Kamera-App machen und dann über „Aus Galerie wählen“ hinzufügen. Bereits hochgeladene Seiten bleiben erhalten.",
	"import.uploading": "{n} Foto(s) werden hochgeladen …",
	"import.saved_as_draft": "Die Seiten sind als Entwurf gespeichert – auch wenn die App zwischendurch geschlossen wird.",
	"import.photos_kept": "Die Fotos bleiben als Entwurf erhalten.",
	"import.manual_from_photos": "Selbst abtippen",
	"import.tab_manual": "Manuell",
	"import.manual_hint": "Ein leeres Rezept anlegen und alles selbst eintragen.",
	"import.manual_button": "Leeres Rezept anlegen",
	"import.ai_missing_entity": "Die in den Rezeptbuch-Optionen gewählte KI-Entität gibt es nicht mehr.",
	"import.ai_providers": "Eine KI-Aufgabe liefern z. B. die Integrationen Google Gemini, OpenAI, Anthropic oder Ollama (mit einem Vision-Modell). Ist keine Entität gewählt, nimmt das Rezeptbuch die Standard-KI-Aufgabe von Home Assistant.",
	"import.ai_options": "Rezeptbuch-Optionen",
	"import.ai_add": "Integration hinzufügen",
	"import.ai_manual": "Fotos lassen sich trotzdem hochladen und selbst abtippen.",
	"lightbox.zoom_in": "Vergrößern",
	"lightbox.zoom_out": "Verkleinern",
	"lightbox.prev": "Vorheriges Bild",
	"lightbox.next": "Nächstes Bild",
	"recipe.original": "Originalvorlage",
	"recipe.add_cover": "Titelbild hinzufügen",
	"recipe.change_cover": "Titelbild ändern",
	"recipe.cover_pick": "Bild antippen, dann übernehmen oder zuschneiden.",
	"recipe.use_as_cover": "Als Titelbild",
	"recipe.remove_cover": "Titelbild entfernen",
	"recipe.cover_saved": "Titelbild gespeichert",
	"resume.text": "Unvollendeter Import – fortsetzen?",
	"resume.continue": "Fortsetzen",
	"resume.later": "Später",
	"error.not_loaded": "Das Rezeptbuch ist nicht geladen.",
	"error.not_found": "Nicht gefunden.",
	"error.unauthorized": "Dafür sind Administratorrechte nötig.",
	"error.invalid_url": "Die Adresse ist ungültig.",
	"error.blocked_address": "Zugriff auf diese Adresse ist nicht erlaubt (lokales Netz).",
	"error.fetch_failed": "Die Seite konnte nicht abgerufen werden.",
	"error.response_too_large": "Die Seite ist zu groß.",
	"error.no_recipe_found": "Auf der Seite wurde kein Rezept gefunden.",
	"error.invalid_image": "Die Datei ist kein unterstütztes Bild.",
	"error.draft_not_found": "Der Entwurf existiert nicht mehr.",
	"error.duplicate_recipe": "Dieses Rezept gibt es schon.",
	"error.no_ai_task_entity": "Keine KI-Aufgabe (ai_task) verfügbar.",
	"error.ai_task_entity_not_found": "Die gewählte KI-Entität gibt es nicht mehr.",
	"error.ai_task_failed": "Die KI-Auswertung ist fehlgeschlagen.",
	"error.no_photos": "Bitte 1 bis 10 Fotos wählen.",
	"error.invalid_input": "Ungültige Eingabe.",
	"error.conflict": "Konflikt mit vorhandenen Daten.",
	"error.unknown_error": "Unbekannter Fehler."
}, tt = {
	de: et,
	en: {
		"app.title": "Recipe book",
		"nav.recipes": "Recipes",
		"nav.drafts": "Drafts",
		"nav.import": "Import",
		"nav.menu": "Menu",
		"common.back": "Back",
		"common.save": "Save",
		"common.cancel": "Cancel",
		"common.delete": "Delete",
		"common.confirm_delete": "Really delete?",
		"common.loading": "Loading …",
		"common.retry": "Try again",
		"common.close": "Close",
		"common.minutes": "{n} min",
		"common.hours_minutes": "{h} h {m} min",
		"common.hours": "{h} h",
		"common.load_more": "Load more",
		"common.error": "Error: {message}",
		"list.search": "Search …",
		"list.category": "Category",
		"list.all_categories": "All categories",
		"list.uncategorized": "Uncategorized",
		"list.tag": "Tag",
		"list.all_tags": "All tags",
		"list.sort": "Sort",
		"list.empty": "No recipes found.",
		"list.count": "{n} recipes",
		"list.cooked": "cooked {n}×",
		"sort.name": "Name",
		"sort.rating": "Rating",
		"sort.last_cooked": "Last cooked",
		"sort.least_recently_cooked": "Not cooked for a while",
		"sort.new": "Newest",
		"recipe.servings": "Servings",
		"recipe.prep": "Preparation",
		"recipe.cook": "Cooking/baking",
		"recipe.total": "Total",
		"recipe.ingredients": "Ingredients",
		"recipe.steps": "Directions",
		"recipe.source": "Source",
		"recipe.version": "Version",
		"recipe.default": "Default",
		"recipe.set_default": "Use as default",
		"recipe.show_diff": "Differences to original",
		"recipe.hide_diff": "Hide differences",
		"recipe.no_diff": "No differences to the original.",
		"recipe.shopping": "Add to shopping list",
		"recipe.shopping_done": "{n} items on the shopping list",
		"recipe.delete": "Delete recipe",
		"recipe.deleted": "Recipe deleted",
		"recipe.notes": "Notes",
		"recipe.add_note": "Add note",
		"recipe.note_placeholder": "e.g. less salt next time",
		"recipe.ratings": "Ratings",
		"recipe.avg": "⌀ {stars} ({n} ratings)",
		"recipe.no_ratings": "No ratings yet.",
		"recipe.rate": "Rate",
		"recipe.cooked": "Cooked today",
		"recipe.comment": "Comment",
		"recipe.rated": "Rating saved",
		"recipe.history": "History",
		"recipe.last_cooked": "Last cooked: {date}",
		"recipe.never_cooked": "Never cooked",
		"recipe.categories": "Categories",
		"recipe.tags": "Tags",
		"recipe.choose_stars": "Please choose stars or tick “Cooked today”.",
		"timer.start": "Timer {time}",
		"timer.pause": "Pause",
		"timer.resume": "Resume",
		"timer.stop": "Stop",
		"timer.done": "Done: {label}",
		"timer.no_sound": "Sound not possible – please watch the screen.",
		"timer.dismiss": "OK",
		"timer.step": "Step {n}",
		"diff.added": "new",
		"diff.removed": "removed",
		"diff.changed": "changed",
		"drafts.empty": "No open drafts.",
		"drafts.from_url": "from URL",
		"drafts.from_photo": "from photo",
		"drafts.manual": "manual",
		"drafts.open": "Review",
		"draft.title": "Title",
		"draft.description": "Description",
		"draft.servings": "Servings",
		"draft.servings_unit": "Unit (e.g. servings, pieces)",
		"draft.prep": "Preparation (min)",
		"draft.cook": "Cooking/baking time (min)",
		"draft.total": "Total time (min)",
		"draft.ingredients": "Ingredients – one per line, groups as “Name:”",
		"draft.steps": "Steps – separated by a blank line",
		"draft.categories": "Categories",
		"draft.tags": "Tags – comma separated",
		"draft.image": "Recipe image",
		"draft.no_image": "No image",
		"draft.warnings": "Notes",
		"draft.similar": "Similar recipes",
		"draft.save": "Save draft",
		"draft.saved": "Draft saved",
		"draft.confirm": "Save as recipe",
		"draft.discard": "Discard",
		"draft.confirm_discard": "Really discard?",
		"draft.discarded": "Draft discarded",
		"draft.duplicate": "This recipe already exists.",
		"draft.save_anyway": "Save anyway",
		"draft.preview": "Preview",
		"import.title": "Import recipe",
		"import.tab_url": "URL",
		"import.tab_photo": "Photo",
		"import.url_label": "Address of the recipe page",
		"import.url_button": "Import",
		"import.working": "Importing …",
		"import.duplicate": "Already exists: {title}",
		"import.open_existing": "Open existing",
		"import.photo_hint": "One or more photos of a recipe, e.g. a double page or a recipe card. The order equals the pages.",
		"import.camera": "Take photo",
		"import.analyze": "Analyze with AI",
		"import.analyzing": "AI is analyzing the photos …",
		"import.no_ai": "Text recognition needs an AI task – none is set up yet.",
		"import.move_up": "Move up",
		"import.move_down": "Move down",
		"import.remove": "Remove",
		"import.page": "Page {n}",
		"crop.title": "Choose section",
		"crop.hint": "Drag the frame, resize at the corners.",
		"crop.free": "Free",
		"crop.apply": "Crop",
		"draft.crop": "Crop …",
		"draft.upload_cover": "Upload own image",
		"draft.dish_found": "Page {n} shows a photo of the dish – crop it as cover image?",
		"draft.dish_crop": "Crop",
		"draft.dish_no": "No thanks",
		"draft.pending": "The photos are saved but not analysed yet.",
		"drafts.open_title": "Open drafts ({n})",
		"drafts.pending": "{n} photo(s), not analysed yet",
		"drafts.pending_short": "not analysed",
		"drafts.show_all": "All drafts",
		"drafts.untitled": "Untitled",
		"import.gallery": "Choose from gallery",
		"import.add_gallery": "More from gallery",
		"import.camera_hint": "Tip: if the app restarts after taking the picture, use the camera app and then add the photo via “Choose from gallery”. Pages already uploaded are kept.",
		"import.uploading": "Uploading {n} photo(s) …",
		"import.saved_as_draft": "The pages are saved as a draft – even if the app is closed in between.",
		"import.photos_kept": "The photos are kept as a draft.",
		"import.manual_from_photos": "Type it myself",
		"import.tab_manual": "Manual",
		"import.manual_hint": "Create an empty recipe and enter everything yourself.",
		"import.manual_button": "Create empty recipe",
		"import.ai_missing_entity": "The AI entity selected in the Rezeptbuch options no longer exists.",
		"import.ai_providers": "AI tasks are provided e.g. by the Google Gemini, OpenAI, Anthropic or Ollama (with a vision model) integrations. If no entity is selected, Rezeptbuch uses Home Assistant's default AI task.",
		"import.ai_options": "Rezeptbuch options",
		"import.ai_add": "Add integration",
		"import.ai_manual": "You can still upload photos and type the recipe yourself.",
		"lightbox.zoom_in": "Zoom in",
		"lightbox.zoom_out": "Zoom out",
		"lightbox.prev": "Previous image",
		"lightbox.next": "Next image",
		"recipe.original": "Original source",
		"recipe.add_cover": "Add cover image",
		"recipe.change_cover": "Change cover image",
		"recipe.cover_pick": "Tap an image, then use it or crop it.",
		"recipe.use_as_cover": "Use as cover",
		"recipe.remove_cover": "Remove cover image",
		"recipe.cover_saved": "Cover image saved",
		"resume.text": "Unfinished import – continue?",
		"resume.continue": "Continue",
		"resume.later": "Later",
		"error.not_loaded": "The recipe book is not loaded.",
		"error.not_found": "Not found.",
		"error.unauthorized": "Administrator rights are required.",
		"error.invalid_url": "The address is invalid.",
		"error.blocked_address": "Access to this address is not allowed (local network).",
		"error.fetch_failed": "The page could not be fetched.",
		"error.response_too_large": "The page is too large.",
		"error.no_recipe_found": "No recipe was found on the page.",
		"error.invalid_image": "The file is not a supported image.",
		"error.draft_not_found": "The draft no longer exists.",
		"error.duplicate_recipe": "This recipe already exists.",
		"error.no_ai_task_entity": "No AI task (ai_task) available.",
		"error.ai_task_entity_not_found": "The selected AI entity no longer exists.",
		"error.ai_task_failed": "The AI analysis failed.",
		"error.no_photos": "Please choose 1 to 10 photos.",
		"error.invalid_input": "Invalid input.",
		"error.conflict": "Conflict with existing data.",
		"error.unknown_error": "Unknown error."
	}
};
function nt(e) {
	return (e ?? "").toLowerCase().startsWith("de") ? "de" : "en";
}
function rt(e) {
	let t = tt[nt(e)];
	return (e, n) => {
		let r = t[e] ?? et[e] ?? e;
		if (n) for (let [e, t] of Object.entries(n)) r = r.split(`{${e}}`).join(String(t));
		return r;
	};
}
function U(e, t) {
	let n = `error.${t.code}`;
	return n in et ? e(n) : e("common.error", { message: t.message || t.code });
}
// src/pending.ts
var W = "rezeptbuch.pending_import";
function G() {
	try {
		return globalThis.localStorage ?? null;
	} catch {
		return null;
	}
}
function K(e, t, n = G(), r = Date.now()) {
	try {
		n?.setItem(W, JSON.stringify({
			draftId: e,
			path: t,
			savedAt: r
		}));
	} catch {}
}
function q(e = G(), t = Date.now()) {
	try {
		let n = e?.getItem(W);
		if (!n) return null;
		let r = JSON.parse(n);
		return typeof r.draftId != "number" || !Number.isInteger(r.draftId) || r.draftId <= 0 || typeof r.path != "string" || !r.path.startsWith("/") || typeof r.savedAt != "number" || t - r.savedAt > 12096e5 ? (e?.removeItem(W), null) : {
			draftId: r.draftId,
			path: r.path,
			savedAt: r.savedAt
		};
	} catch {
		return null;
	}
}
function J(e, t = G()) {
	try {
		if (e !== void 0 && q(t)?.draftId !== e) return;
		t?.removeItem(W);
	} catch {}
}
// src/router.ts
function it(e) {
	let t = (e ?? "").split("/").filter(Boolean), n = Number(t[1]);
	switch (t[0]) {
		case "rezept": return Number.isInteger(n) && n > 0 ? {
			view: "recipe",
			recipeId: n
		} : { view: "list" };
		case "entwuerfe": return { view: "drafts" };
		case "entwurf": return Number.isInteger(n) && n > 0 ? {
			view: "draft",
			draftId: n
		} : { view: "drafts" };
		case "import": return { view: "import" };
		default: return { view: "list" };
	}
}
function at(e) {
	switch (e.view) {
		case "recipe": return `/rezept/${e.recipeId}`;
		case "drafts": return "/entwuerfe";
		case "draft": return `/entwurf/${e.draftId}`;
		case "import": return "/import";
		default: return "";
	}
}
function ot(e, t, n = !1) {
	let r = `${e}${at(t)}`;
	n ? history.replaceState(null, "", r) : history.pushState(null, "", r), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: n } }));
}
// src/crop.ts
var st = .05, ct = 4 / 3, Y = (e, t, n) => Math.min(n, Math.max(t, e)), lt = (e) => Math.round(e * 1e4) / 1e4, X = (e) => e.map(lt);
function ut(e, t) {
	return t / e;
}
function dt(e, t) {
	if (!t) return [
		.05,
		.05,
		.95,
		.95
	];
	let n = ut(t, e), r = .9, i = r * n;
	return i > .9 && (i = .9, r = i / n), X([
		(1 - r) / 2,
		(1 - i) / 2,
		(1 + r) / 2,
		(1 + i) / 2
	]);
}
function ft(e, t, n) {
	let r = e[2] - e[0], i = e[3] - e[1], a = Y(e[0] + t, 0, 1 - r), o = Y(e[1] + n, 0, 1 - i);
	return X([
		a,
		o,
		a + r,
		o + i
	]);
}
function pt(e, t, n, r, i, a) {
	let o = t.includes("e") ? 1 : -1, s = t.includes("s") ? 1 : -1, c = o > 0 ? e[0] : e[2], l = s > 0 ? e[1] : e[3], u = (o > 0 ? e[2] : e[0]) + n, d = (s > 0 ? e[3] : e[1]) + r, f = o > 0 ? 1 - c : c, p = s > 0 ? 1 - l : l, m = Y(o * (u - c), st, f), h;
	if (i) {
		let e = ut(i, a);
		h = m * e, h > p && (h = p, m = h / e), h < .05 && (h = Math.min(st, p), m = Math.min(h / e, f));
	} else h = Y(s * (d - l), st, p);
	let ee = o > 0 ? c : c - m, g = s > 0 ? l : l - h;
	return X([
		ee,
		g,
		ee + m,
		g + h
	]);
}
function mt(e, t, n) {
	if (!t) return e;
	let r = ut(t, n), i = e[2] - e[0], a = i * r;
	a > 1 && (a = 1, i = a / r), i > 1 && (i = 1, a = i * r);
	let o = (e[0] + e[2]) / 2, s = (e[1] + e[3]) / 2, c = Y(o - i / 2, 0, 1 - i), l = Y(s - a / 2, 0, 1 - a);
	return X([
		c,
		l,
		c + i,
		l + a
	]);
}
// src/components/rb-cropper.ts
var ht, gt = class extends L {
	constructor() {
		super(), this._drag = null, this.box = null, this._box = null, this._ratio = ct, this._aspect = 1;
	}
	onLoad(e) {
		let t = e.target;
		this._aspect = t.naturalWidth / Math.max(1, t.naturalHeight), this._box = this.box ? mt(this.box, this._ratio, this._aspect) : dt(this._aspect, this._ratio);
	}
	down(e, t) {
		this._box && (e.preventDefault(), e.stopPropagation(), e.currentTarget.setPointerCapture(e.pointerId), this._drag = {
			mode: t,
			x: e.clientX,
			y: e.clientY,
			start: this._box,
			id: e.pointerId
		});
	}
	move(e) {
		let t = this._drag;
		if (!t || t.id !== e.pointerId) return;
		let n = this.renderRoot.querySelector(".frame");
		if (!n) return;
		let r = (e.clientX - t.x) / n.clientWidth, i = (e.clientY - t.y) / n.clientHeight;
		this._box = t.mode === "move" ? ft(t.start, r, i) : pt(t.start, t.mode, r, i, this._ratio, this._aspect);
	}
	up(e) {
		this._drag?.id === e.pointerId && (this._drag = null);
	}
	setRatio(e) {
		this._ratio = e, this._box &&= mt(this._box, e, this._aspect);
	}
	done(e) {
		this.dispatchEvent(new CustomEvent(e ? "crop" : "cancel", { detail: e }));
	}
	render() {
		let e = this.t, t = this._box, n = (e) => `${(e * 100).toFixed(3)}%`;
		return k`<div class="backdrop" @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}>
      <div class="dialog" role="dialog" aria-label=${e("crop.title")}>
        <h2>${e("crop.title")}</h2>
        <p class="muted">${e("crop.hint")}</p>
        <div class="stage">
          <div class="frame">
            <img src=${this.src} alt="" @load=${this.onLoad} />
            ${t ? k`<div
                  class="box"
                  style=${`left:${n(t[0])};top:${n(t[1])};width:${n(t[2] - t[0])};height:${n(t[3] - t[1])}`}
                  @pointerdown=${(e) => this.down(e, "move")}
                >
                  ${[
			"nw",
			"ne",
			"sw",
			"se"
		].map((e) => k`<span class="h ${e}" @pointerdown=${(t) => this.down(t, e)}></span>`)}
                </div>` : ""}
          </div>
        </div>
        <div class="actions">
          <button aria-pressed=${this._ratio === ct} @click=${() => this.setRatio(ct)}>4:3</button>
          <button aria-pressed=${this._ratio === null} @click=${() => this.setRatio(null)}>${e("crop.free")}</button>
          <span class="grow"></span>
          <button @click=${() => this.done(null)}>${e("common.cancel")}</button>
          <button class="primary" ?disabled=${!t} @click=${() => this.done(t)}>${e("crop.apply")}</button>
        </div>
      </div>
    </div>`;
	}
};
ht = gt, ht.properties = {
	t: { attribute: !1 },
	src: { type: String },
	box: { attribute: !1 },
	_box: { state: !0 },
	_ratio: { state: !0 },
	_aspect: { state: !0 }
}, ht.styles = [
	V,
	Ye,
	g`
      .stage {
        display: flex;
        justify-content: center;
        touch-action: none;
        user-select: none;
      }
      .frame {
        position: relative;
        display: inline-block;
        line-height: 0;
      }
      .frame img {
        max-width: 100%;
        max-height: 65vh;
        display: block;
        pointer-events: none;
      }
      .box {
        position: absolute;
        box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.55);
        outline: 2px solid #fff;
        cursor: move;
        touch-action: none;
      }
      .frame {
        overflow: hidden;
      }
      .h {
        position: absolute;
        width: 28px;
        height: 28px;
        margin: -14px;
        border-radius: 50%;
        background: #fff;
        border: 2px solid var(--primary-color);
        touch-action: none;
      }
      .nw {
        left: 0;
        top: 0;
        cursor: nwse-resize;
      }
      .ne {
        right: 0;
        top: 0;
        margin-right: -14px;
        cursor: nesw-resize;
      }
      .sw {
        left: 0;
        bottom: 0;
        margin-bottom: -14px;
        cursor: nesw-resize;
      }
      .se {
        right: 0;
        bottom: 0;
        margin-right: -14px;
        margin-bottom: -14px;
        cursor: nwse-resize;
      }
      button[aria-pressed="true"] {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
    `
], customElements.get("rb-cropper") || customElements.define("rb-cropper", gt);
var Z = {
	scale: 1,
	x: 0,
	y: 0
}, _t = (e, t, n) => Math.min(n, Math.max(t, e));
function vt(e, t, n) {
	let r = (e.scale - 1) * t / 2, i = (e.scale - 1) * n / 2;
	return {
		scale: e.scale,
		x: _t(e.x, -r, r),
		y: _t(e.y, -i, i)
	};
}
function yt(e, t, n, r, i, a) {
	let o = _t(e.scale * t, 1, 6), s = o / e.scale, c = {
		scale: o,
		x: n - (n - e.x) * s,
		y: r - (r - e.y) * s
	};
	return o === 1 ? Z : vt(c, i, a);
}
function bt(e, t, n, r, i) {
	return e.scale <= 1 ? Z : vt({
		scale: e.scale,
		x: e.x + t,
		y: e.y + n
	}, r, i);
}
// src/components/rb-lightbox.ts
var xt, St = class extends L {
	constructor() {
		super(), this._pointers = /* @__PURE__ */ new Map(), this._start = null, this._lastTap = 0, this._onKey = (e) => {
			e.key === "Escape" ? this.close() : e.key === "ArrowRight" ? this.go(1) : e.key === "ArrowLeft" && this.go(-1);
		}, this.images = [], this.index = 0, this._z = Z;
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("keydown", this._onKey);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("keydown", this._onKey);
	}
	get stage() {
		return this.renderRoot.querySelector(".stage");
	}
	rel(e, t) {
		let n = this.stage?.getBoundingClientRect();
		return n ? [
			e - n.left - n.width / 2,
			t - n.top - n.height / 2,
			n.width,
			n.height
		] : [
			0,
			0,
			1,
			1
		];
	}
	close() {
		this.dispatchEvent(new Event("close"));
	}
	go(e) {
		let t = this.index + e;
		t < 0 || t >= this.images.length || (this.index = t, this._z = Z);
	}
	zoom(e, t, n) {
		let [r, i, a, o] = this.rel(t ?? 0, n ?? 0), s = t === void 0 || n === void 0;
		this._z = yt(this._z, e, s ? 0 : r, s ? 0 : i, a, o);
	}
	onWheel(e) {
		e.preventDefault(), this.zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX, e.clientY);
	}
	onDown(e) {
		e.target.closest("button") || (e.currentTarget.setPointerCapture(e.pointerId), this._pointers.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		}), this._pointers.size === 1 && (this._start = {
			x: e.clientX,
			y: e.clientY,
			t: Date.now()
		}));
	}
	onMove(e) {
		let t = this._pointers.get(e.pointerId);
		if (t) {
			if (this._pointers.size === 2) {
				let [t, n] = [...this._pointers.values()], r = Math.hypot(t.x - n.x, t.y - n.y);
				this._pointers.set(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				});
				let [i, a] = [...this._pointers.values()], o = Math.hypot(i.x - a.x, i.y - a.y);
				r > 0 && this.zoom(o / r, (i.x + a.x) / 2, (i.y + a.y) / 2), this._start = null;
			} else if (this._pointers.set(e.pointerId, {
				x: e.clientX,
				y: e.clientY
			}), this._z.scale > 1) {
				let [, , n, r] = this.rel(0, 0);
				this._z = bt(this._z, e.clientX - t.x, e.clientY - t.y, n, r);
			}
		}
	}
	onUp(e) {
		this._pointers.delete(e.pointerId);
		let t = this._start;
		if (!t || this._pointers.size) return;
		this._start = null;
		let n = e.clientX - t.x, r = e.clientY - t.y;
		if (this._z.scale === 1 && Math.abs(n) > 60 && Math.abs(n) > Math.abs(r) * 1.5) this.go(n < 0 ? 1 : -1);
		else if (Math.hypot(n, r) < 10 && Date.now() - t.t < 300) {
			let t = Date.now();
			t - this._lastTap < 320 ? (this._z.scale > 1 ? this._z = Z : this.zoom(2.5, e.clientX, e.clientY), this._lastTap = 0) : this._lastTap = t;
		}
	}
	render() {
		let e = this.t, t = this.images[this.index], r = this._z;
		return k`
      <div class="bar">
        <span class="label">
          ${t?.label ?? ""}${this.images.length > 1 ? ` (${this.index + 1}/${this.images.length})` : ""}
        </span>
        <button class="icon" aria-label=${e("lightbox.zoom_out")} @click=${() => this.zoom(1 / 1.5)}>
          <rb-icon .path=${"M15.5,14H14.71L14.43,13.73C15.41,12.59 16,11.11 16,9.5A6.5,6.5 0 0,0 9.5,3A6.5,6.5 0 0,0 3,9.5A6.5,6.5 0 0,0 9.5,16C11.11,16 12.59,15.41 13.73,14.43L14,14.71V15.5L19,20.5L20.5,19L15.5,14M9.5,14C7,14 5,12 5,9.5C5,7 7,5 9.5,5C12,5 14,7 14,9.5C14,12 12,14 9.5,14M7,9H12V10H7V9Z"}></rb-icon>
        </button>
        <button class="icon" aria-label=${e("lightbox.zoom_in")} @click=${() => this.zoom(1.5)}>
          <rb-icon .path=${"M15.5,14L20.5,19L19,20.5L14,15.5V14.71L13.73,14.43C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.43,13.73L14.71,14H15.5M9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14M12,10H10V12H9V10H7V9H9V7H10V9H12V10Z"}></rb-icon>
        </button>
        <button class="icon" aria-label=${e("common.close")} @click=${this.close}>
          <rb-icon .path=${n}></rb-icon>
        </button>
      </div>
      <div
        class="stage"
        @wheel=${this.onWheel}
        @pointerdown=${this.onDown}
        @pointermove=${this.onMove}
        @pointerup=${this.onUp}
        @pointercancel=${this.onUp}
      >
        ${t?.url ? k`<img
              src=${t.url}
              alt=${t.label ?? ""}
              draggable="false"
              style=${`transform: translate(${r.x}px, ${r.y}px) scale(${r.scale})`}
            />` : j}
        ${this.index > 0 ? k`<button class="icon nav prev" aria-label=${e("lightbox.prev")} @click=${() => this.go(-1)}>
              <rb-icon .path=${"M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z"}></rb-icon>
            </button>` : j}
        ${this.index < this.images.length - 1 ? k`<button class="icon nav next" aria-label=${e("lightbox.next")} @click=${() => this.go(1)}>
              <rb-icon .path=${"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"}></rb-icon>
            </button>` : j}
      </div>
    `;
	}
};
xt = St, xt.properties = {
	t: { attribute: !1 },
	images: { attribute: !1 },
	index: { type: Number },
	_z: { state: !0 }
}, xt.styles = [V, g`
      :host {
        position: fixed;
        inset: 0;
        z-index: 20;
        background: #000;
        color: #fff;
        display: flex;
        flex-direction: column;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px;
        padding-top: calc(6px + env(safe-area-inset-top, 0));
      }
      .bar button {
        color: #fff;
      }
      .bar .label {
        flex: 1;
        margin-left: 8px;
      }
      .stage {
        flex: 1;
        min-height: 0;
        overflow: hidden;
        touch-action: none;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .stage img {
        position: absolute;
        inset: 0;
        margin: auto;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        user-select: none;
        -webkit-user-drag: none;
        will-change: transform;
      }
      .nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(0, 0, 0, 0.4);
        color: #fff;
      }
      .prev {
        left: 8px;
      }
      .next {
        right: 8px;
      }
    `], customElements.get("rb-lightbox") || customElements.define("rb-lightbox", St);
// src/context.ts
function Ct(e, t = 0) {
	return e.flatMap((e) => [{
		category: e,
		depth: t
	}, ...Ct(e.children, t + 1)]);
}
// src/image.ts
var wt = 2e3;
function Tt(e, t, n = wt) {
	let r = Math.max(e, t);
	if (r <= n) return [e, t];
	let i = n / r;
	return [Math.round(e * i), Math.round(t * i)];
}
async function Et(e) {
	try {
		let t = await createImageBitmap(e, { imageOrientation: "from-image" }), [n, r] = Tt(t.width, t.height), i = document.createElement("canvas");
		i.width = n, i.height = r;
		let a = i.getContext("2d");
		return a ? (a.drawImage(t, 0, 0, n, r), t.close(), await new Promise((e) => i.toBlob(e, "image/jpeg", .85)) ?? e) : e;
	} catch {
		return e;
	}
}
// src/views/draft-editor.ts
var Dt;
function Ot(e) {
	let t = e.version;
	return {
		title: e.title,
		description: e.description,
		servings: t.servings ? String(t.servings) : "",
		servings_unit: t.servings_unit ?? "",
		prep_time: t.prep_time ? String(t.prep_time) : "",
		cook_time: t.cook_time ? String(t.cook_time) : "",
		total_time: t.total_time ? String(t.total_time) : "",
		ingredients: e.ingredient_lines.join("\n"),
		steps: e.step_lines.join("\n\n"),
		tags: e.tags.join(", "),
		category_ids: [...e.category_ids],
		image: e.image
	};
}
var Q = (e) => e.trim() ? Number(e.replace(",", ".")) : null, kt = class extends L {
	constructor() {
		super(), this._draft = null, this._form = null, this._tree = null, this._error = "", this._busy = !1, this._duplicate = !1, this._confirmDiscard = !1, this._crop = null, this._lightbox = null, this._hideDish = !1;
	}
	updated(e) {
		e.has("draftId") && this.load();
	}
	async load() {
		this._error = "";
		try {
			let [e, t] = await Promise.all([this.ctx.api.draft(this.draftId), this.ctx.api.categories()]);
			this._draft = e, this._form = Ot(e), this._tree = t, e.source_type === "photo" && K(e.id, `/entwurf/${e.id}`);
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		}
	}
	set(e, t) {
		this._form &&= {
			...this._form,
			[e]: t
		};
	}
	async save() {
		let e = this._form;
		if (!e) return !1;
		try {
			let t = await this.ctx.api.updateDraft(this.draftId, {
				title: e.title.trim(),
				description: e.description.trim(),
				servings: Q(e.servings),
				servings_unit: e.servings_unit.trim() || null,
				prep_time: Q(e.prep_time),
				cook_time: Q(e.cook_time),
				total_time: Q(e.total_time),
				ingredient_lines: qe(e.ingredients),
				step_lines: Ke(e.steps),
				tags: Je(e.tags),
				category_ids: e.category_ids,
				image: e.image
			});
			return this._draft = t, this._form = Ot(t), !0;
		} catch (e) {
			return this.ctx.toast(U(this.ctx.t, this.ctx.fail(e))), !1;
		}
	}
	async onSave() {
		this._busy = !0, await this.save() && this.ctx.toast(this.ctx.t("draft.saved")), this._busy = !1;
	}
	async onConfirm(e = !1) {
		this._busy = !0;
		try {
			if (!await this.save()) return;
			let t = await this.ctx.api.confirmDraft(this.draftId, e);
			J(this.draftId), this.ctx.go({
				view: "recipe",
				recipeId: t.recipe_id
			});
		} catch (e) {
			let t = this.ctx.fail(e);
			t.code === "duplicate_recipe" ? this._duplicate = !0 : this.ctx.toast(U(this.ctx.t, t));
		} finally {
			this._busy = !1;
		}
	}
	async onDiscard() {
		if (!this._confirmDiscard) this._confirmDiscard = !0, setTimeout(() => this._confirmDiscard = !1, 4e3);
		else {
			this._busy = !0;
			try {
				await this.ctx.api.discardDraft(this.draftId), J(this.draftId), this.ctx.toast(this.ctx.t("draft.discarded")), this.ctx.go({ view: "drafts" });
			} catch (e) {
				this.ctx.toast(U(this.ctx.t, this.ctx.fail(e)));
			} finally {
				this._busy = !1;
			}
		}
	}
	applyImages(e) {
		this._draft = e, this._form &&= {
			...this._form,
			image: e.image
		};
	}
	async recognize() {
		this._busy = !0;
		try {
			await this.save();
			let e = await this.ctx.api.recognize(this.draftId);
			this._draft = e, this._form = Ot(e);
		} catch (e) {
			this.ctx.toast(U(this.ctx.t, this.ctx.fail(e))), await this.load();
		} finally {
			this._busy = !1;
		}
	}
	async pickCover(e) {
		this.set("image", e);
		try {
			this.applyImages(await this.ctx.api.setDraftCover(this.draftId, e));
		} catch (e) {
			this.ctx.toast(U(this.ctx.t, this.ctx.fail(e)));
		}
	}
	async applyCrop(e) {
		let t = this._crop;
		if (this._crop = null, t) {
			this._busy = !0;
			try {
				this.applyImages(await this.ctx.api.setDraftCover(this.draftId, t.path, e)), this._hideDish = !0;
			} catch (e) {
				this.ctx.toast(U(this.ctx.t, this.ctx.fail(e)));
			} finally {
				this._busy = !1;
			}
		}
	}
	async uploadCover(e) {
		let t = e.target, n = t.files?.[0];
		if (t.value = "", n) {
			this._busy = !0;
			try {
				let e = await this.ctx.api.uploadImage("draft_cover", this.draftId, await Et(n));
				e.draft && this.applyImages(e.draft);
			} catch (e) {
				this.ctx.toast(U(this.ctx.t, this.ctx.fail(e)));
			} finally {
				this._busy = !1;
			}
		}
	}
	render() {
		let { t } = this.ctx;
		if (this._error) return k`<p class="error">${this._error}</p>`;
		let n = this._draft, r = this._form;
		if (!n || !r) return k`<p class="muted">${t("common.loading")}</p>`;
		let a = (e) => e.target.value;
		return k`
      <div class="top">
        <button class="icon" aria-label=${t("common.back")} @click=${() => this.ctx.go({ view: "drafts" })}>
          <rb-icon .path=${e}></rb-icon>
        </button>
        <h1>${r.title || "–"}</h1>
      </div>
      ${n.status === "pending" ? k`<div class="warning row">
            <span class="grow">
              ${t("draft.pending")} ${n.last_error ? k`<br /><span class="muted">${n.last_error}</span>` : j}
            </span>
            <button
              class="primary"
              ?disabled=${this._busy || this.ctx.info !== null && !this.ctx.info.ai_task_available}
              @click=${this.recognize}
            >
              <rb-icon .path=${l}></rb-icon>${this._busy ? t("import.analyzing") : t("import.analyze")}
            </button>
          </div>` : j}
      ${n.pages.length ? k`<label>${t("recipe.original")}</label>
            <div class="pages">
              ${n.pages.map((e, n) => k`<button aria-label=${t("import.page", { n: n + 1 })} @click=${() => this._lightbox = n}>
                    ${e.url ? k`<img src=${e.url} alt="" />` : j}
                  </button>`)}
            </div>` : j}
      ${this._lightbox === null ? j : k`<rb-lightbox
            .t=${t}
            .images=${n.pages.map((e, n) => ({
			url: e.url,
			label: t("import.page", { n: n + 1 })
		}))}
            .index=${this._lightbox}
            @close=${() => this._lightbox = null}
          ></rb-lightbox>`}
      ${this._crop ? k`<rb-cropper
            .t=${t}
            .src=${this._crop.url}
            .box=${this._crop.box}
            @crop=${(e) => this.applyCrop(e.detail)}
            @cancel=${() => this._crop = null}
          ></rb-cropper>` : j}
      ${n.warnings.length ? k`<div class="warning">
            <strong>${t("draft.warnings")}</strong>
            <ul>
              ${n.warnings.map((e) => k`<li>${e}</li>`)}
            </ul>
          </div>` : j}
      ${n.similar_recipes.length ? k`<p class="row">
            ${t("draft.similar")}:
            ${n.similar_recipes.map((e) => k`<button @click=${() => this.ctx.go({
			view: "recipe",
			recipeId: e.id
		})}>${e.title}</button>`)}
          </p>` : j}
      <div class="layout">
        <div class="card">
          <label for="title">${t("draft.title")}</label>
          <input id="title" .value=${r.title} @input=${(e) => this.set("title", a(e))} />
          <label for="desc">${t("draft.description")}</label>
          <input id="desc" .value=${r.description} @input=${(e) => this.set("description", a(e))} />
          <div class="nums">
            ${[
			["servings", "draft.servings"],
			["prep_time", "draft.prep"],
			["cook_time", "draft.cook"],
			["total_time", "draft.total"]
		].map(([e, n]) => k`<div>
                  <label for=${e}>${t(n)}</label>
                  <input
                    id=${e}
                    inputmode="decimal"
                    .value=${r[e]}
                    @input=${(t) => this.set(e, a(t))}
                  />
                </div>`)}
            <div>
              <label for="unit">${t("draft.servings_unit")}</label>
              <input id="unit" .value=${r.servings_unit} @input=${(e) => this.set("servings_unit", a(e))} />
            </div>
          </div>
          <label for="ing">${t("draft.ingredients")}</label>
          <textarea
            id="ing"
            class="ing"
            .value=${r.ingredients}
            @input=${(e) => this.set("ingredients", a(e))}
          ></textarea>
        </div>
        <div class="card">
          <label for="steps">${t("draft.steps")}</label>
          <textarea
            id="steps"
            class="steps"
            .value=${r.steps}
            @input=${(e) => this.set("steps", a(e))}
          ></textarea>
          ${this.renderCategories(r)}
          <label for="tags">${t("draft.tags")}</label>
          <input id="tags" .value=${r.tags} @input=${(e) => this.set("tags", a(e))} />
          ${this.renderImages(n, r)}
        </div>
      </div>
      <div class="actions">
        ${this._duplicate ? k`<span class="warning grow">${t("draft.duplicate")}</span>
              <button ?disabled=${this._busy} @click=${() => this.onConfirm(!0)}>${t("draft.save_anyway")}</button>` : j}
        <button class="danger" ?disabled=${this._busy} @click=${this.onDiscard}>
          <rb-icon .path=${i}></rb-icon>${this._confirmDiscard ? t("draft.confirm_discard") : t("draft.discard")}
        </button>
        <button ?disabled=${this._busy} @click=${this.onSave}>${t("draft.save")}</button>
        <button class="primary" ?disabled=${this._busy || !r.title.trim()} @click=${() => this.onConfirm()}>
          <rb-icon .path=${"M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"}></rb-icon>${t("draft.confirm")}
        </button>
      </div>
    `;
	}
	renderCategories(e) {
		let { t } = this.ctx, n = this._tree ? Ct(this._tree.categories) : [];
		return k`<label>${t("draft.categories")}</label>
      <div class="cats">
        ${n.map(({ category: t, depth: n }) => k`<label style=${`padding-left:${n * 20}px`}>
              <input
                type="checkbox"
                .checked=${e.category_ids.includes(t.id)}
                @change=${(n) => {
			let r = n.target.checked, i = e.category_ids.filter((e) => e !== t.id);
			this.set("category_ids", r ? [...i, t.id] : i);
		}}
              />
              ${t.name}
            </label>`)}
      </div>`;
	}
	renderImages(e, t) {
		let { t: n } = this.ctx, i = e.images.find((e) => e.path === t.image), a = e.dish_photo, s = a ? e.pages.findIndex((e) => e.path === a.path) : -1, c = s >= 0 ? e.pages[s].url : null, l = !!t.image && !e.pages.some((e) => e.path === t.image);
		return k`<label>${n("draft.image")}</label>
      ${a && c && !this._hideDish && !l ? k`<div class="warning row">
            <span class="grow">${n("draft.dish_found", { n: s + 1 })}</span>
            <button @click=${() => this._crop = {
			path: a.path,
			url: c,
			box: a.box
		}}>
              <rb-icon .path=${r}></rb-icon>${n("draft.dish_crop")}
            </button>
            <button @click=${() => this._hideDish = !0}>${n("draft.dish_no")}</button>
          </div>` : j}
      <div class="images">
        <label class=${t.image ? "" : "selected"}>
          <span class="none muted">${n("draft.no_image")}</span>
          <input type="radio" name="img" .checked=${!t.image} @change=${() => this.pickCover(null)} />
        </label>
        ${e.images.map((e) => k`<label class=${t.image === e.path ? "selected" : ""}>
              ${e.url ? k`<img src=${e.url} alt="" />` : j}
              <input
                type="radio"
                name="img"
                .checked=${t.image === e.path}
                @change=${() => this.pickCover(e.path)}
              />
            </label>`)}
      </div>
      <div class="row" style="margin-top:8px">
        <button
          ?disabled=${!i?.url || this._busy}
          @click=${() => i?.url && (this._crop = {
			path: i.path,
			url: i.url,
			box: null
		})}
        >
          <rb-icon .path=${r}></rb-icon>${n("draft.crop")}
        </button>
        <label class="btn" for="cover-file"><rb-icon .path=${o}></rb-icon>${n("draft.upload_cover")}</label>
        <input id="cover-file" type="file" accept="image/*" ?disabled=${this._busy} @change=${this.uploadCover} />
      </div>`;
	}
};
Dt = kt, Dt.properties = {
	ctx: { attribute: !1 },
	draftId: { type: Number },
	_draft: { state: !0 },
	_form: { state: !0 },
	_tree: { state: !0 },
	_error: { state: !0 },
	_busy: { state: !0 },
	_duplicate: { state: !0 },
	_confirmDiscard: { state: !0 },
	_crop: { state: !0 },
	_lightbox: { state: !0 },
	_hideDish: { state: !0 }
}, Dt.styles = [V, g`
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
      }
      .top h1 {
        flex: 1;
        margin: 0;
      }
      .layout {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
        align-items: start;
      }
      @media (max-width: 860px) {
        .layout {
          grid-template-columns: 1fr;
        }
      }
      .nums {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 0 8px;
      }
      textarea.ing {
        min-height: 260px;
      }
      textarea.steps {
        min-height: 320px;
      }
      .cats {
        max-height: 260px;
        overflow: auto;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 4px 8px;
      }
      .cats label {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        margin: 0;
        color: var(--primary-text-color);
        font-size: 1rem;
      }
      .cats input,
      .images input {
        width: 22px;
        min-height: 22px;
      }
      .images {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .images label {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        margin: 0;
      }
      .images img {
        width: 110px;
        height: 110px;
        object-fit: cover;
        border-radius: 8px;
      }
      .images label.selected img,
      .images label.selected .none {
        outline: 3px solid var(--primary-color);
        outline-offset: 2px;
      }
      .none {
        width: 110px;
        height: 110px;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        border-radius: 8px;
        border: 1px dashed var(--divider-color);
      }
      .pages {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 4px;
        margin-bottom: 12px;
      }
      .pages button {
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
        flex: none;
        min-height: 0;
      }
      .pages img {
        height: 120px;
        width: auto;
        display: block;
      }
      input[type="file"] {
        display: none;
      }
      label.btn {
        margin: 0;
        font-size: 1rem;
        color: var(--primary-text-color);
      }
      .actions {
        position: sticky;
        bottom: 0;
        padding: 12px 0;
        background: var(--primary-background-color);
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .warning ul {
        margin: 4px 0 0;
        padding-left: 1.2em;
      }
    `], customElements.get("rb-draft-editor") || customElements.define("rb-draft-editor", kt);
// src/views/drafts-view.ts
var At, jt = class extends L {
	constructor() {
		super(), this._drafts = [], this._error = "", this._loaded = !1;
	}
	connectedCallback() {
		super.connectedCallback(), this.load();
	}
	async load() {
		try {
			this._drafts = (await this.ctx.api.drafts()).drafts;
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		} finally {
			this._loaded = !0;
		}
	}
	render() {
		let { t: e, language: t } = this.ctx;
		if (this._error) return k`<p class="error">${this._error}</p>`;
		if (!this._loaded) return k`<p class="muted">${e("common.loading")}</p>`;
		if (!this._drafts.length) return k`<p class="muted">${e("drafts.empty")}</p>`;
		let n = {
			url: e("drafts.from_url"),
			photo: e("drafts.from_photo"),
			manual: e("drafts.manual")
		};
		return k`<div class="list">
      ${this._drafts.map((r) => {
			let i = r.images.find((e) => e.path === r.image) ?? r.images[0];
			return k`<div class="card item">
          ${i?.url ? k`<img src=${i.url} alt="" loading="lazy" />` : k`<span class="ph"><rb-icon .path=${a}></rb-icon></span>`}
          <div class="grow">
            <div><strong>${r.title || e("drafts.untitled")}</strong></div>
            <div class="muted row">
              <span>${n[r.source_type]} · ${B(t, r.created)}</span>
              ${r.status === "pending" ? k`<span class="chip">${e("drafts.pending", { n: r.pages.length })}</span>` : j}
              ${r.warnings.length ? k`<span class="row warn"><rb-icon .path=${"M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16"}></rb-icon>${r.warnings.length}</span>` : j}
            </div>
          </div>
          <button class="primary" @click=${() => this.ctx.go({
				view: "draft",
				draftId: r.id
			})}>
            ${e("drafts.open")}
          </button>
        </div>`;
		})}
    </div>`;
	}
};
At = jt, At.properties = {
	ctx: { attribute: !1 },
	_drafts: { state: !0 },
	_error: { state: !0 },
	_loaded: { state: !0 }
}, At.styles = [V, g`
      .list {
        display: grid;
        gap: 10px;
      }
      .item {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .item img,
      .ph {
        width: 72px;
        height: 72px;
        object-fit: cover;
        border-radius: 8px;
        flex: none;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .warn {
        color: var(--warning-color, #ffa600);
        --rb-icon-size: 18px;
      }
    `], customElements.get("rb-drafts-view") || customElements.define("rb-drafts-view", jt);
// src/views/import-view.ts
var Mt, Nt = 10;
function Pt(e, t) {
	t?.preventDefault(), history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var Ft = class extends L {
	constructor() {
		super(), this._tab = "url", this._url = "", this._draft = null, this._uploading = 0, this._busy = !1, this._error = "", this._duplicate = null;
	}
	connectedCallback() {
		super.connectedCallback(), this.resume();
	}
	async resume() {
		let e = q();
		if (e && e.path === "/import") try {
			let t = await this.ctx.api.draft(e.draftId);
			t.source_type === "photo" && t.status === "pending" ? (this._draft = t, this._tab = "photo") : J(e.draftId);
		} catch (t) {
			this.ctx.fail(t).code === "draft_not_found" && J(e.draftId);
		}
	}
	async importUrl(e = !1) {
		this._busy = !0, this._error = "", this._duplicate = null;
		try {
			let t = await this.ctx.api.importUrl(this._url.trim(), e);
			t.status === "duplicate" ? this._duplicate = {
				recipe_id: t.recipe_id,
				title: t.title
			} : this.ctx.go({
				view: "draft",
				draftId: t.draft.id
			});
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		} finally {
			this._busy = !1;
		}
	}
	async addFiles(e) {
		let t = e.target, n = Nt - (this._draft?.pages.length ?? 0), r = Array.from(t.files ?? []).filter((e) => e.type.startsWith("image/") || !e.type).slice(0, Math.max(0, n));
		if (t.value = "", !r.length) n <= 0 && this.ctx.toast(this.ctx.t("error.no_photos"));
		else {
			this._error = "", this._uploading = r.length;
			try {
				let e = await Promise.all(r.map((e) => Et(e))), t = await this.ctx.api.uploadDraftPhotos(e, this._draft?.id);
				this._draft = t, K(t.id, "/import");
			} catch (e) {
				this._error = U(this.ctx.t, this.ctx.fail(e));
			} finally {
				this._uploading = 0;
			}
		}
	}
	async setPages(e) {
		let t = this._draft;
		if (t) try {
			this._draft = await this.ctx.api.setPages(t.id, e);
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		}
	}
	move(e, t) {
		let n = this._draft?.pages.map((e) => e.path) ?? [], r = e + t;
		r < 0 || r >= n.length || ([n[e], n[r]] = [n[r], n[e]], this.setPages(n));
	}
	removePage(e) {
		let t = this._draft;
		t && (t.pages.length === 1 ? this.discard() : this.setPages(t.pages.filter((t, n) => n !== e).map((e) => e.path)));
	}
	async discard() {
		let e = this._draft;
		if (e) {
			try {
				await this.ctx.api.discardDraft(e.id);
			} catch {}
			J(e.id), this._draft = null;
		}
	}
	async analyze() {
		let e = this._draft;
		if (e) {
			this._busy = !0, this._error = "";
			try {
				await this.ctx.api.recognize(e.id), K(e.id, `/entwurf/${e.id}`), this.ctx.go({
					view: "draft",
					draftId: e.id
				});
			} catch (e) {
				this._error = `${U(this.ctx.t, this.ctx.fail(e))} ${this.ctx.t("import.photos_kept")}`;
			} finally {
				this._busy = !1;
			}
		}
	}
	manualFromPhotos() {
		let e = this._draft;
		e && (K(e.id, `/entwurf/${e.id}`), this.ctx.go({
			view: "draft",
			draftId: e.id
		}));
	}
	async createManual() {
		this._busy = !0;
		try {
			let e = await this.ctx.api.createDraft();
			this.ctx.go({
				view: "draft",
				draftId: e.id
			});
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		} finally {
			this._busy = !1;
		}
	}
	render() {
		let { t: e } = this.ctx, n = (e, t, n) => k`<button role="tab" aria-selected=${this._tab === e} @click=${() => this._tab = e}>
        <rb-icon .path=${t}></rb-icon>${n}
      </button>`;
		return k`
      <h1>${e("import.title")}</h1>
      <div class="tabs" role="tablist">
        ${n("url", "M3.9,12C3.9,10.29 5.29,8.9 7,8.9H11V7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12M8,13H16V11H8V13M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.71 18.71,15.1 17,15.1H13V17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7Z", e("import.tab_url"))} ${n("photo", t, e("import.tab_photo"))}
        ${n("manual", s, e("import.tab_manual"))}
      </div>
      <div class="card">
        ${this._tab === "url" ? this.renderUrl() : this._tab === "photo" ? this.renderPhoto() : this.renderManual()}
      </div>
      ${this._error ? k`<p class="error">${this._error}</p>` : j}
    `;
	}
	renderUrl() {
		let { t: e } = this.ctx;
		return k`<label for="url">${e("import.url_label")}</label>
      <div class="row">
        <input
          id="url"
          class="grow"
          type="url"
          inputmode="url"
          autocomplete="off"
          placeholder="https://…"
          .value=${this._url}
          @input=${(e) => this._url = e.target.value}
          @keydown=${(e) => e.key === "Enter" && this._url.trim() && this.importUrl()}
        />
        <button class="primary" ?disabled=${this._busy || !this._url.trim()} @click=${() => this.importUrl()}>
          ${this._busy ? e("import.working") : e("import.url_button")}
        </button>
      </div>
      ${this._duplicate ? k`<p class="warning row">
            <span class="grow">${e("import.duplicate", { title: this._duplicate.title })}</span>
            <button @click=${() => this.ctx.go({
			view: "recipe",
			recipeId: this._duplicate.recipe_id
		})}>
              ${e("import.open_existing")}
            </button>
            <button @click=${() => this.importUrl(!0)}>${e("draft.save_anyway")}</button>
          </p>` : j}`;
	}
	renderManual() {
		let { t: e } = this.ctx;
		return k`<p class="muted">${e("import.manual_hint")}</p>
      <button class="primary" ?disabled=${this._busy} @click=${this.createManual}>
        <rb-icon .path=${s}></rb-icon>${e("import.manual_button")}
      </button>`;
	}
	renderAiHint() {
		let { t: e, info: t } = this.ctx;
		return !t || t.ai_task_available ? j : k`<div class="warning">
      <strong>${e(t.ai_task_problem === "ai_task_entity_not_found" ? "import.ai_missing_entity" : "import.no_ai")}</strong>
      <p>${e("import.ai_providers")}</p>
      <div class="row">
        <a
          class="btn"
          href="/config/integrations/integration/rezeptbuch"
          @click=${(e) => Pt("/config/integrations/integration/rezeptbuch", e)}
          >${e("import.ai_options")}</a
        >
        <a
          class="btn"
          href="/config/integrations/dashboard"
          @click=${(e) => Pt("/config/integrations/dashboard", e)}
          >${e("import.ai_add")}</a
        >
      </div>
      <p class="muted hint">${e("import.ai_manual")}</p>
    </div>`;
	}
	renderPhoto() {
		let { t: e, info: r } = this.ctx, i = this._draft?.pages ?? [], a = i.length >= Nt, o = this._busy || this._uploading > 0;
		return k`${this.renderAiHint()}
      <p class="muted">${e("import.photo_hint")}</p>
      <div class="row">
        <label class="btn primary" for="files" ?hidden=${a}>
          <rb-icon .path=${"M22,16V4A2,2 0 0,0 20,2H8A2,2 0 0,0 6,4V16A2,2 0 0,0 8,18H20A2,2 0 0,0 22,16M11,12L13.03,14.71L16,11L20,16H8M2,6V20A2,2 0 0,0 4,22H18V20H4V6"}></rb-icon>${i.length ? e("import.add_gallery") : e("import.gallery")}
        </label>
        <input id="files" type="file" accept="image/*" multiple ?disabled=${o || a} @change=${this.addFiles} />
        <label class="btn" for="camera" ?hidden=${a}>
          <rb-icon .path=${t}></rb-icon>${e("import.camera")}
        </label>
        <input
          id="camera"
          type="file"
          accept="image/*"
          capture="environment"
          ?disabled=${o || a}
          @change=${this.addFiles}
        />
      </div>
      <p class="muted hint">${e("import.camera_hint")}</p>
      ${this._uploading ? k`<p class="muted">${e("import.uploading", { n: this._uploading })}</p>` : j}
      ${i.length ? k`<div class="pages">
              ${i.map((t, r) => k`<div class="page">
                  ${t.url ? k`<img src=${t.url} alt=${e("import.page", { n: r + 1 })} />` : j}
                  <div class="tools">
                    <button
                      class="icon"
                      aria-label=${e("import.move_up")}
                      ?disabled=${r === 0 || o}
                      @click=${() => this.move(r, -1)}
                    >
                      <rb-icon .path=${"M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z"}></rb-icon>
                    </button>
                    <span class="muted">${e("import.page", { n: r + 1 })}</span>
                    <button
                      class="icon"
                      aria-label=${e("import.move_down")}
                      ?disabled=${r === i.length - 1 || o}
                      @click=${() => this.move(r, 1)}
                    >
                      <rb-icon .path=${"M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z"}></rb-icon>
                    </button>
                    <button
                      class="icon"
                      aria-label=${e("import.remove")}
                      ?disabled=${o}
                      @click=${() => this.removePage(r)}
                    >
                      <rb-icon .path=${n}></rb-icon>
                    </button>
                  </div>
                </div>`)}
            </div>
            <p class="muted hint">${e("import.saved_as_draft")}</p>
            <div class="row">
              <button
                class="primary"
                ?disabled=${o || r !== null && !r.ai_task_available}
                @click=${this.analyze}
              >
                <rb-icon .path=${l}></rb-icon>${this._busy ? e("import.analyzing") : e("import.analyze")}
              </button>
              <button ?disabled=${o} @click=${this.manualFromPhotos}>${e("import.manual_from_photos")}</button>
              <button class="danger" ?disabled=${o} @click=${this.discard}>${e("draft.discard")}</button>
            </div>` : j}`;
	}
};
Mt = Ft, Mt.properties = {
	ctx: { attribute: !1 },
	_tab: { state: !0 },
	_url: { state: !0 },
	_draft: { state: !0 },
	_uploading: { state: !0 },
	_busy: { state: !0 },
	_error: { state: !0 },
	_duplicate: { state: !0 }
}, Mt.styles = [V, g`
      .tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
        flex-wrap: wrap;
      }
      .tabs button[aria-selected="true"] {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-color: var(--primary-color);
      }
      .pages {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 10px;
        margin: 12px 0;
      }
      .page img {
        width: 100%;
        aspect-ratio: 3 / 4;
        object-fit: cover;
        border-radius: 8px;
        display: block;
      }
      .page .tools span {
        white-space: nowrap;
        font-size: 0.85rem;
      }
      .page .tools {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      input[type="file"] {
        display: none;
      }
      .card {
        max-width: 900px;
      }
      label.btn {
        margin: 0;
        font-size: 1rem;
        color: var(--primary-text-color);
      }
      label.btn.primary {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .hint {
        font-size: 0.85rem;
        margin-top: 8px;
      }
      .warning ul {
        margin: 4px 0;
        padding-left: 1.2em;
      }
    `], customElements.get("rb-import-view") || customElements.define("rb-import-view", Ft);
// src/categories.ts
function It(e) {
	let t = /* @__PURE__ */ new Map(), n = (e, r) => {
		t.set(e.id, r), e.children.forEach((e) => n(e, r));
	};
	return e.forEach((e) => n(e, e)), t;
}
function Lt(e, t) {
	for (let n of e) {
		let e = t.get(n);
		if (e) return e;
	}
	return null;
}
var Rt = [
	"#e65100",
	"#8d6e63",
	"#1e88e5",
	"#43a047",
	"#8e24aa",
	"#00897b",
	"#c0ca33",
	"#f4511e"
];
function zt(e) {
	return e ? e.color && /^#[0-9a-f]{3,8}$/i.test(e.color) ? e.color : Rt[e.id % Rt.length] : "var(--secondary-text-color)";
}
// src/components/rb-cat-icon.ts
var Bt, Vt = class extends L {
	render() {
		return this.icon && this.icon.includes(":") && customElements.get("ha-icon") ? k`<ha-icon .icon=${this.icon}></ha-icon>` : k`<rb-icon .path=${"M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z"}></rb-icon>`;
	}
};
Bt = Vt, Bt.properties = { icon: { type: String } }, Bt.styles = g`
    :host {
      display: inline-flex;
      --mdc-icon-size: var(--rb-icon-size, 24px);
      width: var(--rb-icon-size, 24px);
      height: var(--rb-icon-size, 24px);
      align-items: center;
      justify-content: center;
      flex: none;
    }
  `, customElements.get("rb-cat-icon") || customElements.define("rb-cat-icon", Vt);
// src/components/rb-stars.ts
var Ht, Ut = class extends L {
	constructor() {
		super(), this.value = null, this.editable = !1, this.label = "";
	}
	pick(e) {
		this.value = e, this.dispatchEvent(new CustomEvent("change", {
			detail: e,
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = this.value ?? 0;
		return k`${[
			1,
			2,
			3,
			4,
			5
		].map((t) => k`<span class="star"
        ><rb-icon .path=${e >= t ? "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" : e >= t - .5 ? "M12,15.4V6.1L13.71,10.13L18.09,10.5L14.77,13.39L15.76,17.67M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" : "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z"}></rb-icon>
        ${this.editable ? k`<button class="left" aria-label=${`${t - .5}`} @click=${() => this.pick(t - .5)}></button
              ><button class="right" aria-label=${`${t}`} @click=${() => this.pick(t)}></button>` : j}</span
      >`)}`;
	}
};
Ht = Ut, Ht.properties = {
	value: { type: Number },
	editable: { type: Boolean },
	label: { type: String }
}, Ht.styles = g`
    :host {
      display: inline-flex;
      color: var(--rb-star-color, #f5a623);
      --rb-icon-size: var(--rb-star-size, 20px);
    }
    .star {
      position: relative;
      display: inline-flex;
    }
    button {
      all: unset;
      position: absolute;
      top: -10px;
      bottom: -10px;
      width: 50%;
      cursor: pointer;
    }
    button.left {
      left: 0;
    }
    button.right {
      right: 0;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
    }
  `, customElements.get("rb-stars") || customElements.define("rb-stars", Ut);
// src/views/recipe-list.ts
var Wt, Gt = 60, $ = {
	query: "",
	category: "",
	tag: "",
	sort: "name"
}, Kt = class extends L {
	constructor() {
		super(), this._roots = /* @__PURE__ */ new Map(), this._items = [], this._total = 0, this._tree = null, this._tags = [], this._loading = !1, this._error = "", this._drafts = [];
	}
	connectedCallback() {
		super.connectedCallback(), this.loadMeta(), this.load(!0), this.ctx.api.drafts().then((e) => this._drafts = e.drafts).catch(() => this._drafts = []);
	}
	async loadMeta() {
		try {
			let [e, t] = await Promise.all([this.ctx.api.categories(), this.ctx.api.tags()]);
			this._tree = e, this._roots = It(e.categories), this._tags = t.tags;
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		}
	}
	async load(e) {
		this._loading = !0, this._error = "";
		let t = $.category;
		try {
			let n = await this.ctx.api.list({
				query: $.query || void 0,
				category_id: t && t !== "none" ? Number(t) : void 0,
				uncategorized: t === "none",
				tags: $.tag ? [$.tag] : [],
				sort: $.query && $.sort === "name" ? "relevance" : $.sort,
				limit: Gt,
				offset: e ? 0 : this._items.length
			});
			this._items = e ? n.items : [...this._items, ...n.items], this._total = n.total;
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		} finally {
			this._loading = !1;
		}
	}
	setFilter(e, t, n = !1) {
		$[e] = t, clearTimeout(this._timer), n ? this._timer = setTimeout(() => void this.load(!0), 300) : this.load(!0);
	}
	render() {
		let { t: e } = this.ctx, t = this._tree ? Ct(this._tree.categories) : [];
		return k`
      <div class="filters">
        <div class="search">
          <rb-icon .path=${"M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"}></rb-icon>
          <input
            type="search"
            .value=${$.query}
            placeholder=${e("list.search")}
            aria-label=${e("list.search")}
            @input=${(e) => this.setFilter("query", e.target.value, !0)}
          />
        </div>
        <select
          aria-label=${e("list.category")}
          @change=${(e) => this.setFilter("category", e.target.value)}
        >
          <option value="" ?selected=${!$.category}>${e("list.all_categories")}</option>
          ${t.map(({ category: e, depth: t }) => k`<option value=${String(e.id)} ?selected=${$.category === String(e.id)}>
                ${" ".repeat(t)}${e.name} (${e.count_total})
              </option>`)}
          <option value="none" ?selected=${$.category === "none"}>
            ${e("list.uncategorized")} (${this._tree?.uncategorized ?? 0})
          </option>
        </select>
        <select
          aria-label=${e("list.tag")}
          @change=${(e) => this.setFilter("tag", e.target.value)}
        >
          <option value="" ?selected=${!$.tag}>${e("list.all_tags")}</option>
          ${this._tags.map((e) => k`<option value=${e.name} ?selected=${$.tag === e.name}>${e.name}</option>`)}
        </select>
        <select
          aria-label=${e("list.sort")}
          @change=${(e) => this.setFilter("sort", e.target.value)}
        >
          ${[
			"name",
			"rating",
			"last_cooked",
			"least_recently_cooked",
			"new"
		].map((t) => k`<option value=${t} ?selected=${$.sort === t}>${e(`sort.${t}`)}</option>`)}
        </select>
      </div>
      ${this._error ? k`<p class="error">${this._error}</p>` : j} ${this.renderDrafts()}
      <p class="muted">${e("list.count", { n: this._total })}</p>
      ${!this._loading && !this._items.length ? k`<p class="muted">${e("list.empty")}</p>` : j}
      <div class="grid">${this._items.map((e) => this.renderTile(e))}</div>
      ${this._items.length < this._total ? k`<div class="more">
            <button ?disabled=${this._loading} @click=${() => this.load(!1)}>${e("common.load_more")}</button>
          </div>` : j}
      ${this._loading ? k`<p class="muted">${e("common.loading")}</p>` : j}
    `;
	}
	renderDrafts() {
		let { t: e } = this.ctx;
		return this._drafts.length ? k`<div class="card drafts">
      <h2>${e("drafts.open_title", { n: this._drafts.length })}</h2>
      <div class="row">
        ${this._drafts.slice(0, 4).map((t) => k`<button @click=${() => this.ctx.go({
			view: "draft",
			draftId: t.id
		})}>
              ${t.title || e("drafts.untitled")}${t.status === "pending" ? ` · ${e("drafts.pending_short")}` : ""}
            </button>`)}
        <button class="primary" @click=${() => this.ctx.go({ view: "drafts" })}>${e("drafts.show_all")}</button>
      </div>
    </div>` : j;
	}
	renderPlaceholder(e) {
		let t = Lt(e.category_ids, this._roots);
		return k`<div class="thumb ph" style=${`--ph-color:${zt(t)}`}>
      ${t?.icon ? k`<rb-cat-icon .icon=${t.icon}></rb-cat-icon>` : k`<rb-icon .path=${"M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z"}></rb-icon>`}
      ${t ? k`<span>${t.name}</span>` : j}
    </div>`;
	}
	renderTile(e) {
		let { t } = this.ctx, n = z(t, e.total_time);
		return k`<a
      class="tile"
      href=${`${this.ctx.prefix}/rezept/${e.recipe_id}`}
      @click=${(t) => {
			t.ctrlKey || t.metaKey || t.button !== 0 || (t.preventDefault(), this.ctx.go({
				view: "recipe",
				recipeId: e.recipe_id
			}));
		}}
    >
      ${e.image_url ? k`<div class="thumb"><img src=${e.image_url} alt="" loading="lazy" /></div>` : this.renderPlaceholder(e)}
      <div class="body">
        <span class="title">${e.title}</span>
        <span class="meta row muted">
          ${e.avg_stars === null ? j : k`<rb-stars .value=${e.avg_stars}></rb-stars>`}
          ${n ? k`<span class="row"><rb-icon .path=${"M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"}></rb-icon>${n}</span>` : j}
          ${e.cooked_count ? k`<span>${t("list.cooked", { n: e.cooked_count })}</span>` : j}
        </span>
      </div>
    </a>`;
	}
};
Wt = Kt, Wt.properties = {
	ctx: { attribute: !1 },
	_items: { state: !0 },
	_total: { state: !0 },
	_tree: { state: !0 },
	_tags: { state: !0 },
	_loading: { state: !0 },
	_error: { state: !0 },
	_drafts: { state: !0 }
}, Wt.styles = [V, g`
      .filters {
        display: grid;
        grid-template-columns: 2fr 1.4fr 1fr 1fr;
        gap: 8px;
        margin-bottom: 16px;
      }
      @media (max-width: 800px) {
        .filters {
          grid-template-columns: 1fr 1fr;
        }
        .search {
          grid-column: 1 / -1;
        }
      }
      .search {
        position: relative;
      }
      .search rb-icon {
        position: absolute;
        left: 10px;
        top: 10px;
        color: var(--secondary-text-color);
      }
      .search input {
        padding-left: 40px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 12px;
      }
      a.tile {
        display: flex;
        flex-direction: column;
        color: inherit;
        text-decoration: none;
        background: var(--card-background-color);
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, 0 1px 3px rgba(0, 0, 0, 0.2));
        overflow: hidden;
        min-height: 44px;
      }
      .thumb {
        aspect-ratio: 4 / 3;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--secondary-text-color);
        --rb-icon-size: 48px;
      }
      .thumb.ph {
        background: color-mix(in srgb, var(--ph-color) 22%, var(--card-background-color, #fff));
        color: var(--ph-color);
        flex-direction: column;
        gap: 6px;
      }
      .thumb.ph span {
        font-size: 0.8rem;
        opacity: 0.85;
      }
      .thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .title {
        font-weight: 500;
        line-height: 1.3;
      }
      .meta {
        font-size: 0.85rem;
        --rb-icon-size: 16px;
        --rb-star-size: 16px;
      }
      .drafts {
        margin-bottom: 16px;
      }
      .drafts .row button {
        max-width: 100%;
      }
      .more {
        display: flex;
        justify-content: center;
        margin: 16px 0;
      }
    `], customElements.get("rb-recipe-list") || customElements.define("rb-recipe-list", Kt);
// src/views/diff-view.ts
var qt, Jt = class extends L {
	render() {
		let e = this.diff, { t } = this.ctx;
		if (!e) return j;
		if (!e.has_changes) return k`<p class="muted">${t("recipe.no_diff")}</p>`;
		let n = (e) => e === "unchanged" ? j : k`<span class="badge">${t(`diff.${e}`)}</span>`;
		return k`
      ${e.meta.length ? k`<ul>
            ${e.meta.map((e) => k`<li class="changed">${e.label}: ${e.old ?? "–"} → ${e.new ?? "–"}</li>`)}
          </ul>` : j}
      <h3>${t("recipe.ingredients")}</h3>
      <ul>
        ${e.ingredients.filter((e) => e.status !== "unchanged").map((e) => k`<li class=${e.status}>
                ${n(e.status)}${e.summary || (e.new ?? e.old)?.name}
              </li>`)}
      </ul>
      <h3>${t("recipe.steps")}</h3>
      <ul>
        ${e.steps.filter((e) => e.status !== "unchanged").map((e) => k`<li class=${e.status}>
                ${n(e.status)}
                ${e.words && e.words.length ? e.words.map((e) => e.op === "insert" ? k`<ins>${e.text}</ins>` : e.op === "delete" ? k`<del>${e.text}</del>` : e.text) : (e.new ?? e.old)?.text}
              </li>`)}
      </ul>
    `;
	}
};
qt = Jt, qt.properties = {
	ctx: { attribute: !1 },
	diff: { attribute: !1 }
}, qt.styles = [V, g`
      ul {
        list-style: none;
        padding: 0;
        margin: 0 0 12px;
      }
      li {
        padding: 6px 8px;
        border-radius: 6px;
        margin-bottom: 4px;
      }
      .added,
      ins {
        background: color-mix(in srgb, var(--success-color, #43a047) 20%, transparent);
        text-decoration: none;
      }
      .removed,
      del {
        background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
        text-decoration: line-through;
      }
      .changed {
        background: color-mix(in srgb, var(--warning-color, #ffa600) 20%, transparent);
      }
      .badge {
        font-size: 0.75rem;
        text-transform: uppercase;
        margin-right: 6px;
        opacity: 0.8;
      }
    `], customElements.get("rb-diff") || customElements.define("rb-diff", Jt);
// src/views/recipe-view.ts
var Yt, Xt = class extends L {
	constructor() {
		super(), this.addToShopping = () => {
			let e = this._recipe;
			e && this.run(async () => {
				let t = await this.ctx.api.addToShoppingList(e.id, this._servings);
				this.ctx.toast(this.ctx.t("recipe.shopping_done", { n: t.items.length }));
			});
		}, this.deleteRecipe = () => {
			let e = this._recipe;
			e && (this._confirmDelete ? this.run(async () => {
				await this.ctx.api.deleteRecipe(e.id), this.ctx.go({ view: "list" });
			}, this.ctx.t("recipe.deleted")) : (this._confirmDelete = !0, setTimeout(() => this._confirmDelete = !1, 4e3)));
		}, this._recipe = null, this._versionId = null, this._servings = null, this._checked = /* @__PURE__ */ new Set(), this._diff = null, this._showDiff = !1, this._error = "", this._stars = null, this._cooked = !0, this._comment = "", this._note = "", this._confirmDelete = !1, this._busy = !1, this._lightbox = null, this._coverDialog = !1, this._coverPick = null, this._crop = null;
	}
	updated(e) {
		e.has("recipeId") && (this._versionId = null, this._servings = null, this._checked = /* @__PURE__ */ new Set(), this._showDiff = !1, this.load());
	}
	async load() {
		this._error = "";
		try {
			this._recipe = await this.ctx.api.recipe(this.recipeId, this._versionId, this._servings), this._showDiff && await this.loadDiff();
		} catch (e) {
			this._error = U(this.ctx.t, this.ctx.fail(e));
		}
	}
	async loadDiff() {
		let e = this._recipe, t = e?.versions.find((e) => e.is_original);
		e && t && (this._diff = await this.ctx.api.diff(t.id, e.version.id));
	}
	changeServings(e) {
		let t = this._recipe;
		if (!t) return;
		let n = t.version.data.servings ?? t.version.original_servings ?? 1, r = Math.max(.5, Math.min(500, n + e * (n < 2 ? .5 : 1)));
		this.setServings(r);
	}
	setServings(e) {
		!Number.isFinite(e) || e <= 0 || (this._servings = e, this.load());
	}
	toggle(e) {
		let t = new Set(this._checked);
		t.has(e) ? t.delete(e) : t.add(e), this._checked = t;
	}
	async run(e, t) {
		this._busy = !0;
		try {
			await e(), t && this.ctx.toast(t);
		} catch (e) {
			this.ctx.toast(U(this.ctx.t, this.ctx.fail(e)));
		} finally {
			this._busy = !1;
		}
	}
	sourcePhotos(e) {
		return e.images.filter((e) => e.kind === "source_photo").sort((e, t) => e.position - t.position);
	}
	async setCover(e, t) {
		let n = this._recipe;
		n && await this.run(async () => {
			await this.ctx.api.setRecipeCover(n.id, e, t), this._coverDialog = !1, await this.load();
		}, this.ctx.t("recipe.cover_saved"));
	}
	async uploadCover(e) {
		let t = this._recipe, n = e.target, r = n.files?.[0];
		n.value = "", t && r && await this.run(async () => {
			await this.ctx.api.uploadImage("recipe_cover", t.id, await Et(r)), this._coverDialog = !1, await this.load();
		}, this.ctx.t("recipe.cover_saved"));
	}
	render() {
		let { t } = this.ctx;
		if (this._error) return k`<p class="error">${this._error}</p>
        <button @click=${() => this.load()}>${t("common.retry")}</button>`;
		let n = this._recipe;
		if (!n) return k`<p class="muted">${t("common.loading")}</p>`;
		let r = n.version.data;
		return k`
      <div class="top">
        <button class="icon" aria-label=${t("common.back")} @click=${() => this.ctx.go({ view: "list" })}>
          <rb-icon .path=${e}></rb-icon>
        </button>
        <h1>${n.title}</h1>
        <button ?disabled=${this._busy} @click=${this.addToShopping}>
          <rb-icon .path=${"M11 9H13V6H16V4H13V1H11V4H8V6H11M7 18C5.9 18 5 18.9 5 20S5.9 22 7 22 9 21.1 9 20 8.1 18 7 18M17 18C15.9 18 15 18.9 15 20S15.9 22 17 22 19 21.1 19 20 18.1 18 17 18M7.2 14.8V14.7L8.1 13H15.5C16.2 13 16.9 12.6 17.2 12L21.1 5L19.4 4L15.5 11H8.5L4.3 2H1V4H3L6.6 11.6L5.2 14C5.1 14.3 5 14.6 5 15C5 16.1 5.9 17 7 17H19V15H7.4C7.3 15 7.2 14.9 7.2 14.8Z"}></rb-icon><span>${t("recipe.shopping")}</span>
        </button>
        ${this.ctx.info?.is_admin ? k`<button
              class="danger"
              ?disabled=${this._busy}
              @click=${this.deleteRecipe}
              aria-label=${t("recipe.delete")}
            >
              <rb-icon .path=${i}></rb-icon>${this._confirmDelete ? t("common.confirm_delete") : j}
            </button>` : j}
      </div>
      ${n.image_url ? k`<div class="hero-wrap">
            <img
              class="hero"
              src=${n.image_url}
              alt=""
              @click=${() => this._lightbox = {
			images: [{
				url: n.image_url,
				label: n.title
			}],
			index: 0
		}}
            />
            <button class="edit-cover" @click=${() => this._coverDialog = !0}>
              <rb-icon .path=${"M22.7 14.3L21.7 15.3L19.7 13.3L20.7 12.3C20.8 12.2 20.9 12.1 21.1 12.1C21.2 12.1 21.4 12.2 21.5 12.3L22.8 13.6C22.9 13.8 22.9 14.1 22.7 14.3M13 19.9V22H15.1L21.2 15.9L19.2 13.9L13 19.9M21 5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H11V19.1L12.1 18H5L8.5 13.5L11 16.5L14.5 12L16.1 14.1L21 9.1V5Z"}></rb-icon><span>${t("recipe.change_cover")}</span>
            </button>
          </div>` : k`<div class="row">
            <button @click=${() => this._coverDialog = !0}>
              <rb-icon .path=${o}></rb-icon>${t("recipe.add_cover")}
            </button>
          </div>`}
      ${n.description ? k`<p>${n.description}</p>` : j}
      <div class="row muted">
        ${r.prep_time ? k`<span>${t("recipe.prep")}: ${z(t, r.prep_time)}</span>` : j}
        ${r.cook_time ? k`<span>${t("recipe.cook")}: ${z(t, r.cook_time)}</span>` : j}
        ${r.total_time ? k`<span>${t("recipe.total")}: ${z(t, r.total_time)}</span>` : j}
      </div>
      <div class="row section">
        ${n.categories.map((e) => k`<span class="chip">${e.path.join(" › ")}</span>`)}
        ${n.tags.map((e) => k`<span class="chip">#${e}</span>`)}
        ${n.source_url ? k`<a class="btn" href=${n.source_url} target="_blank" rel="noopener noreferrer"
              ><rb-icon .path=${"M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"}></rb-icon>${t("recipe.source")}</a
            >` : j}
      </div>
      ${this.renderVersions(n)} ${this._showDiff && this._diff ? this.renderDiff() : j}
      <div class="layout section">
        <div class="card">
          <h2>${t("recipe.ingredients")}</h2>
          ${this.renderServings(n)} ${this.renderIngredients(n)}
        </div>
        <div class="card">
          <h2>${t("recipe.steps")}</h2>
          ${this.renderSteps(n)}
        </div>
      </div>
      ${this.renderOriginal(n)}
      <div class="layout section">
        <div class="card">${this.renderNotes(n)}</div>
        <div class="card">${this.renderRatings(n)}</div>
      </div>
      ${this._lightbox ? k`<rb-lightbox
            .t=${t}
            .images=${this._lightbox.images}
            .index=${this._lightbox.index}
            @close=${() => this._lightbox = null}
          ></rb-lightbox>` : j}
      ${this._coverDialog ? this.renderCoverDialog(n) : j}
      ${this._crop?.url ? k`<rb-cropper
            .t=${t}
            .src=${this._crop.url}
            @crop=${(e) => {
			let t = this._crop.path;
			this._crop = null, this.setCover(t, e.detail);
		}}
            @cancel=${() => this._crop = null}
          ></rb-cropper>` : j}
    `;
	}
	renderOriginal(e) {
		let { t } = this.ctx, n = this.sourcePhotos(e);
		if (!n.length) return j;
		let r = n.map((e, n) => ({
			url: e.url,
			label: t("import.page", { n: n + 1 })
		}));
		return k`<div class="card section">
      <h2>${t("recipe.original")}</h2>
      <div class="thumbs">
        ${n.map((e, t) => k`<button aria-label=${r[t].label} @click=${() => this._lightbox = {
			images: r,
			index: t
		}}>
              ${e.url ? k`<img src=${e.url} alt="" loading="lazy" />` : j}
            </button>`)}
      </div>
    </div>`;
	}
	renderCoverDialog(e) {
		let { t } = this.ctx, n = e.images.filter((e) => e.url), i = this._coverPick;
		return k`<div class="backdrop" @click=${(e) => e.target === e.currentTarget && (this._coverDialog = !1)}>
      <div class="dialog" role="dialog" aria-label=${t("recipe.change_cover")}>
        <h2>${t("recipe.change_cover")}</h2>
        ${n.length ? k`<p class="muted">${t("recipe.cover_pick")}</p>
              <div class="cover-pick">
                ${n.map((e) => k`<button aria-pressed=${i?.id === e.id} @click=${() => this._coverPick = e}>
                      <img src=${e.url} alt="" />
                    </button>`)}
              </div>` : j}
        <div class="actions">
          <label class="btn" for="recipe-cover"><rb-icon .path=${o}></rb-icon>${t("draft.upload_cover")}</label>
          <input id="recipe-cover" type="file" accept="image/*" ?disabled=${this._busy} @change=${this.uploadCover} />
          ${e.image_url ? k`<button class="danger" ?disabled=${this._busy} @click=${() => this.setCover(null)}>
                <rb-icon .path=${"M13.3 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5V13.3C20.4 13.1 19.7 13 19 13C17.9 13 16.8 13.3 15.9 13.9L14.5 12L11 16.5L8.5 13.5L5 18H13.1C13 18.3 13 18.7 13 19C13 19.7 13.1 20.4 13.3 21M20.4 19L22.5 21.1L21.1 22.5L19 20.4L16.9 22.5L15.5 21.1L17.6 19L15.5 16.9L16.9 15.5L19 17.6L21.1 15.5L22.5 16.9L20.4 19Z"}></rb-icon>${t("recipe.remove_cover")}
              </button>` : j}
          <span class="grow"></span>
          <button @click=${() => this._coverDialog = !1}>${t("common.cancel")}</button>
          <button
            ?disabled=${!i || this._busy}
            @click=${() => {
			this._crop = i, this._coverDialog = !1;
		}}
          >
            <rb-icon .path=${r}></rb-icon>${t("draft.crop")}
          </button>
          <button class="primary" ?disabled=${!i || this._busy} @click=${() => i && this.setCover(i.path)}>
            ${t("recipe.use_as_cover")}
          </button>
        </div>
      </div>
    </div>`;
	}
	renderVersions(e) {
		let { t } = this.ctx;
		if (e.versions.length < 2) return j;
		let n = e.versions.find((t) => t.id === e.version.id);
		return k`<div class="row section version">
      <label class="muted" for="version">${t("recipe.version")}</label>
      <select
        id="version"
        @change=${(e) => {
			this._versionId = Number(e.target.value), this.load();
		}}
      >
        ${e.versions.map((n) => k`<option value=${String(n.id)} ?selected=${n.id === e.version.id}>
              ${n.label}${n.is_default ? ` (${t("recipe.default")})` : ""}
            </option>`)}
      </select>
      ${n && !n.is_default ? k`<button
            ?disabled=${this._busy}
            @click=${() => this.run(async () => {
			await this.ctx.api.setDefaultVersion(e.id, n.id), await this.load();
		})}
          >
            ${t("recipe.set_default")}
          </button>` : j}
      ${e.version.is_original ? j : k`<button
            @click=${async () => {
			this._showDiff = !this._showDiff, this._showDiff && await this.run(() => this.loadDiff());
		}}
          >
            ${this._showDiff ? t("recipe.hide_diff") : t("recipe.show_diff")}
          </button>`}
    </div>`;
	}
	renderDiff() {
		return k`<div class="card section"><rb-diff .ctx=${this.ctx} .diff=${this._diff}></rb-diff></div>`;
	}
	renderServings(e) {
		let { t } = this.ctx, n = e.version.data.servings;
		return n ? k`<div class="row">
      <span class="stepper">
        <button class="icon" aria-label="−" @click=${() => this.changeServings(-1)}>
          <rb-icon .path=${"M19,13H5V11H19V13Z"}></rb-icon>
        </button>
        <input
          type="number"
          inputmode="decimal"
          min="0.5"
          step="0.5"
          aria-label=${t("recipe.servings")}
          .value=${Ge("en", n, 2)}
          @change=${(e) => this.setServings(Number(e.target.value))}
        />
        <button class="icon" aria-label="+" @click=${() => this.changeServings(1)}>
          <rb-icon .path=${c}></rb-icon>
        </button>
      </span>
      <span class="muted">${e.version.data.servings_unit ?? t("recipe.servings")}</span>
    </div>` : j;
	}
	notesFor(e, t, n) {
		return e.annotations.filter((e) => e.target_type === t && e.target_index === n).map((e) => k`<div class="note">${e.text}${e.user_name ? k` – ${e.user_name}` : j}</div>`);
	}
	renderIngredients(e) {
		let t = null;
		return k`<ul class="ingredients">
      ${e.version.data.ingredients.map((n, r) => {
			let i = n.group && n.group !== t ? k`<li class="group">${n.group}</li>` : j;
			t = n.group;
			let a = this._checked.has(r);
			return k`${i}
          <li class=${a ? "done" : ""} @click=${() => this.toggle(r)}>
            <input type="checkbox" .checked=${a} aria-label=${n.name} tabindex="-1" />
            <span class="txt">
              ${n.quantity ? k`<span class="qty">${n.quantity}</span> ` : j}${n.name}
              ${n.note ? k`<span class="muted">(${n.note})</span>` : j}
              ${this.notesFor(e, "ingredient", r)}
            </span>
          </li>`;
		})}
    </ul>`;
	}
	renderSteps(e) {
		let { t } = this.ctx, n = null;
		return k`<ol class="steps">
      ${e.version.data.steps.map((r, i) => {
			let a = r.group && r.group !== n ? k`<h3 class="group">${r.group}</h3>` : j;
			return n = r.group, k`${a}
          <li>
            ${r.text}
            ${r.timer_seconds ? k`<div>
                  <button
                    @click=${() => H.start(`${e.title} – ${t("timer.step", { n: i + 1 })}`, e.id, r.timer_seconds)}
                  >
                    <rb-icon .path=${u}></rb-icon>
                    ${t("timer.start", { time: We(r.timer_seconds * 1e3) })}
                  </button>
                </div>` : j}
            ${this.notesFor(e, "step", i)}
          </li>`;
		})}
    </ol>`;
	}
	renderNotes(e) {
		let { t } = this.ctx, n = e.annotations.filter((e) => e.target_type === "recipe");
		return k`<h2>${t("recipe.notes")}</h2>
      ${n.map((e) => k`<div class="note">
            ${e.text} <span class="muted">– ${e.user_name ?? ""}, ${B(this.ctx.language, e.created)}</span>
          </div>`)}
      <label for="note">${t("recipe.add_note")}</label>
      <div class="row">
        <input
          id="note"
          class="grow"
          .value=${this._note}
          placeholder=${t("recipe.note_placeholder")}
          @input=${(e) => this._note = e.target.value}
        />
        <button
          class="primary"
          ?disabled=${!this._note.trim() || this._busy}
          @click=${() => this.run(async () => {
			await this.ctx.api.annotate(e.id, this._note.trim()), this._note = "", await this.load();
		})}
        >
          ${t("common.save")}
        </button>
      </div>`;
	}
	renderRatings(e) {
		let { t, language: n } = this.ctx, r = e.stats;
		return k`<h2>${t("recipe.ratings")}</h2>
      ${r.avg_stars === null ? k`<p class="muted">${t("recipe.no_ratings")}</p>` : k`<div class="row">
            <rb-stars .value=${r.avg_stars}></rb-stars>
            <span>${t("recipe.avg", {
			stars: Ge(n, r.avg_stars),
			n: r.rating_count
		})}</span>
          </div>`}
      <p class="muted">
        ${r.last_cooked ? t("recipe.last_cooked", { date: B(n, r.last_cooked) }) : t("recipe.never_cooked")}
        · ${t("list.cooked", { n: r.cooked_count })}
      </p>
      ${r.per_user.filter((e) => e.avg_stars !== null).map((e) => k`<div class="row muted">
          <span>${e.user_name}</span><rb-stars .value=${e.avg_stars}></rb-stars>
        </div>`)}
      <h3 class="section">${t("recipe.rate")}</h3>
      <rb-stars
        class="pick"
        editable
        .value=${this._stars}
        @change=${(e) => this._stars = e.detail}
      ></rb-stars>
      <label class="row">
        <input
          type="checkbox"
          style="width:22px"
          .checked=${this._cooked}
          @change=${(e) => this._cooked = e.target.checked}
        />
        ${t("recipe.cooked")}
      </label>
      <label for="comment">${t("recipe.comment")}</label>
      <input
        id="comment"
        .value=${this._comment}
        @input=${(e) => this._comment = e.target.value}
      />
      <div class="row section">
        <button class="primary" ?disabled=${this._busy} @click=${() => this.submitRating(e)}>
          ${t("common.save")}
        </button>
      </div>
      ${e.history.length ? k`<h3 class="section">${t("recipe.history")}</h3>
            <ul class="history">
              ${e.history.map((e) => k`<li>
                    <span class="muted">${B(n, e.cooked_at ?? e.created)} · ${e.user_name ?? ""}</span>
                    ${e.stars === null ? j : k`<rb-stars .value=${e.stars}></rb-stars>`}
                    ${e.comment ? k`<div>${e.comment}</div>` : j}
                  </li>`)}
            </ul>` : j}`;
	}
	async submitRating(e) {
		this._stars === null && !this._cooked && !this._comment.trim() ? this.ctx.toast(this.ctx.t("recipe.choose_stars")) : await this.run(async () => {
			await this.ctx.api.rate(e.id, this._stars, this._comment.trim(), this._cooked, e.version.id), this._stars = null, this._comment = "", await this.load();
		}, this.ctx.t("recipe.rated"));
	}
};
Yt = Xt, Yt.properties = {
	ctx: { attribute: !1 },
	recipeId: { type: Number },
	_recipe: { state: !0 },
	_versionId: { state: !0 },
	_servings: { state: !0 },
	_checked: { state: !0 },
	_diff: { state: !0 },
	_showDiff: { state: !0 },
	_error: { state: !0 },
	_stars: { state: !0 },
	_cooked: { state: !0 },
	_comment: { state: !0 },
	_note: { state: !0 },
	_confirmDelete: { state: !0 },
	_busy: { state: !0 },
	_lightbox: { state: !0 },
	_coverDialog: { state: !0 },
	_coverPick: { state: !0 },
	_crop: { state: !0 }
}, Yt.styles = [
	V,
	Ye,
	g`
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
      }
      .top h1 {
        margin: 0;
        flex: 1;
      }
      .hero {
        width: 100%;
        max-height: 360px;
        object-fit: cover;
        border-radius: var(--ha-card-border-radius, 12px);
        margin-bottom: 12px;
      }
      .layout {
        display: grid;
        grid-template-columns: minmax(260px, 1fr) 2fr;
        gap: 16px;
        align-items: start;
      }
      @media (max-width: 860px) {
        .layout {
          grid-template-columns: 1fr;
        }
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .stepper input {
        width: 80px;
        text-align: center;
      }
      ul.ingredients {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      ul.ingredients li {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        min-height: 44px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      ul.ingredients li.done span.txt {
        text-decoration: line-through;
        opacity: 0.55;
      }
      ul.ingredients input {
        width: 22px;
        min-height: 22px;
        margin-top: 2px;
      }
      .qty {
        font-weight: 500;
        white-space: nowrap;
      }
      ul.ingredients li.group {
        cursor: default;
        border: none;
        min-height: 0;
        padding: 0;
      }
      .group {
        margin: 14px 0 4px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      ol.steps {
        padding-left: 1.4em;
        margin: 0;
      }
      ol.steps li {
        padding: 6px 0 12px;
        line-height: 1.55;
        font-size: 1.05rem;
      }
      .note {
        font-size: 0.85rem;
        color: var(--secondary-text-color);
        border-left: 3px solid var(--primary-color);
        padding-left: 8px;
        margin-top: 4px;
      }
      .section {
        margin-top: 16px;
      }
      .history li {
        margin-bottom: 8px;
      }
      rb-stars.pick {
        --rb-star-size: 36px;
      }
      .version select {
        width: auto;
        min-width: 200px;
      }
      .hero-wrap {
        position: relative;
      }
      .hero-wrap .edit-cover {
        position: absolute;
        right: 8px;
        bottom: 20px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        border-color: transparent;
      }
      .hero {
        cursor: zoom-in;
      }
      .thumbs {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .thumbs button {
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
        min-height: 0;
      }
      .thumbs img {
        height: 110px;
        width: auto;
        display: block;
      }
      .cover-pick {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
        gap: 8px;
      }
      .cover-pick button {
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
        aspect-ratio: 1;
      }
      .cover-pick button[aria-pressed="true"] {
        outline: 3px solid var(--primary-color);
        outline-offset: 2px;
      }
      .cover-pick img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      input[type="file"] {
        display: none;
      }
      label.btn {
        margin: 0;
        font-size: 1rem;
        color: var(--primary-text-color);
      }
    `
], customElements.get("rb-recipe-view") || customElements.define("rb-recipe-view", Xt);
// src/rezeptbuch-panel.ts
var Zt, Qt = class extends L {
	constructor() {
		super(), this._api = new He(() => this.hass), this._language = "", this._started = !1, this.narrow = !1, this._info = null, this._toast = "", this._ctx = null, this._resume = null;
	}
	willUpdate(e) {
		let t = this.hass?.locale?.language ?? this.hass?.language ?? "de";
		this.hass && (!this._ctx || t !== this._language || e.has("_info")) && (this._language = t, this._ctx = {
			hass: this.hass,
			api: this._api,
			t: rt(t),
			language: t,
			prefix: this.route?.prefix ?? "/rezeptbuch",
			info: this._info,
			go: (e) => ot(this.route?.prefix ?? "/rezeptbuch", e),
			toast: (e) => this.showToast(e),
			fail: (e) => Ve(e)
		});
	}
	updated() {
		!this._started && this.hass && (this._started = !0, this._api.info().then((e) => this._info = e).catch(() => this._info = null), this.checkResume());
	}
	async checkResume() {
		let e = q();
		if (e) try {
			await this._api.draft(e.draftId), this._resume = e;
		} catch (t) {
			Ve(t).code === "draft_not_found" && J(e.draftId);
		}
	}
	continueImport() {
		let e = this._resume;
		if (this._resume = null, !e) return;
		let t = this.route?.prefix ?? "/rezeptbuch";
		history.pushState(null, "", `${t}${e.path}`), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
	}
	showToast(e) {
		this._toast = e, clearTimeout(this._toastTimer), this._toastTimer = setTimeout(() => this._toast = "", 4e3);
	}
	toggleMenu() {
		this.dispatchEvent(new Event("hass-toggle-menu", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = this._ctx;
		if (!e) return k``;
		let { t } = e, n = it(this.route?.path), r = n.view === "recipe" ? "list" : n.view === "draft" ? "drafts" : n.view, i = (t, n, i) => k`<button aria-current=${r === t ? "page" : "false"} @click=${() => e.go({ view: t })}>
        <rb-icon .path=${n}></rb-icon><span class="label">${i}</span>
      </button>`;
		return k`
      <header>
        ${this.narrow ? k`<button class="icon" aria-label=${t("nav.menu")} @click=${this.toggleMenu}>
              <rb-icon .path=${"M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"}></rb-icon>
            </button>` : ""}
        <span class="title">${t("app.title")}</span>
        ${i("list", "M19 2L14 6.5V17.5L19 13V2M6.5 5C4.55 5 2.45 5.4 1 6.5V21.16C1 21.41 1.25 21.66 1.5 21.66C1.6 21.66 1.65 21.59 1.75 21.59C3.1 20.94 5.05 20.5 6.5 20.5C8.45 20.5 10.55 20.9 12 22C13.35 21.15 15.8 20.5 17.5 20.5C19.15 20.5 20.85 20.81 22.25 21.56C22.35 21.61 22.4 21.59 22.5 21.59C22.75 21.59 23 21.34 23 21.09V6.5C22.4 6.05 21.75 5.75 21 5.5V19C19.9 18.65 18.7 18.5 17.5 18.5C15.8 18.5 13.35 19.15 12 20V6.5C10.55 5.4 8.45 5 6.5 5Z", t("nav.recipes"))}
        ${i("drafts", a, t("nav.drafts"))} ${i("import", c, t("nav.import"))}
      </header>
      <main>
        ${this._resume && this.route?.path !== this._resume.path ? k`<div class="warning resume" role="alert">
              <span class="grow">${t("resume.text")}</span>
              <button class="primary" @click=${this.continueImport}>${t("resume.continue")}</button>
              <button @click=${() => this._resume = null}>${t("resume.later")}</button>
            </div>` : ""}
        ${this.renderView(n, e)}
      </main>
      <rb-timer-bar .t=${t}></rb-timer-bar>
      ${this._toast ? k`<div class="toast" role="status">${this._toast}</div>` : ""}
    `;
	}
	renderView(e, t) {
		switch (e.view) {
			case "recipe": return k`<rb-recipe-view .ctx=${t} .recipeId=${e.recipeId}></rb-recipe-view>`;
			case "drafts": return k`<rb-drafts-view .ctx=${t}></rb-drafts-view>`;
			case "draft": return k`<rb-draft-editor .ctx=${t} .draftId=${e.draftId}></rb-draft-editor>`;
			case "import": return k`<rb-import-view .ctx=${t}></rb-import-view>`;
			default: return k`<rb-recipe-list .ctx=${t}></rb-recipe-list>`;
		}
	}
};
Zt = Qt, Zt.properties = {
	hass: { attribute: !1 },
	narrow: { type: Boolean },
	route: { attribute: !1 },
	_info: { state: !0 },
	_toast: { state: !0 },
	_ctx: { state: !0 },
	_resume: { state: !0 }
}, Zt.styles = [V, g`
      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 100vh;
        background: var(--primary-background-color);
      }
      header {
        position: sticky;
        top: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: var(--header-height, 56px);
        padding: 0 8px;
        padding-top: env(safe-area-inset-top, 0);
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, var(--text-primary-color, #fff));
      }
      header .title {
        font-size: 1.25rem;
        margin: 0 8px;
        flex: 1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      header button {
        color: inherit;
        background: transparent;
        border-color: transparent;
      }
      header button[aria-current="page"] {
        border-color: currentColor;
      }
      main {
        flex: 1;
        width: 100%;
        max-width: 1400px;
        margin: 0 auto;
        padding: 16px;
        padding-bottom: calc(16px + env(safe-area-inset-bottom, 0));
      }
      rb-timer-bar {
        position: sticky;
        bottom: 0;
        z-index: 3;
        padding-bottom: env(safe-area-inset-bottom, 0);
      }
      .resume {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        margin-bottom: 12px;
      }
      .toast {
        position: fixed;
        left: 50%;
        bottom: calc(24px + env(safe-area-inset-bottom, 0));
        transform: translateX(-50%);
        z-index: 5;
        max-width: calc(100% - 32px);
        padding: 12px 18px;
        border-radius: 8px;
        background: var(--primary-text-color);
        color: var(--primary-background-color);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      }
      @media (max-width: 600px) {
        header .label {
          display: none;
        }
        main {
          padding: 10px;
        }
      }
    `], customElements.get("rezeptbuch-panel") || customElements.define("rezeptbuch-panel", Qt);
export { Qt as RezeptbuchPanel };
