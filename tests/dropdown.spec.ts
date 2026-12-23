// Drop Down

// 2 Types of DD

// 1. Static Drop Down - The value will never change - Gender/Country
    // a. Single select DD
    // b. Multi Select DD


// 2. Dynamic Drop Down - The value will be changable - electronics
    // a. Single select DD
    // b. Multi Select DD


// Development of DD

// 1. Using <select> tag
// 2. NON select tag - div, span, li, ul,......


// 1. DD developed using <select> tag
// Step by step procedure to handle this

// 1. Launch the url
// 2. Locate the drop down element by writing the locator
// 3. Get the values/option from the drop down by using - selectOption("value as an attribute")
    // It also accepts 3 different optional parameter - {value, or label or index}

// Example: page.locator("").selectOption("AL")
// selectOption({value: "AL"} or {label: "India"} or {index:13})

// 4. If the DD is multi-select - selectOption(["AS", "BS", "CS"])
// selectOption(["AL", {value: "AL"} , {label: "India"} , {index:13}])
// index starts with 0.

//****************************************************************** */


// 2. DD developed using NON <select> tag
// Step by step procedure to handle this


// 1. Launch the url
// 2. Locate and click on the drop down element
// 3. Locate the option that we are trying to select from the drop down
// 4. Click on the identified element in the step -3

//****************************************************************** */


import {test, expect} from '@playwright/test'

test("Handling the DD developed using select tag", async ({page})=>{
    await page.goto("https://practice.expandtesting.com/dropdown")

    const countryDD = page.locator("#country")

    await countryDD.selectOption("AO")
    // assertion - toHaveValue("value")
    await expect(countryDD).toHaveValue("AO")

    await countryDD.selectOption({value:'BS'})
    
    await countryDD.selectOption({label:'Austria'})
    await expect(countryDD).toHaveValue("AT")

    await countryDD.selectOption({index: 151})

    // Multi-select

    await page.goto("https://demoqa.com/select-menu")

    const carDD = page.locator("#cars")

    await carDD.selectOption(["saab", "audi"])
    await expect(carDD).toHaveValues(["saab", "audi"])

    await carDD.selectOption([{value:'volvo'}, {label:'Opel'}, {index: 3}])
   
})

// Assignment - 2:
// Complete the test case for DD - NON select - https://demoqa.com/select-menu

test("Handling DD developed using NON select tag", async ({page})=>{
    await page.goto("https://demoqa.com/select-menu")
    await page.locator("#withOptGroup").click()

    await page.getByText("A root option", {exact:true}).click()
    await page.waitForTimeout(3000)


    await page.locator("#withOptGroup").click()
    await page.locator("#react-select-2-option-0-0").click()
    await page.waitForTimeout(3000)


})