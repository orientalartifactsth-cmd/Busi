<template>
  <div class="home-page">
    <!-- NAV -->
    <nav :class="{ 'nav-scrolled': navScrolled }">
      <router-link to="/" class="nav-logo">
        <img src="/Pictures/Oriental_Logo.png" alt="Oriental Artifacts Logo" class="nav-logo-img">
      </router-link>
      <ul class="nav-links">
        <li><a @click.prevent="scrollToSection('products')">Products</a></li>
        <li><a @click.prevent="scrollToSection('about')">About</a></li>
        <li><a @click.prevent="scrollToSection('range')">Our Range</a></li>
        <li><a @click.prevent="scrollToSection('faq')">FAQs</a></li>
        <li><a @click.prevent="scrollToSection('reviews')">Reviews</a></li>
        <li><a @click.prevent="scrollToSection('contact')">Contact</a></li>
      </ul>
      <router-link to="/products" class="nav-cta">Discover Products</router-link>
    </nav>

    <!-- HERO -->
    <section class="hero" id="home">
      <div class="hero-left">
        <img src="/Pictures/Oriental_2.png" alt="Oriental Artifacts Logo" class="hero-logo-img">
        <p class="hero-eyebrow">Chiang Mai, Thailand · Est. 2006</p>
        <h1 class="hero-title">Oriental<br><em>Artifacts</em></h1>
        <p class="hero-desc">Experience a curated collection of handcrafted artifacts, where tradition meets artistry and every piece embodies heritage, elegance, and craftsmanship.</p>
        <div class="hero-actions">
          <router-link to="/products" class="btn-primary">Discover Products</router-link>
          <a class="btn-ghost" @click.prevent="scrollToSection('about')">Our Story &rarr;</a>
        </div>
      </div>
      <div class="hero-right">
        <img src="/Pictures/shawlss.jpg" alt="Pashmina shawl with fur trim" class="hero-img-main">
        <div class="hero-img-overlay"></div>
        <div class="hero-badge">
          <span class="hero-badge-num">20+</span>
          <span class="hero-badge-txt">Years of<br>Craftsmanship</span>
        </div>
      </div>
    </section>

    <!-- MARQUEE STRIP -->
    <div class="strip">
      <div class="strip-inner">
        <template v-for="loop in 2" :key="loop">
          <template v-for="(item, idx) in marqueeItems" :key="`${loop}-${idx}`">
            <span class="strip-item">{{ item }}</span>
            <span class="strip-sep">&#10022;</span>
          </template>
        </template>
      </div>
    </div>

    <!-- PRODUCTS -->
    <section ref="productsRef" id="products">
      <div class="container">
        <div class="products-header">
          <div>
            <p class="section-eyebrow">Our Collection</p>
            <h2 class="section-title">Featured Products</h2>
            <div class="section-line"></div>
          </div>
          <router-link to="/products" class="btn-ghost">View All Products &rarr;</router-link>
        </div>

        <div class="products-grid">
          <div class="product-card" v-for="p in featuredProducts" :key="p.name">
            <div class="product-img-wrap">
              <div class="product-art">
                <ProductArt :type="p.type" :color="p.color" :accent="p.accent" />
              </div>
              <div class="product-overlay"></div>
            </div>
            <p class="product-name">{{ p.name }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ABOUT -->
    <section ref="aboutRef" id="about" class="about-section">
      <div class="container">
        <div class="about-grid">
          <div class="about-images">
            <img class="about-img-main" src="/Pictures/making_1.jpg" alt="Artisan craftsmanship">
            <img class="about-img-secondary" src="/Pictures/Making_2.jpg" alt="Artisan weaving">
            <div class="about-years">
              <span class="about-years-num">20+</span>
              <span class="about-years-txt">Years<br>Experience</span>
            </div>
          </div>

          <div class="about-text">
            <p class="section-eyebrow">Who We Are</p>
            <h2 class="section-title">A Legacy of<br><em>Fine Craft</em></h2>
            <div class="section-line"></div>
            <p>Oriental Artifacts is a Chiang Mai–based handicraft business with over 30 years of experience serving international customers. Specializing in authentic handmade carpets, textiles, jewelry, and cultural artifacts.</p>
            <p>The store showcases pieces crafted by skilled artisans across Asia and the Middle East. Each item reflects tradition, heritage, and timeless craftsmanship, making Oriental Artifacts a trusted destination for those seeking meaningful and high-quality handcrafted goods.</p>
            <router-link to="/products" class="btn-primary about-cta">Explore Collection</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- OUR RANGE -->
    <section ref="rangeRef" class="range-section" id="range">
      <div class="container">
        <div class="range-header">
          <div>
            <p class="section-eyebrow">What We Offer</p>
            <h2 class="section-title">Our Range</h2>
            <div class="section-line"></div>
          </div>
          <router-link to="/products" class="btn-ghost range-header-link">View All &rarr;</router-link>
        </div>
        <div class="range-grid">
          <div class="range-card">
            <svg class="range-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="4" y="10" width="32" height="20" rx="1"/>
              <path d="M4,15 L36,15 M4,20 L36,20 M4,25 L36,25"/>
              <path d="M10,10 L10,30 M20,10 L20,30 M30,10 L30,30"/>
            </svg>
            <h3 class="range-name">Carpets & Rugs</h3>
            <p class="range-desc">Handwoven Persian and Kashmiri carpets crafted with intricate designs, rich colors, and generations of traditional weaving expertise.</p>
          </div>
          <div class="range-card">
            <svg class="range-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="20" cy="20" r="12"/>
              <circle cx="20" cy="20" r="5"/>
              <path d="M20,8 L20,4 M20,36 L20,32 M32,20 L36,20 M8,20 L4,20"/>
              <path d="M28,12 L31,9 M12,28 L9,31 M28,28 L31,31 M12,12 L9,9"/>
            </svg>
            <h3 class="range-name">Jewelry</h3>
            <p class="range-desc">Artisan-crafted jewelry featuring traditional designs, natural materials, and timeless elegance inspired by diverse cultures.</p>
          </div>
          <div class="range-card">
            <svg class="range-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M8,8 Q20,4 32,8 L30,32 Q20,36 10,32Z"/>
              <path d="M8,8 Q20,12 32,8"/>
              <path d="M10,16 Q20,20 30,16"/>
              <path d="M10,24 Q20,28 30,24"/>
            </svg>
            <h3 class="range-name">Scarves & Textiles</h3>
            <p class="range-desc">Elegant handmade scarves and fine fabrics, including silk and pashmina, known for their softness, detail, and cultural heritage.</p>
          </div>
          <div class="range-card">
            <svg class="range-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M14,6 C14,6 10,12 10,20 C10,28 14,34 20,36 C26,34 30,28 30,20 C30,12 26,6 26,6"/>
              <path d="M14,6 Q20,2 26,6"/>
              <path d="M12,16 Q20,14 28,16"/>
              <path d="M11,24 Q20,22 29,24"/>
              <circle cx="20" cy="26" r="3" fill="currentColor" opacity="0.5"/>
            </svg>
            <h3 class="range-name">Papier-Mâché Art</h3>
            <p class="range-desc">Delicately handcrafted and hand-painted decorative pieces from Kashmir, showcasing intricate patterns and refined artistry.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section ref="faqRef" id="faq">
      <div class="container">
        <div class="section-header-centered">
          <p class="section-eyebrow">Got Questions?</p>
          <h2 class="section-title">Frequently Asked</h2>
          <div class="section-line section-line-centered"></div>
        </div>
        <div class="faq-grid">
          <div class="faq-item">
            <h3 class="faq-q">Common Queries</h3>
            <p class="faq-a">Find answers to frequently asked questions about our collection, ordering process, and care instructions for your handcrafted pieces.</p>
          </div>
          <div class="faq-item">
            <h3 class="faq-q">Shipping & Delivery</h3>
            <p class="faq-a">Our shipping is reliable and secure, ensuring your product reaches you in pristine condition. We deliver worldwide with care and efficiency.</p>
          </div>
          <div class="faq-item">
            <h3 class="faq-q">Custom Orders</h3>
            <p class="faq-a">For custom orders, please contact us directly to discuss your preferences and requirements. We'll work closely with you to bring your vision to life.</p>
          </div>
          <div class="faq-item">
            <h3 class="faq-q">Care Instructions</h3>
            <p class="faq-a">Proper care ensures the longevity of the product. Follow our maintenance tips to keep your pieces looking exquisite for years to come.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- REVIEWS -->
    <section ref="reviewsRef" id="reviews" class="reviews-section">
      <div class="container">
        <div class="section-header-centered">
          <p class="section-eyebrow">What Our Customers Say</p>
          <h2 class="section-title">Reviews</h2>
          <div class="section-line section-line-centered"></div>
        </div>

        <!-- Summary bar -->
        <div class="reviews-summary">
          <div class="reviews-score">
            <span class="reviews-score-num">{{ avgScore }}</span>
            <div class="reviews-score-stars">
              <span
                v-for="i in 5"
                :key="i"
                class="star-icon score-star"
                :class="{ empty: isScoreStarEmpty(i) }"
              >&#9733;</span>
            </div>
            <span class="reviews-count">{{ totalReviewsCount }} reviews</span>
          </div>
          <div class="reviews-bars">
            <div class="reviews-bar-row" v-for="star in ratingStars" :key="star">
              <span class="reviews-bar-label">{{ star }}</span>
              <span class="star-icon bar-star">&#9733;</span>
              <div class="reviews-bar-track">
                <div class="reviews-bar-fill" :class="getBarWidthClass(star)"></div>
              </div>
              <span class="bar-percentage">{{ getRatingPercentage(star) }}%</span>
            </div>
          </div>
        </div>

        <!-- Review cards -->
        <div class="reviews-grid">
          <div class="review-card" v-for="(r, idx) in displayedReviews" :key="idx">
            <div class="review-stars">
              <span
                v-for="i in 5"
                :key="i"
                class="star-icon card-star"
                :class="{ empty: isCardStarEmpty(i, r.rating) }"
              >&#9733;</span>
            </div>
            <p class="review-text">&ldquo;{{ r.text }}&rdquo;</p>
            <div class="review-author">
              <div class="review-avatar">{{ r.name.charAt(0) }}</div>
              <div>
                <div class="review-name">{{ r.name }}{{ r.location ? ' · ' + r.location : '' }}</div>
                <div class="review-date">{{ r.date }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Write a review -->
        <div class="review-form-wrap">
          <h3 class="review-form-title">Share Your Experience</h3>
          <div class="star-picker">
            <span
              v-for="val in 5"
              :key="val"
              class="star-pick"
              :class="{ active: isPickerStarActive(val) }"
              @mouseover="setHoverRating(val)"
              @mouseout="clearHoverRating"
              @click="selectRating(val)"
            >&#9733;</span>
          </div>
          <div class="hp-field" aria-hidden="true">
            <input v-model="revHoneypot" type="text" tabindex="-1" autocomplete="off">
          </div>
          <div class="review-form-grid">
            <div class="review-form-group">
              <label class="review-form-label">Your Name *</label>
              <input class="review-form-input" v-model="revName" type="text" maxlength="80" placeholder="e.g. Sophie M." required>
            </div>
            <div class="review-form-group">
              <label class="review-form-label">Where are you from?</label>
              <input class="review-form-input" v-model="revLocation" type="text" maxlength="80" placeholder="e.g. Paris, France">
            </div>
          </div>
          <textarea class="review-form-textarea" v-model="revText" maxlength="1000" placeholder="Tell others about your experience with Oriental Artifacts…"></textarea>
          <br>
          <button class="review-form-btn" @click="submitReview">Post Review</button>
          <p class="review-success" v-if="revSuccess">Thank you! Your review has been posted.</p>
          <p class="review-error" v-if="revError">{{ revError }}</p>
        </div>
      </div>
    </section>

    <!-- CUSTOMER PHOTO STRIP -->
    <section class="photo-strip">
      <div class="photo-strip-header">
        <p class="section-eyebrow">Our Community</p>
        <h2 class="section-title">Happy Customers</h2>
        <div class="section-line section-line-centered"></div>
      </div>
      <div class="photo-strip-outer">
        <div class="photo-strip-track">
          <template v-for="loop in 2" :key="loop">
            <div class="customer-photo-card" v-for="n in customerPhotos" :key="`${loop}-${n}`">
              <img
                v-if="!hasPhotoFailed(n)"
                class="customer-photo-img"
                :src="`/Pictures/Customers/customer_${n}.jpeg`"
                alt="Happy customer"
                @error="handlePhotoError(n)"
              >
              <div v-else class="customer-photo-img-placeholder">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="24" cy="18" r="9" stroke="#b89a6a" stroke-width="1.5"/>
                  <path d="M6 42c0-9.941 8.059-18 18-18s18 8.059 18 18" stroke="#b89a6a" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
          </template>
        </div>
      </div>
    </section>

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
          <form class="contact-form" @submit.prevent="handleContactSubmit">
            <div class="hp-field" aria-hidden="true">
              <input v-model="contactHoneypot" type="text" name="_gotcha" tabindex="-1" autocomplete="off">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">First Name *</label>
                <input class="form-input" v-model="contactFirstName" type="text" maxlength="80" placeholder="Your first name" required>
              </div>
              <div class="form-group">
                <label class="form-label">Last Name *</label>
                <input class="form-input" v-model="contactLastName" type="text" maxlength="80" placeholder="Your last name" required>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email *</label>
              <input class="form-input" v-model="contactEmail" type="email" maxlength="160" placeholder="your@email.com" required>
            </div>
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input class="form-input" v-model="contactPhone" type="tel" maxlength="40" placeholder="+1 000 000 0000">
            </div>
            <div class="form-group">
              <label class="form-label">Message</label>
              <textarea class="form-textarea" v-model="contactMessage" maxlength="2000" placeholder="Tell us about your inquiry…"></textarea>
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
              <li><router-link to="/products">Products</router-link></li>
              <li><a @click.prevent="scrollToSection('about')">About</a></li>
              <li><a @click.prevent="scrollToSection('range')">Our Range</a></li>
              <li><a @click.prevent="scrollToSection('faq')">FAQs</a></li>
              <li><a @click.prevent="scrollToSection('contact')">Contact</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-col-title">Policies</p>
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
          <p class="footer-copy">© 2026 Oriental Artifacts. All rights reserved.</p>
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

const productsRef = ref(null);
const aboutRef = ref(null);
const rangeRef = ref(null);
const faqRef = ref(null);
const reviewsRef = ref(null);
const contactRef = ref(null);

const sectionRefs = {
  products: productsRef,
  about: aboutRef,
  range: rangeRef,
  faq: faqRef,
  reviews: reviewsRef,
  contact: contactRef
};

const navScrolled = ref(false);

const marqueeItems = [
  'Handcrafted Carpets',
  'Kashmiri Textiles',
  'Artisan Jewelry',
  'Papier-Mâché Art',
  'Persian Rugs',
  'Silk Scarves',
  'Cultural Artifacts',
  'Pashmina Shawls'
];

const customerPhotos = [1, 2, 3, 4, 5];
const failedPhotos = ref({});

const ratingStars = [5, 4, 3, 2, 1];

const featuredProducts = [
  { name: "Handwoven Silk Kashan Rug", type: "carpet", color: "#8a2b2b", accent: "#d4af37" },
  { name: "Teak Wood Elephant Panel", type: "wood", color: "#5c4033", accent: "#b89a6a" },
  { name: "Engraved Brass Urn", type: "brass", color: "#d4af37", accent: "#5c4033" },
  { name: "Pure Pashmina Shawl", type: "shawl", color: "#e3dac9", accent: "#8a7050" },
  { name: "Silver Lapis Lazuli Necklace", type: "jewelry", color: "#000080", accent: "#d3d3d3" },
  { name: "Papier-Mâché Floral Vase", type: "other", color: "#faf5ec", accent: "#b89060" }
];

const SEED_REVIEWS = [
  { name: 'Robbie B.W.', location: 'Vancouver, Canada', rating: 5, date: 'June 2024',
    text: 'I had a great experience with Mir. I bought a teak hand‑carved elephant table and five stools, and the two‑month delivery was expected due to fumigation and customs. Packaging was excellent, everything arrived in perfect condition, and Mir’s communication was outstanding. I’d definitely recommend them.' },
  { name: 'Majid M.', location: 'Dubai, UAE', rating: 5, date: 'April 2025',
    text: 'Searched for a gift shop in chiang Mai google maps suggested to this location. Got local gift items at reasonable price. Giving 5 star bcz of Nice staff, Good product and Quality. From Dubai UAE' },
  { name: 'Saman S.', location: 'Delhi, India', rating: 5, date: 'February 2025',
    text: 'Best place to visit for handmade carpets, superb in quality, unique in design and reasonably priced. supportive and friendly staff!' },
];

const reviews = ref([...SEED_REVIEWS]);
const sheetSummary = ref({ count: 0, roundedAvg: 0 });

const totalReviewsCount = computed(() => {
  return reviews.value.length + sheetSummary.value.count;
});

const avgScore = computed(() => {
  const total = totalReviewsCount.value;
  if (!total) return '5.0';
  const localSum = reviews.value.reduce((sum, r) => sum + r.rating, 0);
  const remoteSum = sheetSummary.value.count * sheetSummary.value.roundedAvg;
  return ((localSum + remoteSum) / total).toFixed(1);
});

const roundedAvgScore = computed(() => {
  return Math.round(Number(avgScore.value));
});

const displayedReviews = computed(() => {
  return [...reviews.value].reverse().slice(0, 6);
});

const selectedRating = ref(0);
const revHover = ref(0);
const revName = ref('');
const revLocation = ref('');
const revText = ref('');
const revHoneypot = ref('');
const revSuccess = ref(false);
const revError = ref('');

const contactFirstName = ref('');
const contactLastName = ref('');
const contactEmail = ref('');
const contactPhone = ref('');
const contactMessage = ref('');
const contactHoneypot = ref('');
const formSuccess = ref(false);
const formError = ref('');
const isSubmitting = ref(false);

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzk4MiVWsGbyriyMERr4x-YFWIAdXnbv6d2d1q6e70ZQ23vdQy7vMcCZfWB5fDOdSDS8g/exec';

function isScoreStarEmpty(starIndex) {
  return starIndex > roundedAvgScore.value;
}

function isCardStarEmpty(starIndex, rating) {
  return starIndex > rating;
}

function isPickerStarActive(val) {
  const current = revHover.value || selectedRating.value;
  return val <= current;
}

function setHoverRating(val) {
  revHover.value = val;
}

function clearHoverRating() {
  revHover.value = 0;
}

function selectRating(val) {
  selectedRating.value = val;
}

function getRatingPercentage(star) {
  const total = totalReviewsCount.value;
  if (!total) return 0;
  let count = reviews.value.filter(r => r.rating === star).length;
  if (sheetSummary.value.count > 0 && sheetSummary.value.roundedAvg === star) {
    count += sheetSummary.value.count;
  }
  return Math.round((count / total) * 100);
}

function getBarWidthClass(star) {
  const pct = getRatingPercentage(star);
  const stepped = Math.round(pct / 5) * 5;
  return `bar-width-${stepped}`;
}

function handlePhotoError(photoId) {
  failedPhotos.value[photoId] = true;
}

function hasPhotoFailed(photoId) {
  return Boolean(failedPhotos.value[photoId]);
}

function sanitizeSheetCell(val) {
  const str = String(val || '').trim();
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}

function parseStoredReviews(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const valid = parsed
      .filter(r => r && typeof r.name === 'string' && r.name.trim() && typeof r.text === 'string' && r.text.trim())
      .map(r => {
        const numericRating = Number(r.rating);
        const rating = Number.isFinite(numericRating) ? Math.min(Math.max(Math.round(numericRating), 1), 5) : 5;
        return {
          name: r.name.trim().slice(0, 80),
          location: typeof r.location === 'string' ? r.location.trim().slice(0, 80) : '',
          rating,
          date: typeof r.date === 'string' ? r.date.slice(0, 40) : '',
          text: r.text.trim().slice(0, 1000)
        };
      });
    return valid.length ? valid : null;
  } catch {
    return null;
  }
}

function submitReview() {
  revError.value = '';
  revSuccess.value = false;

  if (revHoneypot.value.trim().length > 0) {
    revSuccess.value = true;
    return;
  }

  const name = revName.value.trim().slice(0, 80);
  const text = revText.value.trim().slice(0, 1000);
  if (!name) { revError.value = 'Please enter your name.'; return; }
  if (!selectedRating.value) { revError.value = 'Please select a star rating.'; return; }
  if (!text) { revError.value = 'Please write a short review.'; return; }

  const location = revLocation.value.trim().slice(0, 80);
  const rating = Math.min(Math.max(Math.round(selectedRating.value), 1), 5);
  const now = new Date();
  const date = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  // Post to Google Sheets with spreadsheet-formula sanitization
  fetch(SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify({
      name: sanitizeSheetCell(name),
      location: sanitizeSheetCell(location),
      rating,
      date,
      text: sanitizeSheetCell(text)
    }),
  }).catch(() => {});

  const newReview = { name, location, rating, date, text };
  reviews.value.push(newReview);
  try {
    localStorage.setItem('oa_reviews', JSON.stringify(reviews.value));
  } catch {}

  revName.value = '';
  revLocation.value = '';
  revText.value = '';
  selectedRating.value = 0;
  revSuccess.value = true;
  setTimeout(() => { revSuccess.value = false; }, 4000);
}

