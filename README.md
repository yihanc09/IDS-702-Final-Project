# Where, When, & Why We Crash: Exploring Factors Associated with Severe Traffic Crashes in North Carolina (2016–2025)

**IDS 702 · Yihan Chen, Ciera Simon, and Yihan Wang**

We looked at 51,741 recorded fatal and serious-injury crashes to help the NCDOT Traffic Safety Unit decide what to look for in its next corridor review. We asked which crash conditions were linked to a fatal outcome and whether the alcohol association differed between daylight and darkness.

[Final report (PDF)](Final_Project.pdf) · [Reproducible report (Quarto)](Final_Project.qmd) · [Results and figures](outputs/member3/)

## What stood out

- **Speeding and alcohol showed the clearest positive associations.** About 36 of every 100 severe crashes with speeding recorded were fatal, compared with 26 of every 100 without recorded speeding. In the preferred model, the adjusted odds ratios were 1.62 for speeding and 1.45 for alcohol involvement.
- **The alcohol pattern appeared in daylight and darkness.** The observed fatal shares were 32.1% versus 23.4% in daylight and 37.5% versus 29.2% in darkness, comparing records with and without alcohol involvement. The same-sample likelihood ratio test gave $G^2(1)=1.479$ and $p=0.224$. We used the simpler additive model for the main estimates and reported the interaction model to answer the lighting question.
- **2016 stood out in the time series.** Its observed fatal share was 35.8%. The preferred model keeps year numerical with a curved trend and a separate 2016 offset. A comparison of alternative vehicle-count forms supported retaining a linear count term.
- **The model is more useful for describing associations than screening individual crashes.** Five-fold cross-validation yielded an ROC AUC of 0.590. At a 0.50 cutoff, the model identified 98 of the 14,195 fatal crashes.

## Explore the results

![Two sets of bars show a higher fatal share for crashes with recorded alcohol involvement in both daylight and darkness.](outputs/member3/alcohol_and_lighting.png)

![Map of North Carolina showing the share of severe crashes that were fatal by county. Counties with fewer than 100 study records are gray.](outputs/member3/county_severity.png)

The statewide fatal share was 27.4%. The map uses the severe crashes retained in our sample as its denominator. County totals and fatal counts are in the [county data table](outputs/member3/county_severity.csv). NCDOT could pair those counts with traffic-volume and road-design data before prioritizing corridors.

![Yearly fatal shares from 2016 through 2025 with the fitted annual pattern. The observed share peaks in 2016.](outputs/member3/annual_severity.png)

### Model results and validation

![Forest plot of selected adjusted odds ratios and county-clustered 95% confidence intervals. Speeding has the largest positive association.](outputs/member3/adjusted_odds.png)

![ROC curve for held-out predictions. The curve is close to the chance line, with an AUC of 0.590.](outputs/member3/roc_curve.png)

[Full regression results](outputs/member3/regression_results.csv) · [Interaction tests](outputs/member3/interaction_lrt.csv) · [Sensitivity checks](outputs/member3/alcohol_sensitivity.csv) · [Cross-validation metrics](outputs/member3/cross_validation_metrics.csv) · [Calibration plot](outputs/member3/calibration.png)

The analysis covers crashes already classified as fatal or serious injury. The estimated associations describe severity within that group. Estimating overall crash risk, comparing risk per mile across counties, or evaluating a specific intervention would require other data.

## Data and citation

North Carolina Department of Transportation. (2026). *NC FatalAndSeriousInjuryCrashes* [Data set]. ArcGIS Online. [NCDOT data record](https://ncdot.maps.arcgis.com/home/item.html?id=967bdaaadb4a4c1eb3e3d4e849b43719)

We downloaded the data on November 4, 2026 and used the North Carolina records from January 2016 through December 2025. The [source CSV](data/nc_crashes.csv) contains 53,917 crash records. We excluded 2,106 dawn and dusk records and 70 records with unknown or other light conditions to make a clear daylight–darkness comparison. The final analysis used 51,741 records, including 14,195 fatal crashes. County boundaries are from the [R maps package](https://CRAN.R-project.org/package=maps). See the [proposal](702_Project_Proposal.qmd) for the original research plan.

## Team contributions

| Member | Work | Materials |
| --- | --- | --- |
| 1 | Data cleaning, analytical sample, and exploratory analysis | [Report contribution](docs/member1_report_contribution.md) · [Notebook](development/member1_data_eda.qmd) · [Outputs](outputs/member1/) |
| 2 | Initial logistic models, interaction analysis, and inference | [Report contribution](docs/member2_report_contribution.md) · [Notebook](development/member2_modeling.qmd) · [Outputs](outputs/member2/) |
| 3 | Model assessment, sensitivity checks, validation, and report integration | [Report contribution](docs/member3_report_contribution.md) · [Notebook](development/member3_assessment.qmd) · [Outputs](outputs/member3/) |

## Reproduce the report and figures

Install R, Quarto, and a TeX distribution with XeLaTeX. From the R console, install the packages used in the final report.

```r
install.packages(c(
  "knitr", "rmarkdown", "readr", "dplyr", "tidyr", "stringr",
  "lubridate", "ggplot2", "scales", "sandwich", "maps"
))
```

Run these commands from the repository root.

```sh
quarto render Final_Project.qmd --to pdf
quarto render Final_Project.qmd --to pdf -P export_outputs:true
```

The first command renders the PDF. The second also refreshes the tables and figures in `outputs/member3/`. The final QMD rebuilds the analytical sample, fits the models, and produces the report from the raw North Carolina CSV and the existing bibliography. The development notebooks document the team’s intermediate handoffs.
