function swap() {
  let URL = window.location.href.toString().split(window.location.host)[1];
  if (URL == "/" || URL == "/?variant=home") {
    location.replace("https://www.instagram.com/?variant=following");
  }
  console.log(URL);  
  setTimeout(swap, 1000);  
}

swap();
