function(instance, properties, context) {
  // grab the raw <div> that Bubble uses as your container
  const container = instance.canvas[0];
  // 1️⃣ clear it (vs .empty())
  container.innerHTML = '';
  // make sure it can position absolutely-positioned children
  container.style.position = 'relative';

  const id = properties.video_asset_id;
  if (!id) return;

  // build URL
  let src = `https://play.gumlet.io/embed/${id}`;
  if (properties.params) src += `?${properties.params}`;

  // measure current container size (so it respects live resizing)
  const w = container.offsetWidth  || parseInt(properties.width, 10)  || 640;
  const h = container.offsetHeight || parseInt(properties.height, 10) || 360;
  const ratio = (h / w) * 100;

  if (properties.responsive) {
    // fill the container, preserving aspect ratio
    const wrapper = document.createElement('div');
    wrapper.style.position      = 'relative';
    wrapper.style.aspectRatio = w/h;

    const iframe = document.createElement('iframe');
    iframe.src    = src;
    iframe.style  = `
      position:absolute;
      top:0; left:0;
      width:100%; height:100%;
      border:none;
    `;
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute("referrerpolicy", "origin");

    wrapper.appendChild(iframe);
    container.appendChild(wrapper);

  } else {
    // fixed mode: just fill the whole box
    const iframe = document.createElement('iframe');
    iframe.src       = src;
    iframe.style     = `width:${w}px;height:${h}px;border:none;`;
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen');
    iframe.setAttribute("referrerpolicy", "origin");
    iframe.setAttribute('allowfullscreen', '');

    container.appendChild(iframe);
  }
}
