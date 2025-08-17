import { Component } from '@angular/core';
import { CharacterserviceService } from '../../service/characterservice.service';

@Component({
  selector: 'app-character-list',
  standalone: false,
  templateUrl: './character-list.component.html',
  styleUrl: './character-list.component.css'
})
export class CharacterListComponent {
  characters: any[] = [];
  constructor(private characterService: CharacterserviceService) {}


    ngOnInit() {
      this.characterService.getAllCharacters().subscribe(data => {
        this.characters = data.results; // <-- assign results array
      });
    }
  // characters = [
  //   { name: 'Luke Skywalker', species: 'Human', birth_year: '19BBY' },
  //   { name: 'C-3PO', species: 'Droid', birth_year: '112BBY' },
  //   { name: 'R2-D2', species: 'Droid', birth_year: '33BBY' },
  //   { name: 'Darth Vader', species: 'Human', birth_year: '41.9BBY' },
  //   { name: 'Leia Organa', species: 'Human', birth_year: '19BBY' },
  //   { name: 'Obi-Wan Kenobi', species: 'Human', birth_year: '57BBY' }
  //   // Add more characters
  // ];

  currentPage = 1;
  itemsPerPage = 5;

  get totalPagesArray(): number[] {
    return Array(Math.ceil(this.characters.length / this.itemsPerPage))
      .fill(0)
      .map((x, i) => i + 1);
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.characters.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number) {
    this.currentPage = page;
  }
}

