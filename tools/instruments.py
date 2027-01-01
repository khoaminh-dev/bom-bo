from pathlib import Path
import struct
def chunks(b):
 i=0
 while i+8<=len(b):
  tag,n=struct.unpack_from('<4sI',b,i)
  v=b[i+8:i+8+n]
  if tag in (b'LIST',b'RIFF'): tag,v=v[:4],v[4:]
  yield tag.decode('ascii'),v
  i+=8+n+n%2
def sub(v,k):return dict(chunks(v))[k]
def info(v):return sub(sub(v,'INFO'),'INAM').strip(b'\0').decode('ascii','replace')
bank=dict(chunks(Path('C:/Windows/System32/drivers/gm.dls').read_bytes()[12:]))
waves=[w for k,w in chunks(bank['wvpl'])]
instruments={}
for k,v in chunks(bank['lins']):
 count,bankid,program=struct.unpack_from('<III',sub(v,'insh'))
 if bankid==0:instruments[program]=v
