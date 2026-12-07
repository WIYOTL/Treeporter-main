import { test, expect } from '@playwright/test'
import { zipSync } from 'fflate'

test.describe('Treeporter - Parcours de démonstration', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('affiche l\'écran de connexion au chargement', async ({ page }) => {
    await expect(page.locator('.app-title')).toHaveText('Treeporter')
    await expect(page.locator('.app-subtitle')).toBeVisible()
  })

  test('peut entrer en mode démo sans token', async ({ page }) => {
    await page.getByRole('button', { name: /Démo/i }).click()
    // L'écran de transfert doit apparaître
    await expect(page.locator('.h1').first()).toHaveText('Zone de transfert')
  })

  test('le bouton Quitter la démo ramène à l\'accueil', async ({ page }) => {
    await page.getByRole('button', { name: /Démo/i }).click()
    await expect(page.locator('.h1').first()).toHaveText('Zone de transfert')

    await page.getByRole('button', { name: /Quitter la démo/i }).click()
    // Retour à l'écran de connexion
    await expect(page.locator('.app-subtitle')).toBeVisible()
  })

  test('le footer affiche la version', async ({ page }) => {
    await expect(page.locator('.app-footer')).toBeVisible()
    await expect(page.locator('.app-footer')).toContainText('v2.1.2')
  })

  test('le sélecteur de langue bascule en anglais', async ({ page }) => {
    await page.locator('.language-switcher-option').nth(1).click()
    await expect(page.locator('.app-subtitle')).toContainText('Any device')
  })

  test('le bouton Ajouter ouvre l\'ActionSheet avec 3 options', async ({ page }) => {
    await page.getByRole('button', { name: /Démo/i }).click()
    await expect(page.locator('.h1').first()).toHaveText('Zone de transfert')

    // Cliquer sur Ajouter dans la dropzone
    await page.locator('.dock-dropzone-btn').click()

    // L'ActionSheet doit proposer Fichiers, Dossier, Archive
    await expect(page.locator('.action-sheet')).toBeVisible()
    await expect(page.locator('.action-sheet-option').nth(0)).toContainText('Fichiers')
    await expect(page.locator('.action-sheet-option').nth(1)).toContainText('Dossier complet')
    await expect(page.locator('.action-sheet-option').nth(2)).toContainText('Archive')
  })

  test('extrait une archive ZIP dans un worker', async ({ page }) => {
    await page.getByRole('button', { name: /Démo/i }).click()
    await page.locator('.dock-dropzone-btn').click()
    await page.locator('.action-sheet-option').nth(2).click()
    await page.locator('input[accept^=".zip"]').setInputFiles({
      name: 'project.zip',
      mimeType: 'application/zip',
      buffer: Buffer.from(zipSync({ 'docs/readme.txt': new TextEncoder().encode('hello') })),
    })

    await expect(page.locator('.folder-row')).toContainText('docs')
    await expect(page.locator('.ticket-path')).toHaveText('readme.txt')
  })

  test('les erreurs longues restent lisibles sur un petit écran mobile', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.route('https://api.github.com/user', (route) =>
      route.fulfill({
        status: 403,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'A'.repeat(240) }),
      })
    )

    await page.locator('input[type="password"]').fill('invalid-token')
    await page.locator('.btn-primary').click()

    const errorBanner = page.locator('.banner-error').last()
    await expect(errorBanner).toBeVisible()
    const dimensions = await errorBanner.evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
      height: element.getBoundingClientRect().height,
    }))
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth)
    expect(dimensions.height).toBeGreaterThan(40)
  })

  test('la confirmation reste défilable sur un petit écran en paysage', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.getByRole('button', { name: /Démo/i }).click()
    await page.locator('input[type="file"]').first().setInputFiles({
      name: 'mobile-test.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('mobile'),
    })
    await expect(page.locator('.ticket')).toBeVisible()
    await page.locator('.dock-toolbar-actions .btn-ghost').click()

    const modal = page.locator('.confirm-modal')
    await expect(modal).toBeVisible()
    await page.setViewportSize({ width: 320, height: 240 })
    expect(await modal.evaluate((element) => getComputedStyle(element).overflowY)).toBe('auto')
    const bounds = await modal.boundingBox()
    expect(bounds).not.toBeNull()
    expect(bounds!.height).toBeLessThanOrEqual(224)

    const confirmButton = modal.locator('.confirm-modal-actions .btn').first()
    await confirmButton.scrollIntoViewIfNeeded()
    await expect(confirmButton).toBeVisible()
  })
})

test.describe('Treeporter - Accessibilité', () => {
  test('le zoom est réactivé (pas de maximum-scale=1)', async ({ page }) => {
    await page.goto('/')
    const viewport = await page.locator('meta[name="viewport"]').getAttribute('content')
    expect(viewport).not.toContain('maximum-scale=1')
    expect(viewport).toContain('viewport-fit=cover')
  })
})