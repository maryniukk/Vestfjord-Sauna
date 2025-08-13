# Hero Section Video

## Как добавить видео

1. **Поместите видео файлы в эту папку:**

   - `hero-video.mp4` - основной формат (MP4)
   - `hero-video.webm` - альтернативный формат для лучшей совместимости

2. **Рекомендуемые характеристики видео:**

   - **Разрешение:** 1920x1080 (Full HD) или выше
   - **Длительность:** 10-30 секунд (для loop)
   - **Формат:** MP4 (H.264) и WebM
   - **Размер файла:** Оптимизируйте для веба (2-10 MB)

3. **Содержание видео:**

   - Красивые кадры сауны
   - Природа и фьорды
   - Расслабляющая атмосфера
   - Медленные, плавные движения

4. **Если видео не загружается:**
   - Автоматически покажется fallback изображение
   - Проверьте путь к файлам: `/videos/hero-video.mp4`

## Альтернативные варианты

### YouTube Video

Если хотите использовать YouTube видео, замените `<video>` элемент на:

```jsx
<iframe
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1&loop=1&mute=1&controls=0&showinfo=0&rel=0&playlist=YOUR_VIDEO_ID"
  className="absolute inset-0 w-full h-full"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
/>
```

### Vimeo Video

Для Vimeo:

```jsx
<iframe
  src="https://player.vimeo.com/video/YOUR_VIDEO_ID?autoplay=1&loop=1&muted=1&background=1"
  className="absolute inset-0 w-full h-full"
  frameBorder="0"
  allow="autoplay; fullscreen; picture-in-picture"
  allowFullScreen
/>
```

## Оптимизация

- Используйте WebM для современных браузеров
- MP4 как fallback для старых браузеров
- Сжимайте видео для быстрой загрузки
- Добавьте `preload="metadata"` для лучшей производительности

