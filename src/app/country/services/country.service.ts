import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-contries.interfaces';
import { catchError, count, delay, map, Observable, of, tap, throwError } from 'rxjs';
import { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { Region } from '../interfaces/region.type';


const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>()
  private queryCacheCountry = new Map<string, Country[]>()
  private queryCacheRegion = new Map<string, Country[]>()


 searchByCapital(query: string): Observable<Country[]> {

  query = query.toLowerCase();
   if(this.queryCacheCapital.has(query)){

      return of(this.queryCacheCapital.get(query) ?? []);
   }

   return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`)
   .pipe(
      map((resp)  =>
        CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      tap((countries )=> this.queryCacheCapital.set(query, countries)), //tap es un segundo map pero sin modificar el flujo

      catchError((error) =>{
        console.log('error ', error);

        return throwError(
          () => new Error(`Error al buscar paises con la capital ${query}`));
      })
      )

 }

 searchByCountry(query: string): Observable<Country[]> {


  query = query.toLowerCase();

  // si la consulta ya esta en cache, retornamos el valor de la cache
  if(this.queryCacheCountry.has(query)){
    return of (this.queryCacheCountry.get(query) ?? []);
  }

   return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`)
   .pipe(
      map((resp)  =>
        CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      //es para guardar en cache el resultado de la consulta
      tap((countries)=> this.queryCacheCountry.set(query, countries)),//
      // delay(2000),
      catchError((error) =>{
        console.log('error ', error);

        return throwError(
          () => new Error(`Error al buscar paises con el nombre ${query}`));
      })
      )

 }
 searchCountryByAlphaCode(code: string) {

 const url = `${API_URL}/alpha/${code}`;


   return this.http.get<RESTCountry[]>(url)
   .pipe(
      map((resp)  =>
        CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      map(countries => countries.at(0)),
      // delay(1000),
      catchError((error) =>{
        console.log('error ', error);

        return throwError(
          () => new Error(`Error al buscar paises con el codigo ${code}`));
      })
      )

 }
 searchByRegion(region: Region )  {

 const url = `${API_URL}/region/${region}`;


 //si la consulta ya esta en cache, retornamos el valor de la cache
 if(this.queryCacheRegion.has(region)){

  return of(this.queryCacheRegion.get(region) ?? []);
}

   return this.http.get<RESTCountry[]>(url)
   .pipe(
      map((resp)  =>
        CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      //es para guardar en cache el resultado de la consulta

      tap((countries)=> this.queryCacheRegion.set(region, countries)),//
      // delay(1000),
      catchError((error) =>{
        console.log('error ', error);

        return throwError(
          () => new Error(`no se pudieron cargar los paises de la region ${region}`));
      })
      )

 }

}


