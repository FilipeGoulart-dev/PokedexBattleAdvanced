"""Amplia a Pokédex com dados de PokeAPI CSV. Uso: python scripts/import-national-dex.py /caminho/pokeapi/data/v2/csv
Mantém as entradas existentes de Kanto e Coop; dados novos são referência, não disponibilidade no PBA.
Fonte: https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv
"""
import csv, json, sys
from pathlib import Path

root = Path(sys.argv[1])
def rows(name):
    with (root / (name + '.csv')).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))

def english(name, idfield):
    return {int(r[idfield]): r['name'] for r in rows(name) if r['local_language_id'] == '9'}

path = Path('src/data/pokemon.json')
existing = {p['id']: p for p in json.loads(path.read_text()) if p['id'] <= 151 or p.get('special')}
names = english('pokemon_species_names', 'pokemon_species_id')
abilities = english('ability_names', 'ability_id')
types = {int(r['id']): r['identifier'].title() for r in rows('types')}
stats, ptypes, pabilities = {}, {}, {}
for r in rows('pokemon_stats'):
    if int(r['stat_id']) <= 6:
        stats.setdefault(int(r['pokemon_id']), {})[int(r['stat_id'])] = int(r['base_stat'])
for r in rows('pokemon_types'):
    ptypes.setdefault(int(r['pokemon_id']), []).append((int(r['slot']), types[int(r['type_id'])]))
for r in rows('pokemon_abilities'):
    pabilities.setdefault(int(r['pokemon_id']), []).append((int(r['slot']), abilities[int(r['ability_id'])] + (' (Hidden Ability)' if r['is_hidden'] == '1' else '')))
species = {int(r['id']): r for r in rows('pokemon_species')}
Path('src/data/pokemon-gender.json').write_text(json.dumps({i: [int(r['gender_rate']), int(r['has_gender_differences'])] for i, r in species.items() if i <= 1025}, separators=(',', ':')) + '\n')
result = []
for r in rows('pokemon'):
    i = int(r['id'])
    if i > 1025 or r['is_default'] != '1': continue
    if i in existing:
        result.append(existing[i]); continue
    parent = species[i]['evolves_from_species_id']
    children = [str(k) for k, v in species.items() if v['evolves_from_species_id'] == str(i) and k <= 1025]
    evolution = {}
    if parent: evolution['prev'] = [parent, 'Condições variadas']
    if children: evolution['next'] = [[c, 'Condições variadas'] for c in children]
    result.append({'id': i, 'name': names[i], 'types': [x[1] for x in sorted(ptypes[i])],
        'stats': dict(zip(['HP', 'Attack', 'Defense', 'Sp. Attack', 'Sp. Defense', 'Speed'], [stats[i][s] for s in range(1, 7)])),
        'height': f"{int(r['height']) / 10:g} m", 'weight': f"{int(r['weight']) / 10:g} kg",
        'abilities': [x[1] for x in sorted(pabilities[i])], 'evolution': evolution, 'referenceOnly': True})
result.sort(key=lambda p: p['id'])
assert [p['id'] for p in result] == list(range(1, 1026))
path.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')) + '\n')
print('Importados', len(result), 'Pokémon')
