/* Conexión del álbum con Supabase.
   1. Crea un proyecto gratis en https://supabase.com (botón "Start your project", entrar con GitHub).
   2. En el proyecto: SQL Editor → pega todo supabase-setup.sql → Run.
   3. Project Settings → API: copia "Project URL" y la clave "anon public" aquí abajo.
   La clave anon es pública por diseño (los permisos los pone supabase-setup.sql). Nunca pegues aquí la "service_role". */
window.ALBUM_CONFIG = {
  supabaseUrl: 'https://vozkjrgxrxtemgrzaypc.supabase.co',
  supabaseKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvemtqcmd4cnh0ZW1ncnpheXBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0Njg0NDQsImV4cCI6MjEwOTA0NDQ0NH0.72v0ueO9cnFHsYHxWF6eMzszk-mdBhKgoK996jA_avI'
};

/* Tomas grandes (dron 4K) alojadas en GitHub Releases porque Supabase gratis solo acepta 50 MB por archivo.
   original = archivo tal cual salió del dron (para descargar); uhd = mismo video 4K HEVC sin recomprimir, con el índice al inicio para que arranque rápido;
   hd = copia 1080p H.264 liviana: arranca al instante y la reproduce cualquier navegador.
   La descarga siempre da el original. */
window.ALBUM_GRANDES = {
  'r/dron-0013.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217113820_0013_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217113820_0013_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217113820_0013_D_1080.mp4'},
  'r/dron-0014.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217114033_0014_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217114033_0014_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217114033_0014_D_1080.mp4'},
  'r/dron-0015.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200149_0015_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200149_0015_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200149_0015_D_1080.mp4'},
  'r/dron-0016.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200637_0016_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200637_0016_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200637_0016_D_1080.mp4'},
  'r/dron-0017.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200923_0017_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200923_0017_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217200923_0017_D_1080.mp4'},
  'r/dron-0019.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217201049_0019_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217201049_0019_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217201049_0019_D_1080.mp4'},
  'r/dron-0021.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217203701_0021_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217203701_0021_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217203701_0021_D_1080.mp4'},
  'r/dron-0022.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217204027_0022_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217204027_0022_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217204027_0022_D_1080.mp4'},
  'r/dron-0023.mp4': {original:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217204442_0023_D.MP4', uhd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217204442_0023_D_4K.mp4', hd:'https://github.com/jaider12ljf/BodaJ-M.github.io/releases/download/dron-boda/DJI_20261217204442_0023_D_1080.mp4'},
};