async function handleContactSubmit() {
  if (isSubmitting.value) return;
  formSuccess.value = false;
  formError.value = '';
  isSubmitting.value = true;

  const result = await submitContactForm({
    firstName: contactFirstName.value,
    lastName: contactLastName.value,
    email: contactEmail.value,
    phone: contactPhone.value,
    message: contactMessage.value,
    honeypot: contactHoneypot.value
  });

  isSubmitting.value = false;

  if (result.ok) {
    formSuccess.value = true;
    contactFirstName.value = '';
    contactLastName.value = '';
    contactEmail.value = '';
    contactPhone.value = '';
    contactMessage.value = '';
    contactHoneypot.value = '';
  } else {
    formError.value = result.error;
  }
}

function scrollToSection(id) {
  const target = sectionRefs[id]?.value;
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

function handleScroll() {
  navScrolled.value = window.scrollY > 30;
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll);

  try {
    const stored = localStorage.getItem('oa_reviews');
    if (stored) {
      const validReviews = parseStoredReviews(stored);
      if (validReviews) {
        reviews.value = validReviews;
      }
    }
  } catch {}

  fetch(SHEET_URL)
    .then(r => r.json())
    .then(data => {
      if (data && Number.isFinite(Number(data.count)) && Number(data.count) > 0) {
        const safeCount = Math.min(Math.max(Math.floor(Number(data.count)), 0), 10000);
        const rawAvg = Number(data.avg);
        const safeAvg = Number.isFinite(rawAvg) ? Math.min(Math.max(Math.round(rawAvg), 1), 5) : 5;
        sheetSummary.value = { count: safeCount, roundedAvg: safeAvg };
      }
    })
    .catch(() => {});
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
/* HERO */
.hero {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding-top: 5rem;
  position: relative;
  overflow: hidden;
}

.hero-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 5rem 4rem 5rem 6rem;
  position: relative;
  z-index: 2;
}

