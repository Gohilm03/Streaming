@echo off
C:/ffmpeg/bin/ffmpeg.exe -re -f lavfi -i testsrc=size=1280x720:rate=30 -c:v libx264 -preset ultrafast -tune zerolatency -c:a aac -ar 44100 -f flv rtmp://localhost:1936/live/test
