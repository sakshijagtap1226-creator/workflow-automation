import os
import pandas as pd

from reportlab.platypus import (
    SimpleDocTemplate,
    Table,
    TableStyle,
)

from reportlab.lib import colors


# ==========================================
# Generate CSV Report
# ==========================================
def generate_csv(records, filename):

    if not os.path.exists("reports"):
        os.makedirs("reports")

    filepath = f"reports/{filename}.csv"

    data = []

    for record in records:
        data.append(record.__dict__)

    for row in data:
        row.pop("_sa_instance_state", None)

    df = pd.DataFrame(data)

    df.to_csv(filepath, index=False)

    return filepath


# ==========================================
# Generate PDF Report
# ==========================================
def generate_pdf(records, filename):

    if not os.path.exists("reports"):
        os.makedirs("reports")

    filepath = f"reports/{filename}.pdf"

    pdf = SimpleDocTemplate(filepath)

    table_data = []

    if len(records) == 0:
        table_data.append(["No Data Available"])

    else:

        headers = list(records[0].__dict__.keys())
        headers.remove("_sa_instance_state")

        table_data.append(headers)

        for record in records:

            row = []

            for key in headers:
                row.append(str(getattr(record, key)))

            table_data.append(row)

    table = Table(table_data)

    table.setStyle(

        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.grey),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("GRID", (0, 0), (-1, -1), 1, colors.black),
                ("BACKGROUND", (0, 1), (-1, -1), colors.beige),
                ("ALIGN", (0, 0), (-1, -1), "CENTER"),
            ]
        )

    )

    pdf.build([table])

    return filepath