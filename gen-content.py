# Rebuilds content.js from the files present in content/video and content/photo.
# Everyday editing: just edit content.js by hand (see the notes at the top of it).
import os,subprocess,json
V='content/video'; Ph='content/photo'
def ratio(slug):
    try:
        w,h=subprocess.check_output(['identify','-format','%w %h',f'{V}/{slug}.jpg']).decode().split(); return round(int(w)/int(h),3)
    except Exception: return 0.5625
def vids(lst):
    return [[s,t,ratio(s)] for s,t in lst if os.path.exists(f'{V}/{s}.mp4')]
def phs(lst):
    return [[s,t] for s,t in lst if os.path.exists(f'{Ph}/{s}.webp')]
C={
 'reel':vids([('dubai-interier-1','Showreel')]),
 'real':vids([('06-trust','Trust'),('07-don-t-scroll',"Don't Scroll"),('08-the-choice','The Choice'),('tatweer-ctrl-1','Tatweer'),('soda-rs-3','Soda RS'),('dubai-interier-trend','Interior Trend'),('dubai-interier-1','Dubai Interior')]),
 'events':vids([('corner-b','Corner B'),('dubai-birthday-1','Dubai Birthday'),('el-magles-el-qawmy','El-Magles El-Qawmy'),('kandil-promo','Kandil Promo'),('n-c-t-u-5','N.C.T.U'),('sorah-event-4','Sorah Event'),('sorah-s-1','Sorah'),('uee-padel','UEE Padel'),('sahel','Sahel'),('vid-20260317-170614-399','Night event')]),
 'ads':vids([('car-1','Car'),('omodo-car-1','Omoda Car'),('elmasa-cafe-2','Almasa Cafe'),('fashion-3s','Fashion'),('lc-waikiki','LC Waikiki'),('athar-media-1','Athar Media'),('dubai-interviwe-2','Dubai Interview'),('3s-dubai-2','Dubai 1'),('3s-dubai-p2','Dubai 2')]),
 'adsPhotos':phs([('dsc09215','Porsche interior'),('dsc09226','Porsche wheel'),('dsc09233','Porsche seat'),('dsc09226-copy','Porsche wheel 2')]),
 'sportsVideos':vids([('1','Golf 1'),('2','Golf 2'),('2-1','Golf 3'),('4','Golf 4'),('5','Golf 5'),('6','Golf 6'),('7','Golf 7'),('8','Golf 8'),('9','Golf 9'),('loukas-patrick','Loukas Patrick')]),
 'sportsPhotos':phs([('dsc00605','Golf'),('dsc00650','Golf'),('sho09149','Golf'),('sho09016','Golf')]),
 'designs':phs([(f'artboard-{i}',f'Design {i}') for i in range(1,8)]),
 'concert':phs([('dsc01375-enhanced-nr','Concert')]+[(n,'Concert') for n in ['sho08417','sho08419','sho08427','sho08428','sho08429','sho08434','sho08444','sho08445','sho08448','sho08449','sho08452']]),
 'orbit':vids([('orbit','Orbit Visuals film')]),
}
hdr='''// ===== YOUR CONTENT: edit this file to add, remove or reorder work =====
// Videos: ["file-name-without-.mp4", "Caption", ratio]  -> files in content/video (also add a same-name .jpg poster)
// Photos: ["file-name-without-.webp", "Caption"]        -> content/photo (plus a small same-name "-t.webp" thumbnail)
// Order here = order on the site. Delete a line to remove an item.
'''
open('content.js','w').write(hdr+'const CONTENT='+json.dumps(C,indent=1,ensure_ascii=False)+';\n')
print({k:len(v) for k,v in C.items()})
