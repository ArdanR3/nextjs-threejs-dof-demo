import { Pass } from 'three/examples/jsm/postprocessing/Pass';
import { ShaderMaterial, UniformsUtils, WebGLRenderTarget, LinearFilter, RGBAFormat } from 'three';

interface DofPassOptions {
  focusDistance: number; // distance from camera where focus is sharp
  focusRange: number;    // how far from focusDistance the blur starts
  blurAmount: number;    // strength of blur (0‑1)
}

export default class DofPass extends Pass {
  private material: ShaderMaterial;
  private renderTarget: WebGLRenderTarget;

  constructor(options: DofPassOptions) {
    super();
    const { focusDistance, focusRange, blurAmount } = options;

    this.material = new ShaderMaterial({
      uniforms: UniformsUtils.merge([
        {
          tDiffuse: { value: null },
          tDepth: { value: null },
          focusDistance: { value: focusDistance },
          focusRange: { value: focusRange },
          blurAmount: { value: blurAmount }
        }
      ]),
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform sampler2D tDepth;
        uniform float focusDistance;
        uniform float focusRange;
        uniform float blurAmount;

        float getDepth(vec2 uv) {
          return texture2D(tDepth, uv).r;
        }

        void main() {
          float depth = getDepth(vUv);
          float blurFactor = smoothstep(focusDistance - focusRange, focusDistance + focusRange, depth);
          blurFactor = clamp(blurFactor * blurAmount, 0.0, 1.0);

          // simple 9‑tap blur
          vec4 color = vec4(0.0);
          float total = 0.0;
          for (int x = -1; x <= 1; x++) {
            for (int y = -1; y <= 1; y++) {
              vec2 offset = vec2(float(x), float(y)) * 0.001 * blurFactor;
              vec4 sample = texture2D(tDiffuse, vUv + offset);
              color += sample;
              total += 1.0;
            }
          }
          gl_FragColor = color / total;
        }
      `
    });

    this.renderTarget = new WebGLRenderTarget(1, 1, {
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      format: RGBAFormat
    });
    this.needsSwap = true;
  }

  render(renderer, writeBuffer, readBuffer) {
    this.material.uniforms['tDiffuse'].value = readBuffer.texture;
    this.material.uniforms['tDepth'].value = readBuffer.depthTexture;

    renderer.setRenderTarget(this.renderTarget);
    renderer.clear();
    renderer.renderScreenSpaceQuad(this.material);

    if (this.renderToScreen) {
      renderer.setRenderTarget(null);
      renderer.renderScreenSpaceQuad(this.material);
    } else {
      renderer.setRenderTarget(writeBuffer);
      renderer.renderScreenSpaceQuad(this.material);
    }
  }
}
