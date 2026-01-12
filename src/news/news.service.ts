import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosResponse } from 'axios';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class NewsService {
  private readonly apiKey = '940d95e074744e278e6ea290b9a27ffc';
  private readonly baseUrl = 'https://newsapi.org/v2';

  constructor(private readonly httpService: HttpService) {}

  // Obtener noticias principales
  getTopHeadlines(country: string = 'us'): Observable<any> {
    const url = `${this.baseUrl}/top-headlines?country=${country}&apiKey=${this.apiKey}`;
    return this.httpService.get(url).pipe(
      map(response => response.data)
    );
  }

  // Buscar noticias por palabra clave
  searchNews(keyword: string, from?: string, to?: string): Observable<any> {
    let url = `${this.baseUrl}/everything?q=${keyword}&apiKey=${this.apiKey}`;
    
    if (from) {
      url += `&from=${from}`;
    }
    if (to) {
      url += `&to=${to}`;
    }
    
    return this.httpService.get(url).pipe(
      map(response => response.data)
    );
  }

  // Obtener noticias por categoría
  getNewsByCategory(category: string, country: string = 'us'): Observable<any> {
    const url = `${this.baseUrl}/top-headlines?country=${country}&category=${category}&apiKey=${this.apiKey}`;
    return this.httpService.get(url).pipe(
      map(response => response.data)
    );
  }
}