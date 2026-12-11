const scenes = [
  ['fasada', 'Večer na Bulevaru', 'Osvijetljena fasada i terasa Bulevara uvečer'],
  ['enterijer', 'U našem caféu', 'Dnevna svjetlost u enterijeru sa zelenim sjedištima'],
  ['noc', 'Dobrinja pod mjesecom', 'Mjesec iznad osvijetljenog restorana na Dobrinji']
];
let position = 0;
const photo = document.querySelector('#scene');
function changeScene(step) {
  position = (position + step + scenes.length) % scenes.length;
  const [file, title, description] = scenes[position];
  photo.src = 'assets/' + file + '.jpg';
  photo.alt = description;
  document.querySelector('#caption').textContent = title;
  document.querySelector('#count').textContent = '0' + (position + 1) + ' / 03';
}
document.querySelector('#prev').addEventListener('click', () => changeScene(-1));
document.querySelector('#next').addEventListener('click', () => changeScene(1));
document.querySelector('.controls').hidden = false;
