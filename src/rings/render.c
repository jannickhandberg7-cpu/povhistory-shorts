// render DIR first last rings > rgb24
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define W 1080
#define H 1920
#define BW (W/4)
#define BH (H/4)
#define NM 4000
static int N;
#define NC 43
static const float CX=540,CY=885,R=300,S=5.6f,QD=.021f,PI=3.14159265f;
static float r_[H*W],a_[H*W],k_[H*W],sp_[H*W],buf[H*W][3],bl[2][BH*BW][3],tmp[BH*BW][3];
static float pop[NM],g[NM+1][3],fr[4000][NC]; static unsigned char dig[112*640],out[H*W*3];
static float cl(float x){return x<0?0:x>1?1:x;}
static float wr(float x){x=fmodf(x+PI,2*PI);if(x<0)x+=2*PI;return x-PI;}
static float hs(unsigned x){x^=x>>16;x*=0x7feb352dU;x^=x>>15;x*=0x846ca68bU;x^=x>>16;return (x&0xffffff)/16777216.f;}
static void pal(float x,float*c){static const float P[5][3]={{.03f,.62f,1},{.10f,.20f,1},{.45f,.07f,1},{1,.06f,.55f},{1,.28f,.22f}};
 x-=floorf(x);x*=5;int i=(int)x%5,j=(i+1)%5;float f=x-(int)x;f=f*f*(3-2*f);for(int q=0;q<3;q++)c[q]=P[i][q]+(P[j][q]-P[i][q])*f;}
static void dot(float x,float y,float s,const float*c,float I){int m=(int)(s*3.2f)+1;for(int j=(int)y-m;j<=(int)y+m;j++)if(j>=0&&j<H)for(int i=(int)x-m;i<=(int)x+m;i++)if(i>=0&&i<W){float e=I*expf(-((i-x)*(i-x)+(j-y)*(j-y))/(s*s));for(int q=0;q<3;q++)buf[j*W+i][q]+=c[q]*e;}}
static void box(float(*b)[3],int rad){ for(int p=0;p<3;p++){float k=1.f/(2*rad+1);
 for(int y=0;y<BH;y++)for(int q=0;q<3;q++){float s=0;for(int i=-rad;i<=rad;i++)s+=(i>=0&&i<BW)?b[y*BW+i][q]:0;for(int x=0;x<BW;x++){tmp[y*BW+x][q]=s*k;if(x+rad+1<BW)s+=b[y*BW+x+rad+1][q];if(x-rad>=0)s-=b[y*BW+x-rad][q];}}
 for(int x=0;x<BW;x++)for(int q=0;q<3;q++){float s=0;for(int i=-rad;i<=rad;i++)s+=(i>=0&&i<BH)?tmp[i*BW+x][q]:0;for(int y=0;y<BH;y++){b[y*BW+x][q]=s*k;if(y+rad+1<BH)s+=tmp[(y+rad+1)*BW+x][q];if(y-rad>=0)s-=tmp[(y-rad)*BW+x][q];}}}}
