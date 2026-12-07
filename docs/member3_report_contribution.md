# Member 3 — Model Assessment and Report Integration

I integrated Member 1's crash-level cleaning and exploratory analysis with Member 2's logistic regression. The final Quarto file reconstructs the primary sample of 51,741 crashes from the NCDOT source CSV and uses the same records for the unadjusted, additive, and interaction models. [Member 1 handoff](member1_report_contribution.md) · [Member 2 handoff](member2_report_contribution.md) · [Final Quarto source](../Final_Project.qmd)

## Memo revisions

- I rewrote the executive summary as two short paragraphs covering the corridor-review decision, the NCDOT records and logistic regression, the leading findings, and what the program manager can do next.
- I moved the alcohol-by-lighting chart into the results, shortened its vertical axis label, and reduced the category-label size to keep all text inside the plot. I replaced the original descriptive speeding table with a matching bar chart and used a separate compact table to report adjusted odds from the model. [Alcohol and lighting](../outputs/member3/alcohol_and_lighting.png) · [Speeding](../outputs/member3/speeding.png)
- I added the plain-language implications of the additive and interaction estimates. Among otherwise comparable severe crashes, recorded alcohol involvement was associated with 51% higher fatal odds in daylight and 42% higher fatal odds after dark. The interaction interval includes equal alcohol odds ratios in the two settings.
- I turned the next steps into decisions a program manager can act on. The memo asks district engineers to review speed-management options on corridors with recurring speeding-related severe crashes and asks local safety partners to include both daytime and evening impaired-driving prevention. I resized the speeding chart and enlarged the county map in the PDF so staff can read the map and its legend more easily. [Memo, pages 1–2](../Final_Project.pdf#page=1) · [County map](../outputs/member3/county_severity.png)

## Technical appendix revisions

| Revision | What I changed |
| --- | --- |
| Model specification | I renamed the baseline fit the unadjusted model and clarified that alcohol involvement is the only predictor, with crashes both with and without recorded alcohol included. I explained why the annual trend is centered at 4.5, the midpoint of the study window, and why 2016 has its own indicator. |
| Interpretation and uncertainty | I interpreted each substantive additive odds ratio, described vehicle count per additional vehicle with its interval, and illustrated the combined year terms by comparing 2025 with 2017. I switched the forest plot to a linear odds-ratio axis and supplied a complete coefficient table. [Forest plot](../outputs/member3/adjusted_odds.png) · [Regression results](../outputs/member3/regression_results.csv) |
| Alcohol-by-lighting interaction | I showed the log-odds sums behind the daylight and darkness alcohol odds ratios, the ratio of those odds ratios, and the corresponding darkness comparisons by alcohol status. I checked that the interaction was the only added term in the nested likelihood ratio test. [Contrast estimates](../outputs/member3/interaction_contrasts.csv) · [Likelihood ratio tests](../outputs/member3/interaction_lrt.csv) |
| Assessment for inference | I replaced the classification and cross-validation section with checks of functional form, data support, observed versus fitted severity, and influence on the fitted coefficients. I removed Wilson intervals from the annual diagnostic and plotted observed and fitted fatal shares. [Year-term comparisons](../outputs/member3/functional_form.csv) · [Annual trend](../outputs/member3/annual_severity.png) · [Grouped residuals](../outputs/member3/binned_residuals.png) |
| Sensitivity and limitations | I compared estimates after allowing separate baseline effects by year or county and after including dawn and dusk as daytime. I reported model-based intervals and explained that they rely on conditional independence, which county indicators alone cannot establish. I documented what additional data could support a follow-up analysis. [Sensitivity results](../outputs/member3/alcohol_sensitivity.csv) |

## Final review

- The vehicle-count check uses the Homework 6 partial residual diagnostic. It compares the fitted linear term with mean partial residuals at each commonly observed count. [Vehicle-count partial residual plot](../outputs/member3/vehicle_partial_residuals.png)
- The appendix states both inferential questions and explains the alcohol and speeding estimates alongside their model-based intervals. The discussion gives the range of plausible differences between the daylight and darkness alcohol odds ratios and obtains the standard errors for each lighting-specific comparison by changing the model's reference group. The coefficient table uses a crash-level bootstrap for standard errors on the exponential scale.
- The interaction model assessment compares observed and fitted fatal shares across 40 groups defined by year, alcohol involvement, and lighting. This checks within-year fit for the groups used to answer the interaction question. [Grouped fit results](../outputs/member3/interaction_fit_by_year.csv)

## Additional course methods

- Added model-based fatal probabilities for a supported 2024 crash profile to the memo. The example holds vehicle count, speeding, and motorcycle involvement fixed while comparing recorded alcohol involvement within each lighting condition.
- Compared the fatal shares of retained records, excluded dawn and dusk records, and excluded records with unknown or other lighting. The report explains what the small unknown or other group can establish about sample selection.
- Checked predictor overlap with variance inflation factors in the additive model and reported the range and the largest value in the technical appendix.
- Applied the Homework 6 Hosmer–Lemeshow test to the interaction model. The appendix reports evidence of lack of fit alongside observed-versus-fitted differences and the stability of the alcohol comparisons across specifications.

- Added the instructor's name below the author line on the first page.

## Reproducibility

The final report contains a two-page memo and five-page technical appendix, with analysis code hidden in the PDF. I regenerated the English-language tables and figures, checked the rendered report, and updated the README and Member 3 handoff to match the revision. [Final report](../Final_Project.pdf) · [Member 3 handoff](../development/member3_assessment.qmd) · [Render commands](../README.md#reproduce-the-report-and-figures)