.hero-logo-img {
  width: 160px;
  margin-bottom: 1.5rem;
  display: block;
  mix-blend-mode: multiply;
  margin-left: 55px;
}

.hero-eyebrow {
  font-size: 0.72rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 1.5rem;
  font-weight: 400;
}

.hero-title {
  font-family: var(--serif);
  font-size: clamp(3.5rem, 6vw, 6rem);
  font-weight: 300;
  line-height: 1.05;
  color: var(--ink);
  margin-bottom: 1.8rem;
  letter-spacing: -0.01em;
}

.hero-desc {
  font-size: 1rem;
  color: var(--ink-soft);
  max-width: 420px;
  line-height: 1.8;
  margin-bottom: 3rem;
  font-weight: 300;
}

.hero-actions {
  display: flex;
  gap: 1.2rem;
  align-items: center;
}

.hero-right {
  position: relative;
  overflow: hidden;
}

.hero-img-main {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-img-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, rgba(247,242,235,0.45) 0%, transparent 60%);
}

.hero-badge {
  position: absolute;
  top: calc(3rem + 75px);
  right: 2.5rem;
  background: var(--cream);
  border: 1px solid var(--gold-light);
  padding: 1rem 1.2rem;
  text-align: center;
}
.hero-badge-num {
  font-family: var(--serif);
  font-size: 2rem;
  color: var(--gold);
  line-height: 1;
  display: block;
}
.hero-badge-txt {
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-soft);
  display: block;
  margin-top: 0.3rem;
}

