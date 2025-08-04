import glsl from 'vite-plugin-glsl'
export default {
    base: '/threejs-glsl-no2-2/', 
    build: {
      outDir: 'docs',
    },
    plugins: [glsl()]
}
