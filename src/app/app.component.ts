import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  searchTypes = [
    {id: 'pbl', name: 'Plan, Block, Lot'},
    {id: 'titleNumber', name: 'Title number'},
    {id: 'lincNumber', name: 'LINC number'},
    {id: 'ats', name: 'Standard ATS'},
    {id: 'nonStdAts', name: 'Non-standard ATS'},
  ];
  searchTypeFormControl!: FormControl<string>;
  
  constructor() {}

  onSearchTypeChange(event: any) {
    console.log('TESTING:', event);
  }
}
