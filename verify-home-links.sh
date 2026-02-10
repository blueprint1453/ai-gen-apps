#!/bin/bash

# 首页链接验证脚本
# 用于验证两个应用首页的所有链接是否包含正确的应用前缀

echo "🔍 开始验证首页链接..."
echo ""

# 颜色定义
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 验证计数
total=0
passed=0
failed=0

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📱 Poker Master 首页链接验证"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 检查 Poker Master 链接
poker_file="my-app/src/apps/poker-master/pages/Home/Home.tsx"

if [ ! -f "$poker_file" ]; then
  echo -e "${RED}❌ 文件不存在: $poker_file${NC}"
  exit 1
fi

# 期望的链接
expected_links=(
  "/poker-master/hand-ranks"
  "/poker-master/glossary"
  "/poker-master/strategies"
  "/poker-master/probability"
  "/poker-master/calculator"
  "/poker-master/factors"
)

for link in "${expected_links[@]}"; do
  total=$((total + 1))
  if grep -q "link: '$link'" "$poker_file"; then
    echo -e "${GREEN}✅ $link${NC}"
    passed=$((passed + 1))
  else
    echo -e "${RED}❌ $link (未找到)${NC}"
    failed=$((failed + 1))
  fi
done

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎨 Color Art 首页链接验证"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 检查 Color Art 链接
color_file="my-app/src/apps/color-art/pages/Home/Home.tsx"

if [ ! -f "$color_file" ]; then
  echo -e "${RED}❌ 文件不存在: $color_file${NC}"
  exit 1
fi

# 期望的功能卡片链接
expected_feature_links=(
  "/color-art/converter"
  "/color-art/colors"
  "/color-art/gradients"
  "/color-art/shadows"
  "/color-art/favorites"
  "/color-art/history"
)

echo "功能卡片链接:"
for link in "${expected_feature_links[@]}"; do
  total=$((total + 1))
  if grep -q "link: '$link'" "$color_file"; then
    echo -e "${GREEN}✅ $link${NC}"
    passed=$((passed + 1))
  else
    echo -e "${RED}❌ $link (未找到)${NC}"
    failed=$((failed + 1))
  fi
done

echo ""
echo "CTA 按钮链接:"

# 期望的 CTA 按钮链接
expected_cta_links=(
  "/color-art/converter"
  "/color-art/colors"
)

for link in "${expected_cta_links[@]}"; do
  total=$((total + 1))
  if grep -q "to=\"$link\"" "$color_file"; then
    echo -e "${GREEN}✅ $link${NC}"
    passed=$((passed + 1))
  else
    echo -e "${RED}❌ $link (未找到)${NC}"
    failed=$((failed + 1))
  fi
done

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 验证结果统计"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "总计: $total 个链接"
echo -e "${GREEN}通过: $passed 个${NC}"
echo -e "${RED}失败: $failed 个${NC}"

if [ $failed -eq 0 ]; then
  echo ""
  echo -e "${GREEN}🎉 所有链接验证通过！${NC}"
  exit 0
else
  echo ""
  echo -e "${RED}⚠️  有 $failed 个链接验证失败，请检查！${NC}"
  exit 1
fi
