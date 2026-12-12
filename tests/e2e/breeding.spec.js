import { test, expect } from '@playwright/test';
import { mockSprites, isSpriteRequest } from './sprites.js';

test.beforeEach(async ({ page }) => {
  await mockSprites(page);
  await page.addInitScript(() => localStorage.setItem('pokeatlas-onboarded', 'true'));
});

async function expectReadable(page, selectors) {
  const measurements = await page.evaluate((sels) => {
    const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    function rgba(value) {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      const bytes = Array.from(context.getImageData(0, 0, 1, 1).data);
      return [...bytes.slice(0, 3), bytes[3] / 255];
    }
    const lum = (color) =>
      color
        .slice(0, 3)
        .map((x) => {
          x /= 255;
          return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
        })
        .reduce((total, x, i) => total + x * [0.2126, 0.7152, 0.0722][i], 0);
    return sels.flatMap((selector) =>
      Array.from(document.querySelectorAll(selector)).map((element) => {
        const style = getComputedStyle(element);
        const parents = [];
        for (let p = element; p; p = p.parentElement) parents.unshift(p);
        let bg = [255, 255, 255];
        for (const p of parents) {
          const c = rgba(getComputedStyle(p).backgroundColor);
          bg = bg.map((v, i) => c[i] * c[3] + v * (1 - c[3]));
        }
        const fg = rgba(style.color);
        const L = lum(fg),
          B = lum(bg);
        return {
          selector,
          text: element.textContent.trim().slice(0, 55),
          ratio: (Math.max(L, B) + 0.05) / (Math.min(L, B) + 0.05),
        };
      }),
    );
  }, selectors);
  expect(measurements.length).toBeGreaterThan(0);
  for (const m of measurements) {
    expect(m.ratio, JSON.stringify(m)).toBeGreaterThanOrEqual(4.5);
  }
}

test('menu lateral exibe a PokeCriação com os dados locais da Pokédex nacional e sprites estáticos', async ({
  page,
}) => {
  const externalUrls = [];
  page.on('request', (req) => {
    if (isSpriteRequest(req)) return;
    const url = new URL(req.url());
    if (!['localhost', '127.0.0.1'].includes(url.hostname) && url.protocol.startsWith('http')) {
      externalUrls.push(req.url());
    }
  });

  await page.goto('/');
  const navBtn = page
    .locator('.sidebar nav')
    .getByRole('button', { name: 'PokeCriação', exact: true });
  await expect(navBtn).toBeVisible();
  await navBtn.click();

  await expect(page).toHaveURL(/#breeding$/);
  await expect(page.locator('.breadcrumb strong')).toHaveText('PokeCriação');
  await expect(page.getByRole('heading', { name: 'Simulador de PokeCriação.' })).toBeVisible();

  // O seletor segue a ordem da Pokédex e não duplica a linha Coop.
  await page.getByRole('button', { name: 'Selecionar Parceiro A' }).click();
  const options = page.locator('[data-testid="parent-card-A"] .parent-picker-option');
  await expect(options).toHaveCount(1025);
  await expect(options.first()).toContainText('#001 Bulbasaur');
  await expect(options.last()).toContainText('#1025 Pecharunt');

  const searchInput = page.getByLabel('Buscar Pokémon para Parceiro A');
  await searchInput.fill('Pichu');
  await expect(options).toHaveCount(1);
  await expect(options.first()).toContainText('#0172 Pichu');
  await searchInput.fill('#0443');
  await expect(options).toHaveCount(1);
  await expect(options.first()).toContainText('Gible');
  await searchInput.fill('');
  await page.getByRole('button', { name: 'Selecionar Parceiro A' }).click();

  // As imagens locais e as do catálogo nacional devem ser estáticas
  const imgReport = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('.breeding-page img'));
    return imgs.map((img) => ({
      src: img.getAttribute('src'),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
    }));
  });
  expect(imgReport.length).toBeGreaterThan(5);
  for (const img of imgReport) {
    expect(img.src).not.toContain('.gif');
    expect(img.src).not.toContain('/anim/');
    expect(img.src).toMatch(/\.(png|webp)$/);
    if (img.complete) {
      expect(img.naturalWidth).toBeGreaterThan(0);
    }
  }
  expect(externalUrls).toEqual([]);
});

