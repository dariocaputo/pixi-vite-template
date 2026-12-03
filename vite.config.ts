import { defineConfig } from 'vite';
import { audioCompressor } from './vite-plugin-audio';
import obfuscator from 'vite-plugin-javascript-obfuscator'; // <-- Importar

export default defineConfig(({ mode }) => {
  return {
    base: './',
    plugins: [
      audioCompressor(),
      // Solo ofuscar en modo producción (build)
      mode === 'production' &&
        obfuscator({
          options: {
            // Opciones de ofuscación
            compact: true,
            controlFlowFlattening: true,
            controlFlowFlatteningThreshold: 0.75,
            deadCodeInjection: true,
            deadCodeInjectionThreshold: 0.4,
            stringArray: true,
            stringArrayThreshold: 0.75,
            rotateStringArray: true,
            shuffleStringArray: true,
            stringArrayEncoding: ['base64'],
            splitStrings: true,
            splitStringsChunkLength: 10,
            transformObjectKeys: false, // IMPORTANTE: false para no romper Pixi
            unicodeEscapeSequence: false,
          },
        }),
    ].filter(Boolean), // Filtra 'false' si estamos en dev
  };
});
