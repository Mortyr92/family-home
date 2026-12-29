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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: te } = Object, p = globalThis, m = p.trustedTypes, ne = m ? m.emptyScript : "", re = p.reactiveElementPolyfillSupport, h = (e, t) => e, g = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ne : null;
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
}, _ = (e, t) => !l(e, t), v = {
	attribute: !0,
	type: String,
	converter: g,
	reflect: !1,
	useDefault: !1,
	hasChanged: _
};
Symbol.metadata ??= Symbol("metadata"), p.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var y = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = v) {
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
		return this.elementProperties.get(e) ?? v;
	}
	static _$Ei() {
		if (this.hasOwnProperty(h("elementProperties"))) return;
		let e = te(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(h("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(h("properties"))) {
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
			let i = (n.converter?.toAttribute === void 0 ? g : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? g : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? _)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[h("elementProperties")] = /* @__PURE__ */ new Map(), y[h("finalized")] = /* @__PURE__ */ new Map(), re?.({ ReactiveElement: y }), (p.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var b = globalThis, ie = (e) => e, x = b.trustedTypes, ae = x ? x.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, S = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, w = "?" + C, oe = `<${w}>`, T = document, E = () => T.createComment(""), D = (e) => e === null || typeof e != "object" && typeof e != "function", O = Array.isArray, se = (e) => O(e) || typeof e?.[Symbol.iterator] == "function", k = "[ 	\n\f\r]", A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ce = /-->/g, le = />/g, j = RegExp(`>|${k}(?:([^\\s"'>=/]+)(${k}*=${k}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ue = /'/g, de = /"/g, M = /^(?:script|style|textarea|title)$/i, N = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), fe = N(1), pe = N(2), P = Symbol.for("lit-noChange"), F = Symbol.for("lit-nothing"), I = /* @__PURE__ */ new WeakMap(), L = T.createTreeWalker(T, 129);
function R(e, t) {
	if (!O(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ae === void 0 ? t : ae.createHTML(t);
}
var me = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = A;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === A ? c[1] === "!--" ? o = ce : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (M.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = j) : o = le : o === j ? c[0] === ">" ? (o = i ?? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === "\"" ? de : ue) : o === de || o === ue ? o = j : o === ce || o === le ? o = A : (o = j, i = void 0);
		let d = o === j && e[t + 1].startsWith("/>") ? " " : "";
		a += o === A ? n + oe : l >= 0 ? (r.push(s), n.slice(0, l) + S + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [R(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, z = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = me(t, n);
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
						ctor: r[1] === "." ? ge : r[1] === "?" ? _e : r[1] === "@" ? ve : H
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (M.test(i.tagName)) {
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
var he = class {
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
				s.type === 2 ? t = new V(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ye(i, this, e)), this._$AV.push(t), s = n[++o];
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
			let e = new he(r, this), n = e.u(this.options);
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
			let t = ie(e).nextSibling;
			ie(e).remove(), e = t;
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
}, ge = class extends H {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === F ? void 0 : e;
	}
}, _e = class extends H {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== F);
	}
}, ve = class extends H {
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
}, ye = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		B(this, e);
	}
}, be = b.litHtmlPolyfillSupport;
be?.(z, V), (b.litHtmlVersions ??= []).push("3.3.3");
var xe = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new V(t.insertBefore(E(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, U = globalThis, W = class extends y {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = xe(t, this.renderRoot, this.renderOptions);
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
var Se = U.litElementPolyfillSupport;
Se?.({ LitElement: W }), (U.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var Ce = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, we = {
	attribute: !0,
	type: String,
	converter: g,
	reflect: !1,
	hasChanged: _
}, Te = (e = we, t, n) => {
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
function G(e) {
	return (t, n) => typeof n == "object" ? Te(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function Ee(e) {
	return G({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/house.ts
var De = .06, Oe = .18, K = () => Math.random().toString(36).slice(2, 10), ke = (e, t = .01) => Math.round(e / t) * t, q = (e) => Math.round(e * 1e3) / 1e3, J = (e) => ({
	id: K(),
	name: e,
	height: 2.6,
	rooms: [],
	openings: [],
	lamps: [],
	items: [],
	roofs: []
}), Y = {
	wall: "brick",
	color: "#a98577",
	frame: "#2c2e33",
	door: "#2f4f49"
}, Ae = (e) => ({
	version: 1,
	north: 0,
	outside: { ...Y },
	floors: [J(e)]
}), je = (e) => !e?.floors?.some((e) => e.rooms.length), Me = {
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
	glassdoor: {
		en: "Glass door",
		nl: "Glazen pui",
		icon: "mdi:door-sliding",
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
}, Ne = {
	shutter: {
		en: "Roller shutter",
		nl: "Rolluik",
		icon: "mdi:window-shutter"
	},
	blind: {
		en: "Blind",
		nl: "Rolgordijn",
		icon: "mdi:roller-shade"
	},
	curtain: {
		en: "Curtains",
		nl: "Gordijnen",
		icon: "mdi:curtains"
	},
	awning: {
		en: "Awning",
		nl: "Zonnescherm",
		icon: "mdi:storefront-outline"
	}
}, Pe = {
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
	}
}, Fe = {
	sofa: {
		en: "Sofa",
		nl: "Bank",
		icon: "mdi:sofa",
		w: 2.2,
		d: .95,
		h: .8,
		color: "#7d8a94"
	},
	armchair: {
		en: "Armchair",
		nl: "Fauteuil",
		icon: "mdi:sofa-single",
		w: .85,
		d: .85,
		h: .85,
		color: "#a4745a"
	},
	table: {
		en: "Table",
		nl: "Tafel",
		icon: "mdi:table-furniture",
		w: 1.8,
		d: .9,
		h: .75,
		color: "#a87f56"
	},
	coffee: {
		en: "Coffee table",
		nl: "Salontafel",
		icon: "mdi:table-picnic",
		w: 1.1,
		d: .6,
		h: .4,
		color: "#8f6a48"
	},
	chair: {
		en: "Chair",
		nl: "Stoel",
		icon: "mdi:chair-rolling",
		w: .45,
		d: .48,
		h: .88,
		color: "#5d5f63"
	},
	bed: {
		en: "Bed",
		nl: "Bed",
		icon: "mdi:bed",
		w: 1.6,
		d: 2.1,
		h: .55,
		color: "#dcd6cc"
	},
	cabinet: {
		en: "Cabinet",
		nl: "Kast",
		icon: "mdi:wardrobe",
		w: 1.2,
		d: .45,
		h: 2,
		color: "#d8d2c6"
	},
	sideboard: {
		en: "Sideboard",
		nl: "Dressoir",
		icon: "mdi:dresser",
		w: 1.8,
		d: .45,
		h: .55,
		color: "#8f6a48"
	},
	kitchen: {
		en: "Kitchen unit",
		nl: "Keukenblok",
		icon: "mdi:countertop",
		w: 2.4,
		d: .62,
		h: .92,
		color: "#e4e2dc"
	},
	tv: {
		en: "Television",
		nl: "Televisie",
		icon: "mdi:television",
		w: 1.3,
		d: .08,
		h: .75,
		color: "#1b1c20",
		device: !0
	},
	toilet: {
		en: "Toilet",
		nl: "Toilet",
		icon: "mdi:toilet",
		w: .4,
		d: .65,
		h: .42,
		color: "#f1f1ee"
	},
	island: {
		en: "Kitchen island",
		nl: "Kookeiland",
		icon: "mdi:countertop-outline",
		w: 1.8,
		d: .9,
		h: .92,
		color: "#6f4a30"
	},
	upper: {
		en: "Wall cabinet",
		nl: "Bovenkastje",
		icon: "mdi:cupboard-outline",
		w: 1.8,
		d: .35,
		h: .7,
		color: "#e4e2dc"
	},
	fridge: {
		en: "Fridge",
		nl: "Koelkast",
		icon: "mdi:fridge",
		w: .62,
		d: .65,
		h: 1.85,
		color: "#d7dadb",
		device: !0
	},
	desk: {
		en: "Desk",
		nl: "Bureau",
		icon: "mdi:desk",
		w: 1.4,
		d: .7,
		h: .75,
		color: "#c4a27a"
	},
	picture: {
		en: "Picture",
		nl: "Schilderij",
		icon: "mdi:image-frame",
		w: .9,
		d: .04,
		h: .65,
		color: "#6d8794"
	},
	sink: {
		en: "Washbasin",
		nl: "Wastafel",
		icon: "mdi:faucet",
		w: .7,
		d: .48,
		h: .85,
		color: "#f1f1ee"
	},
	bath: {
		en: "Bath",
		nl: "Bad",
		icon: "mdi:bathtub",
		w: 1.7,
		d: .75,
		h: .58,
		color: "#f1f1ee"
	},
	shower: {
		en: "Shower",
		nl: "Douche",
		icon: "mdi:shower",
		w: .9,
		d: .9,
		h: 2,
		color: "#cfdde2"
	},
	washer: {
		en: "Washing machine",
		nl: "Wasmachine",
		icon: "mdi:washing-machine",
		w: .6,
		d: .6,
		h: .85,
		color: "#eceded",
		device: !0
	},
	stairs: {
		en: "Stairs",
		nl: "Trap",
		icon: "mdi:stairs",
		w: .9,
		d: 2.6,
		h: 2.5,
		color: "#b08a62"
	},
	rug: {
		en: "Rug",
		nl: "Vloerkleed",
		icon: "mdi:rug",
		w: 2.4,
		d: 1.6,
		h: .02,
		color: "#b9a58c"
	},
	plant: {
		en: "Plant",
		nl: "Plant",
		icon: "mdi:flower",
		w: .45,
		d: .45,
		h: 1.1,
		color: "#4f7a4a"
	},
	tree: {
		en: "Tree",
		nl: "Boom",
		icon: "mdi:tree",
		w: 1.6,
		d: 1.6,
		h: 2.6,
		color: "#4a7244"
	},
	hedge: {
		en: "Hedge",
		nl: "Heg",
		icon: "mdi:grass",
		w: 3,
		d: .6,
		h: 1.2,
		color: "#3f6238"
	},
	car: {
		en: "Car",
		nl: "Auto",
		icon: "mdi:car-side",
		w: 1.8,
		d: 4.3,
		h: 1.45,
		color: "#5f7386"
	},
	block: {
		en: "Block",
		nl: "Blok",
		icon: "mdi:cube-outline",
		w: 1,
		d: 1,
		h: 1,
		color: "#b9b4aa"
	},
	device: {
		en: "Device button",
		nl: "Apparaatknop",
		icon: "mdi:gesture-tap-button",
		w: .3,
		d: .3,
		h: 1.3,
		color: "#4f7fb5",
		device: !0
	}
}, Ie = {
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
}, X = (e) => e.reduce((t, [n, r], i) => {
	let [a, o] = e[(i + 1) % e.length];
	return t + n * o - a * r;
}, 0) / 2;
function Z([e, t], n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function Le(e) {
	let t = X(e);
	if (Math.abs(t) < 1e-6) return e[0] || [0, 0];
	let n = 0, r = 0;
	e.forEach(([t, i], a) => {
		let [o, s] = e[(a + 1) % e.length], c = t * s - o * i;
		n += (t + o) * c, r += (i + s) * c;
	});
	let i = [n / (6 * t), r / (6 * t)];
	return Z(i, e) ? i : [(e[0][0] + e[1][0] + e[2][0]) / 3, (e[0][1] + e[1][1] + e[2][1]) / 3];
}
function Re(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.rooms) {
		if (n.outdoor) continue;
		let e = Math.sign(X(n.points)) || 1;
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
		let t = [...new Set(i.flatMap((e) => [q(e.from), q(e.to)]))].sort((e, t) => e - t), a, o = () => {
			if (!a || a.to - a.from < .02) return;
			let t = (t) => [q(t * e[0] - r * e[1]), q(t * e[1] + r * e[0])];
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
function Q(e, [t, n], r = 0, i = .45) {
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
function ze(e, t = Re(e)) {
	return e.openings.flatMap((e) => {
		let n = Q(t, [e.x, e.y], e.width);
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
function Be(e, t = De) {
	let n = Math.sign(X(e)) || 1, r = e.length;
	return e.map((i, a) => {
		let o = e[(a + r - 1) % r], s = e[(a + 1) % r], c = (e, t) => {
			let r = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1;
			return [-(t[1] - e[1]) / r * n, (t[0] - e[0]) / r * n];
		}, l = c(o, i), u = c(i, s), d = 1 + l[0] * u[0] + l[1] * u[1], f = t / Math.max(d, .3);
		return [i[0] + (l[0] + u[0]) * f, i[1] + (l[1] + u[1]) * f];
	});
}
function Ve(e) {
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
function He(e) {
	let [t, n, r, i] = Ve({ rooms: e.rooms.filter((e) => !e.outdoor) }), a = r - t >= i - n;
	return {
		id: K(),
		kind: "gable",
		x: q((t + r) / 2),
		y: q((n + i) / 2),
		w: q(a ? r - t : i - n),
		d: q(a ? i - n : r - t),
		angle: a ? 0 : 90,
		pitch: 40,
		color: "#5a5d64"
	};
}
var Ue = {
	upper: 1.45,
	picture: 1.3,
	tv: .65
};
function We(e, [t, n], r = .1, i) {
	let a = e.rooms.filter((e) => e.id !== i).flatMap((e) => e.points), o = (e, t) => {
		let n = ke(e, r), i = .12;
		for (let r of a) Math.abs(r[t] - e) < i && (i = Math.abs(r[t] - e), n = r[t]);
		return q(n);
	};
	return [o(t, 0), o(n, 1)];
}
var $ = (e, t, n, r) => {
	let i = Math.hypot(r[0] - n[0], r[1] - n[1]) || 1, a = (r[0] - n[0]) / i, o = (r[1] - n[1]) / i, s = (e - n[0]) * a + (t - n[1]) * o;
	return s > -.05 && s < i + .05 && Math.abs(-(e - n[0]) * o + (t - n[1]) * a) < .1;
};
function Ge(e, t) {
	let n = (e) => Z([e.x, e.y], t.points);
	return {
		lamps: e.lamps.filter(n),
		items: e.items.filter(n),
		openings: e.openings.filter((e) => t.points.some((n, r) => $(e.x, e.y, n, t.points[(r + 1) % t.points.length])))
	};
}
function Ke(e, t, n, r, i) {
	let a = t.points[n], o = t.points[(n + 1) % t.points.length], s = [[...a], [...o]];
	for (let t of e.openings) $(t.x, t.y, ...s) && (t.x = q(t.x + r), t.y = q(t.y + i));
	for (let t of e.rooms) for (let e of t.points) $(e[0], e[1], ...s) && (e[0] = q(e[0] + r), e[1] = q(e[1] + i));
}
function qe(e, t, n, r) {
	let [i, a] = t.points[n];
	for (let t of e.rooms) for (let e of t.points) Math.hypot(e[0] - i, e[1] - a) < .02 && (e[0] = q(r[0]), e[1] = q(r[1]));
}
function Je(e) {
	let t = (t, n) => e ? n : t, n = (e, t, n, r, i, a, o = "#ece7de", s = !1) => ({
		id: K(),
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
		let { width: i, height: a, sill: o } = Me[e];
		return {
			id: K(),
			kind: e,
			x: t,
			y: n,
			width: i,
			height: a,
			sill: o,
			...r
		};
	}, i = (e, t, n, r = {}) => {
		let { z: i, beam: a, lumen: o, length: s } = Pe[e];
		return {
			id: K(),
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
		let { w: a, d: o, h: s, color: c } = Fe[e];
		return {
			id: K(),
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
		...J(t("Ground floor", "Begane grond")),
		rooms: [
			n(t("Living room", "Woonkamer"), 0, 0, 5.4, 4.6, "wood"),
			n(t("Kitchen", "Keuken"), 5.4, 0, 3.4, 4.6, "tile", "#e6e9e4"),
			n(t("Hall", "Hal"), 0, 4.6, 3.6, 2, "tile"),
			n(t("Toilet", "Toilet"), 3.6, 4.6, 1.4, 2, "tile", "#dfe7ea"),
			n(t("Office", "Werkkamer"), 5, 4.6, 3.8, 2, "wood", "#dde3dc"),
			n(t("Garden", "Tuin"), 0, -2.6, 8.8, 2.6, "grass", "#ece7de", !0)
		],
		openings: [
			r("glassdoor", 2.6, 0, { cover: { kind: "curtain" } }),
			r("window", 7.1, 0, { cover: { kind: "shutter" } }),
			r("window", 0, 2.3, {
				width: 1.8,
				cover: { kind: "shutter" }
			}),
			r("gap", 5.4, 1.6, { width: 1.6 }),
			r("door", 1.4, 4.6, { open: !0 }),
			r("door", 4.3, 4.6),
			r("door", 6, 4.6),
			r("door", 1.2, 6.6, { flip: !0 }),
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
		id: K(),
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
		outside: { ...Y },
		floors: [o]
	};
}
function Ye(e) {
	let t = e;
	if (t && Array.isArray(t.floors) && t.floors.length) return {
		version: 1,
		north: t.north || 0,
		outside: {
			...Y,
			...t.outside
		},
		floors: t.floors.map((e) => ({
			...J(""),
			...e,
			rooms: (e.rooms || []).filter((e) => e.points?.length > 2),
			openings: e.openings || [],
			lamps: e.lamps || [],
			items: e.items || [],
			roofs: e.roofs || []
		}))
	};
}
// \0@oxc-project+runtime@0.156.0/helpers/esm/decorate.js
function Xe(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
export { Ee as A, Ge as C, ke as D, He as E, P as F, fe as I, pe as L, Ce as M, W as N, We as O, F as P, o as R, Me as S, Ye as T, Pe as _, Ve as a, Q as b, J as c, Ie as d, Be as f, Fe as g, Ue as h, X as i, G as j, Re as k, Ae as l, je as m, De as n, Le as o, Z as p, Oe as r, Ne as s, Xe as t, Je as u, qe as v, ze as w, K as x, Ke as y };
