import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

let echo: Echo<"pusher">;

if (typeof window !== 'undefined') {
  window.Pusher = Pusher;

  echo = new Echo({
    broadcaster: 'pusher',
    key: '5d18e5fe2195778e50c1',
    cluster: 'eu',
    // authEndpoint: 'http://localhost:8000/broadcasting/auth', // Change this to your Laravel backend URL

    forceTLS: true,
  });
}

export default echo;
