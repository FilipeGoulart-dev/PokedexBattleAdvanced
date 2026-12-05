import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  ABILITY_NAMES_PT,
  EGG_GROUP_NAMES,
  EGG_MOVE_NAMES_PT,
  POKE_BALLS,
  defaultParentConfig,
  evaluateBreeding,
  filterBreedingPokemon,
  findBreedingPaths,
  findCompatiblePartners,
  kantoBreedingCatalogue,
} from '../src/breeding.js';

const pokemonData = JSON.parse(readFileSync(new URL('../src/data/pokemon.json', import.meta.url)));

test('PokeCriação inclui exatamente os 151 Pokémon de Kanto mantendo nomes originais em inglês e sprites estáticos locais', () => {
  assert.equal(kantoBreedingCatalogue.length, 151);
  assert.equal(kantoBreedingCatalogue[0].id, 1);
  assert.equal(kantoBreedingCatalogue[0].name, 'Bulbasaur');
  assert.equal(kantoBreedingCatalogue[28].name, 'Nidoran♀');
  assert.equal(kantoBreedingCatalogue[31].name, 'Nidoran♂');
  assert.equal(kantoBreedingCatalogue[121].name, 'Mr. Mime');
  assert.equal(kantoBreedingCatalogue[150].id, 151);
  assert.equal(kantoBreedingCatalogue[150].name, 'Mew');

  for (let i = 0; i < 151; i++) {
    assert.equal(kantoBreedingCatalogue[i].name, pokemonData[i].name);
    assert.ok(existsSync(`public/sprites/${i + 1}.png`));
    assert.ok(kantoBreedingCatalogue[i].eggGroups.length >= 1);
    for (const group of kantoBreedingCatalogue[i].eggGroups) {
      assert.ok(EGG_GROUP_NAMES[group]);
    }
  }

  for (const ball of POKE_BALLS) {
    assert.ok(existsSync(`public/items/${ball.sprite}`));
  }
});

test('PokeCriação traduz 100% das habilidades e movimentos de ovo dos 151 Pokémon para português', () => {
  for (const p of kantoBreedingCatalogue) {
    for (const ab of p.abilities) {
      assert.ok(ABILITY_NAMES_PT[ab], `Habilidade sem tradução: ${ab}`);
    }
    for (const moveCode of p.eggMoves) {
      assert.ok(EGG_MOVE_NAMES_PT[moveCode], `Movimento de ovo sem tradução: ${moveCode}`);
      assert.doesNotMatch(EGG_MOVE_NAMES_PT[moveCode], /^[A-Z0-9_]+$/);
    }
  }
});

test('PokeCriação filtra por nome em inglês, número da Pokédex e grupo de ovos em português', () => {
  const dragons = filterBreedingPokemon(kantoBreedingCatalogue, { query: 'dragao' });
  assert.ok(dragons.some((p) => p.name === 'Dragonite'));
  assert.ok(dragons.some((p) => p.name === 'Charizard'));

  const byNumber = filterBreedingPokemon(kantoBreedingCatalogue, { query: '#132' });
  assert.equal(byNumber.length, 1);
  assert.equal(byNumber[0].name, 'Ditto');
});

test('PokeCriação avalia cruzamento direto, escolha da fêmea e passos na 3ª Geração · Kanto vs Esmeralda', () => {
  const asLaprasMother = evaluateBreeding({
    parentAId: 6, // Charizard
    parentBId: 131, // Lapras
    generationId: 'gen3-frlg',
    femaleSlot: 'B',
    flameBody: true,
  });
  assert.equal(asLaprasMother.compatible, true);
  assert.equal(asLaprasMother.canChooseFemale, true);
  assert.deepEqual(asLaprasMother.sharedGroups, ['monster']);
  assert.equal(asLaprasMother.primaryOffspring.name, 'Lapras');
  // (40 + 1) * 256 = 10,496 steps in FRLG, Flame Body ignored
  assert.equal(asLaprasMother.hatch.steps, 10496);
  assert.equal(asLaprasMother.hatch.flameBodyIgnored, true);

  const asCharizardMotherEmerald = evaluateBreeding({
    parentAId: 6,
    parentBId: 131,
    generationId: 'gen3-emerald',
    femaleSlot: 'A',
    flameBody: true,
  });
  assert.equal(asCharizardMotherEmerald.primaryOffspring.name, 'Charmander');
  assert.equal(asCharizardMotherEmerald.hatch.effectiveCycles, 10);
  assert.equal(asCharizardMotherEmerald.hatch.flameBodyApplied, true);
});

