import { useEffect, useRef } from 'react'

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

// Exact coordinates: Namli, Ratlam District, Madhya Pradesh, India
const TARGET_LAT = (23.4612 * Math.PI) / 180
const TARGET_LON = (75.0604 * Math.PI) / 180

// Pure photographic 4K Earth fragment shader — zero artificial blue glow/tint.
const FRAG_SRC = `
precision highp float;

varying vec2 vUv;
uniform vec2 uRes;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uLon;
uniform float uCloudLon;
uniform float uTilt;
uniform float uAlpha;
uniform float uFlare;
uniform float uCloudFade;
uniform float uLightLift;
uniform float uPinGlow;
uniform sampler2D uDayTex;
uniform sampler2D uCloudTex;
uniform sampler2D uNightTex;
uniform float uHasDay;
uniform float uHasCloud;
uniform float uHasNight;

const float PI = 3.14159265359;

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 rel = (frag - uCenter) / uRadius;
  float r2 = dot(rel, rel);

  vec3 col = vec3(0.0);

  // Subtle neutral white atmospheric limb outside the globe (NO blue glow)
  if (r2 >= 1.0) {
    float dist = sqrt(r2) - 1.0;
    vec2 dir = normalize(rel);
    float sunSide = clamp(dot(dir, normalize(vec2(-0.72, 0.44))) * 0.5 + 0.5, 0.0, 1.0);
    float edgeGlow = exp(-dist * 58.0) * sunSide * 0.30 * uAlpha * (1.0 - uLightLift * 0.65);
    col = vec3(edgeGlow * 0.98, edgeGlow * 0.97, edgeGlow * 0.95);
  } else {
    float nz = sqrt(max(0.0, 1.0 - r2));
    vec3 N = normalize(vec3(rel.x, rel.y, nz));

    // Axial tilt maps target latitude precisely to screen center when rel = (0, 0)
    float ct = cos(uTilt);
    float st = sin(uTilt);
    vec3 rotN = vec3(N.x, N.y * ct - N.z * st, N.y * st + N.z * ct);

    float lat = asin(clamp(rotN.y, -1.0, 1.0));
    float v = 0.5 - lat / PI;
    float baseLon = atan(rotN.x, rotN.z);

    vec2 uvDay = vec2(fract((baseLon + uLon) / (2.0 * PI) + 0.5), v);
    vec3 albedo = uHasDay > 0.5
      ? texture2D(uDayTex, uvDay).rgb
      : vec3(0.26, 0.29, 0.30);

    // Natural photographic grading — zero artificial blue boost
    float lum = dot(albedo, vec3(0.299, 0.587, 0.114));
    albedo = mix(vec3(lum), albedo, 0.68);
    albedo *= vec3(1.03, 1.0, 0.93);

    // Subtle procedural detail sharpening when deeply zoomed into Ratlam / Namli
    if (uLightLift > 0.2) {
      float texBoost = uLightLift * 0.12;
      float grain = sin(uvDay.x * 16000.0) * cos(uvDay.y * 8000.0);
      albedo += grain * 0.012 * texBoost;
    }

    // Drifting clouds smoothly clear out as camera dives beneath cloud deck
    float cloudAmt = 0.0;
    if (uHasCloud > 0.5 && uCloudFade > 0.01) {
      vec2 uvCloud = vec2(fract((baseLon + uCloudLon) / (2.0 * PI) + 0.5), v);
      vec3 cSample = texture2D(uCloudTex, uvCloud).rgb;
      float cLum = dot(cSample, vec3(0.333, 0.333, 0.333));
      cloudAmt = smoothstep(0.16, 0.84, cLum) * 0.78 * uCloudFade;
      albedo = mix(albedo, vec3(0.95, 0.95, 0.94), cloudAmt);
    }

    // Directional sunlight rotates smoothly overhead during close-up zoom so India is fully lit
    vec3 Lspace = normalize(vec3(-0.72, 0.36, 0.59));
    vec3 Lzoom = normalize(vec3(-0.22, 0.18, 0.96));
    vec3 L = normalize(mix(Lspace, Lzoom, uLightLift));

    float ndotl = dot(N, L);
    float diffuse = smoothstep(-0.14, 0.78, ndotl);
    diffuse = pow(diffuse, 0.9) * (1.14 + uLightLift * 0.08);

    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 42.0) * (1.0 - cloudAmt) * 0.18 * smoothstep(0.0, 0.3, ndotl);

    float rim = pow(1.0 - nz, 3.8) * smoothstep(-0.18, 0.65, ndotl) * 0.22 * (1.0 - uLightLift * 0.7);

    col = albedo * diffuse + vec3(0.98, 0.97, 0.94) * (spec + rim);

    // Subtle warm city lights on night side when viewing full globe
    if (uHasNight > 0.5) {
      vec3 nightTex = texture2D(uNightTex, uvDay).rgb;
      float nightMask = smoothstep(0.12, -0.22, ndotl) * (1.0 - cloudAmt * 0.7) * (1.0 - uLightLift * 0.8);
      col += nightTex * vec3(1.0, 0.86, 0.64) * nightMask * 0.85;
    }

    // Soft warm photographic vignette at deep zoom so center Namli pin pops crisply
    if (uPinGlow > 0.01) {
      float cd = length(frag - uRes * 0.5) / min(uRes.x, uRes.y);
      float vig = smoothstep(0.18, 0.78, cd) * uPinGlow * 0.42;
      col *= (1.0 - vig);
    }

    col *= uAlpha;
  }

  // Brief warm-white sunburst flare on horizon rise
  if (uFlare > 0.005) {
    vec2 flarePos = vec2(max(uRes.x * 0.14, uCenter.x - uRadius * 0.58), min(uRes.y * 0.84, uCenter.y + uRadius * 0.82));
    float fd = length(frag - flarePos) / min(uRes.x, uRes.y);
    float fCore = exp(-fd * 14.0) * 0.88;
    float fHalo = exp(-fd * 4.2) * 0.22;
    col += vec3(1.0, 0.95, 0.88) * (fCore + fHalo) * uFlare;
  }

  gl_FragColor = vec4(col, 1.0);
}
`

