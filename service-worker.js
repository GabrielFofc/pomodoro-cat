self.addEventListener("install", e=>{
  e.waitUntil(
    caches.open("pomodoro").then(cache=>{
      return cache.addAll([
        "pomodoro.html",
        "cat.jpg",
        "catdormindo.jpg"
      ]);
    })
  );
});