test('PokeCriação respeita regras especiais de Nidoran, sem gênero, Ditto e Lendários', () => {
  assert.equal(evaluateBreeding({ parentAId: 30, parentBId: 132 }).compatible, false);
  assert.equal(evaluateBreeding({ parentAId: 31, parentBId: 34 }).compatible, false);

  const nidoF = evaluateBreeding({ parentAId: 29, parentBId: 34, generationId: 'gen3-frlg' });
  assert.equal(nidoF.compatible, true);
  assert.deepEqual(
    nidoF.offspring.map((o) => o.pokemon.name),
    ['Nidoran♀', 'Nidoran♂'],
  );

  const nidokingGen3 = evaluateBreeding({
    parentAId: 34,
    parentBId: 132,
    generationId: 'gen3-frlg',
  });
  assert.equal(nidokingGen3.offspring.length, 1);
  assert.equal(nidokingGen3.offspring[0].pokemon.name, 'Nidoran♂');

  const nidokingGen5 = evaluateBreeding({
    parentAId: 34,
    parentBId: 132,
    generationId: 'gen5-bw',
  });
  assert.equal(nidokingGen5.offspring.length, 2);

  assert.equal(evaluateBreeding({ parentAId: 82, parentBId: 101 }).compatible, false);
  const magnetonDitto = evaluateBreeding({ parentAId: 82, parentBId: 132 });
  assert.equal(magnetonDitto.compatible, true);
  assert.equal(magnetonDitto.primaryOffspring.name, 'Magnemite');

  assert.equal(evaluateBreeding({ parentAId: 132, parentBId: 132 }).compatible, false);
  assert.equal(evaluateBreeding({ parentAId: 150, parentBId: 132 }).compatible, false);
});

test('PokeCriação calcula probabilidades exatas de IVs (Laço do Destino), Brilhante e Natureza', () => {
  const cfgKnot = { ...defaultParentConfig(), item: 'destiny-knot' };
  const cfgEver = { ...defaultParentConfig(), item: 'everstone', nature: 'jolly' };

  const gen8Eval = evaluateBreeding({
    parentAId: 6,
    parentBId: 131,
    generationId: 'gen8',
    masuda: true,
    shinyCharm: true,
    configA: cfgKnot,
    configB: cfgEver,
  });

  assert.equal(gen8Eval.ivOdds.inheritedCount, 5);
  assert.ok(Math.abs(gen8Eval.ivOdds.prob6Perfect - 1 / 32) < 1e-6);
  assert.ok(Math.abs(gen8Eval.shinyOdds.probability - 1 / 512) < 1e-6);
  assert.equal(gen8Eval.natureOdds.chancePct, 100);
  assert.ok(gen8Eval.natureOdds.summary.includes('Alegre'));
});

test('PokeCriação encontra caminhos em cadeia de 1 ponte e 2 pontes entre os 151 Pokémon', () => {
  const oneHop = findBreedingPaths(131, 130); // Lapras (Água 1/Monstro) + Gyarados (Água 2/Dragão)
  assert.equal(oneHop.direct, false);
  assert.equal(oneHop.hops, 1);
  assert.ok(oneHop.paths.length > 0);

  const twoHop = findBreedingPaths(12, 104); // Butterfree (Inseto) -> Paras -> Bulbasaur -> Cubone (Monstro)
  assert.equal(twoHop.direct, false);
  assert.equal(twoHop.hops, 2);
  assert.equal(twoHop.paths[0].nodes.length, 4);

  // Humanoide em Kanto (#1-#151) não possui espécie de grupo duplo, logo reporta ausência de ponte
  const isolatedGroup = findBreedingPaths(73, 68);
  assert.equal(isolatedGroup.direct, false);
  assert.equal(isolatedGroup.hops, null);

  const partnersOfDitto = findCompatiblePartners(132);
  assert.equal(partnersOfDitto.length, 143);
});
