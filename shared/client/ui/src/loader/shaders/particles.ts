export const particles = `
float randomValue(int index) {
  uint n=uint(index+481);
  n=(n ^ (n >> 16u))*0x7feb352du;
  n=(n ^ (n >> 15u))*0x846ca68bu;
  return float(n ^ (n >> 16u))/4294967296.;
}

void cloth(int id) {
  float row=float(id/142);
  float v=(row-10.)*.1;
  float u=fract((float(id%142)+time*(42.+row)+1.8*v)/142.);
  u+=.009*sin(tau*(2.*u-time)+.9*v)*sin(tau*u*.5);
  Point point=projectRibbon(u,v,0.);
  float front=clamp((point.position.z+6.)/12.,0.,1.);
  emitPoint(point,vec3(.134+.049*(1.-front),.45,0.),vec3(.36+.56*front,.014+.014*front,0.),vec2(0.));
}

void filament(int id, bool fold) {
  int columns=fold?335:439;
  int row=id/columns;
  float u=float(id%columns+1)/float(columns+1);
  float v=float(row)/(fold?5.:6.)-1.;
  Point point=projectRibbon(u,v,fold?1.08:0.);
  if(fold){
    point.tint=.16+.62*point.tint;
    float power=row==0||row==10?.20:.033;
    emitPoint(point,vec3(.155,.63,0.),vec3(power,.09*power,0.),vec2(0.));
  } else {
    float edge=row==0||row==12?.47:(row==6?.21:.045);
    float intensity=.83+.23*cos(tau*(2.*u-4.*time)+v);
    float glow=row%4==0?.009:0.;
    emitPoint(point,vec3(.155,.60,glow>0.?1.42:0.),intensity*vec3(edge,.116*edge,glow),vec2(0.));
  }
}

void grain(int id) {
  int seed=id*5;
  float orbit=randomValue(seed+1);
  float bright=randomValue(seed+4);
  float cycles=id%8==0?3.:(id%5==0?1.:2.);
  float u=fract(randomValue(seed)+cycles*time+.019*sin(tau*(orbit+2.*time)));
  float spin=tau*(orbit+time*float(1+id%3))+.74*sin(tau*(u*1.7-time));
  Point point=projectRibbon(u,.95*sin(spin),.46*cos(spin));
  float rise=sin(spin+.2);
  float lift=randomValue(seed+3)*(1.8+5.4*rise*rise);
  point.position+=lift*vec3(.24*cos(spin),-.95*sin(spin+.5),cos(spin));
  point.gain*=fade(min(point.position.y,size.y-point.position.y),3.);
  float front=clamp((point.position.z+7.)/14.,0.,1.);
  float sparkle=.5+.5*cos(tau*(time*float(2+id%4)+orbit));
  float power=(.18+1.97*bright*bright)*(.52+.92*front)*(.72+.43*sparkle);
  float radius=.106+.143*randomValue(seed+2)+.18*front*bright;
  if(id%16==0){radius*=1.8;power*=.28;}
  point.tint=.84*point.tint+.16*orbit;
  emitPoint(point,vec3(radius,radius*2.7,0.),power*vec3(1.,.095,0.),vec2(.47,.24));
}

void tracer(int id) {
  int lane=id/19;
  int seed=1550+lane*2;
  float offset=randomValue(seed+1);
  float x=randomValue(seed)+(lane%3==0?3.:2.)*time+.016*sin(tau*(time+offset));
  float tail=float(id%19);
  float u=fract(x-.00225*tail);
  float v=.84*sin(tau*(offset+1.37*u+time));
  Point point=projectRibbon(u,v,.25);
  float f=exp(-tail*.18);
  emitPoint(point,vec3(.145+.22*f,.85,0.),f*vec3(1.9,.16,0.),vec2(.66,.15));
}
`
