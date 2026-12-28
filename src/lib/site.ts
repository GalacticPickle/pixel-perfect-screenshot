import house from '@/assets/summit-house.asset.json';
import coffee from '@/assets/oak-coffee.asset.json';
import fitness from '@/assets/velocity-athlete.asset.json';
export const images = { house: house.url, coffee: coffee.url, fitness: fitness.url };
export const packages = [
  {name:'Classic', price:300, description:'A beautiful starting point.', features:['1-page website','Business information','Photos and descriptions','Contact information','Mobile-friendly design']},
  {name:'Advanced', price:500, description:'More room for your business to grow.', features:['Multiple pages','Custom website design','Photo galleries','Contact form','Mobile-friendly design','Basic animations']},
  {name:'Premium', price:800, description:'Your vision, without compromise.', features:['Everything in Advanced','Advanced animations','Custom layouts','Interactive features','Extra customization','Priority support']},
] as const;
export const demos = [
 {slug:'oak-and-ember', name:'Oak and Ember Coffee', tier:'Classic', summary:'A warm welcome for your neighborhood coffee spot.', image:images.coffee, theme:'coffee'},
 {slug:'summit-realty', name:'Summit Realty Group', tier:'Advanced', summary:'A fresh perspective on finding a place to call home.', image:images.house, theme:'realty'},
 {slug:'velocity-performance', name:'Velocity Performance', tier:'Premium', summary:'An energetic experience built to move people.', image:images.fitness, theme:'fitness'},
] as const;
export function pageHead(title:string, description:string, image?:string) { return {meta:[{title:`${title} | Business Bloom`},{name:'description',content:description},{property:'og:title',content:`${title} | Business Bloom`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},...(image ? [{property:'og:image',content:image},{name:'twitter:image',content:image}] : [])]}; }
