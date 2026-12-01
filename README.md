# Severe Traffic Crashes in North Carolina

IDS 702 final project by Yihan Chen, Ciera Simon, and Yihan Wang. We study which recorded crash characteristics are associated with a fatal outcome among fatal and serious-injury crashes in North Carolina from 2016 through 2025. We also examine whether the association with alcohol involvement differs between daytime and nighttime.

## Final report

- [Rendered PDF](Final_Project.pdf)
- [Quarto source](Final_Project.qmd)
- [Member 3 assessment notebook](development/member3_assessment.qmd)
- [Member 1 data and EDA handoff](docs/member1_report_contribution.md)
- [Member 2 initial modeling handoff](docs/member2_report_contribution.md)

The report rebuilds the analytical sample and fits the models from `data/nc_crashes.csv`. It uses the existing bibliography in `references/member1_references.bib`. The assessment notebook uses the processed data and fitted-model handoffs to check the original models before making refinements.

## Reproduce the PDF

Install R, Quarto, and a LaTeX distribution with XeLaTeX. Install these R packages from the R console.

```r
install.packages(c(
  "knitr", "rmarkdown", "readr", "dplyr", "tidyr", "stringr",
  "lubridate", "ggplot2", "scales", "sandwich"
))
```

From the repository root, run:

```sh
quarto render Final_Project.qmd --to pdf
```

To render the working assessment notebook, run `quarto render development/member3_assessment.qmd`.

## Assessment handoff

The preferred model retains the linear vehicle-count term and includes a numerical quadratic year trend and a separate 2016 offset. The refined interaction model answers the lighting question. The interaction likelihood ratio test gave p = 0.224 after refinement, and the county-clustered Wald test gave p = 0.342. The county-clustered vehicle-count interval included 1. These results update the preliminary estimates in Member 2's handoff.

Member 1 can review the source data, exclusions, and citations. Member 2 can review the revised annual specification, interaction comparisons, and county-clustered estimates before the team approves the report.
