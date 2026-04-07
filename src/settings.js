  // * Настройки к api:
  // * - upload_url: string (обязательно) - URL для загрузки чанков
  // * - chunk_size: number - размер чанка в байтах (по умолчанию 1 МБ)
  // * - file_types: string - разрешённые расширения через запятую (по умолчанию 'mp4,webm,ogg')
  // * - max_file_size: number - максимальный размер файла в байтах (по умолчанию 1 ГБ)
  // * - max_retries: number - количество попыток для каждого чанка (по умолчанию 3)
  // * - retry_delay: number - задержка между попытками в мс (по умолчанию 1000)

export const settings = {
  container: '#app',
  base_url: '/',
  api_url: 'https://localhost:7254/',

  endpoint_list: 'api/video',
  endpoint_upload: '/api/video/upload-chunk',

  api_key: 'f2eac64e-e382-48e1-b808-13373a718eaa',
  token: '', //'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoicG1wayIsInN5c3RlbV9wdWJsaWNfa2V5IjoiNzRmOGY4ZDQtOTc1NC1jYjQ1LWIwZWYtMTYzZDU2OTQ0MjIzIiwibmJmIjoxNzcwNzE0ODQyLCJleHAiOjE3NzA3MTc4NDIsImlzcyI6IkFzb2Z0X2VRdWV1ZVNlcnZpY2UiLCJhdWQiOiJCZWFyZXIifQ.RUP6vVr5W7jnjsE_7OJ1FPgUgPZ45Co2aHvb0S9yvyk',

  chunk_size: 4 * 1024 * 1024, // 2 МБ
  file_types: '.avi, .mov, .ogg, video/mp4, video/webm', //Указывать также как в атрибуте accept
  max_file_size: 500 * 1024 * 1024, // 500 МБ
  max_retries: 3,
  retry_delay: 2000, // 2 секунды между попытками

  limit: 6, //кол-во запрашиваемых записей на страницу
  video_container: '80%,45%' //16:9 width="640" height="360" (in % css:aspect-ratio:16/9; works correct) 
}
