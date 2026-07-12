<template>
  <div class="esfera-brand-logo" aria-label="Esfera Cardapios Inteligentes">
    <span class="esfera-brand-mark" aria-hidden="true">
      <span class="esfera-brand-core">
        <span class="esfera-brand-orbit orbit-a"></span>
        <span class="esfera-brand-orbit orbit-b"></span>
        <span class="esfera-brand-dot dot-a"></span>
        <span class="esfera-brand-dot dot-b"></span>
        <span class="esfera-brand-dot dot-c"></span>
      </span>
    </span>
    <strong>{{ title }}</strong>
    <span class="esfera-brand-divider" aria-hidden="true"><i></i><b></b><b></b><b></b><i></i></span>
    <small>{{ subtitle }}</small>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: "ESFERA" },
  subtitle: { type: String, default: "CARDAPIOS INTELIGENTES" }
});
</script>

<style scoped>
/* Locked brand component: do not recreate or resize the Esfera logo outside this file. */
.esfera-brand-logo {
  display: grid;
  justify-items: center;
  gap: 6px;
  position: relative;
  isolation: isolate;
  text-align: center;
}
.esfera-brand-logo strong {
  position: relative;
  z-index: 1;
  color: #fff8ea;
  font-family: Georgia, "Times New Roman", serif;
  font-size: var(--esfera-title-size, clamp(25px, 7vw, 34px));
  font-weight: 500;
  letter-spacing: .22em;
  line-height: .9;
  margin-right: -.22em;
}
.esfera-brand-logo small {
  position: relative;
  z-index: 1;
  color: #f3d082;
  letter-spacing: .34em;
  text-transform: uppercase;
  font-size: var(--esfera-subtitle-size, clamp(7px, 2.1vw, 10px));
  font-weight: 900;
  margin-right: -.34em;
}
.esfera-brand-divider {
  display: grid;
  grid-template-columns: 1fr 7px 7px 7px 1fr;
  align-items: center;
  gap: 10px;
  width: min(230px, 86%);
  color: #f3d082;
  position: relative;
  z-index: 1;
}
.esfera-brand-divider i {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(243, 208, 130, .6));
}
.esfera-brand-divider i:last-child {
  background: linear-gradient(90deg, rgba(243, 208, 130, .6), transparent);
}
.esfera-brand-divider b {
  display: block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}
.esfera-brand-mark {
  display: grid;
  place-items: center;
  width: var(--esfera-mark-size, clamp(44px, 13vw, 58px));
  height: var(--esfera-mark-size, clamp(44px, 13vw, 58px));
  border: 1px solid rgba(212, 151, 46, .34);
  border-radius: 50%;
  color: #f3d082;
  background:
    radial-gradient(circle at 33% 34%, rgba(255, 246, 206, .75) 0 5%, transparent 11%),
    radial-gradient(circle at 55% 48%, rgba(241, 183, 62, .8), rgba(97, 65, 21, .82) 58%, rgba(0, 0, 0, .14) 72%);
  box-shadow:
    0 0 18px rgba(218, 164, 55, .35),
    inset 0 0 20px rgba(255, 235, 168, .18);
  position: relative;
  z-index: 2;
  animation: esferaBrandFloat 3.8s ease-in-out infinite;
}
.esfera-brand-core {
  position: relative;
  width: var(--esfera-core-size, clamp(32px, 9.6vw, 43px));
  height: var(--esfera-core-size, clamp(32px, 9.6vw, 43px));
  border: 1px solid rgba(255, 224, 147, .58);
  border-radius: 50%;
}
.esfera-brand-orbit,
.esfera-brand-dot {
  position: absolute;
  display: block;
}
.esfera-brand-orbit {
  inset: 26% 7%;
  border: 1px solid rgba(255, 232, 170, .46);
  border-radius: 50%;
}
.esfera-brand-orbit.orbit-a {
  transform: rotate(2deg);
  animation: esferaBrandOrbitA 4.8s linear infinite;
}
.esfera-brand-orbit.orbit-b {
  inset: 7% 31%;
  transform: rotate(0deg);
  animation: esferaBrandOrbitB 5.4s linear infinite;
}
.esfera-brand-dot {
  width: 16%;
  height: 16%;
  border-radius: 50%;
  background: #f8d77d;
  box-shadow: 0 0 10px rgba(248, 215, 125, .8);
}
.esfera-brand-dot.dot-a {
  left: 23%;
  top: 33%;
}
.esfera-brand-dot.dot-b {
  right: 21%;
  top: 43%;
}
.esfera-brand-dot.dot-c {
  left: 50%;
  bottom: 16%;
}
@keyframes esferaBrandFloat {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-4px) scale(1.015); }
}
@keyframes esferaBrandOrbitA {
  from { transform: rotate(0deg); }
  to { transform: rotate(-360deg); }
}
@keyframes esferaBrandOrbitB {
  from { transform: rotate(90deg); }
  to { transform: rotate(-270deg); }
}
@media (prefers-reduced-motion: reduce) {
  .esfera-brand-mark,
  .esfera-brand-orbit {
    animation: none;
  }
}
</style>
