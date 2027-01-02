# picture + song. The song must have no singing in it, because the video says "This video has no voice".
# python3 sound.py <frames folder> <song.wav> <out with song> <out silent>
import subprocess,sys,json
fr,song,out,mute=sys.argv[1:5];D=json.load(open('timeline.json'))['dur'];A,L=16.03,7.974   # 16.03-24.00 is only instruments, 4 bars
part=out+'.part.wav'
subprocess.run(['ffmpeg','-v','error','-y','-ss',str(A),'-t',str(L),'-i',song,'-ar','48000','-af',f'afade=t=in:d=0.008,afade=t=out:st={L-.008}:d=0.008',part],check=True)
g=f"[1:a][2:a]concat=n=2:v=0:a=1,atrim=0:{D},loudnorm=I=-18:TP=-2:LRA=11,aresample=48000[x]"
v=['-framerate','30','-i',fr+'/%05d.jpg'];c=['-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(D)]
subprocess.run(['ffmpeg','-v','error','-y',*v,'-i',part,'-i',part,'-filter_complex',g,'-map','0:v','-map','[x]',*c,out],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',out,'-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-shortest','-movflags','+faststart',mute],check=True)
import os;os.remove(part)
