import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CharacterserviceService } from '../../service/characterservice.service';
import { IMAGES } from '../../images';

@Component({
  selector: 'app-character-detail',
  standalone: false,
  templateUrl: './character-detail.component.html',
  styleUrl: './character-detail.component.css'
})
export class CharacterDetailComponent implements OnInit {
    character: any;
    // globeImage = 'assets/images/globe.png';
    // im= im
    // globe = IMAGES
    
    constructor(
      private route: ActivatedRoute,
      private characterService: CharacterserviceService
    ) {}
  
    ngOnInit() {
      // console.log("image object:", this.globeImage );
      const id = this.route.snapshot.paramMap.get('id');
      this.characterService.getCharacterById(id).subscribe(data => {
        this.character = data;
        console.log("dtata", data)
      });
    }
  }
