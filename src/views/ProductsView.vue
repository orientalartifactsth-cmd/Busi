<template>
  <div class="products-page" :class="{ 'modal-open': qvOpen }">
    <!-- NAV -->
    <nav :class="{ 'nav-scrolled': navScrolled }">
      <router-link to="/" class="nav-logo">
        <img src="/Pictures/Oriental_Logo.png" alt="Oriental Artifacts Logo" class="nav-logo-img">
      </router-link>
      <ul class="nav-links">
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/products">Featured</router-link></li>
        <li><router-link to="/#about">About</router-link></li>
        <li><router-link to="/#range">Our Range</router-link></li>
        <li><router-link to="/#faq">FAQs</router-link></li>
        <li><a @click.prevent="scrollToContact">Contact</a></li>
      </ul>
      <a class="nav-cta" @click.prevent="scrollToContact">Get in Touch</a>
    </nav>

    <!-- PAGE HEADER -->
    <div class="page-header">
      <div>
        <p class="breadcrumb"><router-link to="/">Home</router-link><span>›</span> All Products</p>
        <h1 class="page-title">Our <em>Collection</em></h1>
        <div class="page-line"></div>
      </div>
      <p class="results-count">{{ resultsCountText }}</p>
    </div>

    <!-- FILTER BAR -->
    <div class="filter-bar">
      <span class="filter-label">Filter:</span>
      <button
        v-for="f in filters"
        :key="f.value"
        class="filter-btn"
        :class="{ active: isFilterActive(f.value) }"
        @click="selectFilter(f.value)"
      >{{ f.label }}</button>
      <div class="sort-wrap">
        <span class="sort-label">Sort:</span>
        <select class="sort-select" v-model="currentSort">
          <option value="default">Default</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
    </div>

    <!-- PRODUCTS GRID -->
    <div class="products-main">
      <div class="products-grid">
        <p v-if="filteredProducts.length === 0" class="no-results">No products found in this category.</p>
        <div
          v-for="p in filteredProducts"
          :key="p.name"
          class="product-card"
        >
          <div class="product-img-wrap">
            <div class="product-art">
              <ProductArt :type="p.type" :color="p.color" :accent="p.accent" />
            </div>
            <div class="product-overlay">
              <button class="product-qv" @click.stop="openQuickView(p)">Quick View</button>
            </div>
          </div>
          <p class="product-name">{{ p.name }}</p>
          <p class="product-tag">{{ formatCategory(p.category) }}</p>
        </div>
      </div>
    </div>

    <!-- QUICK VIEW MODAL BACKDROP -->
    <div
      class="qv-backdrop"
      :class="{ open: qvOpen }"
      @click="closeQuickView"
    ></div>

    <!-- QUICK VIEW PANEL -->
    <div
      class="qv-panel"
      :class="{ open: qvOpen }"
      role="dialog"
      aria-modal="true"
      aria-label="Quick View"
    >
      <button class="qv-close" @click="closeQuickView" aria-label="Close">&times;</button>
      <div class="qv-img-wrap" v-if="qvProduct">
        <ProductArt :type="qvProduct.type" :color="qvProduct.color" :accent="qvProduct.accent" />
      </div>
      <div class="qv-body" v-if="qvProduct">
        <p class="qv-eyebrow">{{ formatCategory(qvProduct.category) }}</p>
        <h2 class="qv-name">{{ qvProduct.name }}</h2>
        <div class="qv-divider"></div>
        <p class="qv-desc">{{ qvProduct.desc || 'A handcrafted piece from our curated collection.' }}</p>
        <div class="qv-meta">
          <div class="qv-meta-row">
            <span class="qv-meta-label">Origin</span>
            <span class="qv-meta-value">{{ qvProduct.origin || 'Chiang Mai, Thailand' }}</span>
          </div>
          <div class="qv-meta-row">
            <span class="qv-meta-label">Material</span>
            <span class="qv-meta-value">{{ qvProduct.material || 'Ceramic' }}</span>
          </div>
          <div class="qv-meta-row">
            <span class="qv-meta-label">Category</span>
            <span class="qv-meta-value">{{ formatCategory(qvProduct.category) }}</span>
          </div>
        </div>
        <a class="qv-cta" @click.prevent="enquireProduct">Enquire About This Product</a>
      </div>
    </div>

    <!-- CONTACT -->
    <section ref="contactRef" id="contact" class="contact-section">
      <div class="container">
        <div class="contact-header">
          <p class="section-eyebrow">Get In Touch</p>
          <h2 class="section-title">Contact Us</h2>
          <div class="section-line"></div>
          <p class="contact-header-desc">Have a question or want to learn more about our products? Reach out to us and we'll get back to you promptly.</p>
        </div>
        <div class="contact-grid">
          <form class="contact-form" @submit.prevent="handleSubmit">
            <div class="hp-field" aria-hidden="true">
              <input v-model="contactForm.honeypot" type="text" name="_gotcha" tabindex="-1" autocomplete="off">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">First Name *</label>
                <input class="form-input" v-model="contactForm.firstName" type="text" maxlength="80" placeholder="Your first name" required>
              </div>
              <div class="form-group">
                <label class="form-label">Last Name *</label>
                <input class="form-input" v-model="contactForm.lastName" type="text" maxlength="80" placeholder="Your last name" required>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email *</label>
              <input class="form-input" v-model="contactForm.email" type="email" maxlength="160" placeholder="your@email.com" required>
            </div>
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input class="form-input" v-model="contactForm.phone" type="tel" maxlength="40" placeholder="+1 000 000 0000">
            </div>
            <div class="form-group">
              <label class="form-label">Message</label>
              <textarea class="form-textarea" v-model="contactForm.message" maxlength="2000" placeholder="Tell us about your inquiry…"></textarea>
            </div>
            <button class="form-btn" type="submit" :disabled="isSubmitting">{{ isSubmitting ? 'Sending…' : 'Send Message' }}</button>
            <p v-if="formSuccess" class="form-success-msg">Thank you! We'll be in touch soon.</p>
            <p v-if="formError" class="form-error-msg">{{ formError }}</p>
          </form>

          <div class="contact-info">
            <h3>Visit Our Showroom</h3>
            <p>Come experience our collection in person at our main showroom in Chiang Mai, Thailand.</p>
            <div class="contact-detail">
              <svg class="contact-detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              <span>120/35 Moo 3 San Klang, San Kamphaeng District, Chiang Mai, Thailand 50130</span>
            </div>
            <div class="contact-detail">
              <svg class="contact-detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.46-1.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/></svg>
              <span>+66 53-339-199 / +66 897591083 / 0897591083</span>
            </div>
            <div class="contact-detail">
              <svg class="contact-detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span>orientalartifactsth@gmail.com</span>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500!2d99.0597971!3d18.7746941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da2fdf05266b83:0x2535a0e1209818e3!2sOriental+Artifacts+Co.Ltd.!5e0!3m2!1sen!2sth!4v1"
              class="map-frame"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer>
      <div class="container">
        <div class="footer-top">
          <div>
            <span class="footer-logo"><span>Oriental</span> Artifacts</span>
            <p class="footer-tagline">A curated collection of handcrafted artifacts where tradition meets artistry. Serving international customers for over 30 years.</p>
          </div>
          <div>
            <p class="footer-col-title">Navigate</p>
            <ul class="footer-links">
              <li><router-link to="/">Home</router-link></li>
              <li><router-link to="/products">Shop All</router-link></li>
              <li><router-link to="/#about">About</router-link></li>
              <li><router-link to="/#range">Our Range</router-link></li>
              <li><a @click.prevent="scrollToContact">Contact</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-col-title">Legal</p>
            <ul class="footer-links">
              <li><router-link to="/privacy">Privacy Policy</router-link></li>
            </ul>
          </div>
          <div>
            <p class="footer-col-title">Follow Us</p>
            <ul class="footer-links">
              <li><a href="https://www.instagram.com/cmorientalartifacts/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.facebook.com/chiangmaisouvenir" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="footer-copy">&copy; 2026 Oriental Artifacts. All rights reserved.</p>
          <div class="footer-socials">
            <a class="social-link" href="https://www.instagram.com/cmorientalartifacts/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a class="social-link" href="https://www.facebook.com/chiangmaisouvenir" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import ProductArt from '../components/ProductArt.vue';
