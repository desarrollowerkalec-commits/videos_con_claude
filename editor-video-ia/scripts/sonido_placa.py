#!/usr/bin/env python3
"""Sonido de la placa de orador DREA (6 s) — sintetizado, sin samples ni derechos.

Replica la estructura medida en "Summit DREA – Inicio Espacio Publicitario v2" (audio de Daniela):
  · 125 BPM, arpegio con ataque seco en semicorcheas (0.12 s), Mi menor pentatónica (E G A B D)
  · bajo en sub-graves (41–70 Hz) + bombo suave
  · whoosh de entrada (0.30–1.15 s) que sube, chime de cristal cuando entra el logo (~1.0 s),
    impacto cuando entra el nombre (~1.8 s), riser de ruido hacia la salida y whoosh que baja (5.0–5.7 s)
Uso: sonido_placa.py <salida.wav>      (6 s, 48 kHz, estéreo, pico ≈ −1 dBFS)
"""
import sys, wave
import numpy as np

SR = 48000
DUR = 6.0
N = int(SR * DUR)
STEP = 0.12          # 16avo a 125 BPM
G0 = 0.33            # primer golpe (igual que el original)
T_FIN = 5.0          # acá corta la música y entra el impacto de salida
rng = np.random.default_rng(7)

L = np.zeros(N); R = np.zeros(N)

def add(buf, t0, sig, gain=1.0):
    i = int(t0 * SR)
    if i >= N: return
    j = min(N, i + len(sig)); buf[i:j] += gain * sig[: j - i]

def tt(d): return np.arange(int(d * SR)) / SR

def fft_band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f >= hi)] = 0
    return np.fft.irfft(X, len(x))

def reverb(x, wet=0.18, t60=0.9):
    n = int(SR * t60); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / (SR * t60 / 6.9))
    ir[: int(0.01 * SR)] *= np.linspace(0, 1, int(0.01 * SR))
    y = np.fft.irfft(np.fft.rfft(x, len(x) + n) * np.fft.rfft(ir, len(x) + n), len(x) + n)[: len(x)]
    return x + wet * y / (np.abs(y).max() + 1e-9) * np.abs(x).max()

def sweep(t_start, t_end, f_lo, f_hi, up=True, gain=0.2, width=0.12, bands=9):
    """Ruido por bandas con envolvente gaussiana desplazada en el tiempo → barrido ascendente/descendente."""
    d = t_end - t_start + 0.4; t = tt(d); out = np.zeros(len(t))
    edges = np.geomspace(f_lo, f_hi, bands + 1)
    for b in range(bands):
        k = b if up else bands - 1 - b
        c = 0.05 + (t_end - t_start) * k / (bands - 1)
        nz = fft_band(rng.standard_normal(len(t)), edges[b], edges[b + 1])
        out += nz / (nz.std() + 1e-9) * np.exp(-((t - c) / width) ** 2) * (0.5 + 0.5 * (edges[b] / f_hi))
    return gain * out / (np.abs(out).max() + 1e-9)

def pluck(f, d=0.34):
    t = tt(d); s = np.zeros(len(t))
    for k in range(1, 9):
        s += (1 / k) * np.exp(-t * (7 + 11 * k)) * np.sin(2 * np.pi * f * k * t)
    s *= np.exp(-t / 0.11)
    s[: int(0.002 * SR)] *= np.linspace(0, 1, int(0.002 * SR))
    return s

def bass(f, d=0.34):
    t = tt(d); s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    return s * np.exp(-t / 0.2) * np.minimum(1, t / 0.004)

def kick(d=0.22):
    t = tt(d); f = 45 + 95 * np.exp(-t / 0.035)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.09)

def boom(d=0.9, f0=70, f1=30):
    t = tt(d); f = f1 + (f0 - f1) * np.exp(-t / 0.18)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.32)

def chime(f, d=1.2):
    t = tt(d)
    return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t / (0.7 / m)) for m, a in ((1, 1), (2.76, 0.35), (4.07, 0.15)))

