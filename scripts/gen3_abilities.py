#!/usr/bin/env python3
"""Reconstroi as habilidades da Geracao 3 (sem hidden abilities) a partir dos dados atuais."""
import json
ROOT="/home/user"
GEN={"generation-iii":3,"generation-iv":4,"generation-v":5,"generation-vi":6,"generation-vii":7,"generation-viii":8,"generation-ix":9}
def gen3(p):
    slots={a["slot"]:(a["ability"]["name"],a["is_hidden"]) for a in p["abilities"]}
    past=[]
    for e in p.get("past_abilities") or []:
        g=GEN.get(e["generation"]["name"],99)
        if g>=3: past.append((g,e["abilities"]))
    past.sort()
    for g,abs_ in past:
        for a in abs_:
            if a["ability"] is None: slots.pop(a["slot"],None)
            else: slots[a["slot"]]=(a["ability"]["name"],a["is_hidden"])
    return [v[0] for k,v in sorted(slots.items()) if not v[1]]
ids=json.load(open(f"{ROOT}/data/dex_ids.json"))
out={str(i):gen3(json.load(open(f"{ROOT}/data/raw/pokemon_{i}.json"))) for i in ids}
json.dump(out,open(f"{ROOT}/data/gen3_abilities.json","w"))
missing=sorted({a for v in out.values() for a in v} - set(__import__("sys").path.insert(0,f"{ROOT}/scripts") or __import__("text_pt").ABILITY_PT))
print("habilidades sem traducao:",missing)
print("exemplos:",{i:out[str(i)] for i in [245,243,249,386,201,206,219,179]})