import { submitContactForm } from '../utils/contactForm';

const contactRef = ref(null);
const navScrolled = ref(false);
const currentFilter = ref('all');
const currentSort = ref('default');
const qvOpen = ref(false);
const qvProduct = ref(null);
const formSuccess = ref(false);
const formError = ref('');
const isSubmitting = ref(false);

const contactForm = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
  honeypot: ''
});

const filters = [
  { value: 'all', label: 'All' },
  { value: 'carpet-rug', label: 'Carpets/Rugs' },
  { value: 'wood-carving', label: 'Wood carvings' },
  { value: 'wall-hanging', label: 'Wall hangings' },
  { value: 'brass', label: 'Brass' },
  { value: 'shawl', label: 'Shawls' },
  { value: 'jewelry', label: 'Jewelry' },
  { value: 'other', label: 'Other' }
];

const allProducts = [
  { name: "Handwoven Silk Kashan Rug", price: 1200, type: "carpet", category: "carpet-rug", color: "#8a2b2b", accent: "#d4af37",
    desc: "A masterpiece of hand-knotted silk from Kashan, featuring a central medallion on a rich crimson field with intricate floral borders. Exceptionally dense weave.",
    origin: "Persia (Iran)", material: "100% Natural Silk" },
  { name: "Kashmiri Woolen Kilim", price: 450, type: "carpet", category: "carpet-rug", color: "#2e5a88", accent: "#d4b98a",
    desc: "Flat-woven kilim rug with traditional geometric patterns in vegetable-dyed wool. Highly durable and reversible, bringing warm texture to any interior.",
    origin: "Kashmir, India", material: "Hand-spun Wool" },
  { name: "Teak Wood Elephant Panel", price: 180, type: "wood", category: "wood-carving", color: "#5c4033", accent: "#b89a6a",
    desc: "Exquisitely hand-carved teak wood relief panel depicting a family of elephants in a forest canopy. Crafted from reclaimed plantation teak.",
    origin: "Chiang Mai, Thailand", material: "Solid Teak Wood" },
  { name: "Carved Walnut Keepsake Box", price: 65, type: "wood", category: "wood-carving", color: "#4a3b32", accent: "#b89a6a",
    desc: "A beautiful walnut wood box featuring deep, relief carving of traditional Kashmiri Chinar leaves. Complete with a soft velvet lining.",
    origin: "Kashmir, India", material: "Kashmiri Walnut Wood" },
  { name: "Embroidered Silk Tapestry", price: 220, type: "wall", category: "wall-hanging", color: "#d8cdb8", accent: "#a89070",
    desc: "A stunning silk tapestry hand-embroidered with chain-stitch (Aari) depicting the tree of life with colorful birds and floral blossoms.",
    origin: "Kashmir, India", material: "Silk thread on cotton canvas" },
  { name: "Engraved Brass Urn", price: 130, type: "brass", category: "brass", color: "#d4af37", accent: "#5c4033",
    desc: "A traditional brass vessel with hand-etched Islamic geometric engravings and a polished gold finish. A timeless decorative centerpiece.",
    origin: "Morocco", material: "Solid Brass" },
  { name: "Brass Hanging Lantern", price: 95, type: "brass", category: "brass", color: "#c59b27", accent: "#3d3428",
    desc: "Intricately perforated brass lantern that projects captivating patterned shadows when lit. Designed for candles or electrical wiring.",
    origin: "Egypt", material: "Perforated Brass" },
  { name: "Pure Pashmina Shawl", price: 320, type: "shawl", category: "shawl", color: "#e3dac9", accent: "#8a7050",
    desc: "An authentic, hand-loomed Pashmina shawl made from the finest undercoat fibers of Changthangi goats. Lightweight, incredibly soft, and warm.",
    origin: "Ladakh / Kashmir, India", material: "100% Pure Pashmina Wool" },
  { name: "Embroidered Woolen Shawl", price: 190, type: "shawl", category: "shawl", color: "#800020", accent: "#d4b98a",
    desc: "A fine merino wool shawl embellished with exquisite Sozni hand embroidery along the borders, depicting traditional paisley motifs.",
    origin: "Kashmir, India", material: "Merino Wool, Silk embroidery" },
  { name: "Silver Lapis Lazuli Necklace", price: 110, type: "jewelry", category: "jewelry", color: "#000080", accent: "#d3d3d3",
    desc: "A sterling silver pendant featuring a deep blue lapis lazuli cabochon, accented by delicate silver filigree work by regional silversmiths.",
    origin: "Afghanistan", material: "Sterling Silver, Lapis Lazuli" },
  { name: "Carnelian Drop Earrings", price: 75, type: "jewelry", category: "jewelry", color: "#b22222", accent: "#d4af37",
    desc: "Hand-set carnelian stones in gold-plated brass settings, inspired by ancient jewelry designs. Elegant, lightweight, and vibrant.",
    origin: "Rajasthan, India", material: "Gold-plated brass, Carnelian" },
  { name: "Papier-Mâché Floral Vase", price: 85, type: "other", category: "other", color: "#faf5ec", accent: "#b89060",
    desc: "A decorative vase crafted from papier-mâché and hand-painted with miniature floral designs, finished with a high-gloss lacquer.",
    origin: "Kashmir, India", material: "Papier-mâché, lacquer paint" }
];

