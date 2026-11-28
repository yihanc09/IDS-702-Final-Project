# Member 1 Report Contribution

IDS 702 — Final Project

## Part I. Data Science Memo

### Problem Motivation and Stakeholder Context

Reducing fatal traffic crashes remains an important public safety objective. The National Highway Traffic Safety Administration identifies alcohol-impaired driving and speeding as major contributors to traffic fatalities [@nhtsa_alcohol; @nhtsa_speeding]. Roadway lighting is also recognized by the Federal Highway Administration as an important traffic safety countermeasure [@fhwa_lighting].

The North Carolina Department of Transportation (NCDOT) uses crash data to identify safety concerns and guide transportation safety improvements [@ncdot_crash_data]. Understanding the characteristics associated with fatal outcomes can help transportation safety decision-makers identify priorities for further investigation and targeted interventions.

This study examines two questions:

1. Which crash characteristics are associated with higher odds of a fatal outcome among severe traffic crashes in North Carolina?
2. Does the association between alcohol involvement and fatal crash outcomes differ between daytime and nighttime conditions?

Our analysis focuses on crash severity conditional on a crash resulting in either a fatality or serious injury, rather than the probability of experiencing a crash in the general driving population.

### Descriptive Findings

The analytical sample included 51,741 severe crashes recorded between 2016 and 2025, of which 14,195 (27.4%) were fatal and 37,546 (72.6%) resulted in serious injury.

Unadjusted comparisons revealed higher fatal proportions among crashes involving alcohol (36.0% versus 25.4%), speeding (36.1% versus 25.6%), and nighttime conditions (31.9% versus 24.2%). Motorcycle-involved crashes had a lower observed fatal proportion than crashes without motorcycle involvement (22.6% versus 28.2%). This finding should be interpreted within the restricted severe-crash population rather than as evidence that motorcycles are safer.

Alcohol involvement was associated with higher fatal proportions under both daytime and nighttime conditions. During daytime, the fatal proportion increased from 23.4% without alcohol involvement to 32.1% with alcohol involvement. During nighttime, the corresponding proportions were 29.2% and 37.5%. These descriptive differences motivate formal assessment of the alcohol-by-nighttime interaction but do not establish whether the interaction is statistically significant.

## Part II. Technical Appendix

### Data Source and Study Population

Data were obtained from the NCDOT Fatal and Serious Injury Crashes dataset [@ncdot_crash_dataset]. The original dataset contained 53,917 crash-level observations and 32 variables covering January 1, 2016, through December 31, 2025.

Each observation represented an individual recorded crash. The binary outcome distinguished fatal crashes from serious-injury crashes. Primary explanatory variables included alcohol involvement, speeding, lighting conditions, motorcycle involvement, number of vehicles, and calendar year.

### Data Cleaning and Sample Selection

Initial quality assessment confirmed that all 53,917 crash identifiers were unique and non-missing. No completely duplicated observations, CSV parsing errors, or date-conversion failures were identified.

Missing values were observed in three auxiliary fields: location error information (52.54%), travel direction (24.27%), and metropolitan or rural planning organization information (0.12%). Because these fields were not included in the primary models, their missingness did not result in observation-level exclusions.

The outcome was coded as 1 for fatal crashes and 0 for serious-injury crashes. Alcohol involvement, speeding, and motorcycle involvement were coded as binary indicators.

Lighting conditions were classified as daytime or nighttime. Daylight observations were assigned to daytime, while all three dark-condition categories were assigned to nighttime, regardless of whether roadway lighting was present or its status was unknown.

To maintain a clear primary day–night comparison, 2,106 dawn and dusk observations and 70 observations with unknown or other lighting conditions were excluded. The original lighting categories were retained in a broader cleaned dataset for potential sensitivity analysis.

Vehicle count was retained as a numerical predictor after verifying that all values were positive integers. Dates were converted to a standardized date format, and calendar year was centered at 2016 to improve interpretability.

No additional observations were excluded because of missing primary model variables. The resulting common analytical sample contained 51,741 observations, representing 95.96% of the original dataset. All nine automated data validation checks passed.

### Exploratory Data Analysis

Exploratory analysis used descriptive statistics and graphical comparisons to characterize the distribution of crash severity and the unadjusted relationships between the outcome and explanatory variables.

Categorical predictors were summarized using counts and percentages, while numerical predictors were summarized using means, standard deviations, medians, and quartiles.

Vehicle counts were highly concentrated at lower values: 91.82% of crashes involved one or two vehicles, and only 300 crashes involved five or more vehicles. The observed fatal proportions were 28.71%, 25.99%, 26.33%, 26.02%, and 30.00% for crashes involving one, two, three, four, and five or more vehicles, respectively. These patterns suggest that a simple linear specification for vehicle count should be formally assessed.

Annual fatal proportions also exhibited a potentially nonlinear pattern. The observed proportion in 2016 was 35.78%, compared with a range of 25.51% to 28.19% during 2017–2025. This motivates assessment of the functional form of calendar year and potential sensitivity analysis excluding 2016. The reason for the elevated 2016 proportion has not been established.

Pointwise 95% Wilson confidence intervals were calculated for fatal proportions by vehicle count and calendar year. These intervals reflect binomial sampling uncertainty under an independence assumption and do not account for potential geographic or temporal clustering.

### Scope and Limitations

The dataset contains only recorded fatal and serious-injury crashes. Consequently, the findings cannot be generalized directly to all traffic crashes, individual drivers, or the general driving population.

The analysis is observational and cannot establish causal effects. Potential unmeasured confounding, differences in reporting practices, and the exclusion of ambiguous lighting categories should be considered when interpreting results.

## Integration Notes for Member 3

- Use the common analytical sample of 51,741 observations unless subsequent model revisions require a documented change.
- Include Table 1 for descriptive characteristics in the technical appendix if space permits.
- Prioritize the alcohol-by-lighting figure in the memo or appendix.
- Use the vehicle-count and annual-proportion figures to motivate model functional-form assessment.
- The descriptive findings are unadjusted and must not replace the adjusted regression results.
- The final executive summary, model-based recommendations, and conclusions should be completed after Members 2 and 3 finish their analyses.
- Preserve the R code in the final QMD so that the analytical sample, tables, and figures can be reproduced.