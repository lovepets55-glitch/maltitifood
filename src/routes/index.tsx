import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { LogoMark, LogoSymbolDefs } from '@/components/Logo'
import { menu, WHATSAPP_NUMBER } from '@/data/menu'

export const Route = createFileRoute('/')({
  component: Home,
})

type CartItem = { price: number; qty: number }
type Cart = Record<string, CartItem>

function Home() {
  const [cart, setCart] = useState<Cart>({})
  const [navOpen, setNavOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [loc, setLoc] = useState('')

  const addToCart = (dish: string, price: number) => {
    setCart((prev) => {
      const existing = prev[dish]
      return {
        ...prev,
        [dish]: { price, qty: (existing?.qty ?? 0) + 1 },
      }
    })
    setCartOpen(true)
  }

  const removeFromCart = (dish: string) => {
    setCart((prev) => {
      const existing = prev[dish]
      if (!existing) return prev
      const next = { ...prev }
      if (existing.qty <= 1) {
        delete next[dish]
      } else {
        next[dish] = { ...existing, qty: existing.qty - 1 }
      }
      return next
    })
  }

  const entries = Object.entries(cart)
  const count = entries.reduce((sum, [, item]) => sum + item.qty, 0)
  const total = entries.reduce((sum, [, item]) => sum + item.qty * item.price, 0)

  const sendOrder = () => {
    if (entries.length === 0) return
    const lines = entries
      .map(([dishName, item]) => `${item.qty}x ${dishName} - ${item.qty * item.price} GHS`)
      .join('\n')

    const message = `Hello Maltiti's Gourmet, I'd like to place an order:

${lines}

TOTAL: ${total} GHS

Name: ${name.trim() || '-'}
Phone: ${phone.trim() || '-'}
Delivery location: ${loc.trim() || '-'}`

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <>
      <LogoSymbolDefs />

      <header className="site">
        <div className="nav-inner">
          <a className="brand" href="#top">
            <LogoMark />
            <span className="brand-name">
              MALTITI'S
              <span>GOURMET · TAMALE</span>
            </span>
          </a>
          <nav className={`links${navOpen ? ' open' : ''}`}>
            <a href="#menu" onClick={() => setNavOpen(false)}>Menu</a>
            <a href="#about" onClick={() => setNavOpen(false)}>About</a>
            <a href="#how" onClick={() => setNavOpen(false)}>How it works</a>
            <a href="#contact" onClick={() => setNavOpen(false)}>Contact</a>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="cart-btn" onClick={() => setCartOpen(true)} aria-haspopup="dialog">
              🛍 Cart <span className="cart-count">{count}</span>
            </button>
            <button
              className="menu-toggle"
              aria-label="Toggle navigation"
              onClick={() => setNavOpen((v) => !v)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot"></span> OPEN TODAY · DINE-IN &amp; DELIVERY
            </span>
            <h1>
              Hearty platters, <span className="accent">honest</span> prices.
            </h1>
            <p className="lede">
              Maltiti's Gourmet serves Vittin, Tamale with generous platters, rice
              dishes, kenkey and late-night shawarma — cooked fresh and priced
              fairly, from 40 GHS.
            </p>
            <div className="hero-cta">
              <a href="#menu" className="btn btn-primary">🍽 View the menu</a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Maltiti's Gourmet, I'd like to place an order")}`}
                target="_blank"
                rel="noopener"
                className="btn btn-ghost"
              >
                💬 Order on WhatsApp
              </a>
            </div>
            <div className="hero-facts">
              <div className="fact"><b>40 GHS</b><span>Starting price</span></div>
              <div className="fact"><b>6–11 PM</b><span>Shawarma window</span></div>
              <div className="fact"><b>Daily</b><span>Dine-in &amp; takeout</span></div>
            </div>
          </div>
          <div className="hero-badge-wrap">
            <div className="signboard">
              <LogoMark className="logo-big" />
              <p>VITTIN, TAMALE</p>
              <div className="hours-pin">Open Daily · Shawarma 6PM–11PM</div>
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap about-grid">
          <div>
            <div className="sec-head">
              <span className="tag">The Spot</span>
              <h2>A local favourite in Vittin</h2>
              <p>
                Known around Tamale for generous platters and Ghanaian street-food
                classics done well, Maltiti's Gourmet has become a go-to for
                locals and visitors alike — for a quick takeout or a proper
                sit-down meal.
              </p>
            </div>
            <ul className="info-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div><b>Vittin, Tamale</b><span className="muted">Northern Region, Ghana</span></div>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .7 3a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.1-1.2a2 2 0 0 1 2.1-.5c1 .4 2 .6 3 .7a2 2 0 0 1 1.7 2Z" />
                </svg>
                <div><b>053 972 1260</b><span className="muted">Calls &amp; WhatsApp orders</span></div>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <div><b>Open daily</b><span className="muted">Shawarma served 6:00 PM – 11:00 PM</span></div>
              </li>
            </ul>
          </div>
          <div>
            <div className="stat-card">
              <div className="stat-num">40+</div>
              <div className="stat-label">GHS — starting price for a full meal</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">★ Local favourite</div>
              <div className="stat-label">Popular pick for dine-in &amp; takeout in Vittin</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">🎥 @maltitisgourmet</div>
              <div className="stat-label">Follow on TikTok for daily specials</div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">The Menu</span>
            <h2>Priced from 40 GHS, up</h2>
            <p>
              Everything below is arranged from our lowest price up. Add anything
              to your order and check out straight to WhatsApp — no account
              needed.
            </p>
          </div>

          <div className="menu-note">
            ✏️ <b>Sample menu shown.</b> Dish names and prices here are
            placeholders arranged from 40 GHS upward — swap in Maltiti's exact
            current dishes and prices to make this fully accurate before
            publishing.
          </div>

          {menu.map((category) => (
            <div className="menu-cat" key={category.title}>
              <h3>
                {category.emoji} {category.title}{' '}
                {category.title === 'Shawarma' ? (
                  <span className="shawarma-flag">{category.note}</span>
                ) : (
                  <span className="mono" style={{ fontSize: 12, color: '#6b5c4a' }}>
                    {category.note}
                  </span>
                )}
              </h3>
              <div className="menu-grid">
                {category.dishes.map((dish) => (
                  <div className="dish" key={dish.name}>
                    <div className="dish-top">
                      <span className="dish-name">{dish.name}</span>
                      <span className="price-tag">{dish.price} GHS</span>
                    </div>
                    <p className="dish-desc">{dish.desc}</p>
                    <div className="dish-bottom">
                      <span></span>
                      <button className="qty-add" onClick={() => addToCart(dish.name, dish.price)}>
                        ＋ Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="how" id="how">
        <div className="wrap">
          <div className="sec-head">
            <span className="tag">Ordering</span>
            <h2>How delivery works</h2>
            <p>
              No app to download. Build your order, add your delivery details,
              and send it straight to Maltiti's on WhatsApp.
            </p>
          </div>
          <div className="how-grid">
            <div className="how-card">
              <div className="how-num">1</div>
              <h3>Pick your dishes</h3>
              <p>Add platters, rice, shawarma, or kenkey to your cart from the menu above.</p>
            </div>
            <div className="how-card">
              <div className="how-num">2</div>
              <h3>Add your delivery details</h3>
              <p>Drop your name, phone number, and location in Tamale in the cart panel.</p>
            </div>
            <div className="how-card">
              <div className="how-num">3</div>
              <h3>Send &amp; confirm</h3>
              <p>Your order opens as a WhatsApp message to Maltiti's — confirm and it's on its way.</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="wrap foot-grid">
          <div>
            <LogoMark style={{ width: 56, height: 56, marginBottom: 12 }} />
            <p>Hearty gourmet meals and platters in Vittin, Tamale. Affordable, fresh, and made for dine-in or delivery.</p>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>📍 Vittin, Tamale</li>
              <li>📞 <a href="tel:+233539721260">053 972 1260</a></li>
              <li>💬 <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener">WhatsApp orders</a></li>
            </ul>
          </div>
          <div>
            <h4>Hours &amp; Links</h4>
            <ul>
              <li>Open daily — dine-in &amp; takeout</li>
              <li>Shawarma: 6:00 PM – 11:00 PM</li>
              <li><a href="https://www.tiktok.com/@maltitisgourmet" target="_blank" rel="noopener">TikTok · @maltitisgourmet</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">© 2026 Maltiti's Gourmet, Vittin, Tamale. Menu items are samples — replace with the real menu before going live.</div>
      </footer>

      <div className={`overlay${cartOpen ? ' open' : ''}`} onClick={() => setCartOpen(false)} />
      <aside className={`drawer${cartOpen ? ' open' : ''}`} role="dialog" aria-label="Your order">
        <div className="drawer-head">
          <h3>YOUR ORDER</h3>
          <button className="drawer-close" aria-label="Close cart" onClick={() => setCartOpen(false)}>✕</button>
        </div>
        <div className="receipt-area">
          <div className="receipt">
            <div className="receipt-title">MALTITI'S GOURMET</div>
            <div className="receipt-sub">VITTIN · TAMALE — ORDER TICKET</div>
            <hr />
            {entries.length === 0 ? (
              <div className="empty-cart">Your ticket is empty.<br />Add a dish to get started.</div>
            ) : (
              <>
                {entries.map(([dishName, item]) => (
                  <div className="rline" key={dishName}>
                    <span className="rname">{item.qty}x {dishName}</span>
                    <span>{item.qty * item.price} GHS</span>
                    <button className="rm" title="Remove one" onClick={() => removeFromCart(dishName)}>−</button>
                  </div>
                ))}
                <hr />
                <div className="rtotal"><span>TOTAL</span><span>{total} GHS</span></div>
              </>
            )}
          </div>
        </div>
        <div className="drawer-form">
          <label htmlFor="custName">Name</label>
          <input id="custName" type="text" placeholder="e.g. Abdul Rahman" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="custPhone">Phone number</label>
          <input id="custPhone" type="tel" placeholder="e.g. 024 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <label htmlFor="custLoc">Delivery location in Tamale</label>
          <textarea id="custLoc" rows={2} placeholder="e.g. Off Vittin road, near the mosque" value={loc} onChange={(e) => setLoc(e.target.value)} />
          <button className="send-order" disabled={count === 0} onClick={sendOrder}>💬 Send order on WhatsApp</button>
          <div className="form-hint">Opens WhatsApp with your order pre-filled to 053 972 1260</div>
        </div>
      </aside>
    </>
  )
}
