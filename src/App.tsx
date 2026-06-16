import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "motion/react";
import ReactPlayer from "react-player";
import {
  Heart,
  Image as ImageIcon,
  BookOpen,
  Plus,
  Camera,
  Sparkles,
  Volume2,
  VolumeX,
  Music,
  Trash2,
  X,
  Settings,
  Clock,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Download,
} from "lucide-react";
import { get, set } from "idb-keyval";
import {
  isConfigured,
  uploadPhoto,
  uploadSong,
  saveStory,
  deleteStory,
  fetchAllStories,
  getSlideshowPhotos,
  preloadSlideshow,
  saveGlobalMusic,
  getGlobalMusic,
} from "./supabase";

const PLAYLIST = [
  {
    id: "1",
    name: "Bruno Mars - Just The Way You Are",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633532/Bruno_Mars_-_Just_The_Way_You_Are_Official_Music_Video_-_Bruno_Mars_youtube_zfcoyk.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=r_8ydghbGSg",
  },
  {
    id: "2",
    name: "Christina Perri - A Thousand Years",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633530/Christina_Perri_-_A_Thousand_Years_Official_Music_Video_-_Christina_Perri_youtube_fnomaq.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=rtOvBOTyX00",
  },
  {
    id: "3",
    name: "Coldplay - A Sky Full Of Stars",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633529/Coldplay_-_A_Sky_Full_Of_Stars_Official_Video_-_Coldplay_youtube_mlisyv.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=VPRjCeoBqrI",
  },
  {
    id: "4",
    name: "Christina Perri - A Thousand Years (Live)",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633526/Christina_Perri_-_A_Thousand_Years_captured_in_The_Live_Room_-_Songkick_youtube_ilchec.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=L9Y_9pndb5U",
  },
  {
    id: "5",
    name: "Ed Sheeran - Thinking Out Loud",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633524/Ed_Sheeran_-_Thinking_Out_Loud_Official_Music_Video_-_Ed_Sheeran_youtube_vd2gok.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=lp-EO5I60KA",
  },
  {
    id: "6",
    name: "Ed Sheeran - Perfect",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633522/Ed_Sheeran_-_Perfect_Official_Music_Video_-_Ed_Sheeran_youtube_ccaxt0.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
  },
  {
    id: "7",
    name: "Ed Sheeran - Perfect (LatinHype)",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633513/Ed_Sheeran_-_Perfect_-_LatinHype_youtube_ndcrz1.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=817P8W8-mGE",
  },
  {
    id: "8",
    name: "Ed Sheeran - Perfect (Acoustic)",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633507/Perfect_Acoustic_-_Ed_Sheeran_youtube_lgiv5u.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=kPhpHvnnn0Q",
  },
  {
    id: "9",
    name: "John Legend - All of Me",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633492/John_Legend_-_All_of_Me_Official_Video_-_johnlegendVEVO_youtube_yueuc4.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=450p7goxZqg",
  },
  {
    id: "10",
    name: "Brooklyn Duo - A Thousand Years (Wedding Version)",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633493/Brooklyn_Duo_-_A_Thousand_Years_WEDDING_VERSION_-_Brooklyn_Duo_youtube_wrlhjs.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=fS3sc0fKve0",
  },
  {
    id: "11",
    name: "Manu Bahtidão & Simone Mendes - Daqui Pra Sempre",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633491/Manu_Bahtid%C3%A3o_Simone_Mendes_-_Daqui_Pra_Sempre_V%C3%ADdeo_Oficial_-_Manu_Bahtid%C3%A3o_youtube_oj6hkg.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=2FNiAPNK4Ig",
  },
  {
    id: "12",
    name: "Christina Perri - A Thousand Years (Piano Cover)",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633488/Christina_Perri_-_A_Thousand_Years_Piano_Cover_-_Enrique_L%C3%A1zaro_youtube_nugj9g.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=mk3XycambgI",
  },
  {
    id: "13",
    name: "Marisa Monte - Ainda Bem",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633486/Marisa_Monte_-_Ainda_Bem_-_MarisaMonteVEVO_youtube_f3cl5b.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=RvGYAFOITNM",
  },
  {
    id: "14",
    name: "John Legend - All of Me (Live)",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633483/John_Legend_-_Vevo_Go_Shows_All_Of_Me_-_johnlegendVEVO_youtube_uygtwz.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=z8aU_r_c9HA",
  },
  {
    id: "15",
    name: "Fordante - The Secret Wedding (Braveheart Theme)",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633468/The_Secret_Wedding_from_Braveheart_Braveheart_Theme_performed_by_Fordante_-_Phil_Mountford_youtube_urqchf.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=Fst6I72Wv28",
  },
  {
    id: "16",
    name: "Roberto Carlos - Como é Grande o Meu Amor por Você",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633467/Roberto_Carlos_-_Como_%C3%A9_Grande_o_Meu_Amor_por_Voc%C3%AA_Ao_vivo_em_Jerusal%C3%A9m_-_RobertoCarlosVEVO_youtube_s6sfzq.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=WcUshpUcUcg",
  },
  {
    id: "17",
    name: "Roberto Carlos - Esse Cara Sou Eu",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633463/ROBERTO_CARLOS_ESSE_CARA_SOU_EU_RC_ESPECIAL_-_REFLEX%C3%9OS_-_esta%C3%A7%C3%A3o_parahyba_youtube_uouzyz.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=xySgOsh_D7E",
  },
  {
    id: "18",
    name: "Ed Sheeran - Photograph",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633461/Ed_Sheeran_-_Photograph_Official_Music_Video_-_Ed_Sheeran_youtube_ltalvt.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=nSDgHBxUbVQ",
  },
  {
    id: "19",
    name: "Queen - I Was Born To Love You",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633457/Queen_-_I_Was_Born_To_Love_You_Official_Video_-_Queen_Official_youtube_a6e0um.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=F4SgK7_W_lM",
  },
  {
    id: "20",
    name: "Roberta Campos & Nando Reis - De Janeiro a Janeiro",
    mp3Url:
      "https://res.cloudinary.com/dx7euyrhp/video/upload/v1781633445/Roberta_Campos_e_Nando_Reis_-_De_Janeiro_a_Janeiro_Video_Oficial_-_Deck_youtube_xyxa3k.mp3",
    youtubeUrl: "https://www.youtube.com/watch?v=eQvHHmiQ5Ko",
  },
];

const LOVE_QUOTES = [
  "Em cada sorriso teu, encontro o meu lugar.",
  "Nosso amor é a melhor parte da minha história.",
  "Meu coração bate mais forte quando estou contigo.",
  "Você é a poesia que o meu coração recita.",
  "Ao seu lado, o tempo para e a felicidade começa.",
];

function getYoutubeId(url: string): string {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : "";
}

const FloatingHearts = ({ count = 15 }: { count?: number }) => {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 8 + 8,
      scale: Math.random() * 0.5 + 0.5,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {hearts.map((h, i) => (
        <motion.div
          key={i}
          initial={{
            y: 0,
            opacity: 0,
            scale: h.scale,
          }}
          animate={{
            y: -1200,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: "linear",
          }}
          className="absolute text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)] filter"
          style={{
            bottom: "-10%",
            left: `${h.left}%`,
            willChange: "transform, opacity",
          }}
        >
          <Heart
            fill="currentColor"
            strokeWidth={0}
            className="w-6 h-6 sm:w-8 sm:h-8 opacity-60"
          />
        </motion.div>
      ))}
    </div>
  );
};

