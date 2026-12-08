#!/usr/bin/env python3
"""Recorta el fondo de las fotos de producto del catálogo para los collages de outfits.

Uso (desde la raíz del repositorio):
  python3 tools/recortar.py              -> recorta las fotos "producto" que aún no tienen recorte y
                                            genera hojas de revisión en /tmp/recortes_*.jpg (fondo rosa)
  python3 tools/recortar.py --quitar N M  -> descarta los recortes con esos números (los que salieron mal)
  python3 tools/recortar.py --normal N M  -> rehace esos recortes con el método normal (útil cuando el fino deja
                                            trozos de fondo, p. ej. fondos degradados); revisa la hoja otra vez

Guarda cut/<id>.webp y en el catálogo "imgCut" (ruta) e "imgCutDe" (la foto de la que sale).
Si cambia la foto de una prenda, el recorte se rehace. Si un recorte sale mal y se descarta,
se apunta "imgCutMal": true para no repetirlo mientras la foto no cambie.
Las prendas blancas o muy claras sobre fondo blanco suelen salir mal: revisa siempre las hojas.
"""
import json, os, sys, subprocess, tempfile
import numpy as np, cv2
from PIL import Image, ImageDraw
from concurrent.futures import ThreadPoolExecutor

CAT = 'data/catalog.json'; OUT = 'cut'; TMP = tempfile.gettempdir()
LIST = os.path.join(TMP, 'recortes.json')

def load(): return json.load(open(CAT))
def save(d): json.dump(d, open(CAT, 'w'), ensure_ascii=False, indent=1)

def cut_one(path, dst):
    im = cv2.imread(path, cv2.IMREAD_COLOR)
    if im is None:
        try: im = cv2.cvtColor(np.array(Image.open(path).convert('RGB')), cv2.COLOR_RGB2BGR)
        except Exception: return 'no se puede leer'
    h, w = im.shape[:2]; s = 900 / max(h, w)
    if s < 1: im = cv2.resize(im, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA); h, w = im.shape[:2]
    lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
    b = np.concatenate([lab[:3].reshape(-1, 3), lab[-3:].reshape(-1, 3), lab[:, :3].reshape(-1, 3), lab[:, -3:].reshape(-1, 3)])
    bg = np.median(b, 0); bd = np.linalg.norm(b - bg, axis=1)
    if np.percentile(bd, 90) > 14: return 'fondo no liso'
    d = np.linalg.norm(lab - bg, axis=2)
    tol = max(6, min(16, np.percentile(bd, 98) * 1.6 + 4))
    cand = (d < tol).astype(np.uint8)
    edges = cv2.dilate(cv2.Canny(cv2.GaussianBlur(im, (3, 3), 0), 20, 60), np.ones((3, 3), np.uint8))
    cand[edges > 0] = 0
    n, lbl = cv2.connectedComponents(cand, connectivity=4)
    border = set(np.unique(np.concatenate([lbl[0], lbl[-1], lbl[:, 0], lbl[:, -1]]))) - {0}
    bgm = np.isin(lbl, list(border)).astype(np.uint8)
    n3, l3, st3, _ = cv2.connectedComponentsWithStats(cand, connectivity=4)
    for i in range(1, n3):  # huecos interiores (asas, tirantes)
        if i in border: continue
        if st3[i, cv2.CC_STAT_AREA] > max(300, 0.0015 * h * w):
            reg = l3 == i
            if d[reg].mean() < tol * 0.55: bgm[reg] = 1
    near = (d < tol * 1.3).astype(np.uint8)
    for _ in range(3): bgm = np.maximum(bgm, cv2.dilate(bgm, np.ones((3, 3), np.uint8)) * near)
    fg = 1 - bgm
    n2, l2, st, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
    if n2 <= 1: return 'vacío'
    keep = np.zeros_like(fg); big = st[1:, cv2.CC_STAT_AREA].max()
    for i in range(1, n2):
        if st[i, cv2.CC_STAT_AREA] >= max(150, big * 0.004): keep[l2 == i] = 1
    frac = keep.mean()
    if frac < 0.03 or frac > 0.93: return 'recorte dudoso'
    a = cv2.GaussianBlur((keep * 255).astype(np.uint8), (3, 3), 0)
    ys, xs = np.where(keep > 0); m = 6
    y0, x0 = max(0, ys.min() - m), max(0, xs.min() - m); y1, x1 = min(h, ys.max() + m + 1), min(w, xs.max() + m + 1)
    rgba = cv2.cvtColor(im, cv2.COLOR_BGR2BGRA); rgba[:, :, 3] = a
    cv2.imwrite(dst, rgba[y0:y1, x0:x1], [cv2.IMWRITE_WEBP_QUALITY, 82])
    return 'ok'

