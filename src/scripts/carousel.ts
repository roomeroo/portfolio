// Carrusel con scroll-snap + visor a pantalla completa (<dialog>).
// Los botones y las miniaturas solo desplazan el carril; sin JS el carril sigue siendo
// desplazable (scroll táctil / teclado).
function init(root: HTMLElement) {
	const track = root.querySelector<HTMLElement>('[data-track]');
	const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
	const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dot]'));
	const opens = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-open]'));
	const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-next]');
	const counter = root.querySelector<HTMLElement>('[data-counter]');
	const lightbox = root.parentElement?.querySelector<HTMLDialogElement>('[data-lightbox]') ?? null;
	if (!track) return;

	const total = slides.length;
	const behavior = () =>
		window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
	const current = () => Math.round(track.scrollLeft / track.clientWidth);
	const goTo = (i: number, smooth = true) => {
		const n = (i + total) % total;
		track.scrollTo({ left: n * track.clientWidth, behavior: smooth ? behavior() : 'auto' });
	};
	const sync = () => {
		const c = current();
		dots.forEach((d, i) => d.setAttribute('aria-current', String(i === c)));
		if (counter) counter.textContent = `${c + 1} / ${total}`;
	};

	if (total > 1) {
		prev?.addEventListener('click', () => goTo(current() - 1));
		next?.addEventListener('click', () => goTo(current() + 1));
		dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
		track.addEventListener('scroll', sync, { passive: true });
		track.addEventListener('keydown', (e) => {
			if (e.key === 'ArrowLeft') goTo(current() - 1);
			else if (e.key === 'ArrowRight') goTo(current() + 1);
			else return;
			e.preventDefault();
		});
		sync();
	}

	if (!lightbox) return;
	const img = lightbox.querySelector<HTMLImageElement>('[data-lightbox-img]')!;
	const caption = lightbox.querySelector<HTMLElement>('[data-lightbox-caption]')!;
	const lbCounter = lightbox.querySelector<HTMLElement>('[data-lightbox-counter]')!;
	let index = 0;

	const show = (i: number) => {
		index = (i + total) % total;
		const src = opens[index];
		img.src = src.dataset.full ?? '';
		img.alt = src.dataset.alt ?? '';
		caption.textContent = src.dataset.alt ?? '';
		lbCounter.textContent = total > 1 ? `${index + 1} / ${total}` : '';
	};
	const open = (i: number) => {
		show(i);
		lightbox.showModal();
		document.documentElement.style.overflow = 'hidden';
	};
	const close = () => lightbox.close();

	opens.forEach((b, i) => b.addEventListener('click', () => open(i)));
	lightbox.querySelector('[data-close]')?.addEventListener('click', close);
	lightbox.querySelector('[data-lb-prev]')?.addEventListener('click', () => show(index - 1));
	lightbox.querySelector('[data-lb-next]')?.addEventListener('click', () => show(index + 1));
	// Clic en el fondo (no en la imagen ni en los botones) cierra el visor.
	lightbox.addEventListener('click', (e) => {
		if (e.target === lightbox || (e.target as HTMLElement).hasAttribute('data-lightbox-backdrop')) close();
	});
	lightbox.addEventListener('keydown', (e) => {
		if (total < 2) return;
		if (e.key === 'ArrowLeft') show(index - 1);
		else if (e.key === 'ArrowRight') show(index + 1);
	});
	// Esc o cierre: se restaura el scroll y el carrusel se queda en la imagen que se vio.
	lightbox.addEventListener('close', () => {
		document.documentElement.style.overflow = '';
		goTo(index, false);
	});
}

document.querySelectorAll<HTMLElement>('[data-carousel]').forEach(init);
