(function () {
  'use strict';
  var choices = document.querySelectorAll('[data-provider]');
  var rate = document.getElementById('preview-rate');
  var regions = document.getElementById('preview-regions');
  var plans = document.getElementById('preview-plans');
  var status = document.getElementById('preview-status');
  if (!rate || !regions || !plans || !status) return;
  choices.forEach(function (button) {
    button.addEventListener('click', function () {
      choices.forEach(function (choice) {
        var selected = choice === button;
        choice.classList.toggle('is-selected', selected);
        choice.setAttribute('aria-pressed', String(selected));
      });
      rate.textContent = button.dataset.rate;
      regions.textContent = button.dataset.regions;
      plans.href = '/prices/#' + button.dataset.provider;
      status.textContent = button.dataset.name + ' · Choose your region, size, image, and SSH key in the dashboard.';
    });
  });
})();
