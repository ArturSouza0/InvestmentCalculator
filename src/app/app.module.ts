import { UserInputComponent } from './user-input/user-input.component';
import { NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { BrowserModule } from "@angular/platform-browser";
import { HeaderComponent } from "./header/header.component";
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { InvestmentResultsComponent } from './investment-results/investment-results.component';

@NgModule({
    declarations: [AppComponent,HeaderComponent,UserInputComponent,InvestmentResultsComponent],
    imports: [BrowserModule, FormsModule,CurrencyPipe],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule {}