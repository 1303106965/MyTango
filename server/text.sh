#!/bin/bash

# 设置项目路径
PROJECT_PATH="/path/to/your/RNProject"
APK_PATH="$PROJECT_PATH/android/app/build/outputs/apk/release/app-release.apk"

# 设置 Minio 信息
MINIO_URL="http://your-minio-server:9000"
MINIO_BUCKET="your-bucket-name"
MINIO_ACCESS_KEY="your-access-key"
MINIO_SECRET_KEY="your-secret-key"
MINIO_OBJECT_NAME="app-release.apk"

# 1. 使用 ./gradlew assembleRelease 打包 APK
cd $PROJECT_PATH

echo "开始打包 APK..."
./gradlew assembleRelease

if [ $? -ne 0 ]; then
  echo "打包失败，请检查错误信息！"
  exit 1
fi

echo "APK 打包成功！"

# 2. 上传 APK 到 Minio
echo "上传 APK 到 Minio..."

# 使用 Minio CLI 工具上传
mc alias set myminio $MINIO_URL $MINIO_ACCESS_KEY $MINIO_SECRET_KEY
mc cp $APK_PATH myminio/$MINIO_BUCKET/$MINIO_OBJECT_NAME

if [ $? -eq 0 ]; then
  echo "APK 上传成功！"
else
  echo "APK 上传失败，请检查错误信息！"
  exit 1
fi