function compileShader(gl, type, source) {
  const s = gl.createShader(type)
  gl.shaderSource(s, source)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

function loadTexture(gl, url, fallbackColor) {
  const tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(fallbackColor))

  let loaded = false
  let disposed = false
  const img = new Image()
  img.crossOrigin = 'anonymous'

  img.onload = () => {
    if (disposed || gl.isContextLost()) return
    const maxGpu = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096
    const targetW = Math.min(4096, maxGpu)
    const targetH = Math.round(targetW / 2)

    let source = img
    if (img.width > targetW || img.height > targetH) {
      const c = document.createElement('canvas')
      c.width = targetW
      c.height = targetH
      const cctx = c.getContext('2d')
      cctx.imageSmoothingEnabled = true
      cctx.imageSmoothingQuality = 'high'
      cctx.drawImage(img, 0, 0, targetW, targetH)
      source = c
    }

    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.generateMipmap(gl.TEXTURE_2D)

    const aniso =
      gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic')
    if (aniso) {
      const maxA = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)
      gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, maxA))
    }
    loaded = true
  }

  img.onerror = () => {
    loaded = false
  }

  img.src = url

  return {
    texture: tex,
    isLoaded: () => loaded && !disposed,
    dispose: () => {
      disposed = true
      img.onload = null
      img.onerror = null
      if (!gl.isContextLost()) {
        gl.deleteTexture(tex)
      }
    },
  }
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3)
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

