import { Pipe, PipeTransform } from '@angular/core';

/**
 * RuntimePipe — converts minutes to a human-readable duration string.
 * Usage: {{ film.runtime | runtime }}  → "2h 44m"
 */
@Pipe({
  name: 'runtime',
  standalone: true,
})
export class RuntimePipe implements PipeTransform {
  transform(minutes: number): string {
    if (!minutes || minutes < 0) return '—';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
  }
}

