import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { LabSearch, LabSearchService } from 'src/app/services/lab-search.service';


interface Material {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-find-labs',
  templateUrl: './find-labs.component.html',
  styleUrls: ['./find-labs.component.scss']
})
export class FindLabsComponent implements OnInit {

constructor(
  private router: Router,
  private labSearchService: LabSearchService
) {}

  ngOnInit(): void {}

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

  materials: Material[] = [
    { name: 'Concrete', icon: '▧' },
    { name: 'Cement', icon: '◈' },
    { name: 'Aggregates', icon: '◌' },
    { name: 'Soil', icon: '≋' },
    { name: 'Steel', icon: '⋈' },
    { name: 'Bricks', icon: '▤' },
    { name: 'Water', icon: '♧' }
  ];

  selectedCity: string = 'Nagpur';
  selectedTest: string = 'All construction tests';
  searchKeyword: string = '';
  selectedMaterial: string = '';

  selectMaterial(material: string): void {
    if (this.selectedMaterial === material) {
      this.selectedMaterial = '';
      this.selectedTest = 'All construction tests';
    } else {
      this.selectedMaterial = material;
      this.selectedTest = this.getTestForMaterial(material);
    }
  }

  getTestForMaterial(material: string): string {
    const testMap: { [key: string]: string } = {
      Concrete: 'Concrete Testing',
      Cement: 'Cement Testing',
      Aggregates: 'Aggregate Testing',
      Soil: 'Soil Testing',
      Steel: 'Steel Testing',
      Bricks: 'Brick Testing',
      Water: 'Water Testing'
    };

    return testMap[material] || 'All construction tests';
  }


findLabs(): void {
  const searchData: LabSearch = {
    city: this.selectedCity,
    test: this.selectedTest,
    keyword: this.searchKeyword.trim(),
    material: this.selectedMaterial
  };

  // Update search data
  this.labSearchService.updateSearch(searchData);

  // Smooth scroll to Lab Results on the same page
  document.getElementById('lab-results')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}
  }
