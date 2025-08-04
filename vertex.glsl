uniform float uSize;  
uniform float uTime;

/*
備考：position、color、normalのような一般的な属性は、
ShaderMaterialを使用する際に頂点シェーダーに自動的に含まれます
aScaleのようなカスタム属性を定義してシェーダーに追加する場合は
頂点シェーダー内でこれらのカスタム属性を明示的に宣言する
*/
attribute float aScale;
//フラグメントシェーダーに色情報を渡す
varying vec3 vColor;

void main(){
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);
  
float smallFluctuation = fract(modelPosition.z + uTime * 0.3);
// z軸の位置をずらす
modelPosition.z += smallFluctuation ;
   

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;
  gl_Position = projectedPosition;

  gl_PointSize = uSize * aScale;
  //sizeAttenuationの実装
  gl_PointSize *= (1.0 / - viewPosition.z);
  
  //Color
  vColor = color;
}
