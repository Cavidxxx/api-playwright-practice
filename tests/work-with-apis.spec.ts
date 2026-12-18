import { test, expect } from '@playwright/test'
import tags from '../test-data/tags.json'

const email = process.env.TEST_USER_EMAIL
const password = process.env.TEST_USER_PASSWORD

if (!email || !password) {
  throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD must be defined in .env')
}

test('validation', async ({ page }) => {
  await page.route('*/**/api/tags', async route => {
    await route.fulfill({
      json: tags
    })
  })
  await page.route('*/**/api/articles*', async route => {
    const response = await route.fetch()
    const responseJSON = await response.json()
    responseJSON.articles[0].title = 'This is a MOCK title for the article'
    responseJSON.articles[0].description = 'This is a MOCK description for the article'
    await route.fulfill({
      json: responseJSON
    })
  })

  await page.goto('/')
  await expect(page.locator('.navbar-brand')).toHaveText(/conduit/)
  await expect(page.locator('.sidebar .tag-pill')).toContainText(['Automation', 'Playwright'])
  await expect(page.locator('.preview-link h1').first()).toContainText('This is a MOCK title for the article')
  await expect(page.locator('.preview-link p').first()).toContainText('This is a MOCK description for the article')
})

test('Delete article', async ({ page, request }) => {

  const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      "user": {
        "email": email,
        "password": password
      }
    }
  })
 expect(loginResponse.status()).toBe(200)
  const responseLoginJSON = await loginResponse.json()
  const token = responseLoginJSON.user.token
  const newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
    data: {
      "article": {
        "title": 'Has Title',
        "description": "Has description",
        "body": "Has body",
        "tagList": []
      }
    },
    headers: {
      Authorization: `Token ${token}`
    }
  })
  expect(newArticleResponse.status()).toBe(201)
  await page.goto('/')
  // await page.getByText('Sign in').click()
  // await page.getByRole('textbox', { name: 'Email' }).fill(email)
  // await page.getByRole('textbox', { name: 'Password' }).fill(password)
  // await page.getByRole('button', { name: 'Sign in ' }).click()

  await expect(page.locator('.preview-link h1').first()).toContainText('Has Title')
  await page.getByText('Has Title').click()
 const responsePromise = page.waitForResponse('**/api/articles?limit=10&offset=0')
  await page.getByRole('button', { name: "Delete Article" }).first().click()
  await responsePromise
  await expect(page.locator('.preview-link h1').first()).not.toContainText('Has Title')

})

test('Create Article', async ({ page, request }) => {
  await page.goto('/')
  // await page.getByText('Sign in').click()
  // await page.getByRole('textbox', { name: 'Email' }).fill(email)
  // await page.getByRole('textbox', { name: 'Password' }).fill(password)
  // await page.getByRole('button', { name: 'Sign in' }).click()

  await page.getByText('New Article').click()
  await page.getByRole('textbox', { name: 'Article Title' }).fill('Playwright is awesome')
  await page.getByRole('textbox', { name: 'What\'s this Article about?' }).fill(' We can use APIs in Playwright')
  await page.getByRole('textbox', { name: 'Write your article (in markdown)' }).fill('Automate any web application in Playwright')
  const createArticleResponsePromise = page.waitForResponse('**/api/articles/')
  await page.getByRole('button', { name: 'Publish Article' }).click()
  const createArticleResponse = await createArticleResponsePromise
  const articleResponseJSON = await createArticleResponse.json()
  const slugID = articleResponseJSON.article.slug



  await expect(page.locator('.article-page h1')).toContainText('Playwright is awesome')
  await page.getByText('Home').first().click()
  await expect(page.locator(' .article-preview h1').first()).toContainText('Playwright is awesome')

  const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      "user": {
        "email": email,
        "password": password
      }
    }
  })
  expect(loginResponse.status()).toBe(200)
  const responseLoginJSON = await loginResponse.json()
  const token = responseLoginJSON.user.token

  const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`, {
    headers: {
      Authorization: `Token ${token}`
    }
  })
  await expect(deleteResponse.status()).toBe(204)



})






