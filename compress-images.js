const imagemin = require('imagemin');
const mozjpeg = require('imagemin-mozjpeg');
const pngquant = require('imagemin-pngquant');

(async () => {
  const files = await imagemin(['assets/images/*.{jpg,png}'], {
    destination: 'dist/images',
    plugins: [
      mozjpeg({ quality: 75 }),
      pngquant({ quality: [0.6, 0.8] })
    ]
  });

  console.log('Imagens otimizadas:', files);
})();