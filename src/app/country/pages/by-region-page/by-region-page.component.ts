import {  Component, inject, linkedSignal, signal } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { Region } from '../../interfaces/region.type';
import { rxResource } from '@angular/core/rxjs-interop';
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';



function validateQueryParam(queryParam: string): Region{

  queryParam = queryParam.toLowerCase();
  const validRegions: Record<string, Region>={
    'africa': 'Africa',
    'americas': 'Americas',
    'asia': 'Asia',
    'europe': 'Europe',
    'oceania': 'Oceania',
    'antarctic': 'Antarctic',
  }

  return validRegions[queryParam] ?? 'Americas'
}

@Component({
  selector: 'by-region-page',
  imports: [CountryListComponent],
  templateUrl: './by-region-page.component.html',

})
export class ByRegionPageComponent {


  //inyeccion del servicio
  countryService = inject(CountryService)


  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

 activdatedRoute = inject(ActivatedRoute);//injeccion de la ruta activa

  queryParam =(this.activdatedRoute.snapshot.queryParamMap.get('region') ?? '') as Region ;//obtener el query param 'query' o cadena vacia

//navegacion y qiery params
  router = inject(Router);

 selectedRegion = linkedSignal<Region>(()=> validateQueryParam(this.queryParam) );//estado reactivo vinculado al query param


  // rxResource para obtener data de manera reactiva
   countryResource = rxResource({
      params: () => ({ region: this.selectedRegion() }), //parametro reactivo
      stream:  ({ params }) => { //obtenemos los parametros
        if (!params.region) return of([]);

        this.router.navigate(['/country/by-region'], {
          queryParams: {
            region: params.region
          }
        })
        return this.countryService.searchByRegion(params.region )// llama al servicio


      }

    });


}


