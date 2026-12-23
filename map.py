import json
from shapely.geometry import shape
features=json.load(open('geo.json'))['features']
paths=[]
for f in features:
 g=shape(f['geometry']).simplify(.032)
 path=''
 for p in (g.geoms if g.geom_type=='MultiPolygon' else [g]):
  if p.area<.003:continue
  path+='M'+' '.join(f'{(x-94)*20:.1f},{(6.5-y)*20:.1f}' for x,y in p.exterior.coords)+'Z'
 paths.append([f['properties']['state'],path])
print([n for n,p in paths])
open('site/map.js','w').write('const islands='+json.dumps(paths)+';')
