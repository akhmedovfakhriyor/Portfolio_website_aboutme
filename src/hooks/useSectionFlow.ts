import { useLayoutEffect } from 'react';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export function useSectionFlow() {
  useLayoutEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
    const sky = document.querySelector<HTMLElement>('.sky');
    const nav = document.getElementById('main-navbar');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const stacked = matchMedia('(max-width:800px), (max-width:1024px) and (orientation:portrait)');
    let frame = 0;

    function update() {
      frame = 0;
      const top = nav?.offsetHeight ?? 0;
      const height = Math.max(1, window.innerHeight - top);
      // Measure the unscaled sections. Only their content moves, so links and
      // long galleries keep stable scroll positions even when filters change.
      const bounds = sections.map(section => section.getBoundingClientRect());
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const travel = clamp(window.scrollY / Math.max(1, remaining + window.scrollY));
      const depth = reduced.matches ? 0 : .55 * clamp(window.scrollY / height) + .45 * travel;
      if (sky) {
        sky.style.transform = 'translateY(' + -depth * 7 + 'vh)';
        const dusk = smooth(clamp(window.scrollY / height));
        sky.style.setProperty('--dusk', String(dusk));
        // Both halves travel left. Swap the disc only while it is offscreen.
        const moon = travel >= .5;
        const progress = travel * 2 - (moon ? 1 : 0);
        const mobile = stacked.matches;
        const margin = mobile ? 7 : 4;
        const x = reduced.matches ? 50 : moon
          ? 50 + (50 + margin) * (1 - progress)
          : 50 - (50 + margin) * progress;
        const distance = Math.abs(x - 50) / (50 + margin);
        // A broad crown with a steeper descent at the edges of the screen.
        const offset = (x - 50) / 50;
        const drop = .6 * offset ** 2 + .4 * offset ** 4;
        const apex = mobile ? top + 29 : Math.max(top + 50, window.innerHeight * .20);
        const y = apex + window.innerHeight * (mobile ? .22 : .26) * drop;
        sky.style.setProperty('--phase', moon ? '1' : '0');
        sky.style.setProperty('--orbit-x', x + '%');
        sky.style.setProperty('--orbit-y', (y + depth * window.innerHeight * .07) + 'px');
        sky.style.setProperty('--glow', String(1 - smooth(distance ** 6)));
        sky.style.setProperty('--reflection', String((1 - .72 * dusk) * clamp((38 - Math.abs(x - 50)) / 18)));
      }
      sections.forEach((section, i) => {
        const content = section.querySelector<HTMLElement>(':scope > .wrap');
        if (!content) return;
        const rect = bounds[i];
        // The two ramps never overlap inside a short section.
        const ramp = Math.min(height * .86, (rect.height + height) * .49, rect.height);
        const enter = i === 0 ? 1 : clamp((window.innerHeight - rect.top) / ramp);
        const exit = i === sections.length - 1 ? 1 : clamp((rect.bottom - top) / ramp);
        const visible = i === sections.length - 1 ? Math.max(enter, 1 - clamp(remaining / height)) : enter;
        const progress = reduced.matches ? 1 : smooth(Math.min(visible, exit));
        const distance = 1 - progress;
        const entering = visible < exit;
        content.style.transformOrigin = entering ? '50% 0%' : '50% 100%';
        content.style.opacity = String(progress);
        content.style.transform = distance < .001 ? 'none' :
          'translateY(' + (entering ? 1 : -1) * distance * 20 + 'px) scale(' + (1 - distance * .21) + ')';
      });
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(queue);
    sections.forEach(section => resize.observe(section));
    window.addEventListener('scroll', queue, {passive:true});
    window.addEventListener('resize', queue);
    reduced.addEventListener('change', queue);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      reduced.removeEventListener('change', queue);
    };
  }, []);
}
