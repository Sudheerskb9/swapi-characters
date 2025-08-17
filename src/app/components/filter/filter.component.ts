import { Component } from '@angular/core';

@Component({
  selector: 'app-filter',
  standalone: false,
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponent {
  filters = [
    { name: 'Movie Name', open: false, options: ['A New Hope', 'Empire Strikes Back', 'Return of the Jedi'] },
    { name: 'Species', open: false, options: ['Human', 'Droid', 'Wookiee'] },
    { name: 'Vehicle', open: false, options: ['Speeder', 'AT-AT', 'X-Wing'] },
    { name: 'Star Ships', open: false, options: ['Millennium Falcon', 'Star Destroyer'] },
    { name: 'Birth Year', open: false, options: ['19BBY', '112BBY', '41.9BBY'] },
  ];

  toggleDropdown(filter: any) {
    filter.open = !filter.open;
  }

  performSearch(){
    console.log("search done")
  }

}