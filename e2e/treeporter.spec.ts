import { test, expect } from '@playwright/test'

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
    await expect(page.locator('.app-footer')).toContainText('v2.1.1')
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
})

test.describe('Treeporter - Accessibilité', () => {
  test('le zoom est réactivé (pas de maximum-scale=1)', async ({ page }) => {
    await page.goto('/')
    const viewport = await page.locator('meta[name="viewport"]').getAttribute('content')
    expect(viewport).not.toContain('maximum-scale=1')
    expect(viewport).toContain('viewport-fit=cover')
  })
})