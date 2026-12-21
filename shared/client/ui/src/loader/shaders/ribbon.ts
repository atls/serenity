export const ribbon = `
const float tau = 6.28318530718;
struct Point {
  vec3 position;
  float tint;
  float gain;
};

float fade(float distanceToEdge, float range) {
  return smoothstep(0.,range,distanceToEdge);
}

Point projectRibbon(float u, float v, float twist) {
  float p = tau * time;
  float q = tau * (2.07*u - 2.*time) + .18;
  float drift = tau * (1.19*u - time);
  float roll = 1.08*sin(tau*1.42*u-3.*p+.21*cos(q)) + .52*cos(drift+p);
  float width = 4.32 + 1.05*cos(q-2.*p) + .75*sin(drift+2.*q);
  float curl = roll + .38*v*cos(q+.3) + twist;
  float dy = width*v*sin(curl) + 1.14*sin(2.15*v+drift-2.*p) + .71*sin(3.*v-q);
  float z = width*v*cos(curl);
  float amplitude = .44 + .56*pow(max(0.,sin(u*tau*.5)),.8);
  float center = 5.86*sin(q+.20*sin(drift)) + .98*sin(2.*q+1.2) + 1.2*sin(drift+.6);
  float slope = .55*cos(q);
  float normal = inversesqrt(1.+slope*slope);
  vec2 world = vec2((u-.5)*158.-slope*normal*dy+z*.10, -amplitude*(center+normal*dy));
  vec2 xy = size*.5 + world*(355./(355.-z)) - vec2(0.,.21*z);
  float hue = .48 + .39*sin(drift-.5+1.28*v) + .12*sin(2.*q+v);
  float gain = fade(min(u,1.-u),.113)*fade(min(xy.y,size.y-xy.y),2.8);
  return Point(vec3(xy,z),clamp(hue,0.,1.),gain);
}

float square(float x) { return x*x; }

Point identityRibbon(float u, float v, float side, float jitter) {
  Point point = projectRibbon(u,v,.46*side);
  float wave = tau*(1.76*u-2.*time);
  float envelope = square(sin(tau*u*.5));
  float bloom = .40+.60*envelope;
  float gap = 1.26+1.69*square(cos(wave*.5-.32));
  point.position.y += side*bloom*(gap+1.22*sin(wave+.42*side))+.44*jitter;
  point.position.x += .66*side*cos(wave);
  point.tint = clamp(.49+.20*side+.19*sin(wave+.75*v)+.12*v,0.,1.);
  point.gain *= fade(min(point.position.y,size.y-point.position.y),3.)*(.38+.62*envelope);
  return point;
}
`
