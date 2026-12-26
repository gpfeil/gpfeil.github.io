// The Staring page (/staring/): pictures Gretchen has been looking at — art, pretty
// things, her own photos. Newest first is automatic (by `added`). The three newest
// also show as small thumbnails on the front page.
// scripts/build-static.js writes staring/index.html and the front-page strip from
// this file. Edit entries here, not in the pages.
//
// Fields:
//   added    date it went up (YYYY-MM-DD)
//   image    path to the picture in images/ (put the file there first)
//   alt      what the picture shows, for people who can't see it
//   caption  a few words, in Gretchen's voice (optional)
//   url      where it leads, e.g. the artwork's museum page (optional)
//   credit   artist, title, place, date, for work that isn't hers (optional)
//   video    a YouTube video id (the part after v=); shown as a player on /staring/
//            and as its YouTube thumbnail on the front page. No image file needed.
//   mine     true for her own photos
//   position CSS object-position for the thumbnail crop, e.g. "50% 75%" (optional)
window.STARING = {
  items: [
    {
      added: "2026-08-17",
      image: "images/summer-dog.jpg",
      alt: "A tan dog in a blue collar drinking from fans of spray coming off a fire hydrant, beside a parked car",
      caption: "One of my dogs in the summertime.",
      mine: true,
      position: "50% 75%"
    },
    {
      added: "2026-11-20",
      image: "images/cash-and-chase.jpg",
      alt: "Two pit mixes in black coats, on leashes, walking a narrow path through deep snow.",
      caption: "Cash and Chase, in winter.",
      mine: true
    },
    {
      added: "2026-10-29",
      image: "images/everything-not-saved.jpg",
      alt: "A printed page reading “Everything not saved will be lost.” — Nintendo “Quit Screen” message",
      caption: "Quit screen, February 21, 2024.",
      mine: true
    },
    {
      added: "2026-12-26",
      video: "jpd_sxqFNng",
      alt: "A common octopus squeezing its whole body through a hole much smaller than itself.",
      caption: "An octopus fitting through a hole much smaller than its body.",
      url: "https://www.earth.com/animals/researchers-discover-the-clever-tactics-octopuses-use-to-fit-through-holes-much-smaller-than-their-bodies/",
      credit: "Video: Earth.com, “Common octopus squeezes through tiny hole – Part 2.” From research by Wenci Xin and colleagues in the <cite>Journal of Experimental Biology</cite>."
    }
  ]
};
