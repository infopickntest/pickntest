
import { Component } from '@angular/core';

import {
  LabSearch,
  LabSearchService
} from 'src/app/services/lab-search.service';

interface Material {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-find-labs',
  templateUrl: './find-labs.component.html',
  styleUrls: ['./find-labs.component.scss']
})
export class FindLabsComponent {

  constructor(
    private labSearchService: LabSearchService
  ) {}

  // Available cities
  cities: string[] = [
    'Nagpur',
    'Pune',
    'Mumbai',
    'Nashik',
    'Aurangabad',
    'Delhi',
    'Hyderabad',
    'Bengaluru'
  ];

  // Testing categories
  testTypes: string[] = [
    'All construction tests',
    'Concrete Testing',
    'Cement Testing',
    'Aggregate Testing',
    'Soil Testing',
    'Steel Testing',
    'Brick Testing',
    'Water Testing'
  ];

  // Material categories
  materials: Material[] = [
    { name: 'Concrete', icon: '▧' },
    { name: 'Cement', icon: '◈' },
    { name: 'Aggregates', icon: '◌' },
    { name: 'Soil', icon: '≋' },
    { name: 'Steel', icon: '⋈' },
    { name: 'Bricks', icon: '▤' },
    { name: 'Water', icon: '♧' }
  ];

  // Selected search values
  selectedCity = 'Nagpur';

  selectedTest = 'All construction tests';

  searchKeyword = '';

  selectedMaterial = '';

  // Material and test mapping
  private readonly materialTestMap: {
    [key: string]: string;
  } = {
    Concrete: 'Concrete Testing',
    Cement: 'Cement Testing',
    Aggregates: 'Aggregate Testing',
    Soil: 'Soil Testing',
    Steel: 'Steel Testing',
    Bricks: 'Brick Testing',
    Water: 'Water Testing'
  };

  // Select material
  selectMaterial(material: string): void {

    if (this.selectedMaterial === material) {

      this.clearMaterial();

      return;
    }

    this.selectedMaterial = material;

    this.selectedTest =
      this.materialTestMap[material] ||
      'All construction tests';
  }

  // Clear material selection
  clearMaterial(): void {

    this.selectedMaterial = '';

    this.selectedTest = 'All construction tests';
  }

  // Synchronize material when test changes
  onTestChange(): void {

    const matchingMaterial = Object.keys(
      this.materialTestMap
    ).find(material =>
      this.materialTestMap[material] === this.selectedTest
    );

    this.selectedMaterial = matchingMaterial || '';
  }

  // Find laboratories
  findLabs(): void {

    const searchData: LabSearch = {

      city: this.selectedCity,

      test: this.selectedTest,

      keyword: this.searchKeyword.trim(),

      material: this.selectedMaterial

    };

    // Update shared search service
    this.labSearchService.updateSearch(searchData);

    // Scroll to laboratory results
    setTimeout(() => {

      const resultsSection =
        document.getElementById('lab-results');

      if (resultsSection) {

        resultsSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

      }

    }, 100);

  }

}
