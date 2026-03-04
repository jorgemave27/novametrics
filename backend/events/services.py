from django.utils.dateparse import parse_datetime, parse_date

def parse_date_range(date_from: str | None, date_to: str | None):
    """
    Acepta YYYY-MM-DD o ISO datetime.
    Retorna (start, end) como objetos date/datetime parseados (o None).
    """
    start = None
    end = None
    if date_from:
        start = parse_datetime(date_from) or parse_date(date_from)
    if date_to:
        end = parse_datetime(date_to) or parse_date(date_to)
    return start, end
