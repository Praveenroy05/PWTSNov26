import {test, expect} from '@playwright/test'

// test() - Help us in terms of writing the test case
// expect() - Help us in terms of writing the assertion

test("Page Fixture", async function({page}){
    await page.goto("https://google.com/")
})

test("Browser Fixture", async function({browser}){
    
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://google.com/")

    const page1 = await context.newPage()
    await page1.goto("https://facebook.com/")

    const page2 = await context.newPage()
    await page2.goto("https://linkedin.com/")

})


// Fixture - Global Object inside playwright which help us in terms of 
// setting up and tear down


// page
// browser
// context
// request - API

/*

1. "page" fixture will identify ONLY a specific/single page on the browser wheras
"browser" fixture will represent the complete browser instance, it may have more
than one page as well.

2. "page" fixture will automatically launch the browser and create a single 
page on the browser whereas "browser" fixture will not have a capability of
launching the browser automatically.


*/
