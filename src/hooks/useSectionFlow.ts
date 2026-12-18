import { useLayoutEffect } from 'react';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export function useSectionFlow() {
  useLayoutEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
    const sky = document.querySelector<HTMLElement>('.sky');
    const nav = document.getElementById('main-navbar');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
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
        const phase = reduced.matches ? 0 : dusk;
        sky.style.setProperty('--phase', String(phase));

        // Sweep through the upper sky, slowing down naturally at either horizon.
        const mobile = window.innerWidth <= 800;
        const arc = reduced.matches ? 0 : travel * 2 * Math.PI;
        const x = mobile ? 50 + 36 * Math.cos(arc + .41) : 50 + 46.8 * Math.sin(arc * 1.12) * phase;
        const y = mobile ? 17 + 14 * Math.sin(arc) ** 2 : 26 + 11 * Math.sin(arc * 2) * phase;
        sky.style.setProperty('--orbit-x', x + '%');
        sky.style.setProperty('--orbit-y', Math.max(y, 100 * (top + 43) / window.innerHeight + depth * 7) + 'vh');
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