const filteredProducts = computed(() => {
  let list = allProducts.filter(p => currentFilter.value === 'all' || p.category === currentFilter.value);
  if (currentSort.value === 'name') {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }
  return list;
});

const resultsCountText = computed(() => {
  const count = filteredProducts.value.length;
  return `Showing ${count} product${count !== 1 ? 's' : ''}`;
});

function selectFilter(cat) {
  currentFilter.value = cat;
}

function isFilterActive(cat) {
  return currentFilter.value === cat;
}

function formatCategory(cat) {
  const mapping = {
    'carpet-rug': 'Carpets/Rugs',
    'wood-carving': 'Wood carvings',
    'wall-hanging': 'Wall hangings',
    'brass': 'Brass',
    'shawl': 'Shawls',
    'jewelry': 'Jewelry',
    'other': 'Other'
  };
  return mapping[cat] || (cat.charAt(0).toUpperCase() + cat.slice(1));
}

function openQuickView(p) {
  qvProduct.value = p;
  qvOpen.value = true;
}

function closeQuickView() {
  qvOpen.value = false;
}

function scrollToContact() {
  if (contactRef.value) {
    contactRef.value.scrollIntoView({ behavior: 'smooth' });
  }
}

function enquireProduct() {
  if (qvProduct.value) {
    contactForm.value.message = `Hello, I am interested in inquiring about the "${qvProduct.value.name}". Please provide more details.`;
  }
  closeQuickView();
  scrollToContact();
}

