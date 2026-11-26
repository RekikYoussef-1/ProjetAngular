import { Pipe, PipeTransform } from '@angular/core';

/**
 * TruncatePipe — truncates a string to `limit` characters and appends `trail`.
 * Usage: {{ film.description | truncate:80 }}
 */
@Pipe({
  name: 'truncate',
  standalone: true,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 100, trail = '…'): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    // Break at last space before limit for clean word boundary
    const truncated = value.substring(0, limit);
    const lastSpace = truncated.lastIndexOf(' ');
    return (lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated) + trail;
  }
}

