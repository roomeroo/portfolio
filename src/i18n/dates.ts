import { useTranslations, type Locale } from './utils';

// Mes corto + año según el idioma: "sept. 2025" / "Sep 2025".
export function formatMonth(date: Date, locale: Locale): string {
	return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

// Meses redondeados entre el inicio y el final del último día de `end` (mínimo 1).
export function monthsBetween(start: Date, end: Date): number {
	const days = (end.getTime() - start.getTime()) / 86_400_000 + 1;
	return Math.max(1, Math.round(days / 30.44));
}

// Duración concisa: menos de un año en meses; si no, años y meses ("1 año 2 meses" / "1 yr 2 mos").
export function formatDuration(totalMonths: number, locale: Locale): string {
	const t = useTranslations(locale);
	const rules = new Intl.PluralRules(locale);
	const part = (unit: 'year' | 'month', n: number) =>
		t(`duration.${unit}.${rules.select(n) === 'one' ? 'one' : 'other'}` as const).replace('{n}', String(n));
	const years = Math.floor(totalMonths / 12);
	const months = totalMonths % 12;
	return [years > 0 && part('year', years), months > 0 && part('month', months)]
		.filter(Boolean)
		.join(' ');
}
