#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Monta o data.js da Pokedex FireRed a partir dos dados brutos da PokeAPI."""
import json, os, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from locations import GROUPS, AREA_LABELS
from text_pt import (TYPE_PT, STAT_PT, ABILITY_PT, GENUS_PT, DESC, METHOD_PT,
                     ITEM_PT, OBTAIN_NOTES, EVO_ITEM_WHERE)

ROOT = "/home/user"
RAW = f"{ROOT}/data/raw"
J = lambda p: json.load(open(p))

DEX_IDS = J(f"{ROOT}/data/dex_ids.json")
SPRITE_IDS = J(f"{ROOT}/data/sprite_ids.json")
GEN3_AB = {int(k): v for k, v in J(f"{ROOT}/data/gen3_abilities.json").items()}
GEN_NUM = {"generation-iii": 3, "generation-iv": 4, "generation-v": 5, "generation-vi": 6,
           "generation-vii": 7, "generation-viii": 8, "generation-ix": 9}

PRETTY = {"nidoran-f": "Nidoran♀", "nidoran-m": "Nidoran♂", "mr-mime": "Mr. Mime",
          "farfetchd": "Farfetch'd", "ho-oh": "Ho-Oh", "porygon-z": "Porygon-Z",
          "deoxys-normal": "Deoxys", "mime-jr": "Mime Jr."}


def pretty(slug):
    if slug in PRETTY:
        return PRETTY[slug]
    return " ".join(w.capitalize() for w in slug.split("-"))



PROGRESS = """pallet-town route-1 viridian-city route-22 route-2 viridian-forest digletts-cave pewter-city
route-3 mt-moon route-4 cerulean-city route-24 route-25 route-5 route-6 vermilion-city ss-anne route-11
route-9 route-10 rock-tunnel power-plant lavender-town pokemon-tower route-8 saffron-city route-7
celadon-city route-16 route-17 route-18 route-12 route-13 route-14 route-15 fuchsia-city safari-zone
route-19 route-20 seafoam-islands cinnabar-island pokemon-mansion route-21 one-island treasure-beach
kindle-road mt-ember two-island cape-brink three-island bond-bridge berry-forest route-23 victory-road
indigo-plateau cerulean-cave four-island icefall-cave five-island five-isle-meadow memorial-pillar
lost-cave resort-gorgeous water-labyrinth six-island water-path ruin-valley dotted-hole green-path
outcast-island altering-cave pattern-bush seven-island trainer-tower canyon-entrance sevault-canyon
tanoby-ruins navel-rock birth-island""".split()
RANK = {g: i for i, g in enumerate(PROGRESS)}

AREA2GROUP = {}
for g in GROUPS:
    for a in g["areas"]:
        AREA2GROUP[a] = g["id"]

# ---------------------------------------------------------------- encontros
SKIP_METHODS = {"colosseum-bonus-disc-jpn"}
enc_by_poke = collections.defaultdict(list)
seen = set()
for i in DEX_IDS:
    fp = f"{RAW}/enc_{i}.json"
    if not os.path.exists(fp):
        continue
    for e in J(fp):
        aid = int(e["location_area"]["url"].rstrip("/").split("/")[-1])
        gid = AREA2GROUP.get(aid)
        if gid is None:
            continue
        for vd in e["version_details"]:
            if vd["version"]["name"] != "firered":
                continue
            for d in vd["encounter_details"]:
                m = d["method"]["name"]
                if m in SKIP_METHODS:
                    continue
                key = (i, aid, m, d["min_level"], d["max_level"], d["chance"])
                if key in seen:
                    continue
                seen.add(key)
                enc_by_poke[i].append(dict(loc=gid, area=AREA_LABELS.get(aid, "Área"),
                                           method=m, min=d["min_level"], max=d["max_level"],
                                           chance=d["chance"],
                                           cond=[c["name"] for c in d["condition_values"]]))

# Unown nas Tanoby Chambers: o enigma da Tanoby Key (Sevault Canyon) precisa ser resolvido antes
for e in enc_by_poke[201]:
    e["cond"] = ["tanoby-key"]

# exclusivos: presente no FR mas nao no LG (e vice-versa), considerando encontros selvagens
fr_set, lg_set = set(), set()
for i in DEX_IDS:
    fp = f"{RAW}/enc_{i}.json"
    if not os.path.exists(fp):
        continue
    for e in J(fp):
        for vd in e["version_details"]:
            for d in vd["encounter_details"]:
                if d["method"]["name"] in SKIP_METHODS:
                    continue
                if vd["version"]["name"] == "firered":
                    fr_set.add(i)
                if vd["version"]["name"] == "leafgreen":
                    lg_set.add(i)