const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const motionX = useMotionValue(0.5);
  const motionY = useMotionValue(0.5);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const x = useSpring(motionX, springConfig);
  const y = useSpring(motionY, springConfig);

  const rotateX = useTransform(y, [0, 1], [15, -15]);
  const rotateY = useTransform(x, [0, 1], [-15, 15]);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY =
      "touches" in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    motionX.set((clientX - rect.left) / rect.width);
    motionY.set((clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    // Retorna suavemente ao centro através do spring
    motionX.set(0.5);
    motionY.set(0.5);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onTouchMove={handleMove}
      onTouchEnd={handleLeave}
      className="bg-black/10 backdrop-blur-[2px] p-6 sm:p-8 rounded-[2rem] border border-white/5 w-[85%] max-w-[320px] mx-auto transform-gpu"
    >
      <div style={{ transform: "translateZ(40px)" }}>{children}</div>
    </motion.div>
  );
};

type Photo = { id: string; url: string; thumbUrl: string; createdAt: number };

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "letter" | "gallery">(
    "home",
  );
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [playlist, setPlaylist] = useState(PLAYLIST);
  const [showMusicMenu, setShowMusicMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [slideSpeed, setSlideSpeed] = useState(8000);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [audioProvider, setAudioProvider] = useState<
    "youtube" | "mp3" | "local"
  >("mp3");
  const [localAudioUrl, setLocalAudioUrl] = useState<string | null>(null);
  const [localAudioName, setLocalAudioName] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const youtubePlayerRef = useRef<any>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const loadedSongIndexRef = useRef<number | null>(null);

  const handleReorder = async (fromIdx: number, toIdx: number) => {
    const newPlaylist = [...playlist];
    const [removed] = newPlaylist.splice(fromIdx, 1);
    newPlaylist.splice(toIdx, 0, removed);
    setPlaylist(newPlaylist);

    if (currentSongIndex === fromIdx) {
      setCurrentSongIndex(toIdx);
    } else if (currentSongIndex > fromIdx && currentSongIndex <= toIdx) {
      setCurrentSongIndex((prev) => prev - 1);
    } else if (currentSongIndex < fromIdx && currentSongIndex >= toIdx) {
      setCurrentSongIndex((prev) => prev + 1);
    }

    try {
      await saveStory({
        id: "app-config",
        type: "config",
        metadata: {
          slideSpeed,
          audioProvider,
          playlistOrder: newPlaylist.map((s) => s.id),
        },
      });
    } catch (err) {
      console.warn("Soft-caught error during reorder save:", err);
    }
  };

  const [loadedFullImages, setLoadedFullImages] = useState<Set<string>>(
    new Set(),
  );
  const [isUploading, setIsUploading] = useState(false);
  const [activeZoomPhoto, setActiveZoomPhoto] = useState<Photo | null>(null);

  // Load photos & configurations once on mount
  useEffect(() => {
    async function loadData() {
      let stories: any[] = [];
      try {
        stories = await fetchAllStories();
      } catch (err) {
        console.warn("Flipped fallback for initial stories load:", err);
      }

      // 1. Process config settings safely
      try {
        const configRecord = stories.find((s) => s.type === "config");
        if (configRecord) {
          if (configRecord.metadata?.slideSpeed)
            setSlideSpeed(configRecord.metadata.slideSpeed);

          setAudioProvider(configRecord.metadata?.audioProvider || "mp3");

          if (
            configRecord.metadata?.playlistOrder &&
            Array.isArray(configRecord.metadata.playlistOrder)
          ) {
            const order = configRecord.metadata.playlistOrder;
            const ordered = [...PLAYLIST].sort((a, b) => {
              const idxA = order.indexOf(a.id);
              const idxB = order.indexOf(b.id);
              if (idxA === -1 && idxB === -1) return 0;
              if (idxA === -1) return 1;
              if (idxB === -1) return -1;
              return idxA - idxB;
            });
            setPlaylist(ordered);
          }
        } else {
          // Setup initial default config in database (or local fallback)
          await saveStory({
            id: "app-config",
            type: "config",
            metadata: { slideSpeed: 8000, audioProvider: "mp3" },
          });
          setAudioProvider("mp3");
        }
      } catch (err) {
        console.warn("Soft-caught error during config settings init:", err);
      }

      // 2. Process photos safely
      try {
        const photoStories = stories.filter((s) => s.type === "photo");

        const allMappedPhotos = photoStories
          .map((p) => ({
            id: p.id,
            url: p.photo_full,
            thumbUrl: p.photo_thumb || p.photo_full,
            createdAt: new Date(p.created_at).getTime(),
          }))
          .sort((a, b) => a.createdAt - b.createdAt); // Ordenado pelas mais antigas primeiro

        setPhotos(allMappedPhotos);
        preloadSlideshow(allMappedPhotos.map((p) => p.url));

        // 3. Load global music configuration if available
        const globalMusic = await getGlobalMusic();
        if (globalMusic) {
          setLocalAudioUrl(globalMusic.url);
          setLocalAudioName(globalMusic.name);
          // Do NOT set audioProvider here, let it default to 'youtube' playlist
        } else {
          // Fallback to indexedDB
          const urlDirect = await get("local_audio_url_direct");
          if (urlDirect) {
            setLocalAudioUrl(urlDirect as string);
            // Do NOT set audioProvider here, let it default to 'youtube' playlist
          } else {
            const buffer = await get("local_audio_file");
            if (buffer) {
              const blob = new Blob([buffer as ArrayBuffer], {
                type: "audio/mp3",
              });
              const url = URL.createObjectURL(blob);
              setLocalAudioUrl(url);
            }
          }

          const name = await get("local_audio_name");
          if (name) {
            setLocalAudioName(name as string);
          }
        }
      } catch (err) {
        console.error("Erro ao sincronizar dados iniciais:", err);
      }
    }
    loadData();
  }, []);

  // Background full-resolution image loading for current/next slideshow photo
  useEffect(() => {
    if (photos.length === 0) return;

    const currentPhoto = photos[currentSlideIndex];
    if (currentPhoto && !loadedFullImages.has(currentPhoto.id)) {
      const img = new Image();
      img.src = currentPhoto.url;
      img.onload = () => {
        setLoadedFullImages((prev) => {
          const next = new Set(prev);
          next.add(currentPhoto.id);
          return next;
        });
      };
    }

    const nextIndex = (currentSlideIndex + 1) % photos.length;
    const nextPhoto = photos[nextIndex];
    if (nextPhoto && !loadedFullImages.has(nextPhoto.id)) {
      const img = new Image();
      img.src = nextPhoto.url;
      img.onload = () => {
        setLoadedFullImages((prev) => {
          const next = new Set(prev);
          next.add(nextPhoto.id);
          return next;
        });
      };
    }
  }, [currentSlideIndex, photos, loadedFullImages]);

  // Home Screen Slideshow transition interval
  useEffect(() => {
    if (activeTab !== "home" || photos.length === 0 || !isAutoplay) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % photos.length);
    }, slideSpeed);
    return () => clearInterval(timer);
  }, [activeTab, photos, slideSpeed, isAutoplay, currentSlideIndex]);

  // Keep MP3 soundtrack synchronized with selection and playing state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (
      (audioProvider !== "mp3" && audioProvider !== "local") ||
      !hasEntered ||
      !isPlaying
    ) {
      if (!audio.paused) {
        audio.pause();
      }
      return;
    }

    const currentSrc =
      audioProvider === "local"
        ? localAudioUrl
        : playlist[currentSongIndex]?.mp3Url;
    if (!currentSrc) return;

    const playAudio = async () => {
      // Create a clean comparison by checking if the absolute src ends with the partial src
      // or if they are identical (handles blob: URLs too)
      const isSameSrc =
        audio.src === currentSrc || audio.src.endsWith(currentSrc);
      if (!isSameSrc) {
        audio.src = currentSrc;
        audio.load();
        if (audioProvider === "mp3")
          loadedSongIndexRef.current = currentSongIndex;
      }

      if (audio.paused) {
        const promise = audio.play();
        if (promise !== undefined) {
          promise.catch((err: any) => {
            if (err.name !== "AbortError") {
              console.warn("[Audio] Failed to play MP3 track:", err);
            }
          });
        }
      }
    };

    playAudio();
  }, [isPlaying, hasEntered, currentSongIndex, audioProvider, localAudioUrl]);

  // Handle high quality photo uploads (compresses & pushes to Cloudinary CDN)
  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    for (const file of Array.from(files)) {
      try {
        const result = await uploadPhoto(file);
        const photoId = Math.random().toString(36).substring(7);
        const storySave = {
          id: photoId,
          type: "photo" as const,
          photo_full: result.full,
          photo_thumb: result.thumb,
          created_at: Date.now(),
        };

        await saveStory(storySave);

        setPhotos((prev) => [
          {
            id: photoId,
            url: result.full,
            thumbUrl: result.thumb,
            createdAt: storySave.created_at,
          },
          ...prev,
        ]);

        // Prefill full resolution image is cached
        setLoadedFullImages((prev) => {
          const next = new Set(prev);
          next.add(photoId);
          return next;
        });
      } catch (err) {
        console.warn("Falha ao subir foto para o Cloudinary:", err);
      }
    }
    setIsUploading(false);
  };

  // Safe story & photo deletion from Cloudinary references
  const handleDeletePhoto = async (indexToDelete: number) => {
    const photoToDelete = photos[indexToDelete];
    if (photoToDelete) {
      if (currentSlideIndex >= photos.length - 1) {
        setCurrentSlideIndex(0);
      }
      try {
        await deleteStory(photoToDelete.id);
        setPhotos((prev) => prev.filter((_, idx) => idx !== indexToDelete));
      } catch (err) {
        console.error("Falha ao excluir foto de recordação:", err);
      }
    }
  };

  const handleLocalAudioUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("audio/")) {
      const url = URL.createObjectURL(file);
      setLocalAudioUrl(url);
      setLocalAudioName(file.name);
      setAudioProvider("local");
      setIsPlaying(true);

      try {
        // Upload e salvar globalmente
        const uploadedUrl = await uploadSong(file);
        await saveGlobalMusic(file.name, uploadedUrl);
      } catch (err) {
        console.error(
          "Falha ao salvar a música globalmente, ficará apenas local:",
          err,
        );
        // Save to IndexedDB (local fallback)
        const reader = new FileReader();
        reader.onload = async (ev) => {
          if (ev.target?.result) {
            await set("local_audio_file", ev.target.result);
            await set("local_audio_name", file.name);
          }
        };
        reader.readAsArrayBuffer(file);
      }
    }
  };

  const handleInternetAudioDownload = async () => {
    const url = window.prompt(
      "Insira o link direto do arquivo de música (MP3):",
    );
    if (!url) return;

    try {
      setLocalAudioUrl(url);
      setLocalAudioName("Música da Internet");
      setAudioProvider("local");
      setIsPlaying(true);

      // Save via global configuration so it works for all users on all devices
      await saveGlobalMusic("Música da Internet", url);

      // Also save locally just in case
      await set("local_audio_url_direct", url);
      await set("local_audio_name", "Música da Internet");
    } catch (e) {
      alert("Não foi possível salvar a música globalmente.");
      console.error(e);
    }
  };

  const toggleMusic = () => {
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    if (audioProvider === "mp3" || audioProvider === "local") {
      const audio = audioRef.current;
      if (audio) {
        if (nextPlaying) {
          const promise = audio.play();
          if (promise !== undefined) {
            promise.catch((e: any) => {
              if (e.name !== "AbortError")
                console.warn("Toggle play failed:", e);
            });
          }
        } else {
          audio.pause();
        }
      }
    } else if (audioProvider === "youtube") {
      const p = youtubePlayerRef.current;
      const internalPlayer =
        p && typeof p.getInternalPlayer === "function"
          ? p.getInternalPlayer()
          : null;
      if (internalPlayer) {
        if (nextPlaying && internalPlayer.playVideo) {
          internalPlayer.playVideo();
        } else if (!nextPlaying && internalPlayer.pauseVideo) {
          internalPlayer.pauseVideo();
        }
      }
    }
  };

  const handleEnterAndPlay = () => {
    if (hasEntered) return;
    setHasEntered(true);
    setIsPlaying(true);
    if (audioProvider === "mp3" || audioProvider === "local") {
      const audio = audioRef.current;
      if (audio) {
        const src =
          audioProvider === "local"
            ? localAudioUrl
            : playlist[currentSongIndex]?.mp3Url;
        if (src) {
          const isSameSrc = audio.src === src || audio.src.endsWith(src);
          if (!isSameSrc) {
            audio.src = src;
            audio.load();
          }
          const promise = audio.play();
          if (promise !== undefined) {
            promise
              .then(() => {
                if (audioProvider === "mp3")
                  loadedSongIndexRef.current = currentSongIndex;
              })
              .catch((e: any) => {
                if (e.name !== "AbortError")
                  console.warn("Gate play failed:", e);
              });
          }
        }
      }
    } else if (audioProvider === "youtube") {
      const p = youtubePlayerRef.current;
      const internalPlayer =
        p && typeof p.getInternalPlayer === "function"
          ? p.getInternalPlayer()
          : null;
      if (internalPlayer) {
        if (internalPlayer.unMute) internalPlayer.unMute();
        if (internalPlayer.setVolume) internalPlayer.setVolume(100);
        if (internalPlayer.playVideo) internalPlayer.playVideo();
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={
          audioProvider === "local"
            ? localAudioUrl || undefined
            : playlist[currentSongIndex]?.mp3Url || undefined
        }
        preload="auto"
        onEnded={() => {
          if (audioProvider === "mp3") {
            setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
          }
        }}
        style={{ display: "none" }}
      />

      <div
        className={`fixed bottom-4 right-4 rounded-xl overflow-hidden shadow-2xl z-50 transition-all duration-300 origin-bottom-right bg-[#090808]/90 ${
          showMusicMenu && audioProvider === "youtube"
            ? "w-[280px] h-[157px] opacity-100 pointer-events-auto transform-none"
            : "w-[280px] h-[157px] opacity-0 pointer-events-none translate-y-8 scale-95 z-[-1]"
        }`}
      >
        {React.createElement(ReactPlayer as any, {
          ref: youtubePlayerRef,
          url: playlist[currentSongIndex].youtubeUrl,
          playing: audioProvider === "youtube" && (isPlaying || !hasEntered), // auto start if not entered yet
          muted: !isPlaying || !hasEntered,
          volume: isPlaying && hasEntered ? 1 : 0,
          loop: false,
          onEnded: () => {
            if (audioProvider === "youtube") {
              setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
            }
          },
          playsinline: true,
          width: "100%",
          height: "100%",
          controls: false,
          onReady: (player: any) => {
            const internal =
              player && typeof player.getInternalPlayer === "function"
                ? player.getInternalPlayer()
                : null;
            if (internal && isPlaying && hasEntered) {
              if (internal.unMute) internal.unMute();
              if (internal.setVolume) internal.setVolume(100);
              if (internal.playVideo) internal.playVideo();
            }
          },
          config: {
            youtube: {
              playerVars: {
                controls: 0,
                showinfo: 0,
                rel: 0,
                autoplay: 1,
                playsinline: 1,
              } as any,
            },
          },
        })}
      </div>

      {!hasEntered ? (
        <div
          className="flex items-center justify-center min-h-[100dvh] w-full bg-stone-950 font-sans cursor-pointer relative overflow-hidden select-none"
          onTouchStart={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleEnterAndPlay();
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleEnterAndPlay();
          }}
        >
          <FloatingHearts count={45} />
          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Heart className="w-20 h-20 fill-rose-500 text-rose-500 drop-shadow-[0_0_30px_rgba(244,63,94,0.8)]" />
            </motion.div>
            <h2 className="mt-10 mb-2 text-3xl md:text-5xl font-serif text-rose-100 italic font-light drop-shadow-lg">
              Juntos para sempre
            </h2>
            <p className="mt-4 tracking-[0.4em] text-xs md:text-sm uppercase text-rose-200/60 font-medium">
              Toque para entrar
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center min-h-[100dvh] w-full sm:bg-stone-900 sm:p-6 font-sans antialiased text-stone-100 relative overflow-hidden">
          {/* Main Container */}
          <div className="w-full h-[100dvh] sm:w-[420px] sm:h-[850px] bg-[#090808] sm:rounded-[40px] shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden sm:border-[10px] border-stone-800 flex flex-col">
            {/* Top Header & Music Controls */}
            <div className="absolute top-0 left-0 w-full z-50 p-6 pointer-events-none select-none">
              <div className="pointer-events-auto flex justify-between gap-3 relative">
                <div className="flex gap-3 items-center">
                  <button
                    onClick={() => {
                      setHasEntered(false);
                      setIsPlaying(false);
                    }}
                    title="Voltar à tela inicial"
                    className="w-10 h-10 rounded-full bg-stone-900/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-stone-300 hover:bg-stone-800/80 transition-all shadow-lg cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 ml-[-2px]" />
                  </button>

                  {/* Controle de AutoPlay & Indicador de Página */}
                  {photos.length > 1 && activeTab === "home" && (
                    <div className="bg-[#615750] rounded-full h-9 px-4 flex items-center shadow-lg pointer-events-auto">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsAutoplay(!isAutoplay);
                        }}
                        className="flex items-center gap-1.5 focus:outline-none cursor-pointer hover:opacity-80 transition-opacity translate-y-[1px]"
                        title={
                          isAutoplay
                            ? "Pausar apresentação automática"
                            : "Retomar apresentação automática"
                        }
                      >
                        {isAutoplay ? (
                          <>
                            <div className="flex gap-[3px]">
                              <div className="w-[3px] h-[11px] rounded-full border-[1.5px] border-[#ff8f9c] bg-[#ff8f9c]/10"></div>
                              <div className="w-[3px] h-[11px] rounded-full border-[1.5px] border-[#ff8f9c] bg-[#ff8f9c]/10"></div>
                            </div>
                            <span className="text-[13px] font-black tracking-wider text-[#ff8f9c] uppercase font-sans">
                              AUTO
                            </span>
                          </>
                        ) : (
                          <>
                            <div className="w-0 h-0 border-t-[5.5px] border-t-transparent border-l-[9px] border-l-stone-300 border-b-[5.5px] border-b-transparent"></div>
                            <span className="text-[13px] font-black tracking-wider text-stone-300 uppercase font-sans">
                              PLAY
                            </span>
                          </>
                        )}
                      </button>
                      <div className="w-[1px] h-[14px] bg-white/15 mx-3"></div>
                      <span className="text-[13px] font-bold text-white tracking-widest font-sans drop-shadow-sm translate-y-[1px]">
                        {currentSlideIndex + 1}/{photos.length}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setShowSettingsMenu(!showSettingsMenu);
                      setShowMusicMenu(false);
                    }}
                    className="w-10 h-10 rounded-full bg-stone-900/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-stone-300 hover:bg-stone-800/80 transition-all shadow-lg cursor-pointer"
                  >
                    <Settings className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => {
                      setShowMusicMenu(!showMusicMenu);
                      setShowSettingsMenu(false);
                    }}
                    className="w-10 h-10 rounded-full bg-stone-900/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-rose-300 hover:bg-stone-800/80 transition-all shadow-lg cursor-pointer"
                  >
                    <Music className="w-4 h-4" />
                  </button>

                  <button
                    onClick={toggleMusic}
                    className="w-10 h-10 rounded-full bg-stone-900/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-rose-300 hover:bg-stone-800/80 transition-all shadow-lg cursor-pointer"
                  >
                    {isPlaying ? (
                      <Volume2 className="w-5 h-5" />
                    ) : (
                      <VolumeX className="w-5 h-5 opacity-60" />
                    )}
                  </button>
                </div>

                {/* Config Menu */}
                <AnimatePresence>
                  {showSettingsMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.9 }}
                      className="absolute top-14 right-14 bg-stone-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 min-w-[240px] shadow-2xl z-50 pointer-events-auto"
                    >
                      <div className="flex justify-between items-center pb-3 mb-3 border-b border-white/10">
                        <span className="text-xs font-medium text-stone-400 uppercase tracking-widest flex items-center gap-2">
                          <Settings className="w-3 h-3" /> Configurar
                        </span>
                        <button
                          onClick={() => setShowSettingsMenu(false)}
                          className="text-stone-500 hover:text-stone-300"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-4">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-stone-300 flex items-center gap-1">
                              <Clock className="w-4 h-4 text-stone-400" />{" "}
                              Slideshow ({slideSpeed / 1000}s)
                            </span>
                          </div>
                          <input
                            type="range"
                            min="2000"
                            max="15000"
                            step="1000"
                            value={slideSpeed}
                            onChange={async (e) => {
                              const v = parseInt(e.target.value);
                              setSlideSpeed(v);
                              try {
                                await saveStory({
                                  id: "app-config",
                                  type: "config",
                                  metadata: { slideSpeed: v, audioProvider },
                                });
                              } catch (err) {
                                console.error(
                                  "Erro ao salvar configuração de slideshow:",
                                  err,
                                );
                              }
                            }}
                            className="w-full h-1 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
                          />
                          <div className="flex justify-between text-[10px] text-stone-500 px-1 mb-4">
                            <span>Rápido</span>
                            <span>Lento</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Music Menu */}
                <AnimatePresence>
                  {showMusicMenu && false && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.9 }}
                      className="absolute top-14 right-0 bg-stone-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-2 min-w-[220px] shadow-2xl z-50"
                    >
                      <div className="flex justify-between items-center px-3 pt-2 pb-1 mb-1 border-b border-white/10">
                        <span className="text-xs font-medium text-stone-400 uppercase tracking-widest">
                          Trilha Sonora
                        </span>
                        <button
                          onClick={() => setShowMusicMenu(false)}
                          className="text-stone-400 hover:text-stone-200 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Selector Source */}
                      <div className="p-1 flex gap-1 mb-2 bg-stone-950/80 rounded-xl mx-1 select-none pointer-events-auto">
                        <button
                          type="button"
                          onClick={async (e) => {
                            e.stopPropagation();
                            setAudioProvider("mp3");
                            setIsPlaying(true);

                            const p = youtubePlayerRef.current;
                            const youtubePlayer =
                              p && typeof p.getInternalPlayer === "function"
                                ? p.getInternalPlayer()
                                : null;
                            if (youtubePlayer && youtubePlayer.pauseVideo)
                              youtubePlayer.pauseVideo();

                            const audio = audioRef.current;
                            if (audio) {
                              audio.src = playlist[currentSongIndex]?.mp3Url;
                              audio.load();
                              audio
                                .play()
                                .catch((err) =>
                                  console.warn("MP3 play error:", err),
                                );
                            }
                            try {
                              await saveStory({
                                id: "app-config",
                                type: "config",
                                metadata: { slideSpeed, audioProvider: "mp3" },
                              });
                            } catch (err) {}
                          }}
                          className={`flex-1 text-[10px] py-1.5 rounded-lg text-center font-bold tracking-wider uppercase transition-all cursor-pointer ${audioProvider === "mp3" ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" : "text-stone-400 hover:text-white border border-transparent"}`}
                        >
                          Áudio (MP3)
                        </button>
                        <button
                          type="button"
                          onClick={async (e) => {
                            e.stopPropagation();
                            setAudioProvider("youtube");
                            setIsPlaying(true);

                            const audio = audioRef.current;
                            if (audio) audio.pause();

                            setTimeout(() => {
                              const p = youtubePlayerRef.current;
                              const youtubePlayer =
                                p && typeof p.getInternalPlayer === "function"
                                  ? p.getInternalPlayer()
                                  : null;
                              if (youtubePlayer) {
                                if (youtubePlayer.unMute)
                                  youtubePlayer.unMute();
                                if (youtubePlayer.setVolume)
                                  youtubePlayer.setVolume(100);
                                if (youtubePlayer.playVideo)
                                  youtubePlayer.playVideo();
                              }
                            }, 300);

                            try {
                              await saveStory({
                                id: "app-config",
                                type: "config",
                                metadata: {
                                  slideSpeed,
                                  audioProvider: "youtube",
                                },
                              });
                            } catch (err) {}
                          }}
                          className={`flex-1 text-[10px] py-1.5 rounded-lg text-center font-bold tracking-wider uppercase transition-all cursor-pointer ${audioProvider === "youtube" ? "bg-red-500/20 text-red-300 border border-red-500/30" : "text-stone-400 hover:text-white border border-transparent"}`}
                        >
                          Vídeo (YouTube)
                        </button>
                      </div>

                      <div className="hidden">
                        {/* Duplicate button removed */}
                      </div>
                      {playlist.map((song, idx) => (
                        <button
                          key={song.id}
                          onClick={() => {
                            setCurrentSongIndex(idx);
                            setShowMusicMenu(false);
                            setIsPlaying(true);
                            if (audioProvider === "local")
                              setAudioProvider("youtube");
                            if (audioProvider === "mp3") {
                              const audio = audioRef.current;
                              if (audio) {
                                const isSameSrc = audio.src === song.mp3Url || (song.mp3Url && audio.src.endsWith(song.mp3Url));
                                if (!isSameSrc) {
                                  audio.src = song.mp3Url;
                                  audio.load();
                                }
                                const promise = audio.play();
                                if (promise !== undefined) {
                                  promise.catch((e: any) => {
                                    if (e.name !== "AbortError")
                                      console.warn("Song click play failed:", e);
                                  });
                                }
                                loadedSongIndexRef.current = idx;
                              }
                            }
                          }}
                          className={`w-full text-left px-3 py-3 rounded-xl text-sm transition-colors flex items-center gap-2 ${idx === currentSongIndex ? "bg-rose-500/10 text-rose-300" : "text-stone-300 hover:bg-stone-800"}`}
                        >
                          {idx === currentSongIndex ? (
                            <Volume2 className="w-4 h-4 text-rose-400" />
                          ) : (
                            <div className="w-4" />
                          )}
                          {song.name}
                        </button>
                      ))}
                      <div className="border-t border-white/10 mt-2 mx-2"></div>
                      <label
                        className={`w-full text-left mt-2 px-3 py-3 rounded-xl text-sm transition-colors flex items-center gap-2 cursor-pointer ${audioProvider === "local" ? "bg-rose-500/10 text-rose-300" : "text-stone-300 hover:bg-stone-800"}`}
                      >
                        {audioProvider === "local" ? (
                          <Volume2 className="w-4 h-4 text-rose-400" />
                        ) : (
                          <div className="w-4">
                            <Music className="w-4 h-4 opacity-50" />
                          </div>
                        )}
                        <span className="flex-1 truncate text-xs">
                          {localAudioName || "Baixar MP3 Local"}
                        </span>
                        <input
                          type="file"
                          accept="audio/*"
                          className="hidden"
                          onChange={(e) => {
                            handleLocalAudioUpload(e);
                            setShowMusicMenu(false);
                          }}
                        />
                      </label>
                      <button
                        onClick={() => {
                          handleInternetAudioDownload();
                          setShowMusicMenu(false);
                        }}
                        className="w-full text-left px-3 py-3 rounded-xl text-sm transition-colors flex items-center gap-2 text-stone-300 hover:bg-stone-800"
                      >
                        <div className="w-4">
                          <Download className="w-4 h-4 opacity-50" />
                        </div>
                        <span className="flex-1 truncate text-xs">
                          Baixar MP3 da Internet
                        </span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar relative bg-stone-950">
              <AnimatePresence mode="wait">
                {activeTab === "home" && (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="h-full flex flex-col items-center justify-center relative p-6 text-center"
                  >
                    {/* Background Slideshow */}
                    <div className="absolute inset-0 z-0 bg-stone-950">
                      <AnimatePresence mode="popLayout">
                        {photos.length > 0 && photos[currentSlideIndex] && (
                          <motion.img
                            key={photos[currentSlideIndex].id}
                            src={
                              loadedFullImages.has(photos[currentSlideIndex].id)
                                ? photos[currentSlideIndex].url
                                : photos[currentSlideIndex].thumbUrl
                            }
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 0.8, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.2 }}
                            className="w-full h-full object-cover absolute inset-0"
                          />
                        )}
                      </AnimatePresence>
                      {/* Gradient clareado para revelar melhor a imagem de fundo */}
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-black/10 to-stone-950/40 pointer-events-none"></div>
                    </div>

                    {/* Botões de Navegação Lateral do Slide */}
                    {photos.length > 1 && (
                      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 flex justify-between px-3 pointer-events-none">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentSlideIndex(
                              (prev) =>
                                (prev - 1 + photos.length) % photos.length,
                            );
                          }}
                          className="w-10 h-10 rounded-full bg-stone-950/40 hover:bg-stone-950/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/90 hover:text-rose-400 active:scale-90 pointer-events-auto transition-all shadow-lg cursor-pointer"
                          title="Slide anterior"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentSlideIndex(
                              (prev) => (prev + 1) % photos.length,
                            );
                          }}
                          className="w-10 h-10 rounded-full bg-stone-950/40 hover:bg-stone-950/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/90 hover:text-rose-400 active:scale-90 pointer-events-auto transition-all shadow-lg cursor-pointer"
                          title="Próximo slide"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </div>
                    )}

                    <FloatingHearts />

                    {/* Love Quote Overlay (Top Center) com Controles e Indicador do Slide */}
                    <div className="absolute top-28 left-0 w-full px-8 flex flex-col items-center gap-3 z-30 pointer-events-none">
                      <AnimatePresence mode="wait">
                        {photos.length > 0 && (
                          <motion.div
                            key={currentSlideIndex}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 1 }}
                            className="bg-transparent backdrop-blur-[2px] rounded-2xl px-6 py-4 border border-white/10 w-full text-center"
                          >
                            <p className="text-white/90 font-serif italic text-base drop-shadow-md">
                              "
                              {
                                LOVE_QUOTES[
                                  currentSlideIndex % LOVE_QUOTES.length
                                ]
                              }
                              "
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="relative z-10 w-full mt-auto mb-12 flex flex-col items-center">
                      <TiltCard>
                        <div className="flex flex-col items-center text-center">
                          <motion.div
                            animate={{
                              scale: [1, 1.15, 1],
                              opacity: [0.8, 1, 0.8],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          >
                            <Heart
                              className="w-12 h-12 text-rose-500 mb-5 drop-shadow-[0_0_20px_rgba(244,63,94,0.9)] fill-rose-500/80"
                              strokeWidth={0}
                            />
                          </motion.div>
                          <h1 className="text-4xl md:text-5xl font-serif italic mb-3 font-semibold text-white leading-tight drop-shadow-lg">
                            Viviane e<br />
                            Rodrigo
                          </h1>
                          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto my-6 opacity-80"></div>
                          <p className="text-[11px] tracking-[0.3em] uppercase text-white/90 font-bold drop-shadow-md">
                            Feliz Dia dos Namorados
                          </p>
                        </div>
                      </TiltCard>
                    </div>
                  </motion.div>
                )}

                {activeTab === "letter" && (
                  <motion.div
                    key="letter"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5 }}
                    className="min-h-[100dvh] p-6 pt-24 pb-36 relative bg-gradient-to-b from-stone-900 to-stone-950 text-left"
                  >
                    <Sparkles className="absolute top-20 right-6 text-rose-400/20 w-32 h-32 -z-10 blur-xl" />
                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-b from-rose-100 to-rose-300 mb-10 leading-tight"
                    >
                      Quando o amor
                      <br />
                      não conhece limites
                    </motion.h2>

                    <div className="space-y-6 text-stone-300 font-light leading-relaxed text-[17px] tracking-wide">
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        Ali, duas almas decidiram que jamais caminhariam
                        sozinhas.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        O tempo avança. As distâncias tentam se impor.
                        <br />
                        Os dias exigem coragem, e as noites, fé.
                        <br />
                        Mas nós nos tornamos, um para o outro, o porto seguro em
                        meio a qualquer tempestade.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        Enfrentamos guerras que ninguém viu.
                        <br />
                        Lutas silenciosas contra o medo de perder, contra a
                        saudade que aperta, contra dias em que o cansaço quis
                        vencer.
                        <br />
                        Encaramos dificuldades que tentaram nos separar —<br />
                        seja pela distância, pelo orgulho, pelo cansaço ou pelo
                        silêncio.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        Mas há algo que o mundo não consegue quebrar:
                        <br />a escolha diária de seguir de mãos dadas.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        Como árvores que resistem ao vento mais forte,
                        <br />
                        nosso compromisso se fortaleceu a cada desafio.
                        <br />
                        Cada batalha perdida para o mundo foi uma vitória
                        guardada no peito.
                        <br />
                        Porque nunca desistimos um do outro.
                        <br />
                        Nunca soltamos as mãos.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                      >
                        Em cada tela quebrada que a saudade aproximou,
                        <br />
                        em cada xícara de café dividida num fim de tarde,
                        <br />
                        em cada olhar refletido no espelho —<br />
                        reafirmamos nossa escolha.
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                        className="my-10 p-8 bg-gradient-to-b from-rose-950/40 to-transparent rounded-3xl border border-rose-900/30 backdrop-blur-xl relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-30"></div>
                        <p className="text-2xl md:text-3xl font-serif text-rose-200 italic text-center drop-shadow-[0_0_8px_rgba(244,63,94,0.3)]">
                          "Nunca soltaremos as mãos um do outro."
                        </p>
                      </motion.div>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                      >
                        Nossas alianças são o símbolo físico de um laço
                        invisível, inquebrável.
                        <br />
                        Não importa se o cenário é um pôr do sol dourado,
                        <br />
                        as luzes da cidade à noite,
                        <br />
                        ou o campo de batalha silencioso de um dia difícil:
                        <br />a cumplicidade e a firmeza delicada do nosso toque
                        transformam qualquer lugar no nosso lar.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.0 }}
                        className="pt-4 text-rose-200 font-medium"
                      >
                        Porque amor não é só sentir.
                        <br />
                        É lutar junto.
                        <br />
                        É vencer junto.
                        <br />É recomeçar junto.
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1 }}
                        className="pt-12 text-center pb-8 mt-8 border-t border-rose-900/30"
                      >
                        <p className="text-4xl font-serif text-rose-100 tracking-wide font-light">
                          Para sempre juntos.
                        </p>
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{
                            repeat: Infinity,
                            duration: 2,
                            ease: "easeInOut",
                          }}
                        >
                          <Heart className="w-8 h-8 mx-auto mt-6 text-rose-500 fill-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]" />
                        </motion.div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                        className="pt-16 pb-12 mt-16 border-t border-rose-900/10 text-stone-300 text-sm md:text-base leading-relaxed tracking-wide space-y-6 flex flex-col items-center"
                      >
                        <h3 className="text-2xl font-serif text-rose-200 italic mb-4 text-center">
                          Nossa História Continua
                        </h3>

                        <p>
                          Tudo começou em 26 de maio de 2025, uma data que para
                          mim deixou de ser apenas um dia comum e passou a
                          representar o início do melhor capítulo da minha vida.
                        </p>

                        <p>
                          Foi nesse dia que a nossa história começou a ser
                          escrita. Talvez sem imaginarmos tudo o que viveríamos
                          juntos, sem sabermos quantos momentos especiais
                          compartilharíamos, quantos desafios enfrentaríamos e
                          quantas memórias construiríamos ao longo do caminho.
                        </p>

                        <p>
                          Desde o começo, o nosso relacionamento não foi
                          construído apenas sobre momentos felizes. A nossa
                          história foi sendo moldada dia após dia, através das
                          descobertas, dos sonhos compartilhados, das conversas
                          intermináveis, dos sorrisos sinceros e também das
                          dificuldades que encontramos pelo caminho.
                        </p>

                        <p>
                          Como toda história de amor verdadeira, nem tudo foi
                          fácil. Tivemos momentos leves e cheios de felicidade,
                          mas também enfrentamos situações que colocaram à prova
                          a força do nosso amor. Houve dias em que as
                          circunstâncias pareciam querer nos afastar, dias em
                          que as preocupações, os desafios e as incertezas
                          tentaram roubar a paz que tanto buscávamos construir.
                        </p>

                        <p className="font-medium text-rose-300 py-4 text-center text-lg italic">
                          Mas, mesmo diante de tudo isso, continuamos escolhendo
                          um ao outro.
                        </p>

                        <p>
                          Nós aprendemos que amar não significa viver uma
                          história perfeita. Amar significa permanecer.
                          Significa segurar a mão da pessoa amada nos dias bons
                          e, principalmente, nos dias difíceis. Significa olhar
                          para frente e continuar acreditando, mesmo quando o
                          caminho parece mais complicado do que gostaríamos.
                        </p>

                        <p>
                          Ao longo desse primeiro ano, nós crescemos juntos.
                          Aprendemos sobre paciência, compreensão, respeito e
                          parceria. Descobrimos que o amor verdadeiro não é
                          medido apenas pelos momentos de felicidade, mas pela
                          capacidade de permanecer unidos quando surgem os
                          obstáculos.
                        </p>

                        <p>
                          Você se tornou muito mais do que minha namorada.
                          Tornou-se minha companheira, minha melhor amiga, meu
                          porto seguro e a pessoa que transformou dias comuns em
                          lembranças inesquecíveis. Com você aprendi que o amor
                          mora nos detalhes: nas mensagens de bom dia, nos
                          abraços demorados, nos olhares silenciosos que dizem
                          tudo sem precisar de palavras e na certeza de que
                          nunca estou sozinho enquanto tenho você ao meu lado.
                        </p>

                        <p>
                          A nossa história foi construída através de milhares de
                          pequenos momentos que, juntos, se tornaram gigantes
                          dentro do meu coração. As conversas que atravessaram
                          horas, as risadas compartilhadas, os sonhos divididos,
                          os planos para o futuro, os carinhos inesperados e até
                          mesmo as dificuldades que enfrentamos serviram para
                          fortalecer aquilo que construímos.
                        </p>

                        <p>
                          Talvez a maior prova do nosso amor não esteja apenas
                          nos momentos felizes que vivemos, mas em tudo aquilo
                          que superamos juntos. Porque cada desafio vencido
                          fortaleceu ainda mais a nossa união e mostrou que
                          somos mais fortes quando caminhamos lado a lado.
                        </p>

                        <p>
                          Hoje, quando olho para trás, não vejo apenas um ano de
                          namoro. Vejo uma coleção de momentos, sentimentos,
                          aprendizados e conquistas que fizeram da nossa
                          história algo único e especial.
                        </p>

                        <div className="flex flex-col items-center justify-center space-y-2 py-6 text-rose-300 font-serif italic text-xl">
                          <p>Vejo 365 dias de amor.</p>
                          <p>365 dias de cumplicidade.</p>
                          <p>365 dias de crescimento.</p>
                          <p>365 dias de parceria.</p>
                          <p>365 dias escolhendo você.</p>
                        </div>

                        <p>
                          E se existe uma certeza que esse primeiro ano me deu,
                          é que quero continuar escrevendo essa história ao seu
                          lado. Quero viver novos capítulos, criar novas
                          memórias, realizar sonhos e enfrentar os desafios que
                          a vida trouxer, sempre segurando a sua mão.
                        </p>

                        <p>
                          Porque desde aquele 26 de maio de 2025, você se tornou
                          uma das maiores e mais bonitas razões da minha
                          felicidade.
                        </p>

                        <p>
                          E se eu pudesse voltar no tempo, escolheria você
                          novamente, mil vezes, sem hesitar.
                        </p>

                        <p className="pt-8 text-rose-200">
                          Com todo o amor que existe em meu coração,
                        </p>
                        <p className="font-serif text-2xl text-rose-400 italic">
                          Do seu Digo ❤️
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "gallery" && (
                  <motion.div
                    key="gallery"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="min-h-[100dvh] p-4 pt-24 pb-36 bg-stone-950"
                  >
                    <div className="flex items-center justify-between mb-8 px-2">
                      <div>
                        <h2 className="text-3xl font-serif text-rose-200">
                          Nossa Linha do Tempo
                        </h2>
                        <p className="text-[10px] text-stone-500 uppercase tracking-widest mt-1">
                          Galeria Eterna
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          !isUploading && fileInputRef.current?.click()
                        }
                        disabled={isUploading}
                        className={`w-12 h-12 flex-shrink-0 rounded-full text-rose-400 flex items-center justify-center transition-all border border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.2)] cursor-pointer ${isUploading ? "bg-stone-800 border-stone-700 animate-pulse text-stone-500" : "bg-rose-600/20 hover:bg-rose-500/30"}`}
                      >
                        {isUploading ? (
                          <div className="w-5 h-5 border-2 border-stone-500 border-t-rose-500 rounded-full animate-spin"></div>
                        ) : (
                          <Plus className="w-6 h-6" />
                        )}
                      </button>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                      />
                    </div>

                    {photos.length === 0 ? (
                      <div className="mt-20 text-center p-8 bg-stone-900/30 rounded-[2rem] border border-stone-800/50 flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-stone-800/50 flex items-center justify-center mb-4">
                          <Camera className="w-8 h-8 text-stone-400" />
                        </div>
                        <h3 className="text-stone-200 font-serif text-xl mb-2">
                          Sem fotos ainda
                        </h3>
                        <p className="text-stone-400 text-sm leading-relaxed">
                          Toque no botão{" "}
                          <strong className="text-rose-400">+</strong> acima
                          para iniciar seu álbum apaixonante.
                        </p>
                      </div>
                    ) : (
                      <div className="columns-2 sm:columns-3 gap-3 space-y-3">
                        {photos.map((photo, index) => (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            key={photo.id}
                            onClick={() => setActiveZoomPhoto(photo)}
                            className="group relative rounded-2xl overflow-hidden border border-stone-800 hover:border-rose-900/50 transition-colors cursor-pointer"
                          >
                            <img
                              src={photo.thumbUrl || photo.url}
                              alt={`Memory ${index}`}
                              className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent opacity-0 md:opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeletePhoto(index);
                                }}
                                className="w-10 h-10 bg-red-400/90 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-transform hover:scale-110 shadow-lg cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Floating Bottom Navigation Container */}
            <div className="absolute bottom-6 left-6 right-6 z-50 flex justify-center">
              <div className="bg-stone-900/90 backdrop-blur-2xl border border-stone-800/80 rounded-full p-2 flex items-center justify-between shadow-[0_20px_40px_rgba(0,0,0,0.8)] w-full max-w-md">
                <button
                  onClick={() => setActiveTab("home")}
                  className={`group relative flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-full transition-all duration-500 cursor-pointer overflow-hidden flex-1 ${
                    activeTab === "home"
                      ? "text-rose-200 bg-rose-950/60 border border-rose-500/50 shadow-[0_0_20px_rgba(225,29,72,0.4),inset_0_0_10px_rgba(225,29,72,0.2)]"
                      : "text-stone-400 hover:text-rose-300 hover:bg-rose-950/20 hover:border-rose-900/30 hover:shadow-[0_0_15px_rgba(225,29,72,0.2)] border border-transparent"
                  }`}
                >
                  {activeTab === "home" && (
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-600/0 via-rose-500/20 to-rose-600/0 opacity-50 blur-md"></div>
                  )}
                  <Heart
                    className={`w-5 h-5 md:w-5 md:h-5 relative z-10 transition-all duration-500 ${
                      activeTab === "home"
                        ? "fill-rose-400/40 drop-shadow-[0_0_10px_rgba(251,113,133,0.8)] scale-110"
                        : "group-hover:fill-rose-500/20 group-hover:drop-shadow-[0_0_8px_rgba(251,113,133,0.5)] group-hover:scale-110"
                    }`}
                  />
                  {activeTab === "home" && (
                    <span className="text-[11px] uppercase tracking-wider font-bold relative z-10 drop-shadow-[0_0_5px_rgba(251,113,133,0.8)] whitespace-nowrap">
                      Início
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("letter")}
                  className={`group relative flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-full transition-all duration-500 cursor-pointer overflow-hidden flex-1 ${
                    activeTab === "letter"
                      ? "text-rose-200 bg-rose-950/60 border border-rose-500/50 shadow-[0_0_20px_rgba(225,29,72,0.4),inset_0_0_10px_rgba(225,29,72,0.2)]"
                      : "text-stone-400 hover:text-rose-300 hover:bg-rose-950/20 hover:border-rose-900/30 hover:shadow-[0_0_15px_rgba(225,29,72,0.2)] border border-transparent"
                  }`}
                >
                  {activeTab === "letter" && (
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-600/0 via-rose-500/20 to-rose-600/0 opacity-50 blur-md"></div>
                  )}
                  <BookOpen
                    className={`w-5 h-5 md:w-5 md:h-5 relative z-10 transition-all duration-500 ${
                      activeTab === "letter"
                        ? "fill-rose-400/40 drop-shadow-[0_0_10px_rgba(251,113,133,0.8)] scale-110"
                        : "group-hover:fill-rose-500/20 group-hover:drop-shadow-[0_0_8px_rgba(251,113,133,0.5)] group-hover:scale-110"
                    }`}
                  />
                  {activeTab === "letter" && (
                    <span className="text-[11px] uppercase tracking-wider font-bold relative z-10 drop-shadow-[0_0_5px_rgba(251,113,133,0.8)] whitespace-nowrap">
                      História
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("gallery")}
                  className={`group relative flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-full transition-all duration-500 cursor-pointer overflow-hidden flex-1 ${
                    activeTab === "gallery"
                      ? "text-rose-200 bg-rose-950/60 border border-rose-500/50 shadow-[0_0_20px_rgba(225,29,72,0.4),inset_0_0_10px_rgba(225,29,72,0.2)]"
                      : "text-stone-400 hover:text-rose-300 hover:bg-rose-950/20 hover:border-rose-900/30 hover:shadow-[0_0_15px_rgba(225,29,72,0.2)] border border-transparent"
                  }`}
                >
                  {activeTab === "gallery" && (
                    <div className="absolute inset-0 bg-gradient-to-r from-rose-600/0 via-rose-500/20 to-rose-600/0 opacity-50 blur-md"></div>
                  )}
                  <ImageIcon
                    className={`w-5 h-5 md:w-5 md:h-5 relative z-10 transition-all duration-500 ${
                      activeTab === "gallery"
                        ? "fill-rose-400/40 drop-shadow-[0_0_10px_rgba(251,113,133,0.8)] scale-110"
                        : "group-hover:fill-rose-500/20 group-hover:drop-shadow-[0_0_8px_rgba(251,113,133,0.5)] group-hover:scale-110"
                    }`}
                  />
                  {activeTab === "gallery" && (
                    <span className="text-[11px] uppercase tracking-wider font-bold relative z-10 drop-shadow-[0_0_5px_rgba(251,113,133,0.8)] whitespace-nowrap">
                      Galeria
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Music Menu - Full Overlay inside Main Container */}
            <AnimatePresence>
              {showMusicMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute inset-0 bg-stone-950/98 backdrop-blur-2xl z-[60] flex flex-col p-6 pointer-events-auto select-none overflow-hidden"
                >
                  {/* Header */}
                  <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-2.5">
                      <Music className="w-5 h-5 text-rose-400 animate-pulse" />
                      <div>
                        <h3 className="text-base font-bold text-white tracking-wide">Trilha Sonora</h3>
                        <p className="text-[10px] text-stone-400">Escolha a música de fundo</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowMusicMenu(false)}
                      className="w-8 h-8 rounded-full bg-stone-900/80 hover:bg-stone-800 flex items-center justify-center text-stone-300 hover:text-white transition-colors cursor-pointer border border-white/10"
                      title="Fechar"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Selector Source */}
                  <div className="p-1 flex gap-1 mb-4 bg-stone-900/60 border border-white/5 rounded-xl select-none pointer-events-auto shrink-0">
                    <button
                      type="button"
                      onClick={async (e) => {
                        e.stopPropagation();
                        setAudioProvider("mp3");
                        setIsPlaying(true);

                        const p = youtubePlayerRef.current;
                        const youtubePlayer = p && typeof p.getInternalPlayer === "function" ? p.getInternalPlayer() : null;
                        if (youtubePlayer && youtubePlayer.pauseVideo) youtubePlayer.pauseVideo();

                        const audio = audioRef.current;
                        if (audio) {
                          audio.src = playlist[currentSongIndex]?.mp3Url;
                          audio.load();
                          audio.play().catch((err) => console.warn("MP3 play error:", err));
                        }
                        try {
                          await saveStory({
                            id: "app-config",
                            type: "config",
                            metadata: { slideSpeed, audioProvider: "mp3" },
                          });
                        } catch (err) {}
                      }}
                      className={`flex-1 text-[11px] py-2 rounded-lg text-center font-bold tracking-wider uppercase transition-all cursor-pointer ${audioProvider === "mp3" ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" : "text-stone-400 hover:text-white border border-transparent"}`}
                    >
                      Áudio (MP3)
                    </button>
                    <button
                      type="button"
                      onClick={async (e) => {
                        e.stopPropagation();
                        setAudioProvider("youtube");
                        setIsPlaying(true);

                        const audio = audioRef.current;
                        if (audio) audio.pause();

                        setTimeout(() => {
                          const p = youtubePlayerRef.current;
                          const youtubePlayer = p && typeof p.getInternalPlayer === "function" ? p.getInternalPlayer() : null;
                          if (youtubePlayer) {
                            if (youtubePlayer.unMute) youtubePlayer.unMute();
                            if (youtubePlayer.setVolume) youtubePlayer.setVolume(100);
                            if (youtubePlayer.playVideo) youtubePlayer.playVideo();
                          }
                        }, 300);

                        try {
                          await saveStory({
                            id: "app-config",
                            type: "config",
                            metadata: { slideSpeed, audioProvider: "youtube" },
                          });
                        } catch (err) {}
                      }}
                      className={`flex-1 text-[11px] py-2 rounded-lg text-center font-bold tracking-wider uppercase transition-all cursor-pointer ${audioProvider === "youtube" ? "bg-red-500/20 text-red-300 border border-red-500/30" : "text-stone-400 hover:text-white border border-transparent"}`}
                    >
                      Vídeo (YouTube)
                    </button>
                  </div>

                  {/* Instruction block */}
                  <div className="px-1 mb-2.5 shrink-0 flex justify-between items-center text-[10px] text-stone-400 font-medium">
                    <span className="text-stone-400/90 tracking-wider">ORDEM DE REPRODUÇÃO</span>
                    <span className="text-rose-400/90 text-[9px] italic bg-rose-500/5 px-2 py-0.5 rounded border border-rose-500/10">Altere o número para reordenar</span>
                  </div>

                  {/* List block */}
                  <div className="flex-1 overflow-y-auto pr-1 space-y-1.5 custom-scrollbar min-h-0">
                    {playlist.map((song, idx) => (
                      <button
                        key={song.id}
                        onClick={() => {
                          setCurrentSongIndex(idx);
                          setShowMusicMenu(false);
                          setIsPlaying(true);
                          if (audioProvider === "local") setAudioProvider("youtube");
                          if (audioProvider === "mp3") {
                            const audio = audioRef.current;
                            if (audio) {
                              const isSameSrc = audio.src === song.mp3Url || (song.mp3Url && audio.src.endsWith(song.mp3Url));
                              if (!isSameSrc) {
                                audio.src = song.mp3Url;
                                audio.load();
                              }
                              const promise = audio.play();
                              if (promise !== undefined) {
                                promise.catch((e: any) => {
                                  if (e.name !== "AbortError")
                                    console.warn("Song click play failed:", e);
                                });
                              }
                              loadedSongIndexRef.current = idx;
                            }
                          }
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between gap-3 border ${
                          idx === currentSongIndex
                            ? "bg-rose-500/10 text-rose-300 border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.1)] font-medium"
                            : "text-stone-300 hover:bg-stone-900 border-transparent hover:border-white/5"
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <div className="relative shrink-0" onClick={(e) => e.stopPropagation()}>
                            <select
                              value={idx}
                              title="Alterar ordem da música"
                              onChange={(e) => {
                                e.stopPropagation();
                                const targetIdx = parseInt(e.target.value);
                                handleReorder(idx, targetIdx);
                              }}
                              className="appearance-none bg-stone-900/90 border border-white/10 rounded-md px-1.5 py-0.5 text-[10px] text-center font-bold font-mono text-stone-300 hover:text-white cursor-pointer min-w-[32px] focus:outline-none transition-all hover:bg-stone-800"
                            >
                              {playlist.map((_, pIdx) => (
                                <option key={pIdx} value={pIdx} className="bg-stone-950 text-stone-300 font-mono">
                                  {String(pIdx + 1).padStart(2, "0")}
                                </option>
                              ))}
                            </select>
                          </div>
                          <span className="truncate">{song.name}</span>
                        </div>
                        {idx === currentSongIndex ? (
                          <Volume2 className="w-4 h-4 text-rose-400 shrink-0" />
                        ) : (
                          <div className="w-4 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Footer buttons */}
                  <div className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-2 shrink-0">
                    <label className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors flex items-center gap-3 cursor-pointer ${audioProvider === "local" ? "bg-rose-500/10 text-rose-300 border border-rose-500/20" : "text-stone-300 hover:bg-stone-900 border border-transparent"}`}>
                      {audioProvider === "local" ? (
                        <Volume2 className="w-4 h-4 text-rose-400 shrink-0 animate-pulse" />
                      ) : (
                        <Music className="w-4 h-4 text-stone-400 shrink-0" />
                      )}
                      <span className="flex-1 truncate text-xs font-semibold">
                        {localAudioName || "Baixar MP3 Local"}
                      </span>
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          handleLocalAudioUpload(e);
                          setShowMusicMenu(false);
                        }}
                      />
                    </label>

                    <button
                      onClick={() => {
                        handleInternetAudioDownload();
                        setShowMusicMenu(false);
                      }}
                      className="w-full text-left px-4 py-3 rounded-xl text-sm transition-colors flex items-center gap-3 text-stone-300 hover:bg-stone-900 border border-transparent"
                    >
                      <Download className="w-4 h-4 text-stone-400 shrink-0" />
                      <span className="flex-1 truncate text-xs font-semibold">
                        Baixar MP3 da Internet
                      </span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Zoom Lightbox Modal */}
      <AnimatePresence>
        {activeZoomPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveZoomPhoto(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <button
              onClick={() => setActiveZoomPhoto(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-stone-900/60 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md cursor-pointer border border-white/10"
              title="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              src={activeZoomPhoto.url}
              alt="Recordação ampliada"
              className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
