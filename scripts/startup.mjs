// npm postinstall: apply the startup optimization only to a private, pinned copy.
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync, realpathSync, renameSync, statSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = realpathSync(resolve(import.meta.dirname, '..'));
const target = resolve(root, 'node_modules/pi-lens/dist/index.js');
const digest = source => createHash('sha256').update(source).digest('hex');

function install() {
  if (realpathSync(target) !== target || statSync(target).nlink !== 1) return false;
  const manifest = resolve(root, 'node_modules/pi-lens/package.json');
  if (JSON.parse(readFileSync(manifest, 'utf8')).version !== '4.6.1') return false;
  const original = readFileSync(target, 'utf8');
  const expected = '962239e22d1dbf687ae0a48a8eaa88a6ea22345c4f074aa105c7cdd92c6e5cf5';
  if (digest(original) === expected) return true;
  if (digest(original) !== '38294955ffa7017bf419b841d40f2ba1be2fff0682b8ce5948244f279ddfb8ad') return false;

  const patched = original
    .replace(`  runtime2.wordIndex = deserializeWordIndex(snapshot.wordIndex);`, `  // 本机优化：首次读取才恢复；后台刷新、清空或切换会话时，新值直接接管。
  const pendingIndex = snapshot.wordIndex;
  const publish = (value) => Object.defineProperty(runtime2, "wordIndex", {
    value, configurable: true, enumerable: true, writable: true
  });
  if (!pendingIndex) publish(null);
  else Object.defineProperty(runtime2, "wordIndex", {
    configurable: true, enumerable: true,
    get() {
      const value = deserializeWordIndex(pendingIndex);
      publish(value);
      return value;
    },
    set: publish
  });`);
  if (digest(patched) !== expected) return false;
  const temp = target + '.' + randomUUID();
  try {
    writeFileSync(temp, patched, { flag: 'wx' });
    if (readFileSync(target, 'utf8') !== original) return false;
    renameSync(temp, target);
  } finally {
    rmSync(temp, { force: true });
  }
  return true;
}

try {
  if (!install()) console.warn('[pi-lens-lean] Skipping startup patch: shared or unexpected dependency.');
} catch (error) {
  console.warn('[pi-lens-lean] Startup patch skipped:', error.message);
}
