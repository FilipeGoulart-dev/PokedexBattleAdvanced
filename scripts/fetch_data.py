#!/usr/bin/env python3
"""Baixa dados da PokeAPI (151 Pokemon + encontros FireRed/LeafGreen) e sprites animados."""
import json, os, time, concurrent.futures as cf
import requests

ROOT = "/home/user"
RAW = os.path.join(ROOT, "data", "raw")
SPR = os.path.join(ROOT, "assets", "sprites")
CRY = os.path.join(ROOT, "assets", "cries")
for d in (RAW, SPR, CRY):
    os.makedirs(d, exist_ok=True)

S = requests.Session()
S.headers.update({"User-Agent": "pokedex-firered-builder/1.0"})


def get_json(url, dest):
    if os.path.exists(dest):
        with open(dest) as f:
            return json.load(f)
    for attempt in range(4):
        try:
            r = S.get(url, timeout=30)
            if r.status_code == 200:
                data = r.json()
                with open(dest, "w") as f:
                    json.dump(data, f)
                return data
        except Exception as e:
            pass
        time.sleep(1 + attempt)
    print("FAIL", url, flush=True)
    return None


def get_bin(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return True
    for attempt in range(4):
        try:
            r = S.get(url, timeout=40)
            if r.status_code == 200 and len(r.content) > 100:
                with open(dest, "wb") as f:
                    f.write(r.content)
                return True
        except Exception:
            pass
        time.sleep(1 + attempt)
    print("FAIL BIN", url, flush=True)
    return False


def job_pokemon(i):
    p = get_json(f"https://pokeapi.co/api/v2/pokemon/{i}", f"{RAW}/pokemon_{i}.json")
    sp = get_json(f"https://pokeapi.co/api/v2/pokemon-species/{i}", f"{RAW}/species_{i}.json")
    enc = get_json(f"https://pokeapi.co/api/v2/pokemon/{i}/encounters", f"{RAW}/enc_{i}.json")
    get_bin(f"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/{i}.gif", f"{SPR}/{i}.gif")
    get_bin(f"https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/{i}.ogg", f"{CRY}/{i}.ogg")
    return i, bool(p and sp and enc)


print("== pokemon ==", flush=True)
with cf.ThreadPoolExecutor(max_workers=12) as ex:
    res = list(ex.map(job_pokemon, range(1, 152)))
print("ok:", sum(1 for _, b in res if b), "/151", flush=True)

# evolution chains referenced by the 151 species
chain_ids = set()
for i in range(1, 152):
    fp = f"{RAW}/species_{i}.json"
    if os.path.exists(fp):
        sp = json.load(open(fp))
        url = sp.get("evolution_chain", {}).get("url", "")
        if url:
            chain_ids.add(int(url.rstrip("/").split("/")[-1]))
print("chains:", len(chain_ids), flush=True)
with cf.ThreadPoolExecutor(max_workers=12) as ex:
    list(ex.map(lambda c: get_json(f"https://pokeapi.co/api/v2/evolution-chain/{c}", f"{RAW}/chain_{c}.json"), sorted(chain_ids)))

# location areas -> names + parent location
areas = {}
for i in range(1, 152):
    fp = f"{RAW}/enc_{i}.json"
    if not os.path.exists(fp):
        continue
    for e in json.load(open(fp)):
        la = e["location_area"]
        aid = int(la["url"].rstrip("/").split("/")[-1])
        areas[aid] = la["name"]
print("location areas:", len(areas), flush=True)


def job_area(aid):
    return get_json(f"https://pokeapi.co/api/v2/location-area/{aid}", f"{RAW}/area_{aid}.json")


with cf.ThreadPoolExecutor(max_workers=12) as ex:
    list(ex.map(job_area, sorted(areas)))

locs = set()
for aid in areas:
    fp = f"{RAW}/area_{aid}.json"
    if os.path.exists(fp):
        a = json.load(open(fp))
        locs.add(int(a["location"]["url"].rstrip("/").split("/")[-1]))
print("locations:", len(locs), flush=True)
with cf.ThreadPoolExecutor(max_workers=12) as ex:
    list(ex.map(lambda l: get_json(f"https://pokeapi.co/api/v2/location/{l}", f"{RAW}/loc_{l}.json"), sorted(locs)))

# encounter method + condition names (for readable labels)
for slug, url in (("methods", "https://pokeapi.co/api/v2/encounter-method?limit=100"),
                  ("conditions", "https://pokeapi.co/api/v2/encounter-condition-value?limit=200")):
    get_json(url, f"{RAW}/{slug}.json")

print("DONE", flush=True)
