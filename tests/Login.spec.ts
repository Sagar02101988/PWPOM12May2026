import {test,expect} from '@playwright/test'
import LoginPage from '../pages/LoginPage'
import ProductListPage from '../pages/ProductListPage'
import {items} from '../test-data/items.json'

let loginPage:LoginPage
let listPage:ProductListPage

test.describe('Place Order.....', ()=>{
    test.beforeEach(async({page})=>{
        await page.goto('/')
        loginPage=new LoginPage(page)
        listPage=new ProductListPage(page)
        await loginPage.loginIntoApp('standard_user','secret_sauce')
    })

    items.array.forEach((item,index) => {
        test(`Add Item ${index}+1`,async({page})=>{
            await listPage.addItemToCart(items[index].Name)
            await listPage.ViewCartPage()
        })
    });
    test.skip('Add items .....' , async({page})=>{
        
        await listPage.addItemsToCart()
        //await listPage.ViewCartPage()
    })

    test.skip('View order  .....' , async({page})=>{
        
        //await listPage.addItemsToCart()
        await listPage.ViewCartPage()
    })
})