import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const core=html.match(/<script id="solar-core">([\s\S]*?)<\/script>/)[1];
const context=vm.createContext({});
vm.runInContext(core,context);
const {model}=context.OpenSolar;
const common={consumption:450,rate:.8,sun:5,performance:80,uncompensated:50};
const proposal={count:8,watts:550,price:18000,maintenance:200};
const approx=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-7,`${actual} != ${expected}`);

test('installed capacity and monthly energy',()=>{const r=model(common,proposal);approx(r.kwp,4.4);approx(r.generation,4.4*5*365/12*.8)});
test('sizing and rounding panel quantity upward',()=>{const r=model(common,proposal);approx(r.recommendedKwp,400/(5*365/12*.8));assert.equal(r.recommendedPanels,6)});
test('excess generation is excluded from monetary savings',()=>{const r=model(common,proposal);approx(r.credited,400);approx(r.grossMonthly,320);approx(r.netAnnual,3640);approx(r.payback,18000/3640);assert.ok(r.surplus>0)});
test('undersized proposal credits only its estimated output',()=>{const r=model(common,{...proposal,count:1});approx(r.credited,r.generation);assert.equal(r.surplus,0)});
test('zero compensable consumption produces no financial return',()=>{const r=model({...common,uncompensated:500},proposal);assert.equal(r.target,0);assert.equal(r.recommendedPanels,0);assert.equal(r.payback,null)});
test('non-positive savings have no simple payback',()=>{assert.equal(model({...common,rate:0},proposal).payback,null);assert.equal(model(common,{...proposal,maintenance:5000}).payback,null)});
test('rejects missing, negative, out of range and fractional panel counts',()=>{assert.throws(()=>model({...common,sun:NaN},proposal));assert.throws(()=>model({...common,rate:-1},proposal));assert.throws(()=>model({...common,performance:101},proposal));assert.throws(()=>model(common,{...proposal,count:2.5}))});
