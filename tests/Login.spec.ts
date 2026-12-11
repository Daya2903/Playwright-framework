import {test} from '@fixtures/pagefixtures'
import {ENV} from '../config/envconfig'

test('Login',async({page})=>{
await page.goto('/')
console.log(process.env.BASE_URL+" env file");
console.log(ENV.baseUrl);
console.log(ENV.email);

console.log(ENV.pwd);


})
