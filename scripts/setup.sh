#!/usr/bin/env bash
set -e

# ============================================================
# Next.js Site Template — One-click setup
# ============================================================
# Usage:
#   bash scripts/setup.sh
#
# This script will:
#   1. Ask for project basics
#   2. Replace all REPLACE_* placeholders in the project
#   3. Create .env.local
#   4. Optionally run setup-secrets.sh
# ============================================================

echo "🚀 Next.js Site Template Setup"
echo ""

read -rp "Project name (no spaces, e.g. my-new-site): " PROJECT_NAME
read -rp "Site title (e.g. My New Site): " SITE_TITLE
read -rp "Production domain (e.g. example.com): " DOMAIN
read -rp "Contact email (e.g. hello@example.com): " CONTACT_EMAIL
read -rp "Hero headline (e.g. The simplest way to do X): " HERO_HEADLINE
read -rp "Hero subheadline (one sentence): " HERO_SUBHEADLINE

SITE_URL="https://${DOMAIN}"
WORKER_NAME="${PROJECT_NAME}"

# Use GNU sed if available (macOS compatibility)
SED="sed"
if command -v gsed &>/dev/null; then
  SED="gsed"
fi

echo ""
echo "🔧 Replacing placeholders..."

find . \
  -type f \
  \( -name "*.tsx" -o -name "*.ts" -o -name "*.json" -o -name "*.jsonc" -o -name "*.css" -o -name "*.md" -o -name "*.sh" -o -name ".env*" \) \
  -not -path "./node_modules/*" \
  -not -path "./.git/*" \
  -not -path "./dist/*" \
  -not -path "./.next/*" \
  -exec $SED -i \
    -e "s/REPLACE_SITE_NAME/${WORKER_NAME}/g" \
    -e "s/REPLACE_SITE_TITLE/${SITE_TITLE}/g" \
    -e "s/REPLACE_DOMAIN/${DOMAIN}/g" \
    -e "s|REPLACE_SITE_URL|${SITE_URL}|g" \
    -e "s/REPLACE_CONTACT_EMAIL/${CONTACT_EMAIL}/g" \
    -e "s/REPLACE_HERO_HEADLINE/${HERO_HEADLINE}/g" \
    -e "s/REPLACE_HERO_SUBHEADLINE/${HERO_SUBHEADLINE}/g" \
    -e "s/REPLACE_SITE_DESCRIPTION/${HERO_SUBHEADLINE}/g" \
    {} +

echo "✅ Placeholders replaced."

# Update package.json name
$SED -i "s/\"name\": \"nextjs-site-template\"/\"name\": \"${PROJECT_NAME}\"/" package.json

# Create .env.local
cat > .env.local <<EOF
NEXT_PUBLIC_SITE_URL=${SITE_URL}
NEXT_PUBLIC_SITE_TITLE=${SITE_TITLE}
NEXT_PUBLIC_CONTACT_EMAIL=${CONTACT_EMAIL}
EOF

echo "✅ Created .env.local"

# Create STAGE_STATUS.md
cat > STAGE_STATUS.md <<EOF
# ${SITE_TITLE} 阶段状态

## 当前阶段
- 阶段编号：01
- 阶段名称：项目初始化
- 状态：待验收

## 今日计划
- 验收 `npm run build` 无错误
- 确认 Wrangler 配置正确
- 设置必要的 Secrets

## 阻塞项
- 无

## 已完成阶段
- 00

## 剩余阶段
- 01
- 02
- 03
- 04
- 05
- 06
- 07
- 08
- 09
- 10
- 11

## 备注
从模板初始化生成。
EOF

echo "✅ Created STAGE_STATUS.md"

echo ""
read -rp "是否立即配置 Wrangler Secrets? [Y/n]: " SETUP_SECRETS

if [[ "${SETUP_SECRETS}" =~ ^[Yy]$ ]] || [[ -z "${SETUP_SECRETS}" ]]; then
  bash scripts/setup-secrets.sh
else
  echo "跳过 secrets 配置，你可以稍后运行 bash scripts/setup-secrets.sh"
fi

echo ""
echo "✅ 初始化完成。下一步:"
echo "   npm run build"
echo "   npm run preview"
echo "   npm run deploy"
