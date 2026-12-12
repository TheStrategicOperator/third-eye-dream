import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Third Eye Dream: indigo midnight, smoky greens, gold mystic accents.
const { theme, problems } = makeColors({
  label: 'Third Eye Dream',
  only: 'dark',
  roles: { accent: '#a78bfa', danger: '#e0607e', success: '#7fbf8e', warning: '#e3b04b', pro: '#d78ae6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#110c1e',
        'surface-1': '#171128',
        'surface-2': '#1c1531',
        'surface-3': '#211938',
        'text-primary': '#f1eaff',
        'text-secondary': '#cdc1ea',
        'text-muted': '#a99bcc',
      },
    },
  },
})

// Stars: built once, deterministic, so the scene string is a constant.
const STARS = (() => {
  let out = ''
  let seed = 7
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  for (let i = 0; i < 90; i++) {
    const x = (rnd() * 1600).toFixed(0)
    const y = (rnd() * 1000).toFixed(0)
    const r = (0.6 + rnd() * 1.4).toFixed(1)
    const c = i % 9 === 0 ? '#f3d27a' : '#e9e1ff'
    const cls = `t${i % 4}`
    out += `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  }
  return out
})()

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.t0{opacity:.9;animation:tw 7s ease-in-out infinite}
.t1{opacity:.5;animation:tw 11s ease-in-out infinite 2s}
.t2{opacity:.7;animation:tw 9s ease-in-out infinite 4s}
.t3{opacity:.35}
@keyframes tw{0%,100%{opacity:.85}50%{opacity:.25}}
.smoke{animation:drift 60s ease-in-out infinite alternate}
.smoke2{animation:drift2 80s ease-in-out infinite alternate}
@keyframes drift{0%{transform:translate(0,0)}100%{transform:translate(160px,-60px)}}
@keyframes drift2{0%{transform:translate(0,0)}100%{transform:translate(-140px,-90px)}}
.geo{transform-origin:200px 200px;animation:spin 240s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.lid{transform-origin:200px 200px;animation:blink 14s ease-in-out infinite}
@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}
.aura{animation:pulse 10s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:.35}50%{opacity:.6}}
</style>
<defs>
<radialGradient id="sky" cx="70%" cy="20%" r="95%">
<stop offset="0" stop-color="#2a1a4a"/>
<stop offset=".45" stop-color="#171030"/>
<stop offset="1" stop-color="#0b0816"/>
</radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%">
<stop offset="0" stop-color="#f3c96a" stop-opacity=".55"/>
<stop offset="1" stop-color="#f3c96a" stop-opacity="0"/>
</radialGradient>
<radialGradient id="iris" cx="50%" cy="50%" r="50%">
<stop offset="0" stop-color="#1b0f2e"/>
<stop offset=".35" stop-color="#5b3aa8"/>
<stop offset=".8" stop-color="#7fbf8e"/>
<stop offset="1" stop-color="#2d5b44"/>
</radialGradient>
<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
</defs>
<rect width="1600" height="1000" fill="url(#sky)"/>
<g>${STARS}</g>
<g filter="url(#blur)">
<g class="smoke"><ellipse cx="250" cy="900" rx="420" ry="140" fill="#3f6b55" opacity=".45"/><ellipse cx="620" cy="980" rx="380" ry="120" fill="#4d3a7a" opacity=".4"/></g>
<g class="smoke2"><ellipse cx="1350" cy="950" rx="440" ry="150" fill="#2f5a48" opacity=".4"/><ellipse cx="1000" cy="1020" rx="360" ry="110" fill="#5a3f8c" opacity=".35"/></g>
</g>
<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 420 420" preserveAspectRatio="xMaxYMin meet">
<circle class="aura" cx="200" cy="200" r="190" fill="url(#glow)"/>
<g class="geo" fill="none" stroke="#e3b04b" stroke-opacity=".55" stroke-width="1.1">
<circle cx="200" cy="200" r="150"/>
<circle cx="200" cy="200" r="50"/>
<circle cx="200" cy="150" r="50"/><circle cx="200" cy="250" r="50"/>
<circle cx="243.3" cy="175" r="50"/><circle cx="243.3" cy="225" r="50"/>
<circle cx="156.7" cy="175" r="50"/><circle cx="156.7" cy="225" r="50"/>
<path d="M200 60 L321 270 L79 270 Z"/>
<path d="M200 340 L321 130 L79 130 Z"/>
</g>
<g class="lid">
<path d="M130 200 Q200 145 270 200 Q200 255 130 200 Z" fill="#0d0a18" stroke="#f3d27a" stroke-width="2"/>
<circle cx="200" cy="200" r="24" fill="url(#iris)"/>
<circle cx="200" cy="200" r="8" fill="#07050d"/>
<circle cx="207" cy="193" r="3" fill="#fff6dc" opacity=".85"/>
</g>
</svg>
</svg>`

const COLORS_ONLY: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'third-eye', glass: { blur: 18, tint: '#120d20', opacity: 0.72 } },
  overrideColorScheme: 'dark',
}

const LOOK: ThemeSetArgs = {
  ...COLORS_ONLY,
  style: {
    Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 25 },
    Heading: { color: '#f3d27a', fontFamily: ['serif'], letterSpacing: 1 },
    UserMessage: {
      color: '#eaf6ee',
      backgroundColor: '#1a2a24f2',
      borderColor: '#7fbf8e66',
      borderWidth: 1,
      radius: [18, 18, 4, 18],
      paddingX: 16,
      paddingY: 12,
      shadow: { y: 4, blur: 18, color: '#7fbf8e22' },
    },
    AssistantMessage: {
      color: '#f1eaff',
      backgroundColor: '#161029f2',
      borderColor: '#e3b04b55',
      borderWidth: 1,
      radius: 14,
      paddingX: 18,
      paddingY: 14,
      shadow: { y: 6, blur: 24, color: '#a78bfa26' },
    },
    ToolUse: { color: '#cdc1ea', fontFamily: ['mono'], backgroundColor: '#140f24ee', radius: 8, paddingX: 10 },
  },
  sound: {
    ambience: {
      reverb: 0.7,
      layers: [
        { wave: 'brown', drone: true, gain: 0.18, filter: { type: 'lowpass', hz: 400 } },
        { wave: 'sine', drone: true, notes: ['C2', 'G2'], gain: 0.22, tremolo: { hz: 0.1, depth: 0.5 } },
        { wave: 'bell', scatter: 0.06, notes: ['C5', 'D5', 'G5', 'A5', 'C6'], gain: 0.12, release: 3.5, pan: 0.3 },
      ],
    },
    cues: {
      send: { layers: [{ wave: 'sine', notes: ['G4'], glide: 5, gain: 0.25, release: 0.5 }] },
      tool: { layers: [{ wave: 'crackle', gain: 0.12, release: 0.15 }] },
      done: { reverb: 0.6, layers: [{ wave: 'bell', notes: ['C5', 'G5', 'C6'], step: 0.18, gain: 0.25, release: 2.5 }] },
      ask: { layers: [{ wave: 'bell', notes: ['A5'], gain: 0.2, release: 1.5 }] },
      error: { layers: [{ wave: 'triangle', notes: ['Eb3'], glide: -5, gain: 0.2, release: 0.8 }] },
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(COLORS_ONLY)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Indigo night sky with drifting smoke and a slow-blinking golden third eye" />
  })
}
