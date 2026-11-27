import { expect, test } from '@playwright/test'
import species from '../app/data/species.json' with { type: 'json' }
import company from '../app/data/company.json' with { type: 'json' }
import assets from '../app/data/assets.json' with { type: 'json' }
import { navigation, pagePaths, siteOrigin } from '../app/data/navigation'
import { products } from '../app/data/products'
import { contact } from '../app/data/contact'

const routes = pagePaths(species)
const desktopWidths = [1280, 1366, 1440, 1600, 1920]
const captureDesktop = process.env.DESKTOP_CAPTURE === '1'

test.beforeEach(async ({ context }) => {
  // The production address receives neither navigation requests nor test data.
  await context.route('https://wa.me/**', route => route.fulfill({
    contentType: 'text/html; charset=utf-8',
    body: '<h1>WhatsApp interceptado</h1>',
  }))
  await context.route(url => url.href === contact.mapEmbed, route => route.fulfill({ body: '' }))
})

test('validates fields locally and opens one encoded message addressed to the published number', async ({ page }) => {
  const hydrationWarnings: string[] = []
  page.on('console', (message) => {
    if (/hydration.*mismatch/i.test(message.text())) hydrationWarnings.push(message.text())
  })
  await page.goto('/contacto/#cotizacion')
  const form = page.getByRole('group', { name: 'Datos de la cotización' })
  const button = page.getByRole('button', { name: 'Continuar en WhatsApp' })
  await expect(form.locator('[name]')).toHaveCount(8)
  await expect(form.locator('[required]')).toHaveCount(7)
  await expect(page.locator('#quotation-note')).toContainText('confirma el envío en WhatsApp')
  await button.click()
  await expect(page.locator('#cot-pais')).toBeFocused()
  await expect(form.locator('[aria-invalid="true"]')).toHaveCount(7)
  await expect(page).toHaveURL(/\/contacto\/#cotizacion$/)

  await page.locator('#cot-pais').fill(' Perú ')
  await page.locator('#cot-region').fill('Junín')
  await page.locator('#cot-nombre').fill('María Test Álvarez')
  await page.locator('#cot-empresa').fill('Madera & Diseño S.A.C.')
  await page.locator('#cot-email').fill('correo-incorrecto')
  await page.locator('#cot-telefono').fill('123 ABC')
  await page.locator('#cot-interes').selectOption('productos')
  await page.locator('#cot-mensaje').fill('Necesito 10 tablas.\nMedida: 1″ × 8″. ¿Hay stock? #1 + 5%')
  await button.click()
  await expect(page.locator('#cot-email')).toBeFocused()
  await expect(page.locator('#error-email')).toContainText('correo válido')
  await expect(page.locator('#error-telefono')).toContainText('dígitos')
  await expect(form.locator('[aria-invalid="true"]')).toHaveCount(2)

  await page.locator('#cot-email').fill('equipo@example.com')
  await page.locator('#cot-telefono').fill('+51 900 000 000')
  const requestPromise = page.waitForRequest('https://wa.me/51998412111?text=**')
  await button.click()
  const request = await requestPromise
  const url = new URL(request.url())
  expect(request.method()).toBe('GET')
  expect(url.pathname).toBe('/51998412111')
  expect(url.searchParams.get('text')).toBe([
    'Hola, Machu Picchu Wood. Quisiera solicitar una cotización.',
    '', 'País: Perú', 'Estado / Región / Departamento: Junín', 'Nombre completo: María Test Álvarez',
    'Empresa: Madera & Diseño S.A.C.', 'Correo electrónico: equipo@example.com', 'Teléfono: +51 900 000 000',
    'Producto o servicio de interés: Productos de madera', '', 'Requerimiento:',
    'Necesito 10 tablas.', 'Medida: 1″ × 8″. ¿Hay stock? #1 + 5%',
  ].join('\n'))
  expect(url.search).toContain('%26')
  expect(url.search).toContain('%25')
  await expect(page.getByRole('heading', { name: 'WhatsApp interceptado' })).toBeVisible()
  expect(hydrationWarnings).toEqual([])
})

test('company is optional and the second published number remains a direct link', async ({ page }) => {
  await page.goto('/contacto/')
  await expect(page.locator('aside a[href="https://wa.me/51929049478"]')).toBeVisible()
  for (const [key, value] of Object.entries({
    pais: 'Chile', region: 'Maule', nombre: 'Persona Ficticia', email: 'ejemplo@example.com',
    telefono: '+56 912 345 678', mensaje: 'Prueba local.',
  })) await page.locator(`#cot-${key}`).fill(value)
  await page.locator('#cot-interes').selectOption('servicios')
  const requestPromise = page.waitForRequest('https://wa.me/51998412111?text=**')
  await page.getByRole('button', { name: 'Continuar en WhatsApp' }).click()
  expect(new URL((await requestPromise).url()).searchParams.get('text')).toContain('Empresa: No indicada')
})

test('catalogue finds species by accent-insensitive and scientific queries and restores search', async ({ page }) => {
  await page.goto('/catalogo/')
  const search = page.getByRole('searchbox', { name: 'Buscar especie maderable' })
  await expect(page.getByRole('article')).toHaveCount(11)
  await search.fill('  IPE  ')
  await expect(page.getByRole('article')).toHaveCount(1)
  await page.getByRole('link', { name: 'Ver ficha técnica de Tahuarí' }).click()
  await expect(page.getByRole('heading', { name: 'Tahuarí', exact: true })).toBeVisible()
  const mechanics = page.locator('summary').filter({ hasText: 'Propiedades mecánicas' })
  const resistance = page.getByText('1 984 kgf/cm²')
  await expect(resistance).toBeVisible()
  await mechanics.press('Enter')
  await expect(resistance).toBeHidden()
  await mechanics.press('Space')
  await expect(resistance).toBeVisible()
  await page.getByRole('navigation', { name: 'Ruta de navegación' }).getByRole('link', { name: 'Catálogo forestal' }).click()
  await expect(search).toHaveValue('  IPE  ')
  await search.fill('Dipteryx')
  await expect(page.getByRole('heading', { name: 'Cumaru', exact: true })).toBeVisible()
  await search.fill('no-existe')
  await expect(page.getByRole('status')).toHaveText('No encontramos especies con ese nombre.')
  await page.setViewportSize({ width: 1366, height: 768 })
  await search.clear()
  const tahuari = page.getByRole('link', { name: 'Ver ficha técnica de Tahuarí' })
  await tahuari.scrollIntoViewIfNeeded()
  const catalogueScroll = await page.evaluate(() => window.scrollY)
  expect(catalogueScroll).toBeGreaterThan(0)
  await tahuari.click()
  await expect(page).toHaveURL(/\/catalogo\/tahuari\//)
  await page.getByRole('navigation', { name: 'Ruta de navegación' }).getByRole('link', { name: 'Catálogo forestal' }).click()
  await expect(page).toHaveURL(/\/catalogo\/$/)
  await expect.poll(() => page.evaluate(saved => Math.abs(window.scrollY - saved), catalogueScroll)).toBeLessThanOrEqual(2)
})

test('filters products and opens a keyboard-dismissable product gallery', async ({ page }) => {
  await page.goto('/productos/')
  const search = page.getByRole('searchbox', { name: 'Buscar producto' })
  await search.fill('pallet')
  await expect(page.getByRole('article')).toHaveCount(1)
  await expect(page.getByRole('heading', { name: 'Parihuelas de madera', exact: true })).toBeVisible()
  await search.clear()
  await page.getByRole('button', { name: 'Parihuelas', exact: true }).click()
  await search.fill('tablas')
  await expect(page.getByRole('status')).toContainText('No encontramos')
  await page.getByRole('button', { name: 'Limpiar búsqueda y filtros' }).click()
  await expect(search).toHaveValue('')
  await expect(search).toBeFocused()
  await expect(page.getByRole('button', { name: 'Todos', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('article')).toHaveCount(4)
  const details = page.getByRole('button', { name: 'Ver detalles de Parihuelas de madera' })
  await details.click()
  const modal = page.getByRole('dialog', { name: 'Parihuelas de madera' })
  await expect(modal).toBeVisible()
  await modal.getByRole('button', { name: /Ver imagen 2/ }).click()
  await expect(modal.getByRole('img', { name: /Dos entradas/ })).toBeVisible()
  await expect(modal.getByRole('row')).toHaveCount(5)
  const quote = modal.getByRole('link', { name: 'Consultar por WhatsApp' })
  const quoteMessage = async () => new URL((await quote.getAttribute('href'))!).searchParams.get('text')
  expect(await quoteMessage()).not.toContain('Medida de referencia:')
  expect(await quoteMessage()).not.toContain('Modelo:')
  await modal.getByRole('combobox', { name: /Modelo/ }).selectOption({ label: 'Dos entradas' })
  await modal.getByRole('button', { name: /Ver imagen 3/ }).click()
  await modal.getByRole('combobox', { name: /Medida para cotizar/ }).selectOption({ label: '1 m × 1.2 m' })
  expect(await quoteMessage()).toContain('Modelo: Dos entradas')
  expect(await quoteMessage()).toContain('Medida de referencia: 1 m × 1.2 m')
  expect(await quoteMessage()).toContain('Destino de entrega:')
  await page.keyboard.press('Escape')
  await expect(modal).toBeHidden()
  await expect(details).toBeFocused()
})

test('company history, social evidence and mobile navigation remain available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/nosotros/')
  const historyLink = page.getByRole('link', { name: 'Conocer nuestra historia' })
  await historyLink.press('Enter')
  await expect(page).toHaveURL(/#nuestra-historia$/)
  const history = page.getByRole('region', { name: 'Nuestra historia' })
  await expect(history.getByRole('heading', { name: 'Nuestra historia' })).toBeFocused()
  await expect(history.locator('.nosotros-prosa p')).toHaveText(company.historyFull)
  await expect(page.getByRole('article', { name: 'Misión' }).locator('p')).toHaveText(company.mission)
  await expect(page.getByRole('article', { name: 'Visión' }).locator('p')).toHaveText(company.vision)
  const photos = history.getByRole('button', { name: /^Ampliar foto:/ })
  await expect(photos).toHaveCount(5)
  const firstPhoto = photos.first()
  await firstPhoto.press('Enter')
  const viewer = page.getByRole('dialog', { name: 'Fotografías de nuestra historia' })
  await expect(viewer.getByRole('button', { name: 'Cerrar visor' })).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(viewer.getByRole('status')).toContainText('2 de 5')
  await page.keyboard.press('Escape')
  await expect(viewer).toBeHidden()
  await expect(firstPhoto).toBeFocused()
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  const rsc = page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Responsabilidad social' })
  await rsc.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#main-content')).toBeFocused()
  await expect(page.getByRole('region', { name: 'Galería de Habilitación de carreteras' })).toBeVisible()
})

test('short product dialogs keep the close and quotation controls visible while details scroll', async ({ page }) => {
  for (const viewport of [{ width: 1144, height: 550 }, { width: 390, height: 580 }]) {
    await page.setViewportSize(viewport)
    await page.goto('/productos/')
    const trigger = page.getByRole('button', { name: 'Ver detalles de Listones de madera' })
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'Listones de madera' })
    const content = dialog.getByRole('region', { name: 'Galería y medidas del producto' })
    const close = dialog.getByRole('button', { name: 'Cerrar detalles' })
    const measure = dialog.getByRole('combobox', { name: /Medida para cotizar/ })
    const quote = dialog.getByRole('link', { name: 'Consultar por WhatsApp' })

    await expect(close).toBeFocused()
    await expect(quote).toBeInViewport({ ratio: 1 })
    await content.focus()
    await page.keyboard.press('End')
    await expect.poll(() => content.evaluate(element => element.scrollTop)).toBeGreaterThan(0)
    await expect(dialog.getByRole('heading')).toBeInViewport({ ratio: 1 })
    await expect(close).toBeInViewport({ ratio: 1 })
    await expect(measure).toBeInViewport({ ratio: 1 })
    await expect(quote).toBeInViewport({ ratio: 1 })
    expect(await dialog.evaluate(element => element.scrollTop)).toBe(0)
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
  }
})

test('the mobile menu scrolls in landscape and restores focus on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 340 })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Abrir menú' })
  await expect(toggle).toBeEnabled()
  await toggle.focus()
  await page.keyboard.press('Enter')
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  await expect(nav).toBeVisible()
  await nav.getByRole('link', { name: 'Cotizar' }).focus()
  expect(await nav.evaluate(element => element.scrollTop)).toBeGreaterThan(0)
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()

  const commercial = page.getByRole('button', { name: 'Abrir atención comercial por WhatsApp' })
  await commercial.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.locator('#commercial-panel a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(commercial).toBeFocused()
})

