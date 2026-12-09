import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('pokeatlas-onboarded', 'true');
    localStorage.setItem('pokeatlas-still', 'false');
  });
  await page.route('https://assets.pokestats.gg/**', (route) => route.abort());
});

test('filtro de geração pode ser aplicado e limpo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Filtros' }).click();
  await page.getByLabel('Filtrar por geração').selectOption('2');
  await expect(page.locator('.results-line')).toContainText('100 Pokémon');
  await expect(page.getByRole('button', { name: 'Ver detalhes de Chikorita' })).toBeVisible();
  await expect(page.getByLabel('Filtrar por local de encontro')).toHaveCount(0);
  await page.getByRole('button', { name: 'Limpar filtros', exact: true }).first().click();
  await expect(page.getByLabel('Filtrar por geração')).toHaveValue('all');
  await expect(page.getByRole('button', { name: 'Ver detalhes de Bulbasaur' })).toBeVisible();
});

test('ficha permite escolher Shiny e gênero e informa erro sem trocar versão silenciosamente', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByLabel('Buscar Pokémon').fill('Pikachu');
  await page.getByRole('button', { name: 'Ver detalhes de Pikachu' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Versão do Pokémon').selectOption('shiny');
  await dialog.getByLabel('Gênero do Pokémon').selectOption('F');
  await expect(dialog.getByRole('status')).toHaveText('Imagem desta versão indisponível.');
  await dialog.getByLabel('Versão do Pokémon').selectOption('normal');
  await dialog.getByLabel('Gênero do Pokémon').selectOption('M');
  await expect(dialog.locator('.detail-pokemon')).toHaveAttribute('alt', 'Pikachu · Macho');
  await page.keyboard.press('Escape');
  await page.getByLabel('Buscar Pokémon').fill('Magnemite');
  await page.getByRole('button', { name: 'Ver detalhes de Magnemite' }).click();
  await expect(dialog.getByLabel('Gênero do Pokémon')).toBeDisabled();
  await expect(dialog.getByLabel('Gênero do Pokémon')).toContainText('Sem gênero');
});

test('formas regionais, Mega e Gigantamax são selecionadas sem trocar a espécie', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByLabel('Buscar Pokémon').fill('Charizard');
  await page.getByRole('button', { name: 'Ver detalhes de Charizard' }).click();
  const dialog = page.getByRole('dialog');
  const form = dialog.getByLabel('Forma do Pokémon');
  await expect(form).toContainText('Mega X');
  await expect(form).toContainText('Mega Y');
  await expect(form).toContainText('Gigantamax');
  await form.selectOption({ label: 'Mega X' });
  await expect(dialog.getByText(/os dados abaixo pertencem à espécie original/)).toBeVisible();
  await expect(dialog.getByRole('status')).toHaveText('Imagem desta versão indisponível.');
  await expect(dialog.getByRole('heading', { name: 'Charizard' })).toBeVisible();
  await form.selectOption({ label: 'Gigantamax' });
  await expect(form).toHaveValue('10196');
  await page.keyboard.press('Escape');
  await page.getByLabel('Buscar Pokémon').fill('Raichu');
  await page.getByRole('button', { name: 'Ver detalhes de Raichu' }).click();
  await expect(dialog.getByLabel('Forma do Pokémon')).toContainText('Alola');
});

test('Pokédex e variantes usam sprites PokeStats e respeitam movimento reduzido', async ({
  page,
}) => {
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',
    'base64',
  );
  await page.route('https://assets.pokestats.gg/**', (route) =>
    route.fulfill({ status: 200, contentType: 'image/png', body: png }),
  );
  await page.goto('/');
  const card = page.getByRole('button', { name: 'Ver detalhes de Bulbasaur' });
  await expect(card.locator('img')).toHaveAttribute(
    'src',
    'https://assets.pokestats.gg/pokeapi/v1/anim/pokemon/versions/generation-ix/scarlet-violet/1.webp',
  );
  await page.getByLabel('Buscar Pokémon').fill('Pikachu');
  await page.getByRole('button', { name: 'Ver detalhes de Pikachu' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Versão do Pokémon').selectOption('shiny');
  await dialog.getByLabel('Gênero do Pokémon').selectOption('F');
  await expect(dialog.locator('.detail-pokemon')).toHaveAttribute(
    'src',
    /scarlet-violet\/shiny\/female\/25.webp$/,
  );
});

test('se a animação Scarlet/Violet faltar, prioriza a imagem estática da mesma versão', async ({
  page,
}) => {
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',
    'base64',
  );
  await page.route('https://assets.pokestats.gg/**', (route) => {
    if (route.request().url().includes('/v1/anim/')) return route.abort();
    return route.fulfill({ status: 200, contentType: 'image/png', body: png });
  });
  await page.goto('/');
  const card = page.getByRole('button', { name: 'Ver detalhes de Bulbasaur' });
  await expect(card.locator('img')).toHaveAttribute(
    'src',
    'https://assets.pokestats.gg/pokeapi/v1/pokemon/versions/generation-ix/scarlet-violet/1.webp',
  );
});

test('Mega usa Legends: Z-A, inclusive Shiny, sem alterar Gigantamax', async ({ page }) => {
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',
    'base64',
  );
  await page.route('https://assets.pokestats.gg/**', (route) =>
    route.fulfill({ status: 200, contentType: 'image/png', body: png }),
  );
  await page.goto('/');
  await page.getByLabel('Buscar Pokémon').fill('Charizard');
  await page.getByRole('button', { name: 'Ver detalhes de Charizard' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Forma do Pokémon').selectOption({ label: 'Mega X' });
  await expect(dialog.locator('.detail-pokemon')).toHaveAttribute(
    'src',
    /anim\/pokemon\/versions\/generation-ix\/legends-za\/10034.webp$/,
  );
  await dialog.getByLabel('Versão do Pokémon').selectOption('shiny');
  await expect(dialog.locator('.detail-pokemon')).toHaveAttribute(
    'src',
    /legends-za\/shiny\/10034.webp$/,
  );
  await dialog.getByLabel('Forma do Pokémon').selectOption({ label: 'Gigantamax' });
  await expect(dialog.locator('.detail-pokemon')).toHaveAttribute(
    'src',
    /scarlet-violet\/shiny\/10196.webp$/,
  );
});
