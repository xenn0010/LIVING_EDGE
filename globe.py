#!/usr/bin/env python3
# ASCII Rotating Globe (grid + shading)
# No deps. Ctrl+C to stop.

import math, os, sys, time

W, H = 80, 40                  # frame size (columns, rows)
R = 0.95                       # globe radius in NDC
ZCAM = 3.0                     # camera distance
FPS = 30
CHARS = " .'`^,:;Il!i><~+_-?][}{1)(|\\/*tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"
# or shorter ramp: " .:-=+*#%@"

def clear():
    sys.stdout.write("\x1b[2J\x1b[H")

def frame(a, b):
    # a,b = rotation angles (radians) around Y and X
    out = []
    lx, ly, lz = 0.3, 0.2, 1.0               # light direction
    L = (lx*lx + ly*ly + lz*lz) ** 0.5
    lx, ly, lz = lx/L, ly/L, lz/L

    for j in range(H):
        row = []
        # map row to y in [-1,1]
        y = (1 - 2*j/(H-1))
        for i in range(W):
            # map col to x in [-1,1] with aspect correction
            x = (2*i/(W-1) - 1) * (W/H)
            d2 = x*x + y*y
            if d2 > R*R:
                row.append(' ')
                continue

            # project screen point (x,y) on sphere (orthographic)
            z = (R*R - d2) ** 0.5

            # rotate sphere point by b (x-axis) then a (y-axis)
            X, Y, Z = x, y, z
            # rotate around X by b
            Y, Z = Y*math.cos(b) - Z*math.sin(b), Y*math.sin(b) + Z*math.cos(b)
            # rotate around Y by a
            X, Z = X*math.cos(a) + Z*math.sin(a), -X*math.sin(a) + Z*math.cos(a)

            # shading
            ndotl = max(0.0, X*lx + Y*ly + Z*lz)
            shade = CHARS[int(ndotl * (len(CHARS)-1))]

            # draw latitude/longitude grid lines
            # compute lat/lon from rotated point on unit sphere
            r = (X*X+Y*Y+Z*Z) ** 0.5
            if r > 0:
                lat = math.asin(Y/r)                       # [-pi/2, pi/2]
                lon = math.atan2(X, Z)                     # [-pi, pi]
                # snap every N degrees
                lat_step = math.radians(15)
                lon_step = math.radians(15)
                on_lat = abs((lat % lat_step) - lat_step/2) < 0.015
                on_lon = abs((lon % lon_step) - lon_step/2) < 0.015
                if on_lat or on_lon:
                    # brighten grid line
                    shade = CHARS[min(len(CHARS)-1, int(ndotl*(len(CHARS)-1)) + 6)]

            row.append(shade)
        out.append(''.join(row))
    return '\n'.join(out)

def main():
    clear()
    t0 = time.time()
    try:
        while True:
            t = time.time() - t0
            a = t * 0.8                         # yaw
            b = math.sin(t*0.6)*0.3             # gentle pitch wobble
            sys.stdout.write("\x1b[H")          # cursor home
            sys.stdout.write(frame(a, b))
            sys.stdout.flush()
            time.sleep(1/FPS)
    except KeyboardInterrupt:
        sys.stdout.write("\x1b[0m\n")

if __name__ == "__main__":
    # try to make the terminal the right size (best-effort; ignore errors)
    try:
        os.system(f"printf '\\e[8;{H};{W}t' >/dev/null 2>&1")
    except:
        pass
    main()
