# Member 2 — Statistical Modeling and Inference

## Data Science Memo

### Methods

Multiple logistic regression was used to identify characteristics associated with fatal outcomes among severe traffic crashes in North Carolina from 2016 to 2025. The analysis accounted for alcohol involvement, speeding, lighting conditions, motorcycle involvement, vehicle count, and calendar year. An interaction between alcohol involvement and nighttime conditions was evaluated.

### Key Findings

After adjusting for the other included predictors:

- **Speeding:** 61.9% higher odds of a fatal outcome.
- **Alcohol involvement:** 44.5% higher odds.
- **Nighttime conditions:** 31.3% higher odds.
- **Motorcycle involvement:** 23.2% lower odds.
- **Vehicle count:** 3.1% higher odds per additional vehicle.
- **Calendar year:** 1.5% lower odds per additional year.

All six predictors were statistically significant at the 5% level under conventional model-based inference. Speeding had the largest positive association among the binary predictors.

The motorcycle finding does not imply that motorcycles are safer, as the analysis is restricted to fatal and serious-injury crashes.

### Alcohol and Lighting Conditions

Alcohol involvement was associated with higher fatal odds during both daytime and nighttime. However, there was insufficient evidence that this association differed by lighting condition on the log-odds scale (p = 0.218).

Adjusted predicted probabilities from the interaction model were:

| Lighting | No Alcohol | Alcohol Involved |
|---|---:|---:|
| Daytime | 23.6% | 31.8% |
| Nighttime | 29.1% | 36.7% |

Alcohol-involved nighttime crashes had the highest estimated probability of a fatal outcome among the four combinations.

**Suggested figures:** `forest_plot.pdf` and `interaction_plot.pdf`.

## Technical Appendix

### Model Specification

Three nested logistic regression models were fitted using the same 51,741 observations:

- **Model 1:** Unadjusted alcohol association.
- **Model 2:** Alcohol, speeding, nighttime, motorcycle involvement, vehicle count, and calendar year.
- **Model 3:** Model 2 with an Alcohol × Nighttime interaction.

The outcome was coded as 1 for fatal crashes and 0 for serious-injury crashes. Calendar year was centered at 2016. Year and vehicle count were initially modeled as numerical predictors.

Coefficients were exponentiated to obtain odds ratios. Statistical inference used Wald tests and 95% confidence intervals at a significance level of 0.05.

### Model Comparison

| Model | Residual Deviance | AIC | Log-Likelihood |
|---|---:|---:|---:|
| Model 1 | 60,362.448 | 60,366.448 | -30,181.224 |
| Model 2 | 59,734.164 | 59,748.164 | -29,867.082 |
| Model 3 | 59,732.649 | 59,748.649 | -29,866.325 |

All three models successfully converged. Model 2 substantially improved model fit relative to Model 1. Model 3 provided only a small additional improvement, while Model 2 had the lowest AIC.

### Adjusted Regression Results — Model 2

| Predictor | OR | SE (OR scale) | 95% CI | p-value |
|---|---:|---:|---|---:|
| Intercept (baseline odds) | 0.301 | 0.0100 | 0.282–0.321 | <0.001 |
| Alcohol involvement | 1.445 | 0.0363 | 1.376–1.518 | <0.001 |
| Speeding | 1.619 | 0.0406 | 1.541–1.701 | <0.001 |
| Nighttime | 1.313 | 0.0280 | 1.259–1.369 | <0.001 |
| Motorcycle involvement | 0.768 | 0.0233 | 0.724–0.815 | <0.001 |
| Vehicle count | 1.031 | 0.0142 | 1.004–1.059 | 0.027 |
| Calendar year | 0.985 | 0.0035 | 0.978–0.992 | <0.001 |

The unadjusted alcohol odds ratio was 1.651 (95% CI: 1.577–1.730), decreasing to 1.445 after adjustment. This attenuation alone does not establish confounding because odds ratios are non-collapsible.

The intercept represents baseline odds at zero vehicles, which is outside the observed sample.

### Interaction Analysis

A likelihood ratio test compared Models 2 and 3.

- **H₀:** The Alcohol × Nighttime interaction coefficient equals zero.
- **Hₐ:** The interaction coefficient does not equal zero.

The test yielded χ²(1) = 1.515, p = 0.2184. We fail to reject the null hypothesis, indicating insufficient evidence that the interaction improves model fit.

| Conditional Association | OR | 95% CI |
|---|---:|---|
| Alcohol during daytime | 1.509 | 1.387–1.642 |
| Alcohol during nighttime | 1.414 | 1.331–1.502 |
| Ratio of odds ratios | 0.937 | 0.845–1.039 |

Conditional odds ratios were calculated using linear combinations of coefficients and their covariance matrix. Adjusted probabilities were calculated using marginal standardization, with confidence intervals obtained through the delta method.

### Preliminary Model Selection and Limitations

Model 2 was provisionally preferred for parsimony based on the likelihood ratio test and AIC comparison. Model 3 was retained to address the interaction research question.

The results describe associations conditional on severe crashes and do not establish causality or estimate overall crash occurrence risk.

Final model selection remains pending assessment of numerical predictor functional forms, geographic and temporal dependence, and sensitivity analyses.

Full regression results for all three models are available in `outputs/member2/regression_results.csv`.