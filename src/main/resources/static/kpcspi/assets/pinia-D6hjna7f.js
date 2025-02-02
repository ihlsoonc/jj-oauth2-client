import{r,m as u,e as p}from"./index-DsO_3J5q.js";/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const l=Symbol();var i;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(i||(i={}));function f(){const t=p(!0),o=t.run(()=>r({}));let a=[],c=[];const n=u({install(e){n._a=e,e.provide(l,n),e.config.globalProperties.$pinia=n,c.forEach(s=>a.push(s)),c=[]},use(e){return this._a?a.push(e):c.push(e),this},_p:a,_a:null,_e:t,_s:new Map,state:o});return n}const b=({app:t})=>{const o=f();t.use(o)};export{b as default};
