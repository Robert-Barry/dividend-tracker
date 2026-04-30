// src/utils/financeMath.ts

export interface ProjectionPoint {
    year: number;
    portfolioValue: number;
    annualDividendIncome: number;
}

export const calculateDividendGrowth = (
    initialInvestment: number,
    annualYieldPercentage: number,
    monthlyContribution: number,
    years: number = 20 // default 20 year projection
): ProjectionPoint[] => {
    const yieldDecimal = annualYieldPercentage / 100;
    const dataPoints: ProjectionPoint[] = [];

    let currentBalance = initialInvestment;

    for (let year = 0; year <= years; year++) {
        // Calculate the dividend payout for the current year
        const annualDividendIncome = currentBalance * yieldDecimal

        // Save the snapshot for this year
        dataPoints.push({
            year,
            portfolioValue: Number(currentBalance.toFixed(2)),
            annualDividendIncome: Number(annualDividendIncome.toFixed(2))
        });

        // Compound for the next year (Add contributions and reinvest didvidends)
        currentBalance += (monthlyContribution * 12) + annualDividendIncome;
    }

    return dataPoints;
};

