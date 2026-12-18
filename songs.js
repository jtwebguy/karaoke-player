// Built-in song book. Each song gets a 6-digit number (000001, 000002, ...).
// Add more by appending entries: { no: "000023", title: "...", artist: "...", yt: "YouTubeVideoId" }
// All built-in videos allow playing outside YouTube (embedding). Check this before adding new ones.
// Songs users add in the app are saved in their browser (localStorage) and numbered from 900001.
window.BUILTIN_SONGS = [
  { no: "000001", title: "Bohemian Rhapsody", artist: "Queen", yt: "xyF04rAhHaQ" },
  { no: "000002", title: "Don't Stop Believin'", artist: "Journey", yt: "1pOFPExPDCY" },
  { no: "000003", title: "Sweet Caroline", artist: "Neil Diamond", yt: "4Vgstvv3u1M" },
  { no: "000004", title: "I Will Survive", artist: "Gloria Gaynor", yt: "ehqhfZvaPNM" },
  { no: "000005", title: "Livin' on a Prayer", artist: "Bon Jovi", yt: "rK5T5gAhqpM" },
  { no: "000006", title: "Dancing Queen", artist: "ABBA", yt: "Tiaby1lXiVU" },
  { no: "000007", title: "Mr. Brightside", artist: "The Killers", yt: "NvZyU7ij_bs" },
  { no: "000008", title: "Wonderwall", artist: "Oasis", yt: "I4RwbQ9zUEU" },
  { no: "000009", title: "Shallow", artist: "Lady Gaga & Bradley Cooper", yt: "Q8I4NOfORSw" },
  { no: "000010", title: "Someone Like You", artist: "Adele", yt: "rMSQwIp4Jg8" },
  { no: "000011", title: "Total Eclipse of the Heart", artist: "Bonnie Tyler", yt: "pnJRZU4oAi8" },
  { no: "000012", title: "I Wanna Dance with Somebody", artist: "Whitney Houston", yt: "QMmc5ed_cgY" },
  { no: "000013", title: "Billie Jean", artist: "Michael Jackson", yt: "2HGEFy7aXwc" },
  { no: "000014", title: "Perfect", artist: "Ed Sheeran", yt: "rGx4-T8Vs7E" },
  { no: "000015", title: "Rolling in the Deep", artist: "Adele", yt: "B3O1OlTWXSA" },
  { no: "000016", title: "Hotel California", artist: "Eagles", yt: "tzbsJjq7MME" },
  { no: "000017", title: "My Way", artist: "Frank Sinatra", yt: "TFoXx8WmOZE" },
  { no: "000018", title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", yt: "F3R6eJKAz4M" },
  { no: "000019", title: "Girls Just Want to Have Fun", artist: "Cyndi Lauper", yt: "n55fjqx4f9A" },
  { no: "000020", title: "Take On Me", artist: "a-ha", yt: "ibQ2T6RjE0U" },
  { no: "000021", title: "月亮代表我的心", artist: "鄧麗君", yt: "KgYFImuU8wM" },
  { no: "000022", title: "小幸運", artist: "田馥甄", yt: "htOpOJ3jv-4" }
];
