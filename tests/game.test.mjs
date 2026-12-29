import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const html = readFileSync(new URL('../www/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1] ?? '';

test('el JavaScript del juego compila', () => {
  assert.ok(script.length > 1000);
  assert.doesNotThrow(() => new vm.Script(script));
});

test('pausa por botón, teclado y salida de la app', () => {
  assert.match(html, /id="pause"/);
  assert.match(html, /id="pause-screen"/);
  assert.match(html, /case 'Escape': case 'KeyP': togglePause\(\)/);
  assert.match(html, /visibilitychange/);
  assert.match(html, /addEventListener\('blur'/);
  assert.match(html, /state=STATE\.PAUSE/);
  assert.match(html, /state=STATE\.PLAY/);
});

test('salto con buffer, coyote, doble salto y altura variable', () => {
  assert.match(html, /jumpBufferT=0\.12/);
  assert.match(html, /coyoteT=0\.10/);
  assert.match(html, /player\.jumps = isDouble \? 2 : 1/);
  assert.match(html, /!keys\.jump && !jumpCut && player\.vy < -360/);
});

test('vibración, sacudida y hitstop al golpear al jefe', () => {
  assert.match(html, /navigator\.vibrate/);
  assert.match(html, /vibrate\(75\)/);
  assert.match(html, /shakeT=0\.18; shakeMag=7; hitstopT=0\.045/);
  assert.match(html, /hitstopT=Math\.max\(0, hitstopT-dt\)/);
});

test('gráficos 3D: bosque en planos, primer plano y suelo en perspectiva', () => {
  assert.match(html, /drawDepthTrees\(B, 0\.22/);
  assert.match(html, /drawDepthTrees\(B, 0\.38/);
  assert.match(html, /function drawForeground\(B\)/);
  assert.match(html, /plano superior en perspectiva/);
  assert.match(html, /gráficos 3D \(prueba\)/);
});