FR_EXCL = fr_set - lg_set
LG_EXCL_BASE = {27, 37, 69, 79, 120, 126, 127}          # especies-base exclusivas do LeafGreen
LG_EXCL = LG_EXCL_BASE | {28, 38, 70, 71, 80, 121}      # + evolucoes

def node_species(n):
    return int(n["species"]["url"].rstrip("/").split("/")[-1])


# ---------------------------------------------------------------- cadeias evolutivas
CHAINS = {}
for fn in os.listdir(RAW):
    if fn.startswith("chain_"):
        c = J(f"{RAW}/" + fn)
        CHAINS[c["id"]] = c["chain"]

SPECIES_CHAIN = {}
for cid, ch in CHAINS.items():
    def reg(n):
        SPECIES_CHAIN[node_species(n)] = cid
        for e in n["evolves_to"]:
            reg(e)
    reg(ch)

BABY_EGG = {172, 173, 174, 236, 238, 239, 240}   # bebes obtidos por ovo (Day Care da Four Island)
NOT_IN_FR = {196, 197}                           # Espeon/Umbreon: FRLG nao tem relogio


def evo_label(d):
    """Rotulo PT do metodo de evolucao valido na Geracao 3."""
    t = d["trigger"]["name"]
    if t == "level-up":
        if d.get("min_happiness"):
            base = "Amizade alta"
            if d.get("time_of_day"):
                return "Amizade de dia/noite — não dá no FireRed (sem relógio)"
            return base + " (subir de nível)"
        if d.get("min_level"):
            s = f"Nível {d['min_level']}"
        else:
            s = "Subir de nível"
        if d.get("relative_physical_stats") is not None:
            r = d["relative_physical_stats"]
            s += {1: " (Ataque > Defesa)", 0: " (Ataque = Defesa)", -1: " (Ataque < Defesa)"}.get(r, "")
        if d.get("known_move"):
            s += " sabendo " + pretty(d["known_move"]["name"])
        return s
    if t == "trade":
        if d.get("held_item"):
            it = d["held_item"]["name"]
            return f"Troca segurando {ITEM_PT.get(it, pretty(it))}"
        return "Troca (link cable)"
    if t == "use-item" and d.get("item"):
        it = d["item"]["name"]
        return f"Usar {ITEM_PT.get(it, pretty(it))}"
    return "Método de gerações mais novas — não vale no FireRed"


def build_chain(n):
    sid = node_species(n)
    if sid > 251:
        return None
    out = dict(id=sid, name=pretty(n["species"]["name"]), next=[])
    for e in n["evolves_to"]:
        sid2 = node_species(e)
        if sid2 > 251:
            continue
        details = e["evolution_details"]
        lab = None
        for d in details:
            cand = evo_label(d)
            if sid2 > 151 and d.get("min_happiness"):
                cand += " — só depois da National Dex"
            if "não" not in cand.lower() or lab is None:
                lab = cand
            if "não" not in cand.lower():
                break
        child = build_chain(e)
        if child:
            child["how"] = lab or "Evolução"
            item = None
            for d in details:
                if d.get("item"):
                    item = d["item"]["name"]
                elif d.get("held_item"):
                    item = d["held_item"]["name"]
            if item and item in EVO_ITEM_WHERE:
                child["where"] = EVO_ITEM_WHERE[item]
            out["next"].append(child)
    return out


def flat_chain(n, acc=None):
    acc = acc if acc is not None else []
    acc.append(node_species(n))
    for e in n["evolves_to"]:
        flat_chain(e, acc)
    return acc


# quem e obtivel por evolucao/ovo a partir do que existe no FireRed
obtainable = set(DEX_IDS)
frontier = list(DEX_IDS)
while frontier:
    nxt = []
    for i in frontier:
        cid = SPECIES_CHAIN.get(i)
        if not cid or cid not in CHAINS:
            continue

        def walk(n):
            if node_species(n) == i:
                for e in n["evolves_to"]:
                    s2 = node_species(n if False else e)
                    if s2 > 251 or s2 in NOT_IN_FR:
                        continue
                    ok = False
                    for d in e["evolution_details"]:
                        t = d["trigger"]["name"]
                        if t == "level-up" and not d.get("time_of_day"):
                            ok = True
                        if t == "trade":
                            ok = True
                        if t == "use-item" and d.get("item") and d["item"]["name"] in EVO_ITEM_WHERE:
                            ok = True
                    if ok and s2 not in obtainable:
                        obtainable.add(s2)
                        nxt.append(s2)
            for e in n["evolves_to"]:
                walk(e)
        walk(CHAINS[cid])
    frontier = nxt
