import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FindLabsComponent } from './pages/find-labs/find-labs.component';
import { TestCatalogueComponent } from './pages/test-catalogue/test-catalogue.component';
import { HowItWorksComponent } from './pages/how-it-works/how-it-works.component';
import { MyRequestssComponent } from './pages/my-requestss/my-requestss.component';
import { ForLaboratoriesComponent } from './pages/for-laboratories/for-laboratories.component';
import { LabResultsComponent } from './pages/lab-results/lab-results.component';
import { HeroComponent } from './components/hero/hero.component';

const routes: Routes = [

  // Default route - First tab active
  {
  path: '',
  component: HeroComponent,
  pathMatch: 'full'
},
  // {
  //   path: '',
  //   redirectTo: 'find-labs',
  //   pathMatch: 'full'
  // },

  // Find Labs
  {
    path: 'find-labs',
    component: FindLabsComponent
  },

  {
    path: 'lab-results',
    component: LabResultsComponent
  },
  // Test Catalogue
  {
    path: 'test-catalogue',
    component: TestCatalogueComponent
  },

  // How It Works
  {
    path: 'how-it-works',
    component: HowItWorksComponent
  },

  // My Requests
  {
    path: 'my-requests',
    component: MyRequestssComponent
  },

  // For Laboratories
  {
    path: 'for-laboratories',
    component: ForLaboratoriesComponent
  },

  // Invalid URL redirects to Find Labs
  {
    path: '**',
    redirectTo: 'find-labs'
  }

];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
