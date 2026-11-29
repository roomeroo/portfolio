// Carrusel con scroll-snap: los botones y los puntos solo desplazan el carril.
// Sin JS el carril sigue siendo desplazable (scroll táctil / teclado).
function init(root: HTMLElement) {
	const track = root.querySelector<HTMLElement>('[data-track]');
	const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
	const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dot]'));
	const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-next]');
	if (!track || slides.length < 2) return;

	const behavior = () =>
		window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
	const current = () => Math.round(track.scrollLeft / track.clientWidth);
	const goTo = (i: number) => {
		const n = (i + slides.length) % slides.length;
		track.scrollTo({ left: n * track.clientWidth, behavior: behavior() });
	};
	const sync = () => {
		const c = current();
		dots.forEach((d, i) => d.setAttribute('aria-current', String(i === c)));
	};

	prev?.addEventListener('click', () => goTo(current() - 1));
	next?.addEventListener('click', () => goTo(current() + 1));
	dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
	track.addEventListener('scroll', sync, { passive: true });
	sync();
}

document.querySelectorAll<HTMLElement>('[data-carousel]').forEach(init);
