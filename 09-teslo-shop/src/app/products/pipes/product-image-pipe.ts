import { Pipe, type PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment.development';

const baseUrl = environment.baseUrl;

@Pipe({
  name: 'productImage',
})
export class ProductImagePipe implements PipeTransform {
  transform(value: string | string[]): string {
    const baseFileUrl = `${baseUrl}/files/product/`;

    if (Array.isArray(value) && value.length) {
      return `${baseFileUrl}${value[0]}`;
    }

    if (value && value.length) {
      return `${baseFileUrl}${value}`;
    }

    const placeholderImg = '/assets/images/no-image.jpg';
    return `${placeholderImg}`;
  }
}
