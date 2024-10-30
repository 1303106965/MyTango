// expoProjectCreator.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 创建 Expo 项目
function createExpoProject(name) {
  console.log('Creating Expo project...');
  execSync(`npx create-expo-app@latest ${name} --template blank`, { stdio: 'inherit' });
  return path.join(process.cwd(), name);
}

// 导入文件
function importFilesToExpoProject(basePath, data) {
  for (const [filePath, content] of Object.entries(data)) {
    const fullPath = path.join(basePath, filePath);
    const dir = path.dirname(fullPath);

    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf-8');
    console.log(`File created: ${fullPath}`);
  }
}

// 导出一个接收 fileData 的主函数
function setupExpoProject(fileData, projectName = 'myExpoProject') {
  const expoProjectPath = createExpoProject(projectName);
  console.log(expoProjectPath);
  importFilesToExpoProject(expoProjectPath, fileData);
  console.log(`Expo project ${projectName} is ready with imported files.`);
}

module.exports = { setupExpoProject };
