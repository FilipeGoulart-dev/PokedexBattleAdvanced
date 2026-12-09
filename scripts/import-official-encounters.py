"""Importa encontros de jogos com cobertura nas regiões I-IX de CSVs PokeAPI.
Uso: python3 scripts/import-official-encounters.py /caminho/pokeapi/data/v2/csv
Valores de slot e condições são mantidos, não somados entre métodos/condições.
"""
import csv, json, sys
from pathlib import Path
root=Path(sys.argv[1])
def rows(name):
    with (root / (name + '.csv')).open(encoding='utf-8', newline='') as f: return list(csv.DictReader(f))
loc={r['id']:r for r in rows('locations') if r['region_id'] in {'1','2','3','4','5','6','7','8','10'}}
areas={r['id']:r for r in rows('location_areas') if r['location_id'] in loc}
names={r['location_id']:r['name'] for r in rows('location_names') if r['local_language_id']=='9'}
area_names={r['location_area_id']:r['name'] for r in rows('location_area_prose') if r['local_language_id']=='9' and r['name']}
slots={r['id']:r for r in rows('encounter_slots')}
methods={r['id']:r['identifier'] for r in rows('encounter_methods')}
conds={r['id']:r['identifier'] for r in rows('encounter_condition_values')}
condition_map={}
for r in rows('encounter_condition_value_map'): condition_map.setdefault(r['encounter_id'],[]).append(conds[r['encounter_condition_value_id']])
pokes={r['id']:r for r in rows('pokemon')}
supported_versions = set(range(1, 19)) | {21, 22, 23, 24, 27, 28, 29, 30, 33, 34, 40, 41}
versions={int(r['id']):r['identifier'] for r in rows('versions') if int(r['id']) in supported_versions}
records=[]
for r in rows('encounters'):
    if r['location_area_id'] not in areas or int(r['version_id']) not in versions: continue
    area=areas[r['location_area_id']]; location=loc[area['location_id']]; mon=pokes[r['pokemon_id']]
    if not mon['species_id'] or int(mon['species_id'])>1025: continue
    slot=slots[r['encounter_slot_id']]
    records.append([int(r['version_id']),int(area['location_id']), int(mon['species_id']),r['pokemon_id'] if r['pokemon_id']!=mon['species_id'] else '', area_names.get(area['id']) or area['identifier'] or '', methods[slot['encounter_method_id']], int(r['min_level']),int(r['max_level']),int(slot['rarity']) if slot['rarity'] else None,condition_map.get(r['id'],[])])
used={str(r[1]) for r in records}
locations={k:[int(v['region_id']),names.get(k) or v['identifier'].replace('-',' ').title(), v['identifier']] for k,v in loc.items() if k in used}
Path('src/data/official-encounters.json').write_text(json.dumps({'source':'PokeAPI / encounter CSVs','versions':versions,'locations':locations,'records':records},ensure_ascii=False,separators=(',',':'))+'\n')
print(len(records),'encontros,',len(locations),'locais')
