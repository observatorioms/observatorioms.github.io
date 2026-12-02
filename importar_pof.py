import zipfile,openpyxl,io,json,re,collections,pathlib
import sys; p=pathlib.Path(__file__).resolve().parent; z=zipfile.ZipFile(sys.argv[1]); data={}; meta={}; ufs={}; symbols=collections.Counter()
for f in z.namelist():
 code=re.search(r'UF (\d+)',f)[1]; w=openpyxl.load_workbook(io.BytesIO(z.read(f)),read_only=True,data_only=True)
 for s in w:
  s.reset_dimensions(); rows=list(s.values); a,b,c,d=s.title.split('.'); k=a+'.'+d; title=rows[0][0]; ufs[code]=title.split(' - ')[-2]; table=data.setdefault(k,{}); m=meta.setdefault(k,{'title':title.split(' - ',1)[1].rsplit(' - ',2)[0],'columns':[], 'items':{},'notes':[]}); m['columns']=['Total (R$)','Monetária (R$)','Monetária (%)','Não monetária (R$)','Não monetária (%)'] if k=='1.5' else ['Total','Até R$ 3.036','Mais de 3.036 a 4.554','Mais de 4.554 a 9.108','Mais de 9.108 a 15.180','Mais de 15.180 a 22.770','Mais de 22.770 a 37.950','Mais de 37.950']; stack=[]; seen=collections.Counter()
  for row in rows[8:]:
   if not row or not isinstance(row[0],str): continue
   raw=row[0]; name=raw.strip()
   if name.startswith(('Fonte:','Nota:','(1)')): 
    if name not in m['notes']: m['notes'].append(name)
    continue
   if not any(v is not None for v in row[1:]): continue
   depth=len(raw)-len(raw.lstrip()); stack=[x for x in stack if x[0]<depth]; key=' / '.join([x[1] for x in stack]+[name]); stack.append((depth,name)); seen[key]+=1; key+=f' [{seen[key]}]' if seen[key]>1 else ''; m['items'][key]=name; vals=list(row[1:1+len(m['columns'])]); vals += [None]*(len(m['columns'])-len(vals)); table.setdefault(key,{})[code]=vals
   for v in vals:
    if not isinstance(v,(int,float)): symbols[str(v)]+=1
print(ufs,[(k,len(v)) for k,v in data.items()],symbols)
obj={'name':'POF 2024–2025','ufs':ufs,'tables':meta,'data':data}; (p/'pof-data.js').write_text('window.RESEARCHES = window.RESEARCHES || []; window.RESEARCHES.push('+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+');',encoding='utf8')
