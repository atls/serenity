import { particles } from './particles.js'
import { columns }   from './particles.js'
import { rows }      from './particles.js'
import { samples }   from './particles.js'
import { ribbon }    from './ribbon.js'

const mesh = 2 * samples
const threads = mesh + 2 * rows * columns
const sparks = threads + 665
export const count = sparks + 460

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
  float diameter=ceil(6.*max(radius.x,max(radius.y,radius.z))*scale);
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
  else if(id<${threads})filament(id-${mesh});
  else if(id<${sparks})grain(id-${threads});
  else tracer(id-${sparks});
}
`
