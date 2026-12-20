
import { Component, OnInit } from '@angular/core';

interface CatalogueTest {
  id: number;
  category: string;
  name: string;
  description: string;
  price: string;
  days: number;
  icon: string;
  guidance: string;
}

@Component({
  selector: 'app-test-catalogue',
  templateUrl: './test-catalogue.component.html',
  styleUrls: ['./test-catalogue.component.scss']
})
export class TestCatalogueComponent implements OnInit {

  constructor() {}

  ngOnInit(): void {}

  // ==================================
  // CATEGORY CONFIGURATION
  // ==================================

  categories: string[] = [
    'All tests',
    'Concrete',
    'Cement',
    'Aggregates',
    'Soil',
    'Steel',
    'Bricks',
    'Water'
  ];

  // ==================================
  // FILTER AND VIEW STATE
  // ==================================

  selectedCategory = 'All tests';

  searchText = '';

  sortBy = 'default';

  viewMode: 'grid' | 'list' = 'grid';


  // ==================================
  // TEST CATALOGUE DATA
  // Existing illustrative demo records
  // ==================================

  tests: CatalogueTest[] = [

    {
      id: 1,
      category: 'Concrete',
      name: 'Concrete cube compressive strength',
      description:
        'Check the compressive strength of a cast concrete cube at the specified test age.',
      price: '₹300–₹600',
      days: 2,
      icon: '▦',
      guidance:
        'Confirm cube dimensions, specimen count, casting date and required test age with the laboratory.'
    },

    {
      id: 2,
      category: 'Concrete',
      name: 'Rebound hammer assessment',
      description:
        'A site assessment of concrete surface hardness, used alongside appropriate engineering evaluation.',
      price: '₹1,800–₹3,500',
      days: 2,
      icon: '▦',
      guidance:
        'Share the site location, member details and accessible test areas. Confirm the assessment scope before booking.'
    },

    {
      id: 3,
      category: 'Cement',
      name: 'Cement fineness',
      description:
        'Assess the fineness of a cement sample to support material quality checks.',
      price: '₹500–₹900',
      days: 2,
      icon: '❖',
      guidance:
        'Confirm sample quantity and test method. Keep cement dry in a sealed, labelled container.'
    },

    {
      id: 4,
      category: 'Cement',
      name: 'Cement compressive strength',
      description:
        'Measure mortar specimen strength at the test ages agreed with your laboratory.',
      price: '₹900–₹1,800',
      days: 9,
      icon: '❖',
      guidance:
        'Confirm cement type, required quantity and test ages. Preparation and curing affect the total timeline.'
    },

    {
      id: 5,
      category: 'Aggregates',
      name: 'Aggregate sieve analysis',
      description:
        'Understand particle size distribution and grading of fine or coarse aggregates.',
      price: '₹450–₹900',
      days: 2,
      icon: '◌',
      guidance:
        'Share the aggregate type and nominal size so the laboratory can confirm the required sample quantity.'
    },

    {
      id: 6,
      category: 'Aggregates',
      name: 'Aggregate impact value',
      description:
        'Assess the resistance of an aggregate sample to sudden impact.',
      price: '₹550–₹1,100',
      days: 2,
      icon: '◌',
      guidance:
        'Confirm the applicable size fraction and quantity. Supply a representative sample in a secure bag.'
    },

    {
      id: 7,
      category: 'Soil',
      name: 'Soil grain size analysis',
      description:
        'Measure the distribution of soil particle sizes for geotechnical characterisation.',
      price: '₹700–₹1,300',
      days: 3,
      icon: '≋',
      guidance:
        'Confirm whether sieve analysis, hydrometer analysis or both are required. Label the location and depth.'
    },

    {
      id: 8,
      category: 'Soil',
      name: 'Liquid & plastic limits',
      description:
        'Determine consistency limits and plasticity index for fine-grained soils.',
      price: '₹900–₹1,600',
      days: 3,
      icon: '≋',
      guidance:
        'Confirm sample quantity and preparation requirements. Include borehole ID, depth and soil description.'
    },

    {
      id: 9,
      category: 'Soil',
      name: 'Modified Proctor compaction',
      description:
        'Determine the relationship between moisture content and dry density under modified compaction effort.',
      price: '₹1,600–₹2,600',
      days: 4,
      icon: '≋',
      guidance:
        'Confirm grading, mould size and required bulk sample quantity with the laboratory before dispatch.'
    },

    {
      id: 10,
      category: 'Steel',
      name: 'Steel tensile strength',
      description:
        'Measure tensile properties of reinforcement steel for project quality checks.',
      price: '₹800–₹1,600',
      days: 3,
      icon: '↔',
      guidance:
        'Confirm bar diameter, grade, specimen length and sample count. Include batch or heat references.'
    },

    {
      id: 11,
      category: 'Bricks',
      name: 'Brick compressive strength',
      description:
        'Check the compressive strength of a representative brick sample.',
      price: '₹600–₹1,200',
      days: 3,
      icon: '▤',
      guidance:
        'Confirm brick type, required number of units and conditioning time. Protect specimens during transport.'
    },

    {
      id: 12,
      category: 'Water',
      name: 'Construction water quality',
      description:
        'Assess an agreed water quality panel for its intended use in construction.',
      price: '₹1,800–₹3,000',
      days: 4,
      icon: '◇',
      guidance:
        'Ask the laboratory for the correct container, sample volume, preservation and delivery requirements.'
    }

  ];


  // ==================================
  // FILTERED TESTS
  // ==================================

  get filteredTests(): CatalogueTest[] {

    const query = this.searchText.trim().toLowerCase();

    let result = this.tests.filter(test => {

      const matchesCategory =
        this.selectedCategory === 'All tests' ||
        test.category === this.selectedCategory;

      const searchableText = [
        test.name,
        test.category,
        test.description,
        test.guidance
      ].join(' ').toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      return matchesCategory && matchesSearch;

    });


    // Sorting
    if (this.sortBy === 'name') {

      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );

    } else if (this.sortBy === 'days') {

      result = [...result].sort((a, b) =>
        a.days - b.days
      );

    }

    return result;

  }


  // ==================================
  // ACTIVE FILTER DETECTION
  // ==================================

  get hasActiveFilters(): boolean {

    return (
      this.selectedCategory !== 'All tests' ||
      this.searchText.trim().length > 0 ||
      this.sortBy !== 'default'
    );

  }


  // ==================================
  // CATEGORY FILTER
  // ==================================

  selectCategory(category: string): void {

    this.selectedCategory = category;

  }


  // ==================================
  // CATEGORY TEST COUNT
  // ==================================

  getCategoryCount(category: string): number {

    if (category === 'All tests') {

      return this.tests.length;

    }

    return this.tests.filter(
      test => test.category === category
    ).length;

  }


  // ==================================
  // CLEAR ALL FILTERS
  // ==================================

  clearFilters(): void {

    this.selectedCategory = 'All tests';

    this.searchText = '';

    this.sortBy = 'default';

    this.viewMode = 'grid';

  }


  // ==================================
  // OPTIMIZED CARD RENDERING
  // ==================================

  trackByTest(
    index: number,
    test: CatalogueTest
  ): number {

    return test.id;

  }

}
