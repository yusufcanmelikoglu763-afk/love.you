const container = document.getElementById('container');
const finalText = document.getElementById('finalText');
const photoContainer = document.getElementById('photoContainer');
const photoImg = document.getElementById('photoImg');

// ============ BURANI DƏYİŞƏ BİLƏRSƏN ============
// Şəkillərinin sayına görə siyahını uzat/qısalt
const photos = [
  "images/photo1.jpeg",
  "images/photo2.jpeg",
  "images/photo3.jpeg",
];
// =================================================

const centerX = window.innerWidth / 2;
const centerY = window.innerHeight / 2;
const scale = Math.min(window.innerWidth, window.innerHeight) / 35;

function heartPoint(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return {
    x: centerX + x * scale,
    y: centerY - y * scale
  };
}

const phrases = ["I", "❤", "LOVE", "❤", "YOU", "❤"];
const totalWords = 60;
const wordEls = [];

for (let i = 0; i < totalWords; i++) {
  const t = (i / totalWords) * Math.PI * 2;
  const point = heartPoint(t);
  const text = phrases[i % phrases.length];

  const span = document.createElement('span');
  span.className = 'word';
  span.textContent = text;

  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * window.innerHeight;
  span.style.left = startX + 'px';
  span.style.top = startY + 'px';

  container.appendChild(span);

  setTimeout(() => {
    span.style.left = point.x + 'px';
    span.style.top = point.y + 'px';
    span.classList.add('arrived');
  }, 100 + i * 25);

  wordEls.push(span);
}

// Ürək parlasın
setTimeout(() => {
  wordEls.forEach(el => el.classList.add('glow'));
}, 3000);

// Ürək yox olsun
setTimeout(() => {
  wordEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('fade-out'), i * 15);
  });
}, 5500);

// Ürək tam yox olan vaxtı hesabla
const heartFadeEnd = 5500 + (totalWords * 15) + 1800; // ~ 8185ms

// ============ ŞƏKİL SLAYDI ============
const PHOTO_SHOW_TIME = 2200;   // hər şəkil neçə ms görünsün
const PHOTO_TRANSITION = 900;   // keçid effektinin sürəti
const PHOTO_GAP = 300;          // şəkillər arası fasilə

function runPhotoSlideshow(startTime) {
  photos.forEach((src, i) => {
    const stepTime = i * (PHOTO_SHOW_TIME + PHOTO_GAP);

    // Şəkli göstər
    setTimeout(() => {
      photoImg.src = src;
      photoImg.classList.remove('hide');
      // kiçik gecikmə transition-un işləməsi üçün
      requestAnimationFrame(() => {
        photoImg.classList.add('reveal');
      });
    }, startTime + stepTime);

    // Şəkli gizlət (sonuncu deyilsə)
    if (i < photos.length - 1) {
      setTimeout(() => {
        photoImg.classList.remove('reveal');
        photoImg.classList.add('hide');
      }, startTime + stepTime + PHOTO_SHOW_TIME);
    }
  });
}

runPhotoSlideshow(heartFadeEnd + 300);

// Slayd bitəndə "Yaxşı ki Varsan" görünsün
const slideshowDuration = photos.length * (PHOTO_SHOW_TIME + PHOTO_GAP);
const finalTextTime = heartFadeEnd + 300 + slideshowDuration + PHOTO_TRANSITION;

setTimeout(() => {
  photoImg.classList.remove('reveal');
  photoImg.classList.add('hide');
}, finalTextTime - 600);

setTimeout(() => {
  finalText.classList.add('show');
}, finalTextTime);