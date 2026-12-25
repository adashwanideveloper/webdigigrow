"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const PIC = "/assets/img/home/places";
const HOME = [78, 20]; // India in front

// Pins: place, longitude, latitude, and the list of the board it belongs to.
const pins = [
  ["delhi", 77.2, 28.6, ""],
  ["mumbai", 72.9, 19.1, "india"],
  ["bengaluru", 77.6, 13, "india"],
  ["pune", 73.9, 18.5, "india"],
  ["hyderabad", 78.5, 17.4, "india"],
  ["chennai", 80.3, 13.1, "india"],
  ["jaipur", 75.8, 26.9, "india"],
  ["usa", -74, 40.7, "world"],
  ["uk", -0.1, 51.5, "world"],
  ["germany", 13.4, 52.5, "world"],
  ["canada", -79.4, 43.7, "world"],
  ["australia", 151.2, -33.9, "world"],
  ["uae", 55.3, 25.2, "world"]
];
const placeOf = Object.fromEntries(pins.map((p) => [p[0], [p[1], p[2]]]));
const rad = Math.PI / 180;

// Where a place stands on the picture when [lon, lat] is in front.
function spot([lon, lat], [frontLon, frontLat]) {
  const d = (lon - frontLon) * rad;
  const a = lat * rad;
  const b = frontLat * rad;
  const y = Math.sin(a);
  const z = Math.cos(a) * Math.cos(d);
  return { x: Math.cos(a) * Math.sin(d), y: y * Math.cos(b) - z * Math.sin(b), z: y * Math.sin(b) + z * Math.cos(b) };
}
const css = ({ x, y }) => ({ left: `${(50 + x * 49.5).toFixed(2)}%`, top: `${(50 - y * 49.5).toFixed(2)}%` });

// The same light as in the still picture: raised lacquer land, two studio
// windows mirrored in it, a bright rim. `map` is the height of the land.
const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAGMENT = `precision highp float;
uniform sampler2D map;uniform vec2 size;uniform vec2 front;
float h(float lo,float la){return texture2D(map,vec2(lo/6.2831853+.5,.5-la/3.1415927)).r;}
vec3 turn(vec3 v,float c,float s){return vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);}
float pane(vec2 r,vec2 at,vec2 w){vec2 d=abs(r-at);return smoothstep(w.x+.05,w.x-.05,d.x)*smoothstep(w.y+.05,w.y-.05,d.y);}
void main(){
vec2 p=(gl_FragCoord.xy/size*2.-1.)*1.01;float r=length(p);float a=clamp((1.-r)*size.x*.5+.5,0.,1.);if(a<=0.)discard;
float z=sqrt(max(1.-r*r,0.));float c=cos(front.y),s=sin(front.y);
float gy=p.y*c+z*s,gz=-p.y*s+z*c;float la=asin(clamp(gy,-1.,1.)),dl=atan(p.x,gz),lo=dl+front.x;
float e=.0055,q=max(cos(la),.08),k=h(lo,la);
float de=(h(lo+e/q,la)-h(lo-e/q,la))/(2.*e),dn=(h(lo,la+e)-h(lo,la-e))/(2.*e);
vec3 E=turn(vec3(cos(dl),0.,-sin(dl)),c,s),N=turn(vec3(-sin(la)*sin(dl),cos(la),-sin(la)*cos(dl)),c,s);
vec3 n=normalize(vec3(p,z)-.024*smoothstep(.04,.34,z)*(de*E+dn*N));
vec3 sea=mix(vec3(.02,.5,.64),vec3(.07,.86,.9),clamp(z*.75+p.y*.35+.1,0.,1.));
vec3 land=mix(vec3(.36,.66,0.),vec3(.7,.9,.02),smoothstep(.5,.85,k));
vec3 col=mix(sea,land,smoothstep(.44,.54,k));
float d=max(dot(n,normalize(vec3(-.45,.62,.64))),0.);
col*=.66+.46*d;col*=1.-.2*(1.-smoothstep(-.95,.1,p.y))*(1.-d);
vec2 R=2.*n.z*n.xy;
float g=pane(R,vec2(-.56,.52),vec2(.2,.22))*.72+pane(R,vec2(.78,.12),vec2(.05,.34))*.34+pow(1.-z,3.)*.34;
col+=(1.-col)*clamp(g,0.,1.);gl_FragColor=vec4(min(col,1.)*a,a);}`;

function start(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT]
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "size");
  const front = gl.getUniformLocation(program, "front");
  return {
    map(image) {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    },
    draw([lon, lat]) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform2f(front, lon * rad, lat * rad);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    end: () => gl.getExtension("WEBGL_lose_context")?.loseContext()
  };
}

// A real globe, drawn by the graphics card while it is on screen. The board
// next to it writes data-list and data-place on the section: abroad it keeps
// turning, and it swings to the place the visitor points at. The still picture
// with India in front stays for slow devices and for "reduce motion".
export default function Globe() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const section = el.closest("section");
    const marks = [...el.parentElement.querySelectorAll("[data-pin]")];
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return undefined;
    let globe = null;
    let frame = 0;
    let last = 0;
    let slow = 0;
    let ready = false;
    const at = [...HOME];

    const tick = (time) => {
      frame = requestAnimationFrame(tick);
      const step = Math.min((time - last) / 1000, 0.1);
      last = time;
      // A device that cannot keep up gets a smaller picture.
      slow = step > 0.045 ? slow + 1 : 0;
      if (slow > 25 && el.width > 240) {
        el.width = el.height = Math.round(el.width * 0.6);
        slow = 0;
      }
      const { list = "ncr", place } = section.dataset;
      let [lon, lat] = placeOf[place] ?? HOME;
      if (!place && list === "world") {
        lon = at[0] - 40;
        lat = 24;
        at[0] -= 15 * step;
      } else {
        if (!place) lon += Math.sin(time / 2600) * 13;
        const way = ((((lon - at[0]) % 360) + 540) % 360) - 180;
        at[0] += way * Math.min(step * 3.2, 1);
      }
      at[1] += (Math.min(Math.max(lat, -22), 34) - at[1]) * Math.min(step * 3.2, 1);
      globe.draw(at);
      marks.forEach((mark, i) => {
        const s = spot(placeOf[pins[i][0]], at);
        Object.assign(mark.style, css(s));
        mark.dataset.show = s.z > 0.12 && (!pins[i][3] || pins[i][3] === list) ? "yes" : "no";
      });
    };

    const watch = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        if (!globe) {
          globe = start(el);
          if (!globe) return watch.disconnect();
          el.width = el.height = Math.round(el.clientWidth * Math.min(window.devicePixelRatio, 2));
          const map = new window.Image();
          map.onload = () => {
            globe.map(map);
            ready = true;
            el.dataset.ready = "yes";
            last = performance.now();
            frame = requestAnimationFrame(tick);
          };
          map.src = `${PIC}/land.webp`;
        } else if (ready) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "100px 0px" }
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      ready = false;
      globe?.end();
    };
  }, []);

  return (
    <div className="dp-globe">
      <Image src={`${PIC}/globe.webp`} alt="" width={760} height={760} sizes="340px" />
      <canvas ref={canvas} />
      {pins.map(([name, lon, lat, list]) => (
        <span key={name} data-pin={name} data-list={list || undefined} data-show={list ? "no" : "yes"} style={css(spot([lon, lat], HOME))}>
          <Image src={`${PIC}/pin-${list ? "yellow" : "red"}.webp`} alt="" width={102} height={150} sizes="40px" />
          {list ? null : <b>Delhi</b>}
        </span>
      ))}
    </div>
  );
}
