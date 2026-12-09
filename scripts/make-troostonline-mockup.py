# Builds the TroostOnline opening mockup (two browser windows on light blue) from the Light a Star screens.
# Run: python3 scripts/make-troostonline-mockup.py
from PIL import Image, ImageDraw, ImageFilter
S=2  # supersample
W,H=2400*S,1500*S
A='/home/claude/ux-portfolio/src/assets/projects/troostonline/design/'
bg=Image.new('RGB',(W,H),(207,222,236))  # light blue, requested by Keira (outside the site palette, mockup only)
def window(img, width):
    w=width; scale=w/img.width; h=int(img.height*scale); bar=int(w*0.035)
    r=int(w*0.012)
    win=Image.new('RGBA',(w,h+bar),(0,0,0,0)); d=ImageDraw.Draw(win)
    d.rounded_rectangle((0,0,w-1,h+bar-1),r,fill=(250,247,242,255))
    for i,c in enumerate([(220,205,200),(225,215,205),(215,210,200)]):
        cx=bar*0.7+i*bar*0.55; cy=bar/2; rr=bar*0.16
        d.ellipse((cx-rr,cy-rr,cx+rr,cy+rr),fill=c+(255,))
    shot=img.resize((w,h),Image.LANCZOS).convert('RGBA')
    mask=Image.new('L',(w,h),0); ImageDraw.Draw(mask).rounded_rectangle((0,-r,w-1,h-1),r,fill=255)
    win.paste(shot,(0,bar),mask)
    return win
def shadow(win, blur, alpha):
    a=win.split()[3].point(lambda v: alpha if v>0 else 0)
    sh=Image.new('RGBA',win.size,(35,27,30,0)); sh.putalpha(a)
    pad=blur*3; big=Image.new('RGBA',(win.width+2*pad,win.height+2*pad),(0,0,0,0)); big.paste(sh,(pad,pad))
    return big.filter(ImageFilter.GaussianBlur(blur)),pad
back=window(Image.open(A+'light-a-star-01-crop.webp').convert('RGB'), int(W*0.46))
front=window(Image.open(A+'light-a-star-03-crop.webp').convert('RGB'), int(W*0.46))
for win,(x,y) in [(back,(int(W*0.07)+187*S//2*2//2,int(H*0.09))),(front,(int(W*0.07)+int(W*0.46*0.70)+187,int(H*0.30)))]:
    sh,pad=shadow(win,int(40*S),70); bg.paste(sh,(x-pad,y-pad+int(30*S)),sh)
    bg.paste(win,(x,y),win)
out=bg.resize((W//S,H//S),Image.LANCZOS)
out.save(A+'light-a-star-mockup.webp','WEBP',quality=88,method=6)
out.resize((1200,750)).save('/tmp/mock.png')
print(out.size, front.size, back.size)