/* MARQUEE STRIP */
.strip {
  background: var(--ink);
  color: var(--cream);
  padding: 1rem 0;
  overflow: hidden;
  white-space: nowrap;
}
.strip-inner {
  display: inline-flex;
  gap: 3rem;
  animation: scroll-x 22s linear infinite;
}
.strip-item {
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold-light);
  flex-shrink: 0;
}
.strip-sep {
  color: rgba(255,255,255,0.2);
}
@keyframes scroll-x {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* PRODUCTS */
.products-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 3.5rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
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

.product-card:hover .product-img-wrap .product-art {
  transform: scale(1.04);
}

.product-art {
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-name {
  font-family: var(--serif);
  font-size: 1.15rem;
  font-weight: 400;
  color: var(--ink);
  margin-bottom: 0.3rem;
}

/* ABOUT */
.about-section {
  background: var(--cream-dark);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6rem;
  align-items: center;
}

.about-images {
  position: relative;
  height: 560px;
}

.about-img-main {
  position: absolute;
  top: 0;
  left: 0;
  width: 70%;
  height: 85%;
  object-fit: cover;
  display: block;
}

.about-img-secondary {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 52%;
  height: 50%;
  object-fit: cover;
  display: block;
  border: 5px solid var(--cream);
}

.about-years {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: var(--gold);
  color: var(--white);
  width: 100px;
  height: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  z-index: 3;
}
.about-years-num {
  font-family: var(--serif);
  font-size: 2.2rem;
  font-weight: 300;
  line-height: 1;
}
.about-years-txt {
  font-size: 0.6rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1.3;
  margin-top: 0.3rem;
}

.about-text p {
  color: var(--ink-soft);
  font-size: 1rem;
  line-height: 1.9;
  margin-bottom: 1.4rem;
}

.about-cta {
  margin-top: 1rem;
  display: inline-block;
}

/* RANGE */
.range-section {
  background: var(--ink);
  color: var(--cream);
}
.range-section .section-title {
  color: var(--cream);
}
.range-section .section-eyebrow {
  color: var(--gold-light);
}

.range-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 3.5rem;
}

.range-header-link {
  color: rgba(237,229,216,0.55);
  border-color: rgba(184,154,106,0.4);
}

.range-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.range-card {
  border: 1px solid rgba(184,154,106,0.25);
  padding: 2rem 1.8rem;
  transition: border-color 0.3s, background 0.3s;
  cursor: default;
}
.range-card:hover {
  border-color: var(--gold);
  background: rgba(184,154,106,0.06);
}

.range-icon {
  width: 40px;
  height: 40px;
  margin-bottom: 1.5rem;
  color: var(--gold-light);
}

.range-name {
  font-family: var(--serif);
  font-size: 1.4rem;
  font-weight: 400;
  color: var(--cream);
  margin-bottom: 0.8rem;
  letter-spacing: -0.01em;
}

.range-desc {
  font-size: 0.88rem;
  color: rgba(237,229,216,0.55);
  line-height: 1.75;
}

/* FAQ */
.faq-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border: 1px solid rgba(184,154,106,0.25);
}

