import{r,m as p,e as u}from"./index-5uaWaqIM.js";/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const l=Symbol();var s;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(s||(s={}));function f(){const t=u(!0),a=t.run(()=>r({}));let c=[],i=[];const n=p({install(e){n._a=e,e.provide(l,n),e.config.globalProperties.$pinia=n,i.forEach(o=>c.push(o)),i=[]},use(e){return this._a?c.push(e):i.push(e),this},_p:c,_a:null,_e:t,_s:new Map,state:a});return n}const m=({app:t})=>{const a=f();t.use(a)};export{m as default};
