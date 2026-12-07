# Where, When, & Why We Crash: Exploring Factors Associated with Severe Traffic Crashes in North Carolina (2016–2025)

**IDS 702 · Yihan Chen, Ciera Simon, and Yihan Wang**

We looked at 51,741 recorded fatal and serious-injury crashes to help the NCDOT Traffic Safety Unit decide what to look for in its next corridor review. We asked which crash conditions were linked to a fatal outcome and whether the alcohol association differed between daylight and darkness.

[Final report (PDF)](Final_Project.pdf) · [Reproducible report (Quarto)](Final_Project.qmd) · [Results and figures](outputs/member3/)

## What stood out

- **Speeding and alcohol were associated with higher fatal odds among severe crashes.** Holding the other model variables fixed, recorded speeding was associated with 62% higher fatal odds (OR 1.62), and recorded alcohol involvement with 45% higher fatal odds (OR 1.45).
- **The alcohol association appeared in daylight and darkness.** The interaction model estimated 51% higher fatal odds in daylight and 42% higher odds in darkness when comparing severe crashes with versus without recorded alcohol involvement. The darkness-to-daylight ratio of those odds ratios was 0.94 (model-based 95% CI 0.85–1.04). That interval is compatible with an alcohol odds ratio about 15% smaller to 4% larger in darkness. The likelihood ratio test gave limited evidence for a difference by lighting (p = 0.224).
- **The next corridor review can act on both findings.** Start with corridors where speeding recurs in severe crash reports and assess local conditions before selecting speed-management measures. Include both daytime and evening impaired-driving prevention.

## Explore the results

![Two sets of bars show a higher fatal share for crashes with recorded alcohol involvement in both daylight and darkness.](outputs/member3/alcohol_and_lighting.png)

![Bars comparing observed fatal shares of 25.6% without recorded speeding and 36.1% with recorded speeding.](outputs/member3/speeding.png)

![Map of North Carolina showing the share of severe crashes that were fatal by county. Counties with fewer than 100 study records are gray.](outputs/member3/county_severity.png)

The statewide fatal share was 27.4%. The map uses the severe crashes retained in our sample as its denominator. County totals and fatal counts are in the [county data table](outputs/member3/county_severity.csv). NCDOT could pair those counts with traffic-volume and road-design data before prioritizing corridors.

![Yearly fatal shares from 2016 through 2025 with the fitted annual pattern. The observed share peaks in 2016.](outputs/member3/annual_severity.png)

### Model results and assessment

![Forest plot of selected adjusted odds ratios and model-based 95% confidence intervals.](outputs/member3/adjusted_odds.png)

The technical appendix compares alternative year terms, uses a partial residual plot to check vehicle count, compares observed with fitted severity, assesses influential crashes, and examines how the alcohol comparisons change with year, county, and lighting choices. The interaction model fit check also compares observed and fitted fatal shares within each year, lighting, and alcohol group. Model-based intervals and tests assume independence after conditioning on the included predictors. The appendix also reports a Hosmer–Lemeshow fit check and variance inflation factors. The report uses a crash-level bootstrap for exponential-scale standard errors and for the interval comparing 2025 with 2017.

[Full regression results](outputs/member3/regression_results.csv) · [Interaction contrasts](outputs/member3/interaction_contrasts.csv) · [Interaction tests](outputs/member3/interaction_lrt.csv) · [Year-term comparisons](outputs/member3/functional_form.csv) · [Vehicle-count partial residual plot](outputs/member3/vehicle_partial_residuals.png) · [Sensitivity checks](outputs/member3/alcohol_sensitivity.csv) · [Interaction model fit by year](outputs/member3/interaction_fit_by_year.csv)

The analysis estimates associations among crashes already classified as fatal or serious injury. Estimating crash risk per mile or the effect of a specific intervention would require other data.

## Data and citation

North Carolina Department of Transportation. (2026). *NC FatalAndSeriousInjuryCrashes* [Data set]. ArcGIS Online. [NCDOT data record](https://ncdot.maps.arcgis.com/home/item.html?id=967bdaaadb4a4c1eb3e3d4e849b43719)

We downloaded the data on November 4, 2026 and used the North Carolina records from January 2016 through December 2025. The [source CSV](data/nc_crashes.csv) contains 53,917 crash records. We excluded 2,106 dawn and dusk records and 70 records with unknown or other light conditions to make a clear daylight–darkness comparison. The final analysis used 51,741 records, including 14,195 fatal crashes. County boundaries are from the [R maps package](https://CRAN.R-project.org/package=maps). See the [proposal](702_Project_Proposal.qmd) for the original research plan.

## Team contributions

| Member | Work | Materials |
| --- | --- | --- |
| 1 | Data cleaning, analytical sample, and exploratory analysis | [Report contribution](docs/member1_report_contribution.md) · [Notebook](development/member1_data_eda.qmd) · [Outputs](outputs/member1/) |
| 2 | Initial logistic models, interaction analysis, and inference | [Report contribution](docs/member2_report_contribution.md) · [Notebook](development/member2_modeling.qmd) · [Outputs](outputs/member2/) |
| 3 | Model assessment, sensitivity checks, and report integration | [Report contribution](docs/member3_report_contribution.md) · [Notebook](development/member3_assessment.qmd) · [Outputs](outputs/member3/) |

## Reproduce the report and figures

Install R, Quarto, and a TeX distribution with XeLaTeX. From the R console, install the packages used in the final report.

```r
install.packages(c(
  "knitr", "rmarkdown", "readr", "dplyr", "tidyr", "stringr",
  "lubridate", "ggplot2", "scales", "maps", "car", "ResourceSelection"
))
```

Run these commands from the repository root.

```sh
quarto render Final_Project.qmd --to pdf
quarto render Final_Project.qmd --to pdf -P export_outputs:true
```

The first command renders the PDF. The second also refreshes the tables and figures in `outputs/member3/`. The final QMD rebuilds the analytical sample, fits the models, and produces the report from the raw North Carolina CSV and the existing bibliography. The development notebooks document the team’s intermediate handoffs.
