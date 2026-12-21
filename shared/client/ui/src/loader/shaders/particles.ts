export const samples = 4700
export const columns = 439
export const rows = 20
export const particles = `
float randomValue(int index) {
  uint n=uint(index+481);
  n=(n ^ (n >> 16u))*0x7feb352du;
  n=(n ^ (n >> 15u))*0x846ca68bu;
  return float(n ^ (n >> 16u))/4294967296.;
}

void cloth(int id) {
  int seed=id*6;
  float side=id<${samples}?-1.:1.;
  float phase=randomValue(seed+1);
  float angle=tau*(time*float(1+id%3)+phase);
  float u=fract(randomValue(seed)+time*float(id%4==0?2:1)+.012*sin(tau*(phase+time)));
  float v=1.54*(randomValue(seed+5)-.5)+.14*sin(angle+u*tau*2.);
  float drift=randomValue(seed+4)-.5;
  Point point=identityRibbon(u,v,side,drift);
  point.position.y+=(id%5==0?4.7:1.3)*drift*(.48+square(cos(angle+u*tau)));
  point.gain*=fade(min(point.position.y,size.y-point.position.y),3.);
  float near=clamp(.50+point.position.z/12.,0.,1.);
  float radius=.075+.049*randomValue(seed+2)+.036*near;
  float power=(.095+.68*square(randomValue(seed+3)))*(.53+.42*near);
  emitPoint(point,vec3(radius,id%5==0?.44:radius,0.),vec3(power,id%5==0?.038*power:0.,0.),vec2(0.));
}

void filament(int id) {
  int columns=${columns};
  int row=(id/columns)/2;
  float side=(id/columns)%2==0?-1.:1.;
  float u=float(id%columns+1)/float(columns+1);
  float v=float(row)/${(rows - 1) / 2}-1.;
  Point point=identityRibbon(u,v,side,0.);
  float intensity=.58+.42*square(cos(tau*(1.31*u-time)+.7*v));
  float edge=row==5||row==13?.50:0.;
  emitPoint(point,vec3(.218,.154,row%4==0?1.05:.218),
    intensity*vec3(.011+.113*exp(-square((v-.23)/.33)),edge,row%4==0?.006:0.),vec2(0.));
}

void grain(int id) {
  int seed=${samples * 2 * 6}+id*6;
  float orbit=randomValue(seed+1);
  float u=fract(randomValue(seed)+float(1+id%2)*time+.014*sin(tau*(orbit+2.*time)));
  float spin=tau*(orbit+time*float(1+id%3));
  Point point=identityRibbon(u,2.*randomValue(seed+4)-1.,id%2==0?-1.:1.,0.);
  point.position.y+=((randomValue(seed+2)-.5)*14.+2.6*cos(spin))*(.84+.16*sin(spin));
  point.position.x+=1.3*sin(spin);
  point.gain*=fade(min(point.position.y,size.y-point.position.y),4.);
  float power=(.28+1.42*square(randomValue(seed+5)))*(.75+.25*cos(spin));
  float radius=.072+.108*randomValue(seed+3);
  emitPoint(point,vec3(radius),vec3(power,0.,0.),vec2(.17,0.));
}

void tracer(int id) {
  float u=float(id)/460.;
  Point point=projectRibbon(u,.13,.3);
  float light=square(cos(tau*(1.12*u-time)-.3));
  point.gain*=fade(min(u-.04,.96-u),.28);
  emitPoint(point,vec3(.26,.72,0.),light*vec3(.13,.029,0.),vec2(1.42,1.2));
}
`
