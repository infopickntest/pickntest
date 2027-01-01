import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FindLabsComponent } from './pages/find-labs/find-labs.component';
import { TestCatalogueComponent } from './pages/test-catalogue/test-catalogue.component';
import { HowItWorksComponent } from './pages/how-it-works/how-it-works.component';
import { ForLaboratoriesComponent } from './pages/for-laboratories/for-laboratories.component';
import { MyRequestssComponent } from './pages/my-requestss/my-requestss.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FooterComponent } from './components/footer/footer.component';
import { LabResultsComponent } from './pages/lab-results/lab-results.component';
import { HeroComponent } from './components/hero/hero.component';
import { CustomerEnquiryComponent } from './pages/customer-enquiry/customer-enquiry.component';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FindLabsComponent,
    TestCatalogueComponent,
    HowItWorksComponent,
    ForLaboratoriesComponent,
    MyRequestssComponent,
    LabResultsComponent,
    FooterComponent,
    HeroComponent,
    CustomerEnquiryComponent
    
  ],
  imports: [
    BrowserModule,
    RouterModule,
    CommonModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