def cut_fine(path, dst, tol=4):
    """recorte fino (por defecto): respeta mejor las prendas blancas o claras; falla con fondos degradados"""
    im = cv2.imread(path, cv2.IMREAD_COLOR)
    if im is None:
        try: im = cv2.cvtColor(np.array(Image.open(path).convert('RGB')), cv2.COLOR_RGB2BGR)
        except Exception: return 'no se puede leer'
    h, w = im.shape[:2]; s = 900 / max(h, w)
    if s < 1: im = cv2.resize(im, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA); h, w = im.shape[:2]
    lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
    b = np.concatenate([lab[:2].reshape(-1, 3), lab[-2:].reshape(-1, 3), lab[:, :2].reshape(-1, 3), lab[:, -2:].reshape(-1, 3)])
    bg = np.median(b, 0); bd = np.linalg.norm(b - bg, axis=1)
    if np.percentile(bd, 90) > 14: return 'fondo no liso'
    dd = np.linalg.norm(lab - bg, axis=2)
    cand = (dd < tol).astype(np.uint8); cand[cv2.Canny(im, 8, 25) > 0] = 0
    n, l, st, _ = cv2.connectedComponentsWithStats(cand, connectivity=4)
    br = set(np.unique(np.concatenate([l[0], l[-1], l[:, 0], l[:, -1]]))) - {0}
    bgm = np.isin(l, list(br)).astype(np.uint8)
    for i in range(1, n):
        if i in br: continue
        if st[i, 4] > max(400, 0.002 * h * w):
            reg = l == i
            if dd[reg].mean() < tol * 0.6: bgm[reg] = 1
    bgm = cv2.morphologyEx(bgm, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    bgm = np.maximum(bgm, cv2.dilate(bgm, np.ones((3, 3), np.uint8)) * (dd < tol * 1.6).astype(np.uint8))
    fg = 1 - bgm
    n2, l2, st2, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
    if n2 <= 1: return 'vacío'
    keep = np.zeros_like(fg); big = st2[1:, 4].max()
    for i in range(1, n2):
        if st2[i, 4] >= big * 0.01: keep[l2 == i] = 1
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    if keep.mean() < 0.03 or keep.mean() > 0.95: return 'recorte dudoso'
    a = cv2.GaussianBlur((keep * 255).astype(np.uint8), (3, 3), 0)
    ys, xs = np.where(keep > 0); y0, y1, x0, x1 = max(0, ys.min() - 6), min(h, ys.max() + 7), max(0, xs.min() - 6), min(w, xs.max() + 7)
    r = cv2.cvtColor(im, cv2.COLOR_BGR2BGRA); r[:, :, 3] = a
    cv2.imwrite(dst, r[y0:y1, x0:x1], [cv2.IMWRITE_WEBP_QUALITY, 82]); return 'ok'

def sync(d):
    """quita recortes que ya no valen (foto cambiada, foto con modelo o prenda borrada)"""
    ids = set()
    for x in d['prendas']:
        ids.add(x['id'])
        if x.get('imgCutDe') and x.get('imgCutDe') != x.get('img'):
            for k in ('imgCut', 'imgCutDe', 'imgCutMal'): x.pop(k, None)
        if x.get('foto') != 'producto': x.pop('imgCut', None)
        if x.get('imgCut') and not os.path.exists(x['imgCut']): x.pop('imgCut', None)
    for f in os.listdir(OUT) if os.path.isdir(OUT) else []:
        if f.endswith('.webp') and f[:-5] not in ids: os.remove(os.path.join(OUT, f))

def sheets(done):
    T, H, cols, per = 150, 185, 8, 48
    for s in range(0, len(done), per):
        sh = Image.new('RGB', (cols * T, 6 * (H + 12)), (235, 120, 170)); dr = ImageDraw.Draw(sh)
        for n, i in enumerate(done[s:s + per]):
            im = Image.open(os.path.join(OUT, i + '.webp')).convert('RGBA'); im.thumbnail((T - 6, H - 4))
            x0 = (n % cols) * T; y0 = (n // cols) * (H + 12); sh.paste(im, (x0 + 3, y0 + 2), im); dr.text((x0 + 2, y0 + H), str(s + n), fill='black')
        p = os.path.join(TMP, f'recortes_{s // per}.jpg'); sh.save(p, quality=82); print('revisa', p)

def main():
    os.makedirs(OUT, exist_ok=True); d = load()
    if len(sys.argv) > 2 and sys.argv[1] == '--quitar':
        lst = json.load(open(LIST)); P = {x['id']: x for x in d['prendas']}
        for n in sys.argv[2:]:
            i = lst[int(n)]; x = P.get(i)
            if not x: continue
            p = os.path.join(OUT, i + '.webp')
            if os.path.exists(p): os.remove(p)
            x.pop('imgCut', None); x['imgCutMal'] = True; x['imgCutDe'] = x.get('img')
            print('descartado', n, i)
        sync(d); save(d); return
    if len(sys.argv) > 2 and sys.argv[1] == '--normal':
        lst = json.load(open(LIST)); P = {x['id']: x for x in d['prendas']}; src = tempfile.mkdtemp(); redo = []
        for n in sys.argv[2:]:
            i = lst[int(n)]; x = P.get(i)
            if not x: continue
            f = os.path.join(src, i); subprocess.run(['curl', '-s', '-L', '-o', f, '-m', '30', x['img']])
            dst = os.path.join(OUT, i + '.webp')
            if cut_one(f, dst) == 'ok': x['imgCut'] = dst; x['imgCutDe'] = x['img']; x.pop('imgCutMal', None); redo.append(i)
        save(d); json.dump(redo, open(LIST, 'w')); sheets(redo); return
    sync(d)
    todo = [x for x in d['prendas'] if x.get('foto') == 'producto' and str(x.get('img', '')).startswith('https')
            and not x.get('imgCut') and not x.get('imgCutMal')]
    src = tempfile.mkdtemp()
    def dl(x):
        f = os.path.join(src, x['id'])
        subprocess.run(['curl', '-s', '-L', '-o', f, '-m', '30', x['img']]); return f
    list(ThreadPoolExecutor(12).map(dl, todo))
    done = []
    for x in todo:
        dst = os.path.join(OUT, x['id'] + '.webp')
        r = cut_fine(os.path.join(src, x['id']), dst)
        if r == 'ok': x['imgCut'] = dst; x['imgCutDe'] = x['img']; done.append(x['id'])
        else: print('sin recorte:', x['id'], '-', r)
    save(d); json.dump(done, open(LIST, 'w'))
    sheets(done)
    print(f'{len(done)} recortes nuevos de {len(todo)} fotos')

if __name__ == '__main__': main()
