import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule } from "ngx-spinner";
import { CustomDatePipe } from 'src/pipes/date/custom-date.pipe';
import { PipeModule } from 'src/pipes/pipes.module';
import { MaterialModule } from 'src/shared/material.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';







@NgModule({
  declarations: [
    AppComponent,


  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ToastrModule.forRoot(),
    NgxSpinnerModule,
    HttpClientModule,
    PipeModule,
    BrowserAnimationsModule,
    MaterialModule,
    NgbModule


  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [CustomDatePipe],
  bootstrap: [AppComponent]
})
export class AppModule { }
