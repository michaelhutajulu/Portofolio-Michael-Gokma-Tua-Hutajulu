// A sweep around a closed 3D path. Geometry, normals and occlusion are built
// once. The GPU handles only rotation and studio lighting on subsequent frames.
(() => {
  'use strict';
  const mount = document.querySelector('#atelier'),
    root = document.documentElement;
  if (!mount) return;
  const canvas = mount.querySelector('canvas'),
    poster = mount.querySelector('img');
  const { sin, cos, sqrt, abs, PI } = Math,
    TAU = 2 * PI;
  const norm = (v) => {
    let m = Math.hypot(...v) || 1;
    return v.map((n) => n / m);
  };
  const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const offset = (a, b, k) => a.map((x, i) => x + b[i] * k);
  function path(t, k) {
    if (k === 0) return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.1 * sin(3 * t)];
    if (k === 1) return [2.27 * cos(t), 2.27 * sin(t), 1.23 * sin(2 * t + 0.7)];
    return [2.66 * cos(t), 1.59 * sin(2 * t), 1.48 * sin(t)];
  }
  const shapes = [
    { a: 0.725, b: 0.61, corner: 0.18, twist: 1.5, rot: 0.155, scale: 0.235, x: -0.15, y: -0.28, z: -0.38 },
    { a: 1.17, b: 0.39, corner: 0.145, twist: 1.5, rot: 0.3, scale: 0.246, x: -0.34, y: 0.34, z: -0.5 },
    { a: 0.74, b: 0.65, corner: 0.23, twist: 1, rot: 0.18, scale: 0.255, x: 0.31, y: -0.24, z: 0.51 },
  ];
  function mesh(k) {
    const info = shapes[k],
      { a, b, corner: r, twist, rot } = info;
    const n = 280,
      ring = [],
      positions = [],
      faces = [],
      normals = [];
    // Filleted rectangular profile with extra samples over the faces for occlusion.
    for (let j = 0; j < 4; j++) {
      const u = ((j + 0.5) * PI) / 2,
        x = Math.sign(cos(u)) * (a - r),
        y = Math.sign(sin(u)) * (b - r);
      for (let i = 0; i <= 7; i++) {
        const q = ((j + i / 7) * PI) / 2;
        ring.push([x + r * cos(q), y + r * sin(q), cos(q), sin(q)]);
      }
      const q = ((j + 1) * PI) / 2;
      for (let i = 1; i < 5; i++)
        ring.push([
          x * (j % 2 ? 1 : 1 - (2 * i) / 5) + r * cos(q),
          y * (j % 2 ? 1 - (2 * i) / 5 : 1) + r * sin(q),
          cos(q),
          sin(q),
        ]);
    }
    const len = ring.length;
    let minX = 100,
      maxX = -100,
      minY = 100,
      maxY = -100;
    for (let i = 0; i <= n; i++) {
      const t = (TAU * i) / n,
        p = path(t, k);
      const f = norm(sub(path(t + 0.001, k), path(t - 0.001, k))),
        up = norm(cross([0, 0, 1], f)),
        side = cross(f, up);
      const ang = twist * t + rot + 0.23 * sin(t * 3),
        U = offset(
          up.map((c) => c * cos(ang)),
          side,
          sin(ang),
        ),
        V = cross(f, U);
      for (let j = 0; j < len; j++) {
        const [x, y, nx, ny] = ring[j];
        const v = offset(offset(p, U, x), V, y);
        const normal = offset(
          U.map((c) => c * nx),
          V,
          ny,
        );
        minX = Math.min(minX, v[0]);
        maxX = Math.max(maxX, v[0]);
        minY = Math.min(minY, v[1]);
        maxY = Math.max(maxY, v[1]);
        positions.push(v);
        normals.push(normal);
        if (i < n) {
          const l = i * len + j,
            h = i * len + ((j + 1) % len);
          faces.push(l, h, l + len, h, h + len, l + len);
        }
      }
    }
    const verts = [],
      samples = Array.from({ length: 64 }, (_, i) => path((i * TAU) / 64, k));
    const shift = twist % 1 === 0 ? 0 : len / 2;
    for (let l = 0; l < positions.length; l++) {
      const p = positions[l],
        j = l % len,
        i = (l - j) / len;
      const prev = positions[i ? l - len : (n - 1) * len + ((j + shift) % len)];
      const next = positions[i === n ? len + ((j + shift) % len) : l + len];
      const dir = norm(sub(next, prev));
      const surf = norm(cross(cross(dir, normals[l]), dir));
      let occ = 0;
      for (let s = 0; s < samples.length; s++) {
        const q = samples[s],
          dx = q[0] - p[0],
          dy = q[1] - p[1],
          dz = q[2] - p[2];
        let dist = dx * dx + dy * dy + dz * dz;
        const facing = Math.max(0, dx * surf[0] + dy * surf[1] + dz * surf[2] + 0.13);
        occ += facing / ((dist + 0.01) * sqrt(dist + 0.01));
      }
      const [x, y] = ring[j];
      verts.push(
        p[0] - (minX + maxX) / 2,
        p[1] - (minY + maxY) / 2,
        p[2],
        ...surf,
        ...dir,
        x / a,
        y / b,
        1 / (1 + occ * 0.168),
      );
    }
    return { vertices: new Float32Array(verts), indices: new Uint16Array(faces) };
  }
  const vert = `#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 tangent;
layout(location=3) in vec3 aux;
uniform vec3 rot;
uniform float mag;
out vec3 N,T,F,P;
mat3 rotation(vec3 a){
 vec3 s=sin(a),c=cos(a);
 return mat3(c.z,s.z,0., -s.z,c.z,0., 0.,0.,1.)*
        mat3(c.y,0.,-s.y, 0.,1.,0., s.y,0.,c.y)*
        mat3(1.,0.,0., 0.,c.x,s.x, 0.,-s.x,c.x);
}
void main(){
 mat3 m=rotation(rot);P=m*pos;
 gl_Position=vec4(P.xy*mag,-P.z*.1,1.-P.z*.032);
 N=m*normal;T=m*tangent;F=aux;
}
`;
  const frag = `#version 300 es
precision highp float;
in vec3 N,T,F,P;
uniform vec2 lamp;
out vec4 outColor;
float sat(float x){return clamp(x,0.,1.);}
float box(float x,float width,float soft){return 1.-smoothstep(width-soft,width+soft,abs(x));}
float lights(vec3 r){
 float x=r.x+.25*r.y+lamp.x,y=r.y-.20*r.z+lamp.y;
 float ambient=.055+.23*sat(r.y+.2);
 float ceiling=box(y-.74,.18,.16)*1.45;
 float floor=box(y+.83,.31,.32)*.66;
 float strips=box(x+.6,.24,.11)*(.58+.34*r.z)+box(x-.65,.06,.04)*1.15;
 float soft=box(x+.1,.25,.19)*box(r.z-.91,.36,.17)*.9;
 return ambient+ceiling+floor+strips+soft+box(y+.32,.04,.035)*.68+box(x+.935,.05,.04)*.42;
}
float hash(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
void main(){
 vec3 n=normalize(N),t=normalize(T);
 vec3 eye=normalize(vec3(0.,0.,31.25)-P);
 vec2 uv=abs(F.xy);
 float face=step(uv.y,uv.x);
 float s=mix(uv.x,uv.y,face);
 float f=s*19.;
 float aa=1.-smoothstep(.19,.62,fwidth(f));
 float theta=6.28318*f;
 float edge=smoothstep(.76,.79,s);
 float wire=box(s-.675,.014,.004)+box(s-.743,.010,.004);
 float metal=clamp(max(face*.96,edge)+wire,0.,1.);
 float flute=(1.-face)*aa*(1.-edge);
 vec3 b=normalize(cross(t,n));
 n=normalize(n+b*(flute*.32*sin(theta)+.035*sin(s*3.14159)));
 float rim=pow(1.-sat(dot(n,eye)),4.);
 vec3 r=reflect(-eye,n);
 float v=lights(r);
 float patina=hash(gl_FragCoord.xy)*.034-.017;
 float shade=sat(dot(n,normalize(vec3(-.52,.94,.28))))*.48+.45;
 float reflectance=pow(max(.005,v),.87);
 vec3 black=vec3(.027,.025,.024)+vec3(.095,.098,.105)*reflectance+rim*vec3(.48,.46,.45);
 black+=flute*vec3(.065,.061,.055)*cos(theta);
 vec3 gold=mix(vec3(.12,.065,.023),vec3(.96,.725,.38),sat(.045+reflectance*.67));
 gold=mix(gold,vec3(1.,.94,.83),smoothstep(1.05,2.32,v));
 gold+=rim*.34+vec3(.082,.07,.03)*shade;
 gold*=.99+.014*sin(s*1110.)*aa;
 vec3 color=mix(black,gold,metal);
 color*=mix(.2,1.13,F.z)*(.88+.14*shade);
 color+=patina*(.27+metal*.8);
 outColor=vec4(color,1.);
}
`;

  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let gl,
    program,
    model,
    number = 0,
    shown = true,
    raf = 0,
    last = 0,
    time = 0,
    phase = 1;
  let drag = null,
    dx = 0,
    dy = 0,
    vx = 0,
    vy = 0,
    mx = 0,
    my = 0,
    px = 0,
    py = 0,
    scroll = 0;
  let count = document.querySelector('#formNo');
  function animate() {
    return !media.matches && !root.classList.contains('paused');
  }
  const meshes = [];
  function upload() {
    const data = meshes[number] || (meshes[number] = mesh(number));
    const v = gl.createBuffer(),
      e = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, v);
    gl.bufferData(gl.ARRAY_BUFFER, data.vertices, gl.STATIC_DRAW);
    for (let j = 0; j < 4; j++) {
      gl.enableVertexAttribArray(j);
      gl.vertexAttribPointer(j, 3, gl.FLOAT, false, 48, 12 * j);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data.indices, gl.STATIC_DRAW);
    if (model) {
      gl.deleteBuffer(model.v);
      gl.deleteBuffer(model.e);
    }
    model = { v, e, length: data.indices.length };
  }
  let uRot, uLamp, uMag;
  function init() {
    gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
      preserveDrawingBuffer: true,
    });
    if (!gl) return;
    try {
      program = gl.createProgram();
      [vert, frag].forEach((src, i) => {
        const sh = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
        gl.attachShader(program, sh);
        gl.deleteShader(sh);
      });
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      gl.enable(gl.DEPTH_TEST);
      uRot = gl.getUniformLocation(program, 'rot');
      uLamp = gl.getUniformLocation(program, 'lamp');
      uMag = gl.getUniformLocation(program, 'mag');
      model = null;
      upload();
      resize();
      draw();
      mount.classList.add('live');
      canvas.tabIndex = 0;
      request();
    } catch (error) {
      fallback();
      console.warn(error);
    }
  }
  function fallback() {
    gl = null;
    mount.classList.remove('live');
    canvas.tabIndex = -1;
  }
  let quality = 1,
    slowFrames = 0;
  function resize() {
    if (!gl) return;
    const size = Math.max(
      1,
      Math.ceil(
        Math.min(1152, canvas.clientWidth * Math.min(Math.max(1.35, devicePixelRatio), 1.75)) * quality,
      ),
    );
    if (canvas.width === size && canvas.height === size) return;
    canvas.width = canvas.height = size;
    gl.viewport(0, 0, size, size);
    request();
  }
  function draw() {
    if (!gl) return;
    const o = shapes[number],
      ease = 1 - phase;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(
      uRot,
      o.x + dx + sin(time * 0.48) * 0.18 + py * 0.12 + scroll * 0.38,
      o.y + dy + sin(time * 0.29) * 0.32 + px * 0.14 + ease * 0.92,
      o.z + sin(time * 0.25) * 0.125 - ease * 0.55,
    );
    gl.uniform1f(uMag, o.scale * (1 - ease * 0.26));
    gl.uniform2f(uLamp, px * 0.16, py * 0.12);
    gl.drawElements(gl.TRIANGLES, model.length, gl.UNSIGNED_SHORT, 0);
  }
  function request() {
    if (gl && shown && !document.hidden && !document.body.classList.contains('locked') && !raf)
      raf = requestAnimationFrame(loop);
  }
  function loop(now) {
    raf = 0;
    if (!gl || !shown || document.hidden) return;
    // Keep the frame budget for direct manipulation on slower GPUs.
    if (animate() && !drag && quality > 0.57 && last > 0) {
      slowFrames = now - last > 32 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames >= 14) {
        quality *= 0.74;
        slowFrames = 0;
        resize();
      }
    }
    const dt = Math.min(0.065, (now - last) / 1000);
    last = now;
    if (animate()) {
      if (!drag) {
        time += dt;
        dx += vx * dt;
        dy += vy * dt;
        vx *= Math.exp(-5 * dt);
        vy *= Math.exp(-5 * dt);
      }
      px += (mx - px) * (1 - Math.exp(-5 * dt));
      py += (my - py) * (1 - Math.exp(-5 * dt));
      phase = 1 - (1 - phase) * Math.exp(-6 * dt);
    } else phase = 1;
    draw();
    if (animate() && !drag) request();
  }
  function switchShape(delta) {
    number = (number + shapes.length + delta) % shapes.length;
    if (count) count.textContent = '0' + (number + 1);
    poster.src = 'images/form-' + number + '.webp';
    dx = dy = vx = vy = time = 0;
    phase = animate() ? 0 : 1;
    if (gl) {
      upload();
      request();
    } else if (animate())
      poster.animate([{ opacity: 0.2, transform: 'scale(.88) rotate(-12deg)' }, {}], {
        duration: 550,
        easing: 'cubic-bezier(.2,.7,.1,1)',
      });
  }
  document.getElementById('artPrev').onclick = () => switchShape(-1);
  document.getElementById('artNext').onclick = () => switchShape(1);
  canvas.addEventListener('pointerdown', (e) => {
    if (!gl || !e.isPrimary || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    vx = vy = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || !e.isPrimary) return;
    const ratio = 4.4 / canvas.clientWidth,
      dt = Math.max(12, e.timeStamp - drag.t) / 1000;
    let a = (e.clientY - drag.y) * ratio,
      b = (e.clientX - drag.x) * ratio;
    dx += a;
    dy += b;
    vx = Math.max(-4, Math.min(4, a / dt));
    vy = Math.max(-4, Math.min(4, b / dt));
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    request();
  });
  canvas.addEventListener('lostpointercapture', (e) => {
    if (drag && e.timeStamp - drag.t > 80) vx = vy = 0;
    drag = null;
    request();
  });
  canvas.addEventListener('keydown', (e) => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) return;
    e.preventDefault();
    vx = vy = 0;
    if (e.key === 'Home') dx = dy = time = 0;
    if (e.key === 'ArrowLeft') dy -= 0.21;
    if (e.key === 'ArrowRight') dy += 0.21;
    if (e.key === 'ArrowUp') dx -= 0.21;
    if (e.key === 'ArrowDown') dx += 0.21;
    request();
  });
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!shown || e.pointerType !== 'mouse') return;
      mx = (e.clientX / innerWidth) * 2 - 1;
      my = (e.clientY / innerHeight) * 2 - 1;
    },
    { passive: true },
  );
  window.addEventListener(
    'scroll',
    () => {
      if (animate()) scroll = Math.min(1, window.scrollY / window.innerHeight);
    },
    { passive: true },
  );
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    fallback();
  });
  canvas.addEventListener('webglcontextrestored', init);
  new IntersectionObserver(([entry]) => {
    shown = entry.isIntersecting;
    request();
  }).observe(mount);
  new ResizeObserver(resize).observe(canvas);
  new MutationObserver(request).observe(root, { attributeFilter: ['class'] });
  new MutationObserver(request).observe(document.body, { attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', request);
  media.addEventListener('change', request);
  if ('IntersectionObserver' in window) init();
})();
