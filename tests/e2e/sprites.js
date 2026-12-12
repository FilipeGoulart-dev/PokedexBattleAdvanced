// Não dependemos do CDN nos testes de dados. Os testes de variantes e de
// falhas de rede exercitam a cadeia de imagens separadamente.
export async function mockSprites(page) {
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',
    'base64',
  );
  await page.route('https://assets.pokestats.gg/**', (route) =>
    route.fulfill({ status: 200, contentType: 'image/png', body: png }),
  );
}

export function isSpriteRequest(req) {
  return (
    req.resourceType() === 'image' &&
    req.url().startsWith('https://assets.pokestats.gg/pokeapi/v1/')
  );
}
