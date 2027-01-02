// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: te } = Object, p = globalThis, ne = p.trustedTypes, re = ne ? ne.emptyScript : "", ie = p.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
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
}, g = (e, t) => !l(e, t), ae = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ae) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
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
		return this.elementProperties.get(e) ?? ae;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = te(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...f(e), ...ee(e)];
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
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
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
		return s(e, this.constructor.elementStyles), e;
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
			let i = (n.converter?.toAttribute === void 0 ? h : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? h : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? g)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[m("elementProperties")] = /* @__PURE__ */ new Map(), _[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: _ }), (p.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var oe = globalThis, se = (e) => e, v = oe.trustedTypes, ce = v ? v.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, le = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, ue = "?" + y, de = `<${ue}>`, b = document, x = () => b.createComment(""), S = (e) => e === null || typeof e != "object" && typeof e != "function", fe = Array.isArray, pe = (e) => fe(e) || typeof e?.[Symbol.iterator] == "function", C = "[ 	\n\f\r]", w = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, he = />/g, T = RegExp(`>|${C}(?:([^\\s"'>=/]+)(${C}*=${C}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, _e = /"/g, ve = /^(?:script|style|textarea|title)$/i, ye = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), be = ye(1), xe = ye(2), E = Symbol.for("lit-noChange"), D = Symbol.for("lit-nothing"), Se = /* @__PURE__ */ new WeakMap(), O = b.createTreeWalker(b, 129);
function Ce(e, t) {
	if (!fe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ce === void 0 ? t : ce.createHTML(t);
}
var we = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = w;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === w ? c[1] === "!--" ? o = me : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = T) : (ve.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = T) : o = he : o === T ? c[0] === ">" ? (o = i ?? w, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? T : c[3] === "\"" ? _e : ge) : o === _e || o === ge ? o = T : o === me || o === he ? o = w : (o = T, i = void 0);
		let d = o === T && e[t + 1].startsWith("/>") ? " " : "";
		a += o === w ? n + de : l >= 0 ? (r.push(s), n.slice(0, l) + le + n.slice(l) + y + d) : n + y + (l === -2 ? t : d);
	}
	return [Ce(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, k = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = we(t, n);
		if (this.el = e.createElement(l, r), O.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = O.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(le)) {
					let t = u[o++], n = i.getAttribute(e).split(y), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ee : r[1] === "?" ? De : r[1] === "@" ? Oe : M
					}), i.removeAttribute(e);
				} else e.startsWith(y) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ve.test(i.tagName)) {
					let e = i.textContent.split(y), t = e.length - 1;
					if (t > 0) {
						i.textContent = v ? v.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], x()), O.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], x());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ue) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(y, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += y.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = b.createElement("template");
		return n.innerHTML = e, n;
	}
};
function A(e, t, n = e, r) {
	if (t === E) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = S(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = A(e, i._$AS(e, t.values), i, r)), t;
}
var Te = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? b).importNode(t, !0);
		O.currentNode = r;
		let i = O.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new j(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ke(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = O.nextNode(), a++);
		}
		return O.currentNode = b, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, j = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = D, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = A(this, e, t), S(e) ? e === D || e == null || e === "" ? (this._$AH !== D && this._$AR(), this._$AH = D) : e !== this._$AH && e !== E && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? pe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== D && S(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = k.createElement(Ce(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Te(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = Se.get(e.strings);
		return t === void 0 && Se.set(e.strings, t = new k(e)), t;
	}
	k(t) {
		fe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(x()), this.O(x()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = se(e).nextSibling;
			se(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, M = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = D, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = D;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = A(this, e, t, 0), a = !S(e) || e !== this._$AH && e !== E, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = A(this, r[n + o], t, o), s === E && (s = this._$AH[o]), a ||= !S(s) || s !== this._$AH[o], s === D ? e = D : e !== D && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === D ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ee = class extends M {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === D ? void 0 : e;
	}
}, De = class extends M {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== D);
	}
}, Oe = class extends M {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = A(this, e, t, 0) ?? D) === E) return;
		let n = this._$AH, r = e === D && n !== D || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== D && (n === D || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ke = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		A(this, e);
	}
}, Ae = oe.litHtmlPolyfillSupport;
Ae?.(k, j), (oe.litHtmlVersions ??= []).push("3.3.3");
var je = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new j(t.insertBefore(x(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, N = globalThis, P = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = je(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return E;
	}
};
P._$litElement$ = !0, P.finalized = !0, N.litElementHydrateSupport?.({ LitElement: P });
var Me = N.litElementPolyfillSupport;
Me?.({ LitElement: P }), (N.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var Ne = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, Pe = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	hasChanged: g
}, Fe = (e = Pe, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function Ie(e) {
	return (t, n) => typeof n == "object" ? Fe(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function Le(e) {
	return Ie({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/look.ts
var F = [
	{
		id: "standard",
		skin: "",
		en: "Standard",
		nl: "Standaard",
		colors: [
			"#f4ede1",
			"#fffaf2",
			"#c45013"
		]
	},
	{
		id: "aurora",
		skin: "classic",
		en: "Northern lights",
		nl: "Noorderlicht",
		colors: [
			"#17305e",
			"#0f172a",
			"#2dd4bf"
		]
	},
	{
		id: "terracotta",
		skin: "terracotta",
		en: "Terracotta",
		nl: "Terracotta",
		colors: [
			"#efe4d3",
			"#c9573e",
			"#93c19d"
		]
	},
	{
		id: "winter",
		skin: "winter",
		en: "Winter",
		nl: "Winter",
		colors: [
			"#08182a",
			"#3d5a73",
			"#5fd8ee"
		]
	},
	{
		id: "parchment",
		skin: "frieren",
		en: "Parchment",
		nl: "Perkament",
		colors: [
			"#4a6b7c",
			"#f2e8d3",
			"#b99a63"
		]
	},
	{
		id: "carbon",
		skin: "carbon",
		en: "Carbon",
		nl: "Carbon",
		colors: [
			"#131418",
			"#33353c",
			"#45bf6c"
		]
	},
	{
		id: "homeassistant",
		skin: "ha",
		en: "HA theme",
		nl: "HA-thema",
		colors: [
			"var(--primary-background-color,#fafafa)",
			"var(--card-background-color,#fff)",
			"var(--primary-color,#03a9f4)"
		]
	}
], Re = [
	{
		id: "auto",
		icon: "◐",
		en: "System",
		nl: "Systeem"
	},
	{
		id: "light",
		icon: "☼",
		en: "Light",
		nl: "Licht"
	},
	{
		id: "dark",
		icon: "☾",
		en: "Dark",
		nl: "Donker"
	}
], ze = [
	{
		id: "left",
		icon: "◧",
		en: "Left",
		nl: "Links"
	},
	{
		id: "right",
		icon: "◨",
		en: "Right",
		nl: "Rechts"
	},
	{
		id: "top",
		icon: "⬒",
		en: "Top",
		nl: "Boven"
	},
	{
		id: "bottom",
		icon: "⬓",
		en: "Bottom",
		nl: "Onder"
	}
], I = {
	theme: "family-organizer-theme",
	palette: "family-organizer-palette",
	menu: "family-organizer-layout"
}, Be = "family-organizer-sweet-home", Ve = "family-look-changed", He = (e) => e === "light" || e === "dark" ? e : "auto", Ue = (e) => F.some((t) => t.id === e) ? String(e) : "standard";
function We(e, t) {
	return ze.some((t) => t.id === e) ? e : e === "sweethome" ? "top" : t === "bottom" ? "bottom" : "left";
}
function Ge(e, t, n) {
	let r = F.find((t) => t.id === e)?.skin || "", i = t === "dark" || t === "auto" && !!n;
	return r === "ha" ? {
		skin: r,
		look: n ? "dark" : "light"
	} : r ? r === "winter" && !i ? {
		skin: "winter-light",
		look: "dark"
	} : {
		skin: r,
		look: i ? "dark" : "light"
	} : {
		skin: r,
		look: i ? "dark" : t === "light" ? "light" : "auto"
	};
}
function Ke(e, t) {
	return e === "sweethome" ? F.find((e) => e.skin && e.skin === t)?.id || "standard" : "";
}
function qe() {
	try {
		return JSON.parse(localStorage.getItem(Be) || "null")?.theme;
	} catch {
		return;
	}
}
function Je(e = {}) {
	let t = localStorage.getItem(I.theme), n = localStorage.getItem(I.palette), r = localStorage.getItem(I.menu);
	return {
		theme: He(t || e.theme),
		palette: Ue(n || Ke(t, qe()) || e.palette),
		menu: We(r || e.layout, e.overview_position)
	};
}
function Ye(e) {
	let t = Ke(localStorage.getItem(I.theme), qe());
	t && !localStorage.getItem(I.palette) && localStorage.setItem(I.palette, t);
	for (let [t, n] of Object.entries(e)) localStorage.setItem(I[t], n);
	window.dispatchEvent(new CustomEvent(Ve));
}
function Xe(e) {
	let t = (t) => {
		(!t.key || Object.values(I).includes(t.key)) && e();
	};
	return window.addEventListener(Ve, e), window.addEventListener("storage", t), () => {
		window.removeEventListener(Ve, e), window.removeEventListener("storage", t);
	};
}
// src/palette-styles.ts
var Ze = o`
  .app { --pink:#be185d; --amber:#a16207; --violet:#6d28d9; --blue:#1d4ed8; }
  .app[data-theme=dark] { --pink:#f472b6; --amber:#fbbf24; --violet:#a78bfa; --blue:#60a5fa; }
  .app[data-skin=classic][data-theme=dark] { --bg:#060a14; --surface:#0f172a; --panel:rgba(17,24,43,.62); --row:rgba(255,255,255,.04); --text:#e7ecf6; --muted:#a0abc2; --line:rgba(255,255,255,.1); --soft:#18213a; --orange:#2dd4bf; --orange-soft:#123640; --green:#34d399; --pink:#f472b6; --amber:#fbbf24; --violet:#a78bfa; --blue:#60a5fa; --button-bg:color-mix(in srgb,#2dd4bf 18%,transparent); --button-text:#2dd4bf; --button-line:color-mix(in srgb,#2dd4bf 45%,transparent); --today:#0f766e; --sky:radial-gradient(1200px 700px at 15% -10%,#17305e 0%,transparent 60%),radial-gradient(900px 600px at 100% 10%,#3b1b52 0%,transparent 55%),radial-gradient(900px 700px at 50% 120%,#0d3b44 0%,transparent 60%); --clock:linear-gradient(120deg,#fff 30%,#a5b4fc 70%,#5eead4); --radius:24px; --shadow:0 20px 50px -20px rgba(0,0,0,.6); }
  .app[data-skin=classic][data-theme=light] { --bg:#eef2f7; --surface:#fff; --panel:rgba(255,255,255,.82); --row:rgba(15,23,42,.035); --text:#0f172a; --muted:#566074; --line:rgba(15,23,42,.12); --soft:#e6ebf2; --orange:#0f766e; --orange-soft:#d5f0ec; --green:#047857; --pink:#be185d; --amber:#a16207; --violet:#6d28d9; --blue:#1d4ed8; --button-bg:#0f766e; --button-text:#fff; --button-line:#0f766e; --today:#0f766e; --sky:radial-gradient(1200px 700px at 15% -10%,#dbeafe 0%,transparent 60%),radial-gradient(900px 600px at 100% 10%,#ede9fe 0%,transparent 55%),radial-gradient(900px 700px at 50% 120%,#ccfbf1 0%,transparent 60%); --clock:linear-gradient(120deg,#0f172a 30%,#4f46e5 70%,#0d9488); --radius:24px; --shadow:0 10px 30px -18px rgba(15,23,42,.35); }
  .app[data-skin=terracotta][data-theme=dark] { --bg:#19212d; --surface:#222c3a; --panel:#222c3a; --row:rgba(255,240,222,.045); --text:#f1e7d8; --muted:#b3ab9f; --line:rgba(255,236,214,.12); --soft:#2b3646; --orange:#93c19d; --orange-soft:#2f4440; --green:#93c19d; --pink:#e97a5c; --amber:#e6a94d; --violet:#c99bb9; --blue:#92b2cf; --button-bg:color-mix(in srgb,#93c19d 18%,transparent); --button-text:#93c19d; --button-line:color-mix(in srgb,#93c19d 45%,transparent); --today:#4c7657; --sky:radial-gradient(900px 600px at 0% -10%,rgba(201,87,62,.14),transparent 60%),radial-gradient(800px 600px at 100% 100%,rgba(95,138,105,.12),transparent 60%); --clock:linear-gradient(#fbf3e7,#fbf3e7); --radius:22px; --shadow:0 14px 30px -18px rgba(0,0,0,.75); }
  .app[data-skin=terracotta][data-theme=light] { --bg:#efe4d3; --surface:#f8f0e4; --panel:#f8f0e4; --row:rgba(92,62,40,.05); --text:#3a2d25; --muted:#6a5c51; --line:rgba(92,62,40,.16); --soft:#eee1cf; --orange:#33633f; --orange-soft:#d5e5d2; --green:#33633f; --pink:#b04330; --amber:#8f5714; --violet:#7d4d6e; --blue:#3b648a; --button-bg:#33633f; --button-text:#fff; --button-line:#33633f; --today:#33633f; --sky:radial-gradient(900px 600px at 0% -10%,rgba(201,87,62,.12),transparent 60%),radial-gradient(800px 600px at 100% 100%,rgba(95,138,105,.12),transparent 60%); --clock:linear-gradient(#2e231c,#2e231c); --radius:22px; --shadow:0 12px 26px -18px rgba(92,62,40,.45); }
  .app[data-skin=carbon][data-theme=dark] { --bg:#131418; --surface:#1c1d22; --panel:#1c1d22; --row:#232429; --text:#f4f5f7; --muted:#a0a4ad; --line:rgba(255,255,255,.075); --soft:#26282d; --orange:#45bf6c; --orange-soft:#1f3a2a; --green:#45bf6c; --pink:#f0776a; --amber:#f7a43b; --violet:#8c95f5; --blue:#4fa3d9; --button-bg:color-mix(in srgb,#45bf6c 18%,transparent); --button-text:#45bf6c; --button-line:color-mix(in srgb,#45bf6c 45%,transparent); --today:#1f7f42; --sky:linear-gradient(transparent,transparent); --clock:linear-gradient(#fff,#fff); --radius:20px; --shadow:inset 0 1px 0 rgba(255,255,255,.07),0 12px 24px -12px rgba(0,0,0,.85); }
  .app[data-skin=carbon][data-theme=light] { --bg:#e9eaed; --surface:#f6f7f9; --panel:#f6f7f9; --row:#eeeff2; --text:#1b1d22; --muted:#5f636d; --line:rgba(20,22,28,.1); --soft:#e6e8ec; --orange:#126a31; --orange-soft:#d3eadb; --green:#126a31; --pink:#b93526; --amber:#935a0b; --violet:#4f55db; --blue:#1f6296; --button-bg:#126a31; --button-text:#fff; --button-line:#126a31; --today:#126a31; --sky:linear-gradient(transparent,transparent); --clock:linear-gradient(#0e0f12,#0e0f12); --radius:20px; --shadow:inset 0 1px 0 rgba(255,255,255,.9),0 10px 22px -14px rgba(20,22,28,.4); }
  .app[data-skin=winter][data-theme=dark] { --bg:#08182a; --surface:#0f2639; --panel:rgba(22,46,70,.6); --row:rgba(190,225,255,.05); --text:#e8f2fb; --muted:#a3b9ce; --line:rgba(190,225,255,.16); --soft:#16324a; --orange:#5fd8ee; --orange-soft:#133f54; --green:#5eead4; --pink:#fb7185; --amber:#fbbf24; --violet:#b4b4fb; --blue:#7cc4fa; --button-bg:color-mix(in srgb,#5fd8ee 18%,transparent); --button-text:#5fd8ee; --button-line:color-mix(in srgb,#5fd8ee 45%,transparent); --today:#0e7490; --sky:radial-gradient(900px 520px at 50% -12%,rgba(56,189,248,.2),transparent 62%),radial-gradient(700px 520px at 100% 35%,rgba(45,212,191,.1),transparent 60%),radial-gradient(800px 620px at 0% 100%,rgba(37,78,140,.34),transparent 62%); --clock:linear-gradient(#fff,#fff); --radius:22px; --shadow:0 20px 50px -20px rgba(0,0,0,.6); }
  .app[data-skin=winter-light][data-theme=dark] { --bg:#3d5a73; --surface:#3e5b74; --panel:rgba(28,52,74,.42); --row:rgba(255,255,255,.07); --text:#fff; --muted:#dbe7f1; --line:rgba(255,255,255,.24); --soft:#486882; --orange:#a4f5f8; --orange-soft:#2f566c; --green:#7ef0b0; --pink:#ffb3be; --amber:#fde047; --violet:#dcd2ff; --blue:#cfe3ff; --button-bg:rgba(16,42,62,.42); --button-text:#a4f5f8; --button-line:color-mix(in srgb,#a4f5f8 45%,transparent); --today:#155e75; --sky:radial-gradient(520px 360px at 100% 0%,rgba(190,222,242,.2),transparent 70%),radial-gradient(700px 520px at 0% 40%,rgba(18,40,62,.35),transparent 65%),linear-gradient(180deg,#44627c 0%,#3b5870 45%,#4a6983 100%); --clock:linear-gradient(#fff,#fff); --radius:22px; --shadow:0 14px 30px -18px rgba(10,25,40,.6); }
  .app[data-skin=frieren][data-theme=dark] { --bg:#0b1429; --surface:#151e37; --panel:#151e37; --row:#1b2543; --text:#efe6d2; --muted:#b3ac9a; --line:rgba(201,170,110,.32); --soft:#1f2947; --orange:#4fd1b5; --orange-soft:#18403f; --green:#45c486; --pink:#ec8494; --amber:#e3b443; --violet:#aba4f2; --blue:#86a9e0; --button-bg:color-mix(in srgb,#4fd1b5 18%,transparent); --button-text:#4fd1b5; --button-line:color-mix(in srgb,#4fd1b5 45%,transparent); --today:#1f7a6a; --sky:radial-gradient(900px 520px at 70% -10%,rgba(74,98,160,.35),transparent 65%),radial-gradient(800px 600px at 0% 100%,rgba(30,60,90,.4),transparent 62%); --clock:linear-gradient(#f6ecd6,#f6ecd6); --radius:12px; --shadow:0 14px 24px -12px rgba(3,8,20,.75); }
  .app[data-skin=frieren][data-theme=light] { --bg:#4a6b7c; --surface:#f4ecda; --panel:#f2e8d3; --row:#f8f2e3; --text:#3a2e22; --muted:#6b5c48; --line:rgba(150,118,70,.38); --soft:#e9dcc0; --orange:#20695e; --orange-soft:#d3e2d3; --green:#2c6f49; --pink:#943343; --amber:#7f590f; --violet:#564cab; --blue:#3b5f97; --button-bg:#20695e; --button-text:#fff; --button-line:#20695e; --today:#20695e; --sky:radial-gradient(700px 420px at 95% 80%,rgba(220,235,225,.12),transparent 65%),linear-gradient(180deg,#4d7079 0,#486b77 45%,#3f6171 75%,#395b6b 100%); --clock:linear-gradient(#fffaf0,#fffaf0); --radius:12px; --shadow:0 14px 24px -12px rgba(10,22,35,.7); }
  /* The theme of Home Assistant, as it sets its colors on the page. What a theme leaves out falls back to the colors of Home Assistant itself. */
  .app[data-skin=ha] { --bg:var(--primary-background-color,#fafafa); --surface:var(--card-background-color,var(--ha-card-background,#fff)); --panel:var(--ha-card-background,var(--card-background-color,#fff)); --row:color-mix(in srgb,var(--primary-text-color,#212121) 5%,transparent); --text:var(--primary-text-color,#212121); --muted:var(--secondary-text-color,#727272); --line:var(--divider-color,rgba(0,0,0,.12)); --soft:var(--secondary-background-color,#e5e5e5); --orange:var(--primary-color,#03a9f4); --orange-soft:color-mix(in srgb,var(--primary-color,#03a9f4) 18%,var(--card-background-color,#fff)); --green:var(--success-color,#43a047); --pink:var(--error-color,#db4437); --amber:var(--warning-color,#ffa600); --violet:var(--purple-color,#926bc7); --blue:var(--info-color,#039be5); --button-bg:var(--primary-color,#03a9f4); --button-text:var(--text-primary-color,#fff); --button-line:var(--primary-color,#03a9f4); --today:var(--primary-color,#03a9f4); --sky:linear-gradient(transparent,transparent); --clock:linear-gradient(var(--primary-text-color,#212121),var(--primary-text-color,#212121)); --radius:var(--ha-card-border-radius,12px); --shadow:var(--ha-card-box-shadow,none); }
  .app[data-skin=ha][data-theme=dark] { --bg:var(--primary-background-color,#111); --surface:var(--card-background-color,var(--ha-card-background,#1c1c1c)); --panel:var(--ha-card-background,var(--card-background-color,#1c1c1c)); --row:color-mix(in srgb,var(--primary-text-color,#e1e1e1) 6%,transparent); --text:var(--primary-text-color,#e1e1e1); --muted:var(--secondary-text-color,#9b9b9b); --line:var(--divider-color,rgba(225,225,225,.12)); --soft:var(--secondary-background-color,#282828); --orange-soft:color-mix(in srgb,var(--primary-color,#03a9f4) 22%,var(--card-background-color,#1c1c1c)); --button-bg:color-mix(in srgb,var(--primary-color,#03a9f4) 22%,transparent); --button-text:var(--primary-color,#03a9f4); --button-line:color-mix(in srgb,var(--primary-color,#03a9f4) 50%,transparent); --clock:linear-gradient(var(--primary-text-color,#e1e1e1),var(--primary-text-color,#e1e1e1)); }
`, Qe = o`
  :host { display:block; min-height:var(--full,100vh); font:14px/1.5 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; }
  * { box-sizing:border-box; }
  .app { --bg:var(--primary-background-color,#f6f0e8); --surface:var(--card-background-color,#fffaf4); --text:var(--primary-text-color,#2f2a24); --muted:var(--secondary-text-color,#71665d); --line:var(--divider-color,#e8ddd1); --soft:var(--secondary-background-color,#f4e9dd); --orange:#a54415; --orange-soft:color-mix(in srgb,var(--orange) 12%,var(--surface)); --green:#3f7654; --today:#a54415; --shadow:0 16px 48px rgba(45,28,12,.08); display:flex; position:relative; min-height:var(--full,100vh); background:radial-gradient(circle at top right,rgba(232,187,146,.2),transparent 28%),var(--bg); color:var(--text); }
  .app[data-theme=light] { --bg:#f6f0e8; --surface:#fffaf4; --text:#2f2a24; --muted:#6b6057; --line:#e7dbcf; --soft:#f3e8da; }
  .app[data-theme=dark] { --bg:#161412; --surface:#201c18; --text:#f4eee7; --muted:#c5b8ab; --line:#42372f; --soft:#2c241e; --orange:#f0a15e; --orange-soft:#39271b; --green:#95d0ad; --shadow:0 16px 48px rgba(0,0,0,.28); }
  .app[data-theme=dark]:not([data-skin]) { background:var(--bg); }
  .app[data-skin] { background:var(--bg); }
  .app[data-skin]::before { content:""; position:fixed; inset:0; pointer-events:none; background:var(--sky); }
  .app>* { position:relative; }

  h1,h2,h3,p { margin:0; }
  h1,h2 { display:flex; align-items:center; gap:10px; }
  h1 { margin-bottom:16px; font-size:24px; font-weight:700; letter-spacing:-.3px; }
  h2 { font-size:17px; font-weight:600; }
  h3 { margin:20px 0 10px; font-size:13px; font-weight:600; }
  .muted { color:var(--muted); }
  ha-icon { --mdc-icon-size:20px; display:inline-grid; place-items:center; flex:none; }
  button { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:0 15px; border:1px solid var(--line); border-radius:14px; background:var(--panel,var(--surface)); color:var(--text); font:inherit; font-weight:600; cursor:pointer; transition:background .15s,border-color .15s; -webkit-tap-highlight-color:transparent; }
  button:hover { background:var(--soft); }
  button:focus-visible { outline:3px solid var(--orange); outline-offset:3px; }
  .primary { border-color:var(--button-line,var(--today)); background:var(--button-bg,var(--today)); color:var(--button-text,#fff); }
  .primary:hover { background:color-mix(in srgb,var(--today) 88%,#000); color:#fff; }

  main { flex:1; min-width:0; max-width:1400px; margin:0 auto; padding:28px 32px 40px; }
  .cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr)); align-items:start; gap:18px; }
  .surface { padding:20px; border:1px solid var(--line); border-radius:var(--radius,24px); background:var(--panel,var(--surface)); color:var(--text); box-shadow:var(--shadow); }
  .surface h2+p { margin-top:12px; }
  .surface .primary { margin-top:16px; }
  .title-icon { display:grid; place-items:center; flex:none; width:36px; height:36px; border-radius:12px; color:var(--c); background:color-mix(in srgb,var(--c) 16%,transparent); }
  .status { display:flex; align-items:center; gap:7px; margin-bottom:8px; font-weight:600; color:var(--green); }

  .options { display:flex; gap:10px; }
  .options button { flex:1; flex-direction:column; gap:7px; min-width:0; padding:15px 8px; border-radius:16px; background:var(--row,var(--surface)); }
  .options button:hover { background:var(--soft); }
  .options button.active { color:var(--orange); border-color:var(--orange); background:var(--orange-soft); }
  .muted.under { margin:10px 0 0; }
  .bell-fields { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; margin-top:14px; } .bell-fields label { display:grid; gap:5px; color:var(--muted); } .bell-fields select { width:100%; min-width:0; min-height:44px; padding:0 11px; border:1px solid var(--line); border-radius:11px; background:var(--surface); color:var(--text); font:inherit; }
  .tick { display:flex; align-items:center; gap:12px; min-height:44px; margin-top:12px; font-weight:600; cursor:pointer; } .tick input { flex:none; width:24px; height:24px; min-height:0; margin:0; accent-color:var(--orange); }
  .option-icon { font-size:25px; font-weight:400; line-height:1.3; }
  .palettes { display:grid; grid-template-columns:repeat(auto-fit,minmax(104px,1fr)); }
  .palette-colors { display:flex; padding:3px; border:1px solid var(--line); border-radius:999px; background:var(--surface); }
  .palette-colors i { width:16px; height:16px; border-radius:50%; } .palette-colors i+i { margin-left:-4px; }

  .column { display:grid; gap:18px; } .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; } .row .primary { margin:0; }
  main.full { max-width:none; height:var(--full,100vh); height:var(--full,100dvh); padding:0; display:flex; flex-direction:column; min-height:0; } main.full>:last-child { flex:1; min-height:0; } main[data-page=build] { padding:12px; }
  .middle { display:grid; place-items:center; height:100%; min-height:50vh; padding:20px; } .start { max-width:440px; } .start h2 { margin-top:14px; }
  .spinner { width:38px; height:38px; border:3px solid var(--line); border-top-color:var(--orange); border-radius:50%; animation:turn 1s linear infinite; } @keyframes turn { to { transform:rotate(1turn); } }
  .problem { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:0 0 12px; padding:10px 14px; border:1px solid var(--pink); border-radius:14px; background:var(--surface); color:var(--text); } main.full>.problem { flex:none; margin:12px; }
  input { width:100%; min-width:0; min-height:44px; padding:0 12px; border:1px solid var(--line); border-radius:12px; background:var(--surface); color:var(--text); font:inherit; }
  .menu-list { display:grid; gap:8px; margin:16px 0 0; padding:0; list-style:none; } .menu-list li { display:flex; flex-wrap:wrap; align-items:end; gap:10px; padding:12px; border:1px solid var(--line); border-radius:16px; background:var(--row,var(--soft)); } .menu-list li>ha-icon { height:44px; width:30px; } .menu-list li.off>ha-icon,.menu-list li.off label { opacity:.5; }
  .menu-list label { flex:1 1 150px; display:grid; gap:4px; font-size:12.5px; font-weight:600; } .menu-acts { display:flex; gap:6px; } .menu-acts button { width:44px; padding:0; } button:disabled { opacity:.4; cursor:default; }

  .options ha-icon { --mdc-icon-size:20px; } .on-alarm { margin:12px 0; grid-template-columns:repeat(2,minmax(0,1fr)); } .warn { display:flex; gap:9px; margin-top:12px; padding:11px 13px; border:1px solid #e0932f; border-radius:12px; } .warn ha-icon { flex:none; color:#e0932f; }
  .alarm-bar { display:flex; align-items:center; flex-wrap:wrap; gap:12px; flex:none; margin:0 0 12px; padding:12px 16px; border-radius:14px; background:#c9353b; color:#fff; font-size:15px; } .alarm-bar span { flex:1 1 160px; } .alarm-bar button { border-color:#fff; background:#fff; color:#8f1d22; } main.full>.alarm-bar { margin:12px; }
  button.alarm-on ha-icon { color:var(--green); } button.alarm-busy ha-icon { color:#e0932f; } button.alarm-alarm { color:#fff !important; background:#c9353b !important; }

  /* Menu at the left or the right */
  .sidebar { position:sticky; top:0; display:flex; flex-direction:column; gap:12px; flex:none; width:240px; height:var(--full,100vh); padding:24px 18px 18px; overflow-y:auto; border-right:1px solid var(--line); background:color-mix(in srgb,var(--surface) 90%,transparent); }
  .app[data-menu=right] .sidebar { order:2; border-right:0; border-left:1px solid var(--line); }
  .brand { display:flex; align-items:center; gap:11px; padding:10px 12px; border:1px solid var(--line); border-radius:22px; background:var(--surface); font-size:18px; line-height:1.15; letter-spacing:-.4px; box-shadow:var(--shadow); }
  .brand-symbol { display:grid; place-items:center; width:46px; height:46px; border-radius:16px; background:var(--today); color:#fff; } .brand-symbol ha-icon { --mdc-icon-size:28px; }
  .side-pages { display:flex; flex-direction:column; gap:8px; padding:12px; border:1px solid var(--line); border-radius:20px; background:var(--surface); box-shadow:var(--shadow); }
  .side-pages button { justify-content:flex-start; text-align:left; line-height:1.2; gap:11px; border-color:transparent; border-radius:14px; background:transparent; color:var(--muted); }
  .side-pages button:hover { background:var(--soft); color:var(--text); }
  .side-pages button.active { color:var(--orange); background:var(--orange-soft); border-color:color-mix(in srgb,var(--orange) 18%,var(--line)); }
  .shell-button { justify-content:flex-start; border-radius:16px; background:var(--surface); color:var(--muted); }
  .space { flex:1; } .side-pages small { padding:0 4px; font-size:12px; font-weight:600; color:var(--muted); }

  /* Menu at the top: the clock and tabs */
  .app[data-menu=top] { display:block; }
  .app[data-menu=top] main { max-width:1600px; padding:0 26px 40px; }
  .app[data-menu=top]:has(main.full) { display:flex; flex-direction:column; height:var(--full,100vh); height:var(--full,100dvh); } .app[data-menu=top]:has(main.full) .top-header { width:100%; flex:none; padding-bottom:12px; } .app[data-menu=top]:has(main.full) .top-line { margin-bottom:12px; } .app[data-menu=top] main.full { width:100%; flex:1; min-height:0; height:auto; max-width:none; padding:0; } .app[data-menu=top] main.full[data-page=build] { padding:0 12px 12px; }
  .top-header { max-width:1600px; margin:0 auto; padding:22px 26px 18px; }
  .top-line { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:14px 20px; margin-bottom:18px; }
  .top-bar { flex:none; margin:0 0 18px; } main.full>.top-bar { margin:12px 12px 0; } .top-header>.top-bar { margin-bottom:14px; } .tab-end { display:flex; gap:8px; margin-left:auto; padding-left:8px; }
  .greeting { font-size:15px; font-weight:500; color:var(--muted); }
  .clock { display:flex; align-items:baseline; flex-wrap:wrap; gap:0 14px; }
  .clock time { font-size:52px; line-height:1.1; font-weight:700; letter-spacing:-2px; font-variant-numeric:tabular-nums; }
  .clock span { font-size:16px; font-weight:500; color:var(--muted); }
  .app[data-skin] .clock time { color:transparent; background:var(--clock); -webkit-background-clip:text; background-clip:text; }
  .chips { display:flex; flex-wrap:wrap; gap:8px; }
  .chip { padding:0 15px 0 8px; border-radius:999px; font-weight:500; }
  .chip ha-icon { --mdc-icon-size:17px; width:28px; height:28px; border-radius:50%; color:var(--c,currentColor); background:color-mix(in srgb,var(--c,currentColor) 18%,transparent); }
  .chip-round { width:44px; padding:0; } .chip-round ha-icon { --mdc-icon-size:22px; background:none; } .chip-round span { display:none; }
  .tabs { display:flex; gap:4px; padding:6px; overflow-x:auto; scrollbar-width:none; border:1px solid var(--line); border-radius:20px; background:var(--panel,var(--surface)); box-shadow:0 12px 30px -16px rgba(0,0,0,.35); }
  .tabs button { flex:none; border:0; background:transparent; color:var(--muted); white-space:nowrap; }
  .tabs button:hover { background:var(--row,var(--soft)); }
  .tabs button.active { color:var(--orange); background:var(--orange-soft); }
  .app[data-skin=classic] .tabs button.active { color:var(--text); background:linear-gradient(135deg,rgba(99,102,241,.42),rgba(20,184,166,.3)); box-shadow:inset 0 0 0 1px rgba(255,255,255,.13); }

  /* Menu at the bottom */
  .app[data-menu=bottom] main { padding-bottom:132px; } .app[data-menu=bottom] main.full { padding-bottom:104px; }
  .app>.floating-nav { position:fixed; left:50%; bottom:calc(18px + env(safe-area-inset-bottom)); z-index:50; transform:translateX(-50%); display:flex; gap:4px; width:max-content; max-width:calc(100vw - 32px); padding:10px 14px; overflow-x:auto; scrollbar-width:none; border:1px solid var(--line); border-radius:999px; background:color-mix(in srgb,var(--surface) 92%,transparent); box-shadow:0 18px 42px rgba(33,23,13,.18); backdrop-filter:blur(18px); }
  .floating-nav button { flex:none; flex-direction:column; gap:4px; min-width:74px; min-height:54px; padding:8px 14px; border-color:transparent; border-radius:999px; background:transparent; font-size:11px; line-height:1.05; }
  .floating-nav ha-icon,.mobile-nav ha-icon { --mdc-icon-size:24px; }
  .floating-nav button.active { color:var(--orange); background:var(--orange-soft); }
  .app>.mobile-nav { display:none; }

  /* Parchment, light: a serif letter, and cream words on the sky with brown ones on the cards */
  .app[data-skin=frieren] :is(h1,h2,.clock time) { font-family:'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif; letter-spacing:0; }
  .app[data-skin=frieren][data-theme=light] :is(.top-line,main>h1) { --muted:#e6ebe6; --pink:#ffc2ca; --violet:#dcd7ff; color:#fffaf0; }
  .app[data-skin=frieren][data-theme=light] .chip { background:rgba(20,35,55,.45); color:#fffaf0; }

  @media(max-width:1200px) { .sidebar { width:200px; padding:24px 12px 16px; } main { padding:24px 24px 36px; } }
  @media(max-width:900px) {
    main.full[data-page=build],.app[data-menu=bottom] main.full[data-page=build] { height:auto; min-height:var(--full,100dvh); padding:10px 10px calc(110px + env(safe-area-inset-bottom)); }
    .app[data-menu=top]:has(main[data-page=build]) { height:auto; } .app[data-menu=top] main.full[data-page=build] { min-height:0; padding:0 10px 20px; }
  }
  @media(max-width:700px) {
    .sidebar,.app>.floating-nav { display:none; }
    main,.app[data-menu=bottom] main { padding:20px 14px calc(110px + env(safe-area-inset-bottom)); }
    .app[data-menu=top] main { padding:0 14px 32px; }
    main.full:not([data-page=build]),.app[data-menu=bottom] main.full:not([data-page=build]) { padding:0 0 calc(64px + env(safe-area-inset-bottom)); } 
    .app>.mobile-nav { position:fixed; left:0; right:0; bottom:0; z-index:40; display:grid; grid-auto-flow:column; grid-auto-columns:minmax(68px,1fr); overflow-x:auto; padding:6px 4px max(6px,env(safe-area-inset-bottom)); border-top:1px solid var(--line); background:var(--surface); box-shadow:0 -3px 15px #00000014; }
    .mobile-nav button { flex-direction:column; gap:1px; min-height:50px; padding:4px 2px; border:0; border-radius:8px; background:none; color:var(--muted); font-size:11px; font-weight:500; }
    .mobile-nav button.active { color:var(--orange); background:var(--orange-soft); }
    .top-header { padding:20px 14px 14px; } .top-line { margin-bottom:14px; }
    .greeting,.clock span { font-size:14px; } .clock time { font-size:40px; letter-spacing:-1.5px; }
    .surface { padding:16px; }
    .options { gap:8px; }
  }
`, L = (e, t, n, r, i, a, o, s = {}) => ({
	en: e,
	nl: t,
	icon: `mdi:${n}`,
	w: r,
	d: i,
	h: a,
	color: o,
	...s
}), R = !0, z = !0, B = !0, V = !0, H = !0, U = [
	"climate",
	"water_heater",
	"fan",
	"switch"
], W = {
	sofa: L("Sofa", "Bank", "sofa", 2.2, .95, .8, "#7d8a94", {
		wall: R,
		find: "couch zitbank"
	}),
	cornersofa: L("Corner sofa", "Hoekbank", "sofa-outline", 2.8, 1.9, .8, "#7d8a94", {
		wall: R,
		mirror: V,
		find: "lounge chaise"
	}),
	armchair: L("Armchair", "Fauteuil", "sofa-single", .85, .85, .85, "#a4745a", {
		wall: R,
		find: "leunstoel"
	}),
	pouf: L("Pouf", "Poef", "circle-slice-8", .55, .55, .42, "#b98a5e", { find: "hocker" }),
	coffee: L("Coffee table", "Salontafel", "table-picnic", 1.1, .6, .4, "#8f6a48"),
	roundcoffee: L("Round coffee table", "Ronde salontafel", "circle-outline", .85, .85, .4, "#8f6a48"),
	sidetable: L("Side table", "Bijzettafel", "table-furniture", .42, .42, .52, "#8f6a48"),
	tv: L("Television", "Televisie", "television", 1.3, .08, .75, "#1b1c20", {
		device: [
			"media_player",
			"switch",
			"remote"
		],
		wall: R,
		z: .65,
		open: z,
		find: "tv scherm"
	}),
	tvunit: L("TV unit", "Tv-meubel", "television-classic", 1.8, .42, .45, "#8f6a48", { wall: R }),
	sideboard: L("Sideboard", "Dressoir", "dresser", 1.8, .45, .55, "#8f6a48", { wall: R }),
	bookcase: L("Bookcase", "Boekenkast", "bookshelf", 1, .32, 2, "#b08a62", {
		wall: R,
		find: "boeken"
	}),
	cabinet: L("Cabinet", "Kast", "wardrobe", 1.2, .45, 2, "#d8d2c6", { wall: R }),
	fireplace: L("Fireplace", "Open haard", "fireplace", 1.4, .42, 1.15, "#d9d4ca", {
		device: B,
		wall: R,
		find: "haard schouw vuur"
	}),
	woodstove: L("Wood stove", "Houtkachel", "stove", .5, .45, .95, "#2c2d30", {
		device: B,
		wall: R,
		find: "pelletkachel haard"
	}),
	piano: L("Piano", "Piano", "piano", 1.5, .6, 1.2, "#26231f", { wall: R }),
	speaker: L("Speaker", "Luidspreker", "speaker", .25, .28, .95, "#2a2b2e", {
		device: ["media_player", "switch"],
		wall: R,
		find: "sonos box audio"
	}),
	aquarium: L("Aquarium", "Aquarium", "fishbowl-outline", .75, .5, .7, "#4f8f4a", { wall: R }),
	rug: L("Rug", "Vloerkleed", "rug", 2.4, 1.6, .02, "#b9a58c", {
		open: z,
		find: "tapijt karpet"
	}),
	roundrug: L("Round rug", "Rond vloerkleed", "circle-opacity", 2, 2, .02, "#b9a58c", { open: z }),
	table: L("Table", "Eettafel", "table-furniture", 1.8, .9, .75, "#a87f56", { find: "tafel" }),
	oval: L("Oval table", "Ovale tafel", "ellipse-outline", 1.9, 1, .76, "#a87f56"),
	roundtable: L("Round table", "Ronde tafel", "circle-double", 1.2, 1.2, .76, "#a87f56"),
	chair: L("Chair", "Stoel", "chair-rolling", .45, .48, .88, "#5d5f63", { find: "eetkamerstoel" }),
	bench: L("Bench", "Eetbankje", "bench-back", 1.5, .38, .46, "#a87f56"),
	barstool: L("Bar stool", "Barkruk", "seat-outline", .42, .42, .95, "#5a4a3c"),
	highchair: L("High chair", "Kinderstoel", "seat", .46, .55, .86, "#b9b7b0"),
	kitchen: L("Kitchen unit", "Keukenblok", "countertop", 2.4, .62, .92, "#e4e2dc", {
		wall: R,
		find: "aanrecht onderkast"
	}),
	basecabinet: L("Base cabinet", "Onderkast", "cupboard-outline", .6, .62, .92, "#e4e2dc", {
		wall: R,
		find: "keukenkast aanrecht"
	}),
	cornercabinet: L("Corner unit", "Hoekkast keuken", "vector-square", .95, .95, .92, "#e4e2dc", {
		wall: R,
		mirror: V
	}),
	island: L("Kitchen island", "Kookeiland", "countertop-outline", 1.8, .9, .92, "#6f4a30"),
	upper: L("Wall cabinet", "Bovenkastje", "cupboard", 1.8, .35, .7, "#e4e2dc", {
		wall: R,
		z: 1.45
	}),
	tallunit: L("Tall unit with ovens", "Hoge kast met oven", "toaster-oven", .6, .62, 2.1, "#e4e2dc", {
		device: B,
		wall: R,
		find: "magnetron oven"
	}),
	stove: L("Stove", "Fornuis", "stove", .6, .62, .92, "#c9cbcc", {
		device: B,
		wall: R,
		find: "kookplaat oven gas"
	}),
	hood: L("Extractor hood", "Afzuigkap", "kettle-steam-outline", .7, .48, .75, "#b5b8ba", {
		device: ["fan", "switch"],
		wall: R,
		z: 1.6,
		find: "wasemkap"
	}),
	fridge: L("Fridge", "Koelkast", "fridge", .62, .65, 1.85, "#d7dadb", {
		device: B,
		wall: R,
		find: "vriezer"
	}),
	sidebyside: L("American fridge", "Amerikaanse koelkast", "fridge-outline", .92, .72, 1.8, "#b9bdbf", {
		device: B,
		wall: R
	}),
	dishwasher: L("Dishwasher", "Vaatwasser", "dishwasher", .6, .62, .92, "#d7dadb", {
		device: B,
		wall: R,
		find: "afwasmachine"
	}),
	microwave: L("Microwave", "Magnetron", "microwave", .5, .36, .29, "#2f3134", {
		device: B,
		wall: R,
		z: .93
	}),
	coffeemaker: L("Coffee machine", "Koffiezetapparaat", "coffee-maker", .28, .38, .36, "#2c2d30", {
		device: B,
		wall: R,
		z: .93,
		find: "espresso"
	}),
	bed: L("Double bed", "Tweepersoonsbed", "bed", 1.6, 2.1, .55, "#dcd6cc", {
		wall: R,
		find: "bed boxspring"
	}),
	singlebed: L("Single bed", "Eenpersoonsbed", "bed-single", .9, 2.05, .5, "#a9bccb", { wall: R }),
	bunkbed: L("Bunk bed", "Stapelbed", "bunk-bed", 1, 2.05, 1.65, "#c49a6c", {
		wall: R,
		open: z
	}),
	crib: L("Crib", "Ledikant", "baby-bottle-outline", .65, 1.25, .9, "#f1efe9", {
		wall: R,
		open: z,
		find: "babybed"
	}),
	nightstand: L("Nightstand", "Nachtkastje", "dresser-outline", .45, .4, .5, "#a98560", { wall: R }),
	wardrobe: L("Wardrobe with sliding doors", "Schuifdeurkast", "wardrobe-outline", 2, .62, 2.2, "#e8e5de", {
		wall: R,
		find: "kledingkast"
	}),
	dresser: L("Chest of drawers", "Ladekast", "dresser", 1, .48, .9, "#e8e5de", {
		wall: R,
		find: "commode"
	}),
	vanity: L("Dressing table", "Kaptafel", "mirror-rectangle", 1, .42, 1.35, "#e8e5de", { wall: R }),
	toilet: L("Toilet", "Toilet", "toilet", .4, .65, .42, "#f1f1ee", {
		wall: R,
		find: "wc"
	}),
	walltoilet: L("Wall-hung toilet", "Hangend toilet", "toilet", .38, .55, .42, "#f1f1ee", {
		wall: R,
		find: "wc"
	}),
	sink: L("Washbasin", "Wastafel", "faucet", .7, .48, .85, "#f1f1ee", {
		wall: R,
		find: "wasbak lavabo"
	}),
	doublesink: L("Double washbasin", "Dubbele wastafel", "faucet-variant", 1.4, .48, .85, "#f1f1ee", { wall: R }),
	fountain: L("Small washbasin", "Fonteintje", "water-pump", .36, .24, .12, "#f1f1ee", {
		wall: R,
		z: .76
	}),
	bath: L("Bath", "Bad", "bathtub", 1.7, .75, .58, "#f1f1ee", { wall: R }),
	freebath: L("Freestanding bath", "Vrijstaand bad", "bathtub-outline", 1.7, .8, .6, "#f1f1ee"),
	shower: L("Shower", "Douche", "shower", .9, .9, 2, "#cfdde2", {
		wall: R,
		open: z
	}),
	walkin: L("Walk-in shower", "Inloopdouche", "shower-head", 1.4, .9, 2.1, "#cfdde2", {
		wall: R,
		open: z,
		mirror: V
	}),
	bathmirror: L("Mirror cabinet", "Spiegelkast", "mirror", .7, .15, .7, "#c7d6de", {
		wall: R,
		z: 1.2
	}),
	towelrail: L("Towel radiator", "Handdoek­radiator", "radiator", .5, .08, 1.2, "#eceded", {
		device: U,
		wall: R,
		z: .5,
		open: z
	}),
	washer: L("Washing machine", "Wasmachine", "washing-machine", .6, .6, .85, "#eceded", {
		device: B,
		wall: R
	}),
	dryer: L("Tumble dryer", "Wasdroger", "tumble-dryer", .6, .6, .85, "#eceded", {
		device: B,
		wall: R,
		find: "droger"
	}),
	laundrybasket: L("Laundry basket", "Wasmand", "basket-outline", .4, .4, .55, "#c8a97e"),
	desk: L("Desk", "Bureau", "desk", 1.4, .7, .75, "#c4a27a", { wall: R }),
	cornerdesk: L("Corner desk", "Hoekbureau", "vector-polyline", 1.8, 1.5, .75, "#c4a27a", {
		wall: R,
		mirror: V
	}),
	officechair: L("Office chair", "Bureaustoel", "chair-rolling", .62, .62, 1.1, "#2f3136"),
	monitor: L("Computer screen", "Computerscherm", "monitor", .62, .2, .46, "#1b1c20", {
		device: [
			"switch",
			"media_player",
			"binary_sensor",
			"device_tracker"
		],
		z: .75,
		open: z,
		find: "pc monitor"
	}),
	computer: L("Computer", "Computer", "desktop-tower", .22, .46, .46, "#2a2b2e", {
		device: B,
		find: "pc game server"
	}),
	printer: L("Printer", "Printer", "printer", .45, .38, .24, "#e2e3e3", {
		device: B,
		z: .75
	}),
	filecabinet: L("Filing cabinet", "Archiefkast", "file-cabinet", .46, .6, 1.3, "#9fa4a8", { wall: R }),
	whiteboard: L("Whiteboard", "Whiteboard", "bulletin-board", 1.5, .03, 1, "#f4f5f5", {
		wall: R,
		z: .95,
		open: z
	}),
	airco: L("Air conditioner (indoor unit)", "Airco (binnenunit)", "air-conditioner", .9, .23, .3, "#f4f5f5", {
		device: ["climate"],
		wall: R,
		z: 2.05,
		open: z,
		find: "airconditioning klimaat split"
	}),
	aircofloor: L("Floor air conditioner", "Airco (vloermodel)", "air-conditioner", .75, .25, .6, "#f4f5f5", {
		device: ["climate"],
		wall: R,
		find: "airconditioning klimaat"
	}),
	mobileairco: L("Portable air conditioner", "Mobiele airco", "air-purifier", .42, .38, .78, "#e9eaea", {
		device: [
			"climate",
			"switch",
			"fan"
		],
		find: "airconditioning"
	}),
	outdoorunit: L("Outdoor unit / heat pump", "Buitenunit / warmtepomp", "heat-pump-outline", .95, .36, .8, "#dcdedd", {
		device: [
			"climate",
			"water_heater",
			"sensor",
			"switch"
		],
		wall: R,
		find: "airco buitendeel"
	}),
	radiator: L("Radiator", "Radiator", "radiator", 1.2, .1, .6, "#f1f1ee", {
		device: U,
		wall: R,
		z: .12,
		find: "verwarming tado"
	}),
	columnradiator: L("Vertical radiator", "Designradiator", "radiator-disabled", .5, .09, 1.8, "#3a3c40", {
		device: U,
		wall: R,
		z: .15,
		find: "verwarming"
	}),
	thermostat: L("Thermostat", "Thermostaat", "thermostat", .11, .03, .11, "#f4f4f2", {
		device: ["climate", "sensor"],
		wall: R,
		z: 1.5,
		open: z,
		find: "tado nest"
	}),
	boiler: L("Central heating boiler", "Cv-ketel", "water-boiler", .45, .36, .75, "#eceded", {
		device: [
			"climate",
			"water_heater",
			"binary_sensor",
			"sensor",
			"switch"
		],
		wall: R,
		z: 1.2,
		find: "verwarming"
	}),
	watertank: L("Hot water tank", "Boilervat", "storage-tank", .6, .6, 1.6, "#e6e8e8", {
		device: [
			"water_heater",
			"sensor",
			"climate",
			"switch"
		],
		find: "boiler"
	}),
	heater: L("Electric heater", "Elektrische kachel", "radiator", .55, .2, .55, "#3a3c40", {
		device: ["climate", "switch"],
		find: "straalkachel"
	}),
	fan: L("Standing fan", "Ventilator (staand)", "fan", .42, .4, 1.3, "#e9eaea", {
		device: ["fan", "switch"],
		open: z
	}),
	ceilingfan: L("Ceiling fan", "Plafondventilator", "ceiling-fan", 1.3, 1.3, .36, "#a87f56", {
		device: ["fan", "switch"],
		top: H,
		open: z
	}),
	vent: L("Ventilation valve", "Ventilatierooster", "hvac", .18, .18, .04, "#f1f1ee", {
		device: [
			"fan",
			"sensor",
			"switch"
		],
		top: H,
		open: z,
		find: "wtw mv"
	}),
	ventunit: L("Ventilation unit", "Ventilatie-unit (WTW)", "hvac", .7, .55, .8, "#dfe1e2", {
		device: [
			"fan",
			"climate",
			"sensor",
			"switch"
		],
		wall: R,
		find: "mv box"
	}),
	purifier: L("Air purifier", "Luchtreiniger", "air-purifier", .32, .32, .6, "#eceded", {
		device: [
			"fan",
			"switch",
			"humidifier"
		],
		find: "luchtbevochtiger ontvochtiger"
	}),
	device: L("Device button", "Apparaatknop", "gesture-tap-button", .3, .3, 1.3, "#4f7fb5", {
		device: B,
		open: z,
		find: "knop entiteit"
	}),
	camera: L("Camera", "Camera", "cctv", .12, .2, .12, "#e9eaea", {
		device: [
			"camera",
			"binary_sensor",
			"switch"
		],
		wall: R,
		z: 2.3,
		open: z,
		find: "beveiliging"
	}),
	doorbell: L("Doorbell", "Deurbel", "doorbell-video", .07, .03, .16, "#2a2b2e", {
		device: [
			"event",
			"binary_sensor",
			"camera",
			"button"
		],
		wall: R,
		z: 1.25,
		open: z
	}),
	smoke: L("Smoke detector", "Rookmelder", "smoke-detector", .12, .12, .04, "#f4f4f2", {
		device: ["binary_sensor", "sensor"],
		top: H,
		open: z,
		find: "co melder"
	}),
	motion: L("Motion sensor", "Bewegingssensor", "motion-sensor", .07, .06, .09, "#f4f4f2", {
		device: ["binary_sensor"],
		wall: R,
		z: 2.2,
		open: z
	}),
	alarm: L("Alarm panel", "Alarmpaneel", "shield-home-outline", .16, .03, .12, "#f4f4f2", {
		device: ["alarm_control_panel"],
		wall: R,
		z: 1.4,
		open: z
	}),
	lightswitch: L("Light switch", "Lichtschakelaar", "light-switch", .08, .02, .08, "#f6f6f4", {
		device: [
			"light",
			"switch",
			"event",
			"scene"
		],
		wall: R,
		z: 1.05,
		open: z
	}),
	socket: L("Socket", "Stopcontact", "power-socket-de", .08, .02, .08, "#f6f6f4", {
		device: ["switch", "sensor"],
		wall: R,
		z: .3,
		open: z
	}),
	accesspoint: L("Wi-Fi access point", "Wifi-accesspoint", "access-point", .2, .2, .05, "#f4f4f2", {
		device: B,
		top: H,
		open: z,
		find: "wifi router omada"
	}),
	smartspeaker: L("Smart speaker", "Slimme speaker", "speaker-wireless", .13, .13, .17, "#4a4d52", {
		device: ["media_player", "assist_satellite"],
		z: .75,
		open: z,
		find: "google home alexa"
	}),
	tablet: L("Wall tablet", "Wandtablet", "tablet-dashboard", .27, .02, .18, "#1b1c20", {
		device: B,
		wall: R,
		z: 1.35,
		open: z
	}),
	robotvacuum: L("Robot vacuum", "Robotstofzuiger", "robot-vacuum", .34, .34, .1, "#2f3136", {
		device: ["vacuum"],
		open: z
	}),
	meterbox: L("Meter cupboard", "Groepenkast", "meter-electric", .4, .16, .6, "#dfe1e2", {
		device: B,
		wall: R,
		z: 1.2,
		find: "meterkast slimme meter"
	}),
	rack: L("Server rack", "Serverkast", "server-network", .6, .6, 1.1, "#26272a", {
		device: B,
		wall: R,
		find: "nas netwerk proxmox"
	}),
	battery: L("Home battery", "Thuisaccu", "home-battery-outline", .65, .2, 1, "#f1f2f2", {
		device: ["sensor", "switch"],
		wall: R,
		z: .2
	}),
	inverter: L("Solar inverter", "Omvormer", "solar-power-variant-outline", .4, .18, .5, "#e2e3e3", {
		device: ["sensor", "switch"],
		wall: R,
		z: 1.2
	}),
	solar: L("Solar panels", "Zonnepanelen", "solar-panel-large", 3.4, 1.75, .35, "#1d2a44", {
		device: ["sensor"],
		open: z,
		find: "zonnepaneel pv"
	}),
	charger: L("Charging station", "Laadpaal", "ev-station", .25, .2, 1.3, "#2f3136", {
		device: B,
		wall: R,
		find: "auto ev laden"
	}),
	picture: L("Picture", "Schilderij", "image-frame", .9, .04, .65, "#6d8794", {
		wall: R,
		z: 1.3,
		open: z,
		find: "foto lijst"
	}),
	mirror: L("Mirror", "Spiegel", "mirror", .6, .04, 1.5, "#c7d6de", {
		wall: R,
		z: .3,
		open: z
	}),
	plant: L("Plant", "Plant", "flower", .45, .45, 1.1, "#4f7a4a", { open: z }),
	palm: L("Large plant", "Grote kamerplant", "palm-tree", .7, .7, 1.9, "#4f7a4a", {
		open: z,
		find: "palm"
	}),
	vase: L("Vase with flowers", "Vaas met bloemen", "flower-tulip", .2, .2, .45, "#b65c6a", {
		z: .75,
		open: z
	}),
	clock: L("Clock", "Klok", "clock-outline", .32, .04, .32, "#f4f4f2", {
		wall: R,
		z: 1.8,
		open: z
	}),
	shelf: L("Wall shelf", "Wandplank", "bookshelf", 1, .22, .3, "#a87f56", {
		wall: R,
		z: 1.5,
		open: z
	}),
	coatrack: L("Coat rack", "Kapstok", "hanger", 1, .25, .7, "#a87f56", {
		wall: R,
		z: 1.25,
		open: z
	}),
	shoecabinet: L("Shoe cabinet", "Schoenenkast", "shoe-sneaker", .8, .28, 1, "#e8e5de", { wall: R }),
	candles: L("Candles", "Kaarsen", "candle", .25, .2, .28, "#f0e8d8", {
		device: ["light", "switch"],
		z: .75,
		open: z
	}),
	christmastree: L("Christmas tree", "Kerstboom", "pine-tree", 1.2, 1.2, 2, "#2f5a38", {
		device: ["light", "switch"],
		open: z,
		find: "kerst"
	}),
	stairs: L("Straight stairs", "Rechte trap", "stairs", .9, 2.6, 2.5, "#b08a62", { find: "trappen" }),
	cornerstairs: L("Stairs with a turn", "Trap met kwartslag", "stairs-up", 1.9, 2.2, 2.5, "#b08a62", {
		mirror: V,
		find: "bordes kwart"
	}),
	spiral: L("Spiral stairs", "Wenteltrap", "rotate-360", 1.6, 1.6, 2.6, "#b08a62", {
		open: z,
		mirror: V,
		find: "spiltrap"
	}),
	ladder: L("Ladder", "Ladder", "ladder", .5, .9, 2.5, "#c49a6c", {
		open: z,
		find: "vlizotrap"
	}),
	railing: L("Railing", "Balustrade", "fence", 2, .06, .95, "#3a3c40", {
		open: z,
		find: "hek leuning"
	}),
	glassrailing: L("Glass railing", "Glazen balustrade", "border-outside", 2, .05, .95, "#3a3c40", { open: z }),
	column: L("Column", "Kolom", "pillar", .25, .25, 2.6, "#ece7de", { find: "pilaar" }),
	roundcolumn: L("Round column", "Ronde kolom", "pillar", .28, .28, 2.6, "#ece7de"),
	beam: L("Beam", "Balk", "minus-thick", 3, .2, .22, "#8a6a4a", {
		top: H,
		find: "plafondbalk"
	}),
	lowwall: L("Low wall", "Half muurtje", "wall", 1.5, .12, 1.1, "#ece7de"),
	glasswall: L("Glass partition", "Glazen scheidingswand", "border-all-variant", 2, .06, 2.4, "#2c2e33", {
		open: z,
		find: "stalen pui"
	}),
	ductbox: L("Shaft", "Koker", "cube-outline", .4, .4, 2.6, "#ece7de", { wall: R }),
	block: L("Block", "Blok", "cube-outline", 1, 1, 1, "#b9b4aa"),
	toybox: L("Toy box", "Speelgoedkist", "toy-brick-outline", .8, .45, .45, "#d9a24a", { wall: R }),
	changing: L("Changing table", "Commode met aankleedkussen", "baby-carriage", .9, .55, .92, "#f1efe9", {
		wall: R,
		find: "baby"
	}),
	treadmill: L("Treadmill", "Loopband", "run", .8, 1.8, 1.35, "#2f3136", { device: B }),
	exercisebike: L("Exercise bike", "Hometrainer", "bicycle", .5, 1.1, 1.2, "#2f3136", {
		device: B,
		open: z,
		find: "fiets fitness"
	}),
	weights: L("Weight bench", "Fitnessbank", "dumbbell", 1.3, 1.3, 1.1, "#2f3136", { open: z }),
	billiard: L("Pool table", "Pooltafel", "billiards-rack", 2.4, 1.35, .8, "#2f6a4a", { find: "biljart" }),
	dogbed: L("Dog bed", "Hondenmand", "dog-side", .85, .65, .2, "#a08a72"),
	cattree: L("Cat tree", "Krabpaal", "cat", .55, .5, 1.45, "#cbb594", { open: z }),
	tree: L("Tree", "Boom", "tree", 1.6, 1.6, 2.6, "#4a7244", { open: z }),
	conifer: L("Conifer", "Conifeer", "pine-tree", 1.2, 1.2, 3, "#3a5f3c", {
		open: z,
		find: "spar den"
	}),
	shrub: L("Shrub", "Struik", "sprout", .9, .9, .8, "#557a45", { open: z }),
	hedge: L("Hedge", "Heg", "grass", 3, .6, 1.2, "#3f6238"),
	flowerbed: L("Flower bed", "Bloemperk", "flower-poppy", 2, .8, .45, "#b8577a", {
		open: z,
		find: "bloemen border"
	}),
	planter: L("Planter", "Plantenbak", "pot-mix-outline", 1, .45, .75, "#6a6d72", { find: "bloembak" }),
	gardenset: L("Garden table with chairs", "Tuinset", "table-chair", 2, 2, .88, "#8f7a62", {
		open: z,
		find: "tuintafel"
	}),
	loungeset: L("Lounge sofa (garden)", "Loungebank (tuin)", "sofa-outline", 2.4, 1.7, .7, "#6d6a66", { mirror: V }),
	parasol: L("Parasol", "Parasol", "umbrella-beach-outline", 2.8, 2.8, 2.5, "#d8cdb8", { open: z }),
	lounger: L("Sun lounger", "Ligbed", "beach", .7, 1.95, .75, "#c9b79a", { open: z }),
	gardenbench: L("Garden bench", "Tuinbank", "bench-back", 1.5, .6, .85, "#8f7a62", {
		wall: R,
		open: z
	}),
	bbq: L("Barbecue", "Barbecue", "grill-outline", 1.1, .55, 1.1, "#26272a", {
		device: ["sensor", "switch"],
		find: "bbq"
	}),
	firepit: L("Fire pit", "Vuurschaal", "campfire", .8, .8, .35, "#3a3430", { device: B }),
	pool: L("Swimming pool", "Zwembad", "pool", 6, 3, .12, "#4fa8c4", {
		device: [
			"climate",
			"sensor",
			"switch"
		],
		open: z
	}),
	hottub: L("Hot tub", "Jacuzzi", "hot-tub", 2, 2, .9, "#7a5a42", {
		device: [
			"climate",
			"switch",
			"sensor"
		],
		find: "spa bubbelbad"
	}),
	pond: L("Pond", "Vijver", "waves", 2.4, 1.6, .06, "#4a7a86", { open: z }),
	trampoline: L("Trampoline", "Trampoline", "circle-outline", 3, 3, .85, "#2f3136", { open: z }),
	swing: L("Swing", "Schommel", "human-child", 2.4, 1.6, 2.1, "#b08a62", { open: z }),
	sandbox: L("Sandbox", "Zandbak", "bucket-outline", 1.5, 1.5, .25, "#d9c08c", { open: z }),
	shed: L("Shed", "Tuinhuis", "home-variant-outline", 3, 2.4, 2.4, "#8a6f55", { find: "schuur berging" }),
	greenhouse: L("Greenhouse", "Kas", "greenhouse", 2.4, 1.9, 2.2, "#9aa3a6", { open: z }),
	pergola: L("Pergola", "Overkapping", "home-roof", 4, 3, 2.5, "#4a4d52", {
		open: z,
		over: !0,
		find: "veranda terrasoverkapping"
	}),
	glassroof: L("Glass canopy", "Glazen overkapping", "home-roof", 3, 2.5, .4, "#ece6cf", {
		wall: R,
		open: z,
		over: !0,
		z: 2.1,
		find: "glasdak afdak luifel dak carport"
	}),
	glassveranda: L("Glass veranda on posts", "Glazen veranda met palen", "home-roof", 4, 3, 2.6, "#4a4d52", {
		wall: R,
		open: z,
		over: !0,
		find: "glasdak terrasoverkapping dak serre"
	}),
	fence: L("Fence", "Schutting", "fence", 3, .08, 1.8, "#8a6f55", { find: "omheining" }),
	lowfence: L("Low fence", "Laag hek", "fence", 2, .06, .9, "#e4e2dc", { open: z }),
	gate: L("Gate", "Poort", "gate", 1.1, .08, 1.8, "#6a5542", {
		device: [
			"cover",
			"binary_sensor",
			"lock"
		],
		find: "tuinpoort"
	}),
	bins: L("Bins", "Kliko's", "trash-can-outline", 1.2, .65, 1.05, "#4a4d52", {
		wall: R,
		device: B,
		find: "afval container"
	}),
	mower: L("Robot mower", "Robotmaaier", "robot-mower", .45, .6, .26, "#3a3c40", {
		device: ["lawn_mower", "vacuum"],
		open: z
	}),
	rainbarrel: L("Rain barrel", "Regenton", "barrel", .6, .6, .95, "#4f6a52", {
		device: ["sensor"],
		wall: R
	}),
	car: L("Car", "Auto", "car-side", 1.8, 4.3, 1.45, "#5f7386", { device: [
		"device_tracker",
		"sensor",
		"binary_sensor",
		"lock",
		"climate"
	] }),
	van: L("Van", "Bus / camper", "van-utility", 2, 5.4, 2.4, "#dcdedd", { find: "bestelbus" }),
	bicycle: L("Bicycle", "Fiets", "bike", .55, 1.8, 1.05, "#3f6a86", {
		device: B,
		open: z
	}),
	motorbike: L("Motorbike", "Motor / scooter", "motorbike", .7, 2, 1.1, "#8a2f2a", { open: z }),
	workbench: L("Workbench", "Werkbank", "tools", 1.8, .65, .9, "#a98560", { wall: R }),
	rackshelves: L("Storage rack", "Stellingkast", "bookshelf", 1.2, .45, 1.9, "#7d8286", {
		wall: R,
		open: z,
		find: "opbergrek magazijn"
	}),
	freezer: L("Chest freezer", "Vrieskist", "fridge-industrial-outline", 1.1, .65, .85, "#eceded", {
		device: B,
		wall: R
	})
}, $e = Object.fromEntries(Object.entries(W).filter(([, e]) => e.z).map(([e, t]) => [e, t.z])), et = .06, tt = .18, G = () => Math.random().toString(36).slice(2, 10), nt = (e, t = .01) => Math.round(e / t) * t, K = (e) => Math.round(e * 1e3) / 1e3, q = (e) => ({
	id: G(),
	name: e,
	height: 2.6,
	rooms: [],
	openings: [],
	lamps: [],
	items: [],
	roofs: []
}), rt = {
	wall: "brick",
	color: "#a98577",
	frame: "#2c2e33",
	door: "#2f4f49"
}, it = (e) => ({
	version: 1,
	north: 0,
	outside: { ...rt },
	floors: [q(e)]
}), at = (e) => !e?.floors?.some((e) => e.rooms.length), ot = {
	window: {
		en: "Window",
		nl: "Raam",
		icon: "mdi:window-closed-variant",
		width: 1.4,
		height: 1.3,
		sill: .9
	},
	door: {
		en: "Door",
		nl: "Deur",
		icon: "mdi:door",
		width: .9,
		height: 2.1,
		sill: 0
	},
	frontdoor: {
		en: "(Front) door with glass",
		nl: "(Voor)deur met glas",
		icon: "mdi:door-closed-lock",
		width: 1,
		height: 2.15,
		sill: 0
	},
	doubledoor: {
		en: "Double door",
		nl: "Dubbele deur",
		icon: "mdi:door-open",
		width: 1.6,
		height: 2.1,
		sill: 0
	},
	slidingdoor: {
		en: "Sliding door",
		nl: "Schuifdeur",
		icon: "mdi:door-sliding",
		width: .95,
		height: 2.1,
		sill: 0
	},
	french: {
		en: "French doors",
		nl: "Openslaande tuindeuren",
		icon: "mdi:door-sliding-open",
		width: 1.8,
		height: 2.2,
		sill: 0
	},
	gardendoor: {
		en: "Glass garden door (single)",
		nl: "Tuindeur / keukendeur (enkel)",
		icon: "mdi:door",
		width: .95,
		height: 2.15,
		sill: 0
	},
	glassdoor: {
		en: "Sliding glass door",
		nl: "Glazen pui / schuifpui",
		icon: "mdi:window-closed",
		width: 2.4,
		height: 2.2,
		sill: 0
	},
	gap: {
		en: "Open passage",
		nl: "Open doorgang",
		icon: "mdi:arch",
		width: 1.2,
		height: 2.2,
		sill: 0
	},
	garage: {
		en: "Garage door",
		nl: "Garagedeur",
		icon: "mdi:garage",
		width: 2.4,
		height: 2.1,
		sill: 0
	}
}, st = {
	shutter: {
		en: "Roller shutter",
		nl: "Rolluik",
		icon: "mdi:window-shutter",
		outside: !0,
		find: "rolluiken luik"
	},
	screen: {
		en: "Screen",
		nl: "Screen (doek buiten)",
		icon: "mdi:roller-shade",
		outside: !0,
		find: "zonwering ritsscreen"
	},
	awning: {
		en: "Awning",
		nl: "Zonnescherm",
		icon: "mdi:storefront-outline",
		outside: !0,
		find: "zonwering markies uitvalscherm"
	},
	curtain: {
		en: "Curtains",
		nl: "Gordijnen",
		icon: "mdi:curtains"
	},
	sheer: {
		en: "Net curtains",
		nl: "Vitrage",
		icon: "mdi:curtains-closed",
		find: "gordijn inbetween"
	},
	blind: {
		en: "Roller blind",
		nl: "Rolgordijn",
		icon: "mdi:roller-shade-closed",
		find: "verduistering"
	},
	pleated: {
		en: "Pleated blind",
		nl: "Plisségordijn",
		icon: "mdi:blinds-horizontal",
		find: "plisse duette vouwgordijn"
	},
	venetian: {
		en: "Venetian blind",
		nl: "Jaloezie",
		icon: "mdi:blinds",
		find: "lamellen luxaflex"
	},
	vertical: {
		en: "Vertical blind",
		nl: "Verticale lamellen",
		icon: "mdi:blinds-vertical",
		find: "lamelgordijn"
	}
}, ct = (e) => e === "window" || e === "glassdoor" || e === "french" || e === "gardendoor", lt = (e) => e === "window" || e === "french" || e === "gardendoor" || e === "frontdoor", ut = (e) => e === "door" || e === "frontdoor" || e === "doubledoor" || e === "slidingdoor", dt = (e) => ct(e.kind) ? [e.cover, e.cover2] : [], ft = (e, t) => ["cover", "cover2"].find((n) => e[n] && !!st[e[n].kind].outside === t), pt = (e, t) => {
	let n = Ot({
		...e,
		openings: [...e.openings, t]
	}), r = n.find((e) => e.opening === t);
	return r && n.find((e) => e !== r && e.run === r.run && Math.min(e.to, r.to) - Math.max(e.from, r.from) > .1 && Math.min(e.opening.sill + e.opening.height, t.sill + t.height) - Math.max(e.opening.sill, t.sill) > .1)?.opening;
};
function mt(e, t, n) {
	let r = ft(e, t) || (e.cover ? "cover2" : "cover");
	n ? e[r] = {
		...ft(e, t) ? e[r] : {},
		kind: n
	} : delete e[r];
}
var ht = {
	spot: {
		en: "Ceiling spot",
		nl: "Inbouwspot",
		icon: "mdi:light-recessed",
		z: -.02,
		beam: 120,
		lumen: 450,
		length: 0
	},
	ceiling: {
		en: "Ceiling lamp",
		nl: "Plafondlamp",
		icon: "mdi:ceiling-light",
		z: -.1,
		beam: 180,
		lumen: 1200,
		length: 0
	},
	pendant: {
		en: "Hanging lamp",
		nl: "Hanglamp",
		icon: "mdi:ceiling-light-outline",
		z: 1.7,
		beam: 150,
		lumen: 900,
		length: 0
	},
	wall: {
		en: "Wall lamp",
		nl: "Wandlamp",
		icon: "mdi:wall-sconce",
		z: 1.8,
		beam: 180,
		lumen: 500,
		length: 0
	},
	floor: {
		en: "Floor lamp",
		nl: "Staande lamp",
		icon: "mdi:floor-lamp",
		z: 1.55,
		beam: 360,
		lumen: 700,
		length: 0
	},
	table: {
		en: "Table lamp",
		nl: "Tafellamp",
		icon: "mdi:lamp",
		z: 1,
		beam: 360,
		lumen: 400,
		length: 0
	},
	strip: {
		en: "LED strip",
		nl: "Ledstrip",
		icon: "mdi:led-strip-variant",
		z: -.05,
		beam: 180,
		lumen: 1200,
		length: 2
	},
	chandelier: {
		en: "Chandelier",
		nl: "Kroonluchter",
		icon: "mdi:chandelier",
		z: 1.75,
		beam: 360,
		lumen: 1400,
		length: 0
	},
	track: {
		en: "Track with spots",
		nl: "Railverlichting",
		icon: "mdi:track-light",
		z: -.12,
		beam: 60,
		lumen: 1500,
		length: 1.8
	},
	tube: {
		en: "Tube light",
		nl: "Tl-balk",
		icon: "mdi:lightbulb-fluorescent-tube-outline",
		z: -.08,
		beam: 180,
		lumen: 2500,
		length: 1.5
	},
	updown: {
		en: "Wall lamp up and down",
		nl: "Up-downlight",
		icon: "mdi:wall-sconce-flat-variant",
		z: 1.7,
		beam: 60,
		lumen: 500,
		length: 0
	},
	bollard: {
		en: "Garden lamp",
		nl: "Tuinpaal",
		icon: "mdi:outdoor-lamp",
		z: .6,
		beam: 360,
		lumen: 300,
		length: 0
	},
	string: {
		en: "String lights",
		nl: "Lichtslinger",
		icon: "mdi:string-lights",
		z: 2.3,
		beam: 360,
		lumen: 350,
		length: 4
	},
	column: {
		en: "Column lamp (up to 6 bulbs)",
		nl: "Zuillamp (tot 6 lampen)",
		icon: "mdi:floor-lamp-torchiere-variant",
		z: 1.25,
		beam: 360,
		lumen: 1200,
		length: 0
	},
	gardenspot: {
		en: "Garden spot",
		nl: "Tuinspot",
		icon: "mdi:spotlight-beam",
		z: .2,
		beam: 50,
		lumen: 350,
		length: 0,
		tilt: 180
	}
};
function gt(e) {
	if (e.kind !== "column") return [e];
	let t = e.parts?.length ? e.parts : [""], n = .06, r = Math.max(e.z - n * 2, .1) / t.length;
	return t.map((i, a) => ({
		...e,
		z: e.z - n - r * (a + .5),
		lumen: e.lumen / t.length,
		entity: i || e.entity,
		parts: void 0
	}));
}
var _t = (e) => [...new Set([e.entity, ...e.kind === "column" && e.parts || []].filter((e) => !!e))], vt = (e, t) => e.z ?? (W[e.kind]?.top ? Math.max(t - e.h, 0) : $e[e.kind] ?? 0), yt = (e) => e === "strip" || e === "track" || e === "tube" || e === "string", bt = (e) => ![
	"ceiling",
	"string",
	"column"
].includes(e);
function xt(e) {
	if (e.tilt === void 0 || !bt(e.kind)) return;
	let t = (e.angle + (yt(e.kind) ? 90 : 0)) * Math.PI / 180, n = e.tilt * Math.PI / 180, r = Math.sin(n);
	return [
		Math.cos(t) * r,
		Math.sin(t) * r,
		-Math.cos(n)
	];
}
var St = (e) => e.beam >= 330 ? 120 : e.beam, Ct = {
	planks: {
		en: "Parquet, top to bottom",
		nl: "Parket, van boven naar onder",
		color: "#a2745a"
	},
	slate: {
		en: "Dark tiles",
		nl: "Donkere tegels",
		color: "#4b4c50"
	},
	wood: {
		en: "Wood",
		nl: "Hout",
		color: "#b59a7a"
	},
	tile: {
		en: "Tiles",
		nl: "Tegels",
		color: "#c4c4c1"
	},
	carpet: {
		en: "Carpet",
		nl: "Tapijt",
		color: "#a39c92"
	},
	concrete: {
		en: "Concrete",
		nl: "Beton",
		color: "#a9a8a4"
	},
	grass: {
		en: "Grass",
		nl: "Gras",
		color: "#84966f"
	},
	paving: {
		en: "Paving",
		nl: "Bestrating",
		color: "#a19a90"
	}
}, J = (e) => e.reduce((t, [n, r], i) => {
	let [a, o] = e[(i + 1) % e.length];
	return t + n * o - a * r;
}, 0) / 2;
function wt([e, t], n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function Tt(e) {
	let t = J(e);
	if (Math.abs(t) < 1e-6) return e[0] || [0, 0];
	let n = 0, r = 0;
	e.forEach(([t, i], a) => {
		let [o, s] = e[(a + 1) % e.length], c = t * s - o * i;
		n += (t + o) * c, r += (i + s) * c;
	});
	let i = [n / (6 * t), r / (6 * t)];
	return wt(i, e) ? i : [(e[0][0] + e[1][0] + e[2][0]) / 3, (e[0][1] + e[1][1] + e[2][1]) / 3];
}
function Et(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.rooms) {
		if (n.outdoor) continue;
		let e = Math.sign(J(n.points)) || 1;
		n.points.forEach((r, i) => {
			let a = n.points[(i + 1) % n.points.length], o = Math.hypot(a[0] - r[0], a[1] - r[1]);
			if (o < .02) return;
			let s = [(a[0] - r[0]) / o, (a[1] - r[1]) / o], c = -e;
			(s[0] < -1e-4 || Math.abs(s[0]) <= 1e-4 && s[1] < 0) && (s = [-s[0], -s[1]], c = -c);
			let l = -r[0] * s[1] + r[1] * s[0], u = [...t.values()].find((e) => Math.abs(e.dir[0] * s[1] - e.dir[1] * s[0]) < .004 && Math.abs(e.offset - l) < .03);
			u || t.set(`${t.size}`, u = {
				dir: s,
				offset: l,
				parts: []
			});
			let d = r[0] * u.dir[0] + r[1] * u.dir[1], f = a[0] * u.dir[0] + a[1] * u.dir[1];
			u.parts.push({
				from: Math.min(d, f),
				to: Math.max(d, f),
				side: c
			});
		});
	}
	let n = [];
	for (let { dir: e, offset: r, parts: i } of t.values()) {
		let t = [...new Set(i.flatMap((e) => [K(e.from), K(e.to)]))].sort((e, t) => e - t), a, o = () => {
			if (!a || a.to - a.from < .02) return;
			let t = (t) => [K(t * e[0] - r * e[1]), K(t * e[1] + r * e[0])];
			n.push({
				a: t(a.from),
				b: t(a.to),
				dir: e,
				length: a.to - a.from,
				exterior: a.exterior,
				out: [-e[1] * a.side, e[0] * a.side]
			});
		};
		for (let e = 0; e + 1 < t.length; e++) {
			let n = (t[e] + t[e + 1]) / 2, r = i.filter((e) => e.from - .005 < n && e.to + .005 > n);
			if (t[e + 1] - t[e] < .02) {
				a && r.length && (a.to = t[e + 1]);
				continue;
			}
			let s = new Set(r.map((e) => e.side)).size === 1, c = r[0]?.side ?? 1;
			r.length && a && a.to === t[e] && a.exterior === s && (!s || a.side === c) ? a.to = t[e + 1] : (o(), a = r.length ? {
				from: t[e],
				to: t[e + 1],
				exterior: s,
				side: c
			} : void 0);
		}
		o();
	}
	return n;
}
function Dt(e, [t, n], r = 0, i = .45) {
	let a;
	for (let o of e) {
		let e = (t - o.a[0]) * o.dir[0] + (n - o.a[1]) * o.dir[1], s = Math.min(r, o.length) / 2;
		if (e < -.3 || e > o.length + .3) continue;
		let c = Math.min(Math.max(e, s), o.length - s), l = o.a[0] + o.dir[0] * c, u = o.a[1] + o.dir[1] * c, d = Math.abs(-(t - o.a[0]) * o.dir[1] + (n - o.a[1]) * o.dir[0]);
		d <= i && (!a || d + Math.abs(e - c) * .5 < a.distance) && (a = {
			run: o,
			at: c,
			x: l,
			y: u,
			distance: d + Math.abs(e - c) * .5
		});
	}
	return a;
}
function Ot(e, t = Et(e)) {
	return e.openings.flatMap((e) => {
		let n = Dt(t, [e.x, e.y], e.width);
		if (!n) return [];
		let r = Math.min(e.width, n.run.length - .04) / 2;
		return [{
			opening: e,
			run: n.run,
			from: n.at - r,
			to: n.at + r,
			x: n.x,
			y: n.y
		}];
	});
}
function kt(e, t = et) {
	let n = Math.sign(J(e)) || 1, r = e.length;
	return e.map((i, a) => {
		let o = e[(a + r - 1) % r], s = e[(a + 1) % r], c = (e, t) => {
			let r = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1;
			return [-(t[1] - e[1]) / r * n, (t[0] - e[0]) / r * n];
		}, l = c(o, i), u = c(i, s), d = 1 + l[0] * u[0] + l[1] * u[1], f = t / Math.max(d, .3);
		return [i[0] + (l[0] + u[0]) * f, i[1] + (l[1] + u[1]) * f];
	});
}
function At(e) {
	let t = e.rooms.flatMap((e) => e.points);
	return t.length ? [
		Math.min(...t.map((e) => e[0])),
		Math.min(...t.map((e) => e[1])),
		Math.max(...t.map((e) => e[0])),
		Math.max(...t.map((e) => e[1]))
	] : [
		0,
		0,
		8,
		6
	];
}
function jt(e) {
	let [t, n, r, i] = At({ rooms: e.rooms.filter((e) => !e.outdoor) }), a = r - t >= i - n;
	return {
		id: G(),
		kind: "gable",
		x: K((t + r) / 2),
		y: K((n + i) / 2),
		w: K(a ? r - t : i - n),
		d: K(a ? i - n : r - t),
		angle: a ? 0 : 90,
		pitch: 40,
		color: "#5a5d64"
	};
}
function Mt(e, [t, n], r = .1, i) {
	let a = e.rooms.filter((e) => e.id !== i).flatMap((e) => e.points), o = (e, t) => {
		let n = nt(e, r), i = .12;
		for (let r of a) Math.abs(r[t] - e) < i && (i = Math.abs(r[t] - e), n = r[t]);
		return K(n);
	};
	return [o(t, 0), o(n, 1)];
}
var Nt = (e, t, n, r) => {
	let i = Math.hypot(r[0] - n[0], r[1] - n[1]) || 1, a = (r[0] - n[0]) / i, o = (r[1] - n[1]) / i, s = (e - n[0]) * a + (t - n[1]) * o;
	return s > -.05 && s < i + .05 && Math.abs(-(e - n[0]) * o + (t - n[1]) * a) < .1;
};
function Pt(e, t) {
	let n = (e) => wt([e.x, e.y], t.points);
	return {
		lamps: e.lamps.filter(n),
		items: e.items.filter(n),
		openings: e.openings.filter((e) => t.points.some((n, r) => Nt(e.x, e.y, n, t.points[(r + 1) % t.points.length])))
	};
}
function Ft(e, t, n, r, i) {
	let a = t.points[n], o = t.points[(n + 1) % t.points.length], s = [[...a], [...o]];
	for (let t of e.openings) Nt(t.x, t.y, ...s) && (t.x = K(t.x + r), t.y = K(t.y + i));
	for (let t of e.rooms) for (let e of t.points) Nt(e[0], e[1], ...s) && (e[0] = K(e[0] + r), e[1] = K(e[1] + i));
}
function It(e, t, n, r) {
	let [i, a] = t.points[n];
	for (let t of e.rooms) for (let e of t.points) Math.hypot(e[0] - i, e[1] - a) < .02 && (e[0] = K(r[0]), e[1] = K(r[1]));
}
function Lt(e) {
	let t = (t, n) => e ? n : t, n = (e, t, n, r, i, a, o = "#ece7de", s = !1) => ({
		id: G(),
		name: e,
		points: [
			[t, n],
			[t + r, n],
			[t + r, n + i],
			[t, n + i]
		],
		floor: a,
		wall: o,
		...s ? { outdoor: s } : {}
	}), r = (e, t, n, r = {}) => {
		let { width: i, height: a, sill: o } = ot[e];
		return {
			id: G(),
			kind: e,
			x: t,
			y: n,
			width: i,
			height: a,
			sill: o,
			...r
		};
	}, i = (e, t, n, r = {}) => {
		let { z: i, beam: a, lumen: o, length: s } = ht[e];
		return {
			id: G(),
			kind: e,
			x: t,
			y: n,
			z: i,
			beam: a,
			lumen: o,
			length: s,
			angle: 0,
			...r
		};
	}, a = (e, t, n, r = 0, i = {}) => {
		let { w: a, d: o, h: s, color: c } = W[e];
		return {
			id: G(),
			kind: e,
			x: t,
			y: n,
			w: a,
			d: o,
			h: s,
			color: c,
			angle: r,
			...i
		};
	}, o = {
		...q(t("Ground floor", "Begane grond")),
		rooms: [
			n(t("Living room", "Woonkamer"), 0, 0, 5.4, 4.6, "wood"),
			n(t("Kitchen", "Keuken"), 5.4, 0, 3.4, 4.6, "tile", "#e6e9e4"),
			n(t("Hall", "Hal"), 0, 4.6, 3.6, 2, "tile"),
			n(t("Toilet", "Toilet"), 3.6, 4.6, 1.4, 2, "tile", "#dfe7ea"),
			n(t("Office", "Werkkamer"), 5, 4.6, 3.8, 2, "wood", "#dde3dc"),
			n(t("Garden", "Tuin"), 0, -2.6, 8.8, 2.6, "grass", "#ece7de", !0)
		],
		openings: [
			r("glassdoor", 2.6, 0, {
				cover: { kind: "curtain" },
				cover2: { kind: "awning" }
			}),
			r("window", 7.1, 0, { cover: { kind: "shutter" } }),
			r("window", 0, 2.3, {
				width: 1.8,
				cover: { kind: "shutter" }
			}),
			r("gap", 5.4, 1.6, { width: 1.6 }),
			r("door", 1.4, 4.6, { open: !0 }),
			r("door", 4.3, 4.6),
			r("door", 6, 4.6),
			r("frontdoor", 1.2, 6.6, { flip: !0 }),
			r("window", 6.9, 6.6, { cover: { kind: "blind" } })
		],
		lamps: [
			...[
				1.2,
				2.7,
				4.2
			].flatMap((e) => [1.2, 3.4].map((t) => i("spot", e, t))),
			i("floor", .45, .5),
			i("pendant", 7, 2.7),
			i("strip", 7.1, 4.2, {
				length: 2.6,
				z: 1.45,
				beam: 180
			}),
			i("ceiling", 1.8, 5.6),
			i("spot", 4.3, 5.6),
			i("ceiling", 6.9, 5.6),
			i("wall", 4.4, -.2, { angle: 270 })
		],
		items: [
			a("rug", 2.5, 2.5),
			a("sofa", 2.5, 3.9, 180),
			a("coffee", 2.5, 2.6),
			a("armchair", 4.5, 2.6, 90),
			a("sideboard", 4, .35, 0, { w: 1.5 }),
			a("plant", .45, 4.1),
			a("airco", 3, 4.42, 180),
			a("table", 7, 2.7, 0, { w: 1.6 }),
			a("chair", 6.6, 2.05),
			a("chair", 7.4, 2.05),
			a("chair", 6.6, 3.35, 180),
			a("chair", 7.4, 3.35, 180),
			a("kitchen", 7.1, 4.2, 180, { w: 3 }),
			a("toilet", 4.3, 6.1, 180),
			a("table", 7.9, 5.9, 0, {
				w: 1.4,
				d: .7
			}),
			a("chair", 7.9, 5.3),
			a("cabinet", 5.4, 6.2, 180, { w: .6 }),
			a("tree", 7.8, -1.6),
			a("tree", .9, -1.8, 0, {
				w: 1.2,
				d: 1.2,
				h: 1.9
			})
		]
	};
	return o.roofs = [{
		id: G(),
		kind: "gable",
		x: 4.4,
		y: 3.3,
		w: 8.8,
		d: 6.6,
		angle: 0,
		pitch: 38,
		color: "#5a5d64",
		chimney: !0
	}], {
		version: 1,
		north: 0,
		outside: { ...rt },
		floors: [o]
	};
}
function Rt(e) {
	let t = e;
	if (t && Array.isArray(t.floors) && t.floors.length) return {
		version: 1,
		north: t.north || 0,
		...t.groups?.length ? { groups: t.groups } : {},
		...t.names === !1 ? { names: !1 } : {},
		...t.weather ? { weather: t.weather } : {},
		...t.start?.cut || t.start?.outside ? { start: t.start } : {},
		...t.buttons?.length ? { buttons: t.buttons } : {},
		outside: {
			...rt,
			...t.outside
		},
		floors: t.floors.map((e) => ({
			...q(""),
			...e,
			rooms: (e.rooms || []).filter((e) => e.points?.length > 2),
			openings: e.openings || [],
			lamps: e.lamps || [],
			items: e.items || [],
			roofs: e.roofs || []
		}))
	};
}
// src/family-news.ts
var Y = ["unavailable", "unknown"], X = (e, t) => t ? String(e[t]?.attributes.friendly_name || t) : "", zt = Object.fromEntries(Object.entries({
	error: "error failure fault alarm exception power_fail power_failure aborting program_interrupted blocked service actionrequired action_required",
	pause: "pause paused user_paused paused_program delay_paused smart_grid_pause rinse_hold hold stopping",
	wait: "delayedstart delayed_start delay_wait reserved reservation programmed waiting_to_start waiting_for_start delay_countdown smart_delay delay_wash scheduled_start appointing delay waiting scheduled",
	done: "finished finish complete completed done end ended end_of_cycle program_ended process_finished cycle_complete cycle_finished washing_complete drying_complete clean interrupted",
	off: "off power_off inactive not_running not_connected powered_off",
	idle: "idle ready standby stop stopped initial initializing ready_to_start none power_on on_idle setting force_stopped cancel cancelled sleep",
	run: "run start starting running ending in_use active working process_running program_running wash washing main_wash pre_wash prewash mainwash rinse rinsing spin spinning drain draining dry drying pre_drying timed_drying extra_dry anticrease anti_crease anti_wrinkle wrinkle_prevent wrinkle_care refreshing sanitizing hygiene soak soaking softening steam heating heat cooling cool_down detecting weight_sensing sensing filling cycle_filling cycle_rinsing cycle_spinning cycle_washing running_maincycle running_postcycle cleaning"
}).flatMap(([e, t]) => t.split(" ").map((t) => [t, e]))), Bt = (e) => String(e ?? "").trim().replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase().replace(/[\s.-]+/g, "_"), Vt = (e) => zt[Bt(e)];
function Ht(e, t, n) {
	let r = e?.entities?.[n]?.device_id;
	return [n, ...(r ? Object.entries(e.entities).filter(([e, n]) => n?.device_id === r && t[e]).map(([e]) => e) : []).filter((e) => e !== n)];
}
var Ut = (e, t) => `${e?.entities?.[t]?.translation_key || ""} ${t.split(".")[1] || ""}`.toLowerCase(), Z = (e) => e && !Y.includes(e.state) && e.state !== "" && Number.isFinite(Number(e.state)) ? Number(e.state) : void 0;
function Wt(e) {
	if (!e || Y.includes(e.state)) return;
	if (e.attributes.device_class === "timestamp") {
		let t = Date.parse(e.state);
		return Number.isFinite(t) ? Math.max(0, (t - Date.now()) / 6e4) : void 0;
	}
	let t = /^(\d+):([0-5]?\d)(?::([0-5]?\d))?$/.exec(e.state.trim());
	if (t) return Number(t[1]) * 60 + Number(t[2]) + (t[3] ? Number(t[3]) / 60 : 0);
	let n = Z(e);
	if (n === void 0) return;
	let r = String(e.attributes.unit_of_measurement || "min").toLowerCase();
	return n * (/^(s|sec|seconds?)$/.test(r) ? 1 / 60 : /^(h|hr|hours?)$/.test(r) ? 60 : 1);
}
var Gt = [
	"detecting",
	"unknown",
	"none",
	"",
	"off",
	"idle"
];
function Kt(e, t, n) {
	if (!n || !e[n]) return {
		stage: "off",
		ids: n ? [n] : []
	};
	let r = Ht(t, e, n), i = (e) => Ut(t, e), a = (e, t = ["sensor"]) => r.find((n) => t.includes(n.split(".")[0]) && e.test(i(n))), o = (t) => !!t && Z(e[t]) === void 0 && !Y.includes(e[t].state), s = [a(/(^|_|\s)(state|status|operation_state|operating_state|machine_state|run_state|appliance_state|toestand)(\s|$)/), n].find((e) => e && o(e) && [
		"sensor",
		"binary_sensor",
		"switch",
		"input_boolean"
	].includes(e.split(".")[0])), c = a(/running|in_use|active|draait|bezig/, ["binary_sensor"]), l = r.find((t) => t.startsWith("sensor.") && (e[t].attributes.device_class === "power" || ["W", "kW"].includes(e[t].attributes.unit_of_measurement))), u = "off", d = s ? e[s].state : void 0, f = s?.split(".")[0];
	s && f === "sensor" ? u = Vt(d) || (d === "unknown" || d === "detecting" ? e[c || ""]?.state === "on" ? "run" : "off" : "idle") : s && f === "binary_sensor" && (u = d === "on" ? "run" : "off"), (!s || f === "switch" || f === "binary_sensor" && !c && u === "off") && l ? u = (Z(e[l]) ?? 0) * (e[l].attributes.unit_of_measurement === "kW" ? 1e3 : 1) > 5 ? "run" : e[n]?.state === "on" ? "idle" : "off" : s && f === "switch" && (u = d === "on" ? "idle" : "off"), u === "off" && c && e[c]?.state === "on" && (u = "run");
	let ee = Wt(e[a(/time_remaining|remaining|time_left|remain|resterend|tijd_over|finish|end_time|klaar/) || ""]), te = Z(e[a(/progress|voortgang/) || ""]), p = (t) => {
		let n = t ? e[t].state : "";
		return t && !Gt.includes(Bt(n)) && Z(e[t]) === void 0 ? n : void 0;
	};
	return {
		stage: u,
		ids: r,
		status: s,
		left: u === "run" || u === "pause" || u === "wait" ? ee : void 0,
		progress: u === "run" || u === "pause" ? te : u === "done" ? 100 : void 0,
		program: p(a(/(^|_|\s)(program|programme|current_program|active_program|selected_program|programma|cycle_program)(\s|$)/, ["sensor", "select"])),
		phase: p(a(/phase|fase/))
	};
}
var qt = [
	"washer",
	"dryer",
	"dishwasher"
], Jt = {
	carbon_dioxide: "co2",
	pm25: "pm25",
	pm10: "pm10",
	volatile_organic_compounds: "voc",
	volatile_organic_compounds_parts: "voc",
	humidity: "humidity",
	aqi: "aqi"
};
function Yt(e) {
	if (!e || !e.entity_id.startsWith("sensor.")) return;
	let t = Jt[e.attributes.device_class];
	if (t) return t;
	let n = e.entity_id.split(".")[1];
	return /(^|_)co2($|_)|carbon_dioxide|koolstofdioxide/.test(n) ? "co2" : /pm2_?5|pm25|fijnstof/.test(n) ? "pm25" : /pm10/.test(n) ? "pm10" : /(^|_)t?voc($|_)/.test(n) ? "voc" : /(^|_)aqi($|_)|air_quality_index/.test(n) ? "aqi" : void 0;
}
function Xt(e, t) {
	return e === "co2" ? [1e3, 1400] : e === "pm25" ? [15, 35] : e === "pm10" ? [45, 100] : e === "aqi" ? [100, 150] : e === "humidity" ? [70, 80] : t === "ppb" ? [500, 1e3] : /mg/.test(t) ? [.5, 1.5] : /µg|ug/.test(t) ? [500, 1500] : [150, 250];
}
function Zt(e, t) {
	let n = e[t], r = Yt(n);
	if (!n || !r || Y.includes(n.state)) return;
	let i = Number(n.state);
	if (!Number.isFinite(i)) return;
	let a = String(n.attributes.unit_of_measurement || ""), [o, s] = Xt(r, a);
	return r === "humidity" && i < 30 ? {
		entity: t,
		kind: r,
		value: i,
		unit: a,
		level: 1,
		low: !0
	} : {
		entity: t,
		kind: r,
		value: i,
		unit: a,
		level: i >= s ? 2 : +(i >= o)
	};
}
function Qt(e, t = []) {
	let n = t.map((t) => Zt(e, t)).filter((e) => !!e), r = [
		"co2",
		"pm25",
		"pm10",
		"voc",
		"aqi",
		"humidity"
	], i = [...n].sort((e, t) => t.level - e.level || r.indexOf(e.kind) - r.indexOf(t.kind))[0];
	return {
		level: i?.level ?? 0,
		readings: n,
		worst: i?.level ? i : void 0
	};
}
function $t(e, t) {
	let n = `${Math.round(e.value * 10) / 10}${e.unit ? e.kind === "humidity" ? "%" : ` ${e.unit}` : ""}`;
	switch (e.kind) {
		case "co2": return {
			name: "CO₂",
			value: n,
			advice: e.level === 2 ? t("Too much CO₂: open a window now", "Te veel CO₂: zet nu een raam open") : t("Ventilate: open a window or turn up the ventilation", "Ventileren: zet een raam open of de ventilatie hoger")
		};
		case "pm25":
		case "pm10": return {
			name: e.kind === "pm25" ? t("Fine dust", "Fijnstof") : "PM10",
			value: n,
			advice: t("Fine dust: turn on the air purifier, and only air out when it is clean outside", "Fijnstof: zet de luchtreiniger aan en lucht alleen als het buiten schoon is")
		};
		case "voc": return {
			name: "VOC",
			value: n,
			advice: t("Ventilate: fumes from cooking, cleaning or paint", "Ventileren: dampen van koken, schoonmaken of verf")
		};
		case "aqi": return {
			name: t("Air quality", "Luchtkwaliteit"),
			value: n,
			advice: t("Ventilate, or turn on the air purifier", "Ventileren of de luchtreiniger aanzetten")
		};
		default: return {
			name: t("Humidity", "Vochtigheid"),
			value: n,
			advice: e.low ? t("Very dry: a humidifier, or heat a bit less", "Erg droog: luchtbevochtiger, of iets minder stoken") : t("Too humid: ventilate or turn on the extractor", "Te vochtig: ventileren of de afzuiging aan")
		};
	}
}
var en = (e, t) => e.area && t?.areas?.[e.area]?.name || e.name, tn = (e) => `${Math.floor(e / 60)}:${String(Math.round(e % 60)).padStart(2, "0")}`, nn = {
	washer: [
		"Washing machine",
		"Wasmachine",
		"mdi:washing-machine"
	],
	dryer: [
		"Dryer",
		"Droger",
		"mdi:tumble-dryer"
	],
	dishwasher: [
		"Dishwasher",
		"Vaatwasser",
		"mdi:dishwasher"
	]
};
function rn(e, t, n, r, i = "/family-home") {
	let a = [];
	for (let e of Object.values(t)) e?.entity_id.startsWith("alarm_control_panel.") && (e.state === "triggered" ? a.push({
		key: e.entity_id,
		icon: "mdi:alarm-light",
		text: r("Alarm!", "Alarm!"),
		detail: X(t, e.entity_id),
		tone: "bad",
		entity: e.entity_id
	}) : e.state === "pending" ? a.push({
		key: e.entity_id,
		icon: "mdi:shield-alert",
		text: r("Switch off the alarm", "Schakel het alarm uit"),
		tone: "bad",
		entity: e.entity_id
	}) : e.state.startsWith("armed_") && a.push({
		key: e.entity_id,
		icon: "mdi:shield-lock",
		text: r("Alarm is on", "Alarm staat aan"),
		detail: {
			armed_away: r("Away", "Weg"),
			armed_home: r("Home", "Thuis"),
			armed_night: r("Night", "Nacht"),
			armed_vacation: r("Vacation", "Vakantie")
		}[e.state],
		tone: "info",
		entity: e.entity_id
	}));
	for (let o of e?.floors || []) {
		for (let e of o.items) {
			let o = nn[e.kind];
			if (!o || !e.entity) continue;
			let s = Kt(t, n, e.entity), c = e.name || r(o[0], o[1]);
			s.stage === "run" ? a.push({
				key: e.id,
				icon: o[2],
				text: s.left === void 0 ? r(`${c} is running`, `${c} draait`) : r(`${c}: ${tn(s.left)} to go`, `${c}: nog ${tn(s.left)}`),
				detail: [s.program, s.phase].filter(Boolean).join(" · ") || void 0,
				tone: "run",
				path: i
			}) : s.stage === "pause" ? a.push({
				key: e.id,
				icon: o[2],
				text: r(`${c} paused`, `${c} gepauzeerd`),
				detail: s.program,
				tone: "warn",
				path: i
			}) : s.stage === "done" ? a.push({
				key: e.id,
				icon: o[2],
				text: r(`${c} is done`, `${c} is klaar`),
				detail: e.kind === "dishwasher" ? r("Can be emptied", "Kan uitgeruimd worden") : r("Take out the laundry", "Haal de was eruit"),
				tone: "done",
				path: i
			}) : s.stage === "error" && a.push({
				key: e.id,
				icon: o[2],
				text: r(`${c}: fault`, `${c}: storing`),
				tone: "bad",
				path: i
			});
		}
		for (let e of o.rooms) {
			let o = Qt(t, e.air);
			if (!o.worst) continue;
			let s = $t(o.worst, r);
			a.push({
				key: e.id,
				icon: o.worst.kind === "humidity" ? "mdi:water-percent-alert" : "mdi:air-filter",
				text: `${en(e, n)}: ${s.name} ${s.value}`,
				detail: s.advice,
				tone: o.level === 2 ? "bad" : "warn",
				path: i
			});
		}
	}
	let o = {
		bad: 0,
		warn: 1,
		run: 2,
		done: 3,
		info: 4
	};
	return a.sort((e, t) => o[e.tone] - o[t.tone]);
}
function an(e, t, n, r = !1, i = "/family-organizer") {
	let a = [], o = Object.values(e).filter((e) => !!e), s = o.find((e) => Array.isArray(e.attributes.events) && "next_event" in e.attributes), c = o.find((e) => Array.isArray(e.attributes.tasks) && e.entity_id.startsWith("sensor.")), l = (e) => new Date(e).toLocaleTimeString(n, {
		hour: r ? "numeric" : "2-digit",
		minute: "2-digit",
		...r ? { hour12: !0 } : { hourCycle: "h23" }
	});
	if (s) {
		let e = Date.now(), n = s.attributes.events, r = n.filter((t) => !t.all_day && Date.parse(t.start) <= e && Date.parse(t.end) > e), o = n.filter((t) => !t.all_day && Date.parse(t.start) > e).sort((e, t) => e.start.localeCompare(t.start)), c = n.filter((e) => e.all_day);
		for (let e of r.slice(0, 1)) a.push({
			key: `now-${e.id || e.title}`,
			icon: "mdi:calendar-clock",
			text: t(`Now: ${e.title}`, `Nu: ${e.title}`),
			detail: t(`until ${l(e.end)}`, `tot ${l(e.end)}`) + (e.people?.length ? ` · ${e.people.join(", ")}` : ""),
			tone: "run",
			path: i
		});
		for (let n of o.slice(0, r.length ? 1 : 2)) {
			let r = Math.round((Date.parse(n.start) - e) / 6e4);
			a.push({
				key: `next-${n.id || n.title}-${n.start}`,
				icon: "mdi:calendar-month",
				text: `${l(n.start)} ${n.title}`,
				detail: [
					r < 60 ? t(`in ${r} min`, `over ${r} min`) : "",
					n.people?.join(", "),
					n.location
				].filter(Boolean).join(" · ") || void 0,
				tone: r <= 15 ? "warn" : "info",
				path: i
			});
		}
		c.length && !r.length && !o.length && a.push({
			key: "whole",
			icon: "mdi:calendar-today",
			text: c[0].title,
			detail: c.length > 1 ? t(`and ${c.length - 1} more today`, `en nog ${c.length - 1} vandaag`) : t("Today", "Vandaag"),
			tone: "info",
			path: i
		}), n.length || a.push({
			key: "free",
			icon: "mdi:calendar-check",
			text: t("Nothing planned today", "Vandaag niets gepland"),
			tone: "info",
			path: i
		});
	}
	if (c) {
		let e = c.attributes.tasks.filter((e) => !e.done);
		e.length && a.push({
			key: "tasks",
			icon: "mdi:checkbox-marked-circle-outline",
			text: e.length === 1 ? e[0].title : t(`${e.length} tasks to do`, `${e.length} taken te doen`),
			detail: e.length === 1 ? e[0].people?.join(", ") : e.slice(0, 3).map((e) => e.title).join(", "),
			tone: "info",
			path: i
		});
	}
	return a;
}
var on = {
	"clear-night": [
		"Clear",
		"Helder",
		"mdi:weather-night"
	],
	cloudy: [
		"Cloudy",
		"Bewolkt",
		"mdi:weather-cloudy"
	],
	exceptional: [
		"Exceptional",
		"Uitzonderlijk",
		"mdi:alert-circle-outline"
	],
	fog: [
		"Fog",
		"Mist",
		"mdi:weather-fog"
	],
	hail: [
		"Hail",
		"Hagel",
		"mdi:weather-hail"
	],
	lightning: [
		"Thunder",
		"Onweer",
		"mdi:weather-lightning"
	],
	"lightning-rainy": [
		"Thunderstorm",
		"Onweersbui",
		"mdi:weather-lightning-rainy"
	],
	partlycloudy: [
		"Partly cloudy",
		"Half bewolkt",
		"mdi:weather-partly-cloudy"
	],
	pouring: [
		"Pouring",
		"Stortregen",
		"mdi:weather-pouring"
	],
	rainy: [
		"Rainy",
		"Regenachtig",
		"mdi:weather-rainy"
	],
	snowy: [
		"Snow",
		"Sneeuw",
		"mdi:weather-snowy"
	],
	"snowy-rainy": [
		"Sleet",
		"Natte sneeuw",
		"mdi:weather-snowy-rainy"
	],
	sunny: [
		"Sunny",
		"Zonnig",
		"mdi:weather-sunny"
	],
	windy: [
		"Windy",
		"Winderig",
		"mdi:weather-windy"
	],
	"windy-variant": [
		"Windy",
		"Winderig",
		"mdi:weather-windy-variant"
	]
}, sn = [
	"door",
	"window",
	"opening",
	"garage_door"
];
function cn(e, t, n, r = [], i = []) {
	let a = [], o = Object.values(e).filter((e) => !!e && !Y.includes(e.state)), s = (e) => {
		let n = t?.entities?.[e];
		return !n?.hidden && !n?.entity_category;
	}, c = o.find((e) => e.entity_id.startsWith("weather.") && s(e.entity_id));
	if (c) {
		let [e, t, r] = on[c.state] || [
			c.state,
			c.state,
			"mdi:weather-partly-cloudy"
		], i = Number(c.attributes.temperature), o = c.attributes.humidity;
		a.push({
			key: "weather",
			icon: r,
			text: Number.isFinite(i) ? `${Math.round(i)}${String(c.attributes.temperature_unit || "°").replace("C", "").replace("F", "")}` : n(e, t),
			detail: [Number.isFinite(i) ? n(e, t) : "", o === void 0 ? "" : `${o}%`].filter(Boolean).join(" · "),
			tone: "info",
			entity: c.entity_id
		});
	}
	let l = o.filter((e) => e.entity_id.startsWith("binary_sensor.") && sn.includes(e.attributes.device_class) && s(e.entity_id)), u = l.filter((e) => e.state === "on");
	l.length && a.push({
		key: "openings",
		icon: u.length ? "mdi:door-open" : "mdi:door-closed-lock",
		text: u.length ? u.length === 1 ? n(`${X(e, u[0].entity_id)} is open`, `${X(e, u[0].entity_id)} staat open`) : n(`${u.length} open`, `${u.length} open`) : n("All doors closed", "Alle deuren gesloten"),
		detail: u.length > 1 ? u.slice(0, 3).map((t) => X(e, t.entity_id)).join(", ") : void 0,
		tone: u.length ? "warn" : "info",
		list: u.map((t) => ({
			entity: t.entity_id,
			name: X(e, t.entity_id)
		}))
	});
	let d = o.filter((e) => e.entity_id.startsWith("climate.") && s(e.entity_id)), f = (r.length ? r : d.map((e) => e.entity_id)).map((t) => {
		let n = e[t];
		return Number(t.startsWith("climate.") ? n?.attributes.current_temperature : n?.state);
	}).filter(Number.isFinite);
	if (f.length && a.push({
		key: "inside",
		icon: "mdi:home-thermometer-outline",
		text: n(`${(f.reduce((e, t) => e + t, 0) / f.length).toFixed(1)}° inside`, `${(f.reduce((e, t) => e + t, 0) / f.length).toFixed(1).replace(".", ",")}° binnen`),
		tone: "info"
	}), i.length) a.push({
		key: "air",
		icon: "mdi:air-filter",
		text: i[0].text,
		detail: i[0].detail,
		tone: i[0].tone,
		list: []
	});
	else {
		let t = d.filter((e) => e.state !== "off"), r = t.filter((e) => e.attributes.hvac_action === "cooling" || e.state === "cool").length, i = t.filter((e) => ["heating", "preheating"].includes(e.attributes.hvac_action) || e.state === "heat" && !e.attributes.hvac_action).length;
		d.length && a.push({
			key: "climate",
			icon: r ? "mdi:snowflake" : i ? "mdi:fire" : "mdi:thermostat",
			text: t.length ? n(`${t.length} on`, `${t.length} aan`) : n("Climate off", "Klimaat uit"),
			detail: [i ? n(`${i} heating`, `${i} verwarmt`) : "", r ? n(`${r} cooling`, `${r} koelt`) : ""].filter(Boolean).join(" · ") || void 0,
			tone: "info",
			list: t.map((t) => ({
				entity: t.entity_id,
				name: X(e, t.entity_id),
				value: t.attributes.current_temperature === void 0 ? t.state : `${t.attributes.current_temperature}°`
			}))
		});
	}
	return a;
}
// src/devices.ts
var Q = ["unavailable", "unknown"], ln = (e, t) => t ? String(e[t]?.attributes.friendly_name || t) : "", un = (e, t) => !!t && (!e[t] || Q.includes(e[t].state));
function dn(e) {
	let t = Math.min(Math.max(e, 1500), 9e3) / 100;
	return fn([
		t <= 66 ? 255 : 329.7 * (t - 60) ** -.1332,
		t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.1 * (t - 60) ** -.0755,
		t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305.04
	].map((e) => Math.min(Math.max(e, 0), 255) / 255), .62);
}
function fn(e, t = .12) {
	let n = e.map((e) => e ** 2.2 * (1 - t) + t), r = n[0] * .3 + n[1] * .55 + n[2] * .15;
	return n.map((e) => e / Math.max(r, .25));
}
function pn(e, t) {
	let n = t.entity ? e[t.entity] : void 0, r = n?.attributes || {}, i = dn(2800);
	if (n?.state !== "on") return {
		level: 0,
		color: i
	};
	let a = typeof r.brightness == "number" ? Math.max(r.brightness / 255, .03) : 1, o = r.color_mode === "color_temp" || r.color_mode === "white" || !Array.isArray(r.rgb_color), s = r.color_temp_kelvin || (r.color_temp ? 1e6 / r.color_temp : 2800);
	return {
		level: a,
		color: o ? dn(s) : fn(r.rgb_color.slice(0, 3).map((e) => e / 255))
	};
}
function mn(e, t, n = !1) {
	let r = t ? e[t] : void 0;
	if (!r || Q.includes(r.state)) return 0;
	let i = r.attributes.current_position, a = typeof i == "number" ? 1 - Math.min(Math.max(i, 0), 100) / 100 : +(r.state === "closed" || r.state === "closing");
	return n ? 1 - a : a;
}
var hn = (e, t, n = 0) => {
	let r = dt(t)[n];
	return r ? mn(e, r.entity, r.invert) : 0;
};
function gn(e, t) {
	return t.kind === "gap" ? 1 : t.entity ? t.entity.startsWith("cover.") ? e[t.entity] ? 1 - mn(e, t.entity) : 0 : +!![
		"on",
		"open",
		"opening"
	].includes(e[t.entity]?.state || "") : +!!t.open;
}
var _n = (e, t) => !!t.entity && ![
	"off",
	"standby",
	"idle",
	"closed",
	"locked",
	"not_home",
	...Q
].includes(e[t.entity]?.state || "off");
function vn(e, t) {
	let n = t ? e[t] : void 0;
	if (!n || n.state === "off" || Q.includes(n.state)) return;
	let r = n.attributes, i = n.entity_id.split(".")[0];
	if (i === "fan") return n.state === "on" ? "fan" : void 0;
	if (i === "water_heater") return "heat";
	if (i !== "climate") return n.state === "on" ? "heat" : void 0;
	if (r.hvac_action) return {
		heating: "heat",
		preheating: "heat",
		cooling: "cool",
		drying: "dry",
		fan: "fan"
	}[r.hvac_action];
	let a = {
		heat: "heat",
		cool: "cool",
		dry: "dry",
		fan_only: "fan"
	}[n.state];
	if (a) return a;
	let o = Number(r.current_temperature), s = Number(r.target_temp_low ?? r.temperature), c = Number(r.target_temp_high ?? r.temperature);
	return o < s - .2 ? "heat" : o > c + .2 ? "cool" : void 0;
}
function yn(e) {
	let t = e["sun.sun"]?.attributes;
	return typeof t?.elevation == "number" ? {
		elevation: t.elevation,
		azimuth: Number(t.azimuth) || 180
	} : {
		elevation: 35,
		azimuth: 150
	};
}
var bn = (e) => [
	"light",
	"switch",
	"input_boolean",
	"fan"
].includes(e.split(".")[0]), xn = [
	{
		id: "away",
		bit: 2,
		icon: "mdi:shield-lock",
		en: "Away",
		nl: "Weg"
	},
	{
		id: "home",
		bit: 1,
		icon: "mdi:shield-home",
		en: "Home",
		nl: "Thuis"
	},
	{
		id: "night",
		bit: 4,
		icon: "mdi:shield-moon",
		en: "Night",
		nl: "Nacht"
	},
	{
		id: "vacation",
		bit: 32,
		icon: "mdi:shield-airplane",
		en: "Vacation",
		nl: "Vakantie"
	},
	{
		id: "custom",
		bit: 16,
		icon: "mdi:shield-half-full",
		en: "Custom",
		nl: "Aangepast"
	}
], Sn = (e) => xn.filter((t) => (Number(e?.attributes.supported_features) || 0) & t.bit), $ = (e) => xn.find((t) => e?.replace(/^arm(ed)?_/, "").replace("_bypass", "") === t.id);
function Cn(e) {
	return !e || ["unavailable", "unknown"].includes(e.state) ? "gone" : e.state === "triggered" ? "alarm" : e.state === "arming" || e.state === "pending" ? "busy" : e.state === "disarmed" ? "off" : "on";
}
var wn = (e) => ({
	off: "mdi:shield-off-outline",
	on: $(e?.state)?.icon || "mdi:shield-lock",
	busy: "mdi:shield-alert-outline",
	alarm: "mdi:alarm-light",
	gone: "mdi:shield-home-outline"
})[Cn(e)];
function Tn(e, t) {
	let n = e?.attributes || {};
	return t === "disarm" ? !!n.code_format : !!n.code_arm_required;
}
function En(e, t) {
	return Object.entries(e).filter(([, e]) => e.enabled !== !1).map(([e, n]) => ({
		id: e,
		name: ln(t, e),
		type: n.type,
		open: [
			"on",
			"open",
			"unlocked"
		].includes(t[e]?.state || ""),
		gone: un(t, e),
		modes: n.modes || [],
		always: !!n.always_on
	})).sort((e, t) => Number(t.gone) - Number(e.gone) || Number(t.open) - Number(e.open) || e.name.localeCompare(t.name));
}
function Dn(e = []) {
	let t = [], n = "";
	for (let { s: r, a: i, lc: a, lu: o } of e) {
		if (r === n || [
			"unavailable",
			"unknown",
			"arming",
			""
		].includes(r)) continue;
		let e = !n;
		n = r, e && r === "disarmed" || t.push({
			at: (a ?? o ?? 0) * 1e3,
			state: r,
			by: i?.changed_by || void 0,
			sensors: Object.keys(i?.open_sensors || {})
		});
	}
	return t.reverse();
}
var On = class {
	constructor(e) {
		this.found = "searching", this.sensors = {}, this.busy = !1, this.total = 0, this.stops = [], this.request = 0, this.timer = 0, this.again = 0, this.seen = "", this.run = 0, this.lost = !1, this.changed = e;
	}
	get state() {
		return this.entity ? this.hass?.states[this.entity] : void 0;
	}
	update(e) {
		let t = !this.hass;
		this.hass = e, t && this.start();
		let n = this.state?.state || "";
		if (this.found === "yes") {
			if (!n || n === "unavailable") this.lost = !0;
			else if (this.lost) {
				this.lost = !1, this.start();
				return;
			}
		}
		n !== this.seen && (this.seen = n, ["arming", "pending"].includes(n) ? this.countdown() : this.until = void 0, this.busy && this.done());
	}
	async start() {
		let e = ++this.run, t = this.hass;
		if (this.halt(), t) {
			try {
				let n = await t.callWS({ type: "alarmo/entities" });
				if (e !== this.run) return;
				let r = n.find((e) => e.area_id === 0) || n[0];
				if (!r) throw Error("no alarm yet");
				this.entity = r.entity_id, this.area = r.area_id === 0 ? null : String(r.area_id), this.found = "yes", this.seen = "", await this.readSensors();
				let i = async (n, r) => {
					let i = await t.connection?.subscribeMessage(r, { type: n });
					i && (e === this.run ? this.stops.push(i) : i());
				};
				await i("alarmo_updated", (e) => this.told(e?.data)), await i("alarmo_config_updated", () => void this.readSensors()), e === this.run && this.update(this.hass);
			} catch (t) {
				if (e !== this.run) return;
				this.found = t?.code === "unknown_command" ? "no" : "wait", this.again = window.setTimeout(() => void this.start(), this.found === "no" ? 6e4 : 1e4);
			}
			this.changed();
		}
	}
	stop() {
		this.run++, this.halt(), this.hass = void 0, this.busy = !1;
	}
	halt() {
		clearTimeout(this.again), clearTimeout(this.timer);
		for (let e of this.stops) e();
		this.stops = [];
	}
	async readSensors() {
		try {
			this.sensors = await this.hass.callWS({ type: "alarmo/sensors" }), this.changed();
		} catch {}
	}
	async countdown() {
		try {
			let { delay: e, remaining: t } = await this.hass.callWS({
				type: "alarmo/countdown",
				entity_id: this.entity
			});
			this.until = t > 0 ? Date.now() + t * 1e3 : void 0, this.total = e || t, this.changed();
		} catch {}
	}
	told(e) {
		if (!e || (e.area_id ?? null) !== this.area) return;
		let t = !!e.context_id && e.context_id === this.request;
		if (e.event === "failed_to_arm") this.refuse({
			why: "open",
			mode: $(e.command)?.id,
			sensors: Object.keys(e.open_sensors || {})
		});
		else if (t) e.event === "invalid_code_provided" || e.event === "no_code_provided" ? this.refuse({
			why: "code",
			sensors: []
		}) : e.event === "command_not_allowed" ? this.refuse({
			why: "busy",
			sensors: []
		}) : (e.event === "arm" || e.event === "disarm") && this.done();
		else return;
	}
	refuse(e) {
		clearTimeout(this.timer), this.busy = !1, this.refusal = e, this.changed();
	}
	done() {
		clearTimeout(this.timer), this.busy = !1, this.refusal = void 0, this.changed();
	}
	clear() {
		this.refusal = void 0, this.changed();
	}
	async ask(e, t) {
		let n = this.request = Math.floor(Math.random() * 2 ** 30) + 1;
		this.busy = !0, this.refusal = void 0, clearTimeout(this.timer), this.changed(), this.timer = window.setTimeout(() => {
			this.busy && n === this.request && this.refuse({
				why: "silent",
				sensors: []
			});
		}, 8e3);
		try {
			await this.hass.callService("alarmo", e, {
				entity_id: this.entity,
				...e === "skip_delay" ? {} : { context_id: n },
				...t
			});
		} catch {
			n === this.request && this.refuse({
				why: "failed",
				sensors: []
			});
		}
	}
	arm(e, t = "", n = !1) {
		return this.ask("arm", {
			mode: e,
			...t ? { code: t } : {},
			...n ? { force: n } : {}
		});
	}
	disarm(e = "") {
		return this.ask("disarm", e ? { code: e } : {});
	}
	now() {
		return this.state?.state === "arming" ? this.ask("skip_delay", {}) : Promise.resolve();
	}
}, kn = [
	0,
	15,
	30,
	60,
	120
], An = (e) => e.filter((e) => !e.verdict).sort((e, t) => Number(t.alarm) - Number(e.alarm) || e.at - t.at);
function jn(e, t) {
	if (!e?.on) return "off";
	if (!e.sources?.length) return "empty";
	let n = Cn(t), r = $(t?.state) || $(t?.attributes.arm_mode);
	return n === "off" || n === "gone" || t?.state === "arming" || !r ? "ready" : !e.modes || e.modes.includes(r.id) ? "on" : "rest";
}
function Mn(e, t) {
	return un(e, t.entity) ? "gone" : t.cameras.length && t.cameras.every((t) => t.detect && e[t.detect]?.state === "off") ? "detect" : void 0;
}
var Nn = (e, t = Date.now()) => e.find((e) => e.alarm && !e.verdict && t / 1e3 - e.until < 3600)?.name || "";
// \0@oxc-project+runtime@0.156.0/helpers/esm/decorate.js
function Pn(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/controls.ts
var Fn = o`
  :host { display:block; position:relative; color:var(--text); font:14px/1.45 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; }
  * { box-sizing:border-box; }
  h2,h3,p { margin:0; }
  ha-icon { --mdc-icon-size:20px; display:inline-grid; place-items:center; flex:none; }
  button { display:inline-flex; align-items:center; justify-content:center; gap:7px; min-height:44px; padding:0 13px; border:1px solid var(--line); border-radius:14px; background:var(--surface); color:var(--text); font:inherit; font-weight:600; cursor:pointer; -webkit-tap-highlight-color:transparent; }
  button:hover:not(:disabled) { background:var(--soft); }
  button:disabled { opacity:.45; cursor:default; }
  button.active { color:var(--orange); border-color:var(--orange); background:var(--orange-soft); }
  button.round { width:44px; padding:0; }
  button:focus-visible,input:focus-visible,select:focus-visible { outline:3px solid var(--orange); outline-offset:2px; }
  .primary { border-color:var(--button-line,var(--today)); background:var(--button-bg,var(--today)); color:var(--button-text,#fff); }
  .primary:hover:not(:disabled) { background:color-mix(in srgb,var(--today) 88%,#000); color:#fff; }
  .danger { color:var(--pink); }
  .muted { color:var(--muted); }
  input,select { width:100%; min-width:0; min-height:42px; padding:0 11px; border:1px solid var(--line); border-radius:11px; background:var(--surface); color:var(--text); font:inherit; }
  input[type=color] { padding:4px; } input[type=checkbox] { width:20px; min-height:20px; height:20px; flex:none; accent-color:var(--orange); }
  input[type=range] { padding:0; border:0; background:none; accent-color:var(--orange); }
  .seg { display:inline-flex; gap:3px; padding:4px; border:1px solid var(--line); border-radius:16px; background:color-mix(in srgb,var(--surface) 90%,transparent); box-shadow:0 10px 26px -16px rgba(0,0,0,.5); }
  .seg button { min-height:40px; border-color:transparent; border-radius:12px; background:transparent; }
  .seg button.active { background:var(--orange-soft); }
  .card { padding:14px 16px; border:1px solid var(--line); border-radius:20px; background:color-mix(in srgb,var(--surface) 95%,transparent); box-shadow:0 18px 44px -18px rgba(0,0,0,.55); }
  .notice { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
  canvas { display:block; width:100%; height:100%; touch-action:none; outline:none; }
  @media(pointer:coarse) { input,select { font-size:16px; } }
`, In = o`
  .shield { position:relative; display:grid; place-items:center; flex:none; width:92px; height:92px; border-radius:50%; color:var(--c); background:color-mix(in srgb,var(--c) 15%,transparent); } .shield ha-icon { --mdc-icon-size:46px; } .shield b { font-size:32px; font-variant-numeric:tabular-nums; } .shield svg { position:absolute; inset:0; transform:rotate(-90deg); fill:none; stroke-width:7; } .shield circle { stroke:color-mix(in srgb,var(--c) 22%,transparent); } .shield .left { stroke:var(--c); transition:stroke-dasharray 1s linear; }
  .alarm .shield { animation:beat 1s ease-in-out infinite; } @keyframes beat { 50% { transform:scale(1.07); background:color-mix(in srgb,var(--c) 34%,transparent); } } @media(prefers-reduced-motion:reduce) { .alarm .shield { animation:none; } }
  .ask { display:grid; justify-items:center; gap:12px; margin-top:18px; } .ask p { font-weight:600; } .ask .row { margin:0; } .wrong p { color:#e5484d; } .wrong .dots { animation:shake .35s; } @keyframes shake { 25% { transform:translateX(-7px); } 75% { transform:translateX(7px); } }
  .dots { display:flex; gap:12px; min-height:16px; } .dots i { width:15px; height:15px; border:2px solid var(--muted); border-radius:50%; } .dots .full { background:var(--orange); border-color:var(--orange); } .pad { display:grid; grid-template-columns:repeat(3,72px); gap:10px; } .pad button { min-height:62px; padding:0; font-size:22px; border-radius:18px; } .code { max-width:260px; text-align:center; }
`;
export { Lt as $, Yt as A, Ye as At, J as B, xe as Bt, dn as C, W as Ct, yn as D, Ge as Dt, gn as E, ze as Et, rn as F, Ne as Ft, bt as G, St as H, Kt as I, P as It, st as J, lt as K, et as L, D as Lt, $t as M, Xe as Mt, cn as N, Le as Nt, bn as O, F as Ot, an as P, Ie as Pt, it as Q, tt as R, E as Rt, _n as S, Et as St, ln as T, Ze as Tt, At as U, vt as V, o as Vt, gt as W, dt as X, ft as Y, q as Z, En as _, Rt as _t, kn as a, ut as at, hn as b, mt as bt, An as c, _t as ct, Dn as d, Ft as dt, Ct as et, Cn as f, Dt as ft, Tn as g, Ot as gt, Sn as h, Pt as ht, Mn as i, wt as it, Qt as j, Re as jt, qt as k, Je as kt, On as l, ht as lt, xn as m, ot as mt, Fn as n, pt as nt, jn as o, at as ot, $ as p, G as pt, Tt as q, Pn as r, kt as rt, Nn as s, yt as st, In as t, ct as tt, wn as u, It as ut, vn as v, jt as vt, pn as w, Qe as wt, un as x, Mt as xt, mn as y, nt as yt, xt as z, be as zt };
