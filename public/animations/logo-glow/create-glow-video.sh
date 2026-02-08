#!/bin/bash

# Create MP4 video with pulsing glow effect using FFmpeg
# Input: IN_THE_HOOD_Logo_Primary.png
# Output: logo-glow.mp4
# Duration: 2 seconds loop
# Effect: Pulsing electric blue glow (#00C8FF)

INPUT_IMAGE="IN_THE_HOOD_Logo_Primary.png"
OUTPUT_VIDEO="logo-glow.mp4"
DURATION=2
FPS=60
TOTAL_FRAMES=$((DURATION * FPS))

echo "Creating logo glow animation video..."
echo "Input: $INPUT_IMAGE"
echo "Output: $OUTPUT_VIDEO"
echo "Duration: ${DURATION}s at ${FPS}fps (${TOTAL_FRAMES} frames)"

# Create a filter complex for pulsing glow effect
# This creates a fade in/out effect with the logo
ffmpeg -loop 1 -i "$INPUT_IMAGE" \
  -vf "
    scale=400:400,
    pad=500:500:(500-400)/2:(500-400)/2:color=black@0,
    format=rgba,
    split=2[base][glow];
    [glow]boxblur=15:2,format=rgba[glowblur];
    [base][glowblur]overlay=0:0:format=auto,
    colorchannelmixer=rr=0:rg=0:rb=0:gr=0:gg=0.784:gb=1:br=0:bg=0.784:bb=1,
    fade=t=in:st=0:d=1:alpha=1,
    fade=t=out:st=1:d=1:alpha=1
  " \
  -c:v libx264 \
  -pix_fmt yuv420p \
  -t $DURATION \
  -r $FPS \
  -y "$OUTPUT_VIDEO" 2>&1 | grep -E "frame=|Duration|time="

if [ -f "$OUTPUT_VIDEO" ]; then
  SIZE=$(ls -lh "$OUTPUT_VIDEO" | awk '{print $5}')
  echo "✅ Video created successfully!"
  echo "   File: $OUTPUT_VIDEO"
  echo "   Size: $SIZE"
  echo "   Duration: ${DURATION}s"
  echo "   Frame rate: ${FPS}fps"
  echo "   Resolution: 500x500px"
  echo "   Effect: Pulsing electric blue glow"
else
  echo "❌ Video creation failed"
  exit 1
fi
