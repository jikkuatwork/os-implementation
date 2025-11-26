#!/bin/bash
# Multi-Agent Development Bootstrap Script
# Starts dev servers for all agent implementations with unique random ports

set -e

IMPL_DIR="implementations"
BASE_PORT=40000
PORT_RANGE=20000

echo "=================================="
echo "  OneSource Multi-Agent Dev Mode  "
echo "=================================="
echo ""

# Check if implementations directory exists
if [ ! -d "$IMPL_DIR" ]; then
    echo "No implementations directory found."
    echo "Create an implementation first with: mkdir -p implementations/<agent_id>"
    exit 1
fi

# Find all agent implementations
AGENTS=$(ls -d $IMPL_DIR/*/ 2>/dev/null | xargs -n1 basename)

if [ -z "$AGENTS" ]; then
    echo "No agent implementations found in $IMPL_DIR/"
    exit 1
fi

echo "Found agents: $AGENTS"
echo ""

# Track started servers
declare -A PORTS
STARTED=0

for AGENT in $AGENTS; do
    AGENT_DIR="$IMPL_DIR/$AGENT"

    # Check if it's a valid Node.js project
    if [ ! -f "$AGENT_DIR/package.json" ]; then
        echo "[$AGENT] Skipping - no package.json found"
        continue
    fi

    # Generate unique random port
    PORT=$((BASE_PORT + RANDOM % PORT_RANGE))

    # Make sure port is not already in use
    while lsof -i :$PORT >/dev/null 2>&1; do
        PORT=$((BASE_PORT + RANDOM % PORT_RANGE))
    done

    # Save port to file for discovery
    echo $PORT > "$AGENT_DIR/PORT"

    echo "[$AGENT] Starting on port $PORT..."

    # Start dev server in background
    cd "$AGENT_DIR"
    npm run dev -- -p $PORT > /dev/null 2>&1 &
    PID=$!
    cd - > /dev/null

    PORTS[$AGENT]=$PORT
    ((STARTED++))

    echo "[$AGENT] Started (PID: $PID)"
done

echo ""
echo "=================================="
echo "  All Servers Started ($STARTED)  "
echo "=================================="
echo ""

# Print summary
for AGENT in "${!PORTS[@]}"; do
    echo "  $AGENT: http://localhost:${PORTS[$AGENT]}"
done

echo ""
echo "PORT files created in each implementation directory."
echo "Press Ctrl+C to stop all servers."
echo ""

# Wait for interrupt
wait
