import {  Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',

})
export class SearchInputComponent {

  placeholder = input('buscar')//recibir valor

   value = output<string>();//emitir evento
    debounceTime = 1000;

    initialValue = input<string>();//valor inicial del input

   inputValue = linkedSignal<string>(()=> this.initialValue() ?? '');//estado interno

   debounceEffect = effect((onCleanup)=>{ //cada vez que cambie el valor de inputValue se ejecuta
    const value = this.inputValue();

    const timeOut = setTimeout(()=>{ //espera el tiempo definido en debounceTime
        this.value.emit(value);
    }, this.debounceTime)

    onCleanup(()=>{
        clearTimeout(timeOut); // limpiar el timeout si el efecto se vuelve a ejecutar antes de que termine el tiempo
    })
   })
 }