# --- música (arpegio + bajo + bombo + hats) ---
E4, G4, A4, B4, D5, E5, G5, B5 = 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 987.77
ARP = [E4, B4, G4, D5, E5, B4, G5, D5, A4, E5, B4, G5, E5, D5, B4, G4]
BASS = {0: 41.2, 3: 41.2, 6: 49.0, 8: 41.2, 10: 55.0, 13: 61.74}
arpL = np.zeros(N); arpR = np.zeros(N); sub = np.zeros(N); hat = np.zeros(N)
n = 0
while True:
    t0 = G0 + n * STEP
    if t0 >= T_FIN: break
    vel = 0.45 + 0.55 * min(1, (t0 - G0) / 1.2)          # entra creciendo
    acc = 1.0 if n % 4 == 0 else (0.8 if n % 2 == 0 else 0.65)
    p = pluck(ARP[n % 16]); pan = 0.35 if n % 2 == 0 else 0.65
    add(arpL, t0, p, 0.17 * vel * acc * (1 - pan) * 2); add(arpR, t0, p, 0.17 * vel * acc * pan * 2)
    # eco ping-pong (3 pasos, cruzado)
    add(arpR, t0 + 3 * STEP, p, 0.17 * vel * acc * 0.38); add(arpL, t0 + 6 * STEP, p, 0.17 * vel * acc * 0.15)
    s16 = n % 16
    if s16 in BASS: add(sub, t0, bass(BASS[s16]), 0.48)
    if n % 4 == 0: add(sub, t0, kick(), 0.36)
    if n % 4 == 2:
        h = np.diff(rng.standard_normal(int(0.035 * SR) + 1)); h *= np.exp(-tt(0.035)[: len(h)] / 0.01)
        add(hat, t0, h, 0.20)
    n += 1
# corte limpio de la música en T_FIN
cut = np.ones(N); i0 = int(T_FIN * SR); cut[i0:] = 0; cut[i0 - int(0.06 * SR): i0] = np.linspace(1, 0, int(0.06 * SR))
arpL = reverb(arpL) * cut; arpR = reverb(arpR) * cut; sub *= cut; hat *= cut

# --- efectos ---
fx = np.zeros(N)
add(fx, 0.30, sweep(0.30, 0.95, 500, 12000, up=True, gain=0.24), 1.0)         # whoosh de entrada
ch = np.zeros(N); add(ch, 0.98, chime(1318.5), 0.07); add(ch, 1.04, chime(1975.5), 0.045); ch = reverb(ch, 0.3, 1.2)
add(sub, 1.78, boom(), 0.50)                                                    # impacto: entra el nombre
add(fx, 1.78, np.diff(rng.standard_normal(int(0.08 * SR) + 1)) * np.exp(-tt(0.08) / 0.03), 0.10)
add(ch, 1.80, chime(987.77, 0.8), 0.05)
rise = sweep(4.2, 5.0, 1500, 14000, up=True, gain=0.0, width=0.2)               # riser creciente
tr = tt(len(rise) / SR); ramp = np.clip((tr - 0.2) / 0.8, 0, 1) ** 2
add(fx, 4.0, fft_band(rng.standard_normal(len(rise)), 1500, 14000) * ramp * 0.22 / 3, 1.0)
add(sub, T_FIN, boom(1.1, 85, 32), 0.62)                                        # impacto de salida
add(fx, T_FIN, sweep(T_FIN, 5.75, 400, 11000, up=False, gain=0.30), 1.0)         # whoosh que baja

M = (arpL + sub + hat * 0.7 + fx + ch)
Rr = (arpR + sub + hat * 0.7 + fx * 0.9 + ch)
st = np.stack([M, Rr], 1)
# fade de cola y limitador suave
fo = np.ones(N); a = int(5.7 * SR); fo[a:] = np.linspace(1, 0, N - a); st *= fo[:, None]
st = np.tanh(st * 1.15) / np.tanh(1.15)
st *= 0.89 / (np.abs(st).max() + 1e-9)                                           # pico ≈ −1 dBFS
out = (st * 32767).astype("<i2")
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print("ok", sys.argv[1], f"{DUR}s, pico {20*np.log10(np.abs(st).max()):.1f} dBFS, rms {20*np.log10(np.sqrt((st**2).mean())):.1f} dB")
