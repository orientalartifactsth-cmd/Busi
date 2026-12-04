<template>
  <div class="privacy-page">
    <!-- NAV -->
    <nav :class="{ 'nav-scrolled': navScrolled }">
      <router-link to="/" class="nav-logo">
        <img src="/Pictures/Oriental_Logo.png" alt="Oriental Artifacts Logo" class="nav-logo-img">
      </router-link>
      <ul class="nav-links">
        <li><router-link to="/products">Products</router-link></li>
        <li><router-link to="/#about">About</router-link></li>
        <li><router-link to="/#range">Our Range</router-link></li>
        <li><router-link to="/#faq">FAQs</router-link></li>
        <li><router-link to="/#reviews">Reviews</router-link></li>
        <li><router-link to="/#contact">Contact</router-link></li>
      </ul>
      <router-link to="/#contact" class="nav-cta">Get in Touch</router-link>
    </nav>

    <!-- PAGE HEADER -->
    <div class="page-header">
      <p class="breadcrumb"><router-link to="/">Home</router-link><span>›</span> Privacy Policy</p>
      <h1 class="page-title">Privacy <em>Policy</em></h1>
      <div class="page-line"></div>
      <p class="last-updated">Last updated: June 2026</p>
    </div>

    <!-- CONTENT -->
    <div class="content">
      <div class="highlight-box">
        We respect your privacy. This page explains what personal information we collect through our website, how we use it, and how we keep it safe. We do not sell products online — this website exists so you can explore our collection and get in touch with us directly.
      </div>

      <div v-for="section in policySections" :key="section.title" class="section">
        <h2 class="section-title">{{ section.title }}</h2>
        <p v-for="(para, i) in section.paragraphs" :key="i">
          {{ para.text }}
          <router-link v-if="para.linkText" :to="para.linkTo" class="inline-link">{{ para.linkText }}</router-link>
          <template v-if="para.after">{{ para.after }}</template>
        </p>
      </div>
    </div>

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
              <li><router-link to="/#about">About</router-link></li>
              <li><router-link to="/#range">Our Range</router-link></li>
              <li><router-link to="/#faq">FAQs</router-link></li>
              <li><router-link to="/#contact">Contact</router-link></li>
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
import { ref, onMounted, onUnmounted } from 'vue';

const navScrolled = ref(false);

const policySections = [
  {
    title: 'Who We Are',
    paragraphs: [
      { text: 'Oriental Artifacts is a curated collection of handcrafted goods based in Chiang Mai, Thailand. We source authentic artifacts, textiles, and decorative pieces from skilled artisans across Southeast Asia and beyond.' },
      { text: 'If you have any questions about this policy, please reach out via our ', linkText: 'contact form', linkTo: '/#contact', after: '.' }
    ]
  },
  {
    title: 'What Information We Collect',
    paragraphs: [
      { text: 'We collect personal information that you voluntarily provide through our contact form (name, email address, phone number, and message) as well as information you choose to submit in our customer review form (your name, optional location, star rating, and review text).' },
      { text: 'We do not collect any payment information, as we do not process sales through this website.' }
    ]
  },
  {
    title: 'How We Use Your Information',
    paragraphs: [
      { text: 'Contact form submissions are delivered via Formspree and used solely to respond to your inquiry by email or phone. Customer review submissions are stored in Google Sheets and saved locally in your browser (localStorage) to display ratings and feedback on the site.' },
      { text: 'We will never use your contact details to send unsolicited marketing messages, and we will never sell your personal information to third parties.' }
    ]
  },
  {
    title: 'How We Store Your Information',
    paragraphs: [
      { text: 'Your inquiry details are handled securely and accessed only by our team. We retain your contact information only for as long as necessary to handle your inquiry and any follow-up communication.' }
    ]
  },
  {
    title: 'Third-Party Services & Local Storage',
    paragraphs: [
      { text: 'Our website does not run third-party advertising trackers or analytics cookies. However, your browser connects to third-party services when loading Google Fonts, displaying our embedded Google Maps showroom location, submitting contact inquiries via Formspree, or submitting and loading review counts via Google Apps Script. Reviews you submit are also saved in your browser localStorage under oa_reviews.' }
    ]
  },
  {
    title: 'Your Rights',
    paragraphs: [
      { text: 'You have the right to ask what personal information we hold about you, to request that we correct or delete it, or to ask us to stop using it. To make any such request, please contact us through our ', linkText: 'contact page', linkTo: '/#contact', after: '.' }
    ]
  },
  {
    title: 'Changes to This Policy',
    paragraphs: [
      { text: 'We may update this Privacy Policy from time to time. Any changes will be reflected on this page with a revised date at the top.' }
    ]
  }
];

function handleScroll() {
  navScrolled.value = window.scrollY > 30;
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
/* PAGE HEADER */
.page-header {
  padding: 8rem 4rem 3rem;
  max-width: 860px;
  margin: 0 auto;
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
  font-size: clamp(2.2rem, 4vw, 3.5rem);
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
.last-updated {
  font-size: 0.78rem;
  color: var(--ink-soft);
  letter-spacing: 0.06em;
  margin-top: 1rem;
}

/* CONTENT */
.content {
  max-width: 860px;
  margin: 0 auto;
  padding: 4rem 4rem 7rem;
}

.highlight-box {
  background: var(--cream-dark);
  border-left: 3px solid var(--gold);
  padding: 1.2rem 1.6rem;
  margin-bottom: 3rem;
  font-size: 0.92rem;
  color: var(--ink-mid);
  line-height: 1.85;
}

.section {
  margin-bottom: 3rem;
}

.section-title {
  font-family: var(--serif);
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--ink);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(184,154,106,0.2);
}

.content p {
  color: var(--ink-soft);
  font-size: 0.95rem;
  line-height: 1.9;
  margin-bottom: 1rem;
}
.content p:last-child {
  margin-bottom: 0;
}

:deep(.inline-link) {
  color: var(--gold-dark);
  text-decoration: none;
  border-bottom: 1px solid rgba(138,112,80,0.3);
  transition: border-color 0.2s;
}
:deep(.inline-link:hover) {
  border-color: var(--gold);
}

@media (max-width: 900px) {
  .page-header {
    padding: 6rem 2rem 2rem;
  }
  .content {
    padding: 3rem 2rem 5rem;
  }
}
</style>
