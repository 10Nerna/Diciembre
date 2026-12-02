/*
  ============================================================
  AQUÍ EDITAS TODO EL CONTENIDO. No necesitas tocar nada más.
  ============================================================

  Cada día puede tener UN bloque (type: ...) o VARIOS (blocks: [...]).

  Tipos de bloque:
    photo    -> { type:'photo',   src:'media/photos/01.jpg', caption:'Texto bajo la foto' }
    gallery  -> { type:'gallery', images:['a.jpg', {src:'b.jpg', caption:'...'}] }
    letter   -> { type:'letter',  title:'Para ti', text:'Párrafo 1\n\nPárrafo 2', sign:'Tu nombre' }
    video    -> { type:'video',   src:'media/videos/01.mp4' }   (archivo propio)
             -> { type:'video',   drive:'https://drive.google.com/file/d/ID/view' } (Google Drive)
             -> { type:'video',   youtube:'https://youtu.be/XXXXXXXXXXX' } (no listado)
    coupon   -> { type:'coupon',  title:'Un ramito', text:'...', phrase:'Amorcito, por favorcito 🥺', valid:'Válido hasta ...' }
    spotify  -> { type:'spotify', url:'https://open.spotify.com/track/...', caption:'Nuestra canción' }

  Opciones por día (todas opcionales):
    cover    -> imagen de la "carta" detrás de la puerta (por defecto: 1ª foto o corazón)
    theme    -> hearts | stars | snow | sunset | cozy | none  (fondo + partículas)
    title    -> texto arriba del contenido
*/
// Cambia la fecha límite de TODOS los cupones aquí:
const VALID = 'Válido hasta el 28 de febrero de 2027'

