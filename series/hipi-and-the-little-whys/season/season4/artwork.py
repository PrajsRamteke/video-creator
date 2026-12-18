from pathlib import Path
from zipfile import ZipFile
root=Path('../../output/season-4')
with ZipFile(root/'Season 4 Artwork.zip','w') as z:
 for n in range(1,11):
  ep=f'{n:02}'
  title=Path(ep+'.txt').read_text().split('|')[0]
  for name,group in [('thumbnail.jpg','Thumbnails'),('poster.jpg','Posters'),('thumbnail.png','Original PNGs')]:
   z.write(root/('ep'+ep)/name,group+'/'+ep+' - '+title+Path(name).suffix)
 for gallery in ('Posters.jpg','Thumbnails.jpg'): z.write(root/gallery,gallery)
with ZipFile(root/'Season 4 Artwork.zip') as z:
 assert len(z.namelist())==32 and z.testzip() is None
