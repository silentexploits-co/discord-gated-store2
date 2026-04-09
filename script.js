// Discord App Info
const clientId = "1491840489148911616"; // Your Discord application client ID
const redirectUri = "https://silentexploits-co.github.io/discord-gated-store2/"; // GitHub Pages URL
const serverId = "1491487547816411306"; // Your Discord server ID
const verifiedRoleId = "1491829004406362193"; // Verified role ID (optional)

// When user clicks login button
document.getElementById('login').addEventListener('click', () => {
  const url = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=identify guilds`;
  window.location.href = url;
});

// When page loads, check if user has returned from Discord login
window.addEventListener('load', () => {
  const hash = window.location.hash;
  if (!hash) return; // No token returned yet

  // Get access token from URL hash
  const params = new URLSearchParams(hash.replace('#', ''));
  const token = params.get('access_token');
  if (!token) return;

  // Hide login button
  document.getElementById('login').style.display = 'none';

  // Get user guilds from Discord API
  fetch('https://discord.com/api/users/@me/guilds', {
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(guilds => {
      // Check if user is in your server
      const inServer = guilds.some(g => g.id === serverId);
      if (inServer) {
        document.getElementById('checkout').style.display = 'block'; // Show checkout button
      } else {
        document.getElementById('not-verified').style.display = 'block'; // Show join Discord
      }
    })
    .catch(err => {
      console.error(err);
      alert("Error connecting to Discord");
    });
});