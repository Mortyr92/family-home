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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, f = globalThis, p = f.trustedTypes, re = p ? p.emptyScript : "", ie = f.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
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
}, g = (e, t) => !l(e, t), _ = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var v = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = _) {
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
		return this.elementProperties.get(e) ?? _;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...ee(e), ...te(e)];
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
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[m("elementProperties")] = /* @__PURE__ */ new Map(), v[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: v }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var y = globalThis, b = (e) => e, x = y.trustedTypes, ae = x ? x.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, S = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, w = "?" + C, oe = `<${w}>`, T = document, E = () => T.createComment(""), D = (e) => e === null || typeof e != "object" && typeof e != "function", O = Array.isArray, se = (e) => O(e) || typeof e?.[Symbol.iterator] == "function", k = "[ 	\n\f\r]", A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, j = /-->/g, ce = />/g, M = RegExp(`>|${k}(?:([^\\s"'>=/]+)(${k}*=${k}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, ue = /"/g, de = /^(?:script|style|textarea|title)$/i, N = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), P = Symbol.for("lit-noChange"), F = Symbol.for("lit-nothing"), I = /* @__PURE__ */ new WeakMap(), L = T.createTreeWalker(T, 129);
function R(e, t) {
	if (!O(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ae === void 0 ? t : ae.createHTML(t);
}
var fe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = A;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === A ? c[1] === "!--" ? o = j : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = M) : (de.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = M) : o = ce : o === M ? c[0] === ">" ? (o = i ?? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? M : c[3] === "\"" ? ue : le) : o === ue || o === le ? o = M : o === j || o === ce ? o = A : (o = M, i = void 0);
		let d = o === M && e[t + 1].startsWith("/>") ? " " : "";
		a += o === A ? n + oe : l >= 0 ? (r.push(s), n.slice(0, l) + S + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [R(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, z = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = fe(t, n);
		if (this.el = e.createElement(l, r), L.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = L.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(S)) {
					let t = u[o++], n = i.getAttribute(e).split(C), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? me : r[1] === "?" ? he : r[1] === "@" ? ge : H
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (de.test(i.tagName)) {
					let e = i.textContent.split(C), t = e.length - 1;
					if (t > 0) {
						i.textContent = x ? x.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], E()), L.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], E());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === w) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(C, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += C.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = T.createElement("template");
		return n.innerHTML = e, n;
	}
};
function B(e, t, n = e, r) {
	if (t === P) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = D(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = B(e, i._$AS(e, t.values), i, r)), t;
}
var pe = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? T).importNode(t, !0);
		L.currentNode = r;
		let i = L.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new V(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new _e(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = L.nextNode(), a++);
		}
		return L.currentNode = T, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, V = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = F, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = B(this, e, t), D(e) ? e === F || e == null || e === "" ? (this._$AH !== F && this._$AR(), this._$AH = F) : e !== this._$AH && e !== P && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? se(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== F && D(this._$AH) ? this._$AA.nextSibling.data = e : this.T(T.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = z.createElement(R(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new pe(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = I.get(e.strings);
		return t === void 0 && I.set(e.strings, t = new z(e)), t;
	}
	k(t) {
		O(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(E()), this.O(E()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = b(e).nextSibling;
			b(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, H = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = F, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = F;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = B(this, e, t, 0), a = !D(e) || e !== this._$AH && e !== P, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = B(this, r[n + o], t, o), s === P && (s = this._$AH[o]), a ||= !D(s) || s !== this._$AH[o], s === F ? e = F : e !== F && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === F ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, me = class extends H {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === F ? void 0 : e;
	}
}, he = class extends H {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== F);
	}
}, ge = class extends H {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = B(this, e, t, 0) ?? F) === P) return;
		let n = this._$AH, r = e === F && n !== F || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== F && (n === F || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, _e = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		B(this, e);
	}
}, ve = y.litHtmlPolyfillSupport;
ve?.(z, V), (y.litHtmlVersions ??= []).push("3.3.3");
var ye = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new V(t.insertBefore(E(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, U = globalThis, W = class extends v {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ye(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return P;
	}
};
W._$litElement$ = !0, W.finalized = !0, U.litElementHydrateSupport?.({ LitElement: W });
var be = U.litElementPolyfillSupport;
be?.({ LitElement: W }), (U.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var xe = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, Se = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	hasChanged: g
}, Ce = (e = Se, t, n) => {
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
function we(e) {
	return (t, n) => typeof n == "object" ? Ce(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function G(e) {
	return we({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/look.ts
var K = [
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
	}
], Te = [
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
], q = [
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
], J = {
	theme: "family-organizer-theme",
	palette: "family-organizer-palette",
	menu: "family-organizer-layout"
}, Ee = "family-organizer-sweet-home", Y = "family-look-changed", De = (e) => e === "light" || e === "dark" ? e : "auto", Oe = (e) => K.some((t) => t.id === e) ? String(e) : "standard";
function ke(e, t) {
	return q.some((t) => t.id === e) ? e : e === "sweethome" ? "top" : t === "bottom" ? "bottom" : "left";
}
function Ae(e, t, n) {
	let r = K.find((t) => t.id === e)?.skin || "", i = t === "dark" || t === "auto" && !!n;
	return r ? r === "winter" && !i ? {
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
function X(e, t) {
	return e === "sweethome" ? K.find((e) => e.skin && e.skin === t)?.id || "standard" : "";
}
function je() {
	try {
		return JSON.parse(localStorage.getItem(Ee) || "null")?.theme;
	} catch {
		return;
	}
}
function Me(e = {}) {
	let t = localStorage.getItem(J.theme), n = localStorage.getItem(J.palette), r = localStorage.getItem(J.menu);
	return {
		theme: De(t || e.theme),
		palette: Oe(n || X(t, je()) || e.palette),
		menu: ke(r || e.layout, e.overview_position)
	};
}
function Ne(e) {
	let t = X(localStorage.getItem(J.theme), je());
	t && !localStorage.getItem(J.palette) && localStorage.setItem(J.palette, t);
	for (let [t, n] of Object.entries(e)) localStorage.setItem(J[t], n);
	window.dispatchEvent(new CustomEvent(Y));
}
function Pe(e) {
	let t = (t) => {
		(!t.key || Object.values(J).includes(t.key)) && e();
	};
	return window.addEventListener(Y, e), window.addEventListener("storage", t), () => {
		window.removeEventListener(Y, e), window.removeEventListener("storage", t);
	};
}
// src/palette-styles.ts
var Fe = o`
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
`, Ie = o`
  :host { display:block; min-height:100vh; font:14px/1.5 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; }
  * { box-sizing:border-box; }
  .app { --bg:var(--primary-background-color,#f6f0e8); --surface:var(--card-background-color,#fffaf4); --text:var(--primary-text-color,#2f2a24); --muted:var(--secondary-text-color,#71665d); --line:var(--divider-color,#e8ddd1); --soft:var(--secondary-background-color,#f4e9dd); --orange:#a54415; --orange-soft:color-mix(in srgb,var(--orange) 12%,var(--surface)); --green:#3f7654; --today:#a54415; --shadow:0 16px 48px rgba(45,28,12,.08); display:flex; position:relative; min-height:100vh; background:radial-gradient(circle at top right,rgba(232,187,146,.2),transparent 28%),var(--bg); color:var(--text); }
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
  .option-icon { font-size:25px; font-weight:400; line-height:1.3; }
  .palettes { display:grid; grid-template-columns:repeat(auto-fit,minmax(104px,1fr)); }
  .palette-colors { display:flex; padding:3px; border:1px solid var(--line); border-radius:999px; background:var(--surface); }
  .palette-colors i { width:16px; height:16px; border-radius:50%; } .palette-colors i+i { margin-left:-4px; }

  /* Menu at the left or the right */
  .sidebar { position:sticky; top:0; display:flex; flex-direction:column; gap:12px; flex:none; width:240px; height:100vh; padding:24px 18px 18px; overflow-y:auto; border-right:1px solid var(--line); background:color-mix(in srgb,var(--surface) 90%,transparent); }
  .app[data-menu=right] .sidebar { order:2; border-right:0; border-left:1px solid var(--line); }
  .brand { display:flex; align-items:center; gap:11px; padding:10px 12px; border:1px solid var(--line); border-radius:22px; background:var(--surface); font-size:18px; line-height:1.15; letter-spacing:-.4px; box-shadow:var(--shadow); }
  .brand-symbol { display:grid; place-items:center; width:46px; height:46px; border-radius:16px; background:var(--today); color:#fff; } .brand-symbol ha-icon { --mdc-icon-size:28px; }
  .side-pages { display:flex; flex-direction:column; gap:8px; padding:12px; border:1px solid var(--line); border-radius:20px; background:var(--surface); box-shadow:var(--shadow); }
  .side-pages button { justify-content:flex-start; gap:11px; border-color:transparent; border-radius:14px; background:transparent; color:var(--muted); }
  .side-pages button:hover { background:var(--soft); color:var(--text); }
  .side-pages button.active { color:var(--orange); background:var(--orange-soft); border-color:color-mix(in srgb,var(--orange) 18%,var(--line)); }
  .shell-button { justify-content:flex-start; border-radius:16px; background:var(--surface); color:var(--muted); }
  .side-pages+.shell-button { margin-top:auto; }

  /* Menu at the top: the clock and tabs */
  .app[data-menu=top] { display:block; }
  .app[data-menu=top] main { max-width:1600px; padding:0 26px 40px; }
  .top-header { max-width:1600px; margin:0 auto; padding:22px 26px 18px; }
  .top-line { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:14px 20px; margin-bottom:18px; }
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
  .app[data-menu=bottom] main { padding-bottom:132px; }
  .app>.floating-nav { position:fixed; left:50%; bottom:calc(18px + env(safe-area-inset-bottom)); z-index:50; transform:translateX(-50%); display:flex; gap:8px; max-width:calc(100vw - 32px); padding:10px 14px; overflow-x:auto; scrollbar-width:none; border:1px solid var(--line); border-radius:999px; background:color-mix(in srgb,var(--surface) 92%,transparent); box-shadow:0 18px 42px rgba(33,23,13,.18); backdrop-filter:blur(18px); }
  .floating-nav button { flex:none; flex-direction:column; gap:4px; min-width:74px; min-height:54px; padding:8px 14px; border-color:transparent; border-radius:999px; background:transparent; font-size:11px; line-height:1.05; }
  .floating-nav ha-icon,.mobile-nav ha-icon { --mdc-icon-size:24px; }
  .floating-nav button.active { color:var(--orange); background:var(--orange-soft); }
  .app>.mobile-nav { display:none; }

  /* Parchment, light: a serif letter, and cream words on the sky with brown ones on the cards */
  .app[data-skin=frieren] :is(h1,h2,.clock time) { font-family:'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif; letter-spacing:0; }
  .app[data-skin=frieren][data-theme=light] :is(.top-line,main>h1) { --muted:#e6ebe6; --pink:#ffc2ca; --violet:#dcd7ff; color:#fffaf0; }
  .app[data-skin=frieren][data-theme=light] .chip { background:rgba(20,35,55,.45); color:#fffaf0; }

  @media(max-width:1200px) { .sidebar { width:200px; padding:24px 12px 16px; } main { padding:24px 24px 36px; } }
  @media(max-width:700px) {
    .sidebar,.app>.floating-nav { display:none; }
    main,.app[data-menu=bottom] main { padding:20px 14px calc(110px + env(safe-area-inset-bottom)); }
    .app[data-menu=top] main { padding:0 14px 32px; }
    .app>.mobile-nav { position:fixed; left:0; right:0; bottom:0; z-index:40; display:grid; grid-auto-flow:column; grid-auto-columns:1fr; padding:6px 4px max(6px,env(safe-area-inset-bottom)); border-top:1px solid var(--line); background:var(--surface); box-shadow:0 -3px 15px #00000014; }
    .mobile-nav button { flex-direction:column; gap:1px; min-height:50px; padding:4px 2px; border:0; border-radius:8px; background:none; color:var(--muted); font-size:11px; font-weight:500; }
    .mobile-nav button.active { color:var(--orange); background:var(--orange-soft); }
    .top-header { padding:20px 14px 14px; } .top-line { margin-bottom:14px; }
    .greeting,.clock span { font-size:14px; } .clock time { font-size:40px; letter-spacing:-1.5px; }
    .surface { padding:16px; }
    .options { gap:8px; }
  }
`;
// \0@oxc-project+runtime@0.156.0/helpers/esm/decorate.js
function Z(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/family-house-panel.ts
var Q = "family-organizer", Le = [{
	id: "settings",
	icon: "mdi:cog",
	en: "Settings",
	nl: "Instellingen"
}];
function Re(e) {
	history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var $ = class extends W {
	constructor(...e) {
		super(...e), this.look = Me(), this.page = "settings", this.now = /* @__PURE__ */ new Date(), this.defaults = {}, this.syncLook = () => {
			this.look = Me(this.defaults);
		};
	}
	set hass(e) {
		let t = !this._hass;
		this._hass = e, t && this.loadDefaults(), this.requestUpdate();
	}
	get hass() {
		return this._hass;
	}
	connectedCallback() {
		super.connectedCallback(), this.syncLook(), this.stopLook = Pe(this.syncLook), this.now = /* @__PURE__ */ new Date(), this.clock = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 5e3), this._hass && this.loadDefaults();
	}
	disconnectedCallback() {
		this.stopLook?.(), window.clearInterval(this.clock), super.disconnectedCallback();
	}
	get hasFamily() {
		return !!this._hass?.panels?.[Q];
	}
	async loadDefaults() {
		if (this.hasFamily) try {
			this.defaults = await this._hass.callWS({
				type: "family_organizer/list",
				resource: "settings"
			}), this.syncLook();
		} catch {}
	}
	get language() {
		return this._hass?.locale?.language || this._hass?.language || "en";
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	familyButton(e = "shell-button") {
		return this.hasFamily ? N`<button type="button" class=${e} style="--c:var(--pink)" @click=${() => Re(`/${Q}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : F;
	}
	homeAssistantButton(e = "shell-button") {
		return N`<button type="button" class=${e} aria-label=${this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0,
			detail: {}
		}))}><ha-icon icon="mdi:menu" aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
	}
	pageButtons() {
		return Le.map((e) => N`<button type="button" class=${this.page === e.id ? "active" : ""} aria-current=${this.page === e.id ? "page" : F} title=${this.s(e.en, e.nl)} @click=${() => this.page = e.id}><ha-icon icon=${e.icon} aria-hidden="true"></ha-icon><span>${this.s(e.en, e.nl)}</span></button>`);
	}
	sideMenu() {
		return N`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>House</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
	}
	topMenu() {
		let e = this.now.getHours(), t = this._hass?.user?.name?.split(/\s+/)[0], n = e < 12 ? this.s("Good morning", "Goedemorgen") : e < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), r = this._hass?.locale?.time_format === "12";
		return N`<header class="top-header"><div class="top-line"><div><div class="greeting">${n}${t ? `, ${t}` : ""}</div>
        <div class="clock"><time>${this.now.toLocaleTimeString(this.language, {
			hour: "numeric",
			minute: "2-digit",
			...r ? { hour12: !0 } : { hourCycle: "h23" }
		})}</time><span>${this.now.toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}</span></div></div>
        <div class="chips">${this.familyButton("chip")}${this.homeAssistantButton("chip chip-round")}</div></div>
      <nav class="tabs" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav></header>`;
	}
	bottomMenu(e) {
		return N`<nav class=${e} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
	}
	render() {
		let { skin: e, look: t } = Ae(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), n = this.look.menu;
		return N`<div class="app" data-theme=${t} data-skin=${e || F} data-menu=${n}>
      ${n === "top" ? this.topMenu() : n === "bottom" ? F : this.sideMenu()}
      <main>${this.renderPage()}</main>
      ${n === "bottom" ? this.bottomMenu("floating-nav") : F}${n === "top" ? F : this.bottomMenu("mobile-nav")}
    </div>`;
	}
	renderPage() {
		if (this.page === "settings") return this.settings();
	}
	icon(e, t) {
		return N`<span class="title-icon" style=${`--c:var(--${t})`}><ha-icon icon=${e} aria-hidden="true"></ha-icon></span>`;
	}
	choice(e, t, n) {
		return N`<h3>${e}</h3><div class="options" role="group" aria-label=${e}>${n.map((e) => N`<button type="button" class=${this.look[t] === e.id ? "active" : ""} aria-pressed=${this.look[t] === e.id} @click=${() => Ne({ [t]: e.id })}><span class="option-icon" aria-hidden="true">${e.icon}</span>${this.s(e.en, e.nl)}</button>`)}</div>`;
	}
	settings() {
		let e = this.s("Color theme", "Kleurthema");
		return N`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.choice(this.s("Light or dark", "Licht of donker"), "theme", Te)}
          <h3>${e}</h3><div class="options palettes" role="group" aria-label=${e}>${K.map((e) => N`<button type="button" class=${this.look.palette === e.id ? "active" : ""} aria-pressed=${this.look.palette === e.id} @click=${() => Ne({ palette: e.id })}><span class="palette-colors" aria-hidden="true">${e.colors.map((e) => N`<i style=${`background:${e}`}></i>`)}</span>${this.s(e.en, e.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", q)}
        </section>
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily ? N`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme and the place of the menu are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema en de plek van het menu zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => Re(`/${Q}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>` : N`<p class="muted">${this.s("Not installed. Family House works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family House werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section>
      </div>`;
	}
	static {
		this.styles = [Ie, Fe];
	}
};
Z([G()], $.prototype, "look", void 0), Z([G()], $.prototype, "page", void 0), Z([G()], $.prototype, "now", void 0), $ = Z([xe("family-house-panel")], $);
export { $ as FamilyHousePanel };
