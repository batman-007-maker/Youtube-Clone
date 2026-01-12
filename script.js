const videos = [
    {
      title: "Learn JavaScript in 10 Minutes",
      thumbnail: "https://i.ytimg.com/vi/W6NZfCO5SIk/maxresdefault.jpg"
    },
    {
      title: "HTML CSS Full Course",
      thumbnail: "https://i.ytimg.com/vi/mU6anWqZJcc/maxresdefault.jpg"
    },
    {
      title: "React Tutorial for Beginners",
      thumbnail: "https://i.ytimg.com/vi/bMknfKXIFA8/maxresdefault.jpg"
    },
    {
      title: "Build YouTube Clone",
      thumbnail: "https://i.ytimg.com/vi/FHTbsZEJspU/maxresdefault.jpg"
    }
  ];
  
  const container = document.getElementById("videoContainer");
  
  videos.forEach(video => {
    const div = document.createElement("div");
    div.className = "video";
    div.innerHTML = `
      <img src="${video.thumbnail}">
      <h4>${video.title}</h4>
      <p>Channel Name • 500K views</p>
    `;
    div.onclick = () => {
      window.location.href = "watch.html";
    };
    container.appendChild(div);
  });
  