test('simulador calcula compatibilidade, troca de fêmea, opções avançadas, Ditto e caminhos em cadeia', async ({
  page,
}) => {
  await page.goto('/#breeding');

  // Par inicial: Charizard (A) + Lapras (B, fêmea)
  const banner = page.getByTestId('compatibility-banner');
  await expect(banner).toContainText('Compatíveis para criação');
  await expect(banner).toContainText('Monstro');

  const results = page.getByTestId('breeding-results');
  await expect(results).toContainText('#131 Lapras');
  await expect(results).toContainText('10.496 passos');

  // Troca a fêmea para Charizard -> filhote passa a ser #004 Charmander (5.376 passos)
  await page
    .getByTestId('female-selector')
    .getByRole('button', { name: /Charizard \(Parceiro A\)/ })
    .click();
  await expect(results).toContainText('#004 Charmander');
  await expect(results).toContainText('5.376 passos');

  // Seleciona Lapras no Parceiro A e Gyarados no Parceiro B -> Incompatíveis + Cadeia de 1 ponte
  await page.getByRole('button', { name: 'Selecionar Parceiro A' }).click();
  await page.getByLabel('Buscar Pokémon para Parceiro A').fill('Lapras');
  await page.locator('[data-testid="parent-card-A"] .parent-picker-option').first().click();

  await page.getByRole('button', { name: 'Selecionar Parceiro B' }).click();
  await page.getByLabel('Buscar Pokémon para Parceiro B').fill('Gyarados');
  await page.locator('[data-testid="parent-card-B"] .parent-picker-option').first().click();

  await expect(banner).toContainText('Incompatíveis para cruzamento direto');
  const pathsSection = page.getByTestId('breeding-paths-section');
  await expect(pathsSection).toContainText('Cadeia de 1 ponte');

  // Clica na primeira ponte intermediária para tornar o cruzamento compatível
  await pathsSection.locator('.chain-node-chip.is-bridge').first().click();
  await expect(banner).toContainText('Compatíveis para criação');

  // Testa 8ª Geração + Laço do Destino + Pedra Eterna + Masuda + Amuleto Brilhante
  await page.getByLabel('Geração das regras').selectOption('gen8');
  await page.getByText('Método Masuda (idiomas diferentes)').click();
  await page.getByText('Amuleto Brilhante').click();

  const advA = page.locator('[data-testid="parent-card-A"] .parent-advanced');
  await advA.locator('summary').click();
  await advA.getByLabel('Item segurado').selectOption('destiny-knot');
  await advA.getByLabel('Natureza').selectOption('modest');

  const advB = page.locator('[data-testid="parent-card-B"] .parent-advanced');
  await advB.locator('summary').click();
  await advB.getByLabel('Item segurado').selectOption('everstone');
  await advB.getByLabel('Natureza').selectOption('timid');

  await expect(results).toContainText('~1 em 32 ovos');
  await expect(results).toContainText('~1 / 512');
  await expect(results).toContainText('100% garantida: Tímida');

  // Atalho "Usar Ditto" funciona e clicar no filhote abre a ficha da Pokédex
  await page.getByRole('button', { name: 'Usar Ditto como parceiro' }).click();
  await expect(banner).toContainText('Compatíveis para criação (via Ditto)');
  await results.locator('.offspring-item').first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('PokeCriação mantém contraste WCAG >= 4.5 no tema claro/escuro e layout sem overflow em 390x844', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#breeding');
  await page.locator('.breeding-page h1').waitFor();

  const selectors = [
    '.breeding-page h1',
    '.breeding-page h2',
    '.breeding-page h3',
    '.egg-group-pill',
    '.compatibility-status-title',
    '.parent-role-badge',
    '.breeding-guide-card p',
  ];

  await expectReadable(page, selectors);

  await page.getByRole('button', { name: 'Ativar tema escuro', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expectReadable(page, selectors);

  // Mobile 390x844 sem rolagem horizontal
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await page
    .locator('.sidebar nav')
    .getByRole('button', { name: 'PokeCriação', exact: true })
    .click();
  await expect(page.getByRole('heading', { name: 'Simulador de PokeCriação.' })).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
