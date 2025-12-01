function(instance, properties) {
  instance.canvas.empty();
  const fixedW = parseInt(properties.width, 10)  || 640;
  const fixedH = parseInt(properties.height, 10) || 360;


  const thumb = document.createElement('img');
    thumb.src    = 'https://demo.gumlet.io/flower.jpeg?text=Video%20Preview&text_left=20&text_top=100&opacity=50&overlay=https://demo.gumlet.io/logo.png?width=250&overlay_position=topleft&w='+fixedW+'&h='+fixedH;
    thumb.style  = `
      width:100%;
      height:auto;
      object-fit:cover;
    `;
    instance.canvas.append(thumb);
}