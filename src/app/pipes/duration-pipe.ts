import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duration',
  standalone: true
})
export class DurationPipe implements PipeTransform {

  transform(minutes: number): string {
    if (!minutes || minutes < 0) return '—';

    const h = Math.floor(minutes / 60);
    const m = minutes % 60;

    if (h === 0) {
      return `${m} хв`;
    } else if (m === 0) {
      return `${h} год`;
    } else {
      return `${h} год ${m} хв`;
    }
  }

}
