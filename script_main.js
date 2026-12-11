document.addEventListener('DOMContentLoaded', function () {

  const form = document.getElementById('excursion-form');
  
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const people = document.getElementById('people').value.trim();
      const date = document.getElementById('date').value.trim();
      const msgEl = document.getElementById('form-message');

      ['name', 'phone', 'people', 'date'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('invalid');
      });
      msgEl.className = 'form-message';
      msgEl.classList.remove('visible');

      
      const errors = [];
      if (!name) { document.getElementById('name').classList.add('invalid'); errors.push('имя'); }
      if (!phone) { document.getElementById('phone').classList.add('invalid'); errors.push('телефон'); }
      if (!people || people < 1) { document.getElementById('people').classList.add('invalid'); errors.push('количество человек'); }
      if (!date) { document.getElementById('date').classList.add('invalid'); errors.push('дату'); }

      if (errors.length > 0) {
        msgEl.textContent = `Заполните корректно: ${errors.join(', ')}`;
        msgEl.className = 'form-message error visible';
        return;
      }

     
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        document.getElementById('date').classList.add('invalid');
        msgEl.textContent = 'Нельзя выбрать прошедшую дату';
        msgEl.className = 'form-message error visible';
        return;
      }

      msgEl.textContent = `${name}! Вы записаны на ${date} (${people} чел.). Мы свяжемся с вами по номеру ${phone}.`;
      msgEl.className = 'form-message ok visible';
      form.reset();

      
      setTimeout(() => {
        msgEl.classList.remove('visible');
      }, 6000);
    });
  }

  window.showMyDistance = function() {
    const resultEl = document.getElementById('geo-result');
    if (!resultEl) return;

    if (!navigator.geolocation) {
      resultEl.textContent = 'Геолокация не поддерживается вашим браузером';
      return;
    }

    resultEl.textContent = 'Определяем ваше местоположение...';

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        
        const cathedralLat = 56.3336;
        const cathedralLng = 43.9711;
        
        const distance = calculateDistance(userLat, userLng, cathedralLat, cathedralLng);
        resultEl.textContent = `Расстояние от вас до собора: ${distance.toFixed(1)} км`;
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED: resultEl.textContent = 'Вы запретили доступ к геолокации'; break;
          case error.POSITION_UNAVAILABLE: resultEl.textContent = 'Информация о местоположении недоступна'; break;
          case error.TIMEOUT: resultEl.textContent = 'Превышено время ожидания'; break;
          default: resultEl.textContent = 'Произошла неизвестная ошибка';
        }
      }
    );
  };

  function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Радиус Земли в км
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

});