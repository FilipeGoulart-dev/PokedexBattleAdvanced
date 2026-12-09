"""Importa formas regionais, Mega e Gigantamax dos CSVs de PokeAPI.
Uso: python3 scripts/import-forms.py /caminho/pokeapi/data/v2/csv
"""
import csv, json, re, sys
from pathlib import Path
root = Path(sys.argv[1])
with (root / 'pokemon.csv').open(encoding='utf8', newline='') as file:
    rows = list(csv.DictReader(file))
forms = {}
for row in rows:
    name = row['identifier']
    species = int(row['species_id']) if row['species_id'] else 0
    if row['is_default'] != '0' or not 1 <= species <= 1025:
        continue
    suffix = re.search(r'-(alola|galar|hisui|paldea)(?:-(standard|zen|combat-breed|blaze-breed|aqua-breed))?$', name)
    mega = re.search(r'-(?:male-|female-|original-|curly-|droopy-|stretchy-)?mega(?:-([xyz]))?$', name)
    gmax = re.search(r'(?:-(single-strike|rapid-strike|amped|low-key))?-gmax$', name)
    if suffix:
        label = {'alola': 'Alola', 'galar': 'Galar', 'hisui': 'Hisui', 'paldea': 'Paldea'}[suffix[1]]
        details = {'standard': 'Padrão', 'zen': 'Zen', 'combat-breed': 'Raça de Combate', 'blaze-breed': 'Raça Ardente', 'aqua-breed': 'Raça Aquática'}
        if suffix[2]: label += ' · ' + details[suffix[2]]
        kind = 'regional'
    elif mega:
        label = 'Mega' + (' ' + mega[1].upper() if mega[1] else '')
        for marker, desc in [('male-mega', 'Macho'), ('female-mega', 'Fêmea'), ('original-mega', 'Original'), ('curly-mega', 'Curvada'), ('droopy-mega', 'Caída'), ('stretchy-mega', 'Alongada')]:
            if '-' + marker in name: label += ' · ' + desc
        kind = 'mega'
    elif gmax:
        label = 'Gigantamax'
        details = {'single-strike': 'Golpe Decisivo', 'rapid-strike': 'Golpe Fluido', 'amped': 'Aguda', 'low-key': 'Grave'}
        if gmax[1]: label += ' · ' + details[gmax[1]]
        kind = 'gmax'
    else:
        continue
    item = {'id': int(row['id']), 'label': label, 'kind': kind}
    if '-male-mega' in name: item['gender'] = 'M'
    if '-female-mega' in name: item['gender'] = 'F'
    forms.setdefault(species, []).append(item)
Path('src/data/pokemon-forms.json').write_text(json.dumps(forms, ensure_ascii=False, separators=(',', ':')) + '\n')
print('Formas:', sum(map(len, forms.values())))
