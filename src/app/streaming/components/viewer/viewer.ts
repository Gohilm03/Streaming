import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import Hls from 'hls.js';

@Component({
  selector: 'app-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './viewer.html',
  styleUrls: ['./viewer.scss']
})
export class ViewerComponent implements AfterViewInit, OnDestroy {
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;
  private hls: Hls | null = null;

  ngAfterViewInit(): void {
    if (Hls.isSupported()) {
      this.hls = new Hls();
      this.hls.loadSource('http://localhost:8000/live/stream.m3u8');
      this.hls.attachMedia(this.videoPlayer.nativeElement);
      this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
        this.videoPlayer.nativeElement.play();
      });
    } else if (this.videoPlayer.nativeElement.canPlayType('application/vnd.apple.mpegurl')) {
      this.videoPlayer.nativeElement.src = 'http://localhost:8000/live/stream.m3u8';
      this.videoPlayer.nativeElement.addEventListener('loadedmetadata', () => {
        this.videoPlayer.nativeElement.play();
      });
    }
  }

  ngOnDestroy(): void {
    if (this.hls) {
      this.hls.destroy();
    }
  }
}