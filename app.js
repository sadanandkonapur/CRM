const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const modal = document.getElementById('modal');

menuBtn?.addEventListener('click', () => sidebar.classList.toggle('open'));
document.getElementById('createBtn').addEventListener('click', () => modal.classList.add('open'));
document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (event) => { if (event.target === modal) modal.classList.remove('open'); });
document.querySelector('.new-customer-card').addEventListener('submit', (event) => {
  event.preventDefault();
  modal.classList.remove('open');
  const button = document.getElementById('createBtn');
  const original = button.innerHTML;
  button.innerHTML = '✓ <span>Customer created</span>';
  setTimeout(() => { button.innerHTML = original; }, 2200);
});
document.querySelectorAll('.task:not(.done)').forEach((task) => task.addEventListener('click', () => {
  task.classList.toggle('done');
  task.querySelector('input').checked = task.classList.contains('done');
}));
document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => {
  document.querySelector('.nav-item.active').classList.remove('active');
  item.classList.add('active');
  sidebar.classList.remove('open');
}));
