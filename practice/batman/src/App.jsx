import { createContext, useContext, useMemo, useState } from 'react'
import { Link, Outlet, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router'

const StoreContext = createContext(null)

const products = [
  { id: 'everyday-tee', name: 'The Everyday Tee', category: 'women', type: 'Tops', price: 38, color: 'Chalk / 4 colors', badge: 'BESTSELLER', image: 'photo-1521572163474-6864f9cf17ab' },
  { id: 'weekend-shirt', name: 'Weekend Linen Shirt', category: 'men', type: 'Shirts', price: 84, color: 'Soft blue / 3 colors', badge: 'JUST IN', image: 'photo-1598033129183-c4f50c736f10' },
  { id: 'cloud-knit', name: 'Cloud Knit Sweater', category: 'women', type: 'Knitwear', price: 112, color: 'Oatmeal / 2 colors', badge: '', image: 'photo-1576566588028-4147f3842f27' },
  { id: 'everyday-tote', name: 'Everyday Market Tote', category: 'accessories', type: 'Accessories', price: 42, color: 'Natural / 2 colors', badge: 'MADE TO LAST', image: 'photo-1590874103328-eac38a683ce7' },
  { id: 'relaxed-trouser', name: 'Relaxed Cotton Trouser', category: 'men', type: 'Bottoms', price: 96, color: 'Stone / 3 colors', badge: '', image: 'photo-1473966968600-fa801b869a1a' },
  { id: 'ribbed-tank', name: 'Ribbed Everyday Tank', category: 'women', type: 'Tops', price: 34, color: 'Terracotta / 4 colors', badge: '', image: 'photo-1503342217505-b0a15ec3261c' },
  { id: 'weekender-bag', name: 'The Weekender', category: 'accessories', type: 'Accessories', price: 128, color: 'Olive / 2 colors', badge: 'LOW IMPACT', image: 'photo-1553062407-98eeb64c6a62' },
  { id: 'classic-overshirt', name: 'Classic Cotton Overshirt', category: 'men', type: 'Shirts', price: 108, color: 'Moss / 3 colors', badge: 'JUST IN', image: 'photo-1591047139829-d91aecb6caea' },
]

const imageUrl = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
    leaf: <><path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-6 10-16Z" /><path d="M5 20c2-5 5-8 10-11" /></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function ProductCard({ product }) {
  const { addToCart } = useContext(StoreContext)
  const [favorite, setFavorite] = useState(false)
  return (
    <article className="group min-w-0">
      <div className="product-image-wrap relative overflow-hidden bg-[#f0eee8]">
        <Link to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
          <img className="product-image aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" src={imageUrl(product.image)} alt={product.name} loading="lazy" />
        </Link>
        {product.badge && <span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1 text-[9px] font-semibold tracking-[.15em]">{product.badge}</span>}
        <button onClick={() => setFavorite(!favorite)} aria-label={favorite ? 'Remove from wishlist' : 'Add to wishlist'} className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 transition ${favorite ? 'text-rose-600' : 'text-stone-700 hover:text-rose-600'}`}>
          <Icon name="heart" size={17} />
        </button>
        <button onClick={() => addToCart(product.id)} className="quick-add absolute bottom-3 left-3 right-3 flex translate-y-2 items-center justify-between bg-white px-4 py-3 text-xs font-medium opacity-0 transition-all duration-300 hover:bg-[#263d32] hover:text-white group-hover:translate-y-0 group-hover:opacity-100">
          <span>Add to bag</span><Icon name="plus" size={15} />
        </button>
      </div>
      <Link to={`/products/${product.id}`} className="mt-3 flex items-start justify-between gap-2">
        <div><h3 className="text-sm font-medium">{product.name}</h3><p className="mt-1 text-xs text-stone-500">{product.color}</p></div>
        <span className="whitespace-nowrap text-sm">${product.price}</span>
      </Link>
    </article>
  )
}

function ProductGrid({ items }) {
  if (!items.length) return <p className="col-span-full py-16 text-center text-sm text-stone-500">No pieces found just yet. Try another category.</p>
  return <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div>
}

function Header() {
  const { cart } = useContext(StoreContext)
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  function submitSearch(event) {
    event.preventDefault()
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setSearchOpen(false)
    setQuery('')
  }
  return (
    <>
      <div className="bg-[#263d32] px-4 py-2 text-center text-[10px] tracking-[.16em] text-white sm:text-[11px]">A LITTLE LESS, A LOT BETTER — FREE SHIPPING OVER $100</div>
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#faf9f6]/95 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <nav className="hidden items-center gap-7 md:flex">
            <Link to="/shop/women" className="nav-link">Women</Link><Link to="/shop/men" className="nav-link">Men</Link><Link to="/shop/accessories" className="nav-link">Accessories</Link>
          </nav>
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-[18px] font-semibold tracking-[.19em] sm:text-[20px]">COMMON<span className="font-light">THREAD</span></Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/about" className="nav-link hidden lg:block">Our story</Link>
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" className="grid h-9 w-8 place-items-center hover:text-[#53715e]"><Icon name="search" /></button>
            <Link to="/cart" aria-label={`Shopping bag, ${count} items`} className="relative grid h-9 w-8 place-items-center hover:text-[#53715e]"><Icon name="bag" />{count > 0 && <span className="absolute -right-1 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#263d32] px-1 text-[9px] text-white">{count}</span>}</Link>
          </div>
        </div>
        <div className="flex justify-center gap-7 border-t border-stone-200/70 py-2.5 md:hidden">
          <Link to="/shop/women" className="nav-link">Women</Link><Link to="/shop/men" className="nav-link">Men</Link><Link to="/shop/accessories" className="nav-link">Accessories</Link>
        </div>
        {searchOpen && <form onSubmit={submitSearch} className="absolute left-0 right-0 top-full z-30 flex gap-3 border-t border-stone-200 bg-[#faf9f6] px-5 py-4 sm:px-10"><Icon name="search" /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection..." className="min-w-0 flex-1 bg-transparent text-sm outline-none" /><button className="text-xs font-semibold tracking-widest">SEARCH</button><button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search"><Icon name="close" size={18} /></button></form>}
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="mt-24 bg-[#263d32] text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-14 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr_1.5fr] lg:px-16 lg:py-20">
        <div><Link to="/" className="text-lg tracking-[.18em]">COMMON<span className="font-light">THREAD</span></Link><p className="mt-4 max-w-xs text-sm leading-6 text-white/65">Thoughtful pieces for wherever life takes you. Made with care, worn on repeat.</p></div>
        <div><h3 className="mb-4 text-[10px] font-semibold tracking-[.18em] text-white/50">EXPLORE</h3><div className="flex flex-col gap-3 text-sm text-white/80"><Link to="/shop">Shop all</Link><Link to="/collections/new-arrivals">New arrivals</Link><Link to="/collections/best-sellers">Best sellers</Link></div></div>
        <div><h3 className="mb-4 text-[10px] font-semibold tracking-[.18em] text-white/50">HELP</h3><div className="flex flex-col gap-3 text-sm text-white/80"><Link to="/contact">Contact us</Link><Link to="/about">Our story</Link><Link to="/cart">Your bag</Link></div></div>
        <div><h3 className="mb-4 text-[10px] font-semibold tracking-[.18em] text-white/50">GOOD THINGS, OCCASIONALLY</h3><p className="mb-4 text-sm text-white/70">A note from us, with 10% off your first order.</p><form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset() }} className="flex border-b border-white/50 pb-2"><input type="email" required placeholder="Your email address" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/50" /><button className="text-xs tracking-widest">JOIN →</button></form></div>
      </div>
      <div className="border-t border-white/15 px-6 py-5 text-center text-[10px] tracking-wider text-white/50">© 2026 COMMON THREAD · MADE FOR EVERY DAY</div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero-section mx-auto grid max-w-[1440px] grid-cols-1 md:min-h-[590px] md:grid-cols-[.9fr_1.1fr] lg:min-h-[660px]">
        <div className="hero-copy flex flex-col items-start justify-center px-7 py-16 sm:px-12 md:px-10 lg:px-20">
          <span className="eyebrow"><span className="mr-2 inline-block h-px w-7 bg-current align-middle" />THE EVERYDAY EDIT</span>
          <h1 className="mt-6 max-w-lg text-[44px] font-light leading-[1.06] tracking-[-.045em] sm:text-[58px] lg:text-[70px]">Good things.<br /><em className="font-serif font-normal">Made to stay.</em></h1>
          <p className="mt-5 max-w-sm text-sm leading-6 text-stone-600 sm:text-base">Considered essentials, made responsibly and designed to be part of your story for years to come.</p>
          <Link to="/shop" className="button-dark mt-8">SHOP THE COLLECTION <Icon name="arrow" size={16} /></Link>
          <div className="mt-14 flex items-center gap-3 text-[10px] tracking-[.13em] text-stone-500"><span className="grid h-8 w-8 place-items-center rounded-full border border-stone-300"><Icon name="leaf" size={16} /></span>BETTER MATERIALS. FEWER, BETTER THINGS.</div>
        </div>
        <div className="hero-image relative min-h-[360px] overflow-hidden md:min-h-full"><img src={imageUrl('photo-1483985988355-763728e1935b', 1400)} alt="A sunlit, effortless everyday look" className="absolute inset-0 h-full w-full object-cover object-center" /><span className="absolute bottom-5 right-5 bg-white/90 px-4 py-2 text-[10px] tracking-[.14em]">THE AUTUMN / WINTER EDIT</span></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mb-8 flex items-end justify-between"><div><p className="eyebrow">FIND YOUR EVERYDAY</p><h2 className="section-title mt-3">A little something for everyone.</h2></div><Link to="/shop" className="text-xs underline underline-offset-4">Shop everything</Link></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { name: 'For her', to: '/shop/women', image: 'photo-1483985988355-763728e1935b' },
            { name: 'For him', to: '/shop/men', image: 'photo-1488161628813-04466f872be2' },
            { name: 'The extras', to: '/shop/accessories', image: 'photo-1523275335684-37898b6baf30' },
          ].map((item) => <Link key={item.name} to={item.to} className="category-card group relative aspect-[1.15] overflow-hidden bg-stone-200 sm:aspect-[.9]"><img src={imageUrl(item.image)} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" /><div className="absolute bottom-5 left-5 flex w-[calc(100%-2.5rem)] items-center justify-between text-white"><span className="text-xl">{item.name}</span><span className="grid h-9 w-9 place-items-center rounded-full border border-white/70 transition group-hover:bg-white group-hover:text-stone-900"><Icon name="arrow" size={16} /></span></div></Link>)}
        </div>
      </section>

      <section className="bg-[#f0eee8]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="mb-8 flex items-end justify-between"><div><p className="eyebrow">THE PIECES YOU LOVE</p><h2 className="section-title mt-3">Good things, on repeat.</h2></div><Link to="/collections/best-sellers" className="text-xs underline underline-offset-4">View all</Link></div>
          <ProductGrid items={products.slice(0, 4)} />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 px-5 py-16 sm:px-10 md:grid-cols-2 lg:px-16 lg:py-24">
        <div className="min-h-[350px] overflow-hidden bg-stone-200 md:min-h-[500px]"><img src={imageUrl('photo-1441986300917-64674bd600d8', 1000)} alt="The Common Thread studio" className="h-full w-full object-cover" loading="lazy" /></div>
        <div className="flex flex-col items-start justify-center bg-[#e7e5dc] px-8 py-12 sm:px-14 lg:px-20"><p className="eyebrow">A BETTER WAY TO GET DRESSED</p><h2 className="mt-5 max-w-md text-4xl font-light leading-tight tracking-[-.04em] sm:text-5xl">Less, but so much <em className="font-serif">better.</em></h2><p className="mt-5 max-w-sm text-sm leading-6 text-stone-600">We believe your favorite clothes should feel good in every way. That means natural fabrics, thoughtful production, and timeless design.</p><Link to="/about" className="button-outline mt-8">GET TO KNOW US <Icon name="arrow" size={16} /></Link></div>
      </section>
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 sm:grid-cols-3 sm:px-10 lg:px-16">
        {[['01', 'Thoughtfully made', 'Better materials, chosen with intention.'], ['02', 'Made for real life', 'Easy pieces that work hard and wear well.'], ['03', 'A little more mindful', 'Small choices. A lighter footprint.']].map(([number, title, copy]) => <div key={number} className="border-t border-stone-300 py-5"><span className="text-[10px] tracking-widest text-stone-400">{number}</span><h3 className="mt-2 text-lg">{title}</h3><p className="mt-1 text-sm text-stone-500">{copy}</p></div>)}
      </section>
    </>
  )
}

function ShopLayout() {
  return <main className="mx-auto min-h-[45vh] max-w-[1440px] px-5 py-10 sm:px-10 lg:px-16 lg:py-14"><Outlet /></main>
}

function ShopPage() {
  const { category } = useParams()
  const [sort, setSort] = useState('featured')
  const validCategories = ['women', 'men', 'accessories']
  if (category && !validCategories.includes(category)) return <NotFoundPage />
  const activeCategory = validCategories.includes(category) ? category : null
  const categoryItems = activeCategory ? products.filter((item) => item.category === activeCategory) : products
  const items = [...categoryItems].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : 0)
  const title = activeCategory ? { women: 'For her', men: 'For him', accessories: 'The extras' }[activeCategory] : 'The collection'
  return <>
    <div className="mb-8 border-b border-stone-200 pb-7"><p className="eyebrow"><Link to="/">HOME</Link> / SHOP</p><div className="mt-5 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-4xl font-light tracking-[-.04em] sm:text-5xl">{title}</h1><p className="mt-2 text-sm text-stone-500">Everyday pieces, thoughtfully made.</p></div><span className="text-xs text-stone-500">{items.length} pieces</span></div></div>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4"><div className="flex flex-wrap gap-2">{[['All', '/shop', !activeCategory], ['Women', '/shop/women', activeCategory === 'women'], ['Men', '/shop/men', activeCategory === 'men'], ['Accessories', '/shop/accessories', activeCategory === 'accessories']].map(([label, to, active]) => <Link key={label} to={to} className={`rounded-full border px-4 py-2 text-xs transition ${active ? 'border-[#263d32] bg-[#263d32] text-white' : 'border-stone-300 hover:border-stone-700'}`}>{label}</Link>)}</div><label className="flex items-center gap-2 text-xs text-stone-600">Sort by <select value={sort} onChange={(event) => setSort(event.target.value)} className="bg-transparent py-2 font-medium outline-none"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
    <ProductGrid items={items} />
  </>
}

function ProductDetailPage() {
  const { productId } = useParams()
  const { addToCart } = useContext(StoreContext)
  const product = products.find((item) => item.id === productId)
  const [size, setSize] = useState('')
  if (!product) return <NotFoundPage />
  const sizes = product.category === 'accessories' ? ['One size'] : ['XS', 'S', 'M', 'L', 'XL']
  return <main className="mx-auto max-w-[1280px] px-5 py-8 sm:px-10 lg:px-16"><p className="eyebrow mb-7"><Link to="/">HOME</Link> / <Link to="/shop">SHOP</Link> / {product.name.toUpperCase()}</p><div className="grid gap-8 md:grid-cols-2 lg:gap-16"><div className="bg-[#f0eee8]"><img src={imageUrl(product.image, 1200)} alt={product.name} className="aspect-[4/5] w-full object-cover" /></div><div className="flex flex-col items-start py-2 md:sticky md:top-28 md:h-fit md:py-10"><p className="eyebrow">{product.type} · THOUGHTFULLY MADE</p><h1 className="mt-4 text-4xl font-light tracking-[-.04em]">{product.name}</h1><p className="mt-3 text-lg">${product.price}.00</p><div className="mt-7 h-px w-full bg-stone-200" /><p className="mt-6 text-sm leading-6 text-stone-600">An everyday favorite, made from soft, responsibly sourced materials. Designed with a relaxed fit that only gets better with time.</p><p className="mt-8 text-xs font-medium tracking-wider">COLOR <span className="ml-2 font-normal text-stone-500">{product.color.split(' / ')[0]}</span></p><span className="mt-3 h-7 w-7 rounded-full border border-white bg-[#ded6c9] ring-1 ring-stone-300" /><div className="mt-8 flex w-full items-center justify-between"><p className="text-xs font-medium tracking-wider">SELECT SIZE</p><button className="text-xs text-stone-500 underline underline-offset-4">Size guide</button></div><div className="mt-3 grid w-full grid-cols-5 gap-2">{sizes.map((item) => <button key={item} onClick={() => setSize(item)} className={`border py-3 text-xs transition ${size === item ? 'border-[#263d32] bg-[#263d32] text-white' : 'border-stone-300 hover:border-stone-700'}`}>{item}</button>)}</div><button onClick={() => addToCart(product.id)} className="button-dark mt-6 w-full justify-center">ADD TO BAG — ${product.price}.00 <Icon name="bag" size={17} /></button><div className="mt-5 space-y-3 text-xs text-stone-600"><p className="flex items-center gap-2"><Icon name="leaf" size={16} /> Responsibly made with care</p><p>Free shipping on orders over $100 · Easy 30-day returns</p></div></div></div><section className="py-16"><p className="eyebrow">YOU MIGHT ALSO LOVE</p><div className="mt-6"><ProductGrid items={products.filter((item) => item.id !== product.id).slice(0, 4)} /></div></section></main>
}

function CollectionPage() {
  const { collectionSlug } = useParams()
  const collectionTitles = { 'new-arrivals': 'New arrivals', 'best-sellers': 'Best sellers', essentials: 'The essentials' }
  const title = collectionTitles[collectionSlug]
  if (!title) return <NotFoundPage />
  const items = collectionSlug === 'new-arrivals' ? products.filter((item) => item.badge === 'JUST IN') : collectionSlug === 'best-sellers' ? products.filter((item) => item.badge === 'BESTSELLER' || item.badge === 'LOW IMPACT') : products.slice(0, 6)
  return <main className="mx-auto min-h-[45vh] max-w-[1440px] px-5 py-12 sm:px-10 lg:px-16"><p className="eyebrow"><Link to="/">HOME</Link> / COLLECTIONS</p><h1 className="mt-5 text-5xl font-light tracking-[-.04em]">{title}</h1><p className="mb-9 mt-3 text-sm text-stone-500">The pieces worth making room for.</p><ProductGrid items={items} /></main>
}

function SearchPage() {
  const [params] = useSearchParams()
  const query = params.get('q')?.trim() || ''
  const results = products.filter((item) => `${item.name} ${item.type} ${item.category}`.toLowerCase().includes(query.toLowerCase()))
  return <main className="mx-auto min-h-[45vh] max-w-[1440px] px-5 py-12 sm:px-10 lg:px-16"><p className="eyebrow">SEARCH THE COLLECTION</p><h1 className="mt-5 text-4xl font-light tracking-[-.04em]">{query ? `Results for “${query}”` : 'What are you looking for?'}</h1><p className="mb-8 mt-2 text-sm text-stone-500">{query ? `${results.length} pieces found` : 'Try a product, category or color.'}</p><ProductGrid items={results} /></main>
}

function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useContext(StoreContext)
  const items = products.filter((product) => cart[product.id])
  const subtotal = items.reduce((sum, product) => sum + product.price * cart[product.id], 0)
  if (!items.length) return <main className="mx-auto flex min-h-[50vh] max-w-[1440px] flex-col items-center justify-center px-5 text-center"><div className="grid h-16 w-16 place-items-center rounded-full bg-[#f0eee8]"><Icon name="bag" size={24} /></div><h1 className="mt-6 text-3xl font-light">Your bag is taking a breather.</h1><p className="mt-2 text-sm text-stone-500">Let’s find something you’ll love for a long time.</p><Link to="/shop" className="button-dark mt-7">EXPLORE THE COLLECTION <Icon name="arrow" size={16} /></Link></main>
  return <main className="mx-auto min-h-[50vh] max-w-[1200px] px-5 py-12 sm:px-10 lg:px-16"><p className="eyebrow">YOUR BAG</p><h1 className="mt-4 text-4xl font-light tracking-[-.04em]">The good stuff.</h1><div className="mt-9 grid gap-12 lg:grid-cols-[1.5fr_.8fr]"><div className="divide-y divide-stone-200 border-y border-stone-200">{items.map((product) => <div key={product.id} className="flex gap-4 py-5 sm:gap-6"><Link to={`/products/${product.id}`} className="w-24 shrink-0 bg-[#f0eee8] sm:w-32"><img src={imageUrl(product.image, 300)} alt={product.name} className="aspect-[4/5] h-full w-full object-cover" /></Link><div className="flex min-w-0 flex-1 justify-between gap-4"><div><Link to={`/products/${product.id}`} className="text-sm font-medium">{product.name}</Link><p className="mt-1 text-xs text-stone-500">{product.color}</p><div className="mt-4 flex items-center border border-stone-300"><button onClick={() => updateQuantity(product.id, cart[product.id] - 1)} aria-label="Decrease quantity" className="px-2 py-1"><Icon name="minus" size={13} /></button><span className="px-2 text-xs">{cart[product.id]}</span><button onClick={() => updateQuantity(product.id, cart[product.id] + 1)} aria-label="Increase quantity" className="px-2 py-1"><Icon name="plus" size={13} /></button></div><button onClick={() => removeFromCart(product.id)} className="mt-3 text-[10px] text-stone-500 underline underline-offset-2">Remove</button></div><span className="text-sm">${product.price * cart[product.id]}.00</span></div></div>)}</div><aside className="h-fit bg-[#f0eee8] p-6 sm:p-8"><h2 className="text-lg">Order summary</h2><div className="mt-6 flex justify-between border-b border-stone-300 pb-4 text-sm"><span>Subtotal</span><span>${subtotal}.00</span></div><p className="mt-4 text-xs leading-5 text-stone-500">Shipping and taxes calculated at checkout. Free shipping on orders over $100.</p><button onClick={() => window.alert('Thanks for shopping Common Thread! Checkout is coming soon.')} className="button-dark mt-7 w-full justify-center">CONTINUE TO CHECKOUT <Icon name="arrow" size={16} /></button><Link to="/shop" className="mt-4 block text-center text-xs underline underline-offset-4">Keep shopping</Link></aside></div></main>
}

function AboutPage() {
  return <main className="mx-auto max-w-[1200px] px-5 py-12 sm:px-10 lg:px-16"><p className="eyebrow">OUR STORY</p><div className="grid gap-10 py-8 md:grid-cols-2 md:items-center"><div><h1 className="text-5xl font-light leading-tight tracking-[-.05em] sm:text-6xl">Wear what you <em className="font-serif">believe in.</em></h1><p className="mt-7 max-w-md text-sm leading-7 text-stone-600">Common Thread started with a simple thought: what if getting dressed felt a little more considered? We make the things you reach for every day — with better materials, thoughtful details, and the hope they stay with you for a while.</p><Link to="/shop" className="button-dark mt-8">MEET YOUR NEW FAVORITES <Icon name="arrow" size={16} /></Link></div><img src={imageUrl('photo-1441986300917-64674bd600d8', 900)} alt="Inside the Common Thread studio" className="aspect-[4/3] w-full object-cover" /></div><div className="mt-8 border-y border-stone-200 py-10 text-center"><Icon name="leaf" size={24} /><h2 className="mt-4 text-2xl font-light">Made for people, with care for the planet.</h2><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-stone-500">We choose materials for how they feel, how they last, and how they’re made. Better basics are a good place to begin.</p></div></main>
}

function ContactPage() {
  const [sent, setSent] = useState(false)
  return <main className="mx-auto grid min-h-[55vh] max-w-[1100px] gap-12 px-5 py-12 sm:px-10 md:grid-cols-[.8fr_1.2fr] lg:px-16"><div><p className="eyebrow">WE’RE HERE FOR YOU</p><h1 className="mt-5 text-5xl font-light tracking-[-.04em]">Say hello.</h1><p className="mt-5 max-w-sm text-sm leading-6 text-stone-600">Questions about a piece, your order, or just want to say hi? We’d love to hear from you.</p><p className="mt-8 text-sm">hello@commonthread.shop</p><p className="mt-2 text-sm text-stone-500">Monday–Friday · 9am–5pm</p></div><form onSubmit={(event) => { event.preventDefault(); setSent(true); event.currentTarget.reset() }} className="space-y-5">{[['Name', 'text'], ['Email', 'email'], ['How can we help?', 'text']].map(([label, type]) => <label key={label} className="block text-xs text-stone-600">{label}<input required type={type} className="mt-2 block w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-[#263d32]" /></label>)}<label className="block text-xs text-stone-600">Message<textarea required rows="4" className="mt-2 block w-full resize-y border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-[#263d32]" /></label><button className="button-dark">SEND YOUR NOTE <Icon name="arrow" size={16} /></button>{sent && <p role="status" className="text-sm text-[#263d32]">Thanks for reaching out — we’ll be in touch soon.</p>}</form></main>
}

function NotFoundPage() {
  return <main className="flex min-h-[55vh] flex-col items-center justify-center px-5 text-center"><p className="eyebrow">404 · NOTHING HERE</p><h1 className="mt-4 text-4xl font-light">This thread went somewhere else.</h1><p className="mt-3 text-sm text-stone-500">The page you’re looking for doesn’t exist.</p><Link to="/" className="button-dark mt-7">BACK TO THE GOOD STUFF <Icon name="arrow" size={16} /></Link></main>
}

function StoreLayout() {
  return <><Header /><Outlet /><Footer /></>
}

export default function App() {
  const [cart, setCart] = useState({})
  const store = useMemo(() => ({
    cart,
    addToCart: (id) => setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 })),
    updateQuantity: (id, quantity) => setCart((current) => {
      const next = { ...current }
      if (quantity <= 0) delete next[id]
      else next[id] = quantity
      return next
    }),
    removeFromCart: (id) => setCart((current) => {
      const next = { ...current }
      delete next[id]
      return next
    }),
  }), [cart])

  return <StoreContext.Provider value={store}><Routes><Route element={<StoreLayout />}>
    <Route index element={<HomePage />} />
    {/* Nested category routes share the shop listing layout. */}
    <Route path="shop" element={<ShopLayout />}><Route index element={<ShopPage />} /><Route path=":category" element={<ShopPage />} /></Route>
    {/* Product and collection slugs are resolved dynamically from the catalog. */}
    <Route path="products/:productId" element={<ProductDetailPage />} />
    <Route path="collections/:collectionSlug" element={<CollectionPage />} />
    <Route path="search" element={<SearchPage />} />
    <Route path="cart" element={<CartPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes></StoreContext.Provider>
}
