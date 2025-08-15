export const noiseVertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const noiseFragmentShader = `
  uniform float uTime;
  uniform float uHue;
  uniform vec2 uResolution;
  uniform float uIntensity;
  
  varying vec2 vUv;
  varying vec3 vPosition;
  
  // Simplex 2D noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  
  // HSL to RGB conversion
  vec3 hsl2rgb(vec3 c) {
    vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0, 0.0, 1.0);
    return c.z + c.y * (rgb-0.5)*(1.0-abs(2.0*c.z-1.0));
  }
  
  void main() {
    vec2 st = vUv * 2.0 - 1.0;
    st *= uResolution.xy / min(uResolution.x, uResolution.y);
    
    // Create radial gradient
    float dist = length(st);
    
    // Multiple noise layers for complexity
    float noise1 = snoise(st * 3.0 + uTime * 0.2);
    float noise2 = snoise(st * 6.0 - uTime * 0.15) * 0.5;
    float noise3 = snoise(st * 12.0 + uTime * 0.1) * 0.25;
    
    float totalNoise = noise1 + noise2 + noise3;
    
    // Create ring patterns
    float rings = sin(dist * 10.0 - uTime * 2.0 + totalNoise * 2.0) * 0.5 + 0.5;
    rings = pow(rings, 2.0);
    
    // Combine noise and rings
    float pattern = mix(totalNoise * 0.5 + 0.5, rings, 0.6);
    pattern *= uIntensity;
    
    // Color based on pattern and hue
    float hue = uHue + pattern * 0.2 + dist * 0.1;
    vec3 color = hsl2rgb(vec3(hue, 0.7, 0.5 * pattern + 0.2));
    
    // Add glow effect
    color += vec3(pattern * 0.2);
    
    // Fade edges
    float fade = 1.0 - smoothstep(0.5, 2.0, dist);
    color *= fade;
    
    gl_FragColor = vec4(color, 1.0);
  }
`