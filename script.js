const images = [
  {
    thumb: 'images/Cra.jpg',
    hd: 'images/Cra.jpg',
    alt: 'Cra',
    caption: 'Cra class'
  },
  {
    thumb: 'images/Eca.jpg',
    hd: 'images/Eca.jpg',
    alt: 'Eca',
    caption: 'Ecaflip class'
  },
  {
    thumb: 'images/Enis.jpg',
    hd: 'images/Enis.jpg',
    alt: 'Enis',
    caption: 'Eniripsa class'
  },
  {
    thumb: 'images/Enu.jpg',
    hd: 'images/Enu.jpg',
    alt: 'Enu',
    caption: 'Enutrof class'
  },
  {
    thumb: 'images/Feca.jpg',
    hd: 'images/Feca.jpg',
    alt: 'Feca',
    caption: 'Feca class'
  },
  {
    thumb: 'images/Iop.jpg',
    hd: 'images/Iop.jpg',
    alt: 'Iop',
    caption: 'Iop class'
  },
  {
    thumb: 'images/Osa.jpg',
    hd: 'images/Osa.jpg',
    alt: 'Osa',
    caption: 'Osamodas class'
  },
  {
    thumb: 'images/Panda.jpg',
    hd: 'images/Panda.jpg',
    alt: 'Panda',
    caption: 'Pandawa class'
  },
  {
    thumb: 'images/Sacri.jpg',
    hd: 'images/Sacri.jpg',
    alt: 'Sacri',
    caption: 'Sacrier class'
  },
  {
    thumb: 'images/Sadi.jpg',
    hd: 'images/Sadi.jpg',
    alt: 'Sadi',
    caption: 'Sadida class'
  },
  {
    thumb: 'images/Sram.jpg',
    hd: 'images/Sram.jpg',
    alt: 'Sram',
    caption: 'Sram class'
  },
  {
    thumb: 'images/Xelor.jpg',
    hd: 'images/Xelor.jpg',
    alt: 'Xelor',
    caption: 'Xelor class'
  }
];
const gallery = document.querySelector('#gallery'); 
const viewer = document.querySelector('#viewer'); 
const viewerImg = document.querySelector('#viewer-img');
const viewerCaption = document.querySelector('#viewer-caption');

images.forEach(function(image) {
  const img = document.createElement('img');

  img.src = image.thumb;
  img.alt = image.alt;

  img.dataset.hd = image.hd;
  img.dataset.caption = image.caption;

  gallery.appendChild(img);
});

gallery.addEventListener('click', function(event) {
  if (event.target.tagName === 'IMG') {
    viewerImg.src = event.target.dataset.hd;
    viewerImg.alt = event.target.alt;
    viewerCaption.textContent = event.target.dataset.caption;

    viewer.classList.remove('hidden');
  }
});

// gallery.addEventListener('click', function(event) {
//   if (event.target.tagName === 'IMG') {
//     console.log('image clicked');
//   }
// });

// images.forEach(function(image) {
//   const img = document.createElement('img');

//   img.dataset.hd = image.hd;
//   img.dataset.caption = image.caption;

//   gallery.appendChild(img);
// });

viewer.addEventListener('click', function() {
  viewer.classList.add('hidden');
});