SPECIES_CHAIN.update({s: SPECIES_CHAIN.get(s) for s in obtainable})
# bebes por ovo
for b in BABY_EGG:
    obtainable.add(b)

# ---------------------------------------------------------------- pokemon
POKE = []
NAMES = {}
for i in sorted(set(DEX_IDS) | set(SPRITE_IDS)):
    fp = f"{RAW}/pokemon_{i}.json"
    if os.path.exists(fp):
        NAMES[i] = pretty(J(fp)["name"])
    else:
        NAMES[i] = f"#{i}"

for i in DEX_IDS:
    p = J(f"{RAW}/pokemon_{i}.json")
    sp = J(f"{RAW}/species_{i}.json")
    types = [t["type"]["name"] for t in sorted(p["types"], key=lambda t: t["slot"])]
    stats = {s["stat"]["name"]: s["base_stat"] for s in p["stats"]}
    genus_en = next((g["genus"] for g in sp["genera"] if g["language"]["name"] == "en"), "")
    encs = sorted(enc_by_poke[i], key=lambda e: (RANK.get(e["loc"], 99), e["area"], -e["chance"]))
    locs = sorted({e["loc"] for e in encs}, key=lambda g: RANK.get(g, 99))
    wild = [e for e in encs if e["method"] in ("walk", "surf", "old-rod", "good-rod", "super-rod", "rock-smash", "pokeflute")]
    flags = []
    if i in (1, 4, 7):
        flags.append("inicial")
    if sp.get("is_legendary"):
        flags.append("lendário")
    if sp.get("is_mythical"):
        flags.append("mítico")
    if i in FR_EXCL:
        flags.append("exclusivo FireRed")
    if i in LG_EXCL:
        flags.append("exclusivo LeafGreen")
    if any(e["method"] == "npc-trade" for e in encs):
        flags.append("troca")
    if any(e["method"] == "gift" for e in encs):
        flags.append("presente/prêmio")
    if any(e["method"] == "static" for e in encs):
        flags.append("encontro fixo")
    POST = {g["id"] for g in GROUPS if g.get("stage") == "pos"} | {"cerulean-cave", "roaming-kanto"}
    EVENT = {"altering-cave", "navel-rock", "birth-island"}
    if locs and all(l in EVENT for l in locs):
        flags.append("evento")
    elif i > 151 or (locs and all(l in POST for l in locs)):
        flags.append("pós-jogo")
    if 151 < i <= 251:
        flags.append("Johto")
    elif i > 251:
        flags.append("Hoenn")
    if i in (243, 244, 245):
        flags.append("andarilho")
    obtain = []
    if i in OBTAIN_NOTES:
        obtain.append(OBTAIN_NOTES[i])
    if i in LG_EXCL:
        obtain.append("Exclusivo do LeafGreen: no FireRed só chega por troca com outro cartucho.")
    if not wild:
        # de onde vem, se nao e selvagem
        cid = SPECIES_CHAIN.get(i)
        prev = []
        if cid in CHAINS:
            def find_prev(n):
                for e in n["evolves_to"]:
                    if node_species(e) == i:
                        pid = node_species(n)
                        lab = None
                        for d in e["evolution_details"]:
                            lab = evo_label(d)
                            if i > 151 and d.get("min_happiness"):
                                lab += " — só depois da National Dex"
                            break
                        it = None
                        for d in e["evolution_details"]:
                            if d.get("item"):
                                it = d["item"]["name"]
                            elif d.get("held_item"):
                                it = d["held_item"]["name"]
                        prev.append((pid, lab, it))
                    find_prev(e)
            find_prev(CHAINS[cid])
        for pid, lab, it in prev:
            txt = f"Evolui de {NAMES.get(pid, pid)}: {lab}."
            if it and it in EVO_ITEM_WHERE:
                txt += f" Onde achar o item: {EVO_ITEM_WHERE[it]}."
            obtain.append(txt)
        if not encs and not prev and i != 151:
            obtain.append("Não é encontrado selvagem no FireRed: obtenha por evolução, ovo ou troca.")
    ab = []
    for a in GEN3_AB.get(i, []):
        nm, ef = ABILITY_PT.get(a, (pretty(a), ""))
        ab.append(dict(name=nm, effect=ef))
    POKE.append(dict(
        id=i, name=NAMES[i], genus=GENUS_PT.get(genus_en, genus_en.replace(" Pokémon", "")),
        desc=DESC.get(i, ""), types=types, height=round(p["height"] / 10, 1),
        weight=round(p["weight"] / 10, 1), abilities=ab, stats=stats,
        total=sum(stats.values()), flags=flags, enc=encs, locs=locs, obtain=obtain,
        chain=build_chain(CHAINS[SPECIES_CHAIN[i]]) if SPECIES_CHAIN.get(i) in CHAINS else None,
        genus_en=genus_en,
    ))

