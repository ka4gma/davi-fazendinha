import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { art } from './src/config/characters.ts';
import { isCutout } from './tools/cutout.ts';

/**
 * Lista, no build, quais PNGs de personagem existem e são recortes com fundo transparente.
 * Assim o site nunca pede arquivo ausente nem mostra foto retangular.
 */
function characterFiles(): Plugin {
  const dir = fileURLToPath(new URL(`./public/${art.ready}`, import.meta.url));
  const id = 'virtual:character-files';
  const resolved = `\0${id}`;
  return {
    name: 'character-files',
    resolveId: (source) => (source === id ? resolved : undefined),
    async load(source) {
      if (source !== resolved) return;
      const accepted: string[] = [];
      const found = existsSync(dir) ? readdirSync(dir).filter((f) => /\.(png|webp|avif|jpe?g)$/i.test(f)) : [];
      for (const file of found) {
        if (!file.endsWith('.png')) {
          this.warn(`personagem recusado: ${file} (use .png, em minúsculas, com fundo transparente)`);
          continue;
        }
        const { data, info } = await sharp(join(dir, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        if (isCutout(data, info.width, info.height)) accepted.push(file);
        else this.warn(`personagem recusado: ${file} não tem fundo transparente`);
      }
      return `export default ${JSON.stringify(accepted)};`;
    },
    configureServer(server) {
      server.watcher.add(dir);
      const reload = (path: string) => {
        if (!path.startsWith(dir + sep)) return;
        const module = server.moduleGraph.getModuleById(resolved);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', reload).on('change', reload).on('unlink', reload);
    },
  };
}

/** Lista, no build, as falas gravadas que existem em public/assets/cocorico/vozes. Sem arquivo, o personagem fica mudo. */
function voiceFiles(): Plugin {
  const dir = fileURLToPath(new URL(`./public/${art.voices}`, import.meta.url));
  const id = 'virtual:voice-files';
  const resolved = `\0${id}`;
  return {
    name: 'voice-files',
    resolveId: (source) => (source === id ? resolved : undefined),
    load(source) {
      if (source !== resolved) return;
      const found = existsSync(dir) ? readdirSync(dir).filter((f) => /\.(mp3|ogg|m4a|wav|webm|aac)$/i.test(f)) : [];
      return `export default ${JSON.stringify(found)};`;
    },
    configureServer(server) {
      server.watcher.add(dir);
      const reload = (path: string) => path.startsWith(dir + sep) && server.ws.send({ type: 'full-reload' });
      server.watcher.on('add', reload).on('unlink', reload);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), characterFiles(), voiceFiles()],
  server: { port: 5183, strictPort: true },
  preview: { port: 4183, strictPort: true },
});
