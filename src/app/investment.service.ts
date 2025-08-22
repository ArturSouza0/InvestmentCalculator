
import { Injectable } from "@angular/core";
import type { UserInput } from "./user-input/user-input.model";

@Injectable({
    providedIn: 'root'
})
export class InvestmentService {

    resultData?:{
        year: number,
        interest: number,
        valueEndOfYear: number,
        annualInvestment: number,
        totalInterest: number,
        totalAmountInvested: number
    }[];

    calculateInvestmentResults(userInput: UserInput) {
        const { initialInvestment, annualInvestment, expectedReturn, duration } = userInput;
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

        return annualData;
    }
}