test('the homepage hero fills the first screen with the shorter tablet header', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  const heroBottom = await page.locator('.hero').evaluate(element => element.getBoundingClientRect().bottom)
  expect(heroBottom).toBeGreaterThanOrEqual(767)
})

test('home motion respects preference changes and leaves navigation usable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error' || /hydration.*mismatch/i.test(message.text())) errors.push(message.text())
  })
  await page.goto('/')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(() => page.locator('.hero__photo img').evaluate(img => img.style.transform)).toBe('')
  await expect.poll(() => page.locator('[data-photo-reveal]').first().evaluate(el => (el as HTMLElement).style.clipPath)).toBe('')
  await page.getByRole('link', { name: 'Explorar', exact: true }).click()
  await expect(page).toHaveURL(/#soluciones$/)
  await page.getByRole('link', { name: /^Ver ficha de Moena rosada/ }).click()
  await expect(page.getByRole('heading', { name: 'Moena rosada', exact: true, level: 1 })).toBeVisible()
  await expect(page.locator('.home-territory__photo')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('all four product details retain measurements, units and gallery images', async ({ page }) => {
  await page.goto('/productos/')
  const format = new Intl.NumberFormat('es-PE', { useGrouping: false })
  for (const product of products) {
    await page.getByRole('button', { name: `Ver detalles de ${product.title}`, exact: true }).click()
    const dialog = page.getByRole('dialog', { name: product.title })
    await expect(dialog.getByRole('button', { name: 'Cerrar detalles' })).toBeFocused()
    const table = dialog.getByRole('table')
    expect(await table.getByRole('columnheader').allTextContents()).toEqual(product.headers)
    const actual = await table.locator('tbody tr').evaluateAll(rows =>
      rows.map(row => [...row.querySelectorAll('td')].map(cell => cell.textContent?.trim())),
    )
    expect(actual).toEqual(product.sizes.map(row => row.map(format.format)))
    const photo = dialog.locator('.product-main-photo')
    for (const [index, image] of product.images.entries()) {
      if (product.images.length > 1) await dialog.getByRole('button', { name: new RegExp(`^Ver imagen ${index + 1}:`) }).click()
      await expect(photo).toHaveAttribute('alt', image.name)
      expect(await photo.evaluate(async element => { await element.decode(); return element.naturalWidth })).toBeGreaterThan(0)
    }
    await expect(dialog.getByRole('link', { name: 'Consultar por WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/51998412111\?text=/)
    await dialog.getByRole('button', { name: 'Cerrar detalles' }).click()
    await expect(dialog).toBeHidden()
  }
})

const responsiveViewports: [number, number][] = [
  [192, 480], [211, 507], [256, 540],
  [320, 640], [360, 800], [390, 844], [440, 956], [440, 320], [640, 360], [844, 390],
  [768, 1024], [820, 1180], [1024, 768], [1180, 820],
  ...desktopWidths.map((width): [number, number] => [width, width >= 1920 ? 1080 : 900]),
]

for (const [width, height] of responsiveViewports) {
  test(`responsive routes, console and captures at ${width} × ${height}`, async ({ page }, testInfo) => {
    test.setTimeout(150_000)
    const desktop = desktopWidths.includes(width)
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error' || /hydration.*mismatch/i.test(message.text())) errors.push(message.text())
    })
    for (const path of routes) {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.locator('.commercial-toggle, .quotation-actions button'), path).toBeEnabled({ timeout: 15_000 })
      const missing = await page.evaluate(async () => {
        await document.fonts.ready
        const visibleImages = [...document.images].filter(image => image.getClientRects().length)
        await Promise.all(visibleImages.map(async (image) => {
          image.loading = 'eager'
          await image.decode().catch(() => undefined)
        }))
        return visibleImages.filter(image => image.naturalWidth === 0).map(image => image.src)
      })
      expect(missing, path).toEqual([])
      if (path.startsWith('/catalogo/') && path !== '/catalogo/') {
        await page.locator('details').evaluateAll(items => {
          for (const item of items) (item as HTMLDetailsElement).open = true
        })
      }
      const { viewport, documentWidth, bodyWidth } = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
      }))
      expect(documentWidth, path).toBeLessThanOrEqual(viewport)
      expect(bodyWidth, path).toBeLessThanOrEqual(viewport)
      if (desktop && captureDesktop) {
        const name = path.slice(1, -1).replaceAll('/', '-') || 'inicio'
        await page.screenshot({ path: testInfo.outputPath(`${name}-${width}.jpg`), fullPage: true, animations: 'disabled', quality: 88 })
        if (path === '/productos/') {
          for (const product of products) {
            await page.getByRole('button', { name: `Ver detalles de ${product.title}`, exact: true }).click()
            const dialog = page.getByRole('dialog', { name: product.title })
            await dialog.locator('img').evaluateAll(images => Promise.all(images.map(img => (img as HTMLImageElement).decode())))
            await page.mouse.move(0, 0)
            await page.screenshot({ path: testInfo.outputPath(`modal-${product.id}-${width}.jpg`), animations: 'disabled', quality: 88 })
            await page.keyboard.press('Escape')
            await expect(dialog).toBeHidden()
          }
        }
      } else if (width === 390 || ([768, 320].includes(width) && (path === '/' || path === '/contacto/'))) {
        const name = path.slice(1, -1).replaceAll('/', '-') || 'inicio'
        await page.screenshot({ path: testInfo.outputPath(`${name}-${width}.png`), fullPage: true, animations: 'disabled' })
      }
    }
    expect(errors).toEqual([])
  })
}