.faq-item {
  padding: 2.5rem;
  border-bottom: 1px solid rgba(184,154,106,0.25);
  border-right: 1px solid rgba(184,154,106,0.25);
  transition: background 0.25s;
  cursor: default;
}
.faq-item:hover {
  background: var(--cream-dark);
}
.faq-item:nth-child(2n) {
  border-right: none;
}
.faq-item:nth-last-child(-n+2) {
  border-bottom: none;
}

.faq-q {
  font-family: var(--serif);
  font-size: 1.2rem;
  font-weight: 500;
  color: var(--ink);
  margin-bottom: 0.8rem;
}
.faq-a {
  font-size: 0.9rem;
  color: var(--ink-soft);
  line-height: 1.75;
}

/* REVIEWS */
.reviews-section {
  background: var(--cream-dark);
}

.reviews-summary {
  display: flex;
  align-items: center;
  gap: 3rem;
  margin-bottom: 3.5rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(184,154,106,0.2);
}

.reviews-score {
  text-align: center;
  flex-shrink: 0;
}
.reviews-score-num {
  font-family: var(--serif);
  font-size: 5rem;
  font-weight: 300;
  color: var(--ink);
  line-height: 1;
  display: block;
}
.reviews-score-stars {
  display: flex;
  gap: 4px;
  justify-content: center;
  margin: 0.4rem 0 0.3rem;
}
.star-icon {
  color: var(--gold);
}
.star-icon.empty {
  color: rgba(184,154,106,0.3);
}
.score-star {
  font-size: 1.1rem;
}
.bar-star {
  font-size: 0.75rem;
}
.card-star {
  font-size: 0.95rem;
}
.reviews-count {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.reviews-bars {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.reviews-bar-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.8rem;
  color: var(--ink-soft);
}
.reviews-bar-track {
  flex: 1;
  height: 4px;
  background: rgba(184,154,106,0.2);
  border-radius: 2px;
  overflow: hidden;
}
.reviews-bar-fill {
  height: 100%;
  background: var(--gold);
  border-radius: 2px;
  transition: width 0.6s ease;
}

/* Bar width classes */
.bar-width-0 { width: 0%; }
.bar-width-5 { width: 5%; }
.bar-width-10 { width: 10%; }
.bar-width-15 { width: 15%; }
.bar-width-20 { width: 20%; }
.bar-width-25 { width: 25%; }
.bar-width-30 { width: 30%; }
.bar-width-35 { width: 35%; }
.bar-width-40 { width: 40%; }
.bar-width-45 { width: 45%; }
.bar-width-50 { width: 50%; }
.bar-width-55 { width: 55%; }
.bar-width-60 { width: 60%; }
.bar-width-65 { width: 65%; }
.bar-width-70 { width: 70%; }
.bar-width-75 { width: 75%; }
.bar-width-80 { width: 80%; }
.bar-width-85 { width: 85%; }
.bar-width-90 { width: 90%; }
.bar-width-95 { width: 95%; }
.bar-width-100 { width: 100%; }

.reviews-bar-label {
  min-width: 14px;
  text-align: right;
}
.bar-percentage {
  font-size: 0.78rem;
  min-width: 28px;
  color: var(--ink-soft);
}

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 3.5rem;
}

