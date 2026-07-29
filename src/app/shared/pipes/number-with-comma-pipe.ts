import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'numberWithComma',
})
export class NumberWithCommaPipe implements PipeTransform {
    transform(value: unknown, ...args: unknown[]): unknown {
        return null;
    }
}
