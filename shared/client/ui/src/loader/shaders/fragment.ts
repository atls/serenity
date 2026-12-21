export const fragment = `#version 300 es
precision highp float;
uniform vec3 deepBlue;
uniform vec3 blue;
uniform vec3 iceBlue;
uniform vec3 depthTint;
uniform vec3 lightGlint;
uniform vec3 darkGlint;
uniform bool dark;
in vec3 falloff;
in vec3 power;
in vec3 pigment;
in vec2 core;
out vec4 result;

void main(){
  vec2 delta=gl_PointCoord-.5;
  vec3 bands=power*exp(dot(delta,delta)*falloff);
  float tint=clamp(pigment.y+.045,0.,1.);
  vec3 ink=tint<.52?mix(deepBlue,blue,tint/.52):mix(blue,iceBlue,(tint-.52)/.48);
  if(dark)ink=mix(ink,depthTint,.23+.28*tint);
  float density=1.-exp(-(bands.x+bands.y+bands.z)*(dark?1.60:1.28));
  float glint=1.-exp(-dot(bands.xy,core)*1.4);
  result=vec4(mix(ink*density,dark?darkGlint:lightGlint,glint),mix(density,1.,glint));
}
`
