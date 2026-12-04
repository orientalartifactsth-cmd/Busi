<template>
  <svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" class="product-svg">
    <rect width="200" height="250" :fill="color" />

    <g v-if="type === 'carpet'" transform="translate(100,125)">
      <rect x="-60" y="-90" width="120" height="180" fill="#a52a2a" :stroke="accent" stroke-width="2" rx="2" />
      <rect x="-50" y="-80" width="100" height="160" fill="none" :stroke="accent" stroke-width="1.5" stroke-dasharray="4,4" />
      <line v-for="x in carpetFringeX" :key="`top-${x}`" :x1="x" y1="-95" :x2="x" y2="-90" stroke="#f0e8d8" stroke-width="2" />
      <line v-for="x in carpetFringeX" :key="`bot-${x}`" :x1="x" y1="90" :x2="x" y2="95" stroke="#f0e8d8" stroke-width="2" />
      <polygon points="0,-25 20,0 0,25 -20,0" fill="none" :stroke="accent" stroke-width="1.5" />
      <circle cx="0" cy="0" r="8" :fill="accent" opacity="0.6" />
    </g>

    <g v-else-if="type === 'wood'" transform="translate(100,125)">
      <path d="M-45,-75 L45,-75 C55,-30 55,30 45,75 L-45,75 C-55,30 -55,-30 -45,-75Z" fill="#7c5c43" :stroke="accent" stroke-width="2" />
      <path d="M-35,-65 L35,-65 C43,-25 43,25 35,65 L-35,65 C-43,25 -43,-25 -35,-65Z" fill="none" :stroke="accent" stroke-width="1" opacity="0.5" />
      <circle cx="0" cy="0" r="25" fill="none" :stroke="accent" stroke-width="1.5" />
      <path d="M-15,0 C-5,-15 5,-15 15,0 C5,15 -5,15 -15,0Z" fill="none" :stroke="accent" stroke-width="1.5" />
    </g>

    <g v-else-if="type === 'wall'" transform="translate(100,125)">
      <line x1="-70" y1="-85" x2="70" y2="-85" stroke="#8a7050" stroke-width="4" stroke-linecap="round" />
      <path d="M-60,-80 L60,-80 L50,80 L-50,80 Z" fill="#ede5d8" :stroke="accent" stroke-width="1.5" />
      <line x1="-40" y1="-40" x2="40" y2="-40" :stroke="accent" stroke-width="1.5" />
      <path d="M0,-30 C15,-10 15,10 0,30 C-15,10 -15,-10 0,-30 Z" fill="none" :stroke="accent" stroke-width="1.5" />
      <line x1="0" y1="-85" x2="0" y2="-105" :stroke="accent" stroke-width="1.5" stroke-dasharray="2,2" />
    </g>

    <g v-else-if="type === 'brass'" transform="translate(100,125)">
      <path d="M0,-80 C30,-78 45,-50 48,-10 C52,30 40,65 25,90 L-25,90 C-40,65 -52,30 -48,-10 C-45,-50 -30,-78 0,-80Z" fill="#e5c158" :stroke="accent" stroke-width="2" />
      <ellipse cx="0" cy="-80" rx="15" ry="5" fill="#ffd875" :stroke="accent" stroke-width="1" />
      <circle cx="0" cy="5" r="18" fill="none" :stroke="accent" stroke-width="1" stroke-dasharray="3,3" />
      <ellipse cx="0" cy="90" rx="30" ry="8" fill="#ffd875" :stroke="accent" stroke-width="1" />
    </g>

    <g v-else-if="type === 'shawl'" transform="translate(100,125)">
      <path d="M-60,-50 Q-30,-70 0,-50 Q30,-30 60,-50 L50,60 Q20,80 -10,60 Q-40,40 -50,60 Z" fill="#e1b3b3" :stroke="accent" stroke-width="1.5" />
      <path d="M-50,-30 Q-20,-50 10,-30 Q40,-10 70,-30" fill="none" :stroke="accent" stroke-width="1.5" />
      <line
        v-for="fringe in shawlFringes"
        :key="fringe.x"
        :x1="fringe.x"
        :y1="fringe.y1"
        :x2="fringe.x"
        :y2="fringe.y2"
        :stroke="accent"
        stroke-width="1.5"
      />
    </g>

    <g v-else-if="type === 'jewelry'" transform="translate(100,115)">
      <circle cx="0" cy="0" r="50" fill="none" :stroke="accent" stroke-width="2" stroke-dasharray="6,4" />
      <circle cx="0" cy="45" r="16" fill="#4682b4" :stroke="accent" stroke-width="1.5" />
      <path d="M-5,-48 L0,-65 L5,-48 Z" :fill="accent" />
    </g>

    <g v-else transform="translate(100,125)">
      <path d="M-40,-50 Q0,-90 40,-50 Q50,0 25,60 L-25,60 Q-50,0 -40,-50 Z" fill="#fcf6eb" :stroke="accent" stroke-width="1.5" />
      <path d="M-20,-20 Q0,-40 20,-20 Q30,10 0,30 Q-30,10 -20,-20 Z" fill="none" :stroke="accent" stroke-width="1" />
      <circle cx="0" cy="-5" r="5" :fill="accent" opacity="0.6" />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  type: { type: String, required: true },
  color: { type: String, required: true },
  accent: { type: String, required: true }
});

const carpetFringeX = [-60, -50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50, 60];

const shawlFringes = [
  { x: -50, y1: 60, y2: 75 },
  { x: -30, y1: 61, y2: 76 },
  { x: -10, y1: 60, y2: 75 },
  { x: 10, y1: 62, y2: 77 },
  { x: 30, y1: 61, y2: 76 },
  { x: 50, y1: 60, y2: 75 }
];
</script>

<style scoped>
.product-svg {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