test('at 211 × 507 the menu, filter labels and product groups fit their controls', async ({ page }) => {
  await page.setViewportSize({ width: 211, height: 507 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/productos/')
  await page.evaluate(() => document.fonts.ready)
  const toggle = page.getByRole('button', { name: 'Abrir menú' })
  await expect(toggle).toBeEnabled()
  const bounds = await toggle.boundingBox()
  expect(bounds?.width).toBeGreaterThanOrEqual(44)
  expect(bounds?.height).toBeGreaterThanOrEqual(44)
  expect((bounds?.x ?? 211) + (bounds?.width ?? 0)).toBeLessThan(211)

  const spills = await page.locator('.filter-list button, .product-group > h2').evaluateAll(elements =>
    elements.filter(element => {
      const content = document.createRange()
      content.selectNodeContents(element)
      const box = element.getBoundingClientRect()
      return [...content.getClientRects()].some(rect => rect.left < box.left - 1 || rect.right > box.right + 1)
    }).map(element => element.textContent?.trim()),
  )
  expect(spills).toEqual([])
  await toggle.press('Enter')
  await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await page.getByRole('searchbox', { name: 'Buscar producto' }).fill('pallet')
  await expect(page.getByRole('status')).toHaveText('1 producto')
  await expect(page.getByRole('heading', { name: 'Embalaje de madera' })).toBeVisible()
  await expect(page.locator('.commercial-widget')).toHaveCSS('position', 'static')
  await page.getByRole('button', { name: 'Abrir atención comercial por WhatsApp' }).click()
  await expect(page.getByRole('complementary', { name: 'Atención comercial' }).getByRole('link').first()).toBeVisible()
})

test('the quotation controls fit an extremely narrow product dialog', async ({ page }) => {
  await page.setViewportSize({ width: 211, height: 330 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/productos/')
  const trigger = page.getByRole('button', { name: 'Ver detalles de Parihuelas de madera' })
  await trigger.click()
  const dialog = page.getByRole('dialog', { name: 'Parihuelas de madera' })
  await expect(dialog.getByRole('button', { name: 'Cerrar detalles' })).toBeFocused()
  await dialog.getByRole('combobox', { name: /^Modelo/ }).selectOption('1')
  await dialog.getByRole('combobox', { name: /^Medida/ }).selectOption('0')
  const quote = dialog.getByRole('link', { name: 'Consultar por WhatsApp' })
  await quote.focus()
  await expect(quote).toBeInViewport({ ratio: 1 })
  await expect(quote).toHaveAttribute('href', /Dos%20entradas.*Medida%20de%20referencia/)
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
})

test('the 440 × 956 home fits the hero copy, both actions and the sticky navigation', async ({ page }) => {
  await page.setViewportSize({ width: 440, height: 956 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  const hero = page.locator('.hero')
  for (const locator of [hero.locator('h1'), hero.locator('.hero__lead'), ...await hero.locator('.hero__actions a').all()]) {
    const rects = await locator.evaluate(element => {
      const text = document.createRange()
      text.selectNodeContents(element)
      return [element.getBoundingClientRect(), ...text.getClientRects()]
        .map(({ left, right, top, bottom }) => ({ left, right, top, bottom }))
    })
    for (const rect of rects) {
      expect(rect.left).toBeGreaterThanOrEqual(0)
      expect(rect.right).toBeLessThanOrEqual(440)
      expect(rect.top).toBeGreaterThan(68)
      expect(rect.bottom).toBeLessThanOrEqual(956)
    }
  }
  const logo = page.getByRole('link', { name: 'Machu Picchu Wood, Inicio' })
  const menu = page.getByRole('button', { name: 'Abrir menú' })
  for (const control of [logo, menu]) {
    const bounds = await control.boundingBox()
    expect(bounds?.width).toBeGreaterThanOrEqual(44)
    expect(bounds?.height).toBeGreaterThanOrEqual(44)
  }
  await expect(menu).toBeEnabled()
  await menu.focus()
  await expect(menu).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
  await expect(menu).toHaveCount(0)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Inicio' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()

  await page.setViewportSize({ width: 320, height: 640 })
  const [products, quote] = await Promise.all((await hero.locator('.hero__actions a').all()).map(link => link.boundingBox()))
  expect(quote?.y).toBeGreaterThan((products?.y ?? 0) + (products?.height ?? 0))
})

test('mobile and tablet service links leave both sections below the sticky header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const viewport of [{ width: 320, height: 640 }, { width: 440, height: 956 }, { width: 820, height: 1180 }]) {
    await page.setViewportSize(viewport)
    for (const service of ['aserrio', 'transporte']) {
      await page.goto('/')
      await page.locator(`.home-links a[href="/servicios/#${service}"]`).click()
      await expect(page).toHaveURL(new RegExp(`/servicios/#${service}$`))
      const destination = page.locator(`#${service}`)
      await destination.locator('img').evaluate(img => (img as HTMLImageElement).decode())
      const header = page.locator('.site-header')
      await expect.poll(async () => {
        const [target, bar] = await Promise.all([destination.boundingBox(), header.boundingBox()])
        return target && bar ? target.y - bar.y - bar.height : -1
      }).toBeGreaterThanOrEqual(0)
      await expect(destination.getByRole('heading')).toBeInViewport()
    }
  }
})

test('in short product dialogs scrolling the details leaves the close button and quote controls usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const viewport of [{ width: 440, height: 320 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(viewport)
    await page.goto('/productos/')
    const trigger = page.getByRole('button', { name: 'Ver detalles de Parihuelas de madera' })
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'Parihuelas de madera' })
    const close = dialog.getByRole('button', { name: 'Cerrar detalles' })
    const measure = dialog.getByLabel(/^Medida para cotizar/)
    const quote = dialog.getByRole('link', { name: 'Consultar por WhatsApp' })
    await expect(close).toBeFocused()
    await page.keyboard.press('Tab')
    const body = dialog.getByRole('region', { name: 'Galería y medidas del producto' })
    await expect(body).toBeFocused()
    await page.keyboard.press('End')
    await expect.poll(() => body.evaluate(element => element.scrollTop)).toBeGreaterThan(0)
    for (const control of [close, measure, quote]) {
      await expect(control).toBeInViewport({ ratio: 1 })
      await expect.poll(async () => (await control.boundingBox())?.height).toBeGreaterThanOrEqual(44)
    }
    await measure.selectOption('0')
    await expect(quote).toHaveAttribute('href', /Medida%20de%20referencia/)
    await page.keyboard.press('Escape')
    await expect(trigger).toBeFocused()
  }
})

