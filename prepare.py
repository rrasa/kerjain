import json,re,sys
import numpy as np,pandas as pd
from catboost import CatBoostRegressor
from sklearn.model_selection import GroupKFold
d=pd.read_csv('raflirizkya0.csv').fillna('')
def group(t):
 for pattern,name in [('engineer|developer|architect|administrator|programmer','Data Engineering'),('scientist|science|machine learning|artificial intelligence|\\bai\\b','Data Science & AI'),('business intelligence|\\bbi\\b|visuali|dashboard','Business Intelligence'),('business|bisnis|process','Business Analyst'),('system|sistem|it analyst','System Analyst'),('data|analytic|analitik','Data Analyst')]:
  if re.search(pattern,t.lower()):return name
 return 'Analisis lainnya'
def norm(s):return ' '.join(s.split())
jobs=[]
for v in d.itertuples():
 jobs.append([norm(v.posisi),norm(v.perusahaan),v.kota or '',v.provinsi or 'Tanpa provinsi',group(v.posisi),v.level.replace(' Level','') or 'Tidak disebut',int(v.gaji or 0),[i.strip() for i in v.tools.split(',') if i.strip() and 'tidak ada' not in i.lower()],int(v.pengalaman) if v.pengalaman!='' else None])
sample=[r for r in jobs if r[6]]
def features(r):return [r[4],r[5],r[3],len(r[7])]
X=pd.DataFrame([features(r) for r in sample])
y=np.array([r[6]/1e6 for r in sample])
def model(x,y):return CatBoostRegressor(iterations=95,depth=3,learning_rate=.055,l2_leaf_reg=4,loss_function='MAE',random_seed=9,thread_count=3,verbose=False,allow_writing_files=False).fit(x,y,cat_features=[0,1,2])
pred=y.copy();base=y.copy()
for tr,te in GroupKFold(5).split(X,y,[r[1] for r in sample]):
 pred[te]=model(X.iloc[tr],y[tr]).predict(X.iloc[te]);base[te]=np.median(y[tr])
mae=float(np.mean(abs(y-pred)));baseline=float(np.mean(abs(y-base)))
roles=sorted(set(r[4] for r in jobs))
levels=['Entry','Mid','Senior','Tidak disebut']
provs=sorted(set(r[3] for r in jobs))
from itertools import product
cases=list(product(roles,levels,provs))
params=pd.DataFrame([[a,b,c,int(np.median([len(r[7]) for r in jobs if r[4]==a]))] for a,b,c in cases])
pred=model(X,y).predict(params)
out={'jobs':jobs,'mae':round(mae,2),'baseline':round(baseline,2),'pred':{'|'.join(k):round(v,2) for k,v in zip(cases,pred)}}
print(mae,baseline,roles,provs)
open('site/jobs.js','w',encoding='utf8').write('const DB='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';')
