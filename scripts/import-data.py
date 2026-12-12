"""Importa atributos da Geração III, sem localizações. Requer Python 3 e gh autenticado."""
import json, re, subprocess
from pathlib import Path

def source(repo, path):
    return subprocess.check_output(['gh','api',f'repos/{repo}/contents/{path}','-H','Accept: application/vnd.github.raw+json']).decode()

def run():
    dex=json.loads(source('Purukitto/pokemon-data.json','pokedex.json'))[:151]
    stats=source('pret/pokefirered','src/data/pokemon/species_info.h')
    result=[]
    for p in dex:
        name=p['name']['english']
        key={29:'NIDORAN_F',32:'NIDORAN_M',83:'FARFETCHD',122:'MR_MIME'}.get(p['id'], re.sub('[^A-Z0-9]','',name.upper()))
        block=re.search(r'\[SPECIES_'+key+r'\]\s*=\s*\{(.*?)\n    \}',stats,re.S)
        if not block: raise ValueError(key)
        block=block.group(1)
        base={label:int(re.search(r'\.base'+field+r'\s*=\s*(\d+)',block).group(1)) for label,field in [('HP','HP'),('Attack','Attack'),('Defense','Defense'),('Sp. Attack','SpAttack'),('Sp. Defense','SpDefense'),('Speed','Speed')]}
        types=list(dict.fromkeys(x.title() for x in re.search(r'\.types = \{(.*?)\}',block).group(1).replace('TYPE_','').replace(' ','').split(',')))
        abilities=[x.replace('ABILITY_','').replace('_',' ').title() for x in re.search(r'\.abilities = \{(.*?)\}',block).group(1).replace(' ','').split(',') if x!='ABILITY_NONE']
        result.append({'id':p['id'],'name':name,'types':types,'stats':base,'height':p['profile']['height'],'weight':p['profile']['weight'],'abilities':abilities,'evolution':p.get('evolution',{})})
    # Atualizar os atributos de Kanto não deve apagar a Pokédex nacional nem
    # desfazer vínculos evolutivos com espécies de outras gerações.
    existing = Path('src/data/pokemon.json')
    if existing.exists():
        previous = {p['id']: p for p in json.loads(existing.read_text(encoding='utf-8'))}
        for p in result:
            old = previous.pop(p['id'], None)
            if old and 'evolution' in old:
                p['evolution'] = old['evolution']
        result.extend(previous.values())
        result.sort(key=lambda p: p['id'])
    Path('src/data').mkdir(exist_ok=True)
    existing.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(f'Atributos de Kanto atualizados: {len(dex)} espécies. Pokédex: {len(result)} espécies.')

if __name__=='__main__': run()
