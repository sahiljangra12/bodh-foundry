"""Excel workbook for "One dataset. Six tools.": live formulas, no pasted results."""
import csv, pathlib
from openpyxl import Workbook
from openpyxl.styles import Font
R = pathlib.Path(__file__).resolve().parents[1]
rows = list(csv.reader(open(R / "public/datasets/us-states-2009.csv")))
wb = Workbook(); d = wb.active; d.title = "Data"
for i, r in enumerate(rows): d.append(r if i == 0 else [r[0]] + [float(v) for v in r[1:]])
for c in d[1]: c.font = Font(bold=True)
d.freeze_panes = "B2"; d.column_dimensions["A"].width = 22
n = len(rows); X, Y = f"Data!$B$2:$B${n}", f"Data!$C$2:$C${n}"
a = wb.create_sheet("Analysis"); a.column_dimensions["A"].width = 34; a.column_dimensions["B"].width = 16; a.column_dimensions["C"].width = 60
for r in [["Education and poverty, US states 2009", None, "Source: American Statistical Abstract via statsmodels, public domain"], ["Measure", "Value", "What the formula does"],
    ["States", f"=COUNT({X})", "Counts numeric cells only"], ["Mean completion, %", f"=AVERAGE({X})", ""], ["Mean poverty, %", f"=AVERAGE({Y})", ""], ["SD of completion", f"=STDEV({X})", "Divides by n - 1. STDEVP divides by n"],
    ["Intercept", f"=INTERCEPT({Y},{X})", "Note the order: y first, then x"], ["Slope", f"=SLOPE({Y},{X})", ""], ["R-squared", f"=RSQ({Y},{X})", ""], ["Residual standard error", f"=STEYX({Y},{X})", ""],
    ["Standard error of the slope", f"=B10/SQRT(DEVSQ({X}))", ""], ["95% CI, lower", "=B8-TINV(0.05,B3-2)*B11", "TINV takes the two-sided probability"], ["95% CI, upper", "=B8+TINV(0.05,B3-2)*B11", ""]]: a.append(r)
for c in list(a[1]) + list(a[2]): c.font = Font(bold=True)
for i in range(4, 14): a[f"B{i}"].number_format = "0.0000"
wb.save(R / "public/downloads/education-poverty.xlsx")
