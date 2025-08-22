import { Injectable, signal } from '@angular/core';
import type { UserInput } from './user-input/user-input.model';
import type { InvestmentResult } from './investment-results/investment-results.model';

@Injectable({
  providedIn: 'root',
})
export class InvestmentService {
 resultData = signal<InvestmentResult[] | undefined>(undefined);

  calculateInvestmentResults(userInput: UserInput) {
    const { initialInvestment, annualInvestment, expectedReturn, duration } =
      userInput;
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - annualInvestment * year - initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }
    this.resultData.set(annualData);
  }
}
