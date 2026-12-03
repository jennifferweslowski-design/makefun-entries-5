import os,json,urllib.request as U
SQ=[];NB=[];JP=[];PB=[];PW=[];PK=[]
ADV=(7,5,9,15,24,38,60,0)
for i in range(32):
 r,k=divmod(i,4);f=2*k+(r&1)
 SQ.append(chr(97+f)+str(r+1))
 nb=[];jp=[]
 for dr,df in ((1,1),(1,-1),(-1,1),(-1,-1)):
  a,c=r+dr,f+df
  nb.append(a*4+c//2 if 0<=a<8 and 0<=c<8 else -1)
  a,c=r+2*dr,f+2*df
  jp.append(a*4+c//2 if 0<=a<8 and 0<=c<8 else -1)
 NB.append(nb);JP.append(jp)
 cen=6*(2<=f<=5)*(2<=r<=5);edge=3*(f%7==0)
 PB.append(100+ADV[r]+cen+edge)
 PW.append(100+ADV[7-r]+cen+edge)
 PK.append(265+(min(f,7-f)+min(r,7-r))*4)
PT={1:PB,2:PK,-1:[-x for x in PW],-2:[-x for x in PK]}
def ev(b):
 s=md=n=0
 for i,p in enumerate(b):
  if p:s+=PT[p][i];md+=100*p if abs(p)==1 else 265*p//2;n+=1
 return s+md*(24-n)//96
def dirs(p,s):
 return range(4) if p*p==4 else (0,1) if s>0 else (2,3)
def caps(b,i,p,s,path,out):
 n0=len(out)
 for d in dirs(p,s):
  m=NB[i][d];t=JP[i][d]
  if m>=0 and t>=0 and b[t]==0 and b[m]*s<0:
   cap=b[m];b[i]=0;b[m]=0
   if p*p==1 and t//4==(7 if s>0 else 0):
    b[t]=2*s;out.append(path+(t,));b[t]=0
   else:
    b[t]=p;caps(b,t,p,s,path+(t,),out);b[t]=0
   b[i]=p;b[m]=cap
 if len(out)==n0 and len(path)>1:out.append(path)
def moves(b,s):
 out=[]
 for i,p in enumerate(b):
  if p*s>0:caps(b,i,p,s,(i,),out)
 if out:return out,True
 for i,p in enumerate(b):
  if p*s>0:out+=[(i,NB[i][d]) for d in dirs(p,s) if NB[i][d]>=0 and b[NB[i][d]]==0]
 return out,False
def apply(b,m,s):
 nb=b[:];p=nb[m[0]];nb[m[0]]=0;cap=False
 for a,c in zip(m,m[1:]):
  if abs(c-a)>5:nb[(a+c)//2+((a>>2)&1)]=0;cap=True
 if p*p==1 and m[-1]//4==(7 if s>0 else 0):p=2*s
 nb[m[-1]]=p
 return nb,cap
def order(b,ms,ttm):
 def sc(m):
  v=HI[m[0]][m[-1]]+(10**8 if m==ttm else 0)
  for a,c in zip(m,m[1:]):
   if abs(c-a)>5:v+=10**6*(1+abs(b[(a+c)//2+((a>>2)&1)]))
  return v
 ms.sort(key=sc,reverse=True)
TT={};ND=TM=BG=0;HI=[[0]*32 for _ in range(32)]
class Abort(Exception):pass
def search(b,s,dp,al,be,ply,nc):
 global ND;ND+=1
 if ND>BG:raise Abort
 if nc>=40:return 0
 ms,ic=moves(b,s)
 if not ms:return -100000+ply
 if dp<=0 and not ic:return s*ev(b)
 key=ttm=None
 if dp>0:
  key=(bytes(x+2 for x in b),s,nc if nc>26 else 0)
  e=TT.get(key)
  if e:
   ttm=e[3]
   if e[0]>=dp:
    if e[1]==0:return e[2]
    if e[1]==1:al=max(al,e[2])
    else:be=min(be,e[2])
    if al>=be:return e[2]
 order(b,ms,ttm)
 best=-10**6;bm=ms[0];a0=al
 for j,m in enumerate(ms):
  nb,cap=apply(b,m,s)
  nd=dp-1;nn=0 if cap else nc+1
  if j and al+1<be:
   v=-search(nb,-s,nd,-al-1,-al,ply+1,nn)
   if al<v<be:v=-search(nb,-s,nd,-be,-al,ply+1,nn)
  else:v=-search(nb,-s,nd,-be,-al,ply+1,nn)
  if v>best:best,bm=v,m
  if v>al:al=v
  if al>=be:
   if not ic:HI[m[0]][m[-1]]+=(dp+4)*(dp+4)
   break
 if key and abs(best)<90000:
  TT[key]=(dp,0 if a0<best<be else 1 if best>=be else 2,best,bm)
 return best
def choose(b,s,nc,ply=0):
 global ND,BG,TM
 ms,ic=moves(b,s)
 if len(ms)==1:return ms[0]
 TM+=1
 n=32-b.count(0)
 BG=(24,20,16)[(n<=16)+(n<=8)]*1000
 if len(ms)<3:BG=min(BG,9000)
 if ply>48:BG//=2
 if ply>88:BG//=2
 if TM>450:BG=BG*3//4
 if TM>800:BG//=2
 if len(TT)>350000:TT.clear()
 ND=0;best=ms[0]
 for dp in range(1,26):
  al=bv=-10**6;bm=best
  try:
   for m in ms:
    nb,cap=apply(b,m,s)
    v=-search(nb,-s,dp-1,-10**6,-al,1,0 if cap else nc+1)
    if v>bv:bv,bm=v,m
    if v>al:al=v
  except Abort:break
  best=bm;ms.remove(bm);ms.insert(0,bm)
  if abs(bv)>90000:break
 return best
def post(path,obj):
 with U.urlopen(U.Request(os.environ["MAKEFUN_ENV_URL"]+path,data=json.dumps(obj).encode())) as r:return json.load(r)
CM={".":0,"b":1,"B":2,"w":-1,"W":-2}
def main():
 st=post("/game",{})
 while st["status"]!="done":
  if st["status"]=="your_move":
   pos=st["position"].split()
   b=[CM[c] for c in pos[0]]
   s=1 if pos[1]=="b" else -1
   try:mv="".join(SQ[i] for i in choose(b,s,int(pos[2]),st["plies"]))
   except Exception:mv=st["legal_moves"][0]
   if mv not in st["legal_moves"]:mv=st["legal_moves"][0]
   try:st=post("/move",{"game":st["game"],"move":mv})
   except Exception:st=post("/game",{})
  else:st=post("/game",{})
if __name__=="__main__":main()
