import { test, expect } from '@playwright/test';

const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',
  'base64',
);
const root = 'https://assets.pokestats.gg/pokeapi/v1/';
const games = [
  'generation-ix/scarlet-violet',
  'generation-ix/legends-za',
  'generation-ix/champions',
  'generation-viii/brilliant-diamond-shining-pearl',
  'generation-viii/sword-shield',
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pokeatlas-onboarded', 'true'));
});

test('Shiny fêmea tenta as versões por ordem e conserva a variante até Sword/Shield', async ({
  page,
}) => {
  const requested = [];
  await page.route('https://assets.pokestats.gg/**', (route) => {
    const url = route.request().url();
    if (url.includes('/shiny/female/25.webp')) {
      requested.push(url);
      if (!url.includes('/sword-shield/')) return route.abort();
    }
    return route.fulfill({ status: 200, contentType: 'image/png', body: png });
  });
  await page.goto('/');
  await page.getByLabel('Buscar Pokémon').fill('Pikachu');
  await page.getByRole('button', { name: 'Ver detalhes de Pikachu' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Gênero do Pokémon').selectOption('F');
  await dialog.getByLabel('Versão do Pokémon').selectOption('shiny');
  await expect(dialog.locator('.detail-pokemon')).toHaveAttribute(
    'src',
    `${root}anim/pokemon/versions/generation-viii/sword-shield/shiny/female/25.webp`,
  );
  expect(requested).toEqual(
    games.flatMap((game, index) => {
      const animated = `${root}anim/pokemon/versions/${game}/shiny/female/25.webp`;
      return index === 4
        ? [animated]
        : [animated, `${root}pokemon/versions/${game}/shiny/female/25.webp`];
    }),
  );
});

test('movimento reduzido tenta imagens estáticas na ordem sem animação', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pokeatlas-still', 'true'));
  const requested = [];
  await page.route('https://assets.pokestats.gg/**', (route) => {
    const url = route.request().url();
    if (
      url.endsWith('/champions/1.webp') ||
      url.endsWith('/legends-za/1.webp') ||
      url.endsWith('/scarlet-violet/1.webp')
    ) {
      requested.push(url);
      if (!url.includes('/champions/')) return route.abort();
    }
    return route.fulfill({ status: 200, contentType: 'image/png', body: png });
  });
  await page.goto('/');
  const card = page.getByRole('button', { name: 'Ver detalhes de Bulbasaur' });
  await expect(card.locator('img')).toHaveAttribute(
    'src',
    `${root}pokemon/versions/generation-ix/champions/1.webp`,
  );
  expect(requested).toEqual(
    games.slice(0, 3).map((game) => `${root}pokemon/versions/${game}/1.webp`),
  );
});
