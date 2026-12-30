import {chromium} from 'playwright'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage()
await p.route('https://maps.google.com/**',r=>r.abort())
await p.goto('http://localhost:5173')
await p.waitForSelector('h1',{timeout:5000})
for(const width of [1440,1024,768,390,320]){
await p.setViewportSize({width,height:850})
console.log(width,await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('.actions').offsetHeight]))
}
await p.click('.toggle')
await p.click('nav a[href="#Services"]')
await p.click('article button')
const draft=async()=>decodeURIComponent(await p.getAttribute('dialog a','href'))
if(!(await draft()).includes('Party Makeup at the salon')) throw Error('Missing salon service')
await p.getByLabel('At Home').check()
if(await p.getAttribute('dialog a','href')) throw Error('Empty area accepted')
await p.fill('.address input','Bandra West')
if(!(await draft()).includes('Party Makeup at home') || !(await draft()).includes('Bandra West')) throw Error('Home draft incorrect')
await p.getByLabel('At Salon').check()
if((await draft()).includes('Bandra West')) throw Error('Area leaked')
await p.keyboard.press('Escape')
await p.click('.homeBooking')
if(!await p.getByLabel('At Home').isChecked() || await p.inputValue('.address input')) throw Error('Home shortcut incorrect')
console.log('Appointment checks passed')
await p.keyboard.press('Escape')
await p.click('.gallery button')
await p.waitForSelector('dialog .preview',{timeout:5000})
}finally{await b.close()}

