import type { Plugin } from 'vite';
import ffmpeg from 'fluent-ffmpeg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Importamos el instalador local de FFmpeg
// @ts-ignore (ignoramos el error de tipos porque el paquete no trae .d.ts oficial)
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';

// Le decimos a fluent-ffmpeg que use la ruta del FFmpeg descargado en node_modules
ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function audioCompressor(): Plugin {
  const rawDir = path.resolve(__dirname, 'src/assets/rawSounds');
  const outDir = path.resolve(__dirname, 'public/sounds');

  const compressAudios = () => {
    if (!fs.existsSync(rawDir)) {
      console.warn(`⚠️ La carpeta ${rawDir} no existe.`);
      return;
    }
    
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

    const files = fs.readdirSync(rawDir);
    let convertedCount = 0;
    
    files.forEach(file => {
      // Solo procesamos WAVs
      if (file.endsWith('.wav')) {
        const inputPath = path.join(rawDir, file);
        
        // Definimos la salida en OGG (ideal para web)
        const outputPath = path.join(outDir, file.replace('.wav', '.ogg'));

        // Si ya existe, lo salteamos
        if (fs.existsSync(outputPath)) return;

        convertedCount++;
        
        ffmpeg(inputPath)
          .withAudioBitrate('96k') // <-- Calidad
          .withAudioChannels(2)    // <-- Estéreo
          .toFormat('ogg')         // <-- Formato web
          .on('end', () => console.log(`✅ Audio comprimido: ${file} -> .ogg`))
          .on('error', (err) => console.error(`❌ Error comprimiendo ${file}:`, err.message))
          .save(outputPath);
      }
    });

    if (convertedCount === 0) console.log('🎵 No hay audios nuevos por comprimir.');
  };

  return {
    name: 'audio-compressor',
    buildStart() { compressAudios(); }, 
    configureServer(server) {
      server.watcher.add(rawDir);
      server.watcher.on('change', (file) => {
        if (file.includes('rawSounds')) compressAudios();
      });
    }
  };
}