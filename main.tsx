@import "tailwindcss";

@theme {
  --color-bidayah-blue: #1b365d;
  --color-bidayah-gold: #c5a059;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  body {
    @apply bg-slate-50 text-slate-900 font-sans;
  }
}

.glass-panel {
  @apply bg-white/80 backdrop-blur-md border border-white/20 shadow-sm;
}

.btn-primary {
  @apply bg-bidayah-blue text-white px-4 py-2 rounded-lg hover:opacity-90 transition-all flex items-center gap-2 font-medium cursor-pointer;
}

.btn-secondary {
  @apply bg-white text-bidayah-blue border border-bidayah-blue/20 px-4 py-2 rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2 font-medium cursor-pointer;
}

.input-field {
  @apply w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-bidayah-blue/20 focus:border-bidayah-blue transition-all;
}

.card {
  @apply bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden;
}
