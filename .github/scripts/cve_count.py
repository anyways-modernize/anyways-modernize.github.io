"""Reads how many Windows CVEs Microsoft fixed this month and saves it in data/cves.json,
for the chalkboard in the village on Patch Tuesday. Used by the "Patch Tuesday" workflow.

It never fails: without a number the village simply keeps its normal wooden sign.
"""
import datetime as dt
import html.parser
import json
import os
import pathlib
import urllib.request

SOURCE = 'https://api.msrc.microsoft.com/sug/v2.0/en-US/releaseNote/'
SAVED = pathlib.Path('data/cves.json')
MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()


def get(url):
    request = urllib.request.Request(url, headers={'Accept': 'application/json', 'Cache-Control': 'no-cache', 'User-Agent': 'anyways-modernize.com'})
    with urllib.request.urlopen(request, timeout=60) as r:
        return json.loads(r.read().decode('utf-8'))


class Rows(html.parser.HTMLParser):
    """Every table row of the release note, as a list of texts"""
    def __init__(self):
        super().__init__()
        self.rows, self.cell = [], False

    def handle_starttag(self, tag, attrs):
        if tag == 'tr':
            self.rows.append([])
        elif tag in ('td', 'th') and self.rows:
            self.rows[-1].append('')
            self.cell = True

    def handle_endtag(self, tag):
        if tag in ('td', 'th'):
            self.cell = False

    def handle_data(self, data):
        if self.cell:
            self.rows[-1][-1] += data


def windows_count(note):
    parser = Rows()
    parser.feed(note)
    column = None
    for row in parser.rows:
        row = [' '.join(c.split()) for c in row]
        if 'Vulnerabilities Addressed' in row:
            column = row.index('Vulnerabilities Addressed')
        elif column is not None and row and row[0] == 'Windows' and len(row) > column:
            digits = row[column].replace(',', '')
            return int(digits) if digits.isdigit() and 0 < int(digits) < 10000 else None
    return None


def from_microsoft(year, month):
    try:
        count = windows_count(get(f'{SOURCE}{year}-{MONTHS[month - 1]}')['description'])
    except Exception as error:
        print('Microsoft has no number yet:', error)
        return None
    return {'month': f'{year}-{month:02}', 'windows': count} if count else None


def saved_month():
    try:
        return json.loads(SAVED.read_text())['month']
    except Exception:
        return None


def main():
    today = dt.datetime.now(dt.timezone.utc).date()
    second_tuesday = 8 + (1 - dt.date(today.year, today.month, 8).weekday()) % 7
    new = False
    if today.day not in (second_tuesday, second_tuesday + 1) and os.environ.get('ANY_DAY') != 'true':
        print('Not Patch Tuesday')
    elif saved_month() == f'{today.year}-{today.month:02}':
        print('This month is already saved')
    else:
        data = from_microsoft(today.year, today.month)
        print('Microsoft says:', data)
        if data:
            SAVED.write_text(json.dumps(data) + '\n')
            new = True
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as f:
            f.write(f'new={str(new).lower()}\n')


if __name__ == '__main__':
    main()