window.CALENDAR = {
  title: 'Diciembre',
  subtitle: '',
  footer: '',

  year: 2026, // año del 1 al 24 de diciembre
  lockedMessage: 'Todavía no es el día {day}, mi amor ❤️',
  lockedButton: 'Vale...',
  shuffle: true, // true = puertas desordenadas como el original
  shuffleSeed: 7, // cambia el número para otro orden (se mantiene fijo entre visitas)

  days: [
    {
      day: 1,
      theme: 'snow',
      blocks: [
        { type: 'letter', title: 'Antes de empezar, mi amor', text: 'Este calendario es mi regalo para ti.\n\nDel 1 al 24 de diciembre se abre una puerta cada día, y detrás hay un pedacito de nosotros. Solo puedes abrir la del día que toca, así que no vale adelantarse 😉\n\nToca una puerta, espera a que se abra y tócala otra vez para ver el recuerdo. Para cerrarlo, usa la X.\n\nGracias por ser mi mejor recuerdo.', sign: '— [Tu nombre] ❤️' },
      ],
    },
    {
      day: 2,
      theme: 'cozy',
      cover: 'media/photos/primera-foto.jpg',
      blocks: [
        { type: 'photo', src: 'media/photos/primera-foto.jpg', caption: 'La primera foto que te tomé 📸' },
      ],
    },
    {
      day: 3,
      theme: 'hearts',
      blocks: [
        { type: 'coupon', title: 'Un ramito pequeñito', text: 'Chiquito, pero con mucho cariño. Te lo doy cuando nos veamos.', phrase: 'Amorcito, por favorcito, quiero mi ramito 🌷', valid: VALID },
      ],
    },
    {
      day: 4,
      theme: 'sunset',
      cover: 'media/photos/cupon.jpg',
      blocks: [
        { type: 'photo', src: 'media/photos/cupon.jpg', caption: 'Un cupón hecho por mí, para ti 🎟️' },
      ],
    },
    {
      day: 5,
      theme: 'cozy',
      cover: 'media/photos/dia-risas.jpg',
      blocks: [
        { type: 'photo', src: 'media/photos/dia-risas.jpg', caption: 'El día que más me reí contigo 😂' },
      ],
    },
    {
      day: 6,
      theme: 'hearts',
      cover: 'media/photos/pedida-novia.jpg',
      blocks: [
        { type: 'photo', src: 'media/photos/pedida-novia.jpg', caption: 'El día que te pedí ser mi novia' },
        { type: 'letter', title: 'Felices 5 meses de novios', text: 'Cinco meses desde tu sí, y sigo igual de feliz que ese día.\n\nGracias por quedarte conmigo.', sign: '— [Tu nombre] ❤️' },
      ],
    },
    {
      day: 7,
      theme: 'sunset',
      blocks: [
        { type: 'coupon', title: 'Un sorbetito', text: 'Un sorbetito para ti la próxima vez que nos veamos.', phrase: 'Amorcito, tengo antojo de sorbetito 🍦', valid: VALID },
      ],
    },
    {
      day: 8,
      theme: 'stars',
      blocks: [
        { type: 'spotify', url: 'https://open.spotify.com/playlist/0KENF0RKZmVpTmuqUCFYhC?si=516da6c7a2044d10', caption: 'Nuestra playlist. Dale play 🎧' },
      ],
    },
    {
      day: 9,
      theme: 'snow',
      blocks: [
        { type: 'video', drive: 'https://drive.google.com/file/d/1PqixYhpkks4nQsgw046LOBDWVaZE-u13/view?usp=sharing', caption: 'Dale play ▶️' },
      ],
    },
    {
      day: 10,
      theme: 'cozy',
      cover: 'media/photos/primer-ramo.jpg',
      blocks: [
        { type: 'photo', src: 'media/photos/primer-ramo.jpg', caption: 'El primer ramo que te di 🌷' },
      ],
    },
    {
      day: 11,
      theme: 'stars',
      blocks: [
        { type: 'coupon', title: 'Gomitas de osito', text: 'Una bolsita para endulzarte el día.', phrase: 'Código oso: necesito mis gomitas 🐻', valid: VALID },
      ],
    },
    {
      day: 12,
      theme: 'hearts',
      blocks: [
        { type: 'coupon', tag: 'CUPÓN PARA MÍ 😌', how: 'Para que yo lo cobre, escríbeme por WhatsApp:', title: 'Un besito', text: 'Hoy el regalo es para mí: un besito tuyo cuando nos veamos.', phrase: 'Mi amor, tengo un besito para ti 💋', valid: VALID },
      ],
    },
    {
      day: 13,
      theme: 'sunset',
      cover: 'media/photos/foto-favorita.jpg',
      blocks: [
        { type: 'photo', src: 'media/photos/foto-favorita.jpg', caption: 'Mi foto favorita de ti ❤️' },
      ],
    },
    {
      day: 14,
      theme: 'hearts',
      cover: 'media/photos/primer-te-quiero.jpg',
      blocks: [
        { type: 'letter', title: 'Felices 11 meses juntitos', text: 'Once meses y te sigo eligiendo cada día.\n\nMira el día que nos dijimos por primera vez "te quiero".', sign: '— [Tu nombre] ❤️' },
        { type: 'photo', src: 'media/photos/primer-te-quiero.jpg', caption: 'Nuestro primer "te quiero"' },
      ],
    },
    {
      day: 15,
      theme: 'cozy',
      blocks: [
        { type: 'coupon', title: 'Tu peluchito', text: 'Un peluchito que te está esperando.', phrase: 'Amorcito, por favorcito 🥺', valid: VALID },
      ],
    },
    {
      day: 16,
      theme: 'hearts',
      blocks: [
        { type: 'coupon', tag: 'CUPÓN PARA MÍ 😌', how: 'Para que yo lo cobre, escríbeme por WhatsApp:', title: 'Un abrazo largo', text: 'Uno bien apretado, de los que no se sueltan rápido.', phrase: 'Mi amor, quiero mi abrazo largo 🤗', valid: VALID },
      ],
    },
    {
      day: 17,
      theme: 'cozy',
      blocks: [
        { type: 'letter', title: 'Cosas que me encantan de ti', text: 'Tu risa.\nCómo te ves hasta cuando te enojas.\nTus ocurrencias.\nQue contigo todo es fácil.\n\nHay más. Las sigo descubriendo.', sign: '— [Tu nombre] ❤️' },
      ],
    },
    {
      day: 18,
      theme: 'sunset',
      blocks: [
        { type: 'coupon', title: 'Tú decides todo', text: 'En nuestra próxima cita tú eliges todo: a dónde vamos, qué hacemos y qué comemos.', phrase: 'Mi amor, en nuestra próxima cita mando yo 👑', valid: VALID },
      ],
    },
    {
      day: 19,
      theme: 'stars',
      cover: 'media/photos/foto-juntos.jpg',
      blocks: [
        { type: 'photo', src: 'media/photos/foto-juntos.jpg', caption: 'Nosotros. Mi lugar favorito.' },
      ],
    },
    {
      day: 20,
      theme: 'cozy',
      blocks: [
        { type: 'coupon', title: 'Un chocolatito', text: 'Tu chocolate favorito, para cuando nos veamos.', phrase: 'Amorcito, quiero mi chocolatito 🍫', valid: VALID },
      ],
    },
    {
      day: 21,
      theme: 'snow',
      blocks: [
        { type: 'letter', title: 'Un deseo', text: 'Pediría más tiempo contigo.\n\nComo no se puede, aprovecho cada rato que tengamos.', sign: '— [Tu nombre] ❤️' },
      ],
    },
    {
      day: 22,
      theme: 'stars',
      blocks: [
        { type: 'coupon', tag: 'CUPÓN PARA MÍ 😌', how: 'Para que yo lo cobre, escríbeme por WhatsApp:', title: 'Audio de buenas noches', text: 'Un audio tuyo diciéndome buenas noches, para dormir contento.', phrase: 'Mi amor, aquí va tu audio de buenas noches 🌙', valid: VALID },
      ],
    },
    {
      day: 23,
      theme: 'stars',
      blocks: [
        { type: 'letter', title: 'Mañana es el último día', text: 'Ya casi se acaba el calendario, pero lo nuestro apenas empieza.\n\nMañana te espera la última puerta.', sign: '— [Tu nombre] ❤️' },
      ],
    },
    {
      day: 24,
      theme: 'hearts',
      blocks: [
        { type: 'letter', title: 'Ya quiero que sea mañana', text: 'Ya quiero que sea mañana para verte y pasar el día contigo.\n\nNo necesito mucho: tú, un rato juntos y todas las ganas que te tengo.\n\nFeliz Navidad, mi amor. Te quiero muchísimo.', sign: '— [Tu nombre] ❤️' },
        { type: 'coupon', title: 'Una cita sorpresa', text: 'Un plan pensado por mí, chiquito pero con todo mi cariño.', phrase: 'Mi amor, quiero mi cita sorpresa ✨', valid: VALID },
      ],
    },
  ],
}
