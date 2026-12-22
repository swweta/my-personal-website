const pages={
home:'Home',portfolio:'Portfolio',blog:'Blog',student:'Student life',travel:'Travel',camping:'Camping',cooking:'Cooking',books:'Books'
}
const intro={
portfolio:['My portfolio','I’m Sweta Thapa. I write, take photographs and work with code. Here are a few things I’ve been building and learning.'],
blog:['The diary','Student life abroad, places I want to remember and the occasional thought that won’t leave me alone.'],
student:['Life as an international student','Notes on studying abroad and the little things that make a place feel like home.'],
travel:['Travel stories','A photo album with room for the things that happened outside the frame.'],
camping:['Camping notes','For nights under canvas and mornings when the kettle is the first thing out of the car.'],
cooking:['From the kitchen','Simple recipes for a student kitchen.'],
books:['The bookshelf','Reading suggestions for anyone thinking about home, belonging and the places we carry with us.']
}
// Add new entries at the top using [section, title, short preview, full text].
const posts=[
['student','What I want to remember','A note to my future self about studying abroad.','Dear future me,\n\nYou’ll probably remember the big dates. But will you remember what an ordinary Tuesday looked like? What did you cook between classes? Who did you call on the way home? Which words did you start saying in a new accent?\n\nThat’s why I’m keeping this diary. I want a place for the small details of being an international student, while they’re still ordinary enough to forget.\n\nWith love,\nSweta'],
['travel','A postcard from Lake Tahoe','Blue water, a little island and two peace signs.','The first thing I notice in this photograph is how much sky there is. Then the tiny island, the dark line of trees and the patch of light on the opposite shore. And there I am, right in the middle, holding up two peace signs.\n\nA little piece of Lake Tahoe to look back at.'],
['camping','A page for the campsite','Five things worth writing down before packing up.','Where did the last patch of sunlight land? What was the first sound after the tent went quiet? What did we cook, and what would we bring again? Who made everyone laugh? What would I forget if I only kept the photos?\n\nA few questions for my next night outdoors.'],
['cooking','A mug of ginger chiya','One saucepan, one mug and ten quiet minutes.','For one mug, gather ¾ cup water, ½ cup milk, 1 teaspoon loose black tea, two thin slices of ginger and sugar to taste.\n\nCrush the ginger lightly and simmer it in the water for 3 minutes. Add the tea and simmer for another minute. Pour in the milk, lower the heat and watch the pan as the tea rises. Simmer gently for 2 minutes, strain into a mug and sweeten to taste.'],
['books','The Namesake · Jhumpa Lahiri','For readers who have ever had to explain their name.','Start here for a family story about moving between cultures. Gogol grows up in the United States with Bengali parents, and the meaning of his name keeps changing as he grows older. A question to take into the book: who gets to decide what a name means?'],
['books','A Field Guide to Getting Lost · Rebecca Solnit','Essays to take along on a slow journey.','Solnit moves between landscapes, memories and art to explore uncertainty. Pick this up if you like essays whose paths wander and the idea of reading one chapter at a time between trips.']
]
const projects=[['Internship application tracker','A project for organizing internship applications.','internship-application-tracker'],['SQL lab','Database exercises and SQL practice.','SQL-Lab-Exercise'],['Python lab','A collection of Python programming exercises.','Python-Lab-Assignment']]
const slug=p=>p[1].toLowerCase().replace(/[^a-z0-9]+/g,'-')
const main=document.querySelector('main')
function render(){
const key=location.hash.slice(1)||'home',post=posts.find(p=>slug(p)===key),section=post?post[0]:Object.hasOwn(pages,key)?key:'home'
document.querySelector('nav').innerHTML=Object.entries(pages).map(([k,v])=>`<a href="#${k}" ${section===k?'aria-current="page"':''}>${v}</a>`).join('')
const card=p=>`<article><small>${pages[p[0]]}</small><h3><a href="#${slug(p)}">${p[1]}</a></h3><p>${p[2]}</p></article>`
const photo='<img src="lake.webp" alt="Sweta smiling above a blue lake surrounded by wooded mountains">'
document.title=(post?.[1]||pages[section])+' | Sweta’s Chronicles'
if(post)main.innerHTML=`<div class="wrap page"><a href="#${section}">${pages[section]}</a><h1>${post[1]}</h1>${section==='travel'?photo:''}${post[3].split('\n\n').map(t=>'<p>'+t.replaceAll('\n','<br>')+'</p>').join('')}<a class="button" href="#blog">All diary entries</a></div>`
else if(section==='home')main.innerHTML=`<div class="hero"><div class="wrap"><div><small>✧ &nbsp; A galaxy of my thoughts</small><h1>Hi, I’m <i>Sweta.</i></h1><p>Welcome to my digital diary. I’m an international student writing about life away from home, weekends outdoors, recipes and the books I carry along.</p><a class="button" href="#blog">Read my diary</a></div><figure>${photo}<figcaption>Just documenting to look back at ♡</figcaption><svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#92234b" stroke-width="2"><circle cx="50" cy="50" r="46" fill="#ffeced"/><circle cx="50" cy="50" r="40" stroke-dasharray="2 3"/><path d="M19 62L43 31 57 51 67 40 82 62Z M35 42L42 46 48 39 M30 69H70M39 75H61"/><circle cx="61" cy="28" r="6"/></svg></figure></div></div><section class="wrap"><h2>From my diary</h2><div class="list">${posts.slice(0,3).map(card).join('')}</div><a href="#blog">Browse all entries</a></section>`
else main.innerHTML=`<div class="wrap page"><small>Sweta’s Chronicles</small><h1>${intro[section][0]}</h1><p>${intro[section][1]}</p>${section==='portfolio'?projects.map(([title,desc,url])=>`<article><h3>${title}</h3><p>${desc}</p><a href="https://github.com/swweta/${url}">View on GitHub</a></article>`).join(''):posts.filter(p=>section==='blog'||p[0]===section).map(card).join('')}</div>`
main.focus({preventScroll:true});window.scrollTo(0,0)
}
window.addEventListener('hashchange',render);render()
