"""Completa criação e golpes das espécies da Pokédex sem substituir os dados de FR/LG.

Uso: python3 scripts/import-national-tools.py /caminho/pokeapi/data/v2/csv
Fonte: https://github.com/PokeAPI/pokeapi/tree/5787c890a4d0650e4c624bf1d17e5e7286b4500c/data/v2/csv
"""
import csv
import json
import sys
from collections import defaultdict
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / 'src/data'
# Uma única versão por espécie, inclusive para as máquinas e os movimentos de ovo.
GAMES = {
    25: 'Scarlet/Violet',
    20: 'Sword/Shield',
    23: 'Brilliant Diamond/Shining Pearl',
    18: 'Ultra Sun/Ultra Moon',
}
GROUPS = {
    'water1': 'water_1', 'water2': 'water_2', 'water3': 'water_3', 'ground': 'field',
    'plant': 'grass', 'humanshape': 'human_like', 'indeterminate': 'amorphous',
    'no-eggs': 'undiscovered',
}
STATS = ['HP', 'Attack', 'Defense', 'Sp. Attack', 'Sp. Defense', 'Speed']
CATEGORIES = {'1': 'Status', '2': 'Físico', '3': 'Especial'}


def rows(root, name):
    with (root / f'{name}.csv').open(encoding='utf-8', newline='') as f:
        yield from csv.DictReader(f)


def write(name, data):
    (DATA / name).write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n',
                             encoding='utf-8')


def run(root):
    dex = json.loads((DATA / 'pokemon.json').read_text(encoding='utf-8'))
    kanto = json.loads((DATA / 'kanto-learnsets.json').read_text(encoding='utf-8'))['species']
    if set(kanto) != set(json.loads((DATA / 'kanto-breeding.json').read_text(encoding='utf-8'))):
        raise ValueError('Os catálogos de criação e golpes de Kanto não coincidem.')
    # Usar os IDs da espécie original, nunca formas alternativas ou um intervalo fixo.
    ids = {p['id'] for p in dex if str(p['id']) not in kanto}
    species = {int(r['id']): r for r in rows(root, 'pokemon_species')}
    groups = {r['id']: GROUPS.get(r['identifier'], r['identifier']) for r in rows(root, 'egg_groups')}
    egg_groups = defaultdict(list)
    for r in rows(root, 'pokemon_egg_groups'):
        egg_groups[int(r['species_id'])].append(groups[r['egg_group_id']])
    efforts = defaultdict(dict)
    for r in rows(root, 'pokemon_stats'):
        if int(r['effort']):
            efforts[int(r['pokemon_id'])][STATS[int(r['stat_id']) - 1]] = int(r['effort'])

    items = {r['id']: r['identifier'].upper() for r in rows(root, 'items')}
    machines = {game: {} for game in GAMES}
    for r in rows(root, 'machines'):
        game = int(r['version_group_id'])
        if game in GAMES:
            machines[game][int(r['move_id'])] = items[r['item_id']]
    moves = {int(r['id']): r for r in rows(root, 'moves')}
    names = {int(r['move_id']): r['name'] for r in rows(root, 'move_names')
             if r['local_language_id'] == '9'}
    types = {r['id']: r['identifier'].title() for r in rows(root, 'types')}
    learned = defaultdict(list)
    for r in rows(root, 'pokemon_moves'):
        pid, game = int(r['pokemon_id']), int(r['version_group_id'])
        if pid in ids and game in GAMES and r['pokemon_move_method_id'] in ('1', '2', '4'):
            learned[pid, game, r['pokemon_move_method_id']].append((int(r['level']), int(r['move_id'])))

    breeding, learnsets, used = {}, {}, set()
    for pid in sorted(ids):
        game = next((v for v in GAMES if learned[pid, v, '1']), None)
        cycles = int(species[pid]['hatch_counter'])
        if not game or not egg_groups[pid] or not cycles or not efforts[pid]:
            raise ValueError(f'Dados incompletos para #{pid}.')
        breeding[pid] = {
            'eggGroups': egg_groups[pid],
            'eggCycles': cycles,
            'eggMoves': [moves[m]['identifier'].upper().replace('-', '_')
                         for _, m in learned[pid, game, '2']],
        }
        level_up = learned[pid, game, '1']
        compatible = {m for _, m in learned[pid, game, '4']}
        if compatible - machines[game].keys():
            raise ValueError(f'Máquina sem registro para #{pid}.')
        machine_ids = [mid for mid in machines[game] if mid in compatible]
        learnsets[pid] = {
            'game': game, 'levelUp': level_up, 'machines': machine_ids, 'evYield': efforts[pid],
        }
        used.update(m for _, m in level_up)
        used.update(machine_ids)

    # Os códigos numéricos evitam repetir nomes em dezenas de milhares de associações.
    move_info = {}
    for mid in sorted(used):
        move = moves[mid]
        move_info[mid] = {
            'name': names[mid], 'type': types[move['type_id']],
            'category': CATEGORIES[move['damage_class_id']], 'power': int(move['power'] or 0),
            'accuracy': int(move['accuracy'] or 0), 'pp': int(move['pp'] or 0),
        }
    write('national-learnsets.json', {
        'games': GAMES, 'moves': move_info, 'machines': machines, 'species': learnsets,
    })
    write('national-breeding.json', breeding)
    print(f'{len(ids)} espécies complementares, {len(used)} golpes de referência.')


if __name__ == '__main__':
    run(Path(sys.argv[1]))
