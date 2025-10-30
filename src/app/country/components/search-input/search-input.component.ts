import {  Component, input, output } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',

})
export class SearchInputComponent {

  placeholder = input('buscar')//recibir valor

   value = output<string>();//emitir evento
 }