test('mobile contact brings the invalid label, field and error clear of the header and map', async ({ page }) => {
  await page.setViewportSize({ width: 440, height: 320 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/contacto/#cotizacion')
  const form = page.locator('#cotizacion')
  const submit = form.getByRole('button', { name: 'Continuar en WhatsApp' })
  await expect(submit).toBeEnabled()
  await submit.press('Enter')
  const field = form.getByLabel(/^País/)
  await expect(field).toBeFocused()
  await expect(field).toHaveCSS('outline-style', 'solid')
  await expect(form.locator('#error-pais')).toBeInViewport({ ratio: 1 })
  const [label, bar, map, card] = await Promise.all([
    form.locator('label[for=cot-pais]').boundingBox(),
    page.locator('.site-header').boundingBox(),
    page.locator('.map-slot').boundingBox(),
    form.boundingBox(),
  ])
  expect(label?.y).toBeGreaterThan((bar?.y ?? 0) + (bar?.height ?? 0))
  expect(map?.y).toBeGreaterThan((card?.y ?? 0) + (card?.height ?? 0))
  await expect(page.locator('.commercial-toggle')).toHaveCount(0)
})

test('desktop keeps the header visible and anchor destinations clear, including catalogue descendants', async ({ page }) => {
  test.setTimeout(60_000)
  const header = page.locator('.site-header')
  const nav = header.getByRole('navigation', { name: 'Navegación principal' })
  const destination = page.locator('#transporte')
  for (const width of desktopWidths) {
    await page.setViewportSize({ width, height: 720 })
    await page.goto('/')
    await expect(nav.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
    await page.getByRole('link', { name: /^Transporte Transporte de madera rolliza/ }).click()
    await expect(page).toHaveURL(/\/servicios\/#transporte$/)
    await expect(nav.getByRole('link', { name: 'Servicios' })).toHaveAttribute('aria-current', 'page')
    await destination.locator('img').evaluate(image => (image as HTMLImageElement).decode())
    await expect.poll(async () => {
      const [anchor, sticky] = await Promise.all([destination.boundingBox(), header.boundingBox()])
      return !!anchor && !!sticky && sticky.y === 0 && anchor.y >= sticky.height
    }, { message: `La cabecera deja visible el bloque de Transporte a ${width}px` }).toBe(true)
  }
  await nav.getByRole('link', { name: 'Cotizar' }).click()
  await expect(page).toHaveURL(/\/contacto\/#cotizacion$/)
  await expect(page.locator('#cotizacion')).toBeInViewport()
  await page.goto('/catalogo/tahuari/')
  await expect(nav.getByRole('link', { name: 'Catálogo forestal' })).toHaveAttribute('aria-current', 'location')
})

test('service quotation links prefill their matching service and preserve edits', async ({ page }) => {
  for (const [service, title] of [['aserrio', 'Aserrío de madera'], ['transporte', 'Transporte de madera rolliza']]) {
    await page.goto('/servicios/')
    await page.locator(`#${service}`).getByRole('link', { name: 'Solicitar cotización' }).click()
    await expect(page).toHaveURL(new RegExp(`/contacto/\\?servicio=${service}#cotizacion$`))
    await expect(page.locator('#cot-interes')).toHaveValue('servicios')
    await expect(page.locator('#cot-mensaje')).toHaveValue(`Servicio solicitado: ${title}.\n`)
    await page.reload()
    await expect(page.locator('#cot-mensaje')).toHaveValue(`Servicio solicitado: ${title}.\n`)

    await page.locator('#cot-mensaje').fill('Necesito consultar la disponibilidad para un proyecto.')
    await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Cotizar' }).click()
    await expect(page).toHaveURL(/\/contacto\/#cotizacion$/)
    await expect(page.locator('#cot-mensaje')).toHaveValue('Necesito consultar la disponibilidad para un proyecto.')
  }
  await page.goto('/contacto/?servicio=desconocido#cotizacion')
  await expect(page.locator('#cot-interes')).toHaveValue('')
  await expect(page.locator('#cot-mensaje')).toHaveValue('')
})

test('small mobile screens keep the integrated logo, early products and the social cover photo', async ({ page }) => {
  for (const viewport of [{ width: 320, height: 640 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.locator('.site-header')).toHaveCSS('background-color', 'rgb(255, 253, 248)')
    await expect(page.locator('.brandmark')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    await page.getByRole('button', { name: 'Abrir menú' }).click()
    await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible()

    await page.goto('/productos/')
    await expect(page.locator('.product-picture').first()).toBeInViewport({ ratio: .45 })
    await page.goto('/responsabilidad-social/')
    const cover = page.locator('.rsc-hero__photo img')
    await expect(cover).toBeInViewport({ ratio: .45 })
    expect(await cover.evaluate(async image => {
      await (image as HTMLImageElement).decode()
      return (image as HTMLImageElement).naturalWidth
    })).toBeGreaterThan(0)
  }
})

test('contact embeds the published location beneath the direct channels on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/contacto/')
  const map = page.getByRole('region', { name: 'Ubicación del aserradero' })
  await expect(map.getByRole('link', { name: 'Ver ubicación en Google Maps' })).toHaveAttribute('href', contact.map)
  await map.scrollIntoViewIfNeeded()
  await expect(map.locator('iframe')).toHaveAttribute('src', contact.mapEmbed)
  const [location, quote] = await Promise.all([map.boundingBox(), page.locator('#cotizacion').boundingBox()])
  expect(location!.x + location!.width).toBeLessThan(quote!.x)
  for (const entry of contact.whatsapp) {
    await expect(page.locator('.contact-info').getByRole('link', { name: entry.label })).toHaveAttribute('href', `https://wa.me/${entry.number}`)
  }
})

test('both road videos load only after an explicit play action', async ({ page }) => {
  await page.goto('/responsabilidad-social/')
  const gallery = page.getByRole('region', { name: 'Galería de Habilitación de carreteras' })
  const videos = gallery.getByRole('button', { name: /^Seleccionar video / })
  await expect(videos).toHaveCount(2)
  await expect(gallery.locator('video')).toHaveCount(0)

  for (const choice of await videos.all()) {
    await choice.click()
    await expect(gallery.locator('video')).toHaveCount(0)
    await expect(gallery.getByRole('button', { name: 'Reproducir video' }).locator('img')).toHaveAttribute('src', /_portada\.webp$/)
    await gallery.getByRole('button', { name: 'Reproducir video' }).click()
    const video = gallery.locator('video')
    await expect(video).toHaveCount(1)
    await expect.poll(() => video.evaluate(element => element.currentTime)).toBeGreaterThan(0)
    await expect.poll(() => video.evaluate(element => element.videoWidth)).toBeGreaterThan(0)
    await gallery.getByRole('button', { name: /^Seleccionar foto / }).first().click()
    await expect(gallery.locator('video')).toHaveCount(0)
  }
})

test('all direct species routes contain matching titles, all technical rows and canonical URLs', async ({ page }) => {
  let total = 0
  for (const item of species) {
    const path = `/catalogo/${item.slug}/`
    expect((await page.goto(path))?.status()).toBe(200)
    await expect(page.getByRole('heading', { name: item.nombre, exact: true, level: 1 })).toBeVisible()
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://machupicchuwood.com.pe${path}`)
    const rows = [item.caracteristicas, item.fisicas, item.mecanicas, item.trabajo, item.usos].flat()
    const actual = await page.locator('table tbody tr').evaluateAll(entries =>
      entries.map(row => [...row.querySelectorAll('th, td')].map(cell => cell.textContent?.trim())),
    )
    expect(actual, item.slug).toEqual(rows.map(row => row.map(value => value.trim())))
    total += actual.length
  }
  expect(total).toBe(177)
})

test('static navigation and direct WhatsApp remain available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })
  await context.route('https://www.google.com/maps/embed?**', route => route.fulfill({ body: '' }))
  try {
    const page = await context.newPage()
    await page.goto((process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3400') + '/contacto/')
    await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Continuar en WhatsApp' })).toBeDisabled()
    await expect(page.locator('aside a[href="https://wa.me/51998412111"]')).toBeVisible()
  } finally {
    await context.close()
  }
})

test('static export includes canonical sitemap and legacy pages', async ({ page, request }) => {
  test.skip(!process.env.STATIC_SITE_TEST, 'Requiere servir .output/public')
  const sitemap = await request.get('/sitemap.xml')
  const robots = await request.get('/robots.txt')
  expect(sitemap.ok()).toBe(true)
  expect([...((await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g))].map(match => match[1])).toEqual(routes.map(path => siteOrigin + path))
  expect(await robots.text()).toContain('Sitemap: https://machupicchuwood.com.pe/sitemap.xml')
  for (const item of navigation) for (const alias of item.legacy) {
    const entry = await request.get(alias)
    expect(entry.status(), alias).toBe(200)
    expect(await entry.text(), alias).toContain(`url=${item.path}`)
  }
  await page.goto('/contacto.html')
  await expect(page).toHaveURL(/\/contacto\/$/)
  const missing = await request.get('/catalogo/especie-inexistente/')
  expect(missing.status()).toBe(404)
})

test('canonical pages have unique SEO data, valid internal links and exported assets', async ({ browser, request }) => {
  test.skip(!process.env.STATIC_SITE_TEST, 'Requiere servir .output/public')
  test.setTimeout(90_000)
  const base = process.env.PLAYWRIGHT_BASE_URL!
  const context = await browser.newContext({ javaScriptEnabled: false })
  const pages = new Map<string, { ids: string[]; links: string[] }>()
  const titles = new Set<string>()
  const descriptions = new Set<string>()
  const resources = new Set(Object.values(assets).map(asset => asset.src))
  try {
    const page = await context.newPage()
    for (const path of routes) {
      expect((await page.goto(base + path))?.status(), path).toBe(200)
      const seo = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name=description]')?.getAttribute('content'),
        canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
        og: Object.fromEntries([...document.querySelectorAll('meta[property^="og:"]')].map(meta => [
          meta.getAttribute('property'), meta.getAttribute('content'),
        ])),
        ids: [...document.querySelectorAll('[id]')].map(el => el.id),
        links: [...document.querySelectorAll('a[href]')].map(el => (el as HTMLAnchorElement).href),
        assets: [
          ...[...document.querySelectorAll('img[src], source[src], video[src], video[poster], link[rel=icon]')].flatMap(el =>
            ['src', 'poster', 'href'].flatMap(attribute => el.getAttribute(attribute) ?? []),
          ),
          ...[...document.querySelectorAll('img[srcset], source[srcset]')].flatMap(el =>
            el.getAttribute('srcset')!.split(',').map(candidate => candidate.trim().split(/\s+/)[0]!),
          ),
        ],
      }))
      expect(seo.title, path).not.toBe('')
      expect(seo.description, path).toBeTruthy()
      expect(seo.canonical, path).toBe(siteOrigin + path)
      expect(seo.og['og:url'], path).toBe(seo.canonical)
      expect(seo.og['og:title'], path).toBe(seo.title)
      expect(seo.og['og:description'], path).toBe(seo.description)
      expect(seo.og['og:image'], path).toMatch(/^https:\/\/machupicchuwood\.com\.pe\//)
      resources.add(new URL(seo.og['og:image']!).pathname)
      for (const asset of seo.assets) resources.add(asset)
      titles.add(seo.title)
      descriptions.add(seo.description!)
      pages.set(path, seo)
    }
    expect(titles.size).toBe(routes.length)
    expect(descriptions.size).toBe(routes.length)
    for (const [path, { links }] of pages) for (const link of links) {
      const url = new URL(link)
      if (url.origin !== base) continue
      const destination = pages.get(url.pathname)
      expect(destination, `${path} -> ${link}`).toBeDefined()
      if (url.hash) expect(destination?.ids, `${path} -> ${link}`).toContain(decodeURIComponent(url.hash.slice(1)))
    }
    for (const resource of resources) {
      const response = await request.head(resource)
      expect(response.status(), resource).toBe(200)
      expect(Number(response.headers()['content-length']), resource).toBeGreaterThan(0)
      await response.dispose()
    }
  } finally {
    await context.close()
  }
})