# ---------------------------------------------------------------- locais
LOC = []
by_loc = collections.defaultdict(list)
for pk in POKE:
    for e in pk["enc"]:
        if pk["id"] not in by_loc[e["loc"]]:
            by_loc[e["loc"]].append(pk["id"])
for g in GROUPS:
    LOC.append(dict(id=g["id"], name=g["name"], pt=g["pt"], kind=g["kind"], region=g["region"],
                    x=g["x"], y=g["y"], note=g["note"], stage=g.get("stage", "main"),
                    areas=[dict(id=a, label=AREA_LABELS.get(a, "Área")) for a in g["areas"]], rank=RANK.get(g["id"], 99),
                    pokemon=sorted(by_loc[g["id"]])))

# ---------------------------------------------------------------- tabela de tipos (Gen 3)
CHART = {
 "normal": {"rock": .5, "ghost": 0, "steel": .5},
 "fire": {"fire": .5, "water": .5, "grass": 2, "ice": 2, "bug": 2, "rock": .5, "dragon": .5, "steel": 2},
 "water": {"fire": 2, "water": .5, "grass": .5, "ground": 2, "rock": 2, "dragon": .5},
 "electric": {"water": 2, "electric": .5, "grass": .5, "ground": 0, "flying": 2, "dragon": .5},
 "grass": {"fire": .5, "water": 2, "grass": .5, "poison": .5, "ground": 2, "flying": .5, "bug": .5, "rock": 2, "dragon": .5, "steel": .5},
 "ice": {"fire": .5, "water": .5, "grass": 2, "ice": .5, "ground": 2, "flying": 2, "dragon": 2, "steel": .5},
 "fighting": {"normal": 2, "ice": 2, "poison": .5, "flying": .5, "psychic": .5, "bug": .5, "rock": 2, "ghost": 0, "dark": 2, "steel": 2},
 "poison": {"grass": 2, "poison": .5, "ground": .5, "rock": .5, "ghost": .5, "steel": 0},
 "ground": {"fire": 2, "electric": 2, "grass": .5, "poison": 2, "flying": 0, "bug": .5, "rock": 2, "steel": 2},
 "flying": {"electric": .5, "grass": 2, "fighting": 2, "bug": 2, "rock": .5, "steel": .5},
 "psychic": {"fighting": 2, "poison": 2, "psychic": .5, "dark": 0, "steel": .5},
 "bug": {"fire": .5, "grass": 2, "fighting": .5, "poison": .5, "flying": .5, "psychic": 2, "ghost": .5, "dark": 2, "steel": .5},
 "rock": {"fire": 2, "ice": 2, "fighting": .5, "ground": .5, "flying": 2, "bug": 2, "steel": .5},
 "ghost": {"normal": 0, "psychic": 2, "ghost": 2, "dark": .5, "steel": .5},
 "dragon": {"dragon": 2, "steel": .5},
 "dark": {"fighting": .5, "psychic": 2, "ghost": 2, "dark": .5, "steel": .5},
 "steel": {"fire": .5, "water": .5, "electric": .5, "ice": 2, "rock": 2, "steel": .5},
}

DATA = dict(
    meta=dict(game="Pokémon FireRed", total=len(POKE), kanto=151, extra=len(POKE) - 151,
              locations=len(LOC), source="PokeAPI (encontros da versão firered)"),
    pokemon=POKE, locations=LOC,
    typePt=TYPE_PT, statPt=STAT_PT, methodPt=METHOD_PT, chart=CHART,
    names={str(k): v for k, v in NAMES.items()},
    obtainable=sorted(obtainable), spriteIds=SPRITE_IDS,
    lgExcl=sorted(LG_EXCL), frExcl=sorted(FR_EXCL),
)

os.makedirs(f"{ROOT}/pokedex-firered", exist_ok=True)
with open(f"{ROOT}/pokedex-firered/data.js", "w") as f:
    f.write("window.POKEDEX = ")
    json.dump(DATA, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")

print("pokemon:", len(POKE), "| locais:", len(LOC), "| com encontro:", sum(1 for p in POKE if p["enc"]))
print("sem encontro:", [p["id"] for p in POKE if not p["enc"]])
print("obtiveis (evol/ovo):", sorted(obtainable - set(DEX_IDS)))
print("data.js:", round(os.path.getsize(f'{ROOT}/pokedex-firered/data.js') / 1024), "KB")