async function handleSubmit() {
  if (isSubmitting.value) return;
  formSuccess.value = false;
  formError.value = '';
  isSubmitting.value = true;

  const result = await submitContactForm(contactForm.value);
  isSubmitting.value = false;

  if (result.ok) {
    formSuccess.value = true;
    contactForm.value = { firstName: '', lastName: '', email: '', phone: '', message: '', honeypot: '' };
  } else {
    formError.value = result.error;
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    closeQuickView();
  }
}

function handleScroll() {
  navScrolled.value = window.scrollY > 30;
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
.products-page.modal-open {
  overflow: hidden;
}

/* PAGE HEADER */
.page-header {
  padding: 8rem 4rem 3rem;
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px solid rgba(184,154,106,0.2);
}

.breadcrumb {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-bottom: 1rem;
}
.breadcrumb a {
  color: var(--gold);
  text-decoration: none;
}
.breadcrumb span {
  margin: 0 0.5rem;
}

.page-title {
  font-family: var(--serif);
  font-size: clamp(2.5rem, 4vw, 4rem);
  font-weight: 300;
  color: var(--ink);
  line-height: 1.05;
}
.page-title em {
  font-style: italic;
  color: var(--gold-dark);
}

.page-line {
  width: 48px;
  height: 1px;
  background: var(--gold);
  margin-top: 1rem;
}

.results-count {
  font-size: 0.82rem;
  color: var(--ink-soft);
  letter-spacing: 0.06em;
}

/* FILTER BAR */
.filter-bar {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.5rem 4rem;
  display: flex;
  gap: 0.8rem;
  align-items: center;
  flex-wrap: wrap;
  border-bottom: 1px solid rgba(184,154,106,0.15);
}

.filter-label {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-right: 0.5rem;
}

.filter-btn {
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0.4rem 1.1rem;
  border: 1px solid rgba(184,154,106,0.35);
  background: transparent;
  color: var(--ink-mid);
  cursor: pointer;
  transition: all 0.2s;
  font-family: var(--sans);
  font-weight: 400;
}
.filter-btn:hover {
  border-color: var(--gold);
  color: var(--gold);
}
.filter-btn.active {
  background: var(--gold);
  color: var(--white);
  border-color: var(--gold);
}

/* SORT */
.sort-wrap {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.sort-label {
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
}
.sort-select {
  font-size: 0.78rem;
  font-family: var(--sans);
  color: var(--ink-mid);
  background: transparent;
  border: 1px solid rgba(184,154,106,0.35);
  padding: 0.35rem 0.8rem;
  outline: none;
  cursor: pointer;
}

/* PRODUCTS GRID */
.products-main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 4rem 6rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.product-card {
  cursor: pointer;
  position: relative;
}

.product-img-wrap {
  aspect-ratio: 4/5;
  overflow: hidden;
  background: var(--cream-dark);
  position: relative;
  margin-bottom: 1rem;
}

.product-art {
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
}

.product-overlay {
  position: absolute;
  inset: 0;
  background: rgba(26,22,18,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}
.product-card:hover .product-overlay {
  opacity: 1;
}
.product-card:hover .product-art {
  transform: scale(1.04);
}

.product-qv {
  background: var(--white);
  color: var(--ink);
  padding: 0.6rem 1.4rem;
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 400;
  border: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  font-family: var(--sans);
}
.product-qv:hover {
  background: var(--gold);
  color: var(--white);
}

.product-name {
  font-family: var(--serif);
  font-size: 1.1rem;
  font-weight: 400;
  color: var(--ink);
  margin-bottom: 0.3rem;
}
.product-tag {
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-top: 0.2rem;
}

.no-results {
  grid-column: 1 / -1;
  text-align: center;
  padding: 4rem 0;
  color: var(--ink-soft);
  font-family: var(--serif);
  font-size: 1.4rem;
  font-style: italic;
}

/* QUICK VIEW MODAL */
.qv-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26,22,18,0.55);
  z-index: 200;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
  backdrop-filter: blur(4px);
}
.qv-backdrop.open {
  opacity: 1;
  pointer-events: all;
}

.qv-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: min(540px, 100vw);
  height: 100vh;
  background: var(--cream);
  z-index: 201;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow-y: auto;
}
.qv-panel.open {
  transform: translateX(0);
}

