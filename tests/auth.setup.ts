import { test as setup, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs'

const authFile = path.join(__dirname, '../playwright/.auth/user.json')

const email = process.env.TEST_USER_EMAIL
const password = process.env.TEST_USER_PASSWORD

if (!email || !password) {
    throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD must be defined in .env')
}

setup('authenticate', async ({ page, request }) => {
    if (fs.existsSync(authFile)) {
        const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
            data: {
                "user": {
                    "email": email,
                    "password": password
                }
            }
        })
        expect((loginResponse).status()).toEqual(200)
        const responseLoginJSON = await loginResponse.json()
        const token = responseLoginJSON.user.token

        const storageStateFile = JSON.parse(fs.readFileSync(authFile, 'utf-8'))
        storageStateFile.origins[0].localStorage[0].value = token
        fs.writeFileSync(authFile, JSON.stringify(storageStateFile, null, 2))

    } else {
        await page.goto('/')
        await page.getByText('Sign in').click()
        await page.getByRole('textbox', { name: 'Email' }).fill(email)
        await page.getByRole('textbox', { name: 'Password' }).fill(password)
        await page.getByRole('button', { name: 'Sign in ' }).click()

        await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible()

        // End of authentication steps.

        await page.context().storageState({ path: authFile })

    }
});