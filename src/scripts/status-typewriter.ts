// Máquina de escribir del panel de estado: escribe, mantiene, borra y pasa al siguiente tema.
// Una sola cadena de setTimeout; se pausa con la pestaña oculta y no corre con movimiento reducido.
const TYPE_MS = 80;
const ERASE_MS = 45;
const HOLD_MS = 1800;
const EMPTY_MS = 350;

const target = document.querySelector<HTMLElement>('[data-status-typewriter]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function readTopics(el: HTMLElement): string[][] {
	try {
		const parsed: unknown = JSON.parse(el.dataset.topics ?? '[]');
		if (!Array.isArray(parsed)) return [];
		return parsed
			.filter((topic): topic is string => typeof topic === 'string' && topic.length > 0)
			// Array.from separa por puntos de código, no por unidades UTF-16.
			.map((topic) => Array.from(topic));
	} catch {
		return [];
	}
}

if (target && !reducedMotion) {
	const el: HTMLElement = target;
	const topics = readTopics(el);

	if (topics.length > 1) {
		type Phase = 'typing' | 'holding' | 'erasing' | 'empty';

		let topicIndex = 0;
		// El HTML ya trae el primer tema completo: arrancamos en la pausa de "holding".
		let shown = topics[0].length;
		let phase: Phase = 'holding';
		let timeoutId = 0;

		function render() {
			el.textContent = topics[topicIndex].slice(0, shown).join('');
		}

		// Avanza un paso y devuelve el retraso hasta el siguiente.
		function step(): number {
			const chars = topics[topicIndex];

			switch (phase) {
				case 'typing':
					shown += 1;
					render();
					if (shown >= chars.length) {
						phase = 'holding';
						return HOLD_MS;
					}
					return TYPE_MS;

				case 'holding':
					phase = 'erasing';
					return ERASE_MS;

				case 'erasing':
					shown -= 1;
					render();
					if (shown <= 0) {
						phase = 'empty';
						return EMPTY_MS;
					}
					return ERASE_MS;

				case 'empty':
					topicIndex = (topicIndex + 1) % topics.length;
					phase = 'typing';
					return TYPE_MS;
			}
		}

		function schedule(delay: number) {
			timeoutId = window.setTimeout(() => {
				schedule(step());
			}, delay);
		}

		function stop() {
			window.clearTimeout(timeoutId);
			timeoutId = 0;
		}

		document.addEventListener('visibilitychange', () => {
			stop();
			// Reanuda desde el estado actual, sin ráfaga de fotogramas atrasados.
			if (!document.hidden) {
				schedule(phase === 'holding' ? HOLD_MS : TYPE_MS);
			}
		});

		if (!document.hidden) {
			schedule(HOLD_MS);
		}
	}
}
