import io,zipfile,requests
from pathlib import Path
name='raflirizkya/indonesian-data-and-analytics-jobs-in-jobstreet'
r=requests.get('https://www.kaggle.com/api/v1/datasets/download/'+name,timeout=75)
r.raise_for_status()
with zipfile.ZipFile(io.BytesIO(r.content)) as z:
 Path('raflirizkya0.csv').write_bytes(z.read('lowongan data dan analytics jobstreet.csv'))
r=requests.get('https://raw.githubusercontent.com/superpikar/indonesia-geojson/master/indonesia.geojson',timeout=60)
r.raise_for_status()
Path('geo.json').write_bytes(r.content)
