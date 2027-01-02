"""Exploratory, pairwise complete object-level associations. No external dependencies."""
import argparse
import csv
import json
import math
from itertools import groupby
from statistics import median


def rank(values):
    result = [0.] * len(values)
    start = 0
    for _, rows in groupby(sorted(range(len(values)), key=values.__getitem__), key=values.__getitem__):
        ids = list(rows)
        for i in ids:
            result[i] = start + (len(ids) + 1) / 2
        start += len(ids)
    return result


def rho(pairs):
    if len(pairs) < 3:
        return None
    x, y = [rank(list(col)) for col in zip(*pairs)]
    centre = (len(x) + 1) / 2
    xx, yy = [[v - centre for v in col] for col in (x, y)]
    scale = math.sqrt(sum(t*t for t in xx) * sum(t*t for t in yy))
    return sum(a*b for a,b in zip(xx,yy)) / scale if scale else None


def summarize(rows, x, y, block):
    valid = []
    for row in rows:
        try:
            a, b = float(row[x]), float(row[y])
        except (TypeError, ValueError):
            continue
        if math.isfinite(a) and math.isfinite(b):
            valid.append((a, b, row[block].strip()))
    groups = sorted({key for _, _, key in valid})
    pairs = [(a,b) for a,b,_ in valid]
    result = dict(x=x, y=y, n=len(valid), excluded=len(rows)-len(valid), blocks=len(groups),
                  spearman=rho(pairs), medians=[median(c) for c in zip(*pairs)] or None)
    if 3 <= len(groups) <= 80:
        subs = [rho([(a,b) for a,b,g in valid if g != omit]) for omit in groups]
        usable = [s for s in subs if s is not None]
        result['leave_one_block_out'] = dict(valid=len(usable), total=len(groups),
            span=[min(usable), max(usable)] if usable else None)
    else:
        result['leave_one_block_out'] = 'Requires 3 to 80 independent blocks. Review sampling design.'
    return result


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('csv')
    for arg in ('id','block','x'):
        p.add_argument('--'+arg, required=True)
    p.add_argument('--y', required=True, nargs='+')
    args = p.parse_args()
    with open(args.csv, encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f)
        cols = reader.fieldnames or []
        if len(cols)!=len(set(cols)) or not {args.id,args.block,args.x,*args.y}.issubset(cols):
            p.error('Missing or duplicate field names')
        rows = []
        seen = set()
        for row in reader:
            key = (row[args.id] or '').strip()
            if not key or key in seen or not (row[args.block] or '').strip():
                p.error('Use one row per object with unique IDs and a nonempty block')
            seen.add(key)
            if len(seen)>200000:
                p.error('Aggregate or stratify by block before screening more than 200000 objects')
            rows.append(row)
    if not rows:
        p.error('No objects')
    print(json.dumps(dict(scope='exploratory only, no inference or causality',
        tests=[summarize(rows, args.x, y, args.block) for y in args.y]), allow_nan=False))


if __name__ == '__main__':
    main()
