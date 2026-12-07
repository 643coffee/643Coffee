import { test } from 'node:test';
import assert from 'node:assert/strict';
import { patchIndex } from '../scripts/prepare-demo.mjs';
const fixture="<html><head></head><body><script>const isAdmin=new URLSearchParams(location.search).get('admin')==='1', demo=!URL_SB||!KEY_SB;function redirectSumUp(u){location.assign(u.href);}</script></body></html>";
test('force le mode démo et le parcours client',()=>{const out=patchIndex(fixture);assert.match(out,/const isAdmin=false, demo=true;/);assert.match(out,/connect-src 'none'/);assert.match(out,/form-action 'none'/);assert.match(out,/native\.js/);});
test('conserve le hook de paiement pour une adaptation ultérieure',()=>{assert.match(patchIndex(fixture),/coffee643NativeOpenCheckout\(u.href\)/)});
test('refuse une version de source divergente',()=>{assert.throws(()=>patchIndex(fixture.replace('demo=!URL_SB||!KEY_SB','demo=false')),/Source incompatible/)});
test('refuse une substitution ambiguë',()=>{assert.throws(()=>patchIndex(fixture.replace('location.assign(u.href);','location.assign(u.href);location.assign(u.href);')),/Source incompatible/)});