.qv-close {
  position: absolute;
  top: 1.2rem;
  right: 1.4rem;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--ink-soft);
  font-size: 1.4rem;
  line-height: 1;
  transition: color 0.2s;
  z-index: 10;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qv-close:hover {
  color: var(--gold);
}

.qv-img-wrap {
  width: 100%;
  aspect-ratio: 4/3;
  background: var(--cream-dark);
  flex-shrink: 0;
  overflow: hidden;
}

.qv-body {
  padding: 2rem 2.2rem 2.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.qv-eyebrow {
  font-size: 0.65rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.6rem;
}

.qv-name {
  font-family: var(--serif);
  font-size: 2rem;
  font-weight: 300;
  color: var(--ink);
  line-height: 1.15;
  margin-bottom: 0.5rem;
}

.qv-divider {
  width: 40px;
  height: 1px;
  background: var(--gold);
  margin-bottom: 1.4rem;
}

.qv-desc {
  font-size: 0.95rem;
  color: var(--ink-soft);
  line-height: 1.85;
  margin-bottom: 1.8rem;
}

.qv-meta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.qv-meta-row {
  display: flex;
  gap: 0.8rem;
  font-size: 0.8rem;
}
.qv-meta-label {
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  min-width: 80px;
  font-weight: 400;
}
.qv-meta-value {
  color: var(--ink-mid);
}

.qv-cta {
  display: inline-block;
  background: var(--ink);
  color: var(--cream);
  padding: 1rem 2.4rem;
  text-decoration: none;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-family: var(--sans);
  font-weight: 400;
  border: none;
  cursor: pointer;
  transition: background 0.25s;
  align-self: flex-start;
  margin-top: auto;
}
.qv-cta:hover {
  background: var(--gold);
}

@media (max-width: 900px) {
  .page-header {
    padding: 6rem 2rem 2rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  .filter-bar {
    padding: 1rem 2rem;
  }
  .products-main {
    padding: 2rem 2rem 4rem;
  }
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.2rem;
  }
  .sort-wrap {
    margin-left: 0;
  }
  .qv-panel {
    width: 100vw;
  }
}
</style>