.review-card {
  background: var(--cream);
  padding: 1.8rem;
  border: 1px solid rgba(184,154,106,0.18);
  transition: border-color 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
}
.review-card:hover {
  border-color: var(--gold);
  box-shadow: 0 4px 24px rgba(184,154,106,0.1);
}

.review-stars {
  display: flex;
  gap: 3px;
  margin-bottom: 0.9rem;
}

.review-text {
  font-size: 0.92rem;
  color: var(--ink-soft);
  line-height: 1.8;
  margin-bottom: 1.2rem;
  font-style: italic;
}

.review-author {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-top: auto;
}
.review-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--serif);
  font-size: 0.95rem;
  color: var(--white);
  flex-shrink: 0;
}
.review-name {
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--ink);
}
.review-date {
  font-size: 0.72rem;
  color: var(--ink-soft);
  letter-spacing: 0.05em;
  margin-top: 0.15rem;
}

.review-form-wrap {
  background: var(--cream);
  border: 1px solid rgba(184,154,106,0.2);
  padding: 2.5rem;
}
.review-form-title {
  font-family: var(--serif);
  font-size: 1.8rem;
  font-weight: 300;
  color: var(--ink);
  margin-bottom: 1.5rem;
}
.star-picker {
  display: flex;
  gap: 6px;
  margin-bottom: 1.5rem;
}
.star-pick {
  font-size: 1.6rem;
  cursor: pointer;
  color: rgba(184,154,106,0.3);
  transition: color 0.15s, transform 0.15s;
  user-select: none;
  line-height: 1;
}
.star-pick.active,
.star-pick:hover {
  color: var(--gold);
  transform: scale(1.15);
}
.review-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
  margin-bottom: 1.2rem;
}
.review-form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.review-form-label {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
  font-weight: 400;
}
.review-form-input,
.review-form-textarea {
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(184,154,106,0.4);
  padding: 0.7rem 0;
  font-size: 0.95rem;
  color: var(--ink);
  font-family: var(--sans);
  font-weight: 300;
  outline: none;
  transition: border-color 0.2s;
  width: 100%;
}
.review-form-input:focus,
.review-form-textarea:focus {
  border-color: var(--gold);
}
.review-form-input::placeholder,
.review-form-textarea::placeholder {
  color: rgba(122, 111, 98, 0.4);
}
.review-form-textarea {
  resize: none;
  height: 90px;
  margin-bottom: 1.2rem;
}
.review-form-btn {
  background: var(--ink);
  color: var(--cream);
  padding: 1rem 2.8rem;
  border: none;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-family: var(--sans);
  font-weight: 400;
  cursor: pointer;
  transition: background 0.25s;
  margin-top: 0.5rem;
}
.review-form-btn:hover {
  background: var(--gold);
}
.review-success {
  color: var(--gold);
  font-size: 0.88rem;
  margin-top: 0.8rem;
}
.review-error {
  color: #a13a2f;
  font-size: 0.88rem;
  margin-top: 0.8rem;
}

