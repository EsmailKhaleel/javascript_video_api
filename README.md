# CaptionStream - HTML5 Video Player

<div align="center">
  <img src="images/logo.png" alt="CaptionStream Logo" width="300px">
</div>

A custom video player implementation using HTML5 Video API and JavaScript, featuring multi-language subtitle support.

## Features

- Custom video player controls
- Multi-language subtitle support (English, German, Spanish)
- Support for multiple video formats (MP4, WebM)
- Responsive design with CSS

## Project Structure

```
├── index.html          # Main HTML file with video player
├── index.js           # JavaScript implementation
├── styles.css        # CSS styles
├── videos/          # Video files
│   ├── sintel-short.mp4
│   └── sintel-short.webm
└── subtitles/      # Subtitle files
    └── vtt/
        ├── sintel-de.vtt  # German subtitles
        ├── sintel-en.vtt  # English subtitles
        └── sintel-es.vtt  # Spanish subtitles
```

## Getting Started

1. Clone this repository
2. Open `index.html` in a modern web browser
3. The video player should load automatically with all controls and subtitle options

## Browser Compatibility

This project uses the HTML5 Video API and should work in all modern browsers that support:
- HTML5 Video
- WebVTT subtitles
- JavaScript ES6+

## Technologies Used

- HTML5
- CSS3
- JavaScript
- WebVTT for subtitles

## License

This project uses the Sintel video, which is © copyright Blender Foundation | www.sintel.org.