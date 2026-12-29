/* Live 3D sweet stand (plain WebGL, no libraries). Drag to spin; scrolling lifts the sweets. */
(function () {
  "use strict";
  var cv = document.getElementById("scene3d");
  if (!cv) return;
  var gl = cv.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) { cv.parentNode.classList.add("no-webgl"); return; }
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TAU = Math.PI * 2;

  var VS = "attribute vec3 p,n;uniform mat4 P,M;varying vec3 N,W,O;void main(){vec4 w=M*vec4(p,1.);W=w.xyz;O=p;N=mat3(M)*n;gl_Position=P*w;}";
  var FS = "precision mediump float;uniform vec3 C;uniform float K,G;varying vec3 N,W,O;" +
    "float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.9,78.2,37.7)))*4375.85);}" +
    "void main(){vec3 n=normalize(N),v=normalize(vec3(0.,1.8,9.)-W),l=normalize(vec3(-.5,.8,.6));" +
    "vec3 c=C*(1.+G*(h(O*26.)-.5));float d=max(dot(n,l),0.);vec3 r=reflect(-v,n);" +
    "vec3 o=c*(mix(vec3(.3,.22,.2),vec3(.62,.64,.66),n.y*.5+.5)+d*vec3(.85,.76,.62));" +
    "if(K>.9){float e=smoothstep(-.4,.9,r.y)+.7*pow(max(dot(r,normalize(vec3(.8,.3,.5))),0.),7.);o=c*(.3+.75*e);}" +
    "o+=vec3(1.,.92,.75)*pow(max(dot(r,l),0.),28.)*K;" +
    "o+=vec3(.35,.45,.25)*pow(1.-max(dot(n,v),0.),3.)*.5;gl_FragColor=vec4(o,1.);}";
  function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { cv.parentNode.classList.add("no-webgl"); return; }
  gl.useProgram(prog);
  var loc = { p: gl.getAttribLocation(prog, "p"), n: gl.getAttribLocation(prog, "n") };
  ["P", "M", "C", "K", "G"].forEach(function (k) { loc[k] = gl.getUniformLocation(prog, k); });

  /* ---- shapes ---- */
  function mesh(pos, nor, idx) {
    function buf(t, d) { var b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; }
    return { p: buf(gl.ARRAY_BUFFER, new Float32Array(pos)), n: buf(gl.ARRAY_BUFFER, new Float32Array(nor)), i: buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx)), c: idx.length };
  }
  function grid(cols, rows, fn) {
    var p = [], n = [], ix = [], i, j;
    for (j = 0; j <= rows; j++) for (i = 0; i <= cols; i++) { var v = fn(i / cols, j / rows); p.push(v[0], v[1], v[2]); n.push(v[3], v[4], v[5]); }
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
      var a = j * (cols + 1) + i, b = a + cols + 1;
      ix.push(a, b, a + 1, a + 1, b, b + 1);
    }
    return mesh(p, n, ix);
  }
  function sphere(bump, sx, sy, sz) {
    return grid(48, 32, function (u, v) {
      var t = u * TAU, f = v * Math.PI;
      var x = Math.sin(f) * Math.cos(t), y = Math.cos(f), z = Math.sin(f) * Math.sin(t);
      var q = Math.sin(x * 17 + y * 5) * Math.sin(y * 19 + z * 7) * Math.sin(z * 15 + x * 9);
      var q2 = Math.sin(x * 31) * Math.sin(y * 29 + 1) * Math.sin(z * 27 + 2);
      var r = 1 + bump * (q + q2);
      return [x * r * sx, y * r * sy, z * r * sz, x / sx + bump * q * 4, y / sy + bump * q2 * 4, z / sz + bump * q * 3];
    });
  }
  function lathe(pts) { // pts: [radius, y]; flat-shaded bands give crisp metal edges
    var p = [], n = [], ix = [], S = 72;
    for (var k = 0; k < pts.length - 1; k++) {
      var a = pts[k], b = pts[k + 1], dr = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dr, dy) || 1, base = p.length / 3;
      for (var i = 0; i <= S; i++) {
        var c = Math.cos(i / S * TAU), s = Math.sin(i / S * TAU);
        [a, b].forEach(function (q) { p.push(c * q[0], q[1], s * q[0]); n.push(c * dy / L, -dr / L, s * dy / L); });
      }
      for (var j = 0; j < S; j++) { var o = base + j * 2; ix.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }
    }
    return mesh(p, n, ix);
  }
  function katli() {
    var p = [], n = [], ix = [], c = [[.5, 0], [0, .31], [-.5, 0], [0, -.31]], h = .075;
    function face(vs, nr) {
      var o = p.length / 3;
      vs.forEach(function (v) { p.push(v[0], v[1], v[2]); n.push(nr[0], nr[1], nr[2]); });
      ix.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    face(c.map(function (q) { return [q[0], h, q[1]]; }), [0, 1, 0]);
    face(c.map(function (q) { return [q[0], -h, q[1]]; }), [0, -1, 0]);
    c.forEach(function (a, i) {
      var b = c[(i + 1) % 4], nx = b[1] - a[1], nz = a[0] - b[0], L = Math.hypot(nx, nz);
      if ((a[0] + b[0]) * nx + (a[1] + b[1]) * nz < 0) L = -L;
      face([[a[0], h, a[1]], [b[0], h, b[1]], [b[0], -h, b[1]], [a[0], -h, a[1]]], [nx / L, 0, nz / L]);
    });
    return mesh(p, n, ix);
  }
  var G = {
    laddu: sphere(.045, 1, 1, 1), ball: sphere(0, 1, 1, 1), pista: sphere(.02, 1, .42, .5), petal: sphere(.05, 1, .09, .72), katli: katli(),
    stand: lathe([[0, -2.0], [.95, -2.0], [.98, -1.93], [.3, -1.8], [.12, -1.5], [.16, -1.2], [.1, -1.02], [2.0, -.98], [2.06, -.91], [2.0, -.86], [.12, -.88], [.1, -.4], [.17, -.2], [.09, 0], [1.42, .04], [1.47, .1], [1.42, .14], [.1, .13], [.08, .6], [.14, .8], [.07, 1.0], [.86, 1.03], [.9, 1.08], [.86, 1.12], [.07, 1.11], [.06, 1.5], [.14, 1.6], [0, 1.74]])
  };

  /* ---- arrangement ---- */
  var GOLD = [.9, .65, .24], SAFFRON = [.98, .54, .04], MILK = [.96, .9, .74], JAMUN = [.36, .09, .03], PIST = [.52, .66, .14], ROSE = [.86, .16, .34];
  var items = [];
  function add(g, col, k, grain, x, y, z, s, ry, lift, rx) { items.push({ g: g, c: col, k: k, gr: grain, x: x, y: y, z: z, s: s, ry: ry || 0, rx: rx || 0, lift: lift || 0 }); }
  var i, a;
  for (i = 0; i < 9; i++) { a = i / 9 * TAU; add("laddu", SAFFRON, .12, .34, Math.cos(a) * 1.6, -.52, Math.sin(a) * 1.6, .34, a, .55); add("pista", PIST, .25, .2, Math.cos(a) * 1.6, -.17, Math.sin(a) * 1.6, .1, a * 3, .75); }
  for (i = 0; i < 8; i++) { a = i / 8 * TAU; add("katli", MILK, .35, .08, Math.cos(a) * .94, .23, Math.sin(a) * .94, .78, -a, 1.0); add("katli", [.93, .93, .9], .7, .12, Math.cos(a) * .94, .36, Math.sin(a) * .94, .7, -a + .25, 1.3); }
  for (i = 0; i < 5; i++) { a = i / 5 * TAU; add("ball", JAMUN, .8, .14, Math.cos(a) * .5, 1.33, Math.sin(a) * .5, .23, a, 1.7); add("pista", PIST, .25, .2, Math.cos(a) * .5, 1.57, Math.sin(a) * .5, .08, a, 2.0); }
  var flyers = [];
  for (i = 0; i < 26; i++) flyers.push({ g: i % 3 ? "petal" : "pista", c: i % 3 ? ROSE : PIST, a: i * 2.39996, r: 2.3 + (i * 7 % 10) / 9, y: -1.7 + (i * 13 % 26) / 7, s: i % 3 ? .12 + (i % 4) * .02 : .11, v: .08 + (i % 5) * .025 });

  /* ---- maths ---- */
  function model(x, y, z, s, rx, ry, spin, tilt) {
    var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    var m = [cy * s, 0, -sy * s, 0, sy * sx * s, cx * s, cy * sx * s, 0, sy * cx * s, -sx * s, cy * cx * s, 0, x, y, z, 1];
    var cs = Math.cos(spin), ss = Math.sin(spin), ct = Math.cos(tilt), st = Math.sin(tilt);
    for (var c = 0; c < 4; c++) {
      var o = c * 4, X = m[o], Y = m[o + 1], Z = m[o + 2];
      var X2 = cs * X + ss * Z, Z2 = -ss * X + cs * Z;
      m[o] = X2; m[o + 1] = ct * Y - st * Z2; m[o + 2] = st * Y + ct * Z2;
    }
    return m;
  }
  function draw(g, col, k, grain, m) {
    var o = G[g];
    gl.bindBuffer(gl.ARRAY_BUFFER, o.p); gl.vertexAttribPointer(loc.p, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, o.n); gl.vertexAttribPointer(loc.n, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.i);
    gl.uniformMatrix4fv(loc.M, false, m);
    gl.uniform3fv(loc.C, col); gl.uniform1f(loc.K, k); gl.uniform1f(loc.G, grain);
    gl.drawElements(gl.TRIANGLES, o.c, gl.UNSIGNED_SHORT, 0);
  }
  gl.enableVertexAttribArray(loc.p); gl.enableVertexAttribArray(loc.n); gl.enable(gl.DEPTH_TEST);

  /* ---- input and loop ---- */
  var spin = 0, vel = 0, drag = null, mx = 0, visible = true, lift = 0, last = 0;
  cv.addEventListener("pointerdown", function (e) { drag = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", function (e) { if (drag !== null) { vel = (e.clientX - drag) * .008; spin += vel; drag = e.clientX; if (calm) frame(0); } });
  cv.addEventListener("pointerup", function () { drag = null; });
  cv.addEventListener("pointercancel", function () { drag = null; });
  addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - .5; }, { passive: true });

  function resize() {
    var d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    var asp = w / h, f = 1 / Math.tan(.245), fx = f / asp, fy = f;
    if (asp < 1.05) { fx = f / 1.05; fy = f * asp / 1.05; }
    var cam = [fx, 0, 0, 0, 0, fy, 0, 0, 0, 0, -1.02, -1, 0, 0, -.2, 0];
    // camera at (0, 1.8, 9.6) looking slightly down
    var p = .185, c = Math.cos(p), s = Math.sin(p);
    var V = [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, -1.8 * c + 9.6 * s, -1.8 * s - 9.6 * c, 1], P = [];
    for (var col = 0; col < 4; col++) for (var row = 0; row < 4; row++)
      P[col * 4 + row] = cam[row] * V[col * 4] + cam[4 + row] * V[col * 4 + 1] + cam[8 + row] * V[col * 4 + 2] + cam[12 + row] * V[col * 4 + 3];
    gl.uniformMatrix4fv(loc.P, false, P);
  }
  function frame(ms) {
    var t = calm ? 0 : ms / 1000, dt = Math.min(.05, t - last); last = t;
    resize();
    var target = calm ? 0 : Math.min(1, Math.max(0, scrollY / (innerHeight * .75)));
    lift += (target - lift) * .12;
    if (drag === null) { spin += vel; vel *= .94; if (!calm) spin += dt * .22; }
    var turn = spin + lift * 2.4, tilt = .04 + lift * .34 + mx * .02;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    draw("stand", GOLD, 1, .05, model(0, 0, 0, 1, 0, 0, turn, tilt));
    items.forEach(function (it, n) {
      var out = 1 + lift * .16 * it.lift, y = it.y + lift * .42 * it.lift + Math.sin(t * 1.3 + n) * .012;
      draw(it.g, it.c, it.k, it.gr, model(it.x * out, y, it.z * out, it.s, lift * it.lift * .5, it.ry + lift * it.lift, turn, tilt));
    });
    flyers.forEach(function (f, n) {
      var a = f.a + t * f.v, y = f.y + Math.sin(t * .6 + n) * .18 + lift * (n % 4) * .4;
      draw(f.g, f.c, .25, .15, model(Math.cos(a) * f.r, y, Math.sin(a) * f.r * .7, f.s, t * .5 + n, a * 2, mx * .5, 0));
    });
  }
  function loop(ms) { if (visible) frame(ms); requestAnimationFrame(loop); }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(cv);
  if (calm) { frame(0); addEventListener("resize", function () { frame(0); }); }
  else requestAnimationFrame(loop);
})();
