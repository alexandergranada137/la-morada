import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('public/appearance.js','utf8');
function page(preference=null,systemDark=false,blocked=false){
  const events={},ready={},storage=new Map(preference?[['morada-color-mode',preference]]:[]),toggles=[];
  class Element{
    constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.dataset={};this.events={};}
    append(...nodes){this.children.push(...nodes);}
    setAttribute(k,v){this.attrs[k]=v;}
    getAttribute(k){return this.attrs[k]||null;}
    addEventListener(k,fn){this.events[k]=fn;}
  }
  const root=new Element('html'),header=new Element('header'),footer=new Element('footer'),meta=new Element('meta'),logo=new Element('img');
  const document={documentElement:root,readyState:'loading',createElement(tag){const e=new Element(tag);if(tag==='button')toggles.push(e);return e;},addEventListener(k,fn){ready[k]=fn;},querySelector(s){return s.includes('meta')?meta:s==='.site-header'?header:s==='.site-footer'?footer:null;},querySelectorAll(s){return s==='[data-color-mode-toggle]'?toggles:s==='.brand-official img'?[logo]:[];}};
  const media={matches:systemDark,addEventListener(k,fn){events.media=fn;}};
  const context={document,localStorage:{getItem:k=>storage.get(k),setItem(k,v){if(blocked)throw Error('blocked');storage.set(k,v);}},sessionStorage:{removeItem(){}},matchMedia:()=>media,window:{addEventListener(k,fn){events[k]=fn;}}};
  vm.runInNewContext(source,context);ready.DOMContentLoaded();return {root,header,footer,logo,toggles,storage,events};
}
const light=page(null,false);assert.equal(light.root.dataset.colorMode,'light');assert.equal(light.toggles.length,2);
light.toggles[0].events.click();
assert.equal(light.root.dataset.colorMode,'dark');assert.equal(light.storage.get('morada-color-mode'),'dark');assert(light.toggles.every(s=>s.getAttribute('aria-pressed')==='true'));assert.equal(light.logo.getAttribute('src'),'/assets/brand/logo-dark.webp');
assert.equal(page(light.storage.get('morada-color-mode'),false).root.dataset.colorMode,'dark','Preference survives a new page');
light.events.storage({key:'morada-color-mode',newValue:'light'});assert.equal(light.root.dataset.colorMode,'light');
assert.equal(page(null,true).root.dataset.colorMode,'dark');assert.equal(page('light',true).root.dataset.colorMode,'light');
const restricted=page(null,false,true);restricted.toggles[0].events.click();assert.equal(restricted.root.dataset.colorMode,'dark');
for(const name of fs.readdirSync('public').filter(n=>n.endsWith('.html'))){const html=fs.readFileSync('public/'+name,'utf8');assert(!/christmas|navidad|navideñ/i.test(html),name);assert(html.includes('appearance.js?v=2'),name);assert(html.includes('appearance.css?v=5'),name);}
const scene=fs.readFileSync('public/tour3d.js','utf8');assert(!/christmasPlan|snowAnimating|createChristmasPlan/.test(scene));
console.log('PASS: persistent light/dark choice, system fallback, synchronized controls, storage restrictions and seasonal removal.');
