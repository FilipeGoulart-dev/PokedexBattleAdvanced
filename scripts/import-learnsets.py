"""Importa golpes por nível, MT/MO e rendimento de EVs da Geração III (FireRed/LeafGreen).

Fonte: pret/pokefirered. Requer Python 3 e `gh` autenticado. Gera src/data/kanto-learnsets.json,
restrito aos 151 Pokémon de Kanto (a linha Coop de Gible não existe em FR/LG).

Uso:
  python3 scripts/import-learnsets.py            # baixa os arquivos com `gh api`
  python3 scripts/import-learnsets.py /tmp/pfr   # usa arquivos .h já baixados nesta pasta
"""
import json, re, subprocess, sys
from pathlib import Path

REPO = 'pret/pokefirered'
FILES = {
    'level': 'src/data/pokemon/level_up_learnsets.h',
    'pointers': 'src/data/pokemon/level_up_learnset_pointers.h',
    'tmhm': 'src/data/pokemon/tmhm_learnsets.h',
    'moves': 'src/data/battle_moves.h',
    'species': 'src/data/pokemon/species_info.h',
}
SPECIAL_KEYS = {29: 'NIDORAN_F', 32: 'NIDORAN_M', 83: 'FARFETCHD', 122: 'MR_MIME'}
# Geração III: a categoria depende apenas do tipo do golpe.
PHYSICAL = {'Normal', 'Fighting', 'Flying', 'Ground', 'Rock', 'Bug', 'Ghost', 'Poison', 'Steel'}
EV_FIELDS = [('HP', 'HP'), ('Attack', 'Attack'), ('Defense', 'Defense'),
             ('Sp. Attack', 'SpAttack'), ('Sp. Defense', 'SpDefense'), ('Speed', 'Speed')]


def source(name, local_dir=None):
    path = FILES[name]
    if local_dir:
        return (Path(local_dir) / Path(path).name).read_text()
    return subprocess.check_output(
        ['gh', 'api', f'repos/{REPO}/contents/{path}', '-H', 'Accept: application/vnd.github.raw+json']
    ).decode()


def move_id(constant):
    """MOVE_DOUBLE_SLAP -> doubleslap (mesma normalização usada para cruzar com o catálogo)."""
    return constant.replace('MOVE_', '').replace('_', '').lower()


def move_name(constant):
    return ' '.join(part.capitalize() for part in constant.replace('MOVE_', '').split('_'))


def run(local_dir=None):
    pokemon = json.loads(Path('src/data/pokemon.json').read_text())
    kanto = [p for p in pokemon if not p.get('special') and p['id'] <= 151]

    level_src = source('level', local_dir)
    pointers = source('pointers', local_dir)
    tmhm_src = source('tmhm', local_dir)
    moves_src = source('moves', local_dir)
    species_src = source('species', local_dir)

    learnset_blocks = {
        m.group(1): re.findall(r'LEVEL_UP_MOVE\(\s*(\d+),\s*(MOVE_\w+)\)', m.group(2))
        for m in re.finditer(r'static const u16 (s\w+LevelUpLearnset)\[\] = \{(.*?)\};', level_src, re.S)
    }
    pointer_map = dict(re.findall(r'\[SPECIES_(\w+)\]\s*=\s*(s\w+LevelUpLearnset)', pointers))

    used_moves = set()
    species = {}
    for p in kanto:
        key = SPECIAL_KEYS.get(p['id'], re.sub('[^A-Z0-9]', '', p['name'].upper()))
        level = [[int(lvl), move_id(mv)] for lvl, mv in learnset_blocks[pointer_map[key]]]
        tm_block = re.search(r'\[SPECIES_' + key + r'\]\s*=\s*TMHM_LEARNSET\((.*?)\),\s*\n', tmhm_src, re.S)
        if not tm_block:
            raise ValueError(f'MT/MO ausente: {key}')
        machines = []
        for kind, number, mv in re.findall(r'TMHM\((TM|HM)(\d{2})_(\w+)\)', tm_block.group(1)):
            machines.append([f'{kind}{number}', move_id('MOVE_' + mv)])
        info = re.search(r'\[SPECIES_' + key + r'\]\s*=\s*\{(.*?)\n    \}', species_src, re.S)
        if not info:
            raise ValueError(f'Espécie ausente: {key}')
        ev_yield = {
            label: int(re.search(r'\.evYield_' + field + r'\s*=\s*(\d+)', info.group(1)).group(1))
            for label, field in EV_FIELDS
        }
        species[str(p['id'])] = {
            'levelUp': level,
            'machines': machines,
            'evYield': {k: v for k, v in ev_yield.items() if v},
        }
        used_moves.update(mv for _, mv in level)
        used_moves.update(mv for _, mv in machines)

    moves = {}
    for m in re.finditer(r'\[(MOVE_\w+)\]\s*=\s*\{(.*?)\n    \}', moves_src, re.S):
        mid = move_id(m.group(1))
        if mid not in used_moves:
            continue
        body = m.group(2)
        get = lambda field: re.search(r'\.' + field + r'\s*=\s*(\w+)', body).group(1)
        move_type = get('type').replace('TYPE_', '').title()
        if move_type == 'Mystery':
            move_type = 'Normal'
        power = int(get('power'))
        moves[mid] = {
            'name': move_name(m.group(1)),
            'type': move_type,
            'power': power,
            'accuracy': int(get('accuracy')),
            'pp': int(get('pp')),
            'category': 'Status' if power == 0 else ('Físico' if move_type in PHYSICAL else 'Especial'),
        }
    missing = used_moves - set(moves)
    if missing:
        raise ValueError(f'Golpes sem dados: {sorted(missing)}')

    commit = subprocess.check_output(
        ['gh', 'api', f'repos/{REPO}/commits/master', '--jq', '.sha']
    ).decode().strip() if not local_dir else 'local'
    out = {
        'source': {
            'repository': f'https://github.com/{REPO}',
            'commit': commit,
            'files': list(FILES.values()),
            'note': 'Golpes por nível, MT/MO e EVs de FireRed/LeafGreen. Battle Advanced pode diferir.',
        },
        'moves': dict(sorted(moves.items())),
        'species': species,
    }
    Path('src/data/kanto-learnsets.json').write_text(
        json.dumps(out, ensure_ascii=False, separators=(',', ':')) + '\n'
    )
    print(f'Importados {len(species)} Pokémon e {len(moves)} golpes de {REPO}.')


if __name__ == '__main__':
    run(sys.argv[1] if len(sys.argv) > 1 else None)
