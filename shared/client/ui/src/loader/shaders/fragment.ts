export const fragment = `#version 300 es
precision highp float;
uniform mat3 colors;
uniform bool dark;
in vec3 falloff;
in vec3 power;
in vec3 pigment;
in vec2 core;
out vec4 result;

void main(){
  vec2 delta=gl_PointCoord-.5;
  vec3 bands=power*exp(dot(delta,delta)*falloff);
  vec3 density=pigment*(bands.x+bands.y+bands.z);
  density.z=dot(bands.xy,core);
  vec3 rgb=1.-exp(-colors*density);
  float alpha=max(rgb.r,max(rgb.g,rgb.b));
  result=vec4(dark?rgb:alpha-rgb,alpha);
}
`
