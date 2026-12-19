import { particles } from './particles.js'
import { ribbon }    from './ribbon.js'

const mesh = 21 * 142
const threads = mesh + 13 * 439
const folds = threads + 11 * 335
const sparks = folds + 310
export const count = sparks + 14 * 19

export const vertex = `#version 300 es
precision highp float;
uniform float time;
uniform vec2 size;
uniform float scale;
out vec3 falloff;
out vec3 power;
out vec3 pigment;
out vec2 core;

${ribbon}

void emitPoint(Point point,vec3 radius,vec3 intensity,vec2 light) {
  vec2 clip=point.position.xy/size*2.-1.;
  gl_Position=vec4(clip.x,-clip.y,0.,1.);
  vec3 variance=radius*radius;
  float diameter=ceil(6.*max(radius.y,radius.z)*scale);
  gl_PointSize=diameter;
  float area=diameter*diameter/(scale*scale);
  vec3 filtered=variance+vec3(.083333/(scale*scale));
  falloff=-.5*area/filtered;
  power=intensity*point.gain*variance/filtered;
  pigment=vec3(1.-point.tint,point.tint,0.);
  core=light;
}

${particles}

void main(){
  int id=gl_VertexID;
  if(id<${mesh})cloth(id);
  else if(id<${threads})filament(id-${mesh},false);
  else if(id<${folds})filament(id-${threads},true);
  else if(id<${sparks})grain(id-${folds});
  else tracer(id-${sparks});
}
`
