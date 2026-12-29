/* home-infra-map-card — built artefact, do not edit. Sources: frontend/src/ */
var De=globalThis,Xe=De.ShadowRoot&&(De.ShadyCSS===void 0||De.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,et=Symbol(),Mt=new WeakMap,Pt=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==et)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Xe&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Mt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Mt.set(t,e))}return e}toString(){return this.cssText}},an=e=>new Pt(typeof e=="string"?e:e+"",void 0,et),on=(e,...t)=>new Pt(e.length===1?e[0]:t.reduce((i,n,s)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[s+1],e[0]),e,et),rn=(e,t)=>{if(Xe)e.adoptedStyleSheets=t.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of t){let n=document.createElement("style"),s=De.litNonce;s!==void 0&&n.setAttribute("nonce",s),n.textContent=i.cssText,e.appendChild(n)}},Nt=Xe?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let i="";for(let n of t.cssRules)i+=n.cssText;return an(i)})(e):e,{is:ln,defineProperty:dn,getOwnPropertyDescriptor:cn,getOwnPropertyNames:un,getOwnPropertySymbols:pn,getPrototypeOf:hn}=Object,Oe=globalThis,Et=Oe.trustedTypes,mn=Et?Et.emptyScript:"",bn=Oe.reactiveElementPolyfillSupport,ke=(e,t)=>e,tt={toAttribute(e,t){switch(t){case Boolean:e=e?mn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=e!==null;break;case Number:i=e===null?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch{i=null}}return i}},Rt=(e,t)=>!ln(e,t),jt={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:Rt};Symbol.metadata??=Symbol("metadata"),Oe.litPropertyMetadata??=new WeakMap;var fe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=jt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(e,i,t);n!==void 0&&dn(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){let{get:n,set:s}=cn(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:n,set(o){let d=n?.call(this);s?.call(this,o),this.requestUpdate(e,d,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??jt}static _$Ei(){if(this.hasOwnProperty(ke("elementProperties")))return;let e=hn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ke("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ke("properties"))){let t=this.properties,i=[...un(t),...pn(t)];for(let n of i)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,n]of t)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let n=this._$Eu(t,i);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let n of i)t.unshift(Nt(n))}else e!==void 0&&t.push(Nt(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return rn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(n!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute===void 0?tt:i.converter).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){let i=this.constructor,n=i._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let s=i.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute===void 0?tt:s.converter;this._$Em=n;let d=o.fromAttribute(t,s.type);this[n]=d??this._$Ej?.get(n)??d,this._$Em=null}}requestUpdate(e,t,i,n=!1,s){if(e!==void 0){let o=this.constructor;if(n===!1&&(s=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??Rt)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:s},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,s]of i){let{wrapped:o}=s,d=this[n];o!==!0||this._$AL.has(n)||d===void 0||this.C(n,void 0,s,d)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};fe.elementStyles=[],fe.shadowRootOptions={mode:"open"},fe[ke("elementProperties")]=new Map,fe[ke("finalized")]=new Map,bn?.({ReactiveElement:fe}),(Oe.reactiveElementVersions??=[]).push("2.1.2");var it=globalThis,Tt=e=>e,Be=it.trustedTypes,Dt=Be?Be.createPolicy("lit-html",{createHTML:e=>e}):void 0,nt="$lit$",Q=`lit$${Math.random().toFixed(9).slice(2)}$`,st="?"+Q,fn=`<${st}>`,le=document,Ae=()=>le.createComment(""),Ce=e=>e===null||typeof e!="object"&&typeof e!="function",at=Array.isArray,Ot=e=>at(e)||typeof e?.[Symbol.iterator]=="function",ot=`[ 	
\f\r]`,Se=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Bt=/-->/g,Ft=/>/g,de=RegExp(`>|${ot}(?:([^\\s"'>=/]+)(${ot}*=${ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),zt=/'/g,Lt=/"/g,Ut=/^(?:script|style|textarea|title)$/i,Ht=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),a=Ht(1),O=Ht(2),_e=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),qt=new WeakMap,ce=le.createTreeWalker(le,129);function Wt(e,t){if(!at(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Dt===void 0?t:Dt.createHTML(t)}var Vt=(e,t)=>{let i=e.length-1,n=[],s,o=t===2?"<svg>":t===3?"<math>":"",d=Se;for(let u=0;u<i;u++){let r=e[u],c,m,b=-1,v=0;for(;v<r.length&&(d.lastIndex=v,(m=d.exec(r))!==null);)v=d.lastIndex,d===Se?m[1]==="!--"?d=Bt:m[1]===void 0?m[2]===void 0?m[3]!==void 0&&(d=de):(Ut.test(m[2])&&(s=RegExp("</"+m[2],"g")),d=de):d=Ft:d===de?m[0]===">"?(d=s??Se,b=-1):m[1]===void 0?b=-2:(b=d.lastIndex-m[2].length,c=m[1],d=m[3]===void 0?de:m[3]==='"'?Lt:zt):d===Lt||d===zt?d=de:d===Bt||d===Ft?d=Se:(d=de,s=void 0);let y=d===de&&e[u+1].startsWith("/>")?" ":"";o+=d===Se?r+fn:b>=0?(n.push(c),r.slice(0,b)+nt+r.slice(b)+Q+y):r+Q+(b===-2?u:y)}return[Wt(e,o+(e[i]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},rt=class en{constructor({strings:t,_$litType$:i},n){let s;this.parts=[];let o=0,d=0,u=t.length-1,r=this.parts,[c,m]=Vt(t,i);if(this.el=en.createElement(c,n),ce.currentNode=this.el.content,i===2||i===3){let b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(s=ce.nextNode())!==null&&r.length<u;){if(s.nodeType===1){if(s.hasAttributes())for(let b of s.getAttributeNames())if(b.endsWith(nt)){let v=m[d++],y=s.getAttribute(b).split(Q),k=/([.?@])?(.*)/.exec(v);r.push({type:1,index:o,name:k[2],strings:y,ctor:k[1]==="."?Kt:k[1]==="?"?Jt:k[1]==="@"?Zt:Ie}),s.removeAttribute(b)}else b.startsWith(Q)&&(r.push({type:6,index:o}),s.removeAttribute(b));if(Ut.test(s.tagName)){let b=s.textContent.split(Q),v=b.length-1;if(v>0){s.textContent=Be?Be.emptyScript:"";for(let y=0;y<v;y++)s.append(b[y],Ae()),ce.nextNode(),r.push({type:2,index:++o});s.append(b[v],Ae())}}}else if(s.nodeType===8)if(s.data===st)r.push({type:2,index:o});else{let b=-1;for(;(b=s.data.indexOf(Q,b+1))!==-1;)r.push({type:7,index:o}),b+=Q.length-1}o++}}static createElement(t,i){let n=le.createElement("template");return n.innerHTML=t,n}};function ue(e,t,i=e,n){if(t===_e)return t;let s=n===void 0?i._$Cl:i._$Co?.[n],o=Ce(t)?void 0:t._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),o===void 0?s=void 0:(s=new o(e))._$AT(e,i,n),n===void 0?i._$Cl=s:(i._$Co??=[])[n]=s),s!==void 0&&(t=ue(e,s._$AS(e,t.values),s,n)),t}var Gt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??le).importNode(t,!0);ce.currentNode=n;let s=ce.nextNode(),o=0,d=0,u=i[0];for(;u!==void 0;){if(o===u.index){let r;u.type===2?r=new Fe(s,s.nextSibling,this,e):u.type===1?r=new u.ctor(s,u.name,u.strings,this,e):u.type===6&&(r=new Qt(s,this,e)),this._$AV.push(r),u=i[++d]}o!==u?.index&&(s=ce.nextNode(),o++)}return ce.currentNode=le,n}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings===void 0?i._$AI(e[t]):(i._$AI(e,i,t),t+=i.strings.length-2)),t++}},Fe=class tn{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,n,s){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=n,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,i=this._$AM;return i!==void 0&&t?.nodeType===11&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=ue(this,t,i),Ce(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==_e&&this._(t):t._$litType$===void 0?t.nodeType===void 0?Ot(t)?this.k(t):this._(t):this.T(t):this.$(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&Ce(this._$AH)?this._$AA.nextSibling.data=t:this.T(le.createTextNode(t)),this._$AH=t}$(t){let{values:i,_$litType$:n}=t,s=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=rt.createElement(Wt(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===s)this._$AH.p(i);else{let o=new Gt(s,this),d=o.u(this.options);o.p(i),this.T(d),this._$AH=o}}_$AC(t){let i=qt.get(t.strings);return i===void 0&&qt.set(t.strings,i=new rt(t)),i}k(t){at(this._$AH)||(this._$AH=[],this._$AR());let i=this._$AH,n,s=0;for(let o of t)s===i.length?i.push(n=new tn(this.O(Ae()),this.O(Ae()),this,this.options)):n=i[s],n._$AI(o),s++;s<i.length&&(this._$AR(n&&n._$AB.nextSibling,s),i.length=s)}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);t!==this._$AB;){let n=Tt(t).nextSibling;Tt(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ie=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,s){this.type=1,this._$AH=p,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=p}_$AI(e,t=this,i,n){let s=this.strings,o=!1;if(s===void 0)e=ue(this,e,t,0),(o=!Ce(e)||e!==this._$AH&&e!==_e)&&(this._$AH=e);else{let d=e,u,r;for(e=s[0],u=0;u<s.length-1;u++)(r=ue(this,d[i+u],t,u))===_e&&(r=this._$AH[u]),o||=!Ce(r)||r!==this._$AH[u],r===p?e=p:e!==p&&(e+=(r??"")+s[u+1]),this._$AH[u]=r}o&&!n&&this.j(e)}j(e){e===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Kt=class extends Ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===p?void 0:e}},Jt=class extends Ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==p)}},Zt=class extends Ie{constructor(e,t,i,n,s){super(e,t,i,n,s),this.type=5}_$AI(e,t=this){if((e=ue(this,e,t,0)??p)===_e)return;let i=this._$AH,n=e===p&&i!==p||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==p&&(i===p||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Qt=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ue(this,e)}},_n={M:nt,P:Q,A:st,C:1,L:Vt,R:Gt,D:Ot,V:ue,I:Fe,H:Ie,N:Jt,U:Zt,B:Kt,F:Qt};(0,it.litHtmlPolyfillSupport)?.(rt,Fe),(it.litHtmlVersions??=[]).push("3.3.3");var $n=(e,t,i)=>{let n=i?.renderBefore??t,s=n._$litPart$;if(s===void 0){let o=i?.renderBefore??null;n._$litPart$=s=new Fe(t.insertBefore(Ae(),o),o,void 0,i??{})}return s._$AI(e),s},lt=globalThis,G=class extends fe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$n(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return _e}};G._$litElement$=!0,G.finalized=!0,lt.litElementHydrateSupport?.({LitElement:G}),(0,lt.litElementPolyfillSupport)?.({LitElement:G}),(lt.litElementVersions??=[]).push("4.2.2");var gn=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:ps}=_n,vn={},xn=(e,t=vn)=>e._$AH=t,ze=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends gn{constructor(){super(...arguments),this.key=p}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(xn(e),this.key=t),i}}),q="home_infra_map";function ne(e){return e?.code??"unknown_error"}function W(e){return e?.message??e?.code??String(e)}var dt=e=>e.callWS({type:`${q}/get`});function wn(e,t){return e.connection.subscribeMessage(t,{type:`${q}/subscribe`})}var ct=(e,t,i,n)=>e.callWS({type:`${q}/save`,section:t,data:i,expected_revision:n}),yn=(e,t)=>e.callWS({type:`${q}/probe`,host:t}),kn=e=>e.callWS({type:`${q}/import_opnsense`}),An=(e,t,i,n)=>e.callWS({type:`${q}/import_opnsense`,apply:!0,vlans:t,devices:i,expected_revision:n}),Cn=e=>e.callWS({type:`${q}/export`}),Sn=(e,t)=>e.callWS({type:`${q}/import_yaml`,content:t}),In=e=>e.callWS({type:`${q}/generate_dashboard`});async function Yt(e,t){if(!t.length)return{};let i=new Date,n=new Date(i.getTime()-864e5);return e.callWS({type:"history/history_during_period",start_time:n.toISOString(),end_time:i.toISOString(),entity_ids:t,minimal_response:!0,no_attributes:!0,significant_changes_only:!1})}function Xt(e){return`/api/${q}/photo/${encodeURIComponent(e)}`}async function Mn(e,t,i){let n=await e.callWS({type:"auth/sign_path",path:Xt(t),expires:3600}),s=n.path.includes("?")?"&":"?";return`${n.path}${s}v=${encodeURIComponent(i)}`}async function Pn(e,t,i){if(!e.fetchWithAuth)throw Error("upload not supported by this frontend");let n=new FormData;n.append("file",i);let s=await e.fetchWithAuth(Xt(t),{method:"POST",body:n}),o=await s.json().catch(()=>({}));if(!s.ok||!o.photo_path)throw Error(o.message??`HTTP ${s.status}`);return o.photo_path}var ei={"card.name":"Home Infra Map","card.description":"Tableaux \xE9lectriques et r\xE9seau de la maison","card.loading":"Chargement\u2026","card.not_configured":"L'int\xE9gration Home Infra Map n'est pas configur\xE9e (Param\xE8tres \u2192 Appareils et services).","card.error":"Erreur : {error}","card.retry":"R\xE9essayer","view.electricity":"\xC9lectricit\xE9","view.network":"R\xE9seau","nview.topology":"Topologie","nview.vlan":"VLAN","nview.switch":"Switch","edit.open":"Modifier","edit.close":"Quitter la modification","edit.title":"Modifier \xB7 {name}","edit.cancel":"Annuler","edit.save":"Enregistrer","edit.saved":"Enregistr\xE9","edit.conflict":"Les donn\xE9es ont \xE9t\xE9 modifi\xE9es ailleurs. Rechargement : vos changements non enregistr\xE9s sont perdus.","edit.refused":"Action refus\xE9e : r\xE9serv\xE9e aux administrateurs.","edit.failed":"\xC9chec : {error}","edit.confirm_delete":"Supprimer \xAB {name} \xBB ?","edit.unsaved":"Modifications non enregistr\xE9es","tools.export":"Exporter","tools.download":"T\xE9l\xE9charger (.yaml)","tools.choose_file":"Choisir un fichier .yaml\u2026","tools.file_too_large":"Fichier trop volumineux (2 Mo au plus).","el.slots":"{used} / {capacity} modules","el.slots_unknown":"{used} modules (largeur du rail non renseign\xE9e)","ee.board_slots":"Modules par rang\xE9e (largeur du rail)","ee.row_capacity":"Modules de cette rang\xE9e (vide = celle du tableau)","ee.add_spacer":"Ajouter un emplacement vide \xE0 la rang\xE9e {label}","check.row_overflow":"Rang\xE9e {row} : {used} modules pour un rail de {capacity} : \xE0 v\xE9rifier","tools.import":"Importer","tools.dashboard":"G\xE9n\xE9rer un exemple de tableau de bord","tools.copy":"Copier","tools.copied":"Copi\xE9","tools.close":"Fermer","tools.import_hint":"Collez un export Home Infra Map ou un fichier de la maison (tableaux / \xE9quipements). Les sections pr\xE9sentes remplacent les donn\xE9es actuelles.","tools.import_run":"Importer","tools.import_done":"Import termin\xE9 : {boards} tableau(x), {modules} modules, {vlans} VLAN, {devices} \xE9quipements.","tools.dashboard_hint":"Copiez ce YAML dans un tableau de bord (Modifier \u2192 \u22EE \u2192 \xC9diteur de configuration), ou carte par carte.","el.no_board":"Aucun tableau. Passez en modification (crayon) pour en cr\xE9er un ou importer un fichier.","el.board":"Tableau","box.title":"Bo\xEEtes de d\xE9rivation","be.box":"Bo\xEEte","be.add_box":"Bo\xEEte","be.new_box":"Bo\xEEte","be.none":"Aucune bo\xEEte de d\xE9rivation : \xAB + Bo\xEEte \xBB pour commencer.","be.help":"Cliquez une position \xAB + \xBB pour ajouter une gaine, une gaine pour la modifier. \xAB Relier \xBB puis une autre gaine pour les joindre (tous les fils).","be.link_pick":"Cliquez la gaine \xE0 relier \xE0 {pos} (cliquer une gaine d\xE9j\xE0 reli\xE9e la d\xE9lie).","be.add_here":"Ajouter une gaine en {pos}","be.add_unplaced":"Gaine (position inconnue)","be.add_connector":"Wago / connexion d\xE9taill\xE9e","be.pick_conduit":"S\xE9lectionnez ou ajoutez une gaine.","be.box_settings":"Bo\xEEte : nom, emplacement, nombre de positions","be.side_count":"Positions {side}","be.side.top":"en haut","be.side.bottom":"en bas","be.side.left":"\xE0 gauche","be.side.right":"\xE0 droite","be.box_circuits":"Circuits qui passent par la bo\xEEte (si les gaines ne sont pas d\xE9crites)","be.multi_hint":"Ctrl/Cmd + clic pour en choisir plusieurs ; aucun = inconnu.","be.delete_box":"Supprimer la bo\xEEte","be.k_kind":"Type","be.k_wire":"Fil","be.k_members":"Gaines reli\xE9es","be.side_label":"C\xF4t\xE9","be.position":"Position","be.label":"Nom de la gaine","be.label_ph":"ex. gaine grise","be.joins":"Reli\xE9e \xE0 (tous les fils)","be.unjoin":"D\xE9lier","be.no_join":"aucune liaison","be.join":"Relier \xE0\u2026","be.end.unknown":"? (inconnu)","be.end.board":"Tableau (arriv\xE9e du circuit)","be.end.box":"Une autre bo\xEEte","be.end.point":"Prise, lumi\xE8re, appareil\u2026","be.end.spare":"R\xE9serve (vide)","be.entry":"Entr\xE9e dans cette bo\xEEte","be.point_kind":"Type de point","be.count":"Nombre","be.room":"Pi\xE8ce","be.point_label":"Nom","be.entity":"Entit\xE9 Home Assistant (facultatif)","be.conduit_more":"Gaine, c\xE2ble, passage, notes","be.conduit_kind":"Type de gaine","be.diameter":"Diam\xE8tre (mm)","be.length":"Longueur (m)","be.delete_conduit":"Supprimer la gaine","be.tab.boards":"Tableaux","be.tab.boxes":"Bo\xEEtes de d\xE9rivation","box.see_connectors":"Connexions d\xE9taill\xE9es ci-dessous","box.carried":"d\xE9duit de la liaison","box.joined_to":"reli\xE9e \xE0","box.wire.all":"tous les fils","box.side_letter.top":"H","box.side_letter.bottom":"B","box.side_letter.left":"G","box.side_letter.right":"D","box.point.socket":"Prise","box.point.light":"Point lumineux","box.point.switch":"Interrupteur","box.point.device":"Appareil","box.point.outlet":"Sortie de c\xE2ble","box.point.other":"Point","box.point_n.socket":"prise(s)","box.point_n.light":"point(s) lumineux","box.point_n.switch":"interrupteur(s)","box.point_n.device":"appareil(s)","box.point_n.outlet":"sortie(s) de c\xE2ble","box.point_n.other":"autre(s)","box.from_board":"Tableau","box.spare":"R\xE9serve","box.unknown_dest":"? destination inconnue","box.free":"libre","box.inside":"Int\xE9rieur","box.wire.phase":"phase","box.wire.neutral":"neutre","box.wire.earth":"terre","box.wire.switched":"retour lampe","box.wire.traveler":"navettes","box.wire.other":"autre","box.wire.unknown":"fil ?","box.members_unknown":"gaines non pr\xE9cis\xE9es","box.no_connectors":"Connexions non d\xE9crites","box.also_inside":"Passe aussi par la bo\xEEte :","box.conduit":"Gaine","box.pos_unknown":"position inconnue","box.circuits":"Circuit(s)","box.circuit_unknown":"circuit inconnu","box.cable":"C\xE2ble","box.route":"Passage","box.leads_to":"M\xE8ne \xE0","box.entry_unknown":"entr\xE9e inconnue","box.connectors":"Connexions","box.unplaced":"Position inconnue :","box.n_conduits":"{n} gaine(s)","box.to_complete":"{n} \xE0 compl\xE9ter","box.path":"Desserte","box.loose":"Bo\xEEtes sur ce circuit, place dans le parcours inconnue :","box.counted":"compt\xE9s dans les bo\xEEtes : {list}","cfg.boards_layout":"Plusieurs tableaux","cfg.stacked":"Les uns sous les autres","cfg.tabs":"Onglets","el.rcd_count":"{n} diff\xE9rentiel(s)","el.to_identify":"{n} circuit(s) \xE0 identifier","el.all_identified":"Tous les circuits identifi\xE9s","el.now":"{w} en ce moment","el.warnings":"{n} point(s) \xE0 v\xE9rifier","el.alert":"Alerte : {text}","el.alerts":"{n} alerte(s)","el.d.alert":"Alerte","check.manual":"{text}","ee.f.alert":"Alerte (anomalie \xE0 signaler)","ee.f.alert_level":"Niveau","ee.alert_level.warning":"\xC0 traiter","ee.alert_level.info":"Pour information","ee.alert_hint":"Visible sur le tableau, dans \xAB alertes \xBB et dans l'entit\xE9 Alertes du tableau (pour une automatisation).","ee.alert.s1":"Prise sur un circuit \xE9clairage","ee.alert.s2":"Section de c\xE2ble insuffisante pour le calibre","ee.alert.s3":"Pas de liaison \xE0 la terre","ee.alert.s4":"Neutre commun \xE0 plusieurs circuits","ee.alert.s5":"Disjoncteur qui chauffe","ee.alert.s6":"D\xE9clenchements \xE0 r\xE9p\xE9tition","ee.alert.s7":"Trop de points d'utilisation sur le circuit","ee.alert.s8":"Rep\xE9rage absent ou faux","ee.alert.s9":"Bornier mal serr\xE9 / noirci","el.photo":"Photo du tableau","el.row":"Rang\xE9e {label}","el.kind.rcd":"Interrupteur diff\xE9rentiel","el.kind.breaker":"Disjoncteur","el.kind.rcbo":"Disjoncteur diff\xE9rentiel","el.kind.device":"Autre module","el.kind.spacer":"Emplacement vide","el.kind.meter":"Compteur","el.kind.main_breaker":"Disjoncteur de branchement","el.supply":"Arriv\xE9e","el.load":"{p} % du calibre de {a} A (230 V)","el.feeds_n":"{n} d\xE9part(s)","el.d.fed_by":"Aliment\xE9 par","el.d.fed_manual":"lien manuel","el.d.feeds":"Alimente","el.d.status":"\xC9tat","el.d.kva":"Puissance souscrite","el.d.head_only":"{ref} \xB7 disjoncteur de branchement {ma} mA, pas de diff\xE9rentiel 30 mA","el.status.active":"En service","el.status.off":"Coup\xE9 / disjonct\xE9","el.status.spare":"En r\xE9serve (pos\xE9, non raccord\xE9)","el.tag.off":"Coup\xE9","el.tag.spare":"R\xE9serve","el.spare_count":"{n} en r\xE9serve","el.off_count":"{n} coup\xE9(s)","el.board_fed_by":"Aliment\xE9 par {ref}","el.fx":"aliment\xE9 par {ref}","check.feeder_no_rcd":"D\xE9part sans diff\xE9rentiel 30 mA en amont ({sensitivity_ma} mA) : v\xE9rifier que le tableau aliment\xE9 a ses diff\xE9rentiels 30 mA","ee.f.status":"\xC9tat","ee.f.fed_by":"Aliment\xE9 par","ee.f.fed_auto":"Automatique ({ref})","ee.f.fed_none":"rien","ee.f.kva":"Puissance souscrite (kVA)","ee.f.head_rating":"Calibre (r\xE9glage)","ee.add_meter":"+ Compteur","ee.add_main_breaker":"+ Disjoncteur de branchement","ee.board_fed_by":"Tableau aliment\xE9 par","ee.fed_hint":"Par d\xE9faut un module est aliment\xE9 par le diff\xE9rentiel \xE0 sa gauche sur la rang\xE9e (ou par l'arriv\xE9e). Choisissez un autre \xE9l\xE9ment pour un c\xE2blage particulier.","ee.delete_supply":"Retirer de l'arriv\xE9e","el.d.ref":"Rep\xE8re","el.d.circuit":"Circuit","el.d.areas":"Pi\xE8ces","el.d.protected_by":"Prot\xE9g\xE9 par","el.d.no_rcd":"aucun diff\xE9rentiel en amont","el.d.measure":"Mesure","el.d.energy":"\xC9nergie","el.d.history":"24 h","el.d.notes":"Notes","el.d.warnings":"\xC0 v\xE9rifier","el.d.model":"Mod\xE8le","el.d.entities":"Entit\xE9s","el.d.cable":"c\xE2ble {s} mm\xB2","el.d.no_history":"Pas d'historique","el.d.close":"Fermer le d\xE9tail","el.sensitivity":"{ma} mA","el.type":"type {t}","el.unknown_type":"type ?","el.module_aria":"{kind} {ref} {title} {name}","ck.kind.lighting":"\xC9clairage","ck.kind.sockets":"Prises","ck.kind.dedicated":"Circuit sp\xE9cialis\xE9","ck.kind.cooking":"Cuisson","ck.kind.water_heater":"Chauffe-eau","ck.kind.heating":"Chauffage","ck.kind.feeder":"D\xE9part / sous-tableau","ck.kind.other":"Autre","ck.kind.unknown":"Non identifi\xE9","norm.title":"Rappel NF C 15-100","norm.lighting":"Disjoncteur 16 A au plus (10 A courant), c\xE2ble 1,5 mm\xB2, 8 points lumineux au plus par circuit, derri\xE8re un diff\xE9rentiel 30 mA.","norm.sockets":"16 A en 1,5 mm\xB2 : 8 prises au plus ; 20 A en 2,5 mm\xB2 : 12 prises au plus. Diff\xE9rentiel 30 mA. Cuisine : 6 prises dont 4 au-dessus du plan de travail.","norm.dedicated":"Un circuit par appareil (lave-linge, lave-vaisselle, s\xE8che-linge, four, cong\xE9lateur) : 20 A, 2,5 mm\xB2. Lave-linge : diff\xE9rentiel 30 mA type A.","norm.cooking":"Plaque ou cuisini\xE8re : circuit d\xE9di\xE9 32 A, 6 mm\xB2 en monophas\xE9, diff\xE9rentiel 30 mA type A.","norm.water_heater":"Chauffe-eau : circuit d\xE9di\xE9 20 A, 2,5 mm\xB2 (jusqu'\xE0 3 500 W), souvent command\xE9 par un contacteur heures creuses.","norm.heating":"Chauffage \xE9lectrique : 16 A en 1,5 mm\xB2 jusqu'\xE0 3 500 W, 20 A en 2,5 mm\xB2 jusqu'\xE0 4 500 W par circuit.","norm.feeder":"D\xE9part vers un tableau divisionnaire : section adapt\xE9e au calibre (en g\xE9n\xE9ral 10 mm\xB2 pour 40 A), diff\xE9rentiels 30 mA dans le tableau aliment\xE9.","norm.guess":"Calibre typique d'un circuit {kind}","ee.apply_guess":"Utiliser","ee.f.points":"Nombre de points (prises ou points lumineux)","el.d.points":"Points","el.d.points_max":"{n} ({max} au plus)","check.too_many_points":"{count} points sur ce circuit ({max} au plus) : \xE0 v\xE9rifier","check.no_rcd":"Aucun diff\xE9rentiel en amont : \xE0 v\xE9rifier","check.no_rcd_30ma":"Pas de diff\xE9rentiel 30 mA en amont ({sensitivity_ma} mA) : \xE0 v\xE9rifier","check.rcd_type_a":"Circuit cuisson / lave-linge derri\xE8re un diff\xE9rentiel type {rcd_type} ({rcd_ref}) : type A attendu, \xE0 v\xE9rifier","check.cable_rating":"Calibre {rating_a} A pour un c\xE2ble de {cable_mm2} mm\xB2 (max {max_a} A) : \xE0 v\xE9rifier","check.kind_rating":"Calibre {rating_a} A \xE9lev\xE9 pour ce type de circuit (max {max_a} A) : \xE0 v\xE9rifier","check.unidentified":"Circuit non identifi\xE9","check.too_many_breakers":"{count} disjoncteurs derri\xE8re ce diff\xE9rentiel (8 au plus conseill\xE9s) : \xE0 v\xE9rifier","check.rcd_sum":"Somme des calibres en aval ({total_a} A) \xE9lev\xE9e pour un diff\xE9rentiel de {rating_a} A (information)","check.disclaimer":"Indications inspir\xE9es de la NF C 15-100, qui ne remplacent pas un \xE9lectricien.","ee.add_module":"Ajouter un module \xE0 la rang\xE9e {label}","ee.add_row":"+ Rang\xE9e","ee.add_board":"+ Tableau","ee.delete_row":"Supprimer la rang\xE9e","ee.delete_board":"Supprimer le tableau","ee.photo_upload":"Importer la photo","ee.photo_uploading":"Envoi de la photo\u2026","ee.photo_remove":"Retirer la photo","ee.move_left":"D\xE9placer \u25C0","ee.move_right":"D\xE9placer \u25B6","ee.delete":"Supprimer","ee.select_hint":"Cliquez sur un module pour le modifier. Glisser-d\xE9poser ou \u25C0 \u25B6 pour r\xE9ordonner.","ee.board_name":"Nom du tableau","ee.board_location":"Emplacement","ee.board_area":"Pi\xE8ce","ee.row_label":"Nom de la rang\xE9e","ee.f.kind":"Type","ee.f.ref":"Rep\xE8re","ee.f.rating":"Calibre \xB7 courbe","ee.f.rcd_rating":"Calibre","ee.f.sensitivity":"Sensibilit\xE9","ee.f.rcd_type":"Type de diff\xE9rentiel","ee.f.circuit":"Circuit","ee.f.circuit_kind":"Type de circuit","ee.f.areas":"Pi\xE8ces","ee.f.power":"Capteur de puissance","ee.f.energy":"Capteur d'\xE9nergie","ee.f.switch":"Relais / sortie li\xE9e (coup\xE9 si \xE9teint)","ee.f.cable":"Section du c\xE2ble","ee.f.width":"Largeur (modules DIN)","ee.f.model":"Mod\xE8le","ee.f.notes":"Notes","ee.f.label":"Libell\xE9","ee.f.entities":"Entit\xE9s li\xE9es (s\xE9par\xE9es par des virgules)","ee.none":"\u2014","net.online":"{n} \xE9quipement(s) en ligne","net.offline":"{n} hors ligne","net.no_devices":"Aucun \xE9quipement. Passez en modification (crayon) pour en ajouter ou importer depuis OPNsense.","net.internet":"Internet","net.port":"port {n}","net.offline_short":"hors ligne","net.unplaced":"Sans port connu","net.wifi_under":"via {name}","net.vlan_tag":"VLAN {tag}","net.untagged":"non tagu\xE9","net.no_vlan":"Sans VLAN","net.devices_n":"{n} \xE9quipement(s)","net.no_switch":"Aucun switch d\xE9clar\xE9. Ajoutez une source SNMP (options de l'int\xE9gration) ou importez un fichier.","net.switch_unavailable":"Switch injoignable : derni\xE8res donn\xE9es connues.","net.port_detail":"Port {n}","net.speed":"{s}","net.poe":"PoE","net.vlans_line":"natif {pvid} \xB7 \xE9tiquet\xE9s {tagged}","net.lldp":"Voisin LLDP","net.seen":"\xC9quipements vus","net.macs":"{n} adresse(s) MAC","net.link_down":"lien coup\xE9","net.link_up":"lien actif","net.ping_unavailable":"Ping indisponible (droits ICMP) : voir le README.","net.gateway":"{name} {delay}","kind.router":"Routeur","kind.switch":"Switch","kind.ap":"Antenne Wi-Fi","kind.server":"Serveur","kind.nas":"NAS","kind.camera":"Cam\xE9ra","kind.iot":"Objet connect\xE9","kind.computer":"Ordinateur","kind.phone":"T\xE9l\xE9phone","kind.printer":"Imprimante","kind.other":"Autre","ds.tab.info":"Infos","ds.tab.firewall":"Pare-feu","ds.tab.history":"Historique","ds.close":"Fermer","ds.online":"En ligne","ds.online_ms":"En ligne \xB7 {ms} ms","ds.offline":"Hors ligne","ds.unknown":"\xC9tat inconnu","ds.blocks_today":"{n} blocage(s) sur 24 h","ds.ip":"Adresse","ds.mac":"MAC","ds.vlan":"VLAN","ds.port":"Port du switch","ds.port_value":"{port} \xB7 {switch}","ds.port_auto":"d\xE9tect\xE9","ds.port_manual":"saisi","ds.last_seen":"vu le {date}","ds.area":"Pi\xE8ce","ds.kind":"Type","ds.parent":"\xC9quipement parent","ds.sensors":"Capteurs","ds.notes":"Notes","ds.no_sensor":"aucun","fw.loading":"Analyse du pare-feu\u2026","fw.not_configured":"OPNsense n'est pas configur\xE9, ou l'analyse du pare-feu est d\xE9sactiv\xE9e (options de l'int\xE9gration).","fw.unavailable":"OPNsense est injoignable : analyse indisponible.","fw.not_an_ip":"L'analyse du pare-feu n\xE9cessite une adresse IP.","fw.what_can":"Ce que l'appareil peut faire \xB7 dans l'ordre d'application","fw.col.rule":"R\xE8gle (commentaire OPNsense)","fw.col.to":"Vers","fw.col.today":"Aujourd'hui","fw.pass":"autoris\xE9","fw.block":"bloqu\xE9","fw.own_rule":"r\xE8gle propre \xE0 l'appareil","fw.probable":"probable","fw.floating":"flottante","fw.blocked_n":"{n} bloqu\xE9e(s)","fw.default_deny":"Aucune r\xE8gle ne correspond ensuite : blocage par d\xE9faut.","fw.unreachable":"{n} r\xE8gle(s) suivante(s) jamais atteinte(s).","fw.redundant":"R\xE8gle(s) masqu\xE9e(s) car couvertes par une r\xE8gle suivante : {list}","fw.who":"Qui peut le joindre","fw.same_network":"m\xEAme r\xE9seau (non filtr\xE9)","fw.partial":"partiel","fw.nat":"Redirection NAT : port {ext} \u2192 {target}","fw.recent":"Derniers blocages","fw.col.time":"Heure","fw.col.dest":"Destination","fw.col.name":"Nom","fw.col.by":"Bloqu\xE9 par","fw.default_rule":"r\xE8gle par d\xE9faut / automatique","fw.no_blocks":"Aucun blocage r\xE9cent.","fw.readonly":"Lecture seule : rien n'est modifi\xE9 sur le routeur. Les noms viennent du journal DNS du routeur (probables).","fw.dest.any":"Internet / partout","fw.dest.router":"routeur ({ip})","fw.dest.private":"r\xE9seaux internes","fw.dest.network":"r\xE9seau {name}","fw.not":"tout sauf {x}","fw.reason.no_sequence":"ordre non garanti (sans num\xE9ro de s\xE9quence)","fw.reason.not_quick":"r\xE8gle flottante non \xAB quick \xBB","fw.reason.tagged":"r\xE8gle avec \xE9tiquette (tag)","fw.reason.route_to":"routage par passerelle","fw.reason.interface_not":"interfaces invers\xE9es","fw.reason.ports_unresolved":"ports non r\xE9solus","fw.reason.alias_url":"alias de type URL","fw.reason.alias_urltable":"alias de type URL","fw.reason.alias_urljson":"alias de type URL","fw.reason.alias_geoip":"alias GeoIP","fw.reason.alias_mac":"alias d'adresses MAC","fw.reason.alias_asn":"alias ASN","fw.reason.alias_dynipv6host":"alias IPv6 dynamique","fw.reason.alias_authgroup":"alias de groupe","fw.reason.alias_internal":"alias interne","fw.reason.alias_unresolved":"alias non r\xE9solu","fw.reason.unknown_token":"adresse inconnue","fw.reason.source_unresolved":"source ind\xE9termin\xE9e","fw.reason.destination_unresolved":"destination ind\xE9termin\xE9e","hist.presence":"Pr\xE9sence \xB7 24 h","hist.latency":"Latence \xB7 24 h","hist.none":"Aucun capteur de pr\xE9sence ou de latence pour cet \xE9quipement.","ne.add":"+ Ajouter un \xE9quipement","ne.import_opnsense":"Tout importer depuis OPNsense","ne.add_title":"Ajouter un \xE9quipement","ne.edit_title":"Modifier \xB7 {name}","ne.create":"Cr\xE9er","ne.f.name":"Nom","ne.f.host":"Adresse IP ou nom","ne.f.vlan":"R\xE9seau (VLAN)","ne.f.mac":"Adresse MAC","ne.f.switch":"Switch","ne.f.port":"Port du switch","ne.f.port_source":"Port fig\xE9 (saisi \xE0 la main)","ne.f.area":"Pi\xE8ce","ne.f.kind":"Type","ne.f.parent":"\xC9quipement parent (antenne, r\xE9p\xE9teur)","ne.f.model":"Mod\xE8le","ne.f.notes":"Notes","ne.probe":"Tester","ne.probing":"Test\u2026","ne.answers":"r\xE9pond \xB7 {ms} ms","ne.no_answer":"ne r\xE9pond pas","ne.vlan_detected":"d\xE9tect\xE9 depuis l'IP","ne.mac_detected":"lue sur le routeur ({source})","ne.port_detected":"lu sur le switch","ne.port_via":"{port} (via {via})","ne.sensors":"Capteurs \xE0 cr\xE9er","ne.s.ping":"Pr\xE9sence (ping)","ne.s.latency":"Latence","ne.s.tcp":"Port TCP","ne.s.alert":"Alerte si hors ligne plus de (min)","ne.interval":"Intervalle : {s} s \xB7 regroup\xE9s sous un appareil HA \xAB {name} \xBB.","ne.devices":"\xC9quipements d\xE9clar\xE9s","ne.col.name":"Nom","ne.col.ip":"IP","ne.col.vlan":"VLAN","ne.col.port":"Port","ne.col.sensors":"Capteurs","ne.edit":"Modifier","ne.delete":"Supprimer","ne.s.short.ping":"pr\xE9sence","ne.s.short.latency":"latence","ne.s.short.tcp":"port {p}","ne.s.short.alert":"alerte","ne.vlans":"VLAN","ne.vlan_add":"+ VLAN","ne.v.name":"Nom","ne.v.tag":"Tag","ne.v.subnet":"Sous-r\xE9seau","ne.v.color":"Couleur","ne.v.role":"R\xF4le","ne.v.access":"Acc\xE8s","ne.uplink":"Lien Internet","ne.u.isp":"Fournisseur d'acc\xE8s","ne.u.box_name":"Box","ne.u.box_ip":"IP de la box","ne.u.public_ip":"IP publique","ne.save_network":"Enregistrer","ne.import_title":"Importer depuis OPNsense","ne.import_hint":"Rien n'est \xE9crit avant \xAB Importer la s\xE9lection \xBB. Les \xE9quipements d\xE9j\xE0 d\xE9clar\xE9s sont ignor\xE9s ; seul le capteur de pr\xE9sence est activ\xE9.","ne.import_apply":"Importer la s\xE9lection","ne.import_none":"OPNsense ne propose rien \xE0 importer.","ne.exists":"d\xE9j\xE0 d\xE9clar\xE9","ne.loading":"Lecture d'OPNsense\u2026","ne.required":"Nom obligatoire."},Le={"card.name":"Home Infra Map","card.description":"Electrical boards and home network","card.loading":"Loading\u2026","card.not_configured":"The Home Infra Map integration is not configured (Settings \u2192 Devices & services).","card.error":"Error: {error}","card.retry":"Retry","view.electricity":"Electricity","view.network":"Network","nview.topology":"Topology","nview.vlan":"VLAN","nview.switch":"Switch","edit.open":"Edit","edit.close":"Leave edit mode","edit.title":"Edit \xB7 {name}","edit.cancel":"Cancel","edit.save":"Save","edit.saved":"Saved","edit.conflict":"The data was changed elsewhere. Reloading: your unsaved changes are lost.","edit.refused":"Refused: administrators only.","edit.failed":"Failed: {error}","edit.confirm_delete":'Delete "{name}"?',"edit.unsaved":"Unsaved changes","tools.export":"Export","tools.download":"Download (.yaml)","tools.choose_file":"Choose a .yaml file\u2026","tools.file_too_large":"File too large (2 MB max).","el.slots":"{used} / {capacity} modules","el.slots_unknown":"{used} modules (rail width not set)","ee.board_slots":"Modules per row (rail width)","ee.row_capacity":"Modules of this row (empty = board value)","ee.add_spacer":"Add an empty place to row {label}","check.row_overflow":"Row {row}: {used} modules on a {capacity}-module rail: to check","tools.import":"Import","tools.dashboard":"Generate an example dashboard","tools.copy":"Copy","tools.copied":"Copied","tools.close":"Close","tools.import_hint":"Paste a Home Infra Map export or a house file (boards / devices). The sections present replace the current data.","tools.import_run":"Import","tools.import_done":"Import done: {boards} board(s), {modules} modules, {vlans} VLANs, {devices} devices.","tools.dashboard_hint":"Paste this YAML into a dashboard (Edit \u2192 \u22EE \u2192 Raw configuration editor), or card by card.","el.no_board":"No board yet. Use edit mode (pencil) to create one or import a file.","el.board":"Board","box.title":"Junction boxes","be.box":"Box","be.add_box":"Box","be.new_box":"Box","be.none":"No junction box yet: \u201C+ Box\u201D to start.","be.help":"Click a \u201C+\u201D position to add a conduit, a conduit to edit it. \u201CJoin\u201D then another conduit to connect them (all wires).","be.link_pick":"Click the conduit to join to {pos} (clicking a joined one removes the join).","be.add_here":"Add a conduit at {pos}","be.add_unplaced":"Conduit (position unknown)","be.add_connector":"Wago / detailed connection","be.pick_conduit":"Select or add a conduit.","be.box_settings":"Box: name, location, number of positions","be.side_count":"Positions {side}","be.side.top":"top","be.side.bottom":"bottom","be.side.left":"left","be.side.right":"right","be.box_circuits":"Circuits going through the box (when the conduits are not described)","be.multi_hint":"Ctrl/Cmd + click to pick several; none = unknown.","be.delete_box":"Delete the box","be.k_kind":"Type","be.k_wire":"Wire","be.k_members":"Joined conduits","be.side_label":"Side","be.position":"Position","be.label":"Conduit name","be.label_ph":"e.g. grey conduit","be.joins":"Joined to (all wires)","be.unjoin":"Unjoin","be.no_join":"no join","be.join":"Join to\u2026","be.end.unknown":"? (unknown)","be.end.board":"Board (circuit origin)","be.end.box":"Another box","be.end.point":"Socket, light, appliance\u2026","be.end.spare":"Spare (empty)","be.entry":"Entry in that box","be.point_kind":"Point type","be.count":"Count","be.room":"Room","be.point_label":"Name","be.entity":"Home Assistant entity (optional)","be.conduit_more":"Conduit, cable, route, notes","be.conduit_kind":"Conduit type","be.diameter":"Diameter (mm)","be.length":"Length (m)","be.delete_conduit":"Delete the conduit","be.tab.boards":"Boards","be.tab.boxes":"Junction boxes","box.see_connectors":"Connections listed below","box.carried":"carried by the link","box.joined_to":"joined to","box.wire.all":"all wires","box.side_letter.top":"T","box.side_letter.bottom":"B","box.side_letter.left":"L","box.side_letter.right":"R","box.point.socket":"Socket","box.point.light":"Light point","box.point.switch":"Switch","box.point.device":"Appliance","box.point.outlet":"Cable outlet","box.point.other":"Point","box.point_n.socket":"socket(s)","box.point_n.light":"light point(s)","box.point_n.switch":"switch(es)","box.point_n.device":"appliance(s)","box.point_n.outlet":"cable outlet(s)","box.point_n.other":"other","box.from_board":"Board","box.spare":"Spare","box.unknown_dest":"? unknown destination","box.free":"free","box.inside":"Inside","box.wire.phase":"line","box.wire.neutral":"neutral","box.wire.earth":"earth","box.wire.switched":"switched line","box.wire.traveler":"travelers","box.wire.other":"other","box.wire.unknown":"wire ?","box.members_unknown":"conduits not specified","box.no_connectors":"Connections not described","box.also_inside":"Also goes through the box:","box.conduit":"Conduit","box.pos_unknown":"position unknown","box.circuits":"Circuit(s)","box.circuit_unknown":"unknown circuit","box.cable":"Cable","box.route":"Route","box.leads_to":"Leads to","box.entry_unknown":"entry unknown","box.connectors":"Connections","box.unplaced":"Position unknown:","box.n_conduits":"{n} conduit(s)","box.to_complete":"{n} to complete","box.path":"Path","box.loose":"Boxes on this circuit, place in the path unknown:","box.counted":"counted in the boxes: {list}","cfg.boards_layout":"Several boards","cfg.stacked":"One below the other","cfg.tabs":"Tabs","el.rcd_count":"{n} RCD(s)","el.to_identify":"{n} circuit(s) to identify","el.all_identified":"All circuits identified","el.now":"{w} right now","el.warnings":"{n} point(s) to check","el.alert":"Alert: {text}","el.alerts":"{n} alert(s)","el.d.alert":"Alert","check.manual":"{text}","ee.f.alert":"Alert (issue to report)","ee.f.alert_level":"Level","ee.alert_level.warning":"To fix","ee.alert_level.info":"For information","ee.alert_hint":"Shown on the board, in the alerts list and in the Alerts entity of the board (for automations).","ee.alert.s1":"Socket on a lighting circuit","ee.alert.s2":"Cable too thin for the rating","ee.alert.s3":"No earth connection","ee.alert.s4":"Neutral shared by several circuits","ee.alert.s5":"Breaker running hot","ee.alert.s6":"Repeated tripping","ee.alert.s7":"Too many outlets on the circuit","ee.alert.s8":"Missing or wrong label","ee.alert.s9":"Loose or blackened terminal","el.photo":"Board photo","el.row":"Row {label}","el.kind.rcd":"Residual current device","el.kind.breaker":"Circuit breaker","el.kind.rcbo":"RCBO","el.kind.device":"Other module","el.kind.spacer":"Empty slot","el.kind.meter":"Utility meter","el.kind.main_breaker":"Main breaker","el.supply":"Service entrance","el.load":"{p} % of the {a} A rating (230 V)","el.feeds_n":"{n} departure(s)","el.d.fed_by":"Fed by","el.d.fed_manual":"manual link","el.d.feeds":"Feeds","el.d.status":"State","el.d.kva":"Subscribed power","el.d.head_only":"{ref} \xB7 main breaker {ma} mA, no 30 mA RCD","el.status.active":"In service","el.status.off":"Off / tripped","el.status.spare":"Spare (installed, not wired)","el.tag.off":"Off","el.tag.spare":"Spare","el.spare_count":"{n} spare","el.off_count":"{n} off","el.board_fed_by":"Fed by {ref}","el.fx":"fed by {ref}","check.feeder_no_rcd":"Feeder without a 30 mA RCD upstream ({sensitivity_ma} mA): check that the fed board has its own 30 mA RCDs","ee.f.status":"State","ee.f.fed_by":"Fed by","ee.f.fed_auto":"Automatic ({ref})","ee.f.fed_none":"nothing","ee.f.kva":"Subscribed power (kVA)","ee.f.head_rating":"Rating (setting)","ee.add_meter":"+ Meter","ee.add_main_breaker":"+ Main breaker","ee.board_fed_by":"Board fed by","ee.fed_hint":"By default a module is fed by the RCD on its left on the row (or by the service entrance). Pick another element for special wiring.","ee.delete_supply":"Remove from the entrance","el.d.ref":"Reference","el.d.circuit":"Circuit","el.d.areas":"Areas","el.d.protected_by":"Protected by","el.d.no_rcd":"no RCD upstream","el.d.measure":"Measurement","el.d.energy":"Energy","el.d.history":"24 h","el.d.notes":"Notes","el.d.warnings":"To check","el.d.model":"Model","el.d.entities":"Entities","el.d.cable":"{s} mm\xB2 cable","el.d.no_history":"No history","el.d.close":"Close details","el.sensitivity":"{ma} mA","el.type":"type {t}","el.unknown_type":"type ?","el.module_aria":"{kind} {ref} {title} {name}","ck.kind.lighting":"Lighting","ck.kind.sockets":"Sockets","ck.kind.dedicated":"Dedicated circuit","ck.kind.cooking":"Cooking","ck.kind.water_heater":"Water heater","ck.kind.heating":"Heating","ck.kind.feeder":"Feeder / sub-board","ck.kind.other":"Other","ck.kind.unknown":"Unidentified","norm.title":"NF C 15-100 reminder","norm.lighting":"Breaker 16 A at most (10 A usual), 1.5 mm\xB2 cable, at most 8 light points per circuit, behind a 30 mA RCD.","norm.sockets":"16 A on 1.5 mm\xB2: 8 sockets at most; 20 A on 2.5 mm\xB2: 12 sockets at most. 30 mA RCD. Kitchen: 6 sockets, 4 of them above the worktop.","norm.dedicated":"One circuit per appliance (washing machine, dishwasher, dryer, oven, freezer): 20 A, 2.5 mm\xB2. Washing machine: 30 mA type A RCD.","norm.cooking":"Hob or cooker: dedicated circuit 32 A, 6 mm\xB2 single phase, 30 mA type A RCD.","norm.water_heater":"Water heater: dedicated circuit 20 A, 2.5 mm\xB2 (up to 3,500 W), often driven by an off-peak contactor.","norm.heating":"Electric heating: 16 A on 1.5 mm\xB2 up to 3,500 W, 20 A on 2.5 mm\xB2 up to 4,500 W per circuit.","norm.feeder":"Feeder to a sub-board: cable sized for the rating (usually 10 mm\xB2 for 40 A), 30 mA RCDs in the fed board.","norm.guess":"Usual rating of a {kind} circuit","ee.apply_guess":"Use","ee.f.points":"Number of points (sockets or light points)","el.d.points":"Points","el.d.points_max":"{n} ({max} at most)","check.too_many_points":"{count} points on this circuit ({max} at most): to check","check.no_rcd":"No RCD upstream: to check","check.no_rcd_30ma":"No 30 mA RCD upstream ({sensitivity_ma} mA): to check","check.rcd_type_a":"Cooking / washing machine circuit behind a type {rcd_type} RCD ({rcd_ref}): type A expected, to check","check.cable_rating":"{rating_a} A rating on a {cable_mm2} mm\xB2 cable (max {max_a} A): to check","check.kind_rating":"{rating_a} A is high for this kind of circuit (max {max_a} A): to check","check.unidentified":"Unidentified circuit","check.too_many_breakers":"{count} breakers behind this RCD (8 at most advised): to check","check.rcd_sum":"Sum of downstream ratings ({total_a} A) is high for a {rating_a} A RCD (information)","check.disclaimer":"Hints inspired by the French NF C 15-100 standard; they do not replace an electrician.","ee.add_module":"Add a module to row {label}","ee.add_row":"+ Row","ee.add_board":"+ Board","ee.delete_row":"Delete row","ee.delete_board":"Delete board","ee.photo_upload":"Upload photo","ee.photo_uploading":"Uploading photo\u2026","ee.photo_remove":"Remove photo","ee.move_left":"Move \u25C0","ee.move_right":"Move \u25B6","ee.delete":"Delete","ee.select_hint":"Click a module to edit it. Drag and drop or \u25C0 \u25B6 to reorder.","ee.board_name":"Board name","ee.board_location":"Location","ee.board_area":"Area","ee.row_label":"Row name","ee.f.kind":"Kind","ee.f.ref":"Reference","ee.f.rating":"Rating \xB7 curve","ee.f.rcd_rating":"Rating","ee.f.sensitivity":"Sensitivity","ee.f.rcd_type":"RCD type","ee.f.circuit":"Circuit","ee.f.circuit_kind":"Circuit kind","ee.f.areas":"Areas","ee.f.power":"Power sensor","ee.f.energy":"Energy sensor","ee.f.switch":"Linked switch / relay (off when off)","ee.f.cable":"Cable cross-section","ee.f.width":"Width (DIN modules)","ee.f.model":"Model","ee.f.notes":"Notes","ee.f.label":"Label","ee.f.entities":"Linked entities (comma separated)","ee.none":"\u2014","net.online":"{n} device(s) online","net.offline":"{n} offline","net.no_devices":"No device yet. Use edit mode (pencil) to add some or import from OPNsense.","net.internet":"Internet","net.port":"port {n}","net.offline_short":"offline","net.unplaced":"No known port","net.wifi_under":"via {name}","net.vlan_tag":"VLAN {tag}","net.untagged":"untagged","net.no_vlan":"No VLAN","net.devices_n":"{n} device(s)","net.no_switch":"No switch declared. Add an SNMP source (integration options) or import a file.","net.switch_unavailable":"Switch unreachable: last known data.","net.port_detail":"Port {n}","net.speed":"{s}","net.poe":"PoE","net.vlans_line":"native {pvid} \xB7 tagged {tagged}","net.lldp":"LLDP neighbour","net.seen":"Devices seen","net.macs":"{n} MAC address(es)","net.link_down":"link down","net.link_up":"link up","net.ping_unavailable":"Ping unavailable (ICMP permissions): see the README.","net.gateway":"{name} {delay}","kind.router":"Router","kind.switch":"Switch","kind.ap":"Wi-Fi access point","kind.server":"Server","kind.nas":"NAS","kind.camera":"Camera","kind.iot":"IoT device","kind.computer":"Computer","kind.phone":"Phone","kind.printer":"Printer","kind.other":"Other","ds.tab.info":"Info","ds.tab.firewall":"Firewall","ds.tab.history":"History","ds.close":"Close","ds.online":"Online","ds.online_ms":"Online \xB7 {ms} ms","ds.offline":"Offline","ds.unknown":"Unknown state","ds.blocks_today":"{n} block(s) over 24 h","ds.ip":"Address","ds.mac":"MAC","ds.vlan":"VLAN","ds.port":"Switch port","ds.port_value":"{port} \xB7 {switch}","ds.port_auto":"detected","ds.port_manual":"manual","ds.last_seen":"seen {date}","ds.area":"Area","ds.kind":"Kind","ds.parent":"Parent device","ds.sensors":"Sensors","ds.notes":"Notes","ds.no_sensor":"none","fw.loading":"Analysing the firewall\u2026","fw.not_configured":"OPNsense is not configured, or firewall analysis is disabled (integration options).","fw.unavailable":"OPNsense is unreachable: analysis unavailable.","fw.not_an_ip":"Firewall analysis needs an IP address.","fw.what_can":"What the device can do \xB7 in evaluation order","fw.col.rule":"Rule (OPNsense description)","fw.col.to":"To","fw.col.today":"Today","fw.pass":"allowed","fw.block":"blocked","fw.own_rule":"rule specific to this device","fw.probable":"probable","fw.floating":"floating","fw.blocked_n":"{n} blocked","fw.default_deny":"No rule matches afterwards: blocked by default.","fw.unreachable":"{n} following rule(s) never reached.","fw.redundant":"Rule(s) hidden because a later rule covers them: {list}","fw.who":"Who can reach it","fw.same_network":"same network (not filtered)","fw.partial":"partial","fw.nat":"NAT forward: port {ext} \u2192 {target}","fw.recent":"Recent blocks","fw.col.time":"Time","fw.col.dest":"Destination","fw.col.name":"Name","fw.col.by":"Blocked by","fw.default_rule":"default / automatic rule","fw.no_blocks":"No recent block.","fw.readonly":"Read-only: nothing is changed on the router. Names come from the router DNS log (probable).","fw.dest.any":"Internet / anywhere","fw.dest.router":"router ({ip})","fw.dest.private":"internal networks","fw.dest.network":"{name} network","fw.not":"anything but {x}","fw.reason.no_sequence":"order not guaranteed (no sequence number)","fw.reason.not_quick":"non-quick floating rule","fw.reason.tagged":"tagged rule","fw.reason.route_to":"policy routing","fw.reason.interface_not":"inverted interfaces","fw.reason.ports_unresolved":"unresolved ports","fw.reason.alias_url":"URL alias","fw.reason.alias_urltable":"URL alias","fw.reason.alias_urljson":"URL alias","fw.reason.alias_geoip":"GeoIP alias","fw.reason.alias_mac":"MAC alias","fw.reason.alias_asn":"ASN alias","fw.reason.alias_dynipv6host":"dynamic IPv6 alias","fw.reason.alias_authgroup":"group alias","fw.reason.alias_internal":"internal alias","fw.reason.alias_unresolved":"unresolved alias","fw.reason.unknown_token":"unknown address","fw.reason.source_unresolved":"undetermined source","fw.reason.destination_unresolved":"undetermined destination","hist.presence":"Presence \xB7 24 h","hist.latency":"Latency \xB7 24 h","hist.none":"No presence or latency sensor for this device.","ne.add":"+ Add a device","ne.import_opnsense":"Import everything from OPNsense","ne.add_title":"Add a device","ne.edit_title":"Edit \xB7 {name}","ne.create":"Create","ne.f.name":"Name","ne.f.host":"IP address or host name","ne.f.vlan":"Network (VLAN)","ne.f.mac":"MAC address","ne.f.switch":"Switch","ne.f.port":"Switch port","ne.f.port_source":"Pin the port (manual)","ne.f.area":"Area","ne.f.kind":"Kind","ne.f.parent":"Parent device (access point, repeater)","ne.f.model":"Model","ne.f.notes":"Notes","ne.probe":"Test","ne.probing":"Testing\u2026","ne.answers":"answers \xB7 {ms} ms","ne.no_answer":"no answer","ne.vlan_detected":"detected from the IP","ne.mac_detected":"read on the router ({source})","ne.port_detected":"read on the switch","ne.port_via":"{port} (via {via})","ne.sensors":"Sensors to create","ne.s.ping":"Presence (ping)","ne.s.latency":"Latency","ne.s.tcp":"TCP port","ne.s.alert":"Alert when offline for more than (min)","ne.interval":'Interval: {s} s \xB7 grouped under an HA device "{name}".',"ne.devices":"Declared devices","ne.col.name":"Name","ne.col.ip":"IP","ne.col.vlan":"VLAN","ne.col.port":"Port","ne.col.sensors":"Sensors","ne.edit":"Edit","ne.delete":"Delete","ne.s.short.ping":"presence","ne.s.short.latency":"latency","ne.s.short.tcp":"port {p}","ne.s.short.alert":"alert","ne.vlans":"VLANs","ne.vlan_add":"+ VLAN","ne.v.name":"Name","ne.v.tag":"Tag","ne.v.subnet":"Subnet","ne.v.color":"Colour","ne.v.role":"Role","ne.v.access":"Access","ne.uplink":"Internet link","ne.u.isp":"Internet provider","ne.u.box_name":"Box","ne.u.box_ip":"Box IP","ne.u.public_ip":"Public IP","ne.save_network":"Save","ne.import_title":"Import from OPNsense","ne.import_hint":'Nothing is written before "Import selection". Devices already declared are skipped; only the presence sensor is enabled.',"ne.import_apply":"Import selection","ne.import_none":"OPNsense has nothing to import.","ne.exists":"already declared","ne.loading":"Reading OPNsense\u2026","ne.required":"Name is required."},Nn={fr:ei,en:Le};function ut(e){let t=e?.locale?.language??e?.language??(typeof navigator<"u"?navigator.language:"fr");return String(t||"fr").split("-")[0].toLowerCase()==="fr"?"fr":"en"}function pe(e){let t=Nn[e]??Le;return(i,n)=>{let s=t[i]??Le[i]??i;if(n)for(let[o,d]of Object.entries(n))s=s.split(`{${o}}`).join(d==null?"?":String(d));return s}}Object.keys(ei),Object.keys(Le);var $e=on`
  :host {
    display: block;
    --him-ok: var(--success-color, #2e9d57);
    --him-warn: var(--warning-color, #d98a00);
    --him-bad: var(--error-color, #d23c3c);
    --him-accent: var(--primary-color, #0b6bcb);
    --him-muted: var(--secondary-text-color, #68737d);
    --him-line: var(--divider-color, #d7dce1);
    --him-card: var(--card-background-color, #fff);
    --him-ink: var(--primary-text-color, #1c2126);
    --him-rail: color-mix(in srgb, var(--him-ink) 8%, var(--him-card));
    --him-mod: color-mix(in srgb, var(--him-ink) 3%, var(--him-card));
    --him-diff: color-mix(in srgb, var(--him-accent) 18%, var(--him-card));
    --him-diff-ink: color-mix(in srgb, var(--him-accent) 75%, var(--him-ink));
    --him-dev: color-mix(in srgb, #f2b233 24%, var(--him-card));
    --him-dev-ink: color-mix(in srgb, #8a5c00 70%, var(--him-ink));
    --him-indent: 22px;
    --him-mono: ui-monospace, 'Roboto Mono', SFMono-Regular, Menlo, monospace;
  }
  ha-card {
    overflow: hidden;
    color: var(--him-ink);
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 14px 16px 8px;
    flex-wrap: wrap;
  }
  .title {
    font-size: 18px;
    font-weight: 500;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .head-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .body {
    padding: 4px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .seg {
    display: inline-flex;
    border: 1px solid var(--him-line);
    border-radius: 8px;
    overflow: hidden;
    font-size: 13px;
  }
  .seg button {
    all: unset;
    cursor: pointer;
    padding: 4px 10px;
    color: var(--him-muted);
  }
  .seg button[aria-pressed='true'],
  .seg button[aria-selected='true'] {
    background: var(--him-accent);
    color: var(--text-primary-color, #fff);
  }
  button:focus-visible,
  .seg button:focus-visible,
  [tabindex]:focus-visible,
  select:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--him-accent);
    outline-offset: 2px;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid var(--him-line);
    border-radius: 99px;
    padding: 3px 10px;
    font-size: 13px;
    background: var(--him-card);
    color: var(--him-ink);
  }
  button.chip {
    cursor: pointer;
    font: inherit;
    font-size: 13px;
  }
  .chip.warn {
    border-color: var(--him-warn);
    color: color-mix(in srgb, var(--him-warn) 70%, var(--him-ink));
  }
  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--him-ok);
    flex: none;
    display: inline-block;
  }
  .dot.warn {
    background: var(--him-warn);
  }
  .dot.bad {
    background: var(--him-bad);
  }
  .dot.off {
    background: var(--him-muted);
  }
  .num {
    font-variant-numeric: tabular-nums;
    font-family: var(--him-mono);
    font-size: 12.5px;
  }
  .muted {
    color: var(--him-muted);
  }
  .small {
    font-size: 12px;
  }
  h3 {
    font-size: 13px;
    margin: 6px 0 0;
    color: var(--him-muted);
    font-weight: 500;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }
  .empty {
    padding: 12px;
    color: var(--him-muted);
    border: 1px dashed var(--him-line);
    border-radius: 10px;
  }
  .banner {
    padding: 8px 10px;
    border-radius: 8px;
    font-size: 13px;
    background: color-mix(in srgb, var(--him-bad) 12%, var(--him-card));
    border: 1px solid color-mix(in srgb, var(--him-bad) 45%, var(--him-card));
  }
  .banner.info {
    background: color-mix(in srgb, var(--him-accent) 10%, var(--him-card));
    border-color: color-mix(in srgb, var(--him-accent) 40%, var(--him-card));
  }
  .btn {
    border: 1px solid var(--him-line);
    border-radius: 7px;
    padding: 5px 10px;
    font: inherit;
    font-size: 13px;
    background: var(--him-card);
    color: var(--him-ink);
    cursor: pointer;
    min-height: 30px;
  }
  .btn:disabled {
    opacity: 0.5;
    cursor: default;
  }
  .btn.pri {
    background: var(--him-accent);
    border-color: var(--him-accent);
    color: var(--text-primary-color, #fff);
  }
  .btn.danger {
    color: var(--him-bad);
    border-color: color-mix(in srgb, var(--him-bad) 50%, var(--him-line));
  }
  .icon-btn {
    all: unset;
    cursor: pointer;
    width: 32px;
    height: 32px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: var(--him-muted);
  }
  .icon-btn:hover {
    background: color-mix(in srgb, var(--him-ink) 8%, transparent);
  }
  .btns {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  select.sel,
  input.inp,
  textarea.inp {
    border: 1px solid var(--him-line);
    border-radius: 6px;
    padding: 6px 8px;
    background: var(--him-card);
    color: var(--him-ink);
    font: inherit;
    font-size: 13px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
  }
  input.inp[type='color'] {
    padding: 1px;
    height: 30px;
  }
  input.inp[type='checkbox'] {
    width: auto;
  }
  textarea.inp {
    font-family: var(--him-mono);
    font-size: 12px;
  }
  .f {
    display: flex;
    flex-direction: column;
    gap: 3px;
    font-size: 13px;
  }
  .f > label,
  .f > .lbl {
    font-size: 11.5px;
    color: var(--him-muted);
  }
  .hint {
    font-size: 11.5px;
  }
  .hint.ok {
    color: var(--him-ok);
  }
  .hint.bad {
    color: var(--him-bad);
  }
  .ent {
    font-family: var(--him-mono);
    font-size: 11.5px;
    color: var(--him-muted);
    word-break: break-all;
  }
  button.ent {
    all: unset;
    font-family: var(--him-mono);
    font-size: 11.5px;
    color: var(--him-accent);
    cursor: pointer;
    word-break: break-all;
  }
  .detail {
    border: 1px solid var(--him-line);
    border-radius: 10px;
    padding: 10px 12px;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 14px;
    font-size: 13.5px;
    margin: 0;
  }
  .detail dt {
    color: var(--him-muted);
  }
  .detail dd {
    margin: 0;
    min-width: 0;
  }
  .scroll {
    overflow-x: auto;
  }
  table.tbl {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  .tbl td,
  .tbl th {
    border-bottom: 1px solid var(--him-line);
    padding: 5px 6px;
    text-align: left;
    vertical-align: top;
  }
  .tbl th {
    color: var(--him-muted);
    font-weight: 500;
    font-size: 11.5px;
  }
  .tbl tr.hl {
    background: color-mix(in srgb, var(--him-ok) 10%, transparent);
  }
  .act {
    display: inline-flex;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
  }
  .act.pass {
    background: var(--him-ok);
  }
  .act.block {
    background: var(--him-bad);
  }
  .badge {
    display: inline-block;
    font-size: 10.5px;
    border-radius: 99px;
    padding: 0 6px;
    border: 1px solid var(--him-line);
    color: var(--him-muted);
    white-space: nowrap;
  }
  .badge.warn {
    border-color: var(--him-warn);
    color: color-mix(in srgb, var(--him-warn) 70%, var(--him-ink));
  }
  .warnlist {
    margin: 0;
    padding-left: 18px;
    font-size: 13px;
  }
  .warnlist li.warning::marker {
    color: var(--him-warn);
  }
  .warnlist li.manual {
    font-weight: 500;
  }
  .norm {
    font-size: 12.5px;
    line-height: 1.35;
    border-left: 3px solid var(--him-accent);
    padding: 2px 0 2px 8px;
  }
  div.norm .btn {
    margin-left: 6px;
    padding: 2px 8px;
  }
  .alert-text {
    white-space: pre-line;
    color: color-mix(in srgb, var(--him-warn) 75%, var(--him-ink));
    font-weight: 500;
  }
  .alert-text.info {
    color: var(--him-ink);
    font-weight: 400;
  }

  /* junction boxes */
  .bx-tiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 8px;
  }
  .bx-tile {
    display: flex;
    flex-direction: column;
    gap: 2px;
    text-align: left;
    font: inherit;
    color: inherit;
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    border-radius: 10px;
    padding: 8px 10px;
    cursor: pointer;
  }
  .bx-tile.sel {
    border: 2px solid var(--primary-color, #03a9f4);
    padding: 7px 9px;
  }
  .bx-tile-n {
    font-weight: 600;
  }
  .bx-tile-c {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
  }
  .warn-t {
    color: var(--warning-color, #ff9800);
  }
  .c {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 2px;
    flex: none;
  }
  .bx {
    margin-top: 10px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    border-radius: 12px;
    padding: 10px 12px;
  }
  .bx-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 6px;
  }
  .bx-svg {
    display: block;
    width: 100%;
    margin: 6px auto;
    overflow: visible;
  }
  .bx-rect {
    fill: rgba(127, 127, 127, 0.05);
    stroke: #78716c;
    stroke-width: 3;
  }
  .bx-center {
    fill: var(--secondary-text-color, #888);
    font-size: 12px;
  }
  .bx-join {
    fill: none;
    stroke-width: 5;
    stroke-linecap: round;
    opacity: 0.85;
  }
  .bx-sg {
    cursor: pointer;
    outline: none;
  }
  .bx-sg circle {
    fill: var(--card-background-color, #fff);
    stroke: #9aa1a9;
    stroke-width: 3;
  }
  .bx-sg.free {
    cursor: default;
  }
  .bx-sg.free.add {
    cursor: pointer;
  }
  .bx-sg.free.add:hover circle {
    stroke: var(--primary-color, #03a9f4);
  }
  .bx-sg.linkfrom circle:not(.bx-halo) {
    stroke-dasharray: 5 3;
    stroke-width: 4;
  }
  .bx-sg.free circle,
  .bx-sg.spare circle {
    stroke-dasharray: 4 3;
  }
  .bx-sg.unk circle {
    stroke-dasharray: 2 3;
  }
  .bx-sg circle.bx-halo {
    fill: none;
    stroke: var(--primary-color, #03a9f4);
    stroke-width: 4;
    opacity: 0.4;
    stroke-dasharray: none;
  }
  .bx-sg:focus-visible circle:not(.bx-halo) {
    stroke-width: 5;
  }
  .bx-sg circle.bx-al {
    fill: var(--him-warn, #ff9800);
    stroke: none;
  }
  .bx-al-t {
    font: 700 9px sans-serif;
    fill: #000;
  }
  .bx-dt {
    font-size: 11px;
    font-weight: 700;
    fill: var(--primary-text-color, #222);
  }
  .bx-sg.free .bx-dt,
  .bx-sg.spare .bx-dt {
    font-weight: 500;
    fill: var(--secondary-text-color, #888);
  }
  .bx-st {
    font-size: 12px;
    fill: var(--primary-text-color, #222);
  }
  .bx-st.muted {
    fill: var(--secondary-text-color, #888);
  }
  .bx-more {
    font-size: 9px;
    fill: var(--secondary-text-color, #888);
  }
  .bx-node-dot {
    stroke: var(--card-background-color, #fff);
    stroke-width: 2;
  }
  .bx-draw {
    display: grid;
    grid-template-columns: minmax(80px, 170px) minmax(160px, 1fr) minmax(80px, 170px);
    grid-template-rows: auto minmax(150px, auto) auto;
    margin: 8px 0;
  }
  .bx-side {
    display: flex;
    gap: 6px;
    justify-content: center;
  }
  .bx-side.top {
    align-items: flex-end;
  }
  .bx-side.bottom {
    align-items: flex-start;
  }
  .bx-side.left,
  .bx-side.right {
    flex-direction: column;
    justify-content: center;
  }
  .bx-g {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    background: none;
    border: 0;
    padding: 2px;
    font: inherit;
    color: inherit;
    cursor: pointer;
    max-width: 120px;
    text-align: center;
  }
  .bx-g.free {
    cursor: default;
  }
  .bx-side.top .bx-g {
    flex-direction: column-reverse;
  }
  .bx-side.left .bx-g {
    flex-direction: row-reverse;
    text-align: right;
    max-width: none;
    justify-content: flex-start;
    align-self: flex-end;
  }
  .bx-side.right .bx-g {
    flex-direction: row;
    text-align: left;
    max-width: none;
    align-self: flex-start;
  }
  .bx-unplaced .bx-g {
    flex-direction: row;
    max-width: none;
    text-align: left;
  }
  .bx-dot {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 3px solid #9aa1a9;
    background: var(--card-background-color, #fff);
    display: grid;
    place-items: center;
    font-weight: 700;
    font-size: 11px;
    flex: none;
    box-sizing: border-box;
    position: relative;
  }
  .bx-dot sup {
    position: absolute;
    top: -6px;
    right: -8px;
    font-size: 9px;
  }
  .bx-dot.free,
  .bx-dot.spare {
    border-style: dashed;
    color: var(--secondary-text-color, #888);
    font-weight: 500;
  }
  .bx-dot.unk {
    border-color: #9aa1a9;
    border-style: dotted;
  }
  .bx-dot.sel {
    box-shadow: 0 0 0 4px rgba(3, 169, 244, 0.35);
  }
  .bx-dot.al {
    box-shadow: 0 0 0 3px rgba(255, 152, 0, 0.5);
  }
  .bx-lbl {
    font-size: 11px;
    line-height: 1.2;
    overflow-wrap: break-word;
    hyphens: auto;
  }
  .bx-side.top .bx-g,
  .bx-side.bottom .bx-g {
    min-width: 58px;
  }
  .bx-ic {
    --mdc-icon-size: 14px;
    margin-right: 2px;
  }
  .bx-in {
    border: 3px solid #78716c;
    border-radius: 10px;
    padding: 8px 10px;
    margin: 4px;
    background: repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(127, 127, 127, 0.06) 8px, rgba(127, 127, 127, 0.06) 16px);
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 12px;
  }
  .bx-in-t {
    font-weight: 600;
  }
  .bx-k {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    border-radius: 6px;
    padding: 2px 6px;
  }
  .bx-k .bx-sw {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }
  .bx-unplaced {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    padding: 6px;
    border: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.4));
    border-radius: 8px;
  }
  .bx-tree,
  .bx-tree ul {
    list-style: none;
    margin: 0;
    padding-left: 0;
  }
  .bx-tree ul {
    padding-left: 16px;
    margin-left: 6px;
    border-left: 2px solid var(--divider-color, rgba(127, 127, 127, 0.3));
  }
  .bx-node {
    font-weight: 600;
  }

  /* boards one below the other */
  .board-section + .board-section {
    margin-top: 20px;
    padding-top: 12px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
  }
  .board-title {
    margin: 0 0 8px;
    font-size: 1.05em;
    font-weight: 600;
  }

  /* electrical board */
  .board {
    background: var(--him-rail);
    border-radius: 10px;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .rail {
    /* one grid column per DIN slot; modules span their width */
    --him-slot: 60px;
    /* below this a slot cannot show "C10": the rail scrolls instead */
    --him-slot-min: 48px;
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: auto;
    justify-content: start;
    gap: 3px;
    align-items: stretch;
    background: var(--him-card);
    border-radius: 7px;
    padding: 5px;
    overflow-x: auto;
    min-height: 86px;
  }
  .rl {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    font-size: 10px;
    color: var(--him-muted);
    padding: 0 2px;
    flex: none;
    text-align: center;
  }
  .m {
    all: unset;
    box-sizing: border-box;
    min-width: 0;
    min-height: 84px;
    border: 1px solid var(--him-line);
    border-radius: 5px;
    background: var(--him-mod);
    padding: 4px 5px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    position: relative;
    cursor: pointer;
    overflow: hidden;
    color: var(--him-ink);
  }
  .m b {
    font-size: 13px;
    line-height: 1.15;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    /* break between words; split a word only when it cannot fit at all */
    overflow-wrap: break-word;
    padding-right: 8px;
  }
  /* ratings ("C10", "40A") never break */
  .m:not(.s) b {
    white-space: nowrap;
    overflow-wrap: normal;
  }
  /* device titles are words ("Shelly", "Prise"), not short ratings */
  .m.s b {
    font-size: 12px;
    letter-spacing: -0.01em;
    overflow-wrap: normal;
  }
  .m.s:not(:has(.led)) b {
    padding-right: 0;
  }
  .m small {
    font-size: 10.5px;
    line-height: 1.15;
    color: var(--him-muted);
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    hyphens: auto;
    overflow-wrap: anywhere;
  }
  .m .w {
    white-space: nowrap;
    margin-top: auto;
    font-family: var(--him-mono);
    font-size: 11px;
    font-weight: 500;
  }
  .m .led {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--him-muted);
  }
  .m .led.on {
    background: var(--him-ok);
  }
  .m .wmark {
    position: absolute;
    bottom: 4px;
    right: 4px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--him-warn);
  }
  .m.d {
    background: var(--him-diff);
    color: var(--him-diff-ink);
    border-color: transparent;
  }
  .m.d small {
    color: var(--him-diff-ink);
  }
  .m.s {
    background: var(--him-dev);
    color: var(--him-dev-ink);
    border-color: transparent;
  }
  .m.s small {
    color: var(--him-dev-ink);
  }
  .m.u {
    border-style: dashed;
    border-color: color-mix(in srgb, var(--him-ink) 35%, var(--him-card));
  }
  .m.sp {
    background: transparent;
    border-style: dotted;
  }
  /* free DIN slot of a rail whose width is known */
  .m.free {
    background: transparent;
    border: 1px dashed color-mix(in srgb, var(--him-line) 60%, transparent);
    cursor: default;
  }
  .rail.over {
    box-shadow: inset 0 0 0 2px var(--him-warn);
  }
  .rail .cell {
    display: flex;
    min-width: 0;
  }
  .rail .cell > .m {
    width: 100%;
  }
  .rail-meta {
    font-size: 11px;
    color: var(--him-muted);
    margin: -2px 0 2px 4px;
  }
  .rail-meta.over {
    color: var(--him-warn);
    font-weight: 500;
  }
  .add.add-sp {
    font-size: 16px;
  }
  /* switched off / tripped: lever down */
  .m.off {
    border-color: var(--him-bad);
    filter: saturate(0.35);
  }
  /* spare: installed for future works, not wired */
  .m.spare {
    background: repeating-linear-gradient(
      135deg,
      var(--him-mod) 0 6px,
      color-mix(in srgb, var(--him-line) 70%, var(--him-mod)) 6px 8px
    );
    border-style: dashed;
    color: var(--him-muted);
  }
  .tag {
    align-self: flex-start;
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    padding: 0 4px;
    border-radius: 3px;
    line-height: 14px;
    white-space: nowrap;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    box-sizing: border-box;
  }
  .m .tag {
    margin-top: auto;
  }
  .m .tag + .w {
    margin-top: 0;
  }
  .tag.off {
    background: var(--him-bad);
    color: #fff;
  }
  .tag.spare {
    background: var(--him-line);
    color: var(--him-ink);
  }
  .tag.inline {
    display: inline-block;
    font-size: 11px;
  }
  /* alert written by the owner */
  .m.al,
  .sup.al {
    border: 2px solid var(--him-warn);
  }
  .m.al.al-info,
  .sup.al.al-info {
    border-color: var(--him-accent);
  }
  .amark-chip {
    display: inline-block;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--him-warn);
    color: #000;
    font: 700 10px/14px var(--him-mono, monospace);
    text-align: center;
  }
  .amark {
    position: absolute;
    bottom: 3px;
    right: 3px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: var(--him-warn);
    color: #000;
    font: 700 11px/15px var(--him-mono, monospace);
    text-align: center;
  }
  .al-info .amark {
    background: var(--him-accent);
    color: #fff;
  }
  .sup .amark {
    position: static;
    flex: none;
  }
  /* explicit feed (not the RCD on the left) */
  .m .fxmark {
    position: absolute;
    top: 2px;
    right: 14px;
    font-size: 11px;
    line-height: 1;
    color: var(--him-accent);
    font-weight: 700;
  }
  .m.fx {
    border-left: 3px solid var(--him-accent);
  }
  /* feed links of the selected module */
  .board.linking .m:not(.up):not(.down):not(.sel):not(.free),
  .board.linking .sup:not(.up):not(.down):not(.sel) {
    opacity: 0.4;
  }
  .m.up,
  .sup.up {
    box-shadow: inset 0 0 0 2px var(--him-accent);
  }
  .m.down,
  .sup.down {
    box-shadow: inset 0 -3px 0 var(--him-accent);
  }
  /* service entrance */
  .supply {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    background: var(--him-card);
    border-radius: 7px;
    padding: 5px;
  }
  .sup {
    all: unset;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 56px;
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid var(--him-line);
    background: var(--him-mod);
    color: var(--him-ink);
    cursor: pointer;
  }
  .sup.meter {
    background: color-mix(in srgb, #8bc34a 22%, var(--him-mod));
  }
  .sup.main_breaker {
    background: var(--him-diff);
    color: var(--him-diff-ink);
    border-color: transparent;
  }
  .sup .txt {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
  }
  .sup small {
    font-size: 10.5px;
    opacity: 0.8;
  }
  .sup b {
    font-size: 14px;
  }
  .sup .w {
    font-family: var(--him-mono);
    font-size: 12px;
    font-weight: 500;
  }
  .sup .load {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
  }
  .sup .bar {
    width: 48px;
    height: 6px;
    border-radius: 3px;
    background: color-mix(in srgb, currentColor 20%, transparent);
    overflow: hidden;
  }
  .sup .bar > span {
    display: block;
    height: 100%;
    background: var(--him-ok);
  }
  .sup .bar > span.hot {
    background: var(--him-warn);
  }
  .sup.sel {
    outline: 2px solid var(--him-accent);
    outline-offset: 1px;
  }
  .supply .arrow {
    color: var(--him-muted);
  }
  .supply .rl {
    align-self: stretch;
  }
  .m.sel {
    outline: 2px solid var(--him-accent);
    outline-offset: 1px;
  }
  .m.drag-over {
    box-shadow: -3px 0 0 var(--him-accent);
  }
  .add {
    all: unset;
    box-sizing: border-box;
    border: 1px dashed var(--him-accent);
    color: var(--him-accent);
    min-width: 0;
    min-height: 84px;
    border-radius: 5px;
    font-size: 20px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .spark {
    width: 100%;
    height: 42px;
    display: block;
  }
  .photo-link {
    font-size: 13px;
  }

  /* network */
  .topo {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 13.5px;
  }
  .tn {
    all: unset;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px solid var(--him-line);
    border-radius: 8px;
    background: var(--him-card);
    min-width: 0;
  }
  button.tn {
    cursor: pointer;
  }
  button.tn:hover {
    border-color: var(--him-accent);
  }
  .tn .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tn .ip {
    margin-left: auto;
    color: var(--him-muted);
    white-space: nowrap;
  }
  .tn.port-head {
    background: transparent;
    border-style: dashed;
  }
  @media (max-width: 600px) {
    :host {
      --him-indent: 10px;
    }
    .tn {
      flex-wrap: wrap;
      row-gap: 2px;
    }
    .tn .name {
      white-space: normal;
      flex: 1 1 calc(100% - 20px);
    }
    .tn .ip {
      margin-left: 17px;
    }
  }
  .portgrp {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .vgrid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 8px;
  }
  .vc {
    border: 1px solid var(--him-line);
    border-left: 5px solid var(--vc, var(--him-muted));
    border-radius: 8px;
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
  }
  .vc b {
    font-size: 14px;
  }
  .vc .row {
    all: unset;
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    border-radius: 4px;
  }
  .vc .row:hover {
    background: color-mix(in srgb, var(--him-ink) 6%, transparent);
  }
  .sw {
    background: #2b3137;
    padding: 8px;
    border-radius: 8px;
    display: flex;
    gap: 10px;
    overflow-x: auto;
  }
  .sw-copper {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(2, 30px);
    gap: 4px;
    flex: 1;
    min-width: max-content;
  }
  .sw-sfp {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(2, 30px);
    gap: 4px;
    padding-left: 10px;
    border-left: 1px solid #4a535c;
  }
  .p {
    all: unset;
    box-sizing: border-box;
    background: #3a424a;
    border-radius: 3px;
    height: 30px;
    min-width: 30px;
    position: relative;
    color: #cfd6dc;
    font-size: 9.5px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 2px;
    font-family: var(--him-mono);
    cursor: pointer;
  }
  .p.sfp {
    background: #30363c;
    border: 1px solid #59626b;
    min-width: 36px;
  }
  .p::before {
    content: '';
    position: absolute;
    top: 4px;
    left: 5px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #59626b;
  }
  .p.up::before {
    background: #47d17c;
  }
  .p.poe::after {
    content: '';
    position: absolute;
    top: 4px;
    right: 5px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #f2b233;
  }
  .p.sel {
    outline: 2px solid #4fa3f7;
  }
  .p:focus-visible {
    outline: 2px solid #4fa3f7;
  }

  /* overlays */
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 10;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 4vh 8px;
    overflow-y: auto;
  }
  .sheet {
    background: var(--him-card);
    color: var(--him-ink);
    border-radius: 12px;
    width: min(760px, 100%);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  .sheet .head {
    position: sticky;
    top: 0;
    background: var(--him-card);
    z-index: 1;
  }

  /* editor layout */
  .ed {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: 12px;
    align-items: start;
  }
  .ed.wide {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  @media (max-width: 680px) {
    .ed,
    .ed.wide {
      grid-template-columns: 1fr;
    }
  }
  .form {
    border: 1px solid var(--him-line);
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
    min-width: 0;
  }
  .grid2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .tog {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .toolbar {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    align-items: center;
  }
  .yaml {
    max-height: 50vh;
    overflow: auto;
    background: var(--him-mod);
    border: 1px solid var(--him-line);
    border-radius: 8px;
    padding: 8px;
    font-family: var(--him-mono);
    font-size: 12px;
    white-space: pre;
    margin: 0;
  }
  .timeline {
    display: flex;
    height: 14px;
    border-radius: 4px;
    overflow: hidden;
    background: var(--him-line);
  }
  .timeline span.on {
    background: var(--him-ok);
  }
  .timeline span.off {
    background: var(--him-bad);
  }
  .timeline span.na {
    background: var(--him-line);
  }
  .photo-full {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 0 0 12px 12px;
  }
  @media (prefers-reduced-motion: no-preference) {
    .m,
    .p,
    .btn {
      transition: outline-color 0.15s;
    }
  }
`;function z(e,t,i){e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}function ti(e,t){z(e,"hass-more-info",{entityId:t})}function he(e,t){z(e,"hass-notification",{message:t})}var En=null;function pt(){return customElements.get("ha-selector")?Promise.resolve():En||=(async()=>{try{let e=await window.loadCardHelpers?.();if(!e)return;await(await e.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()}catch{}})()}function ii(){return!!customElements.get("ha-selector")}function ge(e,t,i,n,s,o,d){if(ii()){let r=s?{domain:"sensor",device_class:s}:d?{domain:d}:void 0;return a`<div class="f">
      <ha-selector
        .hass=${e}
        .selector=${{entity:r?{filter:r}:{}}}
        .value=${n??""}
        .label=${i}
        @value-changed=${c=>o(c.detail?.value||null)}
      ></ha-selector>
    </div>`}let u=Object.keys(e.states).filter(r=>!s||e.states[r]?.attributes?.device_class===s).filter(r=>!d||d.includes(r.split(".")[0])).sort();return a`<div class="f">
    <label for=${t}>${i}</label>
    <input
      class="inp"
      id=${t}
      list=${`${t}-list`}
      .value=${n??""}
      @change=${r=>o(r.target.value.trim()||null)}
    />
    <datalist id=${`${t}-list`}>${u.map(r=>a`<option value=${r}></option>`)}</datalist>
  </div>`}function ht(e,t){return t.filter(i=>!!i).map(i=>e?.areas?.[i]?.name??i)}function mt(e,t,i,n,s,o){let d=Array.isArray(n)?n:n?[n]:[];if(ii())return a`<div class="f">
      <ha-selector
        .hass=${e}
        .selector=${{area:{multiple:s}}}
        .value=${s?d:d[0]??""}
        .label=${i}
        @value-changed=${r=>{let c=r.detail?.value;o(Array.isArray(c)?c:c?[c]:[])}}
      ></ha-selector>
    </div>`;let u=Object.values(e.areas??{}).sort((r,c)=>r.name.localeCompare(c.name));return a`<div class="f">
    <label for=${t}>${i}</label>
    <select
      class="sel"
      id=${t}
      ?multiple=${s}
      @change=${r=>{let c=r.target;o(Array.from(c.selectedOptions).map(m=>m.value).filter(Boolean))}}
    >
      ${s?p:a`<option value="" ?selected=${!d.length}>—</option>`}
      ${u.map(r=>a`<option value=${r.area_id} ?selected=${d.includes(r.area_id)}>${r.name}</option>`)}
    </select>
  </div>`}function w(e,t,i,n,s={}){return a`<div class="f">
    <label for=${e}>${t}</label>
    ${s.suggestions?a`<datalist id=${`${e}-list`}>${s.suggestions.map(o=>a`<option value=${o}></option>`)}</datalist>`:p}
    <input
      class="inp"
      id=${e}
      list=${s.suggestions?`${e}-list`:p}
      type=${s.type??"text"}
      placeholder=${s.placeholder??""}
      .value=${i==null?"":String(i)}
      @input=${o=>n(o.target.value)}
      @blur=${()=>s.onBlur?.()}
    />
    ${s.hint??p}
  </div>`}function P(e,t,i,n,s){return a`<div class="f">
    <label for=${e}>${t}</label>
    <select class="sel" id=${e} @change=${o=>s(o.target.value)}>
      ${n.map(o=>a`<option value=${String(o.value)} ?selected=${String(o.value)===String(i??"")}>${o.label}</option>`)}
    </select>
  </div>`}async function Rn(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,document.body.appendChild(t),t.select();let i=document.execCommand?.("copy")??!1;return t.remove(),i}}var bt,ni=class extends G{constructor(){super(),this._loaded=!1,this._config={type:"custom:home-infra-map-card"},this._boards=[]}setConfig(e){this._config={...e&&typeof e=="object"?e:{type:"custom:home-infra-map-card"}}}updated(){!this._loaded&&this.hass&&(this._loaded=!0,dt(this.hass).then(e=>this._boards=e.model.boards).catch(()=>this._boards=[]))}_set(e,t){let i={...this._config};t===""?delete i[e]:i[e]=t,this._config=i,z(this,"config-changed",{config:this._config})}render(){let e=pe(ut(this.hass)),t=this._config,i=(n,s,o,d)=>a`<div class="f">
        <label for=${`cfg-${n}`}>${s}</label>
        <select class="sel" id=${`cfg-${n}`} @change=${u=>this._set(n,u.target.value)}>
          ${d.map(([u,r])=>a`<option value=${u} ?selected=${(o??"")===u}>${r}</option>`)}
        </select>
      </div>`;return a`<div class="form" style="border:0;padding:0">
      <div class="f">
        <label for="cfg-title">Titre / Title</label>
        <input class="inp" id="cfg-title" .value=${t.title??""} @change=${n=>this._set("title",n.target.value)} />
      </div>
      ${i("view","Vue / View",t.view??"electricity",[["electricity",e("view.electricity")],["network",e("view.network")]])}
      ${this._boards.length>1?i("boards_layout",e("cfg.boards_layout"),t.boards_layout??(t.board?"tabs":"stacked"),[["stacked",e("cfg.stacked")],["tabs",e("cfg.tabs")]]):p}
      ${this._boards.length?i("board",e("el.board"),t.board,[["","\u2014"],...this._boards.map(n=>[n.id,n.name])]):p}
      ${i("network_view",`${e("view.network")}`,t.network_view??"topology",[["topology",e("nview.topology")],["vlan",e("nview.vlan")],["switch",e("nview.switch")]])}
    </div>`}};bt=ni,bt.styles=$e,bt.properties={hass:{attribute:!1},_config:{state:!0},_boards:{state:!0}};function ve(e,t,i){return e[t]?.find(n=>n.key===i)?.entity_id??null}function Ue(e,t,i){let n=ve(t.entities,e.id,"online"),s=n&&i?i.states[n]:void 0;if(s)return s.state==="on"?"online":s.state==="off"?"offline":"unknown";let o=t.live.ping[e.id];return!o||o.alive===null||o.alive===void 0?"unknown":o.alive?"online":"offline"}function si(e,t,i){let n=ve(t.entities,e.id,"latency"),s=n&&i?i.states[n]:void 0;if(s){let o=Number(s.state);if(Number.isFinite(o))return o}return t.live.ping[e.id]?.rtt_ms??null}var ai={router:0,switch:1,ap:2,server:3,nas:4};function He(e){return e.slice().sort((t,i)=>(ai[t.kind]??9)-(ai[i.kind]??9)||t.name.localeCompare(i.name))}function jn(e,t){return He(e.filter(i=>i.parent_device_id===t))}function qe(e){let t=e.split(".");return t.length===4&&t.every(i=>/^\d+$/.test(i))?t.map(i=>i.padStart(3,"0")).join("."):e}function Tn(e,t,i,n=[]){let s=new Set(n.map(o=>o.toLowerCase()));return He(e.filter(o=>o.switch_id===t.id&&o.port===i||o.mac&&s.has(o.mac.toLowerCase())))}function oi(e){if(!e)return[];let t=[];for(let i of e){let n=i.s??i.state,s=Number(n),o=i.lu??i.lc??(i.last_updated?Date.parse(i.last_updated)/1e3:void 0);Number.isFinite(s)&&o!==void 0&&t.push({t:Number(o)*1e3,v:s})}return t}function ri(e,t,i,n=200,s=42){if(!e.length||i<=t)return{line:"",area:""};let o=Math.max(...e.map(b=>b.v),1),d=b=>(Math.min(Math.max(b,t),i)-t)/(i-t)*n,u=b=>s-2-Math.max(b,0)/o*(s-4),r=e.map(b=>`${d(b.t).toFixed(1)} ${u(b.v).toFixed(1)}`),c=e[e.length-1];r.push(`${n} ${u(c.v).toFixed(1)}`);let m=`M${r.join(" L")}`;return{line:m,area:`${m} L${n} ${s} L${d(e[0].t).toFixed(1)} ${s}Z`}}function Y(e,t,i,...n){(e==="error"?console.error:e==="warn"?console.warn:console.info)(`%cHOME-INFRA-MAP%c [${t}] ${i}`,"color:#0b6bcb;font-weight:bold","",...n)}var li=[],di=new Map;function xe(e,t){li.push([e,t]),customElements.get(e)||customElements.define(e,t)}function Dn(){let e=0;for(let[t,i]of li){if(customElements.get(t))continue;let n=di.get(t)??0;if(!(n>=3)){di.set(t,n+1);try{customElements.define(t,class extends i{}),e+=1,Y("warn","register","re-registered %s at t=%dms: the element registry was replaced",t,Math.round(performance.now()))}catch(s){Y("error","register","cannot re-register %s: %o",t,s)}}}return e}function On(e){let t=0,i=n=>{if(n.localName==="hui-error-card"){let s=n._config??n.config;`${s?.message??""} ${s?.error??""}`.includes(e)&&(n.dispatchEvent(new CustomEvent("ll-rebuild",{bubbles:!0,composed:!0})),t+=1)}else for(let s of[...n.shadowRoot?.children??[],...n.children])i(s)};return document.body&&i(document.body),t}var ci="0.6.2";function ui(e){return e==="online"?"dot":e==="offline"?"dot bad":"dot off"}function pi(e,t){if(!e.monitor.ping)return a`<span class="dot off" aria-hidden="true"></span>`;let i=Ue(e,t.payload,t.hass);return a`<span class=${ui(i)} role="img" aria-label=${i==="online"?t.t("ds.online"):i==="offline"?t.t("ds.offline"):t.t("ds.unknown")}></span>`}function hi(e,t,i,n=""){return a`<button
    class="tn"
    style=${`margin-left:calc(var(--him-indent) * ${i})`}
    data-device-id=${e.id}
    @click=${()=>t.onOpenDevice(e.id)}
  >
    ${pi(e,t)}
    <span class="name">${e.name}${n?a`<span class="muted"> · ${n}</span>`:p}</span>
    <span class="ip num">${(function(s,o){let d=[s.host];if(s.monitor.ping){let u=Ue(s,o.payload,o.hass);if(u==="offline")d.push(o.t("net.offline_short"));else if(u==="online"){let r=si(s,o.payload,o.hass);r!==null&&d.push(`${Math.round(r*10)/10} ms`)}}return d.filter(Boolean).join(" \xB7 ")})(e,t)}</span>
  </button>`}var ft;function _t(e,t){return e.map(i=>t(`fw.reason.${i}`)).join(", ")}var mi=class extends G{constructor(){super(),this._loadedFw=null,this._loadedHist=null,this._keyHandler=e=>{e.key==="Escape"&&this._close()},this.tab="info",this.deviceId=null,this._report=null,this._history=null}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keyHandler)}disconnectedCallback(){window.removeEventListener("keydown",this._keyHandler),super.disconnectedCallback()}get _device(){return this.payload?.model.network.devices.find(e=>e.id===this.deviceId)}get _t(){return pe(this._lang)}get _lang(){return(this.hass?.locale?.language??"fr").startsWith("fr")?"fr":"en"}updated(e){if(e.has("deviceId")&&(this._report=null,this._history=null,this._loadedFw=null,this._loadedHist=null,this.renderRoot.querySelector('.sheet [role="tab"][aria-selected="true"]')?.focus()),this.tab==="firewall"&&this.hass&&this.deviceId&&this._loadedFw!==this.deviceId&&(this._loadedFw=this.deviceId,this._fwError=void 0,((t,i)=>t.callWS({type:`${q}/firewall`,device_id:i}))(this.hass,this.deviceId).then(t=>this._report=t).catch(t=>this._fwError=W(t))),this.tab==="history"&&this.hass&&this.payload&&this.deviceId&&this._loadedHist!==this.deviceId){this._loadedHist=this.deviceId;let t=["online","latency"].map(i=>ve(this.payload.entities,this.deviceId,i)).filter(i=>!!i);Yt(this.hass,t).then(i=>this._history=i).catch(()=>this._history={})}}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_setTab(e){this.tab=e}_onTabKey(e){let t=["info","firewall","history"],i=t.indexOf(this.tab);(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(e.preventDefault(),this.tab=t[(i+(e.key==="ArrowRight"?1:t.length-1))%t.length],this.updateComplete.then(()=>this.renderRoot.querySelector('.sheet [role="tab"][aria-selected="true"]')?.focus()))}render(){let e=this._device,t=this._t;if(!e||!this.payload)return a``;let i=this.payload,n=e.monitor.ping?Ue(e,i,this.hass):"unknown",s=si(e,i,this.hass),o=i.model.network.vlans.find(c=>c.id===e.vlan_id),d=ve(i.entities,e.id,"blocks"),u=d?Number(this.hass?.states[d]?.state):NaN,r=[["info",t("ds.tab.info")],["firewall",t("ds.tab.firewall")],["history",t("ds.tab.history")]];return a`<div class="overlay" @click=${c=>c.target===c.currentTarget&&this._close()}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label=${e.name}>
        <div class="head">
          <span class="title">${e.name}</span>
          <div class="head-actions">
            <div class="seg" role="tablist" @keydown=${this._onTabKey}>
              ${r.map(([c,m])=>a`<button
                  role="tab"
                  aria-selected=${this.tab===c?"true":"false"}
                  tabindex=${this.tab===c?"0":"-1"}
                  @click=${()=>this._setTab(c)}
                >
                  ${m}
                </button>`)}
            </div>
            <button class="icon-btn" aria-label=${t("ds.close")} @click=${this._close}>✕</button>
          </div>
        </div>
        <div class="body">
          <div class="chips">
            ${e.monitor.ping?a`<span class="chip"><span class=${ui(n)}></span>${n==="online"?s===null?t("ds.online"):t("ds.online_ms",{ms:Math.round(s*10)/10}):t(n==="offline"?"ds.offline":"ds.unknown")}</span>`:p}
            <span class="chip num">${[e.host,o?.name,e.port===null?"":t("net.port",{n:e.port})].filter(Boolean).join(" \xB7 ")}</span>
            ${Number.isFinite(u)&&u>0?a`<span class="chip"><span class="dot warn"></span>${t("ds.blocks_today",{n:u})}</span>`:p}
          </div>
          ${this.tab==="info"?this._renderInfo(e):p}
          ${this.tab==="firewall"?(function(c,m,b,v){if(v)return a`<div class="banner">${m("card.error",{error:v})}</div>`;if(!c)return a`<div class="muted">${m("fw.loading")}</div>`;if(!c.available)return a`<div class="empty">${m(c.reason==="unavailable"?"fw.unavailable":c.reason==="not_an_ip"?"fw.not_an_ip":"fw.not_configured")}</div>`;let y=c.outbound,k=c.rule_hits??{};return a`
    <h3>${m("fw.what_can")}</h3>
    <div class="scroll">
      <table class="tbl fw-out">
        <thead>
          <tr><th aria-label=${m("fw.col.rule")}></th><th>${m("fw.col.rule")}</th><th>${m("fw.col.to")}</th><th>${m("fw.col.today")}</th></tr>
        </thead>
        <tbody>
          ${y.rules.map(l=>{let _=l.action==="pass",h=l.uuid?k[l.uuid]:void 0,g=(function(f,$){let x;switch(f.kind){case"any":x=$("fw.dest.any");break;case"router":x=$("fw.dest.router",{ip:f.value});break;case"private":x=$("fw.dest.private");break;case"network":x=$("fw.dest.network",{name:f.label||f.value});break;case"address":x=f.label?`${f.label} (${f.value})`:f.value;break;case"alias":x=f.value;break;default:x=f.value||f.label}return f.not?$("fw.not",{x}):x})(l.destination,m)+(l.ports?`:${l.ports}`:"");return a`<tr class=${l.specific?"hl":""} data-uuid=${l.uuid??""} data-action=${l.action}>
              <td><span class=${`act ${_?"pass":"block"}`} role="img" aria-label=${m(_?"fw.pass":"fw.block")}>${_?"\u2713":"\u2715"}</span></td>
              <td>
                ${l.specific?a`<b class="desc">${l.description}</b> <span class="ent">· ${m("fw.own_rule")}</span>`:a`<span class="desc">${l.description}</span>`}
                ${l.floating?a` <span class="badge">${m("fw.floating")}</span>`:p}
                ${l.probable?a` <span class="badge warn" title=${_t(l.reasons,m)}>${m("fw.probable")}</span>`:p}
                ${l.probable?a`<div class="muted small">${_t(l.reasons,m)}</div>`:p}
              </td>
              <td class="num">${g}${l.protocol==="any"?p:a` <span class="muted">${l.protocol}</span>`}</td>
              <td class="num">
                ${h?_?String(h):a`<span style="color:var(--him-warn)">${m("fw.blocked_n",{n:h})}</span>`:"\u2014"}
              </td>
            </tr>`})}
        </tbody>
      </table>
    </div>
    ${y.default_deny?a`<div class="muted small">${m("fw.default_deny")}</div>`:p}
    ${y.unreachable_count?a`<div class="muted small">${m("fw.unreachable",{n:y.unreachable_count})}</div>`:p}
    ${y.redundant.length?a`<div class="muted small">${m("fw.redundant",{list:y.redundant.map(l=>`\xAB ${l.description} \xBB`).join(", ")})}</div>`:p}
    <h3>${m("fw.who")}</h3>
    <div class="chips fw-in">
      ${(c.inbound??[]).map(l=>{let _=l.verdict==="allowed"?"dot":l.verdict==="blocked"?"dot bad":l.verdict==="partial"?"dot warn":"dot off";return a`<span class="chip" title=${[l.rule?.description,l.ports,l.probable?_t(l.reasons,m):""].filter(Boolean).join(" \xB7 ")} data-verdict=${l.verdict}>
          <span class=${_}></span>${l.label}
          ${l.verdict==="partial"?a`<span class="muted small">${m("fw.partial")}${l.ports?` ${l.ports}`:""}</span>`:p}
          ${l.verdict==="same_network"?a`<span class="muted small">${m("fw.same_network")}</span>`:p}
          ${l.probable?a`<span class="badge warn">${m("fw.probable")}</span>`:p}
        </span>`})}
    </div>
    ${(c.nat??[]).map(l=>a`<div class="muted small">${m("fw.nat",{ext:l.external_port||"?",target:l.target_port||l.external_port||"?"})}${l.description?` \xB7 ${l.description}`:""}</div>`)}
    <h3>${m("fw.recent")}</h3>
    ${(c.blocks??[]).length?a`<div class="scroll">
          <table class="tbl fw-blocks">
            <thead><tr><th>${m("fw.col.time")}</th><th>${m("fw.col.dest")}</th><th>${m("fw.col.name")}</th><th>${m("fw.col.by")}</th></tr></thead>
            <tbody>
              ${(c.blocks??[]).map(l=>a`<tr>
                  <td class="num">${(function(_,h){if(!_)return"\u2014";let g=new Date(_);return Number.isNaN(g.getTime())?_:g.toLocaleTimeString(h,{hour:"2-digit",minute:"2-digit"})})(l.time,b)}</td>
                  <td class="num">${l.destination}${l.port?`:${l.port}`:""}</td>
                  <td>${l.dns_name??"\u2014"}</td>
                  <td>${l.rule??a`<span class="muted">${m("fw.default_rule")}</span>`}</td>
                </tr>`)}
            </tbody>
          </table>
        </div>`:a`<div class="muted small">${m("fw.no_blocks")}</div>`}
    <p class="muted small">${m("fw.readonly")}</p>
  `})(this._report,t,this._lang,this._fwError):p}
          ${this.tab==="history"?this._renderHistory(e):p}
        </div>
      </div>
    </div>`}_renderInfo(e){let t=this._t,i=this.payload,n=i.model.network,s=n.vlans.find(r=>r.id===e.vlan_id),o=n.switches.find(r=>r.id===e.switch_id),d=n.devices.find(r=>r.id===e.parent_device_id),u=i.entities[e.id]??[];return a`<dl class="detail">
      <dt>${t("ds.ip")}</dt><dd class="num">${e.host||"\u2014"}</dd>
      <dt>${t("ds.mac")}</dt><dd class="num">${e.mac??"\u2014"}</dd>
      <dt>${t("ds.vlan")}</dt><dd>${s?`${s.name}${s.subnet?` \xB7 ${s.subnet}`:""}`:"\u2014"}</dd>
      <dt>${t("ds.port")}</dt>
      <dd>
        ${e.port===null?"\u2014":a`${t("ds.port_value",{port:e.port,switch:o?.name??"?"})}
              <span class="muted small">
                · ${e.port_source==="manual"?t("ds.port_manual"):t("ds.port_auto")}
                ${e.last_seen_port_at?` \xB7 ${t("ds.last_seen",{date:(function(r,c){if(!r)return"\u2014";let m=new Date(r);return Number.isNaN(m.getTime())?r:m.toLocaleString(c,{dateStyle:"short",timeStyle:"short"})})(e.last_seen_port_at,this._lang)})}`:""}
              </span>`}
      </dd>
      <dt>${t("ds.area")}</dt><dd>${ht(this.hass,[e.area_id]).join("")||"\u2014"}</dd>
      <dt>${t("ds.kind")}</dt><dd>${t(`kind.${e.kind}`)}${e.model?` \xB7 ${e.model}`:""}</dd>
      ${d?a`<dt>${t("ds.parent")}</dt><dd>${d.name}</dd>`:p}
      <dt>${t("ds.sensors")}</dt>
      <dd>
        ${u.length?u.map(r=>a`<button class="ent" @click=${()=>ti(this,r.entity_id)}>${r.entity_id}</button><br />`):t("ds.no_sensor")}
      </dd>
      ${e.notes?a`<dt>${t("ds.notes")}</dt><dd style="white-space:pre-line">${e.notes}</dd>`:p}
    </dl>`}_renderHistory(e){let t=this._t,i=this.payload,n=ve(i.entities,e.id,"online"),s=ve(i.entities,e.id,"latency");if(!n&&!s)return a`<div class="empty">${t("hist.none")}</div>`;if(this._history===null)return a`<div class="muted">${t("card.loading")}</div>`;let o=Date.now(),d=o-864e5,u=n?(function(b,v,y){if(!b?.length)return[];let k=[],l=b.map(_=>({t:Number(_.lu??_.lc??Date.parse(_.last_updated)/1e3)*1e3,s:String(_.s??_.state)})).filter(_=>Number.isFinite(_.t)).sort((_,h)=>_.t-h.t);return l.forEach((_,h)=>{let g=Math.max(_.t,v),f=h+1<l.length?l[h+1].t:y;f<=g||k.push({from:g,to:f,on:_.s==="on"||_.s!=="off"&&null})}),k})(this._history[n],d,o):[],r=s?oi(this._history[s]):[],{line:c,area:m}=ri(r,d,o,200,60);return a`
      ${n?a`<h3>${t("hist.presence")}</h3>
            <div class="timeline" role="img" aria-label=${t("hist.presence")}>
              ${u.map(b=>a`<span class=${b.on===!0?"on":b.on===!1?"off":"na"} style=${`flex:${b.to-b.from}`}></span>`)}
            </div>`:p}
      ${s?a`<h3>${t("hist.latency")}</h3>
            ${c?a`<svg class="spark" style="height:60px" viewBox="0 0 200 60" preserveAspectRatio="none" role="img" aria-label=${t("hist.latency")}>
                  ${O`<path d=${m} fill="var(--him-accent)" opacity=".15"></path><path d=${c} fill="none" stroke="var(--him-accent)" stroke-width="1.6" vector-effect="non-scaling-stroke"></path>`}
                </svg>
                <span class="muted small num">max ${Math.max(...r.map(b=>b.v)).toFixed(1)} ms</span>`:a`<span class="muted small">${t("el.d.no_history")}</span>`}`:p}
    `}};ft=mi,ft.styles=$e,ft.properties={hass:{attribute:!1},payload:{attribute:!1},deviceId:{attribute:!1},tab:{attribute:!1},_report:{state:!0},_fwError:{state:!0},_history:{state:!0}};function bi(e){if(e.kind!=="breaker"&&e.kind!=="rcbo"||e.status==="spare")return!1;let t=(e.circuit_name??"").trim();return t===""||t==="?"}function Me(e,t){if(!e||!t)return null;let i=e.states[t];if(!i||i.state==="unavailable"||i.state==="unknown"||i.state==="")return null;let n=Number(i.state);if(!Number.isFinite(n))return null;let s=i.attributes?.unit_of_measurement;return s==="kW"?n*1e3:s==="mW"?n/1e3:n}function fi(e,t){let i=new Set,n=0,s=0;for(let o of t){if(!o||i.has(o))continue;i.add(o);let d=Me(e,o);d!==null&&(n+=d,s+=1)}return s?n:null}function _i(e){return e.rows.flatMap(t=>t.modules.map(i=>i.power_entity_id).filter(i=>!!i))}function We(e,t){if(e.status==="off")return!0;let i=e.switch_entity_id;return!!(i&&t?.states[i]?.state==="off")}var Ve=class{constructor(e){this.modules=new Map,this.boardOf=new Map,this.defaults=new Map;for(let t of e){let i=t.fed_by??null;for(let n of t.supply??[])this.add(n,t,i),i=n.id;for(let n of t.rows){let s=null;for(let o of n.modules)o.kind==="rcd"||o.kind==="meter"||o.kind==="main_breaker"?(this.add(o,t,i),o.kind==="rcd"&&(s=o.id)):this.add(o,t,s??i)}}}add(e,t,i){this.modules.set(e.id,e),this.boardOf.set(e.id,t),this.defaults.set(e.id,i)}defaultFeeder(e){let t=this.defaults.get(e.id);return t?this.modules.get(t)??null:null}feeder(e){let t=(e.fed_by&&this.modules.has(e.fed_by)?e.fed_by:null)??this.defaults.get(e.id);return t?this.modules.get(t)??null:null}chain(e){let t=[],i=new Set([e.id]),n=this.feeder(e);for(;n&&!i.has(n.id);)t.push(n),i.add(n.id),n=this.feeder(n);return t}protector(e){if(e.kind==="rcbo")return e;for(let t of this.chain(e))if(t.kind==="rcd"||t.kind==="rcbo"||t.kind==="main_breaker"&&t.sensitivity_ma)return t;return null}fed(e){return[...this.modules.values()].filter(t=>this.feeder(t)?.id===e)}downstream(e){let t=new Set,i=[e];for(;i.length;)for(let n of this.fed(i.pop()))t.has(n.id)||n.id===e||(t.add(n.id),i.push(n.id));return t}candidates(e){let t=this.downstream(e.id);return[...this.modules.values()].filter(i=>i.id!==e.id&&!t.has(i.id)&&i.kind!=="spacer")}};function X(e){switch(e.kind){case"rcd":return e.rating_a?`${e.rating_a}A`:"ID";case"breaker":case"rcbo":return e.rating_a?`${e.curve==="?"?"":e.curve}${e.rating_a}`:"?";case"meter":return e.subscribed_kva?`${String(e.subscribed_kva).replace(".",",")} kVA`:"kVA ?";case"main_breaker":return e.rating_a?`${e.rating_a} A`:"? A";case"device":{let t=e.model&&!e.model.trim().startsWith("?")?e.model.trim():"";return t?t.replace(/^shelly\s+/i,"")||t:(e.label||"?").replace(/\s*\(.*$/,"").trim().split(/\s+/)[0]||"?"}default:return""}}function Ge(e,t){return e===null?"\u2014":`${new Intl.NumberFormat(t,{maximumFractionDigits:0}).format(Math.round(e))} W`}function $i(e,t){return e===null?"\u2014":Math.abs(e)<1e3?Ge(e,t):`${new Intl.NumberFormat(t,{maximumFractionDigits:1}).format(e/1e3)} kW`}function Ke(e){return JSON.parse(JSON.stringify(e))}function K(){let e=new Uint8Array(16);return(globalThis.crypto??{getRandomValues:t=>t.map(()=>Math.floor(Math.random()*256))}).getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function Pe(e,t){return{id:K(),kind:e,ref:t,width_modules:e==="meter"?4:e==="rcd"||e==="main_breaker"?2:1,model:e==="meter"?"Linky":null,notes:null,status:"active",fed_by:null,subscribed_kva:null,rating_a:e==="rcd"?40:e==="breaker"||e==="rcbo"?16:e==="main_breaker"?60:null,curve:"C",sensitivity_ma:e==="rcd"||e==="rcbo"?30:e==="main_breaker"?500:null,rcd_type:e==="rcd"||e==="rcbo"?"A":"?",cable_mm2:null,circuit_name:"?",circuit_kind:"unknown",area_ids:[],power_entity_id:null,energy_entity_id:null,switch_entity_id:null,label:e==="device"?"?":"",entity_ids:[]}}var gi=["lighting","sockets","dedicated","cooking","water_heater","heating","feeder"];function vi(e){return e?e<=10?"lighting":e===16?"sockets":e===20?"dedicated":e===32?"cooking":e>=40?"feeder":null:null}function xi(e){return e.circuit_kind==="lighting"?8:e.circuit_kind==="sockets"?e.rating_a===16?8:e.rating_a===20?12:null:null}var wi=["top","left","right","bottom"],yi=["#03a9f4","#ab47bc","#43a047","#ef6c00","#e91e63","#00897b","#795548","#5c6bc0"],ki={all:"#78716c",phase:"#a0522d",neutral:"#2563eb",earth:"#16a34a",switched:"#7c3aed",traveler:"#db2777",other:"#6b7280",unknown:"#9ca3af"},Ne=(e,t)=>`${e}/${t??""}`;function Ai(e){let t=new Map;for(let i of e)for(let n of i.conduits)if(n.end==="box"&&n.end_box_id){t.set(Ne(i.id,n.id),[n.end_box_id,n.end_conduit_id]);let s=Ne(n.end_box_id,n.end_conduit_id);!t.has(s)&&n.end_conduit_id&&t.set(s,[i.id,n.id])}return t}function Ci(e,t,i,n=Ai(i)){let s=n.get(Ne(e.id,t.id));if(!s)return null;let o=i.find(d=>d.id===s[0]);return o?{box:o,conduit:o.conduits.find(d=>d.id===s[1])??null}:null}function Ee(e){let t=new Map,i=d=>{t.has(d)||t.set(d,d);let u=d;for(;t.get(u)!==u;)u=t.get(u);return t.set(d,u),u},n=(d,u)=>t.set(i(d),i(u)),s=new Map;for(let d of e){for(let u of d.conduits)s.set(u.id,u.circuits),i(u.id),u.end==="box"&&u.end_conduit_id&&n(u.id,u.end_conduit_id);for(let u of d.connectors)if(u.wire!=="earth")for(let r of u.conduits.slice(1))n(u.conduits[0],r)}let o=new Map;for(let[d,u]of s){let r=o.get(i(d))??[];for(let c of u)r.includes(c)||r.push(c);o.set(i(d),r)}return new Map([...s].map(([d,u])=>[d,u.length?u:o.get(i(d))??[]]))}function Si(e){let t=[],i=n=>{n&&!t.includes(n)&&t.push(n)};return e.circuits.forEach(i),e.conduits.forEach(n=>n.circuits.forEach(i)),e.connectors.forEach(n=>i(n.circuit)),t}function Bn(e,t){let i=Math.max(0,...e.conduits.filter(n=>n.side===t).map(n=>n.position??0));return Math.max(e.sides[t]??0,i)}var Ii={socket:["mdi:power-socket-fr","\u25C9"],light:["mdi:lightbulb-outline","\u2600"],switch:["mdi:light-switch","\u25E7"],device:["mdi:washing-machine","\u25A0"],outlet:["mdi:power-plug-outline","\u25CC"],other:["mdi:circle-small","\u2022"]};function $t(e){let[t,i]=Ii[e]??Ii.other;return(function(n,s){return customElements.get("ha-icon")?a`<ha-icon class="bx-ic" icon=${n}></ha-icon>`:a`<span class="bx-ic" aria-hidden="true">${s}</span>`})(t,i)}function L(e,t){return e.side?`${t(`box.side_letter.${e.side}`)}${e.position??"?"}`:"?"}function gt(e,t){let i=[e.room,e.label].filter(Boolean).join(" \xB7 ")||t(`box.point.${e.kind}`);return e.count>1?`${i} \xD7${e.count}`:i}function vt(e,t,i){let n=t.modules.get(e);if(!n)return"?";let s=n.circuit_name&&n.circuit_name!=="?"?n.circuit_name:n.label||i("el.unidentified");return`${n.ref||"?"} ${s}`}function xt(e,t,i){let{t:n}=i;switch(t.end){case"board":{let s=t.circuits.map(o=>i.index.modules.get(o)?.ref).filter(Boolean).join(", ");return s?`${n("box.from_board")} \xB7 ${s}`:n("box.from_board")}case"point":return t.point?gt(t.point,n):n("box.point.other");case"spare":return n("box.spare");default:{let s=Ci(e,t,i.boxes);return s?s.conduit?`${s.box.name} \xB7 ${L(s.conduit,n)}`:s.box.name:t.label?`${t.label} \xB7 ?`:n("box.unknown_dest")}}}function se(e,t){return t.get(e.id)??e.circuits}function Mi(e,t){let i=Si(e);for(let n of e.conduits)for(let s of se(n,t))i.includes(s)||i.push(s);return new Map(i.map((n,s)=>[n,yi[s%yi.length]]))}var Fn=92,zn=52,Ln=132,Un=54,D=15,Pi={top:[0,1],bottom:[0,-1],left:[1,0],right:[-1,0]},Hn={socket:"\u25C9 ",light:"\u2731 ",switch:"\u25E7 ",device:"\u25A0 ",outlet:"\u25CC ",other:""};function qn(e,t,i=2){let n=e.split(/\s+/).filter(Boolean),s=[],o="";for(let d of n)o&&(o+" "+d).length>t?(s.push(o),o=d):o=o?`${o} ${d}`:d;if(o&&s.push(o),s.length>i){let d=s.slice(0,i);return d[i-1]=`${d[i-1].slice(0,t-1)}\u2026`,d}return s}function Ni(e,t,i){let n=qn(t,e.side==="top"||e.side==="bottom"?15:19,2),s=e.x,o=e.y,d="middle";return e.side==="top"&&(o=e.y-D-6-(n.length-1)*13),e.side==="bottom"&&(o=e.y+D+15),e.side==="left"&&(s=e.x-D-6,d="end",o=e.y+4-(n.length-1)*13/2),e.side==="right"&&(s=e.x+D+6,d="start",o=e.y+4-(n.length-1)*13/2),O`<text class=${i} x=${s} y=${o} text-anchor=${d}>${n.map((u,r)=>O`<tspan x=${s} dy=${r?13:0}>${u}</tspan>`)}</text>`}function Ei(e,t){let{t:i}=t,n=Ee(t.boxes),s=Mi(e,n),o=e.conduits.filter(u=>!u.side),d=e.conduits.find(u=>u.id===t.selectedConduitId);return a`<div class="bx">
    <div class="bx-head">
      <div>
        <b>${e.name}</b>${e.location?a` <span class="muted">· ${e.location}</span>`:p}
        ${e.alert?a`<div class="alert-text"><span class="amark-chip">!</span> ${e.alert}</div>`:p}
      </div>
      ${t.editing?p:a`<button class="icon-btn" aria-label=${i("el.d.close")} @click=${()=>t.onSelectBox(null)}>✕</button>`}
    </div>
    <div class="chips">
      ${[...s].map(([u,r])=>a`<button class="chip" @click=${()=>t.onSelectModule(u)}>
          <span class="c" style=${`background:${r}`}></span>${vt(u,t.index,i)}
        </button>`)}
    </div>
    ${(function(u,r,c,m){let{t:b}=m,v=(function(l){let _={top:[],bottom:[],left:[],right:[]};for(let S of wi){for(let A=1;A<=Bn(l,S);A+=1)_[S].push({pos:A,conduit:l.conduits.find(I=>I.side===S&&I.position===A)??null});for(let A of l.conduits.filter(I=>I.side===S&&I.position===null))_[S].push({pos:null,conduit:A})}let h=Math.max(230,Math.max(_.top.length,_.bottom.length)*Fn),g=Math.max(140,Math.max(_.left.length,_.right.length)*zn+16),f=Ln,$=Un,x=[];for(let S of wi){let A=_[S];A.forEach((I,ae)=>{let U=(ae+.5)/A.length,E=S==="left"?f:S==="right"?f+h:f+U*h,B=S==="top"?$:S==="bottom"?$+g:$+U*g;x.push({side:S,pos:I.pos,conduit:I.conduit,x:E,y:B})})}return{slots:x,width:h+264,height:g+108,x0:f,y0:$,w:h,h:g}})(u),y=u.connectors.some(l=>l.wire==="all"&&l.conduits.length>1),k=!u.connectors.length;return a`<svg
    class="bx-svg"
    viewBox=${`0 0 ${v.width} ${v.height}`}
    style=${`max-width:${Math.round(v.width*1.25)}px`}
    role="group"
    aria-label=${u.name}
  >
    <rect class="bx-rect" x=${v.x0} y=${v.y0} width=${v.w} height=${v.h} rx="12"></rect>
    ${k||!y?O`<text class="bx-center" x=${v.x0+v.w/2} y=${v.y0+v.h/2+4} text-anchor="middle">${b(k?"box.no_connectors":"box.see_connectors")}</text>`:p}
    ${(function(l,_,h,g){let f=new Map(_.filter(x=>x.conduit).map(x=>[x.conduit.id,x])),$=[];for(let x of l.connectors){if(x.wire!=="all")continue;let S=x.conduits.map(E=>f.get(E)).filter(E=>!!E);if(S.length<2)continue;let A=l.conduits.find(E=>E.id===S[0].conduit.id),I=x.circuit??se(A,g)[0],ae=I&&h.get(I)||"#9aa1a9",U=(E,B)=>[E.x+Pi[E.side][0]*B,E.y+Pi[E.side][1]*B];if(S.length===2){let[E,B]=S,[ee,F]=U(E,D),[V,we]=U(B,D),[te,ie]=U(E,70),[ye,oe]=U(B,70);$.push(O`<path class="bx-join" d=${`M${ee},${F} C${te},${ie} ${ye},${oe} ${V},${we}`} stroke=${ae}></path>`)}else{let E=S.map(F=>U(F,60)),B=E.reduce((F,V)=>F+V[0],0)/E.length,ee=E.reduce((F,V)=>F+V[1],0)/E.length;for(let F of S){let[V,we]=U(F,D),[te,ie]=U(F,55);$.push(O`<path class="bx-join" d=${`M${V},${we} Q${te},${ie} ${B},${ee}`} stroke=${ae}></path>`)}$.push(O`<circle class="bx-node-dot" cx=${B} cy=${ee} r="7" fill=${ae}></circle>`)}}return $})(u,v.slots,r,c)}
    ${v.slots.map(l=>{let _=`${b(`box.side_letter.${l.side}`)}${l.pos??"?"}`,h=l.conduit;if(!h){let A=m.onFreeSlot&&l.pos!==null?()=>m.onFreeSlot(l.side,l.pos):null;return O`<g class=${A?"bx-sg free add":"bx-sg free"} role=${A?"button":p} tabindex=${A?"0":p}
            @click=${()=>A?.()} @keydown=${I=>(I.key==="Enter"||I.key===" ")&&A?.()}>
          ${A?O`<title>${b("be.add_here",{pos:_})}</title>`:p}
          <circle cx=${l.x} cy=${l.y} r=${D}></circle><text class="bx-dt" x=${l.x} y=${l.y+4} text-anchor="middle">${A?"+":_}</text>${Ni(l,A?_:b("box.free"),"bx-st muted")}</g>`}let g=se(h,c),f=g.length?r.get(g[0]):void 0,$=m.selectedConduitId===h.id,x=xt(u,h,m),S=`${h.end==="point"&&h.point?Hn[h.point.kind]??"":""}${x}`;return O`<g class=${["bx-sg",h.end==="spare"?"spare":"",!g.length&&h.end!=="spare"?"unk":"",$?"sel":"",m.linkFrom===h.id?"linkfrom":""].filter(Boolean).join(" ")} role="button" tabindex="0" aria-pressed=${$?"true":"false"}
          @click=${()=>m.onSelectBox(u.id,$?null:h.id)}
          @keydown=${A=>(A.key==="Enter"||A.key===" ")&&m.onSelectBox(u.id,$?null:h.id)}>
        <title>${_} · ${x}</title>
        ${$?O`<circle class="bx-halo" cx=${l.x} cy=${l.y} r=${21}></circle>`:p}
        <circle cx=${l.x} cy=${l.y} r=${D} style=${f?`stroke:${f}`:""}></circle>
        <text class="bx-dt" x=${l.x} y=${l.y+4} text-anchor="middle">${_}</text>
        ${g.length>1?O`<text class="bx-more" x=${l.x+D} y=${l.y-D+4}>+${g.length-1}</text>`:p}
        ${h.point?.alert?O`<circle class="bx-al" cx=${l.x+D-2} cy=${l.y-D+2} r="6"></circle><text class="bx-al-t" x=${l.x+D-2} y=${l.y-D+5.5} text-anchor="middle">!</text>`:p}
        ${Ni(l,S,"bx-st")}
      </g>`})}
  </svg>`})(e,s,n,t)}
    ${o.length?a`<div class="bx-unplaced">
          <span class="muted small">${i("box.unplaced")}</span>
          ${o.map(u=>(function(r,c,m,b,v){let{t:y}=v,k=se(c,b),l=k.length?m.get(k[0]):void 0,_=v.selectedConduitId===c.id,h=["bx-dot",c.end==="spare"?"spare":"",!k.length&&c.end!=="spare"?"unk":"",_?"sel":"",c.point?.alert?"al":""].filter(Boolean).join(" "),g=xt(r,c,v);return a`<button
    class="bx-g"
    title=${`${L(c,y)} \xB7 ${g}`}
    aria-pressed=${_?"true":"false"}
    @click=${()=>v.onSelectBox(r.id,_?null:c.id)}
  >
    <span class=${h} style=${l?`border-color:${l}`:""}>${L(c,y)}</span>
    <span class="bx-lbl">${c.end==="point"&&c.point?$t(c.point.kind):p}${g}${c.point?.alert?a` <span class="amark-chip">!</span>`:p}</span>
  </button>`})(e,u,s,n,t))}
        </div>`:p}
    ${t.editing?p:(function(u,r,c){let{t:m}=c,b=new Map(u.conduits.map(l=>[l.id,l])),v=u.connectors.filter(l=>!(l.wire==="all"&&l.conduits.filter(_=>b.get(_)?.side).length>1)),y=new Set(u.conduits.flatMap(l=>l.circuits)),k=u.circuits.filter(l=>!y.has(l));return!v.length&&!k.length?p:a`<div class="bx-in">
    ${v.length?a`<div class="bx-in-t">${m("box.connectors")}</div>`:p}
    ${v.map(l=>a`<div class="bx-k">
        <span class="bx-sw" style=${`background:${ki[l.wire]??ki.unknown}`}></span>
        <b>${l.kind}${l.poles?` \xB7 ${l.poles}`:""}</b>
        <span>${m(`box.wire.${l.wire}`)}</span>
        <span class="muted"
          >${l.conduits.length?l.conduits.map(_=>b.get(_)?L(b.get(_),m):"?").join(" \xB7 "):m("box.members_unknown")}</span
        >
        ${l.circuit?a`<span class="c" style=${`background:${r.get(l.circuit)??"#999"}`}></span>`:p}
      </div>`)}
    ${k.length?a`<div class="muted small bx-pass">${m("box.also_inside")} ${k.map(l=>vt(l,c.index,m)).join(", ")}</div>`:p}
  </div>`})(e,s,t)}
    ${e.notes?a`<div class="muted small">${e.notes}</div>`:p}
    ${d&&!t.editing?(function(u,r,c,m){let{t:b}=m,v=Ci(u,r,m.boxes),y=u.connectors.filter(l=>l.conduits.includes(r.id)),k=(l,_)=>_==null||_===""?p:a`<dt>${l}</dt><dd>${_}</dd>`;return a`<dl class="detail bx-detail" aria-live="polite">
    <dt>${b("box.conduit")}</dt>
    <dd>
      <b>${L(r,b)}</b>${r.label?` \xB7 ${r.label}`:""}
      ${[r.kind,r.diameter_mm?`\xD8${r.diameter_mm}`:null].filter(Boolean).join(" ")?a` · ${[r.kind,r.diameter_mm?`\xD8${r.diameter_mm}`:null].filter(Boolean).join(" ")}`:p}
      ${r.side?p:a` <span class="tag inline">${b("box.pos_unknown")}</span>`}
    </dd>
    <dt>${b("box.circuits")}</dt>
    <dd>
      ${se(r,c).length?se(r,c).map((l,_)=>a`${_?", ":""}<button class="ent" @click=${()=>m.onSelectModule(l)}>${vt(l,m.index,b)}</button>`):a`<span class="muted">${b("box.circuit_unknown")}</span>`}
      ${!r.circuits.length&&se(r,c).length?a`<span class="muted small"> · ${b("box.carried")}</span>`:p}
    </dd>
    ${k(b("box.cable"),[r.cable,r.length_m===null?null:`${r.length_m} m`].filter(Boolean).join(" \xB7 "))}
    ${k(b("box.route"),r.route)}
    <dt>${b("box.leads_to")}</dt>
    <dd>
      ${v?a`<button class="ent" @click=${()=>m.onSelectBox(v.box.id,v.conduit?.id??null)}>
            ${v.box.name}${v.conduit?` \xB7 ${L(v.conduit,b)}`:` \xB7 ${b("box.entry_unknown")}`}
          </button>`:r.end==="point"&&r.point?a`${$t(r.point.kind)} ${gt(r.point,b)}
              ${r.point.entity_id?a` · <button class="ent" @click=${()=>m.onMoreInfo(r.point.entity_id)}>${r.point.entity_id}</button>`:p}`:xt(u,r,m)}
    </dd>
    ${r.point?.alert?a`<dt>${b("el.d.alert")}</dt><dd class="alert-text"><span class="amark-chip">!</span> ${r.point.alert}</dd>`:p}
    ${y.length?a`<dt>${b("box.connectors")}</dt>
          <dd>
            ${y.map(l=>l.wire==="all"?`${b("box.joined_to")} ${l.conduits.filter(_=>_!==r.id).map(_=>{let h=u.conduits.find(g=>g.id===_);return h?L(h,b):"?"}).join(", ")}`:`${l.kind} (${b(`box.wire.${l.wire}`)})`).join(" \xB7 ")}
          </dd>`:p}
    ${k(b("el.d.notes"),r.notes)}
  </dl>`})(e,d,n,t):p}
  </div>`}function Ri(e){let{t,boxes:i}=e;if(!i.length)return p;let n=i.find(o=>o.id===e.selectedBoxId),s=Ee(i);return a`<section class="board-section bx-section" aria-label=${t("box.title")}>
    <h3 class="board-title">${t("box.title")}</h3>
    <div class="bx-tiles">
      ${i.map(o=>{let d=(function(r,c){return r.conduits.filter(m=>!m.side||!se(m,c).length&&m.end!=="spare"||m.end==="unknown"&&!m.end_box_id&&!m.label).length})(o,s),u=Mi(o,s);return a`<button class=${o.id===e.selectedBoxId?"bx-tile sel":"bx-tile"} @click=${()=>e.onSelectBox(o.id===e.selectedBoxId?null:o.id)}>
          <span class="bx-tile-n">${o.name}${o.alert||o.conduits.some(r=>r.point?.alert)?a` <span class="amark-chip">!</span>`:p}</span>
          <span class="muted small">${o.location??""}</span>
          <span class="bx-tile-c">${[...u.values()].map(r=>a`<span class="c" style=${`background:${r}`}></span>`)}
            <span class="small">${t("box.n_conduits",{n:o.conduits.length})}</span>
            ${d?a`<span class="small warn-t">· ${t("box.to_complete",{n:d})}</span>`:p}</span
          >
        </button>`})}
    </div>
    ${n?Ei(n,e):p}
  </section>`}function wt(e,t){let{t:i}=t;return a`<li>
    <button class="ent bx-node" @click=${()=>t.onSelectBox(e.box.id)}>▣ ${e.box.name}</button>
    ${e.box.location?a`<span class="muted small"> · ${e.box.location}</span>`:p}
    ${e.points.length||e.unknown.length||e.children.length?a`<ul>
          ${e.points.map(n=>a`<li>
              <button class="ent" @click=${()=>t.onSelectBox(e.box.id,n.id)}>${$t(n.point.kind)} ${gt(n.point,i)}</button>
              ${n.point.alert?a`<span class="amark-chip">!</span>`:p}
            </li>`)}
          ${e.children.map(n=>wt(n,t))}
          ${e.unknown.map(n=>a`<li class="muted"><button class="ent" @click=${()=>t.onSelectBox(e.box.id,n.id)}>${L(n,i)}</button> → ?</li>`)}
        </ul>`:p}
  </li>`}function ji(e){return Math.max(1,e.width_modules||1)}function Ti(e){return e===null?"grid-auto-columns:minmax(var(--him-slot-min),var(--him-slot))":"grid-auto-columns:minmax(var(--him-slot-min),1fr)"}function Wn(e,t,i={}){let n=["m"];return e.kind==="rcd"&&n.push("d"),e.kind==="rcbo"&&n.push("d"),e.kind==="device"&&n.push("s"),e.kind==="spacer"&&n.push("sp"),bi(e)&&n.push("u"),e.status==="spare"?n.push("spare"):i.off&&n.push("off"),e.fed_by&&n.push("fx"),e.alert&&n.push(e.alert_level==="info"?"al al-info":"al"),i.link&&n.push(i.link),t&&n.push("sel"),n.join(" ")}function Di(e,t){let i=Me(t.hass,e.power_entity_id),n=!!e.power_entity_id,s=X(e),o=(function(b,v){switch(b.kind){case"rcd":return`${b.sensitivity_ma?v("el.sensitivity",{ma:b.sensitivity_ma}):"? mA"} \xB7 ${b.rcd_type&&b.rcd_type!=="?"?v("el.type",{t:b.rcd_type}):v("el.unknown_type")}`;case"breaker":case"rcbo":return b.circuit_name||"?";case"device":return X(b)===b.label?b.notes?.split(`
`)[0]??"":b.label;default:return""}})(e,t.t),d=e.status!=="spare"&&We(e,t.hass),u=e.status==="spare"?t.t("el.tag.spare"):d?t.t("el.tag.off"):"",r=e.fed_by&&t.feeder?t.t("el.fx",{ref:t.feeder.ref||X(t.feeder)}):"",c=e.alert?t.t("el.alert",{text:e.alert.replace(/\n/g," \xB7 ")}):"",m=[t.t("el.module_aria",{kind:t.t(`el.kind.${e.kind}`),ref:e.ref,title:s,name:o}),u,r,c].filter(Boolean).join(" \xB7 ");return a`<button
    class=${Wn(e,t.selected,{off:d,link:t.link??null})}
    style=${`grid-column:span ${ji(e)}`}
    data-module-id=${e.id}
    data-kind=${e.kind}
    aria-label=${m}
    aria-pressed=${t.selected?"true":"false"}
    title=${[e.ref,o,u,r,c].filter(Boolean).join(" \xB7 ")}
    @click=${t.onClick}
  >
    ${r?a`<span class="fxmark" aria-hidden="true">↱</span>`:p}
    ${n?a`<span class=${`led${i!==null&&i>0?" on":""}`}></span>`:p}
    <b>${s}</b><small>${o}</small>
    ${u?a`<span class=${e.status==="spare"?"tag spare":"tag off"}>${u}</span>`:p}
    ${n?a`<span class="w" title=${Ge(i,t.lang)}>${$i(i,t.lang)}</span>`:p}
    ${e.alert?a`<span class="amark" aria-hidden="true">!</span>`:t.warned?a`<span class="wmark" aria-hidden="true"></span>`:p}
  </button>`}function Oi(e,t){let i=t?e.modules.get(t):void 0;return i?{index:e,up:new Set(e.chain(i).map(n=>n.id)),down:e.downstream(i.id)}:{index:e,up:new Set,down:new Set}}function Bi(e,t){return e?e.up.has(t)?"up":e.down.has(t)?"down":null:null}function Fi(e,t){return t(`check.${e.code}`,e.params)}function zi(e,t){if(e.kind==="main_breaker")return t("el.d.head_only",{ref:e.ref||t("el.kind.main_breaker"),ma:e.sensitivity_ma??"?"});let i=[e.rating_a?`${e.rating_a} A`:"? A",e.sensitivity_ma?`${e.sensitivity_ma} mA`:"? mA"];return i.push(e.rcd_type&&e.rcd_type!=="?"?t("el.type",{t:e.rcd_type}):t("el.unknown_type")),`${e.ref} \xB7 ${i.join(" ")}`}function yt(e,t,i,n){let s=e.ref||`${t(`el.kind.${e.kind}`)} ${X(e)}`,o=i.boardOf.get(e.id);return o&&n&&o.id!==n.id?`${s} (${o.name})`:s}function Li(e){return Array.from({length:Math.max(0,e)},()=>a`<div class="m free" aria-hidden="true"></div>`)}function Je(e,t){let i=e&&(t.capacity||e.modules_per_row)||null,n=t.modules.reduce((s,o)=>s+Math.max(1,o.width_modules||1),0);return{used:n,capacity:i,over:i!==null&&n>i}}function Ui(e,t){let i=e.supply??[];if(!i.length&&!t.extra)return p;let{t:n}=t,s=i.map(d=>Me(t.hass,d.power_entity_id)).find(d=>d!==null)??fi(t.hass,_i(e)),o=t.links?t.links.index.fed(i[i.length-1]?.id??"").length:0;return a`<div class="supply" role="group" aria-label=${n("el.supply")}>
    <span class="rl">${n("el.supply")}</span>
    ${i.map((d,u)=>{let r=Me(t.hass,d.power_entity_id),c=d.kind==="main_breaker"?(function(y,k){return y===null||!k?null:Math.round(y/(230*k)*100)})(s,d.rating_a):null,m=d.id===t.selectedModuleId,b=d.kind==="main_breaker"?[d.sensitivity_ma?`${d.sensitivity_ma} mA`:"",d.model&&d.model!==n(`el.kind.${d.kind}`)?d.model:""].filter(Boolean).join(" \xB7 "):d.model??"",v=["sup",d.kind,m?"sel":"",Bi(t.links,d.id)??"",d.status==="spare"?"spare":We(d,t.hass)?"off":"",d.alert?d.alert_level==="info"?"al al-info":"al":""].filter(Boolean).join(" ");return a`${u?a`<span class="arrow" aria-hidden="true">→</span>`:p}
        <button
          class=${v}
          data-module-id=${d.id}
          aria-pressed=${m?"true":"false"}
          aria-label=${`${n(`el.kind.${d.kind}`)} ${X(d)} ${b}`}
          @click=${()=>t.onSelectModule(m?null:d.id)}
        >
          <ha-icon icon=${d.kind==="meter"?"mdi:meter-electric-outline":"mdi:electric-switch"}></ha-icon>
          <span class="txt">
            <small>${n(`el.kind.${d.kind}`)}</small>
            <b>${X(d)}</b>
            ${b?a`<small>${b}</small>`:p}
          </span>
          ${r===null?p:a`<span class="w">${$i(r,t.lang)}</span>`}
          ${d.alert?a`<span class="amark" title=${d.alert}>!</span>`:p}
          ${c===null?p:a`<span class="load" title=${n("el.load",{p:c,a:d.rating_a??"?"})}>
                <span class="bar"><span style=${`width:${Math.min(100,Math.max(0,c))}%`} class=${c>=80?"hot":""}></span></span>
                <span class="num">${c} %</span>
              </span>`}
        </button>`})}
    ${i.length&&o?a`<span class="arrow" aria-hidden="true">→</span><span class="muted small">${n("el.feeds_n",{n:o})}</span>`:p}
    ${t.extra??p}
  </div>`}function Hi(e,t,i,n){let{t:s,payload:o}=t,d=(function(h,g){let f={rcds:0,breakers:0,devices:0,unidentified:0,spare:0,off:0};for(let $ of h.rows)for(let x of $.modules)x.kind==="rcd"&&(f.rcds+=1),(x.kind==="breaker"||x.kind==="rcbo")&&(f.breakers+=1),x.kind==="device"&&(f.devices+=1),bi(x)&&(f.unidentified+=1),x.status==="spare"?f.spare+=1:We(x,g)&&(f.off+=1);return f})(e,t.hass),u=fi(t.hass,_i(e)),r=o.checks.filter(h=>h.board_id===e.id&&(h.severity==="warning"||h.code==="manual"));r.sort((h,g)=>+(g.code==="manual")-+(h.code==="manual"));let c=r.filter(h=>h.code==="manual").length,m=r.length-c,b=t.showWarnings===!0||t.showWarnings instanceof Set&&t.showWarnings.has(e.id),v=()=>t.onToggleWarnings(e.id),y=null,k=(e.supply??[]).find(h=>h.id===t.selectedModuleId);k&&(y={module:k,row:null});for(let h of e.rows){let g=h.modules.find(f=>f.id===t.selectedModuleId);g&&(y={module:g,row:h})}let l=Oi(i,t.selectedModuleId),_=e.fed_by?i.modules.get(e.fed_by)??null:null;return a`
    <div class="chips">
      <span class="chip"><span class="dot"></span>${s("el.rcd_count",{n:d.rcds})}</span>
      ${d.unidentified?a`<span class="chip"><span class="dot warn"></span>${s("el.to_identify",{n:d.unidentified})}</span>`:a`<span class="chip"><span class="dot"></span>${s("el.all_identified")}</span>`}
      ${d.off?a`<span class="chip"><span class="dot bad"></span>${s("el.off_count",{n:d.off})}</span>`:p}
      ${d.spare?a`<span class="chip"><span class="dot off"></span>${s("el.spare_count",{n:d.spare})}</span>`:p}
      ${_?a`<span class="chip">${s("el.board_fed_by",{ref:yt(_,s,i,e)})}</span>`:p}
      ${u===null?p:a`<span class="chip num">${s("el.now",{w:Ge(u,t.lang)})}</span>`}
      ${c?a`<button class="chip warn" aria-expanded=${b?"true":"false"} @click=${v}>
            <span class="amark-chip">!</span>${s("el.alerts",{n:c})}
          </button>`:p}
      ${m?a`<button class="chip warn" aria-expanded=${b?"true":"false"} @click=${v}>
            <span class="dot warn"></span>${s("el.warnings",{n:m})}
          </button>`:p}
      ${e.photo_path?a`<button class="chip" @click=${()=>t.onOpenPhoto(e.id)}><ha-icon icon="mdi:image" style="--mdc-icon-size:16px"></ha-icon>${s("el.photo")}</button>`:p}
    </div>
    ${b&&r.length?a`<div class="form">
          <ul class="warnlist">
            ${r.map(h=>a`<li class=${h.code==="manual"?`${h.severity} manual`:"warning"}>
                <button class="ent" @click=${()=>t.onSelectModule(h.module_id)}>${h.ref}</button> · ${Fi(h,s)}
              </li>`)}
          </ul>
          <span class="muted small">${s("check.disclaimer")}</span>
        </div>`:p}
    <div class=${l.up.size||l.down.size?"board linking":"board"}>
      ${Ui(e,{...t,links:l})}
      ${e.rows.map(h=>(function(g,f){let $=new Set(f.payload.checks.filter(I=>I.severity==="warning").map(I=>I.module_id)),x=Je(f.board??null,g),S=f.t("el.row",{label:g.label}),A=x.capacity===null?"":f.t("el.slots",{used:x.used,capacity:x.capacity});return a`<div
    class=${x.over?"rail over":"rail"}
    style=${Ti(x.capacity)}
    role="group"
    aria-label=${A?`${S} \xB7 ${A}`:S}
    title=${A}
    data-row-id=${g.id}
  >
    <span class="rl">${g.label}</span>
    ${g.modules.map(I=>Di(I,{hass:f.hass,t:f.t,lang:f.lang,selected:I.id===f.selectedModuleId,warned:$.has(I.id),link:Bi(f.links,I.id),feeder:I.fed_by?f.links?.index.feeder(I):null,onClick:()=>f.onSelectModule(I.id===f.selectedModuleId?null:I.id)}))}
    ${x.capacity===null?p:Li(x.capacity-x.used)}
  </div>`})(h,{...t,board:e,links:l}))}
    </div>
    ${y?(function(h,g,f){let{t:$}=f,x=$(`el.kind.${h.kind}`),S=x;h.kind==="breaker"||h.kind==="rcbo"?(S+=` ${X(h)}`,h.cable_mm2&&(S+=`, ${$("el.d.cable",{s:String(h.cable_mm2).replace(".",f.lang==="fr"?",":".")})}`)):h.kind==="rcd"?S=`${x} ${zi(h,$).split(" \xB7 ")[1]}`:h.kind==="main_breaker"&&(S=`${x} ${X(h)}${h.sensitivity_ma?` \xB7 ${h.sensitivity_ma} mA`:""}`);let A=f.index??new Ve(f.payload.model.boards),I=f.board??A.boardOf.get(h.id)??null,ae=A.feeder(h),U=A.chain(h),E=A.fed(h.id).filter(C=>C.kind!=="spacer"),B=h.kind==="breaker"||h.kind==="device"?A.protector(h):null,ee=h.status==="spare"?"spare":We(h,f.hass)?"off":null,F=C=>(M=>A.boardOf.get(M.id)?.id===I?.id)(C)?a`<button class="ent" @click=${()=>f.onSelectModule(C.id)}>${yt(C,$,A,I)}</button>`:a`<span>${yt(C,$,A,I)}</span>`,V=(function(C,M){return C.filter(T=>T.module_id===M)})(f.payload.checks,h.id).filter(C=>C.code!=="manual"),we=Me(f.hass,h.power_entity_id),te=h.kind==="breaker"||h.kind==="rcbo",ie=f.boxes?(function(C,M){let T=Ee(C),j={};for(let me of C)for(let J of me.conduits)J.end==="point"&&J.point&&T.get(J.id)?.includes(M)&&(j[J.point.kind]=(j[J.point.kind]??0)+J.point.count);return j})(f.boxes.boxes,h.id):{},ye=Object.entries(ie).map(([C,M])=>`${M} ${$(`box.point_n.${C}`)}`).join(" \xB7 "),oe=h.points_count??(h.circuit_kind==="lighting"?ie.light||null:h.circuit_kind==="sockets"&&(ie.socket??0)+(ie.outlet??0)||null);return a`<dl class="detail" aria-live="polite">
    <dt>${$("el.d.ref")}</dt>
    <dd>
      <b>${h.ref||"\u2014"}</b> · ${S}
      <button class="icon-btn" style="float:right;width:24px;height:24px" aria-label=${$("el.d.close")} @click=${()=>f.onSelectModule(null)}>✕</button>
    </dd>
    ${h.alert?a`<dt>${$("el.d.alert")}</dt><dd class=${h.alert_level==="info"?"alert-text info":"alert-text"}>${h.alert}</dd>`:p}
    ${h.model?a`<dt>${$("el.d.model")}</dt><dd>${h.model}</dd>`:p}
    ${ee?a`<dt>${$("el.d.status")}</dt><dd><span class=${`tag inline ${ee}`}>${$(`el.status.${ee}`)}</span></dd>`:p}
    ${h.kind==="meter"&&h.subscribed_kva?a`<dt>${$("el.d.kva")}</dt><dd>${String(h.subscribed_kva).replace(".",f.lang==="fr"?",":".")} kVA</dd>`:p}
    ${ae?a`<dt>${$("el.d.fed_by")}</dt>
          <dd>
            ${U.map((C,M)=>a`${M?a`<span class="muted"> ← </span>`:p}${F(C)}`)}
            ${h.fed_by?a`<span class="muted"> · ${$("el.d.fed_manual")}</span>`:p}
          </dd>`:p}
    ${te?a`<dt>${$("el.d.circuit")}</dt>
          <dd>
            ${h.circuit_name||"?"}
            ${h.circuit_kind==="unknown"?p:a`<span class="muted"> · ${$(`ck.kind.${h.circuit_kind}`)}</span>`}
          </dd>`:p}
    ${te&&(oe||ye)?a`<dt>${$("el.d.points")}</dt>
          <dd>
            ${oe&&xi(h)!==null?$("el.d.points_max",{n:oe,max:xi(h)}):oe||""}
            ${ye?a`<span class="muted">${oe?" \xB7 ":""}${$("box.counted",{list:ye})}</span>`:p}
          </dd>`:p}
    ${te&&f.boxes?(function(C,M){let T=(function(j,me){let J=Ai(j),nn=new Map(j.map(N=>[N.id,N])),sn=Ee(j),Qe=(N,H)=>(sn.get(H.id)??[]).includes(me),be=new Set,Ye=N=>{be.add(N.id);let H={box:N,points:[],unknown:[],children:[]},re=[];for(let R of N.conduits){if(!Qe(N,R))continue;R.end==="point"?H.points.push(R):R.end==="unknown"&&!J.has(Ne(N.id,R.id))&&H.unknown.push(R);let Z=J.get(Ne(N.id,R.id)),Te=Z?nn.get(Z[0]):void 0;Te&&!be.has(Te.id)&&!re.includes(Te)&&re.push(Te)}for(let R of j)for(let Z of R.conduits)Z.end==="box"&&Z.end_box_id===N.id&&!Z.end_conduit_id&&Qe(R,Z)&&!be.has(R.id)&&!re.includes(R)&&re.push(R);for(let R of re)be.has(R.id)||H.children.push(Ye(R));return H};return{roots:j.filter(N=>N.conduits.some(H=>H.end==="board"&&Qe(N,H))).map(N=>be.has(N.id)?null:Ye(N)).filter(N=>N!==null),loose:(function(N,H){let re=Ee(N);return N.filter(R=>Si(R).includes(H)||R.conduits.some(Z=>re.get(Z.id)?.includes(H)))})(j,me).filter(N=>!be.has(N.id)).map(N=>Ye(N))}})(M.boxes,C);return!T.roots.length&&!T.loose.length?p:a`<dt>${M.t("box.path")}</dt>
    <dd>
      <ul class="bx-tree">
        ${T.roots.map(j=>wt(j,M))}
      </ul>
      ${T.loose.length?a`<div class="muted small">${M.t("box.loose")}</div>
            <ul class="bx-tree">
              ${T.loose.map(j=>wt(j,M))}
            </ul>`:p}
    </dd>`})(h.id,f.boxes):p}
    ${te?(function(C,M){if(C.status==="spare")return p;if(gi.includes(C.circuit_kind))return a`<dt>${M("norm.title")}</dt><dd class="norm">${M(`norm.${C.circuit_kind}`)}</dd>`;let T=C.circuit_kind==="unknown"?vi(C.rating_a):null;return T?a`<dt>${M("norm.title")}</dt>
    <dd class="norm"><span class="muted">${M("norm.guess",{kind:M(`ck.kind.${T}`).toLowerCase()})} :</span> ${M(`norm.${T}`)}</dd>`:p})(h,$):p}
    ${h.area_ids.length?a`<dt>${$("el.d.areas")}</dt><dd>${ht(f.hass,h.area_ids).join(" \xB7 ")}</dd>`:p}
    ${h.kind==="breaker"?a`<dt>${$("el.d.protected_by")}</dt><dd>${B?zi(B,$):a`<span class="muted">${$("el.d.no_rcd")}</span>`}</dd>`:p}
    ${E.length?a`<dt>${$("el.d.feeds")}</dt>
          <dd>${E.map((C,M)=>a`${M?", ":p}${F(C)}`)}</dd>`:p}
    ${h.power_entity_id?a`<dt>${$("el.d.measure")}</dt>
          <dd>
            <span class="num">${Ge(we,f.lang)}</span> ·
            <button class="ent" @click=${()=>f.onMoreInfo(h.power_entity_id)}>${h.power_entity_id}</button>
          </dd>
          <dt>${$("el.d.history")}</dt>
          <dd>${(function(C,M,T){if(C===null)return a`<span class="muted small">…</span>`;let{line:j,area:me}=ri(C,M[0],M[1]);return j?a`<svg class="spark" viewBox="0 0 200 42" preserveAspectRatio="none" role="img" aria-label=${T("el.d.history")}>
    ${O`<path d=${me} fill="var(--him-accent)" opacity=".15"></path>
    <path d=${j} fill="none" stroke="var(--him-accent)" stroke-width="1.6" vector-effect="non-scaling-stroke"></path>`}
  </svg>`:a`<span class="muted small">${T("el.d.no_history")}</span>`})(f.history,f.historyRange,$)}</dd>`:p}
    ${h.energy_entity_id?a`<dt>${$("el.d.energy")}</dt>
          <dd><button class="ent" @click=${()=>f.onMoreInfo(h.energy_entity_id)}>${h.energy_entity_id}</button></dd>`:p}
    ${h.entity_ids.length?a`<dt>${$("el.d.entities")}</dt>
          <dd>${h.entity_ids.map(C=>a`<button class="ent" @click=${()=>f.onMoreInfo(C)}>${C}</button> `)}</dd>`:p}
    ${h.notes?a`<dt>${$("el.d.notes")}</dt><dd style="white-space:pre-line">${h.notes}</dd>`:p}
    ${V.length?a`<dt>${$("el.d.warnings")}</dt>
          <dd><ul class="warnlist">${V.map(C=>a`<li class=${C.severity}>${Fi(C,$)}</li>`)}</ul></dd>`:p}
  </dl>`})(y.module,y.row,{...t,index:i,board:e,boxes:n}):p}
  `}var kt,Vn=["breaker","rcd","rcbo","device","spacer"],Gn=[2,6,10,16,20,25,32,40,50,63],Kn=[25,40,63,80,100],Jn=[10,30,100,300,500],Zn=["AC","A","F","B","?"],Qn=["B","C","D","?"],Yn=[1.5,2.5,4,6,10,16],Xn=[15,30,45,60,90],es=[300,500,650],ts=["active","off","spare"],is=["lighting","sockets","dedicated","cooking","water_heater","heating","feeder","other","unknown"];function Ze(e){for(let t of e.rows)for(let i of t.modules){let n=/^([A-Za-z]+\d+)-/.exec(i.ref);if(n)return n[1]}return""}var qi=class extends G{constructor(){super(),this._drag=null,this._initialised=!1,this._boards=[],this._selected=null,this._dirty=!1,this._busy=null,this._error=null,this._dragOver=null,this.boardId=null}connectedCallback(){super.connectedCallback(),pt().then(()=>this.requestUpdate())}willUpdate(){!this._initialised&&this.payload&&(this._initialised=!0,this._boards=Ke(this.payload.model.boards),this._boards.length||this._addBoard(!1),this.boardId&&this._boards.some(e=>e.id===this.boardId)||(this.boardId=this._boards[0]?.id??null))}get _t(){return pe((this.hass?.locale?.language??"fr").startsWith("fr")?"fr":"en")}get _lang(){return(this.hass?.locale?.language??"fr").startsWith("fr")?"fr":"en"}get _board(){return this._boards.find(e=>e.id===this.boardId)}_touch(){this._boards=[...this._boards],this._dirty=!0}_locate(e){for(let t of this._boards){let i=t.supply??=[],n=i.findIndex(s=>s.id===e);if(n>=0)return{list:i,row:null,index:n};for(let s of t.rows){let o=s.modules.findIndex(d=>d.id===e);if(o>=0)return{list:s.modules,row:s,index:o}}}return null}_patch(e,t){let i=this._locate(e);i&&(i.list[i.index]={...i.list[i.index],...t},this._touch())}_addSupply(e){let t=this._board,i=Pe(e,`${Ze(t)||`T${this._boards.indexOf(t)+1}`}-${e==="meter"?"CPT":"AGCP"}`),n=t.supply??=[];e==="meter"?n.unshift(i):n.push(i),this._selected=i.id,this._touch()}_addBoard(e=!0){let t=this._boards.length+1,i={id:K(),name:`Tableau ${t}`,location:null,area_id:null,photo_path:null,rows:[]};i.rows.push({id:K(),label:"R1",modules:[Pe("rcd",`T${t}-R1-ID`)]}),this._boards=[...this._boards,i],this.boardId=i.id,e&&this._touch()}_addRow(){let e=this._board;if(!e)return;let t=`R${e.rows.length+1}`,i=Ze(e)||`T${this._boards.indexOf(e)+1}`;e.rows.push({id:K(),label:t,modules:[Pe("rcd",`${i}-${t}-ID`)]}),this._touch()}_addSpacer(e){let t=this._board,i=Ze(t)||`T${this._boards.indexOf(t)+1}`,n=e.modules.filter(o=>o.kind==="spacer").length+1,s=Pe("spacer",`${i}-${e.label}-V${n}`);e.modules.push(s),this._selected=s.id,this._touch()}_addModule(e){let t=this._board,i=Ze(t)||`T${this._boards.indexOf(t)+1}`,n=e.modules.filter(o=>o.kind==="breaker"||o.kind==="rcbo").length+1,s=Pe("breaker",`${i}-${e.label}-${n}`);e.modules.push(s),this._selected=s.id,this._touch()}_delete(e){let t=this._locate(e);if(!t)return;let i=t.list[t.index];window.confirm(this._t("edit.confirm_delete",{name:i.ref||i.circuit_name||i.label}))&&(t.list.splice(t.index,1),this._selected=null,this._touch())}_deleteRow(e){let t=this._board;window.confirm(this._t("edit.confirm_delete",{name:e.label}))&&(t.rows=t.rows.filter(i=>i.id!==e.id),this._touch())}_deleteBoard(){let e=this._board;window.confirm(this._t("edit.confirm_delete",{name:e.name}))&&(this._boards=this._boards.filter(t=>t.id!==e.id),this.boardId=this._boards[0]?.id??null,this._dirty=!0)}_move(e,t){let i=this._locate(e);i?.row&&(i.row.modules=(function(n,s,o){let d=n.slice();if(s<0||s>=d.length)return d;let[u]=d.splice(s,1),r=Math.max(0,Math.min(o,d.length));return d.splice(r,0,u),d})(i.row.modules,i.index,i.index+t),this._touch(),this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-module-id="${e}"]`)?.focus()))}moveTo(e,t,i){let n=this._locate(e);if(!n?.row||e===i)return;let[s]=n.list.splice(n.index,1),o=i?t.modules.findIndex(d=>d.id===i):-1;o<0?t.modules.push(s):t.modules.splice(o,0,s),this._touch()}async _upload(e){let t=e.target,i=t.files?.[0],n=this._board;if(i&&n&&this.hass){this._busy=this._t("ee.photo_uploading");try{n.photo_path=await Pn(this.hass,n.id,i),this._touch()}catch(s){this._error=this._t("edit.failed",{error:W(s)})}finally{this._busy=null,t.value=""}}}async _save(){if(this.hass&&this.payload){this._busy="\u2026",this._error=null;try{await ct(this.hass,"boards",this._boards,this.payload.section_revisions.boards),this._dirty=!1,z(this,"him-saved",{boardId:this.boardId})}catch(e){let t=ne(e);t==="conflict"?z(this,"him-conflict"):this._error=t==="unauthorized"?this._t("edit.refused"):this._t("edit.failed",{error:W(e)})}finally{this._busy=null}}}_cancel(){(!this._dirty||window.confirm(this._t("edit.unsaved")+" \u2014 "+this._t("edit.cancel")+" ?"))&&z(this,"him-cancel")}render(){let e=this._t,t=this._board,i=this._selected?this._locate(this._selected):null,n=new Ve(this._boards),s=Oi(n,this._selected),o=t?.supply??[];return a`
      <div class="toolbar">
        ${this._boards.length>1?P("ee-board",e("el.board"),this.boardId,this._boards.map(d=>({value:d.id,label:d.name})),d=>{this.boardId=d,this._selected=null}):p}
        <span style="flex:1"></span>
        ${this._dirty?a`<span class="badge warn">${e("edit.unsaved")}</span>`:p}
        <button class="btn" @click=${this._cancel}>${e("edit.cancel")}</button>
        <button class="btn pri" ?disabled=${!!this._busy||!this._dirty} @click=${this._save}>${e("edit.save")}</button>
      </div>
      ${this._error?a`<div class="banner" role="alert">${this._error}</div>`:p}
      ${this._busy&&this._busy!=="\u2026"?a`<div class="banner info">${this._busy}</div>`:p}
      ${t?a`<div class="ed">
            <div style="display:flex;flex-direction:column;gap:8px;min-width:0">
              <div class="grid2">
                ${w("ee-bname",e("ee.board_name"),t.name,d=>{t.name=d,this._touch()})}
                ${w("ee-bloc",e("ee.board_location"),t.location,d=>{t.location=d||null,this._touch()})}
              </div>
              ${w("ee-bslots",e("ee.board_slots"),t.modules_per_row??"",d=>{let u=Math.round(Number(d));t.modules_per_row=d.trim()&&u>0?Math.min(96,u):null,this._touch()},{type:"number"})}
              ${this.hass?mt(this.hass,"ee-barea",e("ee.board_area"),t.area_id,!1,d=>{t.area_id=d[0]??null,this._touch()}):p}
              ${this._boards.length>1?P("ee-bfed",e("ee.board_fed_by"),t.fed_by??"",[{value:"",label:"\u2014"},...[...n.modules.values()].filter(d=>n.boardOf.get(d.id)?.id!==t.id&&d.kind!=="spacer").map(d=>({value:d.id,label:this._optionLabel(d,n,t)}))],d=>{t.fed_by=d||null,this._touch()}):p}
              <span class="muted small">${e("ee.select_hint")}</span>
              <div class=${s.up.size||s.down.size?"board linking":"board"}>
                ${Ui(t,{hass:this.hass,t:e,lang:this._lang,selectedModuleId:this._selected,links:s,onSelectModule:d=>this._selected=d,extra:a`${o.some(d=>d.kind==="meter")?p:a`<button class="btn" @click=${()=>this._addSupply("meter")}>${e("ee.add_meter")}</button>`}
                  ${o.some(d=>d.kind==="main_breaker")?p:a`<button class="btn" @click=${()=>this._addSupply("main_breaker")}>${e("ee.add_main_breaker")}</button>`}`})}
                ${t.rows.map(d=>this._renderRail(d,s))}
              </div>
              <div class="btns">
                <button class="btn" @click=${this._addRow}>${e("ee.add_row")}</button>
                <button class="btn" @click=${()=>this._addBoard()}>${e("ee.add_board")}</button>
                <label class="btn" style="display:inline-flex;align-items:center">
                  ${e("ee.photo_upload")}
                  <input type="file" accept="image/*" style="display:none" @change=${this._upload} />
                </label>
                ${t.photo_path?a`<button class="btn" @click=${()=>{t.photo_path=null,this._touch()}}>${e("ee.photo_remove")}</button>`:p}
                <button class="btn danger" @click=${this._deleteBoard}>${e("ee.delete_board")}</button>
              </div>
            </div>
            ${i?this._renderForm(i.list[i.index],i.row,n):a`<div class="form muted">${e("ee.select_hint")}</div>`}
          </div>`:p}
    `}_optionLabel(e,t,i){let n=this._t,s=t.boardOf.get(e.id);return`${e.ref||"\u2014"} \xB7 ${n(`el.kind.${e.kind}`)} ${X(e)}${(e.kind==="breaker"||e.kind==="rcbo")&&e.circuit_name&&e.circuit_name!=="?"?` \xB7 ${e.circuit_name}`:""}${s&&i&&s.id!==i.id?` (${s.name})`:""}`}_renderRail(e,t){let i=this._t;return a`<div
      class="rail"
      style=${Ti(Je(this._board??null,e).capacity)}
      data-row-id=${e.id}
      @dragover=${n=>{this._drag&&n.preventDefault()}}
      @drop=${n=>{n.preventDefault(),this._drag&&!n.target.closest("[data-module-id]")&&this.moveTo(this._drag.moduleId,e,null),this._drag=null,this._dragOver=null}}
    >
      <span class="rl">${e.label}</span>
      ${e.modules.map(n=>a`<div
          draggable="true"
          style=${`grid-column:span ${ji(n)}`}
          class=${this._dragOver===n.id?"cell drag-wrap":"cell"}
          @dragstart=${s=>{this._drag={moduleId:n.id},s.dataTransfer?.setData("text/plain",n.id)}}
          @dragend=${()=>{this._drag=null,this._dragOver=null}}
          @dragover=${s=>{this._drag&&(s.preventDefault(),this._dragOver=n.id)}}
          @drop=${s=>{s.preventDefault(),s.stopPropagation(),this._drag&&this.moveTo(this._drag.moduleId,e,n.id),this._drag=null,this._dragOver=null}}
        >
          ${Di(n,{hass:this.hass,t:i,lang:this._lang,selected:n.id===this._selected||this._dragOver===n.id,warned:!1,link:t?.up.has(n.id)?"up":t?.down.has(n.id)?"down":null,feeder:n.fed_by?t?.index.feeder(n):null,onClick:()=>this._selected=n.id})}
        </div>`)}
      ${(()=>{let n=Je(this._board??null,e);return n.capacity===null?p:Li(n.capacity-n.used)})()}
      <button class="add" aria-label=${i("ee.add_module",{label:e.label})} @click=${()=>this._addModule(e)}>+</button>
      <button class="add add-sp" aria-label=${i("ee.add_spacer",{label:e.label})} title=${i("ee.add_spacer",{label:e.label})} @click=${()=>this._addSpacer(e)}>▢</button>
    </div>
    ${(()=>{let n=Je(this._board??null,e);return a`<div class=${n.over?"rail-meta over":"rail-meta"}>
        ${e.label} · ${n.capacity===null?i("el.slots_unknown",{used:n.used}):i("el.slots",{used:n.used,capacity:n.capacity})}
      </div>`})()}`}_renderForm(e,t,i){let n=this._t,s=this.hass,o=l=>this._patch(e.id,l),d=l=>l===""||l==="?"?null:Number(l),u=e.kind==="breaker"||e.kind==="rcbo",r=e.kind==="rcd"||e.kind==="rcbo",c=this._board,m=i.defaultFeeder(e),b=a`${P("ee-fed",n("ee.f.fed_by"),e.fed_by??"",[{value:"",label:n("ee.f.fed_auto",{ref:m?m.ref||n(`el.kind.${m.kind}`):n("ee.f.fed_none")})},...i.candidates(e).map(l=>({value:l.id,label:this._optionLabel(l,i,c)}))],l=>o({fed_by:l||null}))}
      <span class="muted small">${n("ee.fed_hint")}</span>`,v=e.kind==="spacer"?p:P("ee-status",n("ee.f.status"),e.status??"active",ts.map(l=>({value:l,label:n(`el.status.${l}`)})),l=>o({status:l})),y=a`${w("ee-alert",n("ee.f.alert"),e.alert,l=>o({alert:l.trim()?l:null}),{suggestions:[1,2,3,4,5,6,7,8,9].map(l=>n(`ee.alert.s${l}`)),hint:a`<span class="muted small">${n("ee.alert_hint")}</span>`})}
      ${e.alert?P("ee-alert-level",n("ee.f.alert_level"),e.alert_level??"warning",["warning","info"].map(l=>({value:l,label:n(`ee.alert_level.${l}`)})),l=>o({alert_level:l})):p}`;if(!t)return this._renderSupplyForm(e,b,v,y);let k=t.modules.indexOf(e);return a`<div class="form" aria-label=${e.ref}>
      <b>${e.ref||"\u2014"}</b>
      ${P("ee-kind",n("ee.f.kind"),e.kind,Vn.map(l=>({value:l,label:n(`el.kind.${l}`)})),l=>o({kind:l,width_modules:l==="rcd"?Math.max(2,e.width_modules):e.width_modules}))}
      ${w("ee-ref",n("ee.f.ref"),e.ref,l=>o({ref:l}))}
      ${v}
      ${e.kind==="spacer"?p:y}
      ${e.kind==="spacer"?p:b}
      ${u?a`<div class="grid2">
            ${P("ee-rating",n("ee.f.rating"),e.rating_a??"?",[...Gn.map(l=>({value:l,label:`${l} A`})),{value:"?",label:"?"}],l=>o({rating_a:d(l)}))}
            ${P("ee-curve","\xA0",e.curve,Qn.map(l=>({value:l,label:l})),l=>o({curve:l}))}
          </div>`:p}
      ${e.kind==="rcd"?P("ee-rcdr",n("ee.f.rcd_rating"),e.rating_a??"?",[...Kn.map(l=>({value:l,label:`${l} A`})),{value:"?",label:"?"}],l=>o({rating_a:d(l)})):p}
      ${r?a`<div class="grid2">
            ${P("ee-sens",n("ee.f.sensitivity"),e.sensitivity_ma??"?",[...Jn.map(l=>({value:l,label:`${l} mA`})),{value:"?",label:"?"}],l=>o({sensitivity_ma:d(l)}))}
            ${P("ee-rcdt",n("ee.f.rcd_type"),e.rcd_type,Zn.map(l=>({value:l,label:l})),l=>o({rcd_type:l}))}
          </div>`:p}
      ${u?a`
            ${w("ee-circ",n("ee.f.circuit"),e.circuit_name,l=>o({circuit_name:l}))}
            ${P("ee-ck",n("ee.f.circuit_kind"),e.circuit_kind,is.map(l=>({value:l,label:n(`ck.kind.${l}`)})),l=>o({circuit_kind:l}))}
            ${(()=>{let l=e.circuit_kind==="unknown"?vi(e.rating_a):null;return l?a`<div class="norm small">
                  ${n("norm.guess",{kind:n(`ck.kind.${l}`).toLowerCase()})}
                  <button class="btn" @click=${()=>o({circuit_kind:l})}>${n("ee.apply_guess")}</button>
                </div>`:gi.includes(e.circuit_kind)?a`<div class="norm small"><b>${n("norm.title")}</b> · ${n(`norm.${e.circuit_kind}`)}</div>`:p})()}
            ${w("ee-points",n("ee.f.points"),e.points_count??"",l=>{let _=Math.round(Number(l));o({points_count:l.trim()&&_>=0?Math.min(99,_):null})},{type:"number"})}
            ${mt(s,"ee-areas",n("ee.f.areas"),e.area_ids,!0,l=>o({area_ids:l}))}
            ${P("ee-cable",n("ee.f.cable"),e.cable_mm2??"",[{value:"",label:"?"},...Yn.map(l=>({value:l,label:`${String(l).replace(".",this._lang==="fr"?",":".")} mm\xB2`}))],l=>o({cable_mm2:l?Number(l):null}))}
          `:p}
      ${e.kind==="device"?a`${w("ee-label",n("ee.f.label"),e.label,l=>o({label:l}))}
          ${w("ee-ents",n("ee.f.entities"),e.entity_ids.join(", "),l=>o({entity_ids:l.split(",").map(_=>_.trim()).filter(_=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(_))}))}`:p}
      ${u||e.kind==="device"?a`${ge(s,"ee-power",n("ee.f.power"),e.power_entity_id,"power",l=>o({power_entity_id:l}))}
          ${ge(s,"ee-energy",n("ee.f.energy"),e.energy_entity_id,"energy",l=>o({energy_entity_id:l}))}
          ${ge(s,"ee-switch",n("ee.f.switch"),e.switch_entity_id,null,l=>o({switch_entity_id:l}),["switch","light","input_boolean"])}`:p}
      ${e.kind==="spacer"?p:w("ee-model",n("ee.f.model"),e.model,l=>o({model:l||null}))}
      ${w("ee-width",n("ee.f.width"),e.width_modules,l=>o({width_modules:Math.max(1,Math.min(24,Number(l)||1))}),{type:"number"})}
      <div class="f">
        <label for="ee-notes">${n("ee.f.notes")}</label>
        <textarea class="inp" id="ee-notes" rows="3" .value=${e.notes??""} @input=${l=>o({notes:l.target.value||null})}></textarea>
      </div>
      <div class="btns">
        <button class="btn" ?disabled=${k<=0} @click=${()=>this._move(e.id,-1)}>${n("ee.move_left")}</button>
        <button class="btn" ?disabled=${k>=t.modules.length-1} @click=${()=>this._move(e.id,1)}>${n("ee.move_right")}</button>
        <button class="btn danger" @click=${()=>this._delete(e.id)}>${n("ee.delete")}</button>
      </div>
      <div class="btns">
        ${w("ee-row",n("ee.row_label"),t.label,l=>{t.label=l,this._touch()})}
        ${w("ee-rcap",n("ee.row_capacity"),t.capacity??"",l=>{let _=Math.round(Number(l));t.capacity=l.trim()&&_>0?Math.min(96,_):null,this._touch()},{type:"number"})}
        <button class="btn danger" @click=${()=>this._deleteRow(t)}>${n("ee.delete_row")}</button>
      </div>
    </div>`}_renderSupplyForm(e,t,i,n){let s=this._t,o=this.hass,d=r=>this._patch(e.id,r),u=r=>r===""||r==="?"?null:Number(r);return a`<div class="form" aria-label=${e.ref}>
      <b>${s(`el.kind.${e.kind}`)}</b>
      ${w("ee-ref",s("ee.f.ref"),e.ref,r=>d({ref:r}))}
      ${w("ee-model",s("ee.f.model"),e.model,r=>d({model:r||null}))}
      ${e.kind==="meter"?w("ee-kva",s("ee.f.kva"),e.subscribed_kva??"",r=>{let c=Number(r.replace(",","."));d({subscribed_kva:r.trim()&&c>0?c:null})},{type:"number"}):a`<div class="grid2">
            ${P("ee-hr",s("ee.f.head_rating"),e.rating_a??"?",[...Xn.map(r=>({value:r,label:`${r} A`})),{value:"?",label:"?"}],r=>d({rating_a:u(r)}))}
            ${P("ee-hs",s("ee.f.sensitivity"),e.sensitivity_ma??"?",[...es.map(r=>({value:r,label:`${r} mA`})),{value:"?",label:"?"}],r=>d({sensitivity_ma:u(r)}))}
          </div>`}
      ${i}
      ${n}
      ${t}
      ${ge(o,"ee-power",s("ee.f.power"),e.power_entity_id,"power",r=>d({power_entity_id:r}))}
      ${ge(o,"ee-energy",s("ee.f.energy"),e.energy_entity_id,"energy",r=>d({energy_entity_id:r}))}
      <div class="f">
        <label for="ee-notes">${s("ee.f.notes")}</label>
        <textarea class="inp" id="ee-notes" rows="3" .value=${e.notes??""} @input=${r=>d({notes:r.target.value||null})}></textarea>
      </div>
      <div class="btns">
        <button class="btn danger" @click=${()=>this._delete(e.id)}>${s("ee.delete_supply")}</button>
      </div>
    </div>`}};kt=qi,kt.styles=$e,kt.properties={hass:{attribute:!1},payload:{attribute:!1},boardId:{attribute:!1},_boards:{state:!0},_selected:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_dragOver:{state:!0}};var At,Wi=["top","bottom","left","right"],ns=["unknown","board","box","point","spare"],ss=["socket","light","switch","device","outlet","other"],as=["all","phase","neutral","earth","switched","traveler","other","unknown"],os=["ICTA","IRL","Gaine annel\xE9e","C\xE2ble seul","Moulure"],rs=["3G1.5","3G2.5","3G6","2x1.5","4G1.5","5G1.5"],ls=["Wago 221-412","Wago 221-413","Wago 221-415","Wago 2273","Domino","Liaison"];function Vi(e,t,i){if(t===i)return;let n=e.connectors.filter(u=>u.wire==="all"),s=n.find(u=>u.conduits.includes(t)&&u.conduits.includes(i));if(s){s.conduits=s.conduits.filter(u=>u!==i),s.conduits.length<2&&(e.connectors=e.connectors.filter(u=>u!==s));return}let o=n.find(u=>u.conduits.includes(t)),d=n.find(u=>u.conduits.includes(i));o&&d?(o.conduits=[...o.conduits,...d.conduits.filter(u=>!o.conduits.includes(u))],e.connectors=e.connectors.filter(u=>u!==d)):o?o.conduits.push(i):d?d.conduits.push(t):e.connectors.push({id:K(),kind:"Liaison",poles:null,wire:"all",circuit:null,conduits:[t,i],notes:null})}var Gi=class extends G{constructor(){super(),this._initialised=!1,this._boxes=[],this._boxId=null,this._conduitId=null,this._linkFrom=null,this._dirty=!1,this._busy=!1,this._error=null}connectedCallback(){super.connectedCallback(),pt().then(()=>this.requestUpdate())}willUpdate(){!this._initialised&&this.payload&&(this._initialised=!0,this._boxes=Ke(this.payload.model.boxes??[]),this._boxId=this._boxes[0]?.id??null)}get _t(){return pe((this.hass?.locale?.language??"fr").startsWith("fr")?"fr":"en")}get _box(){return this._boxes.find(e=>e.id===this._boxId)}_touch(){this._boxes=[...this._boxes],this._dirty=!0}_addBox(){let e=(function(t){return{id:K(),name:t,location:null,area_id:null,photo_path:null,notes:null,alert:null,alert_level:"warning",sides:{top:2,bottom:2,left:2,right:2},circuits:[],conduits:[],connectors:[]}})(`${this._t("be.new_box")} ${this._boxes.length+1}`);this._boxes=[...this._boxes,e],this._boxId=e.id,this._conduitId=null,this._dirty=!0}_deleteBox(e){if(window.confirm(this._t("edit.confirm_delete",{name:e.name}))){this._boxes=this._boxes.filter(t=>t!==e);for(let t of this._boxes)for(let i of t.conduits)i.end_box_id===e.id&&Object.assign(i,{end:"unknown",end_box_id:null,end_conduit_id:null});this._boxId=this._boxes[0]?.id??null,this._conduitId=null,this._dirty=!0}}_addConduit(e,t){let i=this._box;if(!i)return;let n={id:K(),side:e,position:t,label:null,kind:null,diameter_mm:null,circuits:[],cable:null,length_m:null,route:null,end:"unknown",end_box_id:null,end_conduit_id:null,point:null,notes:null};i.conduits.push(n),this._conduitId=n.id,this._linkFrom=null,this._touch()}_deleteConduit(e,t){e.conduits=e.conduits.filter(i=>i!==t);for(let i of e.connectors)i.conduits=i.conduits.filter(n=>n!==t.id);e.connectors=e.connectors.filter(i=>i.wire!=="all"||i.conduits.length>1);for(let i of this._boxes)for(let n of i.conduits)n.end_conduit_id===t.id&&(n.end_conduit_id=null);this._conduitId=null,this._touch()}_clickConduit(e,t){let i=this._box;!i||e!==i.id?(e&&(this._boxId=e),this._conduitId=t??null):this._linkFrom&&t&&t!==this._linkFrom?(Vi(i,this._linkFrom,t),this._linkFrom=null,this._conduitId=t,this._touch()):(this._linkFrom=null,this._conduitId=t??null)}async _save(){if(this.hass&&this.payload){this._busy=!0,this._error=null;try{await ct(this.hass,"boxes",this._boxes,this.payload.section_revisions.boxes??0),this._dirty=!1,z(this,"him-saved",{})}catch(e){let t=ne(e);t==="conflict"?z(this,"him-conflict"):this._error=t==="unauthorized"?this._t("edit.refused"):this._t("edit.failed",{error:W(e)})}finally{this._busy=!1}}}_cancel(){(!this._dirty||window.confirm(this._t("edit.unsaved")+" \u2014 "+this._t("edit.cancel")+" ?"))&&z(this,"him-cancel")}_circuitOptions(){let e=[];for(let t of this.payload?.model.boards??[])for(let i of t.rows)for(let n of i.modules)(n.kind==="breaker"||n.kind==="rcbo"||n.kind==="device")&&e.push({value:n.id,label:`${n.ref||"?"} ${n.circuit_name&&n.circuit_name!=="?"?n.circuit_name:n.label||"?"}`});return e}_circuitsField(e,t,i,n){let s=this._circuitOptions();return a`<div class="f">
      <label for=${e}>${t}</label>
      <select
        class="sel"
        id=${e}
        multiple
        size=${Math.min(6,Math.max(3,s.length))}
        @change=${o=>n([...o.target.selectedOptions].map(d=>d.value))}
      >
        ${s.map(o=>a`<option value=${o.value} ?selected=${i.includes(o.value)}>${o.label}</option>`)}
      </select>
      <span class="muted small">${this._t("be.multi_hint")}</span>
    </div>`}render(){let e=this._t,t=this._box,i={hass:this.hass,t:e,boxes:this._boxes,index:new Ve(this.payload?.model.boards??[]),selectedBoxId:this._boxId,selectedConduitId:this._conduitId,onSelectBox:(s,o)=>this._clickConduit(s,o),onSelectModule:()=>{},onMoreInfo:()=>{},onFreeSlot:(s,o)=>this._addConduit(s,o),linkFrom:this._linkFrom,editing:!0},n=t?.conduits.find(s=>s.id===this._conduitId);return a`
      <div class="toolbar">
        ${this._boxes.length?P("be-box",e("be.box"),this._boxId,this._boxes.map(s=>({value:s.id,label:s.name})),s=>{this._boxId=s,this._conduitId=null,this._linkFrom=null}):p}
        <button class="btn" @click=${this._addBox}>+ ${e("be.add_box")}</button>
        <span style="flex:1"></span>
        ${this._dirty?a`<span class="badge warn">${e("edit.unsaved")}</span>`:p}
        <button class="btn" @click=${this._cancel}>${e("edit.cancel")}</button>
        <button class="btn pri" ?disabled=${this._busy||!this._dirty} @click=${this._save}>${e("edit.save")}</button>
      </div>
      ${this._error?a`<div class="banner" role="alert">${this._error}</div>`:p}
      ${t?a`<div class="ed">
            <div style="display:flex;flex-direction:column;gap:8px;min-width:0">
              ${this._linkFrom?a`<div class="banner info">
                    ${e("be.link_pick",{pos:L(t.conduits.find(s=>s.id===this._linkFrom),e)})}
                    <button class="btn" @click=${()=>this._linkFrom=null}>${e("edit.cancel")}</button>
                  </div>`:a`<div class="muted small">${e("be.help")}</div>`}
              ${Ei(t,i)}
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button class="btn" @click=${()=>this._addConduit(null,null)}>+ ${e("be.add_unplaced")}</button>
                <button
                  class="btn"
                  @click=${()=>{t.connectors.push({id:K(),kind:"Wago 221-413",poles:null,wire:"unknown",circuit:null,conduits:[],notes:null}),this._touch()}}
                >
                  + ${e("be.add_connector")}
                </button>
              </div>
              ${ze(t.id,this._renderBoxForm(t))} ${ze(t.id,this._renderConnectors(t))}
            </div>
            <div class="form">${n?ze(n.id,this._renderConduitForm(t,n)):a`<span class="muted">${e("be.pick_conduit")}</span>`}</div>
          </div>`:a`<div class="empty">${e("be.none")}</div>`}
    `}_renderBoxForm(e){let t=this._t;return a`<details class="form" ?open=${!e.conduits.length}>
      <summary>${t("be.box_settings")}</summary>
      <div class="grid2">
        ${w("be-name",t("ee.board_name"),e.name,i=>{e.name=i||e.name,this._touch()})}
        ${w("be-loc",t("ee.board_location"),e.location,i=>{e.location=i||null,this._touch()})}
      </div>
      <div class="grid2">
        ${Wi.map(i=>w(`be-side-${i}`,t("be.side_count",{side:t(`be.side.${i}`)}),e.sides[i]??0,n=>{e.sides={...e.sides,[i]:(s=>Math.max(0,Math.min(48,Math.round(Number(s))||0)))(n)},this._touch()},{type:"number"}))}
      </div>
      ${this._circuitsField("be-circuits",t("be.box_circuits"),e.circuits,i=>{e.circuits=i,this._touch()})}
      ${w("be-alert",t("ee.f.alert"),e.alert,i=>{e.alert=i||null,this._touch()})}
      ${w("be-notes",t("ee.f.notes"),e.notes,i=>{e.notes=i||null,this._touch()})}
      <button class="btn danger" @click=${()=>this._deleteBox(e)}>${t("be.delete_box")}</button>
    </details>`}_renderConnectors(e){let t=this._t,i=e.connectors.filter(n=>n.wire!=="all");return i.length?a`<div class="form">
      <b>${t("box.connectors")}</b>
      ${i.map((n,s)=>this._renderConnector(e,n,s))}
    </div>`:p}_renderConnector(e,t,i){let n=this._t;return a`<div class="be-k">
      <div class="grid2">
        ${w(`be-k${i}-kind`,n("be.k_kind"),t.kind,s=>{t.kind=s,this._touch()},{suggestions:ls})}
        ${P(`be-k${i}-wire`,n("be.k_wire"),t.wire,as.filter(s=>s!=="all").map(s=>({value:s,label:n(`box.wire.${s}`)})),s=>{t.wire=s,this._touch()})}
      </div>
      ${P(`be-k${i}-circuit`,n("box.circuits"),t.circuit,[{value:"",label:"?"},...this._circuitOptions()],s=>{t.circuit=s||null,this._touch()})}
      <div class="f">
        <span class="lbl">${n("be.k_members")}</span>
        <div style="display:flex;flex-wrap:wrap;gap:4px 10px">
          ${e.conduits.map(s=>a`<label class="small"
              ><input
                type="checkbox"
                .checked=${t.conduits.includes(s.id)}
                @change=${o=>{t.conduits=o.target.checked?[...t.conduits,s.id]:t.conduits.filter(d=>d!==s.id),this._touch()}}
              />
              ${L(s,n)}${s.label?` ${s.label}`:""}</label
            >`)}
        </div>
      </div>
      <button
        class="btn danger"
        @click=${()=>{e.connectors=e.connectors.filter(s=>s!==t),this._touch()}}
      >
        ${n("ee.delete")}
      </button>
    </div>`}_renderConduitForm(e,t){let i=this._t,n=e.connectors.filter(r=>r.wire==="all"&&r.conduits.includes(t.id)).flatMap(r=>r.conduits.filter(c=>c!==t.id)),s=this._boxes.filter(r=>r.id!==e.id),o=s.find(r=>r.id===t.end_box_id),d=t.point??{kind:"socket",label:"",room:null,count:1,entity_id:null,alert:null},u=r=>{t.point={...d,...r},this._touch()};return a`
      <b>${i("box.conduit")} ${L(t,i)}</b>
      <div class="grid2">
        ${P("be-c-side",i("be.side_label"),t.side??"",[{value:"",label:"?"},...Wi.map(r=>({value:r,label:i(`be.side.${r}`)}))],r=>{t.side=r||null,t.side||(t.position=null),this._touch()})}
        ${w("be-c-pos",i("be.position"),t.position??"",r=>{let c=Math.round(Number(r));t.position=t.side&&r.trim()&&c>0?Math.min(48,c):null,this._touch()},{type:"number",placeholder:"?"})}
      </div>
      ${w("be-c-label",i("be.label"),t.label,r=>{t.label=r||null,this._touch()},{placeholder:i("be.label_ph")})}
      <div class="f">
        <span class="lbl">${i("be.joins")}</span>
        <div>
          ${n.length?n.map(r=>{let c=e.conduits.find(m=>m.id===r);return a`<span class="chip"
                  >${c?L(c,i):"?"}
                  <button
                    class="icon-btn"
                    style="width:20px;height:20px"
                    aria-label=${i("be.unjoin")}
                    @click=${()=>{Vi(e,t.id,r),this._touch()}}
                  >
                    ✕
                  </button></span
                >`}):a`<span class="muted small">${i("be.no_join")}</span>`}
          <button class="btn" @click=${()=>this._linkFrom=t.id}>${i("be.join")}</button>
        </div>
      </div>
      ${this._circuitsField("be-c-circuits",i("box.circuits"),t.circuits,r=>{t.circuits=r,this._touch()})}
      ${P("be-c-end",i("box.leads_to"),t.end,ns.map(r=>({value:r,label:i(`be.end.${r}`)})),r=>{t.end=r,t.end!=="box"&&(t.end_box_id=t.end_conduit_id=null),t.end==="point"&&!t.point&&(t.point={...d}),t.end!=="point"&&(t.point=null),this._touch()})}
      ${t.end==="box"?a`<div class="grid2">
            ${P("be-c-tbox",i("be.box"),t.end_box_id??"",[{value:"",label:"\u2014"},...s.map(r=>({value:r.id,label:r.name}))],r=>{t.end_box_id=r||null,t.end_conduit_id=null,this._touch()})}
            ${o?P("be-c-tconduit",i("be.entry"),t.end_conduit_id??"",[{value:"",label:i("box.entry_unknown")},...o.conduits.map(r=>({value:r.id,label:`${L(r,i)}${r.label?` ${r.label}`:""}`}))],r=>{t.end_conduit_id=r||null,this._touch()}):p}
          </div>`:p}
      ${t.end==="point"?a`<div class="grid2">
              ${P("be-p-kind",i("be.point_kind"),d.kind,ss.map(r=>({value:r,label:i(`box.point.${r}`)})),r=>u({kind:r}))}
              ${w("be-p-count",i("be.count"),d.count,r=>u({count:Math.max(1,Math.min(50,Math.round(Number(r))||1))}),{type:"number"})}
              ${w("be-p-room",i("be.room"),d.room,r=>u({room:r||null}))}
              ${w("be-p-label",i("be.point_label"),d.label,r=>u({label:r}))}
            </div>
            ${this.hass?ge(this.hass,"be-p-entity",i("be.entity"),d.entity_id,null,r=>u({entity_id:r})):p}
            ${w("be-p-alert",i("ee.f.alert"),d.alert,r=>u({alert:r||null}))}`:p}
      <details>
        <summary>${i("be.conduit_more")}</summary>
        <div class="grid2">
          ${w("be-c-kind",i("be.conduit_kind"),t.kind,r=>{t.kind=r||null,this._touch()},{suggestions:os})}
          ${w("be-c-diam",i("be.diameter"),t.diameter_mm??"",r=>{let c=Math.round(Number(r));t.diameter_mm=r.trim()&&c>=3?Math.min(160,c):null,this._touch()},{type:"number"})}
          ${w("be-c-cable",i("box.cable"),t.cable,r=>{t.cable=r||null,this._touch()},{suggestions:rs})}
          ${w("be-c-len",i("be.length"),t.length_m??"",r=>{let c=Number(r.replace(",","."));t.length_m=r.trim()&&c>=0?Math.min(500,c):null,this._touch()},{type:"number"})}
        </div>
        ${w("be-c-route",i("box.route"),t.route,r=>{t.route=r||null,this._touch()})}
        ${w("be-c-notes",i("ee.f.notes"),t.notes,r=>{t.notes=r||null,this._touch()})}
      </details>
      <button class="btn danger" @click=${()=>this._deleteConduit(e,t)}>${i("be.delete_conduit")}</button>
    `}};At=Gi,At.styles=$e,At.properties={hass:{attribute:!1},payload:{attribute:!1},_boxes:{state:!0},_boxId:{state:!0},_conduitId:{state:!0},_linkFrom:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0}};var Ct,ds=["router","switch","ap","server","nas","camera","iot","computer","phone","printer","other"];function cs(e,t){let i={...e};return t.vlan?.vlan_id&&(i.vlan_id=t.vlan.vlan_id),t.mac?.value&&(i.mac=t.mac.value),t.port&&i.port_source!=="manual"&&(i.switch_id=t.port.switch_id,i.port=t.port.port,!i.parent_device_id&&t.port.via_device_id&&t.port.via_device_id!==i.id&&(i.parent_device_id=t.port.via_device_id)),i}var Ki=class extends G{constructor(){super(),this._lastRevision=-1,this._net=null,this._mode="list",this._form=null,this._isNew=!1,this._probe=null,this._probing=!1,this._preview=[],this._proposals=null,this._selVlans=new Set,this._selDevices=new Set,this._busy=!1,this._error=null,this._dirty=!1}connectedCallback(){super.connectedCallback(),pt().then(()=>this.requestUpdate())}disconnectedCallback(){window.clearTimeout(this._previewTimer),super.disconnectedCallback()}willUpdate(){this.payload&&this.payload.section_revisions.network!==this._lastRevision&&!this._dirty&&(this._lastRevision=this.payload.section_revisions.network,this._net=Ke(this.payload.model.network))}get _lang(){return(this.hass?.locale?.language??"fr").startsWith("fr")?"fr":"en"}get _t(){return pe(this._lang)}editDevice(e){let t=this._net?.devices.find(i=>i.id===e);t&&(this._form=Ke(t),this._isNew=!1,this._probe=null,this._mode="device",this._schedulePreview())}_newDevice(){this._form={id:K(),name:"",host:"",mac:null,vlan_id:null,switch_id:null,port:null,port_source:"auto",last_seen_port_at:null,area_id:null,parent_device_id:null,kind:"other",model:null,notes:null,monitor:{ping:!0,latency:!0,tcp_port:null,offline_alert_minutes:null}},this._isNew=!0,this._probe=null,this._preview=[],this._mode="device"}_patchForm(e){this._form&&(this._form={...this._form,...e,monitor:{...this._form.monitor,...e.monitor??{}}},this._schedulePreview())}_schedulePreview(){window.clearTimeout(this._previewTimer),this._previewTimer=window.setTimeout(()=>{let e=this._form;e&&this.hass&&((t,i)=>t.callWS({type:`${q}/preview_entities`,device:i}))(this.hass,{...e,name:e.name||"?"}).then(t=>this._preview=t).catch(()=>this._preview=[])},300)}async _runProbe(){let e=this._form;if(e?.host.trim()&&this.hass){this._probing=!0;try{let t=await yn(this.hass,e.host.trim());this._probe=t,this._form=cs(this._form,t),this._schedulePreview()}catch(t){this._error=ne(t)==="unauthorized"?this._t("edit.refused"):this._t("edit.failed",{error:W(t)})}finally{this._probing=!1}}}async _persist(e){if(!this.hass||!this.payload)return!1;this._busy=!0,this._error=null;try{return await ct(this.hass,"network",e,this.payload.section_revisions.network),this._dirty=!1,this._lastRevision=-1,z(this,"him-saved"),!0}catch(t){let i=ne(t);return i==="conflict"?z(this,"him-conflict"):this._error=i==="unauthorized"?this._t("edit.refused"):this._t("edit.failed",{error:W(t)}),!1}finally{this._busy=!1}}async _saveDevice(){let e=this._form,t=this._net;if(!e||!t)return;if(!e.name.trim()){this._error=this._t("ne.required");return}let i=this._isNew?[...t.devices,e]:t.devices.map(s=>s.id===e.id?e:s),n={...t,devices:i};await this._persist(n)&&(this._net=n,this._mode="list",this._form=null)}async _deleteDevice(e){if(!this._net||!window.confirm(this._t("edit.confirm_delete",{name:e.name})))return;let t={...this._net,devices:this._net.devices.filter(i=>i.id!==e.id)};await this._persist(t)&&(this._net=t)}async _openImport(){if(this.hass){this._mode="import",this._proposals=null,this._error=null;try{let e=await kn(this.hass);this._proposals=e,this._selVlans=new Set(e.vlans.map(t=>t.interface)),this._selDevices=new Set(e.devices.filter(t=>!t.exists).map(t=>t.key))}catch(e){this._error=ne(e)==="unauthorized"?this._t("edit.refused"):this._t("edit.failed",{error:W(e)})}}}async _applyImport(){if(this.hass&&this.payload){this._busy=!0;try{await An(this.hass,[...this._selVlans],[...this._selDevices],this.payload.section_revisions.network),this._dirty=!1,this._lastRevision=-1,this._mode="list",z(this,"him-saved")}catch(e){ne(e)==="conflict"?z(this,"him-conflict"):this._error=this._t("edit.failed",{error:W(e)})}finally{this._busy=!1}}}_toggle(e,t){let i=new Set(e);return i.has(t)?i.delete(t):i.add(t),i}render(){let e=this._t;return this._net?a`
      ${this._error?a`<div class="banner" role="alert">${this._error}</div>`:p}
      ${this._mode==="device"&&this._form?this._renderDeviceForm(this._form):p}
      ${this._mode==="import"?this._renderImport():p}
      ${this._mode==="list"?a`<div class="toolbar">
              <button class="btn pri" @click=${this._newDevice}>${e("ne.add")}</button>
              ${this.payload?.settings.sources.opnsense?a`<button class="btn" @click=${this._openImport}>${e("ne.import_opnsense")}</button>`:p}
            </div>
            ${this._renderTable()} ${this._renderVlans()} ${this._renderUplink()}`:p}
    `:a``}_sensorsSummary(e){let t=this._t,i=[];return e.monitor.ping&&i.push(t("ne.s.short.ping")),e.monitor.latency&&i.push(t("ne.s.short.latency")),e.monitor.tcp_port&&i.push(t("ne.s.short.tcp",{p:e.monitor.tcp_port})),e.monitor.offline_alert_minutes&&i.push(t("ne.s.short.alert")),i.join(", ")||"\u2014"}_renderTable(){let e=this._t,t=this._net,i=t.devices.slice().sort((n,s)=>qe(n.host).localeCompare(qe(s.host)));return a`<h3>${e("ne.devices")}</h3>
      <div class="scroll">
        <table class="tbl">
          <thead>
            <tr><th>${e("ne.col.name")}</th><th>${e("ne.col.ip")}</th><th>${e("ne.col.vlan")}</th><th>${e("ne.col.port")}</th><th>${e("ne.col.sensors")}</th><th></th></tr>
          </thead>
          <tbody>
            ${i.map(n=>a`<tr data-device-id=${n.id}>
                <td>${n.name}</td>
                <td class="num">${n.host}</td>
                <td>${(s=>t.vlans.find(o=>o.id===s)?.name??"\u2014")(n.vlan_id)}</td>
                <td>${n.port??"\u2014"}</td>
                <td>${this._sensorsSummary(n)}</td>
                <td style="white-space:nowrap">
                  <button class="btn" @click=${()=>this.editDevice(n.id)}>${e("ne.edit")}</button>
                  <button class="btn danger" aria-label=${`${e("ne.delete")} ${n.name}`} @click=${()=>this._deleteDevice(n)}>✕</button>
                </td>
              </tr>`)}
          </tbody>
        </table>
      </div>`}_renderDeviceForm(e){let t=this._t,i=this._net,n=this.hass,s=this._probe,o=this._probing?a`<span class="hint muted">${t("ne.probing")}</span>`:s?.ping?s.ping.alive?a`<span class="hint ok">${t("ne.answers",{ms:s.ping.rtt_ms??"?"})}</span>`:a`<span class="hint bad">${s.ping.error??t("ne.no_answer")}</span>`:p,d=[{value:"",label:"\u2014"},...i.vlans.map(c=>({value:c.id,label:`${c.name}${c.subnet?` \xB7 ${c.subnet}`:""}`}))],u=s?.port?a`<span class="hint muted">${s.port.via?t("ne.port_via",{port:s.port.port,via:s.port.via}):s.port.port} · ${t("ne.port_detected")}</span>`:void 0,r=this.payload?.settings.ping_interval_s??60;return a`<div class="toolbar">
        <b style="flex:1">${this._isNew?t("ne.add_title"):t("ne.edit_title",{name:e.name})}</b>
        <button class="btn" @click=${()=>{this._mode="list",this._form=null}}>${t("edit.cancel")}</button>
        <button class="btn pri" ?disabled=${this._busy} @click=${this._saveDevice}>${this._isNew?t("ne.create"):t("edit.save")}</button>
      </div>
      <div class="ed wide">
        <div class="form">
          ${w("ne-name",t("ne.f.name"),e.name,c=>this._patchForm({name:c}))}
          <div class="f">
            <label for="ne-host">${t("ne.f.host")}</label>
            <div style="display:flex;gap:6px">
              <input class="inp num" id="ne-host" .value=${e.host}
                @input=${c=>this._patchForm({host:c.target.value})}
                @change=${this._runProbe} />
              <button class="btn" ?disabled=${this._probing||!e.host} @click=${this._runProbe}>${t("ne.probe")}</button>
            </div>
            ${o}
          </div>
          ${P("ne-vlan",t("ne.f.vlan"),e.vlan_id??"",d,c=>this._patchForm({vlan_id:c||null}))}
          ${s?.vlan?a`<span class="hint muted">${s.vlan.name} · ${s.vlan.subnet} · ${t("ne.vlan_detected")}</span>`:p}
          ${w("ne-mac",t("ne.f.mac"),e.mac,c=>this._patchForm({mac:c.trim()||null}),{hint:s?.mac?a`<span class="hint muted">${t("ne.mac_detected",{source:s.mac.source})}</span>`:void 0})}
          <div class="grid2">
            ${P("ne-switch",t("ne.f.switch"),e.switch_id??"",[{value:"",label:"\u2014"},...i.switches.map(c=>({value:c.id,label:c.name}))],c=>this._patchForm({switch_id:c||null}))}
            ${w("ne-port",t("ne.f.port"),e.port,c=>this._patchForm({port:c===""?null:Number(c)}),{type:"number",hint:u})}
          </div>
          <label class="tog"><input type="checkbox" class="inp" .checked=${e.port_source==="manual"}
            @change=${c=>this._patchForm({port_source:c.target.checked?"manual":"auto"})} />${t("ne.f.port_source")}</label>
          ${mt(n,"ne-area",t("ne.f.area"),e.area_id,!1,c=>this._patchForm({area_id:c[0]??null}))}
          <div class="grid2">
            ${P("ne-kind",t("ne.f.kind"),e.kind,ds.map(c=>({value:c,label:t(`kind.${c}`)})),c=>this._patchForm({kind:c}))}
            ${P("ne-parent",t("ne.f.parent"),e.parent_device_id??"",[{value:"",label:"\u2014"},...i.devices.filter(c=>c.id!==e.id).map(c=>({value:c.id,label:c.name}))],c=>this._patchForm({parent_device_id:c||null}))}
          </div>
          ${w("ne-model",t("ne.f.model"),e.model,c=>this._patchForm({model:c||null}))}
          ${w("ne-notes",t("ne.f.notes"),e.notes,c=>this._patchForm({notes:c||null}))}
        </div>
        <div class="form">
          <b>${t("ne.sensors")}</b>
          ${this._toggleRow("ping",t("ne.s.ping"),e.monitor.ping,c=>this._patchForm({monitor:{...e.monitor,ping:c}}))}
          ${this._entityPreview("online")}
          ${this._toggleRow("latency",t("ne.s.latency"),e.monitor.latency,c=>this._patchForm({monitor:{...e.monitor,latency:c}}))}
          ${this._entityPreview("latency")}
          ${this._toggleRow("tcp",t("ne.s.tcp"),!!e.monitor.tcp_port,c=>this._patchForm({monitor:{...e.monitor,tcp_port:c?80:null}}))}
          ${e.monitor.tcp_port===null?p:a`${w("ne-tcp",t("ne.s.tcp"),e.monitor.tcp_port,c=>this._patchForm({monitor:{...e.monitor,tcp_port:Number(c)||null}}),{type:"number"})}
                ${this._entityPreview("tcp")}`}
          ${this._toggleRow("alert",t("ne.s.alert"),!!e.monitor.offline_alert_minutes,c=>this._patchForm({monitor:{...e.monitor,offline_alert_minutes:c?5:null}}))}
          ${e.monitor.offline_alert_minutes===null?p:w("ne-alert",t("ne.s.alert"),e.monitor.offline_alert_minutes,c=>this._patchForm({monitor:{...e.monitor,offline_alert_minutes:Number(c)||null}}),{type:"number"})}
          ${this._preview.filter(c=>!["online","latency","tcp"].includes(c.key)).map(c=>a`<div class="ent">${c.entity_id}</div>`)}
          <p class="muted small" style="margin:0">${t("ne.interval",{s:r,name:e.name||"\u2026"})}</p>
          ${e.area_id?a`<span class="muted small">${ht(n,[e.area_id]).join("")}</span>`:p}
        </div>
      </div>`}_toggleRow(e,t,i,n){return a`<label class="tog" for=${`ne-s-${e}`}>
      <input type="checkbox" class="inp" id=${`ne-s-${e}`} .checked=${i} @change=${s=>n(s.target.checked)} />
      ${t}
    </label>`}_entityPreview(e){let t=this._preview.find(i=>i.key===e);return t?a`<div class="ent" data-preview=${e}>${t.entity_id}</div>`:p}_renderImport(){let e=this._t,t=this._proposals;return a`<div class="toolbar">
        <b style="flex:1">${e("ne.import_title")}</b>
        <button class="btn" @click=${()=>this._mode="list"}>${e("edit.cancel")}</button>
        <button class="btn pri" ?disabled=${!t||this._busy||!this._selVlans.size&&!this._selDevices.size} @click=${this._applyImport}>
          ${e("ne.import_apply")}
        </button>
      </div>
      <p class="muted small" style="margin:0">${e("ne.import_hint")}</p>
      ${t?!t.vlans.length&&!t.devices.length?a`<div class="empty">${e("ne.import_none")}</div>`:a`<h3>${e("ne.vlans")}</h3>
              <div class="scroll"><table class="tbl">
                <tbody>
                  ${t.vlans.map(i=>a`<tr>
                      <td><input type="checkbox" aria-label=${i.name} .checked=${this._selVlans.has(i.interface)} @change=${()=>this._selVlans=this._toggle(this._selVlans,i.interface)} /></td>
                      <td>${i.name}</td><td class="num">${i.subnet}</td><td>${i.tag??"\u2014"}</td>
                      <td>${i.existing_id?a`<span class="badge">${e("ne.exists")}</span>`:p}</td>
                    </tr>`)}
                </tbody>
              </table></div>
              <h3>${e("ne.devices")}</h3>
              <div class="scroll"><table class="tbl">
                <tbody>
                  ${t.devices.map(i=>a`<tr>
                      <td><input type="checkbox" aria-label=${i.name} ?disabled=${i.exists} .checked=${this._selDevices.has(i.key)} @change=${()=>this._selDevices=this._toggle(this._selDevices,i.key)} /></td>
                      <td>${i.name}</td><td class="num">${i.host}</td><td class="num">${i.mac??""}</td>
                      <td>${i.exists?a`<span class="badge">${e("ne.exists")}</span>`:p}</td>
                    </tr>`)}
                </tbody>
              </table></div>`:a`<div class="muted">${e("ne.loading")}</div>`}`}_vlanPatch(e,t){Object.assign(e,t),this._net={...this._net},this._dirty=!0}_renderVlans(){let e=this._t,t=this._net;return a`<h3>${e("ne.vlans")}</h3>
      <div class="scroll">
        <table class="tbl">
          <thead><tr><th>${e("ne.v.color")}</th><th>${e("ne.v.name")}</th><th>${e("ne.v.tag")}</th><th>${e("ne.v.subnet")}</th><th>${e("ne.v.role")}</th><th></th></tr></thead>
          <tbody>
            ${t.vlans.map(i=>a`<tr>
                <td style="width:44px"><input class="inp" type="color" aria-label=${`${e("ne.v.color")} ${i.name}`} .value=${i.color} @input=${n=>this._vlanPatch(i,{color:n.target.value})} /></td>
                <td><input class="inp" aria-label=${e("ne.v.name")} .value=${i.name} @input=${n=>this._vlanPatch(i,{name:n.target.value})} /></td>
                <td style="width:70px"><input class="inp" type="number" aria-label=${e("ne.v.tag")} .value=${i.tag===null?"":String(i.tag)} @input=${n=>{let s=n.target.value;this._vlanPatch(i,{tag:s?Number(s):null})}} /></td>
                <td><input class="inp num" aria-label=${e("ne.v.subnet")} .value=${i.subnet??""} @input=${n=>this._vlanPatch(i,{subnet:n.target.value||null})} /></td>
                <td><input class="inp" aria-label=${e("ne.v.role")} .value=${i.role} @input=${n=>this._vlanPatch(i,{role:n.target.value})} /></td>
                <td><button class="btn danger" aria-label=${`${e("ne.delete")} ${i.name}`} @click=${()=>{window.confirm(e("edit.confirm_delete",{name:i.name}))&&(this._net={...t,vlans:t.vlans.filter(n=>n.id!==i.id)},this._dirty=!0)}}>✕</button></td>
              </tr>`)}
          </tbody>
        </table>
      </div>
      <div class="btns">
        <button class="btn" @click=${()=>{this._net={...t,vlans:[...t.vlans,{id:K(),name:"VLAN",tag:null,subnet:null,color:"#607d8b",role:"",access_summary:"",interface:null}]},this._dirty=!0}}>${e("ne.vlan_add")}</button>
        <button class="btn pri" ?disabled=${!this._dirty||this._busy} @click=${()=>this._persist(this._net)}>${e("ne.save_network")}</button>
      </div>`}_renderUplink(){let e=this._t,t=this._net.uplink,i=n=>{this._net={...this._net,uplink:{...t,...n}},this._dirty=!0};return a`<h3>${e("ne.uplink")}</h3>
      <div class="grid2">
        ${w("ne-isp",e("ne.u.isp"),t.isp,n=>i({isp:n}))}
        ${w("ne-box",e("ne.u.box_name"),t.box_name,n=>i({box_name:n}))}
        ${w("ne-boxip",e("ne.u.box_ip"),t.box_ip,n=>i({box_ip:n||null}))}
        ${w("ne-pub",e("ne.u.public_ip"),t.public_ip,n=>i({public_ip:n||null}))}
      </div>
      <div class="btns"><button class="btn pri" ?disabled=${!this._dirty||this._busy} @click=${()=>this._persist(this._net)}>${e("ne.save_network")}</button></div>`}};Ct=Ki,Ct.styles=$e,Ct.properties={hass:{attribute:!1},payload:{attribute:!1},_net:{state:!0},_mode:{state:!0},_form:{state:!0},_isNew:{state:!0},_probe:{state:!0},_probing:{state:!0},_preview:{state:!0},_proposals:{state:!0},_selVlans:{state:!0},_selDevices:{state:!0},_busy:{state:!0},_error:{state:!0},_dirty:{state:!0}};function Ji(e,t,i,n){let s=i[String(t)],o=e.sfp_ports.includes(t),d=e.port_labels[String(t)]||s?.alias||"",u=s?.up?n.t("net.link_up"):s?.up===!1?n.t("net.link_down"):"";return a`<button
    class=${(function(r,c,m){let b=["p"];return c&&b.push("sfp"),r?.up&&b.push("up"),r?.poe&&b.push("poe"),m&&b.push("sel"),b.join(" ")})(s,o,n.selectedPort===t)}
    data-port=${t}
    aria-label=${[n.t("net.port_detail",{n:t}),d,u,s?.poe?n.t("net.poe"):""].filter(Boolean).join(", ")}
    aria-pressed=${n.selectedPort===t?"true":"false"}
    title=${d}
    @click=${()=>n.onSelectPort(n.selectedPort===t?null:t)}
  >
    ${t}
  </button>`}function Re(e,t,i,n,s){let o=[hi(e,i,n,s)];for(let d of jn(t,e.id))o.push(...Re(d,t,i,n+1,""));return o}function Zi(e,t){return e.slice().sort((i,n)=>qe(i.host).localeCompare(qe(n.host))).map(i=>a`<button class="row" data-device-id=${i.id} @click=${()=>t.onOpenDevice(i.id)}>
        ${pi(i,t)}<span>${i.name}</span><span class="muted num" style="margin-left:auto">${i.host}</span>
      </button>`)}var St,je="home-infra-map-card",Qi="home-infra-map-card-editor",us=0;function Yi(e,t=new Date){return`home-infra-map-${e}-${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}.yaml`}function Xi(e,t){let i=URL.createObjectURL(new Blob([t],{type:"text/yaml;charset=utf-8"})),n=document.createElement("a");n.href=i,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}var It=class extends G{static getConfigElement(){return document.createElement(Qi)}static getStubConfig(){return{type:`custom:${je}`,view:"electricity"}}constructor(){super(),this._instance=++us,this._unsub=null,this._subscribing=!1,this._retries=0,this._firstRender=!0,this._viewFromConfig=!1,this._historyFor=null,this._view="electricity",this._networkView="topology",this._boardId=null,this._moduleId=null,this._history=null,this._showWarnings=new Set,this._boxId=null,this._editBoxes=!1,this._conduitId=null,this._deviceId=null,this._sheetTab="info",this._switchId=null,this._port=null,this._edit=!1,this._editKey=0,this._dialog=null}setConfig(e){if(!e||typeof e!="object")throw Y("error","card","#%d setConfig rejected: %o",this._instance,e),Error("Invalid configuration");this._config=e,this._viewFromConfig=!!e.view,(e.view==="electricity"||e.view==="network")&&(this._view=e.view),e.network_view&&["topology","vlan","switch"].includes(e.network_view)&&(this._networkView=e.network_view),e.board&&(this._boardId=e.board),Y("info","card","#%d setConfig accepted at t=%dms",this._instance,Math.round(performance.now()))}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:"auto",min_columns:6,min_rows:4}}connectedCallback(){super.connectedCallback(),this._retries=0,this.hass&&!this._unsub&&this._load()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._retryTimer),this._retryTimer=void 0,this._unsub?.(),this._unsub=null}willUpdate(e){e.has("hass")&&this.hass&&!this._unsub&&!this._subscribing&&this.isConnected&&this._retryTimer===void 0&&this._load()}get _lang(){return ut(this.hass)}get _t(){return pe(this._lang)}async _load(){if(this.hass&&!this._subscribing){this._subscribing=!0;try{let e=await dt(this.hass);this._applyPayload(e),this._error=void 0;let t=await wn(this.hass,i=>this._onEvent(i));if(!this.isConnected){t();return}this._unsub=()=>{t()}}catch(e){let t=ne(e);this._error=t==="not_configured"?this._t("card.not_configured"):this._t("card.error",{error:W(e)}),Y("warn","card","#%d load failed (%s)",this._instance,t),t!=="not_configured"&&this._retries<10&&(this._retries+=1,this._retryTimer=window.setTimeout(()=>{this._retryTimer=void 0,this._load()},Math.min(2e3*this._retries,15e3)))}finally{this._subscribing=!1}}}_applyPayload(e){this._payload=e,!this._viewFromConfig&&e.settings.default_view&&(this._view=e.settings.default_view),this._viewFromConfig=!0,this._boardId&&e.model.boards.some(t=>t.id===this._boardId)||(this._boardId=e.model.boards[0]?.id??null)}_onEvent(e){if(e.kind==="model"){let{kind:t,...i}=e;this._applyPayload(i)}else e.kind==="live"&&this._payload&&(this._payload={...this._payload,live:e.live})}updated(){this.getAttribute("lang")!==this._lang&&this.setAttribute("lang",this._lang),this._firstRender&&this._payload&&(this._firstRender=!1,Y("info","card","#%d first render with data at t=%dms (v%s)",this._instance,Math.round(performance.now()),ci)),this.dispatchEvent(new CustomEvent("home-infra-map-card-update",{bubbles:!0,composed:!0}))}get _board(){return this._payload?.model.boards.find(e=>e.id===this._boardId)??null}get _stacked(){return(this._config?.boards_layout??(this._config?.board?"tabs":"stacked"))==="stacked"}_selectModule(e){if(this._moduleId=e,this._history=null,e&&this._stacked){let i=this._payload?.model.boards.find(n=>[...n.supply??[],...n.rows.flatMap(s=>s.modules)].some(s=>s.id===e));i&&(this._boardId=i.id)}let t=(e?this._board?.rows.flatMap(i=>i.modules).find(i=>i.id===e):void 0)?.power_entity_id;t&&this.hass&&(this._historyFor=t,Yt(this.hass,[t]).then(i=>{this._historyFor===t&&(this._history=oi(i[t]))}).catch(()=>this._history=[]))}async _openPhoto(){let e=this._board;if(e?.photo_path&&this.hass){this._dialog={kind:"photo",text:e.name,busy:!0};try{let t=await Mn(this.hass,e.id,e.photo_path.split("?v=")[1]??"");this._dialog={kind:"photo",text:e.name,url:t}}catch(t){this._dialog=null,he(this,this._t("card.error",{error:W(t)}))}}}async _tool(e){if(this.hass)if(e==="import")this._dialog={kind:e,text:""};else{this._dialog={kind:e,text:"",busy:!0};try{let t=e==="export"?await Cn(this.hass):await In(this.hass);this._dialog={kind:e,text:t.yaml}}catch(t){this._dialog={kind:e,text:this._t("card.error",{error:W(t)})}}}}async _readImportFile(e){let t=e.target,i=t.files?.[0];t.value="",i&&this._dialog&&(i.size>2097152?he(this,this._t("tools.file_too_large")):this._dialog={...this._dialog,text:await i.text()})}async _runImport(){if(this.hass&&this._dialog){this._dialog={...this._dialog,busy:!0};try{let e=await Sn(this.hass,this._dialog.text);he(this,this._t("tools.import_done",e)),this._dialog=null,this._editKey+=1}catch(e){let t=ne(e)==="unauthorized"?this._t("edit.refused"):this._t("card.error",{error:W(e)});this._dialog={...this._dialog,busy:!1},he(this,t)}}}async _onConflict(){if(he(this,this._t("edit.conflict")),this.hass)try{this._applyPayload(await dt(this.hass))}catch{}this._editKey+=1}render(){let e=this._t;if(!this._payload)return a`<ha-card>
        <div class="head"><span class="title">${this._config?.title??e("card.name")}</span></div>
        <div class="body">
          ${this._error?a`<div class="banner" role="alert">${this._error}</div>
                <div class="btns"><button class="btn" @click=${()=>{this._retries=0,this._load()}}>${e("card.retry")}</button></div>`:a`<div class="muted" role="status">${e("card.loading")}</div>`}
        </div>
      </ha-card>`;let t=!!this.hass?.user?.is_admin;return a`<ha-card>
      ${this._renderHeader(t)}
      <div class="body">
        ${this._edit&&t?this._renderEdit():this._view==="electricity"?this._renderElectricity():this._renderNetwork()}
      </div>
      ${this._deviceId?a`<home-infra-map-device-sheet
            .hass=${this.hass}
            .payload=${this._payload}
            .deviceId=${this._deviceId}
            .tab=${this._sheetTab}
            @close=${()=>this._deviceId=null}
          ></home-infra-map-device-sheet>`:p}
      ${this._dialog?this._renderDialog():p}
    </ha-card>`}_renderHeader(e){let t=this._t,i=this._board,n=this._config?.title;if(!n){let s=this._stacked&&(this._payload?.model.boards.length??0)>1;n=this._view==="electricity"?s||!i?t("view.electricity"):[i.name,i.location].filter(Boolean).join(" \xB7 "):t("view.network")}return this._edit&&(n=t("edit.title",{name:this._view==="electricity"?i?.name??t("view.electricity"):t("view.network")})),a`<div class="head">
      <span class="title">${n}</span>
      <div class="head-actions">
        ${this._edit?a`<button class="btn" @click=${()=>this._tool("export")}>${t("tools.export")}</button>
              <button class="btn" @click=${()=>this._tool("import")}>${t("tools.import")}</button>
              <button class="btn" @click=${()=>this._tool("dashboard")}>${t("tools.dashboard")}</button>`:p}
        <div class="seg" role="tablist" aria-label=${t("card.name")}>
          ${["electricity","network"].map(s=>a`<button role="tab" aria-selected=${this._view===s?"true":"false"} @click=${()=>{this._view=s,this._moduleId=null}}>${t(`view.${s}`)}</button>`)}
        </div>
        ${e?a`<button
              class="icon-btn"
              aria-label=${this._edit?t("edit.close"):t("edit.open")}
              aria-pressed=${this._edit?"true":"false"}
              title=${this._edit?t("edit.close"):t("edit.open")}
              @click=${()=>{this._edit=!this._edit,this._editKey+=1}}
            >
              ${customElements.get("ha-icon")?a`<ha-icon icon=${this._edit?"mdi:close":"mdi:pencil"}></ha-icon>`:this._edit?"\u2715":"\u270E"}
            </button>`:p}
      </div>
    </div>`}_renderElectricity(){return(function(e){let{t,payload:i}=e,n=i.model.boards,s=new Ve(n),o=(function(u,r){let c=u.payload.model.boxes??[];if(c.length)return{hass:u.hass,t:u.t,boxes:c,index:r,selectedBoxId:u.selectedBoxId??null,selectedConduitId:u.selectedConduitId??null,onSelectBox:u.onSelectBox??(()=>{}),onSelectModule:u.onSelectModule,onMoreInfo:u.onMoreInfo}})(e,s);if(e.stacked&&n.length>1)return a`${n.map(u=>a`<section class="board-section" aria-label=${u.name}>
          <h3 class="board-title">${[u.name,u.location].filter(Boolean).join(" \xB7 ")}</h3>
          ${Hi(u,e,s,o)}
        </section>`)}
      ${o?Ri(o):p}`;let d=e.board;return d?a`
    ${n.length>1?a`<div class="seg" role="tablist" aria-label=${t("el.board")}>
          ${n.map(u=>a`<button role="tab" aria-selected=${u.id===d.id?"true":"false"} @click=${()=>e.onSelectBoard(u.id)}>
              ${u.name}
            </button>`)}
        </div>`:p}
    ${Hi(d,e,s,o)}
    ${o?Ri(o):p}
  `:a`<div class="empty">${t("el.no_board")}</div>`})({hass:this.hass,payload:this._payload,t:this._t,lang:this._lang,board:this._board,stacked:this._stacked,selectedBoxId:this._boxId,selectedConduitId:this._conduitId,onSelectBox:(e,t=null)=>{this._boxId=e,this._conduitId=e?t:null},selectedModuleId:this._moduleId,showWarnings:this._showWarnings,history:this._history,historyRange:[Date.now()-864e5,Date.now()],onSelectBoard:e=>{this._boardId=e,this._moduleId=null},onSelectModule:e=>this._selectModule(e),onToggleWarnings:e=>{let t=new Set(this._showWarnings);t.delete(e)||t.add(e),this._showWarnings=t},onOpenPhoto:e=>{this._boardId=e,this._openPhoto()},onMoreInfo:e=>ti(this,e)})}_renderNetwork(){let e=this._t,t=this._payload,i={hass:this.hass,payload:t,t:e,lang:this._lang,onOpenDevice:s=>{this._deviceId=s,this._sheetTab="info"}},n=(function(s,o){let d=0,u=0;for(let r of s.model.network.devices){if(!r.monitor.ping)continue;let c=Ue(r,s,o);c==="online"&&(d+=1),c==="offline"&&(u+=1)}return{online:d,offline:u}})(t,this.hass);return a`
      <div class="toolbar">
        <div class="seg" role="tablist" aria-label=${e("view.network")}>
          ${["topology","vlan","switch"].map(s=>a`<button role="tab" aria-selected=${this._networkView===s?"true":"false"} @click=${()=>this._networkView=s}>
              ${e(`nview.${s}`)}
            </button>`)}
        </div>
      </div>
      <div class="chips">
        <span class="chip"><span class="dot"></span>${e("net.online",{n:n.online})}</span>
        ${n.offline?a`<span class="chip"><span class="dot bad"></span>${e("net.offline",{n:n.offline})}</span>`:p}
        ${t.live.opnsense.gateways.map(s=>a`<span class="chip"><span class=${s.online?"dot":"dot bad"}></span>${e("net.gateway",{name:s.name,delay:s.delay??""})}</span>`)}
      </div>
      ${t.live.ping_available?p:a`<div class="banner info">${e("net.ping_unavailable")}</div>`}
      ${this._networkView==="topology"?(function(s){let{t:o,payload:d}=s,u=d.model.network,r=u.devices;if(!r.length&&!u.switches.length)return a`<div class="empty">${o("net.no_devices")}</div>`;let c=u.uplink,m=r.filter(l=>l.kind==="router"),b=new Set,v=u.switches.map(l=>{let _=(g=>r.find(f=>f.kind==="switch"&&g&&f.host===g))(l.host);_&&b.add(_.id);let h=(function(g,f){let $=new Map;for(let x of g)x.switch_id!==f||x.port===null||x.parent_device_id||($.has(x.port)||$.set(x.port,[]),$.get(x.port).push(x));return[...$.entries()].sort((x,S)=>x[0]-S[0]).map(([x,S])=>({port:x,devices:He(S)}))})(r,l.id).map(g=>({...g,devices:g.devices.filter(f=>f.kind!=="router"&&f.id!==_?.id)})).filter(g=>g.devices.length>0);return a`<div class="portgrp">
      ${_?hi(_,s,3):a`<div class="tn" style="margin-left:calc(var(--him-indent) * 3)"><span class="dot off"></span><span class="name">${l.name}</span>
            <span class="ip num">${l.host??""}</span></div>`}
      ${h.flatMap(g=>{g.devices.forEach(x=>b.add(x.id));let f=o("net.port",{n:g.port});if(g.devices.length===1)return Re(g.devices[0],r,s,4,f);let $=l.port_labels[String(g.port)];return[a`<div class="tn port-head" style="margin-left:calc(var(--him-indent) * 4)">
            <span class="name"><b>${f}</b>${$?a`<span class="muted"> · ${$}</span>`:p}</span>
            <span class="ip muted small">${o("net.devices_n",{n:g.devices.length})}</span>
          </div>`,...g.devices.flatMap(x=>Re(x,r,s,5,""))]})}
    </div>`});for(let l of m)b.add(l.id);let y=(function(l,_){let h=new Set(_.map(g=>g.id));return He(l.filter(g=>!g.parent_device_id&&!(g.switch_id&&h.has(g.switch_id)&&g.port!==null)))})(r,u.switches).filter(l=>!b.has(l.id)&&l.kind!=="router"),k=d.live.opnsense.gateways;return a`<div class="topo">
    <div class="tn">
      <span class=${k.length?k.some(l=>l.online)?"dot":"dot bad":"dot off"}></span>
      <span class="name"><b>${o("net.internet")}</b> ${c.isp}</span>
      <span class="ip num">${c.public_ip??""}</span>
    </div>
    ${c.box_name||c.box_ip?a`<div class="tn" style="margin-left:var(--him-indent)"><span class="dot off"></span><span class="name">${c.box_name}</span>
          <span class="ip num">${c.box_ip??""}</span></div>`:p}
    ${m.flatMap(l=>Re(l,r,s,2,""))}
    ${v}
    ${y.length?a`<h3>${o("net.unplaced")}</h3>
          ${y.flatMap(l=>Re(l,r,s,1,""))}`:p}
  </div>`})(i):p}
      ${this._networkView==="vlan"?(function(s){let{t:o,payload:d}=s,u=d.model.network,r=u.devices.filter(c=>!c.vlan_id);return!u.vlans.length&&!u.devices.length?a`<div class="empty">${o("net.no_devices")}</div>`:a`<div class="vgrid">
    ${u.vlans.map(c=>{let m=u.devices.filter(b=>b.vlan_id===c.id);return a`<section class="vc" style=${`--vc:${c.color}`} aria-label=${c.name} data-vlan-id=${c.id}>
        <b>${c.name} · ${c.tag?o("net.vlan_tag",{tag:c.tag}):o("net.untagged")}</b>
        <span class="num">${c.subnet??""}</span>
        ${c.role?a`<span class="muted small">${c.role}</span>`:p}
        ${c.access_summary?a`<span class="muted small">${c.access_summary}</span>`:p}
        <span class="muted small">${o("net.devices_n",{n:m.length})}</span>
        ${Zi(m,s)}
      </section>`})}
    ${r.length?a`<section class="vc"><b>${o("net.no_vlan")}</b>${Zi(r,s)}</section>`:p}
  </div>`})(i):p}
      ${this._networkView==="switch"?(function(s){var o;let{t:d,payload:u}=s,r=u.model.network.switches;if(!r.length)return a`<div class="empty">${d("net.no_switch")}</div>`;let c=r.find(f=>f.id===s.switchId)??r[0],m=u.live.switches[c.id],b=m?.ports??{},v=Array.from({length:c.ports_count},(f,$)=>$+1),y=v.filter(f=>!c.sfp_ports.includes(f)),k=v.filter(f=>c.sfp_ports.includes(f)),l=s.selectedPort,_=l===null?void 0:b[String(l)],h=l===null?[]:Tn(u.model.network.devices,c,l,_?.macs??[]),g=f=>u.model.network.vlans.find($=>$.tag===f)?.name;return a`
    ${r.length>1?a`<div class="seg" role="tablist">
          ${r.map(f=>a`<button role="tab" aria-selected=${f.id===c.id?"true":"false"} @click=${()=>s.onSelectSwitch(f.id)}>${f.name}</button>`)}
        </div>`:p}
    <div class="muted small">${c.name}${c.host?` \xB7 ${c.host}`:""}${m?.sys_name?` \xB7 ${m.sys_name}`:""}</div>
    ${m&&!m.available?a`<div class="banner info">${d("net.switch_unavailable")}</div>`:p}
    <div class="sw" role="group" aria-label=${c.name}>
      <div class="sw-copper">${y.map(f=>Ji(c,f,b,s))}</div>
      ${k.length?a`<div class="sw-sfp">${k.map(f=>Ji(c,f,b,s))}</div>`:p}
    </div>
    ${l===null?p:a`<dl class="detail" aria-live="polite">
          <dt>${d("net.port_detail",{n:l})}</dt>
          <dd>
            ${[c.port_labels[String(l)]||_?.alias||_?.name||"",_?.up===!0?((o=_.speed_mbps)?o>=1e3?`${o/1e3} Gbit/s`:`${o} Mbit/s`:"")||d("net.link_up"):_?.up===!1?d("net.link_down"):"",_?.poe?d("net.poe"):""].filter(Boolean).join(" \xB7 ")||"\u2014"}
          </dd>
          ${_?a`<dt>VLAN</dt>
                <dd>
                  ${d("net.vlans_line",{pvid:_.pvid===null?"\u2014":`${_.pvid}${g(_.pvid)?` (${g(_.pvid)})`:""}`,tagged:_.tagged_vlans.length?_.tagged_vlans.join(", "):"\u2014"})}
                </dd>`:p}
          ${_?.lldp?.sys_name?a`<dt>${d("net.lldp")}</dt><dd>${_.lldp.sys_name}${_.lldp.port_id?` (${_.lldp.port_id})`:""}</dd>`:p}
          <dt>${d("net.seen")}</dt>
          <dd>
            ${h.length?h.map(f=>a`<button class="ent" @click=${()=>s.onOpenDevice(f.id)}>${f.name}</button><br />`):"\u2014"}
            ${_?.macs?.length?a`<span class="muted small">${d("net.macs",{n:_.macs.length})}</span>`:p}
          </dd>
        </dl>`}
  `})({...i,switchId:this._switchId,selectedPort:this._port,onSelectSwitch:s=>{this._switchId=s,this._port=null},onSelectPort:s=>this._port=s}):p}
    `}_renderEdit(){let e=()=>he(this,this._t("edit.saved"));return ze(`${this._view}-${this._editKey}`,this._view==="electricity"?a`<div class="seg" role="tablist" aria-label=${this._t("view.electricity")} style="margin-bottom:8px">
              ${[!1,!0].map(t=>a`<button
                  role="tab"
                  aria-selected=${this._editBoxes===t?"true":"false"}
                  @click=${()=>this._editBoxes=t}
                >
                  ${this._t(t?"be.tab.boxes":"be.tab.boards")}
                </button>`)}
            </div>
            ${this._editBoxes?a`<home-infra-map-boxes-editor
                  .hass=${this.hass}
                  .payload=${this._payload}
                  @him-saved=${()=>{e(),this._edit=!1}}
                  @him-cancel=${()=>this._edit=!1}
                  @him-conflict=${this._onConflict}
                ></home-infra-map-boxes-editor>`:a`<home-infra-map-electricity-editor
            .hass=${this.hass}
            .payload=${this._payload}
            .boardId=${this._boardId}
            @him-saved=${t=>{e(),t.detail?.boardId&&(this._boardId=t.detail.boardId),this._edit=!1}}
            @him-cancel=${()=>this._edit=!1}
            @him-conflict=${this._onConflict}
          ></home-infra-map-electricity-editor>`}`:a`<home-infra-map-network-editor
            .hass=${this.hass}
            .payload=${this._payload}
            @him-saved=${e}
            @him-conflict=${this._onConflict}
          ></home-infra-map-network-editor>`)}_renderDialog(){let e=this._t,t=this._dialog,i=()=>this._dialog=null,n=t.kind==="export"?e("tools.export"):t.kind==="import"?e("tools.import"):t.kind==="dashboard"?e("tools.dashboard"):t.text;return a`<div
      class="overlay"
      @click=${s=>s.target===s.currentTarget&&i()}
      @keydown=${s=>s.key==="Escape"&&i()}
    >
      <div class="sheet" role="dialog" aria-modal="true" aria-label=${n}>
        <div class="head">
          <span class="title">${n}</span>
          <button class="icon-btn" aria-label=${e("tools.close")} @click=${i}>✕</button>
        </div>
        ${t.kind==="photo"?t.url?a`<img class="photo-full" src=${t.url} alt=${e("el.photo")} />`:a`<div class="body muted">${e("card.loading")}</div>`:a`<div class="body">
              ${t.kind==="import"?a`<p class="muted small" style="margin:0">${e("tools.import_hint")}</p>
                    <label class="btn" style="display:inline-flex;align-items:center;width:max-content">
                      ${e("tools.choose_file")}
                      <input type="file" accept=".yaml,.yml,text/yaml,application/x-yaml,text/plain" style="display:none"
                        @change=${s=>this._readImportFile(s)} />
                    </label>
                    <textarea class="inp" rows="14" aria-label=${e("tools.import")} .value=${t.text}
                      @input=${s=>this._dialog={...t,text:s.target.value}}></textarea>
                    <div class="btns">
                      <button class="btn pri" ?disabled=${t.busy||!t.text.trim()} @click=${this._runImport}>${e("tools.import_run")}</button>
                    </div>`:t.busy?a`<div class="muted">${e("card.loading")}</div>`:a`${t.kind==="dashboard"?a`<p class="muted small" style="margin:0">${e("tools.dashboard_hint")}</p>`:p}
                      <pre class="yaml">${t.text}</pre>
                      <div class="btns">
                        <button class="btn pri" @click=${async()=>he(this,await Rn(t.text)?e("tools.copied"):e("card.error",{error:"clipboard"}))}>
                          ${e("tools.copy")}
                        </button>
                        <button class="btn" @click=${()=>Xi(Yi(t.kind==="dashboard"?"dashboard":"export"),t.text)}>
                          ${e("tools.download")}
                        </button>
                      </div>`}
            </div>`}
      </div>
    </div>`}};St=It,St.styles=$e,St.properties={hass:{attribute:!1},_config:{state:!0},_payload:{state:!0},_error:{state:!0},_view:{state:!0},_networkView:{state:!0},_boardId:{state:!0},_moduleId:{state:!0},_history:{state:!0},_showWarnings:{state:!0},_boxId:{state:!0},_editBoxes:{state:!0},_conduitId:{state:!0},_deviceId:{state:!0},_sheetTab:{state:!0},_switchId:{state:!0},_port:{state:!0},_edit:{state:!0},_editKey:{state:!0},_dialog:{state:!0}},xe("home-infra-map-device-sheet",mi),xe("home-infra-map-electricity-editor",qi),xe("home-infra-map-boxes-editor",Gi),xe("home-infra-map-network-editor",Ki),xe(Qi,ni),xe(je,It),Y("info","card","v%s registered at t=%dms",ci,Math.round(performance.now())),(function(e){for(let t of[0,50,150,400,1e3,2e3,4e3])window.setTimeout(()=>{try{Dn();let i=On(e);i&&Y("warn","register","%d error card(s) rebuilt after %dms",i,t)}catch(i){Y("error","register","repair failed: %o",i)}},t)})(je),window.customCards=window.customCards??[],window.customCards.some(e=>e.type==="home-infra-map-card")||window.customCards.push({type:je,name:"Home Infra Map",description:pe(ut(void 0))("card.description"),preview:!1,documentationURL:"https://github.com/Eric-D/ha-home-infra-map"});export{je as CARD_TAG,It as HomeInfraMapCard,Xi as downloadText,Yi as yamlFilename};
