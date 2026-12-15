const videoGallery = document.getElementById('video-gallery');

const totalVideos = 1;

for (let i = 1; i <= totalVideos; i++) {
    const card = document.createElement('div');
    card.className = "video-card";

    const video = document.createElement('video');
    video.src = `video/video${i}.mp4`;
   
    const posterNum = String(i - 1).padStart(2, '0');
    video.poster = `../Little/Photo/photo${posterNum}.jpg`;
    
    video.controls = true;
    video.preload = 'metadata';

    video.onerror = function () {
        card.style.display = 'none';
    };

    card.appendChild(video);
    videoGallery.appendChild(card);
}