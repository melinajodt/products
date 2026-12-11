const search = document.getElementById('search')
const _li = document.querySelector('#list')
const _main = document.querySelector('main')
let skip = 0
let _inp = ''
let cartTotal = 0


async function getData(url) {

    try {
        let x = await fetch(url)

        if (x.ok) {

            let temp = await x.json()
            return temp

        }
        else {

            throw new Error('Failed to fetch data')

        }

    }

    catch (err) {

        console.error(err);


    }

}


async function displayMainPage(skip, _inp) {

    _main.innerHTML = ''

    let data = await getData("https://dummyjson.com/products/search?q=" + _inp + "&limit=10&skip=" + skip)

    data.products.map((val) => {

        const _art = document.createElement('article')

        _art.innerHTML = `

         <figure>
                <span>#${String(val.id).padStart(3, '0')}</span>
                <button class="wish-btn" aria-label="Add to wishlist">
                    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
                </button>
                <img src=${val.images[0]}
                    alt="${val.title}">
            </figure>
            <div>
                <h3>${val.title}</h3>
                <h4>$${val.price}</h4>
                <p>${val.description}</p>
                <button class="add-btn">Add to Cart</button>
            </div>


        `
        _main.append(_art)


    })


    //pagination//

    let _page = Math.ceil(data.total / 10)

    _li.innerHTML = ''

    for (let i = 1; i <= _page; i++) {

        let l = document.createElement('li')

        l.innerText = i

        _li.append(l)

    }


    _liPage = document.querySelectorAll('#list>li')

    _liPage.forEach((val) => {


        val.addEventListener('click', () => {

            skip = ((+(val.innerText)) - 1) * 10

            displayMainPage(skip, search.value)

        })


    })



}

displayMainPage(0, '')


search.addEventListener('keyup', () => {
    let temp = search.value
    displayMainPage(0, temp)

})


/* ==============================
   ✨ ADDITIVE UI ENHANCEMENTS
   (does not touch logic above)
   ============================== */

// Cart counter — event delegation on product cards
document.getElementById('cartCount')
const cartCountEl = document.getElementById('cartCount')

_main.addEventListener('click', (e) => {

    if (e.target.classList.contains('add-btn')) {
        cartTotal++
        cartCountEl.innerText = cartTotal
        // restart pop animation
        cartCountEl.style.animation = 'none'
        void cartCountEl.offsetWidth
        cartCountEl.style.animation = ''
        e.target.innerText = '✓ Added!'
        setTimeout(() => (e.target.innerText = 'Add to Cart'), 1200)
    }

    if (e.target.closest('.wish-btn')) {
        e.target.closest('.wish-btn').classList.toggle('liked')
    }

})

// Active pagination indicator
_li.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        document.querySelectorAll('#list>li').forEach(li => li.classList.remove('active'))
        e.target.classList.add('active')
    }
})

// Mobile navigation toggle
const navToggle = document.getElementById('navToggle')
const nav = document.getElementById('nav')

navToggle.addEventListener('click', () => {
    nav.classList.toggle('open')
    navToggle.classList.toggle('open')
})

// Header search icon → focus the search input
document.getElementById('searchJump').addEventListener('click', () => {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => search.focus(), 500)
})

// Active nav link highlight
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'))
        link.classList.add('active')
    })
})