/* CUSTOMER PHOTO STRIP */
.photo-strip {
  background: var(--cream-dark);
  padding: 4rem 0;
  overflow: hidden;
}
.photo-strip-header {
  text-align: center;
  margin-bottom: 2.5rem;
  padding: 0 4rem;
}
.photo-strip-outer {
  overflow: hidden;
  width: 100%;
}
.photo-strip-track {
  display: flex;
  gap: 1.5rem;
  white-space: nowrap;
  width: max-content;
  animation: scroll-photos 35s linear infinite;
}
.photo-strip-track:hover {
  animation-play-state: paused;
}
@keyframes scroll-photos {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.customer-photo-card {
  display: inline-flex;
  flex-direction: column;
  width: 260px;
  flex-shrink: 0;
  white-space: normal;
  vertical-align: top;
}
.customer-photo-img {
  width: 260px;
  height: 300px;
  object-fit: cover;
  display: block;
}
.customer-photo-img-placeholder {
  width: 260px;
  height: 300px;
  background: var(--cream);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }
  .hero-right {
    height: 400px;
  }
  .hero-left {
    padding: 4rem 2rem 3rem;
  }
  .products-grid {
    grid-template-columns: 1fr 1fr;
  }
  .range-grid {
    grid-template-columns: 1fr 1fr;
  }
  .about-grid,
  .faq-grid {
    grid-template-columns: 1fr;
  }
  .reviews-grid {
    grid-template-columns: 1fr;
  }
  .reviews-summary {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }
  .review-form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