export default function Earth4KWebGL({ active = true }) {
  const canvasRef = useRef(null)
  const activeRef = useRef(active)
  const actStartRef = useRef(null)

  useEffect(() => {
    activeRef.current = active
    if (active && actStartRef.current === null) {
      actStartRef.current = performance.now()
    }
    if (!active) {
      actStartRef.current = null
    }
  }, [active])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' })
    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) return

    const prog = gl.createProgram()
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const quad = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uCenter = gl.getUniformLocation(prog, 'uCenter')
    const uRadius = gl.getUniformLocation(prog, 'uRadius')
    const uLon = gl.getUniformLocation(prog, 'uLon')
    const uCloudLon = gl.getUniformLocation(prog, 'uCloudLon')
    const uTilt = gl.getUniformLocation(prog, 'uTilt')
    const uAlpha = gl.getUniformLocation(prog, 'uAlpha')
    const uFlare = gl.getUniformLocation(prog, 'uFlare')
    const uCloudFade = gl.getUniformLocation(prog, 'uCloudFade')
    const uLightLift = gl.getUniformLocation(prog, 'uLightLift')
    const uPinGlow = gl.getUniformLocation(prog, 'uPinGlow')
    const uDayTex = gl.getUniformLocation(prog, 'uDayTex')
    const uCloudTex = gl.getUniformLocation(prog, 'uCloudTex')
    const uNightTex = gl.getUniformLocation(prog, 'uNightTex')
    const uHasDay = gl.getUniformLocation(prog, 'uHasDay')
    const uHasCloud = gl.getUniformLocation(prog, 'uHasCloud')
    const uHasNight = gl.getUniformLocation(prog, 'uHasNight')

    // Fast true-4K pre-optimized textures (avoids heavy 8K decode stalls & black flashes)
    const dayTex = loadTexture(gl, '/textures/earth-day-4k.jpg', [64, 72, 76, 255])
    const cloudTex = loadTexture(gl, '/textures/earth-clouds-4k.jpg', [0, 0, 0, 255])
    const nightTex = loadTexture(gl, '/textures/earth-night-2k.jpg', [0, 0, 0, 255])

    let contextLost = false
    const onContextLost = (e) => {
      e.preventDefault()
      contextLost = true
    }
    const onContextRestored = () => {
      contextLost = false
    }
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)

    let rafId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(window.innerWidth * dpr))
      const h = Math.max(1, Math.round(window.innerHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
    }

    resize()
    window.addEventListener('resize', resize)

    const render = (now) => {
      if (contextLost || gl.isContextLost()) {
        rafId = requestAnimationFrame(render)
        return
      }
      resize()
      const w = canvas.width
      const h = canvas.height

      gl.clearColor(0, 0, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)

      if (!activeRef.current || actStartRef.current === null) {
        rafId = requestAnimationFrame(render)
        return
      }

      gl.useProgram(prog)

      // Earth Act Timeline (seconds):
      // 0.0 → 0.9s : pitch black void with [ZONORTHO — FROM PAIN TO RELIEF]
      // 0.8 → 1.9s : sunlit Earth horizon rises cleanly with brief sunburst flare
      // 1.7 → 3.1s : pulls back to full globe centered near India
      // 3.1 → 7.4s : exponential cinematic zoom dive → INDIA → MADHYA PRADESH → RATLAM → NAMLI
      const et = Math.max(0, (now - actStartRef.current) * 0.001)

      const riseT = Math.min(1, Math.max(0, (et - 0.7) / 1.15))
      const rise = easeOutCubic(riseT)

      const pullbackT = Math.min(1, Math.max(0, (et - 1.55) / 1.35))
      const pullback = easeInOutCubic(pullbackT)

      // Dive smoothly from full globe (R = 0.34*min) exponentially into Namli (R = 14× min)
      const diveT = Math.min(1, Math.max(0, (et - 2.95) / 4.2))
      const dive = easeInOutCubic(diveT)

      const minDim = Math.min(w, h)
      const startR = Math.max(w, h) * 0.74
      const globeR = minDim * 0.35
      const pulledR = startR + (globeR - startR) * pullback
      // Exponential radius zoom keeps visual speed uniform across India → MP → Ratlam → Namli!
      const R = diveT > 0 ? globeR * Math.pow(36, dive) : pulledR

      // Smooth center Y rises from bottom → centered dead-on Namli (23.4612°N, 75.0604°E)
      const hiddenY = -startR * 0.96
      const horizonY = h * 0.45 - startR * 0.78
      const centerY = h * 0.5
      const riseY = hiddenY + (horizonY - hiddenY) * rise
      const cy = riseY + (centerY - riseY) * pullback
      const cx = w * 0.5

      // Smooth rotation locking directly onto exact target lat/lon (Namli, Ratlam, MP, India)
      const alignT = easeInOutCubic(Math.min(1, Math.max(0, (et - 1.45) / 1.9)))
      const lon = 0.62 + (TARGET_LON - 0.62) * alignT
      const tilt = -0.14 + (-TARGET_LAT - -0.14) * alignT

      // Cloud drifts gently then fades out as camera drops below cloud deck
      const cloudLon = lon - 0.08 + et * 0.032
      const cloudFade = 1 - easeInOutCubic(Math.min(1, Math.max(0, (diveT - 0.14) / 0.52)))
      const lightLift = easeInOutCubic(Math.min(1, Math.max(0, (diveT - 0.05) / 0.55)))
      const pinGlow = easeInOutCubic(Math.min(1, Math.max(0, (diveT - 0.42) / 0.4)))

      const flare = Math.sin(Math.min(1, Math.max(0, (et - 0.9) / 1.45)) * Math.PI) * (1 - diveT)

      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, dayTex.texture)
      gl.uniform1i(uDayTex, 0)

      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, cloudTex.texture)
      gl.uniform1i(uCloudTex, 1)

      gl.activeTexture(gl.TEXTURE2)
      gl.bindTexture(gl.TEXTURE_2D, nightTex.texture)
      gl.uniform1i(uNightTex, 2)

      gl.uniform2f(uRes, w, h)
      gl.uniform2f(uCenter, cx, cy)
      gl.uniform1f(uRadius, R)
      gl.uniform1f(uLon, lon)
      gl.uniform1f(uCloudLon, cloudLon)
      gl.uniform1f(uTilt, tilt)
      gl.uniform1f(uAlpha, Math.min(1, rise * 1.2))
      gl.uniform1f(uFlare, flare)
      gl.uniform1f(uCloudFade, cloudFade)
      gl.uniform1f(uLightLift, lightLift)
      gl.uniform1f(uPinGlow, pinGlow)
      gl.uniform1f(uHasDay, dayTex.isLoaded() ? 1.0 : 0.0)
      gl.uniform1f(uHasCloud, cloudTex.isLoaded() ? 1.0 : 0.0)
      gl.uniform1f(uHasNight, nightTex.isLoaded() ? 1.0 : 0.0)

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      dayTex.dispose()
      cloudTex.dispose()
      nightTex.dispose()
      if (!gl.isContextLost()) {
        gl.deleteProgram(prog)
        gl.deleteShader(vs)
        gl.deleteShader(fs)
        gl.deleteBuffer(quad)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 block h-full w-full" aria-hidden="true" />
}
