const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
$('#guestName').textContent = params.get('to') || 'Bapak/Ibu/Saudara/i';
const audio = $('#weddingAudio');
let playing = false;
const target = new Date('2027-07-18T09:00:00+07:00');

function startMusic(){
  audio.volume = 0.75;
  const playRequest = audio.play();
  if (playRequest) playRequest.then(() => { playing = true; $('#musicBtn').textContent = 'Ⅱ'; }).catch(() => { playing = false; });
}
startMusic();
function tick(){
  const diff = Math.max(0, target.getTime() - Date.now());
  const values = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60];
  ['days','hours','minutes','seconds'].forEach((id,i) => { $('#'+id).textContent = String(values[i]).padStart(2,'0'); });
}
tick(); setInterval(tick, 1000);
$('#openInvite').addEventListener('click', async () => {
  $('#cover').classList.add('open'); $('#mainContent').classList.remove('hidden'); document.body.classList.add('invited');
  startMusic();
});
document.querySelectorAll('.copy').forEach(btn=>btn.addEventListener('click',async()=>{await navigator.clipboard.writeText(btn.dataset.copy);const old=btn.textContent;btn.textContent='Berhasil disalin ✓';setTimeout(()=>btn.textContent=old,1800)}));
$('#rsvpForm').addEventListener('submit',e=>{e.preventDefault();$('#formMessage').textContent='Terima kasih, ucapan Anda sudah kami terima 💛';e.target.reset()});
$('#musicBtn').addEventListener('click', async () => {
  if (audio.paused) { try { await audio.play(); playing = true; } catch (error) { console.warn(error); } }
  else { audio.pause(); playing = false; }
  $('#musicBtn').textContent = playing ? 'Ⅱ' : '♪';
});
