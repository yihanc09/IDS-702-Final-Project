# Member 3 — Model Assessment and Report Integration

## Data science memo contribution

We wrote the memo for the NCDOT Traffic Safety Unit and framed it around a corridor review. Of the 51,741 severe crashes in the study, 27.4% were fatal. Speeding and recorded alcohol involvement were associated with worse outcomes even after accounting for other crash characteristics. The observed alcohol pattern was present in daylight and darkness. We found limited evidence that the alcohol association itself differed by lighting, so we would start by reviewing corridors with repeated speeding or alcohol involvement in both settings.

The county map shows the share of recorded severe crashes that were fatal. We shaded counties with fewer than 100 analytical records in gray because a few crashes can move their shares noticeably. The map can guide a conversation with county staff. Decisions about where to intervene need information on traffic volumes, the number of crashes on individual corridors, and roadway conditions.

## Technical appendix contribution

### Model form and interaction

We assessed the Member 2 models on the analytical sample prepared by Member 1. The outcome and the rows matched across the original and refined models. We compared a single vehicle-count slope with a hinge at two vehicles and a five-level grouped alternative. The sample was concentrated at one or two vehicles, so the grouped comparison pooled counts of five or more. We retained the linear count after the checks.

The 2016 fatal share was higher than in any other study year. Allowing a separate 2016 offset and a curved numerical trend improved the fit relative to the original time specification. Year indicators still yielded a better fit than the preferred trend, so some annual variation remains. The preferred model keeps a numerical year term and accounts for the 2016 departure.

The refined full model changes one term relative to the reduced model, Alcohol × Nighttime. The likelihood ratio test used the same crashes and covariates in both models and gave $G^2(1)=1.479$, $p=0.224$. The county-clustered Wald test for that interaction gave $p=0.342$. We used the additive model for the main estimates and the interaction model for the day–night question.

### Diagnostics and validation

The models converged and each alcohol-by-lighting group included both outcomes. Design-column variance inflation factors were modest. Binned residuals showed departures from the model’s reference bounds, and the monthly mean residuals showed lag-one correlation. A refit excluding the most influential crash barely changed the coefficients, so we retained all analytical records. County-clustered standard errors account for within-county dependence. Reclassifying dawn and dusk as daytime left the main alcohol interpretation intact.

Five-fold outcome-stratified validation yielded an AUC of 0.590. The model identified 98 out of 14,195 fatal crashes at the 0.50 cutoff. Crashes from the same county or year could appear in different folds, and we chose the model form before validation. A future assessment could hold out counties or later years.

### Integration and handoff

The [final report](../Final_Project.qmd) uses Member 1’s cleaning and descriptive work, Member 2’s logistic models and standardized comparisons, and Member 3’s diagnostics, performance checks, and sensitivity analysis. It rebuilds the sample from the raw crash file. The [Member 3 notebook](../development/member3_assessment.qmd) also checks the original fitted-model handoff. The [output folder](../outputs/member3/) contains the fitted model summaries, checks, and figures used in the report and README.
