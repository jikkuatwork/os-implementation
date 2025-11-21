#!/bin/bash

echo "🔍 Running all validation scripts..."
echo ""

FAILED=0

echo "1️⃣  Validating features..."
node scripts/validate-features.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
echo "2️⃣  Validating dependencies..."
node scripts/validate-dependencies.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
echo "3️⃣  Validating temporal coherence..."
node scripts/validate-temporal-coherence.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
echo "4️⃣  Validating metadata..."
node scripts/validate-metadata.js
if [ $? -ne 0 ]; then
  FAILED=1
fi

echo ""
if [ $FAILED -eq 0 ]; then
  echo "✅ All validation checks passed!"
  exit 0
else
  echo "❌ Some validation checks failed. See errors above."
  exit 1
fi
