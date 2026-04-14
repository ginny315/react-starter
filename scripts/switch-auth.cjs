#!/usr/bin/env node

/**
 * 登录配置切换脚本
 * 使用方法: node scripts/switch-auth.cjs [mock|logto]
 */

const fs = require('fs');
const path = require('path');

// 配置文件路径
const CONFIG_FILE = path.join(__dirname, '../src/config/auth-config.ts');

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

// 读取配置文件
function readConfig() {
  try {
    const content = fs.readFileSync(CONFIG_FILE, 'utf8');
    return content;
  } catch (error) {
    console.error(`${colors.red}无法读取配置文件:${colors.reset}`, error.message);
    process.exit(1);
  }
}

// 写入配置文件
function writeConfig(content) {
  try {
    fs.writeFileSync(CONFIG_FILE, content, 'utf8');
    console.log(`${colors.green}✅ 配置文件已更新${colors.reset}`);
  } catch (error) {
    console.error(`${colors.red}无法写入配置文件:${colors.reset}`, error.message);
    process.exit(1);
  }
}

// 切换到 Mock 登录
function switchToMock() {
  console.log(`${colors.blue}正在切换到 Mock 登录...${colors.reset}`);

  let content = readConfig();

  // 替换认证类型
  content = content.replace(
    /type:\s*AuthType\.LOGTO/,
    'type: AuthType.MOCK'
  );

  writeConfig(content);

  console.log(`\n${colors.green}✨ 已切换到 Mock 登录模式${colors.reset}`);
  console.log(`\n${colors.yellow}演示账户:${colors.reset}`);
  console.log(`  管理员: ${colors.green}admin${colors.reset} / ${colors.green}123456${colors.reset}`);
  console.log(`  普通用户: ${colors.green}user${colors.reset} / ${colors.green}123456${colors.reset}`);
  console.log(`\n${colors.blue}🚀 重启开发服务器以应用更改:${colors.reset}`);
  console.log(`  ${colors.yellow}npm run dev${colors.reset}`);
}

// 切换到 Logto 登录
function switchToLogto() {
  console.log(`${colors.blue}正在切换到 Logto 登录...${colors.reset}`);

  let content = readConfig();

  // 替换认证类型
  content = content.replace(
    /type:\s*AuthType\.MOCK/,
    'type: AuthType.LOGTO'
  );

  writeConfig(content);

  console.log(`\n${colors.green}✨ 已切换到 Logto 登录模式${colors.reset}`);
  console.log(`\n${colors.yellow}📋 后续步骤:${colors.reset}`);
  console.log(`  1. ${colors.blue}安装 Logto SDK:${colors.reset}`);
  console.log(`     ${colors.yellow}npm install @logto/react${colors.reset}`);
  console.log(`  2. ${colors.blue}配置 Logto 参数:${colors.reset}`);
  console.log(`     编辑 ${colors.green}src/config/auth-config.ts${colors.reset}`);
  console.log(`  3. ${colors.blue}添加回调页面:${colors.reset}`);
  console.log(`     查看 ${colors.green}AUTH_CONFIG_GUIDE.md${colors.reset}`);
  console.log(`  4. ${colors.blue}重启开发服务器:${colors.reset}`);
  console.log(`     ${colors.yellow}npm run dev${colors.reset}`);
}

// 显示当前配置
function showCurrentConfig() {
  const content = readConfig();

  const isMock = content.includes('type: AuthType.MOCK');
  const isLogto = content.includes('type: AuthType.LOGTO');

  console.log(`\n${colors.blue}📊 当前登录配置:${colors.reset}\n`);

  if (isMock) {
    console.log(`  ${colors.green}✅${colors.reset} 当前模式: ${colors.green}Mock 登录${colors.reset}`);
    console.log(`  ${colors.blue}ℹ️${colors.reset} 说明: 适用于开发和测试`);
  } else if (isLogto) {
    console.log(`  ${colors.green}✅${colors.reset} 当前模式: ${colors.green}Logto 登录${colors.reset}`);
    console.log(`  ${colors.blue}ℹ️${colors.reset} 说明: 适用于生产环境`);
  } else {
    console.log(`  ${colors.red}❌${colors.reset} 无法确定当前配置`);
  }

  console.log(`\n${colors.blue}📁 配置文件:${colors.reset} ${colors.green}src/config/auth-config.ts${colors.reset}`);
  console.log(`\n${colors.blue}🔗 相关文档:${colors.reset}`);
  console.log(`  - ${colors.green}AUTH_CONFIG_GUIDE.md${colors.reset} - 详细配置指南`);
  console.log(`  - ${colors.green}AUTH_COMPARISON.md${colors.reset} - 登录方式对比`);
}

// 显示帮助信息
function showHelp() {
  console.log(`\n${colors.blue}登录配置切换工具${colors.reset}\n`);
  console.log(`${colors.yellow}用法:${colors.reset} node scripts/switch-auth.cjs [选项]\n`);
  console.log(`${colors.yellow}选项:${colors.reset}`);
  console.log(`  ${colors.green}mock${colors.reset}     切换到 Mock 登录`);
  console.log(`  ${colors.green}logto${colors.reset}    切换到 Logto 登录`);
  console.log(`  ${colors.green}status${colors.reset}   显示当前配置`);
  console.log(`  ${colors.green}help${colors.reset}     显示此帮助信息\n`);
  console.log(`${colors.yellow}示例:${colors.reset}`);
  console.log(`  ${colors.blue}node scripts/switch-auth.cjs mock${colors.reset}      # 切换到 Mock 登录`);
  console.log(`  ${colors.blue}node scripts/switch-auth.cjs logto${colors.reset}     # 切换到 Logto 登录`);
  console.log(`  ${colors.blue}node scripts/switch-auth.cjs status${colors.reset}    # 查看当前配置\n`);
}

// 主函数
function main() {
  const command = process.argv[2];

  switch (command) {
    case 'mock':
      switchToMock();
      break;
    case 'logto':
      switchToLogto();
      break;
    case 'status':
      showCurrentConfig();
      break;
    case 'help':
    case '--help':
    case '-h':
      showHelp();
      break;
    default:
      if (!command) {
        showHelp();
      } else {
        console.log(`${colors.red}❌ 未知命令: ${command}${colors.reset}\n`);
        showHelp();
        process.exit(1);
      }
  }
}

// 运行主函数
main();
