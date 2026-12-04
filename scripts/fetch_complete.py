#!/usr/bin/env python3
"""Varre TODAS as location-areas de Kanto/Sevii para nao perder nenhum encontro do FireRed."""
import json, os, time, concurrent.futures as cf, requests
ROOT="/home/user"; RAW=f"{ROOT}/data/raw"
S=requests.Session()
def gj(url,dest):
    if os.path.exists(dest): return json.load(open(dest))
    for a in range(4):
        try:
            r=S.get(url,timeout=30)
            if r.status_code==200:
                d=r.json(); json.dump(d,open(dest,"w")); return d
        except Exception: pass
        time.sleep(1+a)
    print("FAIL",url,flush=True); return None
def gb(url,dest):
    if os.path.exists(dest) and os.path.getsize(dest)>0: return
    for a in range(3):
        try:
            r=S.get(url,timeout=40)
            if r.status_code==200 and len(r.content)>100: open(dest,"wb").write(r.content); return
        except Exception: pass
        time.sleep(1+a)
    print("FAILBIN",url,flush=True)

lst=gj("https://pokeapi.co/api/v2/location?limit=1200", f"{RAW}/all_locations.json")
locs=[int(x["url"].rstrip("/").split("/")[-1]) for x in lst["results"]]
print("locations totais:",len(locs),flush=True)
with cf.ThreadPoolExecutor(max_workers=14) as ex:
    data=list(ex.map(lambda i: gj(f"https://pokeapi.co/api/v2/location/{i}", f"{RAW}/loc_{i}.json"), locs))
kanto=[l for l in data if l and (l.get("region") or {}).get("name")=="kanto"]
print("locations em Kanto/Sevii:",len(kanto),flush=True)
areas={}
for l in kanto:
    for a in l["areas"]:
        areas[int(a["url"].rstrip("/").split("/")[-1])]=a["name"]
print("areas:",len(areas),flush=True)
with cf.ThreadPoolExecutor(max_workers=14) as ex:
    ad=list(ex.map(lambda i: gj(f"https://pokeapi.co/api/v2/location-area/{i}", f"{RAW}/area_{i}.json"), sorted(areas)))
found={}
for a in ad:
    if not a: continue
    for pe in a.get("pokemon_encounters",[]):
        for vd in pe["version_details"]:
            if vd["version"]["name"]!="firered": continue
            sid=int(pe["pokemon"]["url"].rstrip("/").split("/")[-1])
            found.setdefault(sid,set()).add(a["name"])
print("especies com encontro FR:",len(found),flush=True)
dex=set(json.load(open(f"{ROOT}/data/dex_ids.json")))
new=sorted(set(found)-dex)
print("NOVAS especies:",new,flush=True)
def job(i):
    gj(f"https://pokeapi.co/api/v2/pokemon/{i}",f"{RAW}/pokemon_{i}.json")
    gj(f"https://pokeapi.co/api/v2/pokemon-species/{i}",f"{RAW}/species_{i}.json")
    gj(f"https://pokeapi.co/api/v2/pokemon/{i}/encounters",f"{RAW}/enc_{i}.json")
    gb(f"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/{i}.gif",f"{ROOT}/assets/sprites/{i}.gif")
    gb(f"https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/{i}.ogg",f"{ROOT}/assets/cries/{i}.ogg")
if new:
    with cf.ThreadPoolExecutor(max_workers=10) as ex: list(ex.map(job,new))
allids=sorted(dex|set(new))
json.dump(allids,open(f"{ROOT}/data/dex_ids.json","w"))
json.dump({str(k):sorted(v) for k,v in found.items()},open(f"{ROOT}/data/fr_area_index.json","w"))
print("total dex:",len(allids),flush=True)
