import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rollup } from 'rollup';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';

/**
 * 把 Live2D 模型（moc3 + 贴图 + 动作）内联打包成 DSH 插件的 client.js。
 *
 * 用法：
 *   1. 把模型放进 plugins/emilia-live2d/model/
 *      要求：一个 *.moc3、一个 *.physics3.json、textures/*.png、motions/*.motion3.json
 *   2. pnpm install
 *   3. node build.mjs
 *
 * 模型不随仓库分发，请自备并遵守其授权。
 */

const HERE = dirname(fileURLToPath(import.meta.url));
const PLUGIN = join(HERE, '../../plugins/emilia-live2d');
const MODEL = join(PLUGIN, 'model');
const RUNTIME = join(PLUGIN, 'runtime');
const CORE = join(RUNTIME, 'live2dcubismcore.min.js');
const OUT = join(PLUGIN, 'client.js');
const CORE_URL = 'https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js';

// 只收 00_* 身体动作（每支自带脸部曲线）；20_Expression_* 是 0.03 秒的表情快照。
const MOTION_PREFIX = '00_';

const b64 = (buf) => Buffer.from(buf).toString('base64');

function findOne(dir, suffix, required = true) {
  const hit = existsSync(dir) ? readdirSync(dir).find((f) => f.endsWith(suffix)) : undefined;
  if (!hit && required) throw new Error(`在 ${dir} 里找不到 *${suffix}`);
  return hit ? join(dir, hit) : null;
}

function generateAssets() {
  const moc = readFileSync(findOne(MODEL, '.moc3'));
  const physicsPath = findOne(MODEL, '.physics3.json', false);
  const physics = physicsPath ? readFileSync(physicsPath) : Buffer.from('{}');

  const texturesDir = join(MODEL, 'textures');
  const textures = existsSync(texturesDir)
    ? readdirSync(texturesDir).filter((f) => f.endsWith('.png')).sort()
      .map((f) => b64(readFileSync(join(texturesDir, f))))
    : [];
  if (!textures.length) throw new Error('textures/ 里没有 png');

  const motionsDir = join(MODEL, 'motions');
  const motions = {};
  for (const f of existsSync(motionsDir) ? readdirSync(motionsDir) : []) {
    if (!f.endsWith('.motion3.json')) continue;
    const name = f.replace('.motion3.json', '');
    if (!name.startsWith(MOTION_PREFIX)) continue;
    motions[name] = [b64(readFileSync(join(motionsDir, f)))];
  }

  const asset = `export const CORE_SOURCE = ${JSON.stringify(readFileSync(CORE, 'utf8'))};\n` +
    `export const MODEL = ${JSON.stringify({ moc3: b64(moc), physics3: b64(physics), textures, motions })};\n`;
  writeFileSync(join(HERE, 'src/generated-assets.js'), asset);
  console.log(`assets: moc ${(moc.length / 1024).toFixed(0)}KB | textures ${textures.length} | motions ${Object.keys(motions).length}`);
}

async function ensureCore() {
  if (existsSync(CORE)) return;
  console.log('downloading Live2D Cubism Core ...');
  const res = await fetch(CORE_URL);
  if (!res.ok) throw new Error(`下载 Cubism Core 失败: HTTP ${res.status}`);
  mkdirSync(RUNTIME, { recursive: true });
  writeFileSync(CORE, Buffer.from(await res.arrayBuffer()));
  console.log('cubism core saved:', CORE);
}

async function build() {
  const core = readFileSync(CORE, 'utf8');
  const plugins = [json(), nodeResolve({ browser: true, preferBuiltins: false }), commonjs()];
  const bundle = await rollup({ input: join(HERE, 'src/app.js'), plugins, onwarn() {} });
  await bundle.write({ file: OUT, format: 'iife', name: 'Live2DPet', banner: core });
  await bundle.close();
  console.log('bundle:', (readFileSync(OUT).length / 1048576).toFixed(2) + 'MB ->', OUT);
}

await ensureCore();
generateAssets();
await build();
