import {test, expect} from '@playwright/test'

// test() - Help us in terms of writing the test case
// expect() - Help us in terms of writing the assertion

test("Login into application using correct credentials", async ({page})=>{
    // Launch the URL
    // Fill the username
    // Fill the password
    // Click on login button
    // Validate if the login is successful or not

    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("#username").fill("student")
    await page.locator("#password").fill("Password123")
    const submitBtn = page.locator("#submit")
    await submitBtn.click()

    await expect(page.locator("h1.post-title")).toHaveText("Logged In Successfully")

})
// async-await 

// Promise - pending, success, rejected

// JS & TS - asynchronous in nature

