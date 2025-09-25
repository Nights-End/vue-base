# MediaPipe Models 本地化

## BlazeFace 人脸检测模型

### 模型文件
- **文件名**: `blaze_face_short_range.tflite`
- **大小**: ~1.5MB
- **用途**: 人脸检测和关键点定位
- **原始URL**: https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite

### 下载方法

#### 方法1: 使用curl下载
```bash
curl -L -o public/mediapipe_models/blaze_face_short_range.tflite \
  "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite"
```

#### 方法2: 使用wget下载
```bash
wget -O public/mediapipe_models/blaze_face_short_range.tflite \
  "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite"
```

#### 方法3: 浏览器直接下载
1. 访问: https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite
2. 保存到: `public/mediapipe_models/blaze_face_short_range.tflite`

### 本地化状态
- ✅ MediaPipe WASM文件已本地化
- 🔴 BlazeFace模型文件需要下载
- 🎯 目标: 完全消除网络依赖

### 使用说明
模型下载完成后，代码会自动使用本地路径：
```javascript
modelAssetPath: '/mediapipe_models/blaze_face_short_range.tflite'
```
