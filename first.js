const quotes = [
  "Honesty is the first chapter in the book of wisdom.",
  "No legacy is so rich as honesty.",
  "Honesty is the best policy. If I lose mine honor, I lose myself.",
  "Honesty saves everyone’s time.",
  "Being honest may not get you a lot of friends, but it’ll always get you the right ones.",
  "The truth doesn’t cost anything, but a lie could cost you everything.",
  "Honesty is more than not lying. It is truth-telling, truth-speaking, truth-living, and truth-loving.",
  "When you tell the truth, you don’t have to remember anything.",
  "Honesty is the fastest way to prevent a mistake from turning into a failure.",
  "There is no wisdom like frankness and sincerity.",
  "Speak the truth, even if your voice shakes.",
  "Integrity is telling myself the truth. And honesty is telling the truth to other people.",
  "It takes strength and courage to admit the truth.",
  "Truth builds trust; lies break it.",
  "Honesty is the bridge to trust, and trust is the foundation of relationships.",
  "A clear conscience is the sure sign of an honest heart.",
  "Lies are temporary, but truth lasts forever.",
  "Honesty is a very expensive gift; don’t expect it from cheap people. — Warren Buffett",
  "Be honest even if others are not, not because they are watching, but because you respect yourself. — Unknown",
  "Honesty may not always bring a response you want, but it’s the right one."
];

const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click', () => {
  const index = Math.floor(Math.random() * quotes.length);
  quote.textContent = quotes[index];
});