static void rd(const char*d,const char*n,void*p,size_t s){char f[600];snprintf(f,600,"%s/%s",d,n);FILE*h=fopen(f,"rb");if(!h||!fread(p,1,s,h))exit(1);fclose(h);}
int main(int c,char**v){N=atoi(v[4]);int f0=atoi(v[2]),f1=atoi(v[3]);rd(v[1],"rings.bin",g,(N+1)*sizeof g[0]);rd(v[1],"frames.bin",fr,f1*sizeof fr[0]);rd(v[1],"pop.bin",pop,N*sizeof pop[0]);rd(v[1],"digits.bin",dig,sizeof dig);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){int i=y*W+x;float dx=x+.5f-CX,dy=y+.5f-CY,r=sqrtf(dx*dx+dy*dy);r_[i]=r;a_[i]=atan2f(dy,dx);
  k_[i]=r<R?-1+ (r-R)*0:(-S+sqrtf(S*S+4*QD*(r-R)))/(2*QD);sp_[i]=r<R?S:sqrtf(S*S+4*QD*(r-R));}
 for(int F=f0;F<f1;F++){float*f=fr[F],t=f[0],pr=f[1],th=f[2],en=f[3],kk=f[4],age=f[5],ha=f[6],fin=f[7],fade=f[8],ca=f[10];
  float hit=expf(-age*6);
  static float sl[2048];for(int i=0;i<2048;i++){float a=i*2*PI/2048-PI;float s=0;
   s+=.95f*powf(cl(cosf(a-(.25f*t-1.0f))),90);s+=.8f*powf(cl(cosf(a-(.25f*t+2.2f))),70);s+=.28f*powf(cl(cosf(a-(-.2f*t+.7f))),40);s+=.22f*powf(cl(cosf(a-(-.17f*t+4.0f))),50);sl[i]=s;}
  for(int i=0;i<H*W;i++){float*o=buf[i];o[0]=.012f;o[1]=.010f;o[2]=.030f;float r=r_[i],a=a_[i];
   if(r>=R&&pr<N){float nf=k_[i]+pr;int n=(int)nf;if(n<N){float d=wr(a-th-g[n][0]);float gap=cl(fminf(d+g[n][1],g[n][2]-d)*r+.5f);float on=1-gap;
     if(on>0){float sp=sp_[i],w=.52f*sp,ds=fabsf(nf-n-.5f)*sp,line=cl(w*.5f-ds+.5f)*on;float p[3];pal(n/170.f+.012f*hs(n*7+3),p);
      float s=sl[(int)((a+PI)/(2*PI)*2047)];float base=.36f+.55f*en+.22f*kk*en+.10f*(hs(n*13+1)-.5f);
      float near_=expf(-k_[i]/9)*(.35f+1.2f*en);float da=wr(a-ha);float im=(en<.6f?1:.0f)*hit*expf(-da*da*10-k_[i]/14)*2.6f;
      for(int q=0;q<3;q++)o[q]+=line*(p[q]*(base+near_+im)+s*(.55f+.25f*en)*(.55f+.45f*p[q])+.25f*im);
      float rim=expf(-k_[i]*k_[i]/2.2f)*on*(.25f+2.2f*en+im);for(int q=0;q<3;q++)o[q]+=rim*(p[q]+.12f);}}}
   if(fin>0){float x=r-(R-14);float e=0;
     float p[3];pal(a/(2*PI)+.05f*t+.08f*sinf(a*2+t),p);
     if(x>0){float A=250+85*sinf(2*a+.9f*t)+60*sinf(3*a-1.3f*t+1)+40*kk;float gl=expf(-powf(x/(A*.62f),1.7f))*(1.25f+.45f*kk);
      for(int q=0;q<3;q++)o[q]+=fin*p[q]*gl;
      for(int m=0;m<2;m++){float B=m?330+150*sinf(3*a+.8f*t+2)+70*sinf(2*a-t):340+130*sinf(2*a-.7f*t)+90*sinf(5*a+.5f*t)*.6f;B*=.35f+.65f*fin;float u=x/B*34;if(u<34){float D=fabsf(u-floorf(u)-.5f)*B/34;e+=cl(1.3f-D)*(1-u/34)*.75f;}}
      for(int q=0;q<3;q++)o[q]+=fin*e*(.35f+.65f*p[q]);}
     float rr=fabsf(r-(R-36));float l=expf(-rr*rr/9);for(int q=0;q<3;q++)o[q]=(x>-1?o[q]:o[q]*(1-fin*.8f))+fin*l*(1.1f+kk)*(p[q]+.05f);}
  }
  // popped-ring sparks
  int top=(int)pr;for(int n=top-1;n>=0&&n>=top-45;n--){float ag=t-pop[n];if(ag<0||ag>.7f)continue;float p[3];pal(n/170.f,p);
   for(int j=0;j<85;j++){unsigned s=n*977+j*31+5;float al=hs(s)*2*PI-PI,d=wr(al-g[n][0]);if(d>-g[n][1]&&d<g[n][2])continue;float q1=hs(s+100003),q2=hs(s+200003);float life=.25f+.45f*q2;if(ag>life)continue;
    float a=al+th+(q1-.5f)*.25f*ag,rad=R-2-(12+150*q1*q1)*(1-expf(-ag*3.5f));float tw=.55f+.45f*sinf(t*45+j);float I=(1-ag/life)*tw*1.5f;float col[3]={.55f+.45f*p[0],.55f+.45f*p[1],.55f+.45f*p[2]};dot(CX+cosf(a)*rad,CY+sinf(a)*rad,1.1f+.7f*q2,col,I);}}
  // ball
  float p[3];pal(pr/170.f,p);for(int j=15;j>0;j--){float dx=f[11+2*j]-f[11],dy=f[12+2*j]-f[12];if(dx*dx+dy*dy>4)dot(CX+f[11+2*j],CY+f[12+2*j],9-.35f*j,p,.55f*(1-j/16.f));}
  float wh[3]={1,1,1};dot(CX+f[11],CY+f[12],15,p,1.6f+hit);dot(CX+f[11],CY+f[12],8,wh,3.2f);
  // bloom
  for(int y=0;y<BH;y++)for(int x=0;x<BW;x++)for(int q=0;q<3;q++){float s=0;for(int j=0;j<4;j++)for(int i=0;i<4;i++)s+=buf[(y*4+j)*W+x*4+i][q];s/=16;s=s>.28f?s-.28f:0;bl[0][y*BW+x][q]=bl[1][y*BW+x][q]=s>3?3:s;}
  box(bl[0],3);box(bl[1],13);
  char num[8];int ln=snprintf(num,8,"%d",(int)f[9]),adv=53,x0=540-(ln*adv)/2;
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){int i=y*W+x;float fx=(x+.5f)/4-.5f,fy=(y+.5f)/4-.5f;if(fx<0)fx=0;if(fy<0)fy=0;int ix=fx,iy=fy;if(ix>BW-2)ix=BW-2;if(iy>BH-2)iy=BH-2;fx=cl(fx-ix);fy=cl(fy-iy);int b=iy*BW+ix;
   float T=0;if(ca>0&&y>=829&&y<941&&x>=x0&&x<x0+ln*adv){int ci=(x-x0)/adv;T=dig[(y-829)*640+(num[ci]-'0')*64+5+(x-x0)%adv]/255.f*ca;}
   float no=(hs(i*3+F*7919)-.5f);
   for(int q=0;q<3;q++){float o=buf[i][q];for(int z=0;z<2;z++){float m=(bl[z][b][q]*(1-fx)+bl[z][b+1][q]*fx)*(1-fy)+(bl[z][b+BW][q]*(1-fx)+bl[z][b+BW+1][q]*fx)*fy;o+=m*(z?.55f:.5f);}
    o=1-expf(-1.25f*o);o=powf(o,1/1.35f);o=o*(1-T)+T;o*=fade;float w=o*255+.5f+no;out[i*3+q]=w<0?0:w>255?255:w;}}
  fwrite(out,1,sizeof out,stdout);}
}
