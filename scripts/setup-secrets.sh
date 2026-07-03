#!/usr/bin/env bash
set -e

# ============================================================
# Wrangler Secrets & Environment Setup
# ============================================================
# This script interactively sets the secrets needed for:
#   - Creem payment checkout
#   - GA4 analytics
#   - Microsoft Clarity heatmaps
# ============================================================

echo "🔑 Wrangler Secrets Setup"
echo ""

read -rp "配置 Creem 支付? [Y/n]: " USE_CREEM
if [[ "${USE_CREEM}" =~ ^[Yy]$ ]] || [[ -z "${USE_CREEM}" ]]; then
  read -rsp "Creem API Key: " CREEM_API_KEY
  echo ""
  read -rp "Creem Success URL (default: https://REPLACE_DOMAIN.com/dashboard): " CREEM_SUCCESS_URL
  CREEM_SUCCESS_URL="${CREEM_SUCCESS_URL:-https://REPLACE_DOMAIN.com/dashboard}"
  read -rp "Creem Cancel URL (default: https://REPLACE_DOMAIN.com/pricing): " CREEM_CANCEL_URL
  CREEM_CANCEL_URL="${CREEM_CANCEL_URL:-https://REPLACE_DOMAIN.com/pricing}"

  # Only set if not empty
  if [[ -n "${CREEM_API_KEY}" ]]; then
    npx wrangler secret put CREEM_API_KEY <<< "${CREEM_API_KEY}"
  fi
  npx wrangler secret put CREEM_SUCCESS_URL <<< "${CREEM_SUCCESS_URL}"
  npx wrangler secret put CREEM_CANCEL_URL <<< "${CREEM_CANCEL_URL}"

  cat >> .env.local <<EOF
CREEM_API_KEY=${CREEM_API_KEY}
CREEM_SUCCESS_URL=${CREEM_SUCCESS_URL}
CREEM_CANCEL_URL=${CREEM_CANCEL_URL}
EOF
fi

read -rp "配置 Google Analytics 4? [Y/n]: " USE_GA4
if [[ "${USE_GA4}" =~ ^[Yy]$ ]] || [[ -z "${USE_GA4}" ]]; then
  read -rp "GA4 Measurement ID (e.g. G-XXXXXXXXXX): " GA4_ID
  if [[ -n "${GA4_ID}" ]]; then
    npx wrangler secret put NEXT_PUBLIC_GA_ID <<< "${GA4_ID}"
    cat >> .env.local <<EOF
NEXT_PUBLIC_GA_ID=${GA4_ID}
EOF
  fi
fi

read -rp "配置 Microsoft Clarity? [Y/n]: " USE_CLARITY
if [[ "${USE_CLARITY}" =~ ^[Yy]$ ]] || [[ -z "${USE_CLARITY}" ]]; then
  read -rp "Clarity Project ID: " CLARITY_ID
  if [[ -n "${CLARITY_ID}" ]]; then
    npx wrangler secret put NEXT_PUBLIC_CLARITY_ID <<< "${CLARITY_ID}"
    cat >> .env.local <<EOF
NEXT_PUBLIC_CLARITY_ID=${CLARITY_ID}
EOF
  fi
fi

echo ""
echo "✅ Secrets 配置完成。"
echo "   记得检查 .env.local 并运行: npm run deploy"
