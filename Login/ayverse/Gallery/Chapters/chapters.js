const videoGallery = document.getElementById('video-gallery');

const totalVideos = 15;

const videoTitles = [
  "Chapter 01 - 01 month anniversaries",
  "Chapter 02 - 02 month anniversaries",
  "Chapter 03 - 03 month anniversaries",
  "Chapter 04 - 04 month anniversaries",
  "Chapter 05 - 05 month anniversaries",
  "Chapter 06 - 06 month anniversaries",
  "Chapter 07 - 07 month anniversaries",
  "Chapter 08 - 08 month anniversaries",
  "Chapter 09 - 09 month anniversaries",
  "Chapter 10 - 10 month anniversaries",
  "Chapter 11 - 11 month anniversaries",
  "Chapter 12 - 12 month anniversaries",
  "Chapter 13 - 13 month anniversaries",
  "Chapter 14 - 14 month anniversaries",
  "Chapter 15 - 05 Years anniversaries"
];

for (let i = 1; i <= totalVideos; i++) {
    const card = document.createElement('div');
    card.className = "video-card";

    const titleEl = document.createElement('p');
  titleEl.className = "video-title";
  titleEl.textContent = videoTitles[i - 1] || `Video ${i}`;

    const video = document.createElement('video');
    video.src = `video/video${i}.mp4`;
   
    const posterNum = String(i - 1).padStart(2, '0');
    video.poster = `../Little/Photo/photo${posterNum}.jpg`;
    
    video.controls = true;
    video.preload = 'metadata';

    video.onerror = function () {
        card.style.display = 'none';
    };

    card.appendChild(titleEl);
    card.appendChild(video);
    videoGallery.appendChild(card);
}